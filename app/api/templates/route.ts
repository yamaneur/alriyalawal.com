import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.CONTACT_EMAIL ?? "yamanadnan.it@gmail.com";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  const TEMPLATES_URL = process.env.TEMPLATES_DOWNLOAD_URL ?? "";

  if (typeof email !== "string" || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY || !TEMPLATES_URL) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const [, delivery] = await Promise.all([
    resend.emails.send({
      from: "الريال الأول <noreply@alrriyal.com>",
      to: TO,
      subject: `طلب نماذج جديد — ${email}`,
      text: `طلب نماذج من: ${email}`,
    }),
    resend.emails.send({
      from: "يمان العُرضي <noreply@alrriyal.com>",
      to: email,
      subject: "نماذج الريال الأول — 6 نماذج جاهزة للطباعة",
      text: `السلام عليكم،\n\nإليك رابط تحميل النماذج:\n${TEMPLATES_URL}\n\nيمان العُرضي`,
    }),
  ]);

  if (delivery.error) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
