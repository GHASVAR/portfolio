import test from "node:test";
import assert from "node:assert/strict";

import { projects } from "../src/data/projects.ts";
import { research } from "../src/data/research.ts";
import { skills } from "../src/data/skills.ts";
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
