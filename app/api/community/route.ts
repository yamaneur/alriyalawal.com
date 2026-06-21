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

  if (!process.env.RESEND_API_KEY) {
    console.warn("RESEND_API_KEY not set — skipping email");
    return NextResponse.json({ ok: true });
  }

  const resend = new Resend(process.env.RESEND_API_KEY);

  await resend.emails.send({
    from: "الريال الأول <noreply@alriyalawal.com>",
    to: TO,
    subject: `تسجيل اهتمام بالمجتمع — ${name}`,
    text: `الاسم: ${name}\nالمشروع: ${project}\nالمرحلة: ${STAGE_LABELS[stage] ?? stage}\nالجوال: ${phone}\nالإيميل: ${email}`,
  });

  return NextResponse.json({ ok: true });
}
