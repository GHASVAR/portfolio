import { areasOfInterest } from "./areasOfInterest.ts";
import { projects } from "./projects.ts";
import { research } from "./research.ts";
import { skills } from "./skills.ts";

// قاعده Q17: اعداد روایی/شمارنده → رقم فارسی. فقط number می‌گیرد تا هرگز
// به شناسه/نسخه/URL فنی (که لاتین می‌مانند) اعمال نشود.
export function toPersianDigits(value: number): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export interface NavItem {
  id: string;
  label: string;
  count?: number;
}

export const contactLabel = "تماس";

// برچسب بخش از همان navItems (منبع یکی؛ code-review F4).
export function navLabel(id: string): string {
  return navItems.find((n) => n.id === id)?.label ?? id;
}

// شمارنده‌ها از طول همان آرایه‌های داده مشتق‌اند (spec: hard-code ممنوع).
// hero در ناوبری دسکتاپ = لینک نام برند؛ contact در هر دو نما موجود است.
// برچسب‌ها منبع یکی برای لینک ناوبری و عنوان placeholder بخش‌ها (ticket 04/F4).
export const navItems: NavItem[] = [
  { id: "about", label: "درباره‌من و تحصیلات" },
  { id: "areas", label: "حوزه‌های علاقه‌مندی", count: areasOfInterest.length },
  { id: "research", label: "پژوهش و بینش‌ها", count: research.length },
  { id: "projects", label: "پروژه‌ها و آزمایش‌ها", count: projects.length },
  { id: "skills", label: "مهارت‌ها", count: skills.length },
  { id: "contact", label: contactLabel },
];

// نوار هویت Hero (جایگزین استریپ آمار عددی، spec خط ۶۷): فقط شمارش‌های واقعی خودِ داده.
export const identityCounts = {
  research: research.length,
  projects: projects.length,
};
