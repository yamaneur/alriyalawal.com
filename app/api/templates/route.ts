import { createHash } from "node:crypto";
import { unzipSync } from "fflate";
import { after, NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";
import { templates } from "@/components/worksheetList";
import { issueLink, packKey, readPack, validLink } from "./pack";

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

  const key = packKey();
  if (!key || !(await readPack(key).catch(() => null))) {
    console.error("Worksheet archive unavailable");
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  // Notify only once per form submission, never on individual file downloads.
  after(() => notifyInbox(email));
  return NextResponse.json({ url: issueLink(key) }, {
    headers: { "Cache-Control": "private, no-store" },
  });
}

export async function GET(req: NextRequest) {
  const params = req.nextUrl.searchParams;
  const key = packKey();
  if (!key) return new Response(null, { status: 503 });
  if (!validLink(key, params.get("access"))) {
    return NextResponse.redirect(new URL("/worksheets", req.url), {
      headers: { "Cache-Control": "no-store" },
    });
  }

  const file = params.get("file");
  const template = templates.find((entry) => entry.num === file);
  if (!template && file !== "all") return new Response(null, { status: 404 });

  try {
    const archive = await readPack(key);
    const headers = new Headers({
      "Cache-Control": "private, no-store",
      "X-Content-Type-Options": "nosniff",
      "X-Robots-Tag": "noindex",
    });

    if (!template) {
      headers.set("Content-Type", "application/zip");
      headers.set("Content-Disposition", 'attachment; filename="alrriyal-worksheets.zip"');
      return new Response(archive, { headers });
    }

    const name = `${template.num} - ${template.name}.pdf`;
    const files = unzipSync(archive, { filter: (entry) => entry.name === name });
    if (!files[name]) throw new Error("Missing worksheet");
    headers.set("Content-Type", "application/pdf");
    headers.set("Content-Disposition",
      `attachment; filename="alrriyal-${template.num}.pdf"; filename*=UTF-8''${encodeURIComponent(name)}`);
    return new Response(new Uint8Array(files[name]), { headers });
  } catch {
    console.error("Worksheet download unavailable");
    return new Response("تعذّر تحميل النماذج. حاول مرة أخرى.", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8", "Cache-Control": "no-store" },
    });
  }
}
