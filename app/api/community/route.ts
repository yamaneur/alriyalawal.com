import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

const TO = process.env.CONTACT_EMAIL ?? "yamanadnan.it@gmail.com";

const STAGE_LABELS: Record<string, string> = {
  idea: "الفكرة",
  mvp: "المنتج الأولي",
  revenue: "اختبار الإيرادات",
  scale: "التوسع",
};

export async function POST(req: NextRequest) {
  const { name, project, stage, phone, email } = await req.json();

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
    subject: `تسجيل اهتمام بالمجتمع — ${name}`,
    text: `الاسم: ${name}\nالمشروع: ${project}\nالمرحلة: ${STAGE_LABELS[stage] ?? stage}\nالجوال: ${phone}\nالإيميل: ${email}`,
  });

  if (error) {
    return NextResponse.json({ ok: false }, { status: 502 });
  }

  return NextResponse.json({ ok: true });
}
