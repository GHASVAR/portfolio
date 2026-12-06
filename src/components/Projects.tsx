import { navLabel } from "@/data/nav.ts";
import { newWindowHint } from "@/data/profile.ts";
import { projects, repoLabel, statusLabels } from "@/data/projects.ts";
import styles from "./Projects.module.css";

export function Projects() {
  return (
    <section id="projects" className="surface-light">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("projects")}</h2>
        <ul className={styles.grid} role="list">
          {projects.map((item) => (
            <li key={item.id} className={styles.card}>
              <h3 className={styles.cardTitle}>{item.title}</h3>
              {/* برچسب وضعیت متنی الزامی (US6)؛ رنگ فقط پس‌زمینه، متن همیشه ink */}
              <span className={`${styles.status} ${styles[item.status]}`}>
                {statusLabels[item.status]}
              </span>
              {/* کارت بدون لینک/خلاصه/هدف کامل رندر می‌شود (قاعده honesty) */}
              {item.summary && <p className={styles.text}>{item.summary}</p>}
              {item.goal && <p className={styles.text}>{item.goal}</p>}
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
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
