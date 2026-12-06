import type { Skill, SkillCategory, SkillLevel } from "./types.ts";

// سطوح دقیقاً مطابق جدول تأییدشده Q25؛ «مسلط» در v1 روی هیچ مهارتی نیست
// (رشته‌اش فقط در نگاشت تایپ‌شده وجود دارد).
// تصمیم علی ۲۰۲۶-۱۲-۰۶: evidence در نسخه اول خالی می‌ماند — هیچ شاهد غیرواقعی لینک نمی‌شود.
// category (تیکت ۱۶): تفکیک ساختاری فنی/مدیریتی — سطوح دست‌نخورده‌اند.
export const levelLabels: Record<SkillLevel, string> = {
  learning: "در حال یادگیری",
  developing: "در حال توسعه",
  mastered: "مسلط",
};
export const categoryLabels: Record<SkillCategory, string> = {
  technical: "فنی و داده‌ای",
  managerial: "مدیریتی و کسب‌وکار",
};
export const skills: Skill[] = [
  { id: "s-python", name: "پایتون", latinName: "Python", level: "learning", category: "technical" },
  { id: "s-sql", name: "اس‌کیو‌ال", latinName: "SQL", level: "learning", category: "technical" },
  { id: "s-excel", name: "Excel پیشرفته", latinName: "Excel", level: "learning", category: "technical" },
  { id: "s-data-analysis", name: "تحلیل داده", level: "learning", category: "technical" },
  { id: "s-business-analysis", name: "تحلیل کسب‌وکار", level: "developing", category: "managerial" },
  { id: "s-management-strategy", name: "مدیریت و استراتژی", level: "developing", category: "managerial" },
  { id: "s-marketing", name: "بازاریابی", level: "developing", category: "managerial" },
];
