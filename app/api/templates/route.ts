import { createDecipheriv, createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { after, NextRequest, NextResponse } from "next/server";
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

async function notifyInbox(email: string) {
  const inbox = process.env.CONTACT_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!inbox || !apiKey) {
    console.error("Worksheet notifications are not configured");
    return;
  }

  const resend = new Resend(apiKey);
  // Deduplicate repeated submissions within a minute without putting addresses in keys.
  const requestId = createHash("sha256")
    .update(`${email}:${Math.floor(Date.now() / 60_000)}`)
    .digest("hex");
  const notify = () => resend.emails.send({
    from: "الريال الأول <noreply@alrriyal.com>",
    to: inbox,
    subject: `طلب نماذج جديد — ${email}`,
    text: `طلب نماذج من: ${email}`,
  }, { idempotencyKey: `worksheet-notification-${requestId}` });
  let notification = await notify();
  if (notification.error) {
    await new Promise((resolve) => setTimeout(resolve, 1000));
    notification = await notify();
  }
  if (notification.error || !notification.data?.id) {
    console.error("Worksheet notification failed", notification.error?.name ?? "missing_message_id");
  }
}

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (email.length > 254 || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const worksheetKey = process.env.WORKSHEETS_KEY?.trim();
  if (!worksheetKey) {
    console.error("Worksheet download is not configured");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const pdf = await readWorksheets(worksheetKey).catch(() => null);
  if (!pdf) {
    console.error("Unable to open worksheet PDF");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  // The download should never have to wait for the internal notification.
  after(() => notifyInbox(email));
  return new Response(pdf, {
    headers: {
      "Content-Type": "application/pdf",
      "Content-Disposition": 'attachment; filename="alrriyal-worksheets.pdf"',
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
    },
  });
}
