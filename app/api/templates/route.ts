import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

export async function POST(req: NextRequest) {
  const body = await req.json().catch(() => null);
  const email = typeof body?.email === "string" ? body.email.trim() : "";

  if (!/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  const inbox = process.env.CONTACT_EMAIL?.trim();
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const downloadUrl = URL.parse(process.env.TEMPLATES_DOWNLOAD_URL?.trim() ?? "");
  if (!inbox || !apiKey || downloadUrl?.protocol !== "https:") {
    console.error("Worksheet delivery configuration error", {
      inboxConfigured: Boolean(inbox),
      emailKeyConfigured: Boolean(apiKey),
      validDownloadUrl: downloadUrl?.protocol === "https:",
    });
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const resend = new Resend(apiKey);

  const { data, error } = await resend.batch.send([
    {
      from: "الريال الأول <noreply@alrriyal.com>",
      to: inbox,
      subject: `طلب نماذج جديد — ${email}`,
      text: `طلب نماذج من: ${email}`,
    },
    {
      from: "يمان العُرضي <noreply@alrriyal.com>",
      to: email,
      subject: "نماذج الريال الأول — 6 نماذج جاهزة للطباعة",
      text: `السلام عليكم،\n\nإليك رابط تحميل النماذج:\n${downloadUrl}\n\nيمان العُرضي`,
    },
  ]);

  if (error || data?.data?.length !== 2) {
    console.error("Worksheet delivery failed", error?.name ?? "incomplete_batch");
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
