import type { Profile } from "./types.ts";

export const profile: Profile = {
  faName: "علی قسوری",
  latinName: "Ali Ghasvari",
  title: "دانشجوی مدیریت بازرگانی، دانشگاه تهران",
  identity: "مدیریت بازرگانی × فناوری",
  university: "دانشگاه تهران",
  email: "Ghasvari@ut.ac.ir",
  linkedinUrl: "https://www.linkedin.com/in/ali-ghasvari-893147395/",
  telegramUrl: "https://t.me/ghasvari86",
};

// سه راه واقعی تماس — تک‌منبع برای Contact و Footer (تصمیم علی ۲۰۲۶-۱۲-۰۶:
// فوتر فقط همین سه لینک، بدون انکرهای داخلی، بدون GitHub).
export const contactMethods = [
  { id: "email", label: profile.email, href: `mailto:${profile.email}` },
  { id: "linkedin", label: "LinkedIn", href: profile.linkedinUrl },
  { id: "telegram", label: "Telegram", href: profile.telegramUrl },
] as const;

// متن کپی‌رایت عیناً دیکته‌شده (رقم فارسی، بدون سال میلادی).
export const copyrightNotice = "© ۱۴۰۵ علی قسوری";

// ریزمتن‌های UI مشترک Contact/Footer/Hero/Research/Projects (منبع‌یکی، ticket 09).
export const newWindowHint = "(باز شدن در پنجره جدید)";
export const emailAria = (label: string) =>
  `ارسال ایمیل به ${profile.faName}: ${label}`;
export const externalAria = (label: string) =>
  `${profile.faName} در ${label} ${newWindowHint}`;
