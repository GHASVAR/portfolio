import test from "node:test";
import assert from "node:assert/strict";

import { areasOfInterest } from "../src/data/areasOfInterest.ts";
import { formatResearchDate } from "../src/data/format.ts";
import { projects, statusLabels } from "../src/data/projects.ts";
import { kindLabels, research } from "../src/data/research.ts";
import { skills, categoryLabels, levelLabels } from "../src/data/skills.ts";
import {
  contactMethods,
  copyrightNotice,
  emailAria,
  externalAria,
  newWindowHint,
  profile,
} from "../src/data/profile.ts";
import { navItems, skipLabel, identityCounts, toPersianDigits } from "../src/data/nav.ts";
import { validateData, validateDataset } from "../src/data/validate.ts";

test("داده‌ی واقعی معتبر است", () => {
  assert.doesNotThrow(() => validateData());
});

test("شمارش‌های واقعی: ۳ پروژه، ۴ پژوهش، ۷ مهارت", () => {
  assert.equal(projects.length, 3);
  assert.equal(research.length, 4);
  assert.equal(skills.length, 7);
});

test("هیچ پژوهش v1 با برچسب «پژوهش مستقل» نیست (قاعده Q20b)", () => {
  for (const item of research)
    assert.notEqual(item.kind, "independent-research", item.id);
});

test("هیچ مهارتی «مسلط» نیست (جدول تأییدشده Q25)", () => {
  for (const skill of skills) assert.notEqual(skill.level, "mastered", skill.id);
});

test("evidence با شناسه ناموجود → خطا", () => {
  const bad = [{ ...skills[0], evidence: "p-does-not-exist" }];
  assert.throws(() => validateDataset(projects, research, bad), /ناموجود/);
});

test("evidence با شناسه معتبر پروژه → قبول", () => {
  const good = [{ ...skills[0], evidence: "p-portfolio" }];
  assert.doesNotThrow(() => validateDataset(projects, research, good));
});

test("وضعیت نامعتبر → خطا", () => {
  const bad = [{ ...projects[0], status: "done" as never }];
  assert.throws(() => validateDataset(bad, research, skills), /وضعیت نامعتبر/);
});

test("نوع پژوهش نامعتبر → خطا", () => {
  const bad = [{ ...research[0], kind: "blog-post" as never }];
  assert.throws(() => validateDataset(projects, bad, skills), /نوع نامعتبر/);
});

test("شناسه تکراری بین پروژه/پژوهش → خطا", () => {
  const bad = [...projects, { ...projects[0] }];
  assert.throws(() => validateDataset(bad, research, skills), /تکراری/);
});

test("ارقام شمارنده → فارسی (امضای number در TS از کاربرد رشته‌ای جلوگیری می‌کند)", () => {
  assert.equal(toPersianDigits(2026), "۲۰۲۶");
  assert.equal(toPersianDigits(4), "۴");
});

test("شمارنده‌های ناوبری از طول داده مشتق‌اند (نه hard-code)", () => {
  const counts = Object.fromEntries(
    navItems.filter((i) => i.count !== undefined).map((i) => [i.id, i.count]),
  );
  assert.deepEqual(counts, {
    areas: areasOfInterest.length,
    research: research.length,
    projects: projects.length,
    skills: skills.length,
  });
  assert.equal(identityCounts.research, research.length);
  assert.equal(identityCounts.projects, projects.length);
});

test("داده‌ی پژوهش ticket 06: ۴ id تأییدشده، ۲ مرور گزارش + ۲ مرور مقاله", () => {
  assert.deepEqual(
    research.map((i) => i.id),
    [
      "r-ama-marketing-ai",
      "r-wef-future-jobs",
      "r-kellogg-human-or-ai",
      "r-kellogg-human-edge",
    ],
  );
  assert.deepEqual(
    research.map((i) => i.kind),
    ["report-review", "report-review", "article-review", "article-review"],
  );
});

test("report-review نوع معتبری است و رد نمی‌شود (آیتم ساختگی، مستقل از داده)", () => {
  const ok = { id: "r-synthetic", title: "عنوان", kind: "report-review" as const };
  assert.doesNotThrow(() => validateDataset(projects, [ok], skills));
});

test("نگاشت برچسب فارسی برای همه‌ی kindها کامل است", () => {
  assert.deepEqual(kindLabels, {
    "article-review": "مرور مقاله",
    "report-review": "مرور گزارش",
    "case-study": "مطالعه موردی",
    "analytical-note": "یادداشت تحلیلی",
    "independent-research": "پژوهش مستقل",
  });
});

test("تاریخ میلادی با نام ماه فارسی و رقم فارسی (تصمیم ticket 06)", () => {
  assert.equal(formatResearchDate("2026-10-08"), "۸ اکتبر ۲۰۲۶");
  assert.equal(formatResearchDate("2025-01"), "ژانویه ۲۰۲۵");
  assert.equal(formatResearchDate("2026-01-01"), "۱ ژانویه ۲۰۲۶");
});

test("تاریخ نامعتبر پژوهش → خطا (S4: ۱۳ ماه یا روز صفر رد می‌شود)", () => {
  const badMonth = [{ ...research[0], date: "2025-13" }];
  assert.throws(() => validateDataset(projects, badMonth, skills), /تاریخ نامعتبر/);
  const badDay = [{ ...research[0], date: "2025-01-00" }];
  assert.throws(() => validateDataset(projects, badDay, skills), /تاریخ نامعتبر/);
});

