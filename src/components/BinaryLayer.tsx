import styles from "@/app/fx.module.css";

// LCG قطعی (seed ثابت) — خروجی server و client یکسان تا hydration mismatch نشود.
function seeded(seed: number) {
  let s = seed;
  return () => {
    s = (s * 48271) % 2147483647;
    return s / 2147483647;
  };
}

const COUNT = 48;

// تیکت ۲۲: مینیمال و ظریف — ارقام مستقل 0/1، بدون رشته/الگوی تکراری؛
// peak و اندازه از خود جدول تصادفی‌اند (nth-child نه) تا هیچ ریتم قابل تشخیصی نماند.
const DIGITS = (() => {
  const rand = seeded(20261206);
  return Array.from({ length: COUNT }, (_, i) => {
    const up = rand() < 0.7; // بیشتر عمودی، بعضی افقی (حس جریان داده)
    const dist = 40 + rand() * 70;
    let x = rand() * 90;
    const yRaw = rand() * 92;
    let y = yRaw < 20 ? 20 + rand() * 72 : yRaw; // نوار بالای section (تیتر) خلوت
    // فضای تنفس اطراف تیتر/متن مرکزی: پرتاب مجدد به حاشیه‌ها
    if (x > 24 && x < 74 && y > 22 && y < 64) {
      x = rand() < 0.5 ? rand() * 18 : 76 + rand() * 16;
    }
    return {
      x: x.toFixed(1),
      y: y.toFixed(1),
      size: (0.6 + rand() * 1.5).toFixed(2), // اندازه‌های پیوسته و متفاوت
      peak: (0.06 + rand() * 0.08).toFixed(3), // طلایی مات: ۰.۰۶–۰.۱۴ در بخش روشن
      dur: (24 + rand() * 30).toFixed(1),
      delay: (-rand() * 50).toFixed(1), // delay منفی = شروع میانه مسیر، بدون ظاهرشدن ناگهانی
      dx: up ? (rand() * 14 - 7).toFixed(1) : (rand() < 0.5 ? -1 : 1) * dist,
      dy: up ? (rand() < 0.5 ? -1 : 1) * dist : (rand() * 10 - 5).toFixed(1),
      ch: rand() < 0.5 ? "0" : "1",
      i,
    };
  });
})();

// همه لایه‌ها scoped: داخل section، position:absolute، با بخش اسکرول می‌شوند (تیکت ۱۹)
// تیکت ۲۲: کاهش تراکم (۲۶→۱۲ معمولی، ۳۶→۱۶ ویترین)؛ موبایل با 4n باز هم کمتر
function pick(dense: boolean) {
  if (dense) return DIGITS.slice(0, 16);
  return DIGITS.slice(16, 28);
}

export function BinaryLayer({ dense = false }: { dense?: boolean }) {
  return (
    <div
      className={`${styles.binary} ${styles.binarySc} ${
        dense ? styles.binaryDense : ""
      }`}
      aria-hidden="true"
    >
      {pick(dense).map((d) => (
        <span
          key={d.i}
          className={styles.digit}
          style={
            {
              left: `${d.x}%`,
              top: `${d.y}%`,
              fontSize: `${(+d.size * 0.75).toFixed(2)}rem`,
              "--peak": d.peak,
              "--dur": `${d.dur}s`,
              "--dx": `${d.dx}%`,
              "--dy": `${d.dy}%`,
              animationDelay: `${d.delay}s`,
            } as React.CSSProperties
          }
        >
          {d.ch}
        </span>
      ))}
    </div>
  );
}
