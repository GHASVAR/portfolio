import type { Metadata } from "next";
import localFont from "next/font/local";
import { validateData } from "@/data/index.ts";
import "./globals.css";

// اعتبارسنجی صداقت در build/dev: شناسه ناموجود یا enum باطل = خطای build.
validateData();

const vazir = localFont({
  src: [
    {
      path: "../fonts/Vazirmatn-var.woff2",
      weight: "100 900",
      style: "normal",
    },
  ],
  variable: "--font-vazir",
  display: "swap",
});

export const metadata: Metadata = {
  title: "علی قسوری | مدیریت بازرگانی × فناوری",
  description:
    "پورتفولیوی علی قسوری، دانشجوی مدیریت بازرگانی دانشگاه تهران؛ تقاطع مدیریت بازرگانی و فناوری.",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.variable}>{children}</body>
    </html>
  );
}
