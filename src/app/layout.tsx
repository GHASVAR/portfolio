import type { Metadata } from "next";
import localFont from "next/font/local";
import { profile } from "@/data/profile.ts";
import { validateData } from "@/data/index.ts";
import { CursorLayer } from "@/components/CursorLayer.tsx";
import { RevealLayer } from "@/components/RevealLayer.tsx";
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
  // تیکت ۲۵: دامنه‌ی عمومی GitHub Pages؛ همه URLهای نسبی متادیتا (OG/canonical) روی این پایه resolve می‌شوند.
  metadataBase: new URL("https://ghasvar.github.io/portfolio/"),
  title: "علی قسوری | مدیریت بازرگانی × فناوری",
  description:
    "پورتفولیوی علی قسوری، دانشجوی مدیریت بازرگانی دانشگاه تهران؛ تقاطع مدیریت بازرگانی و فناوری.",
  openGraph: {
    title: "علی قسوری | مدیریت بازرگانی × فناوری",
    description:
      "پورتفولیوی علی قسوری، دانشجوی مدیریت بازرگانی دانشگاه تهران؛ تقاطع مدیریت بازرگانی و فناوری.",
    type: "website",
    locale: "fa_IR",
    url: "/",
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: {
    card: "summary_large_image",
    title: "علی قسوری | مدیریت بازرگانی × فناوری",
    description:
      "پورتفولیوی علی قسوری، دانشجوی مدیریت بازرگانی دانشگاه تهران؛ تقاطع مدیریت بازرگانی و فناوری.",
    images: ["/og.png"],
  },
  robots: { index: true, follow: true },
  // canonical صفحه اصلی: "/" روی metadataBase resolve می‌شود → https://ghasvar.github.io/portfolio/
  alternates: { canonical: "/" },
  // shortcut: پیشوند دستی چون Next basePath را روی لینک manifest نمی‌گذارد؛ هم‌مسیر با basePath در next.config.ts.
  manifest: "/portfolio/manifest.webmanifest",
};

// JSON-LD Person — فقط فیلدهای واقعی profile.ts (بدون url تا تعیین دامنه).
const personLdJson = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.faName,
  alternateName: profile.latinName,
  jobTitle: profile.title,
  alumniOf: { "@type": "EducationalOrganization", name: profile.university },
  email: profile.email,
  sameAs: [profile.linkedinUrl, profile.telegramUrl],
});

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="fa" dir="rtl">
      <body className={vazir.variable}>
        {/* تیکت ۱۹: لایه سراسری fixed حذف شد؛ ارقام فقط داخل هر section (BinaryLayer scoped) */}
        <CursorLayer />
        <RevealLayer />
        {children}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: personLdJson }}
        />
      </body>
    </html>
  );
}
