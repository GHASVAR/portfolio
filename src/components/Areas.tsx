import { areasOfInterest } from "@/data/areasOfInterest.ts";
import { navLabel } from "@/data/nav.ts";
import styles from "./Areas.module.css";

export function Areas() {
  return (
    <section id="areas" className="surface-light">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("areas")}</h2>
        <ul className={styles.grid} role="list">
          {areasOfInterest.map((area) => (
            <li key={area.id} className={styles.card}>
              <h3 className={styles.cardTitle}>{area.title}</h3>
              {/* کارت بدون why کامل رندر می‌شود (قاعده honesty) */}
              {area.why && <p className={styles.why}>{area.why}</p>}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
