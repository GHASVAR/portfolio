import { profile } from "@/data/profile.ts";
import { contactLabel, navItems, toPersianDigits } from "@/data/nav.ts";
import fx from "@/app/fx.module.css";
import styles from "./SiteNav.module.css";

export function SiteNav() {
  return (
    <header className={`surface-dark ${styles.header}`}>
      <nav className={styles.inner} aria-label="ناوبری اصلی">
        <a href="#hero" className={styles.brand}>
          {profile.faName}
        </a>
        <ul className={styles.links} role="list">
          {navItems.map((item) => (
            <li key={item.id}>
              <a href={`#${item.id}`} className={`${styles.link} ${fx.navLink}`}>
                {item.label}
                {item.count !== undefined && (
                  <span className={styles.count}>{toPersianDigits(item.count)}</span>
                )}
              </a>
            </li>
          ))}
        </ul>
        <a href="#contact" className={`${styles.cta} ${fx.hoverLift}`}>
          {contactLabel}
        </a>
      </nav>
    </header>
  );
}
