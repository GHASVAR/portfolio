import { navLabel } from "@/data/nav.ts";
import { newWindowHint } from "@/data/profile.ts";
import { projects, repoLabel, statusLabels } from "@/data/projects.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Projects.module.css";

// تیکت ۱۶ — ویترین ترکیبی: پروژه پیشرو پنل بزرگ، بقیه ردیف editorial.
// planned هرگز شبیه تکمیل‌شده نیست: خط‌چین + کم‌رنگ + بدون خلاصه (داده گواه است).

export function Projects() {
  const [lead, ...rest] = projects;
  return (
    <section id="projects" className={`surface-light ${styles.projects}`}>
      <BinaryLayer dense />
      <div className={styles.inner}>
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          04
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.spanAll}`} data-reveal aria-hidden="true">
          04 / Projects
        </p>
        <h2 className={`${styles.title} ${styles.spanAll}`} data-reveal>
          {navLabel("projects")}
        </h2>

        {lead && (
          <article
            className={`${styles.featured} ${fx.lift} ${fx.glow} ${fx.tilt}`}
            data-reveal
          >
            <div className={styles.head}>
              <span className={`${fx.numeral} ${styles.idx}`} aria-hidden="true">
                01
              </span>
              <span className={`${styles.status} ${styles[lead.status]}`}>
                {statusLabels[lead.status]}
              </span>
            </div>
            <h3 className={styles.cardTitle}>{lead.title}</h3>
            {lead.summary && <p className={styles.text}>{lead.summary}</p>}
            {lead.goal && <p className={styles.text}>{lead.goal}</p>}
            {lead.repoUrl && (
              <a
                className={styles.repo}
                href={lead.repoUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${lead.title} — ${repoLabel} ${newWindowHint}`}
              >
                {repoLabel}
              </a>
            )}
          </article>
        )}

        {rest.length > 0 && (
          <ol className={styles.rows} role="list">
            {rest.map((item, i) => (
              <li
                key={item.id}
                className={`${styles.row} ${item.status === "planned" ? styles.dashed : ""} ${fx.lift} ${fx.glow}`}
                data-reveal
              >
                <span className={`${fx.numeral} ${styles.idx}`} aria-hidden="true">
                  {String(i + 2).padStart(2, "0")}
                </span>
                <div className={styles.body}>
                  <h3 className={styles.cardTitle}>{item.title}</h3>
                  {item.summary && <p className={styles.text}>{item.summary}</p>}
                  {item.goal && <p className={styles.text}>{item.goal}</p>}
                </div>
                <div className={styles.aside}>
                  <span className={`${styles.status} ${styles[item.status]}`}>
                    {statusLabels[item.status]}
                  </span>
                  {item.repoUrl && (
                    <a
                      className={styles.repo}
                      href={item.repoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`${item.title} — ${repoLabel} ${newWindowHint}`}
                    >
                      {repoLabel}
                    </a>
                  )}
                </div>
              </li>
            ))}
          </ol>
        )}
      </div>
    </section>
  );
}
