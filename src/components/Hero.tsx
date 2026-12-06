import { contactMethods, externalAria, profile } from "@/data/profile.ts";
import { identityCounts, toPersianDigits } from "@/data/nav.ts";
import styles from "./Hero.module.css";

// دو لینک خارجی شناور = عضو ۲ و ۳ contactMethods (تک‌منبع؛ code-review 09).
const socials = contactMethods.filter((m) => m.id !== "email");

// بافت باینری تزئینی: [x, y, رقم، اندازه، شفافیت] — خوشه‌های نامنظم،
// متراکم در پایین/چپ و محو نزدیک ناحیه‌ی نام (سمت راست)؛ بدون تکرار منظم.
const BINARY: [number, number, string, number, number][] = [
  [40, 860, "0", 22, 0.13], [72, 830, "1", 14, 0.09], [110, 870, "1", 18, 0.11],
  [150, 840, "0", 12, 0.07], [190, 880, "0", 26, 0.12], [235, 850, "1", 15, 0.08],
  [280, 875, "0", 13, 0.07], [60, 780, "1", 20, 0.1], [120, 760, "0", 13, 0.07],
  [210, 790, "1", 24, 0.11], [30, 120, "1", 16, 0.08], [70, 160, "0", 24, 0.11],
  [120, 130, "1", 12, 0.06], [160, 180, "0", 15, 0.08], [90, 240, "1", 20, 0.09],
  [200, 420, "0", 18, 0.08], [250, 470, "1", 13, 0.06], [170, 520, "1", 22, 0.1],
  [420, 840, "1", 16, 0.08], [480, 870, "0", 20, 0.1], [540, 830, "1", 12, 0.06],
  [620, 860, "0", 15, 0.08], [700, 840, "1", 24, 0.11], [760, 875, "0", 13, 0.07],
  [520, 90, "0", 14, 0.07], [600, 130, "1", 20, 0.09], [680, 80, "1", 12, 0.06],
  [760, 120, "0", 16, 0.08], [1380, 60, "1", 18, 0.09], [1330, 110, "0", 13, 0.07],
  [1400, 150, "0", 22, 0.1], [1180, 850, "1", 14, 0.07], [1260, 820, "0", 20, 0.09],
  [1340, 860, "1", 24, 0.11], [1400, 810, "0", 13, 0.07], [330, 300, "0", 11, 0.05],
  [900, 700, "1", 12, 0.05], [480, 600, "0", 11, 0.05], [1050, 240, "1", 11, 0.05],
];

export function Hero() {
  return (
    <section id="hero" className={`surface-dark ${styles.hero}`}>
      {/* تزئینی: بال‌های واقعی نشان دانشگاه تهران — استخراج پیکسلی از لوگوی رسمی
          (کامپوننت متصل، تک‌رنگ طلایی، هندسه بدون تغییر) + بافت باینری. */}
      <div className={styles.backdrop} aria-hidden="true">
        {/* shortcut: src دستی با basePath در next.config.ts هم‌مسیر است؛ Next روی img خام پیشوند نمی‌گذارد. */}
        <img className={styles.wings} src="/portfolio/ut-wings.png" width={662} height={339} alt="" />
        <svg className={styles.binary} viewBox="0 0 1440 900" preserveAspectRatio="xMidYMid slice">
          {BINARY.map(([x, y, ch, s, o]) => (
            <text key={`${x}-${y}-${ch}`} x={x} y={y} fontSize={s} opacity={o}>
              {ch}
            </text>
          ))}
        </svg>
      </div>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.kicker}>{profile.title}</p>
          <h1 className={styles.name}>{profile.faName}</h1>
          <p className={styles.identity}>{profile.identity}</p>
          <p className={styles.strip}>
            {profile.university} · {toPersianDigits(identityCounts.research)} پژوهش ·{" "}
            {toPersianDigits(identityCounts.projects)} پروژه
          </p>
        </div>

        {/* shortcut: placeholder تا دریافت فایل پرتره از علی؛ جای‌گاه با
            aspect-ratio رزرو شده و در ticket بعدی با next/image جایگزین می‌شود. */}
        <div className={styles.portrait} aria-hidden="true">
          <span className={styles.monogram}>ق</span>
          <span className={styles.portraitNote}>جای پرتره</span>
        </div>

        <aside className={styles.talk}>
          <p className={styles.talkTitle}>بیا صحبت کنیم</p>
          <ul className={styles.talkList} role="list">
            <li>
              <a
                className={`${styles.talkLink} tech`}
                dir="ltr"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
            </li>
            {socials.map((m) => (
              <li key={m.id}>
                <a
                  className={`${styles.talkLink} tech`}
                  dir="ltr"
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={externalAria(m.label)}
                >
                  {m.label}
                </a>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
