import type { ResearchItem } from "./types.ts";

// مرور/تحلیل/مطالعه‌کیس — هیچ‌کدام «پژوهش مستقل» نیست (قاعده تأییدشده Q20b).
// خلاصه/برداشت/لینک/تاریخ: فقط مقادیر واقعی؛ تا دریافت از علی فیلد حذف است.
export const research: ResearchItem[] = [
  {
    id: "r-ai-marketing",
    title: "هوش مصنوعی و بازاریابی",
    kind: "article-review",
    category: "بازاریابی",
  },
  {
    id: "r-personalization",
    title: "شخصی‌سازی در بازاریابی",
    kind: "article-review",
    category: "بازاریابی",
  },
  {
    id: "r-apple-tesla-onboarding",
    title:
      "بررسی تطبیقی Orientation، Onboarding و Socialization در Apple و Tesla",
    kind: "case-study",
    category: "مدیریت کسب‌وکار",
  },
  {
    id: "r-ai-consumer-behavior",
    title: "تأثیر هوش مصنوعی بر بازاریابی و رفتار مشتری",
    kind: "analytical-note",
    category: "AI در کسب‌وکار",
  },
];
