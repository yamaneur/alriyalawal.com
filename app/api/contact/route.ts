import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.CONTACT_EMAIL ?? "yamanadnan.it@gmail.com";

export async function POST(req: NextRequest) {
  const { name, email, phone, msg } = await req.json();

  if (typeof email !== "string" || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(email)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }

  if (!process.env.RESEND_API_KEY) {
    return NextResponse.json({ ok: false }, { status: 503 });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  const { error } = await resend.emails.send({
    from: "الريال الأول <noreply@alrriyal.com>",
    to: TO,
    replyTo: email,
    subject: `رسالة جديدة من ${name}`,
    text: `الاسم: ${name}\nالإيميل: ${email}\nالجوال: ${phone}\n\n${msg}`,
  });

  if (error) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
