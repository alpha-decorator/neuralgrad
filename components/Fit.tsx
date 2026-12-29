"use client";
import { useEffect, useRef } from "react";
import { colors } from "@/lib/theme";

/** Scattered dots become a curve while a form is filled, as a model fits its data. `at` runs from 0 to 1, and the ball stands there. */
export function Fit({ at }: { at: number }) {
  const ref = useRef<HTMLCanvasElement>(null), goal = useRef(at), wake = useRef(() => {});
  useEffect(() => { goal.current = at; wake.current(); }, [at]);
  useEffect(() => {
    const el = ref.current!, c = el.getContext("2d")!, still = matchMedia("(prefers-reduced-motion: reduce)");
    const curve = (t: number) => 1 / (1 + Math.exp(-9 * (t - 0.52)));
    const dots = Array.from({ length: 620 }, () => { const t = Math.random(); return { t, x: Math.random(), y: Math.random(), off: (Math.random() + Math.random() - 1) * 0.05, size: 0.7 + Math.random() ** 2 * 1.3, late: Math.random() }; });
    let w = 0, h = 0, tone: string[] = [], now = 0, frame = 0, before = 0;
    const X = (t: number) => w * (0.07 + 0.86 * t), Y = (v: number) => h * (0.86 - 0.7 * v);
    const draw = () => {
      c.clearRect(0, 0, w, h);
      for (const d of dots) {
        // Each dot has its own moment, so the curve grows out of the cloud and doesn’t shrink into itself.
        const k = Math.max(0, Math.min(1, (0.3 + now * 0.95 - d.late * 0.3) / 0.85)), g = k * k * (3 - 2 * k), x = d.x * w * (1 - g) + X(d.t) * g, y = d.y * h * (1 - g) + Y(curve(d.t) + d.off) * g;
        const far = Math.abs(y - Y(curve((x / w - 0.07) / 0.86))) / h;
        c.fillStyle = tone[far > 0.16 ? 1 : 0]; c.globalAlpha = 0.35 + 0.6 * g; c.beginPath(); c.arc(x, y, d.size * (w > 460 ? 1.3 : 1), 0, 6.283); c.fill();
      }
      const t = Math.max(0, now); c.globalAlpha = 1; c.fillStyle = tone[2]; c.beginPath(); c.arc(X(t), Y(curve(t)) - 11, 9, 0, 6.283); c.fill();
    };
    const step = (time: number) => {
      const dt = Math.min(50, time - before || 16); before = time; now += (goal.current - now) * (1 - Math.exp(-dt / 420));
      if (Math.abs(goal.current - now) < 0.001) now = goal.current;
      draw(); frame = now === goal.current ? 0 : requestAnimationFrame(step);
    };
    wake.current = () => { if (still.matches) { now = goal.current; draw(); } else if (!frame) { before = performance.now(); frame = requestAnimationFrame(step); } };
    const fit = () => { const r = Math.min(2, devicePixelRatio); w = el.clientWidth; h = el.clientHeight; el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); tone = colors(el, "--p1", "--p2", "--brand-orange"); draw(); };
    const size = new ResizeObserver(fit); size.observe(el); fit(); wake.current(); addEventListener("themechange", fit);
    return () => { cancelAnimationFrame(frame); size.disconnect(); removeEventListener("themechange", fit); };
  }, []);
  return <canvas ref={ref} className="entry-fit" aria-hidden />;
}
