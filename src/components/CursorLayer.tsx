"use client";

import { useEffect } from "react";
import styles from "@/app/fx.module.css";

// تنها Client Component پروژه (تیکت ۱۵): موقعیت موس را در varهای CSS روی :root
// می‌نویسد (بدون React state)؛ رندر هاله‌ها کاملاً CSS است.
export function CursorLayer() {
  useEffect(() => {
    const root = document.documentElement;
    const spot = document.getElementById("fx-spot");
    if (!spot) return;

    // touch/کیبورد/reduced-motion → هیچ listener و هیچ RAF نصب نمی‌شود
    if (
      !window.matchMedia("(hover: hover) and (pointer: fine)").matches ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    let tx = innerWidth / 2;
    let ty = innerHeight / 2;
    let gx = -1;
    let gy = -1;
    let timer = 0;
    let visible = false;

    const step = () => {
      // lerp سبک؛ shortcut: تایمر ۱۶ms به‌جای rAF — در tab پنهان/automated
      // requestAnimationFrame pause می‌شود و هاله پشت سر موس قفل می‌شد.
      timer = 0;
      gx += (tx - gx) * 0.16;
      gy += (ty - gy) * 0.16;
      root.style.setProperty("--mx", `${gx.toFixed(1)}px`);
      root.style.setProperty("--my", `${gy.toFixed(1)}px`);
      if (Math.abs(tx - gx) < 0.5 && Math.abs(ty - gy) < 0.5) {
        if (!visible) spot.classList.remove(styles.spotOn);
      } else {
        timer = window.setTimeout(step, 16);
      }
    };

    const wake = () => {
      if (!timer) timer = window.setTimeout(step, 16);
    };

    // کارت tilt فعال: هندسه یک‌بار در enter خوانده می‌شود (بدون layout thrash)
    let card: HTMLElement | null = null;
    let rect: DOMRect | null = null;

    const clearCard = () => {
      card?.style.removeProperty("--tx");
      card?.style.removeProperty("--ty");
      card?.removeEventListener("pointerleave", onCardLeave);
      card = null;
      rect = null;
    };

    function onCardLeave() {
      clearCard();
    }

    const onMove = (e: PointerEvent) => {
      tx = e.clientX;
      ty = e.clientY;
      if (!visible) {
        visible = true;
        gx = tx;
        gy = ty;
        spot.classList.add(styles.spotOn);
      }
      wake();

      const hit = (e.target as Element).closest?.('[class*="tilt"]') as HTMLElement | null;
      if (hit !== card) {
        clearCard();
        card = hit;
        rect = card ? card.getBoundingClientRect() : null;
        card?.addEventListener("pointerleave", onCardLeave);
      }
      if (card && rect && rect.width > 0) {
        const px = (tx - rect.left) / rect.width;
        const py = (ty - rect.top) / rect.height;
        card.style.setProperty("--gx", px.toFixed(3));
        card.style.setProperty("--gy", py.toFixed(3));
        card.style.setProperty("--tx", `${((px - 0.5) * 2.5).toFixed(2)}deg`);
        card.style.setProperty("--ty", `${((0.5 - py) * 2.5).toFixed(2)}deg`);
      }
    };

    const onLeave = () => {
      visible = false;
      clearCard();
      wake();
    };

    addEventListener("pointermove", onMove, { passive: true });
    document.addEventListener("pointerleave", onLeave);
    return () => {
      removeEventListener("pointermove", onMove);
      document.removeEventListener("pointerleave", onLeave);
      if (timer) window.clearTimeout(timer);
    };
  }, []);

  return <div id="fx-spot" className={styles.spot} aria-hidden="true" />;
}
