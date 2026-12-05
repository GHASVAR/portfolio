import { profile } from "@/data/profile.ts";
import { identityCounts, toPersianDigits } from "@/data/nav.ts";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section id="hero" className={`surface-dark ${styles.hero}`}>
      <div className={styles.inner}>
        <div className={styles.text}>
          <p className={styles.kicker}>{profile.title}</p>
          <h1 className={styles.name}>{profile.faName}</h1>
          <p className={styles.identity}>{profile.identity}</p>
          <p className={styles.strip}>
            {profile.university} ·{" "}
            <span dir="ltr" className="tech">
              {profile.nodet}
            </span>{" "}
            · {toPersianDigits(identityCounts.research)} پژوهش ·{" "}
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
          <ul className={styles.talkList}>
            <li>
              <a
                className={`${styles.talkLink} tech`}
                dir="ltr"
                href={`mailto:${profile.email}`}
              >
                {profile.email}
              </a>
            </li>
            <li>
              <a
                className={`${styles.talkLink} tech`}
                dir="ltr"
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.faName} در لینکدین`}
              >
                LinkedIn
              </a>
            </li>
            <li>
              <a
                className={`${styles.talkLink} tech`}
                dir="ltr"
                href={profile.telegramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${profile.faName} در تلگرام`}
              >
                Telegram
              </a>
            </li>
          </ul>
        </aside>
      </div>
    </section>
  );
}
