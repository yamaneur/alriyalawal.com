"use client";

import { useState } from "react";

type FormState = { name: string; email: string; phone: string; msg: string };

export default function Contact() {
  const [form, setForm] = useState<FormState>({ name: "", email: "", phone: "", msg: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok || !(await response.json()).ok) {
        setFailed(true);
        return;
      }
      setSent(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section className="contact" id="contact">
      <div className="contact-inner">
        <div className="contact-eyebrow">تواصل</div>
        <h2>يسعدني تواصلك.</h2>
        <p className="lede">للتدريب، الاستشارات، أو أي سؤال آخر.</p>

        {sent ? (
          <div style={{ textAlign: "center", padding: "48px 0" }}>
            <div style={{ fontSize: "48px", marginBottom: "16px" }}>✓</div>
            <p style={{ fontFamily: "var(--text)", fontSize: "20px", color: "rgba(255,255,255,0.8)" }}>
              شكرًا! سأتواصل معك قريبًا.
            </p>
          </div>
        ) : (
          <form className="form" onSubmit={handleSubmit}>
            <div className="field">
              <label htmlFor="name">اسمك الكريم</label>
              <input id="name" name="name" type="text" placeholder="الاسم الكامل" required value={form.name} onChange={handleChange} />
            </div>
            <div className="field">
              <label htmlFor="email">بريدك الإلكتروني</label>
              <input id="email" name="email" type="email" placeholder="you@example.com" required value={form.email} onChange={handleChange} />
            </div>
            <div className="field full">
              <label htmlFor="phone">رقم جوالك</label>
              <input id="phone" name="phone" type="tel" placeholder="+966 5x xxx xxxx" required value={form.phone} onChange={handleChange} />
            </div>
            <div className="field full">
              <label htmlFor="msg">رسالتك</label>
              <textarea id="msg" name="msg" placeholder="نبذة عن الموضوع" required value={form.msg} onChange={handleChange} />
            </div>
            {failed && (
              <p role="alert" className="col-span-full text-sm text-yellow-300">
                تعذّر إرسال رسالتك. يرجى المحاولة لاحقًا.
              </p>
            )}
            <div className="form-actions">
              <div className="small">عادةً أرد خلال 2-3 أيام عمل.</div>
              <button type="submit" className="btn-send" disabled={loading}>
                {loading ? "جارٍ الإرسال..." : "أرسل رسالة"}
                {!loading && (
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M19 12H5M12 19l-7-7 7-7" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </button>
            </div>
          </form>
        )}
      </div>
    </section>
  );
}
