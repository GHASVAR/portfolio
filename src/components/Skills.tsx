import { levelLabels, skills } from "@/data/skills.ts";
import { navLabel } from "@/data/nav.ts";
import styles from "./Skills.module.css";

export function Skills() {
  return (
    <section id="skills" className="surface-light">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("skills")}</h2>
        <ul className={styles.grid} role="list">
          {skills.map((skill) => (
            <li key={skill.id} className={styles.card}>
              <h3 className={styles.cardTitle}>
                {skill.name}
                {/* نام لاتین داخل span دوجهته (قاعده Q17) */}
                {skill.latinName && (
                  <span className={`${styles.latin} tech`} dir="ltr">
                    {skill.latinName}
                  </span>
                )}
              </h3>
              {/* بدون نوار درصدی (US8)؛ سطح همیشه متنی */}
              <span className={styles.level}>{levelLabels[skill.level]}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
