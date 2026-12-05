import type { Skill, SkillLevel } from "./types.ts";

// سطوح دقیقاً مطابق جدول تأییدشده Q25؛ «مسلط» در v1 روی هیچ مهارتی نیست
// (رشته‌اش فقط در نگاشت تایپ‌شده وجود دارد).
// تصمیم علی ۲۰۲۶-۱۲-۰۶: evidence در نسخه اول خالی می‌ماند — هیچ شاهد غیرواقعی لینک نمی‌شود.
export const levelLabels: Record<SkillLevel, string> = {
  learning: "در حال یادگیری",
  developing: "در حال توسعه",
  mastered: "مسلط",
};
export const skills: Skill[] = [
  { id: "s-python", name: "پایتون", latinName: "Python", level: "learning" },
  { id: "s-sql", name: "اس‌کیو‌ال", latinName: "SQL", level: "learning" },
  { id: "s-excel", name: "Excel پیشرفته", latinName: "Excel", level: "learning" },
  { id: "s-data-analysis", name: "تحلیل داده", level: "learning" },
  { id: "s-business-analysis", name: "تحلیل کسب‌وکار", level: "developing" },
  { id: "s-management-strategy", name: "مدیریت و استراتژی", level: "developing" },
  { id: "s-marketing", name: "بازاریابی", level: "developing" },
];