test("آیتم پژوهش بدون لینک/تاریخ/خلاصه معتبر است (کارت ناقص نمی‌شود)", () => {
  const bare = { id: "r-bare", title: "عنوان", kind: "article-review" as const };
  assert.doesNotThrow(() => validateDataset(projects, [bare], skills));
});

// ——— ticket 07 ———

test("پروژه‌ی برنامه‌ریزی‌شده بدون goal → خطا (قاعده‌ی ۷۴ spec)", () => {
  const noGoal = { id: "p-nogoal", title: "عنوان", status: "planned" as const };
  assert.throws(() => validateDataset([noGoal], research, skills), /هدف ندارد/);
});

test("پروژه‌ی برنامه‌ریزی‌شده با summary → خطا (تکمیل‌شده‌نمایی ممنوع)", () => {
  const withSummary = {
    id: "p-fake",
    title: "عنوان",
    status: "planned" as const,
    goal: "هدف واقعی",
    summary: "دستاورد ساختگی",
  };
  assert.throws(() => validateDataset([withSummary], research, skills), /خلاصه/);
});

test("هدف placeholder («ثبت نشده») دیگر در داده نیست (متن تأییدشده جایگزین شد)", () => {
  for (const p of projects) assert.ok(!p.goal?.includes("ثبت نشده"), p.id);
});

test("نگاشت برچسب وضعیت کامل و مطابق واژگان تیکت است", () => {
  assert.deepEqual(statusLabels, {
    completed: "تکمیل‌شده",
    "in-progress": "در حال انجام",
    planned: "برنامه‌ریزی‌شده",
  });
});

test("پورتفولیو تا انتشار «در حال انجام» است و plannedها فقط هدف‌اند", () => {
  assert.equal(projects.find((p) => p.id === "p-portfolio")?.status, "in-progress");
  for (const p of projects.filter((x) => x.status === "planned")) {
    assert.ok(p.goal && p.goal.length > 0, p.id);
    assert.equal(p.summary, undefined, p.id);
    assert.equal(p.repoUrl, undefined, p.id);
  }
});

// ——— ticket 08 ———

test("نگاشت سطح مهارت کامل است (حلقه mastered در تست خط ۲۸)", () => {
  assert.deepEqual(levelLabels, {
    learning: "در حال یادگیری",
    developing: "در حال توسعه",
    mastered: "مسلط",
  });
});

test("evidence در v1 روی هیچ مهارتی ثبت نشده (تصمیم علی ۲۰۲۶-۱۲-۰۶)", () => {
  for (const s of skills) assert.equal(s.evidence, undefined, s.id);
});

test("دسته نامعتبر مهارت → خطا (تیکت ۱۶)", () => {
  const bad = [{ ...skills[0], category: "design" as never }];
  assert.throws(() => validateDataset(projects, research, bad), /دسته نامعتبر/);
});

test("تفکیک تیکت ۱۶: فنی ۴ / مدیریتی ۳، هر مهارت دقیقاً یک دسته معتبر", () => {
  const tech = skills.filter((s) => s.category === "technical");
  const man = skills.filter((s) => s.category === "managerial");
  assert.equal(tech.length + man.length, skills.length);
  assert.deepEqual(
    tech.map((s) => s.id),
    ["s-python", "s-sql", "s-excel", "s-data-analysis"],
  );
  assert.equal(man.length, 3);
  assert.deepEqual(categoryLabels, {
    technical: "فنی و داده‌ای",
    managerial: "مدیریتی و کسب‌وکار",
  });
});

test("سه راه تماس از profile مشتق‌اند؛ GitHub و هیچ آدرس جدیدی نیست", () => {
  assert.deepEqual(
    contactMethods.map((m) => m.href),
    [
      `mailto:${profile.email}`,
      profile.linkedinUrl,
      profile.telegramUrl,
    ],
  );
  assert.equal(contactMethods.length, 3);
  for (const m of contactMethods) assert.ok(!/github/i.test(m.href), m.id);
  // ایمیل قدیمی (gmail) نباید به محتوای فعال برگردد
  assert.ok(!/gmail/i.test(JSON.stringify(profile)), "email");
});

test("کپی‌رایت عیناً «© ۱۴۰۵ علی قسوری» بدون سال میلادی", () => {
  assert.equal(copyrightNotice, "© ۱۴۰۵ علی قسوری");
});

test("ریزمتن‌های UI مشترک از data‌اند، نه hard-code (ticket 09)", () => {
  assert.equal(newWindowHint, "(باز شدن در پنجره جدید)");
  assert.equal(emailAria("a@b.c"), `ارسال ایمیل به ${profile.faName}: a@b.c`);
  assert.ok(externalAria("LinkedIn").endsWith(newWindowHint));
  assert.equal(skipLabel, "پرش به محتوا");
});

test("URL انسانی Kellogg human-edge با separator صحیح (بلاکر F1 ticket 09)", () => {
  const item = research.find((r) => r.id === "r-kellogg-human-edge");
  const sep = String.fromCharCode(47);
  assert.ok(
    item?.sourceUrl?.includes(`blog${sep}2026${sep}09${sep}14${sep}`),
    item?.sourceUrl,
  );
});

test("repoUrl: synthetic قابل‌accept است؛ هیچ پروژه واقعی فعلاً repoUrl ندارد (C2 ticket 07→09)", () => {
  const synthetic = {
    ...projects[0],
    id: "p-synthetic-repo",
    repoUrl: "https://example.invalid/r" + "-s",
  };
  assert.doesNotThrow(() =>
    validateDataset([synthetic, ...projects.slice(1)], research, skills),
  );
  for (const p of projects) assert.equal(p.repoUrl, undefined, p.id);
});
