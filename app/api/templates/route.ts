import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.CONTACT_EMAIL ?? "yamanadnan.it@gmail.com";

export async function POST(req: NextRequest) {
  const { email } = await req.json();
  const TEMPLATES_URL = process.env.TEMPLATES_DOWNLOAD_URL ?? "";

  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping email");
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  await Promise.all([
    resend.emails.send({
      from: "الريال الأول <noreply@alriyalawal.com>",
      to: TO,
      subject: `طلب نماذج جديد — ${email}`,
      text: `طلب نماذج من: ${email}`,
    }),
    TEMPLATES_URL
      ? resend.emails.send({
          from: "يمان العُرضي <noreply@alriyalawal.com>",
          to: email,
          subject: "نماذج الريال الأول — 6 نماذج جاهزة للطباعة",
          text: `السلام عليكم،\n\nإليك رابط تحميل النماذج:\n${TEMPLATES_URL}\n\nيمان العُرضي`,
        })
      : Promise.resolve(),
  ]);

  return NextResponse.json({ ok: true });
}
