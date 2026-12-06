export type Status = "completed" | "in-progress" | "planned";

export type SkillLevel = "learning" | "developing" | "mastered";

// تیکت ۱۶ — تفکیک فنی از مدیریتی (دسته‌بندی ساختاری، نه ادعای محتوایی)
export type SkillCategory = "technical" | "managerial";

export type ResearchKind =
  | "article-review"
  | "report-review"
  | "case-study"
  | "analytical-note"
  | "independent-research";

export interface Project {
  id: string;
  title: string;
  status: Status;
  summary?: string;
  goal?: string;
  repoUrl?: string;
}

export interface ResearchItem {
  id: string;
  title: string;
  kind: ResearchKind;
  category?: string;
  summary?: string;
  sourceUrl?: string;
  date?: string;
}

export interface Skill {
  id: string;
  name: string;
  latinName?: string;
  level: SkillLevel;
  category: SkillCategory;
  evidence?: string;
}

export interface AreaOfInterest {
  id: string;
  title: string;
  why?: string;
}

export interface About {
  bio: string;
  journey: string[];
}

export interface Profile {
  faName: string;
  latinName: string;
  title: string;
  identity: string;
  university: string;
  email: string;
  linkedinUrl: string;
  telegramUrl: string;
}
