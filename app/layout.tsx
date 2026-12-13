import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL("https://alrriyal.com"),
  alternates: { canonical: "/" },
  title: "الريال الأول — يمان العُرضي",
  description:
    "3 خطوات عملية لاختبار فكرتك قبل أن تستهلك وقتك ومالك وجهدك، من رائد أعمال قاد منتجات وصلت إيراداتها إلى أكثر من ملياري ريال.",
  openGraph: {
    url: "/",
    title: "الريال الأول — يمان العُرضي",
    description:
      "3 خطوات عملية لاختبار فكرتك قبل أن تستهلك وقتك ومالك وجهدك",
    locale: "ar_SA",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl">
      <body>{children}</body>
    </html>
  );
}
