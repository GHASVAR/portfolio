import { formatResearchDate } from "@/data/format.ts";
import { navLabel } from "@/data/nav.ts";
import { newWindowHint } from "@/data/profile.ts";
import { kindLabels, research, sourceLabel } from "@/data/research.ts";
import styles from "./Research.module.css";

export function Research() {
  return (
    <section id="research" className="surface-light">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("research")}</h2>
        <ul className={styles.grid} role="list">
          {research.map((item) => (
            <li key={item.id} className={styles.card}>
              <p className={styles.meta}>
                <span className={styles.kind}>{kindLabels[item.kind]}</span>
                {/* نبود لینک/تاریخ کارت را ناقص نمی‌کند (چک‌لیست ticket 06) */}
                {item.date && (
                  <span className={styles.date}>{formatResearchDate(item.date)}</span>
                )}
              </p>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              {item.category && <p className={styles.category}>{item.category}</p>}
              {item.summary && <p className={styles.summary}>{item.summary}</p>}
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
        </ul>
      </div>
    </section>
  );
}
