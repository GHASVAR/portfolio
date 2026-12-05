import { projects } from "./projects.ts";
import { research } from "./research.ts";
import { skills } from "./skills.ts";
import type { Project, ResearchItem, Skill, Status, SkillLevel, ResearchKind } from "./types.ts";

const STATUSES: Status[] = ["completed", "in-progress", "planned"];
const LEVELS: SkillLevel[] = ["learning", "developing", "mastered"];
const KINDS: ResearchKind[] = [
  "article-review",
  "case-study",
  "analytical-note",
  "independent-research",
];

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
  }

  for (const item of r) {
    if (!KINDS.includes(item.kind))
      errors.push(`نوع نامعتبر در پژوهش ${item.id}: ${item.kind}`);
  }

  const seenSkillIds = new Set<string>();
  for (const skill of s) {
    if (seenSkillIds.has(skill.id)) errors.push(`شناسه تکراری مهارت: ${skill.id}`);
    seenSkillIds.add(skill.id);
    if (!LEVELS.includes(skill.level))
      errors.push(`سطح نامعتبر در مهارت ${skill.id}: ${skill.level}`);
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
