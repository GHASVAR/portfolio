import type { Skill } from "./types.ts";

// سطوح دقیقاً مطابق جدول تأییدشده Q25؛ «مسلط» در v1 وجود ندارد.
// evidence: تا تأیید علی با آیتم واقعی (Open Question ticket 08) ثبت نمی‌شود.
export const skills: Skill[] = [
  { id: "s-python", name: "پایتون", latinName: "Python", level: "learning" },
  { id: "s-sql", name: "اس‌کیو‌ال", latinName: "SQL", level: "learning" },
  { id: "s-excel", name: "Excel پیشرفته", latinName: "Excel", level: "learning" },
  { id: "s-data-analysis", name: "تحلیل داده", level: "learning" },
  { id: "s-business-analysis", name: "تحلیل کسب‌وکار", level: "developing" },
  { id: "s-management-strategy", name: "مدیریت و استراتژی", level: "developing" },
  { id: "s-marketing", name: "بازاریابی", level: "developing" },
];
