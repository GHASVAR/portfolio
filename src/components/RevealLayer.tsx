"use client";

import { useEffect } from "react";

// Client Component دوم پروژه (تیکت ۱۶ / مرحله E): reveal هنگام ورود به viewport
// و progress خط تایم‌لاین. بدون scroll listener و بدون React state.
export function RevealLayer() {
  useEffect(() => {
    if (!("IntersectionObserver" in window)) return;

    // فقط وقتی CSS اجازه مخفی‌کردن دارد این کلاس اضافه می‌شود → بدون JS محتوا کامل است
    document.documentElement.classList.add("js-reveal");

    const reveal = new IntersectionObserver(
      (entries, obs) => {
        for (const e of entries) {
          if (!e.isIntersecting) continue;
          // تیکت ۲۰: Stagger ۹۰ms بین خواهرهای data-reveal (سقف ۵۴۰ms)؛ فقط یک‌بار،
          // روی property انیمیشن reveal (--rd) — هاور/tilt دست‌نخورده
          const el = e.target as HTMLElement;
          const sibs = [...(el.parentElement?.children ?? [])];
          const i = sibs.indexOf(el);
          const d = Math.min(Math.max(i, 0) * 90, 540);
          if (d > 0) el.style.setProperty("--rd", `${d}ms`);
          el.setAttribute("data-reveal-on", "");
          obs.unobserve(el); // یک‌بار؛ انیمیشن تکراری نداریم
        }
      },
      { rootMargin: "0px 0px -12% 0px", threshold: 0.08 },
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => reveal.observe(el));

    // progress تایم‌لاین: درصد ورود عنصر، روی خودِ خط به‌صورت --tl
    const rail = document.querySelector<HTMLElement>("[data-fill]");
    let railObs: IntersectionObserver | null = null;
    if (rail) {
      railObs = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              rail.style.setProperty("--tl", e.intersectionRatio.toFixed(3));
            }
          }
        },
        { threshold: Array.from({ length: 21 }, (_, i) => i / 20) },
      );
      railObs.observe(rail);
    }

    return () => {
      reveal.disconnect();
      railObs?.disconnect();
    };
  }, []);

  return null;
}
