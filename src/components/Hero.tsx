import { contactMethods, externalAria, profile } from "@/data/profile.ts";
import { identityCounts, toPersianDigits } from "@/data/nav.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Hero.module.css";

// دو لینک خارجی شناور = عضو ۲ و ۳ contactMethods (تک‌منبع؛ code-review 09).
const socials = contactMethods.filter((m) => m.id !== "email");

export function Hero() {
  return (
    <section id="hero" className={`surface-dark ${styles.hero} ${fx.spotlight}`}>
      {/* تزئینی: بال‌های واقعی نشان دانشگاه تهران — استخراج پیکسلی از لوگوی رسمی
          (کامپوننت متصل، تک‌رنگ طلایی، هندسه بدون تغییر). بافت باینری استاتیک
          حذف شد؛ از تیکت ۱۹ لایه باینری scoped همین‌جاست (نه سراسری fixed). */}
      <div className={styles.backdrop} aria-hidden="true">
        {/* shortcut: src دستی با basePath در next.config.ts هم‌مسیر است؛ Next روی img خام پیشوند نمی‌گذارد. */}
        <img className={styles.wings} src="/portfolio/ut-wings.png" width={662} height={339} alt="" />
      </div>
      {/* تیکت ۱۹: جایگزین لایه سراسری fixed — داخل خود Hero، با بخش اسکرول می‌شود */}
      <BinaryLayer />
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

        {/* پرتره واقعی علی (فایل ۲۰۲۶-۱۲-۰۶، بورس تهران)؛ shortcut: src دستی با basePath هم‌مسیر. */}
        <img
          className={styles.portrait}
          src="/portfolio/portrait.jpg"
          width={1330}
          height={1592}
          alt={`${profile.faName} — ${profile.title}`}
        />

        <aside className={`${styles.talk} ${fx.glow} ${fx.hoverLift}`}>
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
