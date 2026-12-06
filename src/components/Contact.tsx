import { contactMethods, emailAria, externalAria } from "@/data/profile.ts";
import { BinaryLayer } from "./BinaryLayer.tsx";
import fx from "@/app/fx.module.css";
import styles from "./Contact.module.css";

// Contact و Footer تیره (قاعده ریتم تیره↔روشن، ticket 03)؛ فرم تماس ممنوع (US10).
// ایمیل/لینکدین/تلگراف عیناً از contactMethods (تک‌منبع profile).
// تیکت ۱۶ اصلاحی: بخش پایانی مینیمال — سطر «بیا صحبت کنیم» حذف؛ تیتر اختصاصی
// «ارتباط با من» (برچسب ناوبری «تماس» در SiteNav دست‌نخورده).
export function Contact() {
  return (
    <section id="contact" className={`surface-dark ${styles.contact}`}>
      <BinaryLayer dense />
      <div className={styles.inner}>
        <span className={`${fx.numeral} ${fx.numeralGhost}`} aria-hidden="true">
          06
        </span>
        <p className={`${fx.eyebrow} ${fx.numeral} ${styles.spanAll}`} data-reveal aria-hidden="true">
          06 / Contact
        </p>
        <h2 className={`${styles.title} ${styles.spanAll}`} data-reveal>
          ارتباط با من
        </h2>
        <ul className={styles.list} role="list">
          {contactMethods.map((m, i) => (
            <li key={m.id} className={styles.entry} data-reveal>
              <span className={`${fx.numeral} ${styles.num}`} aria-hidden="true">
                {String(i + 1).padStart(2, "0")}
              </span>
              {m.id === "email" ? (
                <a
                  className={`${styles.link} ${fx.glow} ${fx.glowStrong} tech`}
                  dir="ltr"
                  href={m.href}
                  aria-label={emailAria(m.label)}
                >
                  {m.label}
                </a>
              ) : (
                <a
                  className={`${styles.link} ${fx.glow} ${fx.glowStrong} tech`}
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
