import { contactMethods, copyrightNotice } from "@/data/profile.ts";
import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={`surface-dark ${styles.footer}`}>
      <div className={styles.inner}>
        {/* عیناً دیکته‌شده؛ بدون سال میلادی (تصمیم علی ۲۰۲۶-۱۲-۰۶) */}
        <p className={styles.copy}>{copyrightNotice}</p>
        <ul className={styles.links} role="list">
          {contactMethods.map((m) => (
            <li key={m.id}>
              {m.id === "email" ? (
                <a
                  className={`${styles.link} tech`}
                  dir="ltr"
                  href={m.href}
                  aria-label={`ارسال ایمیل: ${m.label}`}
                >
                  {m.label}
                </a>
              ) : (
                <a
                  className={`${styles.link} tech`}
                  dir="ltr"
                  href={m.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${m.label} (باز شدن در پنجره جدید)`}
                >
                  {m.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
