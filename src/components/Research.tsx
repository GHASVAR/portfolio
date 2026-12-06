import { formatResearchDate } from "@/data/format.ts";
import { navLabel } from "@/data/nav.ts";
import { newWindowHint } from "@/data/profile.ts";
import { kindLabels, research, sourceLabel } from "@/data/research.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Research.module.css";

// تیکت ۱۶ — آرشیو editorial: به‌جای چهار کارت یکسان، ردیف‌های شماره‌دار.
// محتوا/عنوان/تاریخ/منبع عیناً از data؛ لینک منبع مستقل و جدا کلیک‌پذیر است.
export function Research() {
  return (
    <section id="research" className={`surface-light ${styles.research}`}>
      <BinaryLayer />
      <div className={styles.inner}>
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          03
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.spanAll}`} data-reveal aria-hidden="true">
          03 / Research
        </p>
        <h2 className={`${styles.title} ${styles.spanAll}`} data-reveal>
          {navLabel("research")}
        </h2>
        <ol className={styles.rows} role="list">
          {research.map((item, i) => (
            <li
              key={item.id}
              className={`${styles.row} ${fx.lift} ${fx.glow}`}
              data-reveal
            >
              <span className={`${fx.numeral} ${styles.idx}`} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              <div className={styles.body}>
                <p className={styles.meta}>
                  <span className={styles.kind}>{kindLabels[item.kind]}</span>
                  {/* نبود لینک/تاریخ ردیف را ناقص نمی‌کند (چک‌لیست ticket 06) */}
                  {item.date && (
                    <span className={styles.date}>{formatResearchDate(item.date)}</span>
                  )}
                  {item.category && (
                    <span className={styles.category}>{item.category}</span>
                  )}
                </p>
                <h3 className={styles.rowTitle}>{item.title}</h3>
                {item.summary && <p className={styles.summary}>{item.summary}</p>}
              </div>
              {item.sourceUrl && (
                <a
                  className={styles.source}
                  href={item.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${item.title} — ${sourceLabel} ${newWindowHint}`}
                >
                  {sourceLabel}
                </a>
              )}
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
