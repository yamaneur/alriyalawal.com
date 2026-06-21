import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.CONTACT_EMAIL ?? "yamanadnan.it@gmail.com";

export async function POST(req: NextRequest) {
  const { name, email, phone, msg } = await req.json();

  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping email");
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: "الريال الأول <noreply@alriyalawal.com>",
    to: TO,
    replyTo: email,
    subject: `رسالة جديدة من ${name}`,
    text: `الاسم: ${name}\nالإيميل: ${email}\nالجوال: ${phone}\n\n${msg}`,
  });

  return NextResponse.json({ ok: true });
}
