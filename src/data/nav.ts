import { areasOfInterest } from "./areasOfInterest.ts";
import { projects } from "./projects.ts";
import { research } from "./research.ts";
import { skills } from "./skills.ts";

// قاعده Q17: اعداد روایی/شمارنده → رقم فارسی. شناسه‌های فنی هرگز از این عبور نمی‌کنند.
export function toPersianDigits(value: number | string): string {
  return String(value).replace(/\d/g, (d) => "۰۱۲۳۴۵۶۷۸۹"[Number(d)]);
}

export interface NavItem {
  id: string;
  label: string;
  count?: number;
}

// شمارنده‌ها از طول همان آرایه‌های داده مشتق‌اند (spec: hard-code ممنوع).
// hero در ناوبری دسکتاپ = لینک نام برند؛ contact در هر دو نما موجود است.
export const navItems: NavItem[] = [
  { id: "about", label: "درباره و تحصیلات" },
  { id: "areas", label: "حوزه‌های علاقه‌مندی", count: areasOfInterest.length },
  { id: "research", label: "پژوهش و بینش‌ها", count: research.length },
  { id: "projects", label: "پروژه‌ها و آزمایش‌ها", count: projects.length },
  { id: "skills", label: "مهارت‌ها", count: skills.length },
  { id: "contact", label: "تماس" },
];

// نوار هویت Hero (جایگزین استریپ آمار عددی، spec خط ۶۷): فقط شمارش‌های واقعی خودِ داده.
export const identityCounts = {
  research: research.length,
  projects: projects.length,
};
