"use client";

import { useState } from "react";

export default function CommunityModal() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const [form, setForm] = useState({ name: "", project: "", stage: "", phone: "", email: "" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch("/api/community", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!response.ok || !(await response.json()).ok) {
        setFailed(true);
        return;
      }
      setSuccess(true);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setSuccess(false);
      setFailed(false);
      setForm({ name: "", project: "", stage: "", phone: "", email: "" });
    }, 240);
  };

  return (
    <>
      <button className="btn btn-light" onClick={() => setOpen(true)}>
        سجّل اهتمامك
      </button>

      <div
        className={`modal-backdrop${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="cm-title"
        onClick={(e) => e.target === e.currentTarget && close()}
      >
        <div className="modal">
          <button
            type="button"
            className="modal-close"
            aria-label="إغلاق"
            onClick={close}
          >
            ×
          </button>

          {!success ? (
            <div className="modal-body">
              <h3 id="cm-title">حيّاك ربّي</h3>
              <p className="modal-sub">
                سجّل اهتمامك بمجتمع «الريال الأول» وسأتواصل معك عند الإطلاق.
              </p>

              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="cm-name">اسمك الكريم</label>
                  <input id="cm-name" name="name" type="text" required placeholder="الاسم الكامل" value={form.name} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="cm-project">اسم مشروعك</label>
                  <input id="cm-project" name="project" type="text" required placeholder="اسم المشروع أو الشركة" value={form.project} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="cm-stage">في أي مرحلة مشروعك؟</label>
                  <select id="cm-stage" name="stage" required value={form.stage} onChange={handleChange}>
                    <option value="" disabled>اختر المرحلة</option>
                    <option value="idea">الفكرة</option>
                    <option value="mvp">المنتج الأولي</option>
                    <option value="revenue">اختبار الإيرادات</option>
                    <option value="scale">التوسع</option>
                  </select>
                </div>
                <div className="field">
                  <label htmlFor="cm-phone">رقم الجوال للتواصل</label>
                  <input id="cm-phone" name="phone" type="tel" required placeholder="+966 5x xxx xxxx" value={form.phone} onChange={handleChange} />
                </div>
                <div className="field">
                  <label htmlFor="cm-email">الإيميل للتواصل</label>
                  <input id="cm-email" name="email" type="email" required placeholder="you@example.com" value={form.email} onChange={handleChange} />
                </div>
                {failed && (
                  <p role="alert" className="text-sm text-red-800">
                    تعذّر تسجيل اهتمامك. يرجى المحاولة لاحقًا.
                  </p>
                )}
                <button type="submit" className="modal-submit" disabled={loading}>
                  {loading ? "جارٍ الإرسال..." : "سجّل اهتمامي"}
                </button>
              </form>
            </div>
          ) : (
            <div className="modal-success show">
              <span className="check-circ">
                <svg viewBox="0 0 24 24" fill="none">
                  <path d="M5 12l4 4 10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </span>
              <h3>شكرًا لك</h3>
              <p>راح أتواصل معك عند إطلاق المجتمع.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
