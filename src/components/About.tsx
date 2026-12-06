import { about, emblemAlt } from "@/data/about.ts";
import { navLabel } from "@/data/nav.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className={`surface-light ${styles.about}`}>
      <BinaryLayer />
      <div className={styles.inner}>
        {/* شماره بخش (تزئینی) + eyebrow + تیتر ناوبری */}
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          01
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.eyebrow}`} data-reveal aria-hidden="true">
          01 / About
        </p>
        <h2 className={styles.title} data-reveal>
          {navLabel("about")}
        </h2>

        <div className={`${styles.lead} ${styles.hairline}`}>
          {/* سطر نمایشی روایت (work-for-hire؛ بدون ادعای جدید) — متن bio دست‌نخورده */}
          <p className={`${fx.numeral} ${styles.display}`} data-reveal>
            از مدیریت تا فناوری
          </p>
          <p className={styles.bio} data-reveal>
            {about.bio}
          </p>
        </div>

        <h3 className={styles.sub} data-reveal>
          مسیر تحصیلی و یادگیری
        </h3>
        {/* تایم‌لاین: فقط همان سه پاراگراف تأییدشده، همان ترتیب، بدون بازنویسی */}
        <ol className={styles.timeline} role="list">
          <li className={styles.rail} data-fill aria-hidden="true">
            <span className={styles.railFill} />
          </li>
          {about.journey.map((p, i) => (
            <li key={i} className={styles.step} data-reveal>
              <span className={styles.dot} aria-hidden="true" />
              <span className={`${fx.numeral} ${styles.stepNum}`} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <p className={styles.para}>
                {/* نشان واقعی دانشگاه کنار پاراگراف تحصیلی؛ src دستی با basePath در next.config.ts هم‌مسیر است */}
                {i === 0 && (
                  <img
                    className={styles.emblem}
                    src="/portfolio/ut-emblem.png"
                    width={240}
                    height={240}
                    alt={emblemAlt}
                  />
                )}
                {p}
              </p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
