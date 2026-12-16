"use client";

import { useEffect, useRef, useState } from "react";

export default function TemplatesModal() {
  const [open, setOpen] = useState(false);
  const [downloadUrl, setDownloadUrl] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [email, setEmail] = useState("");
  const pending = useRef<AbortController | null>(null);
  const downloadLink = useRef<HTMLAnchorElement>(null);
  const trigger = useRef<HTMLButtonElement>(null);
  const closeButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (open) closeButton.current?.focus({ preventScroll: true });
    return () => pending.current?.abort();
  }, [open]);

  useEffect(() => {
    if (!downloadUrl) return;
    downloadLink.current?.focus({ preventScroll: true });
    return () => URL.revokeObjectURL(downloadUrl);
  }, [downloadUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (pending.current) return;
    const controller = new AbortController();
    pending.current = controller;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/templates", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
        signal: controller.signal,
      });
      if (response.status === 400) {
        setError("تأكّد من صحة بريدك الإلكتروني.");
        return;
      }
      if (!response.ok) throw new Error("Download unavailable");
      const pdf = await response.blob();
      if (pdf.type !== "application/pdf" || !pdf.size) throw new Error("Invalid PDF");
      if (!controller.signal.aborted) setDownloadUrl(URL.createObjectURL(pdf));
    } catch {
      if (!controller.signal.aborted) setError("تعذّر تجهيز النماذج. حاول مرة أخرى.");
    } finally {
      if (pending.current === controller) {
        pending.current = null;
        setLoading(false);
      }
    }
  };

  const close = () => {
    pending.current?.abort();
    pending.current = null;
    setOpen(false);
    setDownloadUrl(null);
    setLoading(false);
    setError("");
    setEmail("");
    trigger.current?.focus({ preventScroll: true });
  };

  return (
    <>
      <button ref={trigger} className="btn btn-primary" onClick={() => setOpen(true)}>
        حمّل النماذج
      </button>

      <div
        className={`modal-backdrop${open ? " open" : ""}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="tm-title"
        onClick={(e) => e.target === e.currentTarget && close()}
        onKeyDown={(e) => e.key === "Escape" && close()}
      >
        <div className="modal">
          <button
            ref={closeButton}
            type="button"
            className="modal-close"
            aria-label="إغلاق"
            onClick={close}
          >
            ×
          </button>

          {!downloadUrl ? (
            <div className="modal-body">
              <h3 id="tm-title">6 نماذج تساعدك في الريال الأول</h3>
              <p className="modal-sub">
                أدخل بريدك الإلكتروني ليظهر لك رابط تحميل النماذج مباشرةً.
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
                    autoComplete="email"
                    maxLength={254}
                    readOnly={loading}
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      setError("");
                    }}
                  />
                </div>
                {error && (
                  <p role="alert" className="text-sm text-red-800">
                    {error}
                  </p>
                )}
                <button
                  type="submit"
                  className="modal-submit"
                  disabled={loading}
                >
                  {loading ? "جارٍ تجهيز النماذج..." : "احصل على النماذج"}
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
              <h3 id="tm-title">النماذج جاهزة</h3>
              <p>النماذج الستة في ملف <bdi>PDF</bdi> واحد جاهز للطباعة.</p>
              <a
                ref={downloadLink}
                className="btn btn-yellow worksheet-download"
                href={downloadUrl}
                download="alrriyal-worksheets.pdf"
              >
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
                </svg>
                حمّل النماذج
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
