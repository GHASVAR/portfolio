import { projects, statusLabels } from "./projects.ts";
import { research } from "./research.ts";
import { skills } from "./skills.ts";
import type {
  Project,
  ResearchItem,
  Skill,
  SkillCategory,
  Status,
  SkillLevel,
  ResearchKind,
} from "./types.ts";

// STATUS تک‌منبع (C3 ticket 07→09): از همان statusLabels مشتق می‌شود.
const STATUSES = Object.keys(statusLabels) as Status[];
const LEVELS: SkillLevel[] = ["learning", "developing", "mastered"];
const CATEGORIES: SkillCategory[] = ["technical", "managerial"];
const KINDS: ResearchKind[] = [
  "article-review",
  "report-review",
  "case-study",
  "analytical-note",
  "independent-research",
];

const DATE_RE = /^\d{4}-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?$/;

export function validateDataset(
  p: Project[],
  r: ResearchItem[],
  s: Skill[],
): void {
  const errors: string[] = [];

  const itemIds = new Set<string>();
  for (const item of [...p, ...r]) {
    if (itemIds.has(item.id)) errors.push(`شناسه تکراری: ${item.id}`);
    itemIds.add(item.id);
  }

  for (const project of p) {
    if (!STATUSES.includes(project.status))
      errors.push(`وضعیت نامعتبر در پروژه ${project.id}: ${project.status}`);
    // قاعده‌ی ۷۴ spec: برنامه‌ریزی‌شده = فقط عنوان + هدف؛ summary یعنی «تکمیل‌شده‌نمایی».
    if (project.status === "planned") {
      if (!project.goal)
        errors.push(`پروژه‌ی برنامه‌ریزی‌شده‌ی ${project.id} هدف ندارد`);
      if (project.summary)
        errors.push(
          `پروژه‌ی برنامه‌ریزی‌شده‌ی ${project.id} نباید خلاصه‌ی دستاورد داشته باشد`,
        );
    }
  }

  for (const item of r) {
    if (!KINDS.includes(item.kind))
      errors.push(`نوع نامعتبر در پژوهش ${item.id}: ${item.kind}`);
    if (item.date && !DATE_RE.test(item.date))
      errors.push(
        `تاریخ نامعتبر در پژوهش ${item.id}: «${item.date}» (منتظر YYYY-MM یا YYYY-MM-DD)`,
      );
  }

  const seenSkillIds = new Set<string>();
  for (const skill of s) {
    if (seenSkillIds.has(skill.id)) errors.push(`شناسه تکراری مهارت: ${skill.id}`);
    seenSkillIds.add(skill.id);
    if (!LEVELS.includes(skill.level))
      errors.push(`سطح نامعتبر در مهارت ${skill.id}: ${skill.level}`);
    if (!CATEGORIES.includes(skill.category))
      errors.push(`دسته نامعتبر در مهارت ${skill.id}: ${skill.category}`);
    if (skill.evidence && !itemIds.has(skill.evidence))
      errors.push(
        `شاهد مهارت ${skill.id} به شناسه ناموجود «${skill.evidence}» ارجاع می‌دهد`,
      );
  }

  if (errors.length > 0)
    throw new Error(`اعتبارسنجی داده‌ی پورتفولیو رد شد:\n- ${errors.join("\n- ")}`);
}

export function validateData(): void {
  validateDataset(projects, research, skills);
}
