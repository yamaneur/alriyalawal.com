import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { templates } from "@/components/worksheetList";
import TemplatesModal from "@/components/TemplatesModal";
import { packKey, validLink } from "../api/templates/pack";
import styles from "./page.module.css";

export const metadata: Metadata = {
  title: "نماذج الريال الأول",
  description: `${templates.length} نماذج عملية جاهزة للطباعة من كتاب الريال الأول.`,
  robots: { index: false, follow: false },
  referrer: "no-referrer",
};

function DownloadIcon() {
  return (
    <svg aria-hidden="true" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 3v12m-5-5 5 5 5-5M4 16v3a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3" />
    </svg>
  );
}

export default async function WorksheetsPage({ searchParams }: PageProps<"/worksheets">) {
  const { access } = await searchParams;
  const key = packKey();
  const authorized = key && validLink(key, access);
  const download = (file: string) => `/api/templates?file=${file}&access=${access}`;

  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link href="/"><Image src="/logo-wordmark.svg" alt="الريال الأول" width={150} height={28} /></Link>
        <Link href="/#templates" className={styles.back}>
          العودة للموقع
          <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 12H4m7-7-7 7 7 7" />
          </svg>
        </Link>
      </header>

      <div className={styles.intro}>
        <div>
          <h1>نماذج <span>الريال الأول</span></h1>
          <p>
            {authorized ? "حمّل نموذجًا واحدًا أو النماذج الأربعة معًا."
              : access ? "هذا الرابط غير صالح. أدخل بريدك للحصول على رابط جديد."
              : "أدخل بريدك الإلكتروني للحصول على النماذج الأربعة الجاهزة للطباعة."}
          </p>
        </div>
        {authorized ? (
          <a className="btn btn-yellow" href={download("all")}>
            <DownloadIcon />
            حمّل الكل <bdi>(ZIP)</bdi>
          </a>
        ) : (
          <div className="templates-head-cta"><TemplatesModal /></div>
        )}
      </div>

      {authorized && (
        <ul className={styles.grid}>
          {templates.map(({ num, name, orientation }) => (
            <li key={num}>
              <a href={download(num)} className={styles.file} aria-label={`تحميل ${name} بصيغة PDF`}>
                <span className={styles.preview}>
                  <Image src={`/worksheets/preview-${num}.png`} alt="" unoptimized
                    width={orientation === "portrait" ? 354 : 500} height={orientation === "portrait" ? 500 : 354} />
                </span>
                <span className={styles.label}>
                  <strong>{name}</strong>
                  <span dir="ltr">PDF · A4</span>
                </span>
                <span className={styles.icon}><DownloadIcon /></span>
              </a>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
