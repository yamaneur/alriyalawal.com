import { createDecipheriv, createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

async function readWorksheets(key: string) {
  // Keep the printable PDF out of the public repository and static assets.
  // The encrypted file contains a 12-byte nonce, a 16-byte tag, then the ciphertext.
  const file = await readFile(
    join(process.cwd(), "app/api/templates/worksheets.enc"),
  );
  const decipher = createDecipheriv(
    "aes-256-gcm",
    Buffer.from(key, "base64"),
    file.subarray(0, 12),
  );
  decipher.setAuthTag(file.subarray(12, 28));
  return Buffer.concat([decipher.update(file.subarray(28)), decipher.final()]);
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const inbox = process.env.CONTACT_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const worksheetKey = process.env.WORKSHEETS_KEY?.trim();
  if (!inbox || !apiKey || !worksheetKey) {
    console.error("Worksheet delivery configuration error", {
      inboxConfigured: Boolean(inbox),
      emailKeyConfigured: Boolean(apiKey),
      worksheetKeyConfigured: Boolean(worksheetKey),
    });
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  let pdf: Buffer;
  try {
    pdf = await readWorksheets(worksheetKey);
  } catch {
    console.error("Unable to open worksheet attachment");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const resend = new Resend(apiKey);
  // Deduplicate repeated submissions within a minute without putting addresses in keys.
  const requestId = createHash("sha256")
    .update(`${email}:${Math.floor(Date.now() / 60_000)}`)
    .digest("hex");
  const { data, error } = await resend.emails.send({
    from: "يمان العُرضي <noreply@alrriyal.com>",
    to: email,
    subject: "نماذج الريال الأول — 6 نماذج جاهزة للطباعة",
    text: "السلام عليكم،\n\nأرفقت لك النماذج الستة من كتاب «الريال الأول» في ملف PDF واحد جاهز للطباعة.\n\nيمان العُرضي",
    attachments: [{
      filename: "alrriyal-worksheets.pdf",
      content: pdf.toString("base64"),
      contentType: "application/pdf",
    }],
  }, { idempotencyKey: `worksheets-${requestId}` });

  if (error || !data?.id) {
    console.error("Worksheet delivery failed", error?.name ?? "missing_message_id");
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  // Resend batches cannot include attachments. A failed notification should
  // never tell a reader to request a second copy of an already accepted PDF.
  const notify = () => resend.emails.send({
    from: "الريال الأول <noreply@alrriyal.com>",
    to: inbox,
    subject: `طلب نماذج جديد — ${email}`,
    text: `طلب نماذج من: ${email}`,
  }, { idempotencyKey: `worksheet-notification-${data.id}` });
  let notification = await notify();
  if (notification.error) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    notification = await notify();
  }
  if (notification.error || !notification.data?.id) {
    console.error("Worksheet notification failed", notification.error?.name ?? "missing_message_id");
  }

  return NextResponse.json({ ok: true });
}
