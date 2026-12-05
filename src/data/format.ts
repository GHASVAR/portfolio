// ابزارهای قالب‌بندی نمایش — تاریخ‌ها در داده خام ISO می‌مانند و فقط هنگام
// رندر قالب‌بندی می‌شوند؛ research.ts به این ماژول وابسته نیست (code-review S2).

// قاعده Q17: اعداد روایی/شمارنده → رقم فارسی. فقط number می‌گیرد تا هرگز
// به شناسه/نسخه/URL فنی (که لاتین می‌مانند) اعمال نشود.
export function toPersianDigits(value: number): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

// تصمیم ticket 06 (علی، ۲۰۲۶-۱۲-۰۵): تاریخ میلادی با نام ماه فارسی و رقم فارسی.
const MONTHS_FA = [
  "ژانویه",
  "فوریه",
  "مارس",
  "آوریل",
  "مه",
  "ژوئن",
  "ژوئیه",
  "اوت",
  "سپتامبر",
  "اکتبر",
  "نوامبر",
  "دسامبر",
];

// ورودی ISO داخلی داده ("YYYY-MM" یا "YYYY-MM-DD")؛ بدون روز → فقط ماه و سال.
export function formatResearchDate(iso: string): string {
  const [year, month, day] = iso.split("-").map(Number);
  const monthFa = MONTHS_FA[month - 1];
  const yearFa = toPersianDigits(year);
  return day ? `${toPersianDigits(day)} ${monthFa} ${yearFa}` : `${monthFa} ${yearFa}`;
}
