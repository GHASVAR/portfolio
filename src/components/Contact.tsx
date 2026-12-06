import { contactMethods, emailAria, externalAria } from "@/data/profile.ts";
import { navLabel } from "@/data/nav.ts";
import styles from "./Contact.module.css";

// Contact و Footer تیره (قاعده ریتم تیره↔روشن، ticket 03)؛ فرم تماس ممنوع (US10).
export function Contact() {
  return (
    <section id="contact" className="surface-dark">
      <div className={styles.inner}>
        <h2 className={styles.title}>{navLabel("contact")}</h2>
        <ul className={styles.list} role="list">
          {contactMethods.map((m) => (
            <li key={m.id}>
              {m.id === "email" ? (
                <a
                  className={`${styles.link} tech`}
                  dir="ltr"
                  href={m.href}
                  aria-label={emailAria(m.label)}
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
                  aria-label={externalAria(m.label)}
                >
                  {m.label}
                </a>
              )}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
