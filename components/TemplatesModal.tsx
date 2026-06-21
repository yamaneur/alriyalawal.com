"use client";

import { useState } from "react";

export default function TemplatesModal() {
  const [open, setOpen] = useState(false);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [email, setEmail] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });
    } finally {
      setLoading(false);
      setSuccess(true);
    }
  };

  const close = () => {
    setOpen(false);
    setTimeout(() => {
      setSuccess(false);
      setEmail("");
    }, 240);
  };

  return (
    <>
      <button className="btn btn-primary" onClick={() => setOpen(true)}>
        حمّل النماذج
      </button>

      <div
        className={`modal-backdrop${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tm-title"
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
              <h3 id="tm-title">6 نماذج تساعدك في الريال الأول</h3>
              <p className="modal-sub">
                اترك بريدك وسأرسل لك حزمة النماذج الجاهزة للطباعة مباشرةً.
              </p>

              <ul className="modal-list">
                <li><span className="dot">1</span><span>نموذج بناء الفكرة</span></li>
                <li><span className="dot">2</span><span>نموذج العميل المثالي</span></li>
                <li><span className="dot">3</span><span>خطة المحادثات الاستكشافية</span></li>
                <li><span className="dot">4</span><span>نموذج اختبار منتج</span></li>
                <li><span className="dot">5</span><span>نموذج ترتيب أولويات الأفكار</span></li>
                <li><span className="dot">6</span><span>اختصارات كتابة الملاحظات</span></li>
              </ul>

              <form className="modal-form" onSubmit={handleSubmit}>
                <div className="field">
                  <label htmlFor="tm-email">بريدك الإلكتروني</label>
                  <input
                    id="tm-email"
                    name="email"
                    type="email"
                    required
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
                <button
                  type="submit"
                  className="modal-submit"
                  disabled={loading}
                >
                  {loading ? "جارٍ الإرسال..." : "احصل على النماذج"}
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
              <h3>وصلتك النماذج</h3>
              <p>تحقّق من بريدك الإلكتروني، أرسلت لك حزمة النماذج.</p>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
