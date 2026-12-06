import { about, emblemAlt } from "@/data/about.ts";
import { navLabel } from "@/data/nav.ts";
import styles from "./About.module.css";

export function About() {
  return (
    <section id="about" className="surface-light">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("about")}</h2>
        <p className={styles.bio}>{about.bio}</p>
        {/* سفر یادگیری: روایت متنی؛ تایم‌لاین بصری نه (spec/ticket 05) */}
        {about.journey.map((p, i) => (
          <p key={i} className={styles.para}>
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
        ))}
      </div>
    </section>
  );
}
