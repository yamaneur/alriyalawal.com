"use client";

import { useEffect, useRef, useState } from "react";
import { templates } from "./worksheetList";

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
      const { url } = await response.json();
      if (typeof url !== "string" || !url.startsWith("/worksheets?access=")) {
        throw new Error("Missing worksheets link");
      }
      if (!controller.signal.aborted) setDownloadUrl(url);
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
                أدخل بريدك الإلكتروني ليظهر لك رابط تحميل النماذج، كل نموذج في ملف مستقل.
              </p>

              <ul className="modal-list">
                {templates.map(({ num, name }) => (
                  <li key={num}><span className="dot">{Number(num)}</span><span>{name}</span></li>
                ))}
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
                    placeholder="hala@yaman.io"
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
              <p>حمّل كل نموذج على حدة أو النماذج الستة معًا. الرابط صالح لمدة 30 يومًا.</p>
              <a
                ref={downloadLink}
                className="btn btn-yellow worksheet-download"
                href={downloadUrl}
              >
                افتح صفحة النماذج
                <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 12H4m7-7-7 7 7 7" />
                </svg>
              </a>
            </div>
          )}
        </div>
      </div>
    </>
  );
}
