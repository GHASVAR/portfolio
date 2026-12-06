import { categoryLabels, levelLabels, skills } from "@/data/skills.ts";
import { navLabel } from "@/data/nav.ts";
import type { SkillCategory } from "@/data/types.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Skills.module.css";

// تیکت ۱۶ — Skill Matrix: دو پنل نامتقارن فنی/مدیریتی.
// سطح همیشه متنی است؛ بدون درصد/نوار/امتیازسازی (US8+Q25).
const groups: SkillCategory[] = ["technical", "managerial"];
const panelShapes = [styles.panelTech, ""];

export function Skills() {
  return (
    <section id="skills" className={`surface-light ${styles.skills}`}>
      <BinaryLayer />
      <div className={styles.inner}>
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          05
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.spanAll}`} data-reveal aria-hidden="true">
          05 / Skills
        </p>
        <h2 className={`${styles.title} ${styles.spanAll}`} data-reveal>
          {navLabel("skills")}
        </h2>
        <div className={styles.panels}>
          {groups.map((group, gi) => (
            <div
              key={group}
              className={`${styles.panel} ${panelShapes[gi]}`}
              data-reveal
            >
              <h3 className={styles.group}>{categoryLabels[group]}</h3>
              <ul className={styles.list} role="list">
                {skills
                  .filter((s) => s.category === group)
                  .map((s) => (
                    <li key={s.id} className={`${styles.item} ${fx.glow}`}>
                      <span className={styles.name}>
                        {s.name}
                        {/* نام لاتین داخل span دوجهته (قاعده Q17) */}
                        {s.latinName && (
                          <span className={`${styles.latin} tech`} dir="ltr">
                            {s.latinName}
                          </span>
                        )}
                      </span>
                      <span className={styles.level}>{levelLabels[s.level]}</span>
                    </li>
                  ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
