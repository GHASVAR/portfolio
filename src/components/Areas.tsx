import { areasOfInterest } from "@/data/areasOfInterest.ts";
import { navLabel } from "@/data/nav.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Areas.module.css";

// تیکت ۱۶ — چهار پنل نامتقارن؛ ترتیب داده = ترتیب نمایش؛ متن‌ها عین‌اند.
const shapes = [styles.p1, styles.p2, styles.p3, styles.p4];

export function Areas() {
  return (
    <section id="areas" className={`surface-light ${styles.areas}`}>
      <BinaryLayer />
      <div className={styles.inner}>
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          02
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.spanAll}`} data-reveal aria-hidden="true">
          02 / Areas
        </p>
        <h2 className={`${styles.title} ${styles.spanAll}`} data-reveal>
          {navLabel("areas")}
        </h2>
        <ul className={styles.grid} role="list">
          {areasOfInterest.map((area, i) => (
            <li
              key={area.id}
              className={`${styles.card} ${shapes[i]} ${fx.lift} ${fx.glow} ${fx.tilt}`}
              data-reveal
            >
              <span className={`${fx.numeral} ${styles.num}`} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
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
