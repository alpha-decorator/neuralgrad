"use client";
import { useEffect } from "react";

const parts = ".btn, .theme, .dock-back, .brushes button, .tea button, .choose button, .bins button, .ask button", PULL = 3;

/** Makes every button answer the pointer: a light follows it, the button leans toward it, and a press sends out a ripple. */
export function Touch() {
  useEffect(() => {
    const calm = matchMedia("(prefers-reduced-motion: reduce)");
    let last: HTMLElement | null = null;
    const free = () => { last?.style.removeProperty("--tx"); last?.style.removeProperty("--ty"); last = null; };
    const light = (e: PointerEvent) => {
      const el = (e.target as Element | null)?.closest?.<HTMLButtonElement>(parts) ?? null;
      if (el !== last) free();
      if (!el || el.disabled) return null;
      const r = el.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
      el.style.setProperty("--mx", `${x.toFixed(1)}px`); el.style.setProperty("--my", `${y.toFixed(1)}px`);
      if (e.pointerType === "mouse" && !calm.matches && el.matches(".btn, .theme")) {
        el.style.setProperty("--tx", `${((x / r.width - 0.5) * 2 * PULL).toFixed(2)}px`); el.style.setProperty("--ty", `${((y / r.height - 0.5) * 2 * PULL).toFixed(2)}px`);
      }
      last = el;
      return { el, far: Math.hypot(Math.max(x, r.width - x), Math.max(y, r.height - y)) };
    };
    const move = (e: PointerEvent) => { if (e.pointerType === "mouse") light(e); };
    const down = (e: PointerEvent) => {
      const hit = light(e);
      if (hit && !calm.matches) hit.el.animate({ "--wave-r": ["0px", `${(hit.far * 1.5).toFixed(0)}px`], "--wave-a": [1, 0] } as PropertyIndexedKeyframes, { duration: 750, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
    };
    addEventListener("pointermove", move, { passive: true }); addEventListener("pointerdown", down, { passive: true }); document.documentElement.addEventListener("pointerleave", free);
    return () => { removeEventListener("pointermove", move); removeEventListener("pointerdown", down); document.documentElement.removeEventListener("pointerleave", free); };
  }, []);
  return null;
}
