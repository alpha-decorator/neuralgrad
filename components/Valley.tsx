"use client";
import { useEffect, useRef } from "react";
import { lite, sharp } from "@/lib/power";
import { colors } from "@/lib/theme";

/** A landscape of losses. The ball follows its slope, which is gradient descent, until it lies at the lowest point. */
const high = (x: number, z: number) => 0.34 * ((x - 0.3) ** 2 * 0.5 + z * z * 0.9) - 0.62 * Math.exp(-((x - 0.55) ** 2 + (z - 0.05) ** 2) / 0.2) - 0.2 * Math.exp(-((x + 0.95) ** 2 + (z - 0.3) ** 2) / 0.12) + 0.3 * Math.exp(-((x + 0.35) ** 2 + (z + 0.35) ** 2) / 0.16) + 0.16 * Math.sin(x * 2.3 + 1) * Math.cos(z * 2.6);
const E = 1e-3, slope = (x: number, z: number) => [(high(x + E, z) - high(x - E, z)) / 2 / E, (high(x, z + E) - high(x, z - E)) / 2 / E];
const walk = (() => { const p: [number, number][] = [[-0.38, -0.62]]; for (let i = 0; i < 260; i++) { const [x, z] = p[i], [a, b] = slope(x, z); p.push([x - a * 0.03, z - b * 0.03]); } return p; })();
const RISE = 1500, ROLL = 4200;

export function Valley() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, nx = lite() ? 76 : 132, nz = lite() ? 30 : 50;
    let id = 0, seen = false, first = true, began = -1, now = calm ? 1e5 : 0, w = 0, h = 0, tone = [""], turn = 0, want = 0;
    const draw = () => {
      if (!w) return; c.clearRect(0, 0, w, h);
      const up = 1 - (1 - Math.min(1, now / RISE)) ** 3, angle = -0.16 + turn * 0.16 + 0.16 * Math.min(1, now / (RISE + ROLL)), cos = Math.cos(angle), sin = Math.sin(angle), size = Math.max(w * 0.42, 300);
      const place = (x: number, y: number, z: number) => { const a = x * cos - z * sin, b = x * sin + z * cos, far = 1 / (2.55 + b); return [w / 2 + a * size * far * 2.1, h * 0.34 + (0.34 - y * 0.62 * up) * Math.min(size, h * 1.05) * far * 1.9, far]; };
      const paths = Array.from({ length: 5 }, () => new Path2D());
      for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) {
        const x = (i / (nx - 1) - 0.5) * 4.4, z = 1.15 - (j / (nz - 1)) * 2.3, y = high(x, z), [a, b, far] = place(x, y, z); if (a < -4 || a > w + 4 || b > h) continue;
        const r = Math.max(0.5, far * 2.5 * Math.min(1.15, size / 560)), edge = Math.min(1, (2.2 - Math.abs(x)) / 0.9, (1.15 - Math.abs(z)) / 0.35), lit = Math.max(0, Math.min(4, Math.floor((0.25 + (0.62 - y) * 0.75) * edge * 5))); paths[lit].moveTo(a + r, b); paths[lit].arc(a, b, r, 0, 6.283);
      }
      c.fillStyle = tone[0]; paths.forEach((p, i) => { c.globalAlpha = (0.1 + i * 0.21) * up; c.fill(p); });
      const t = Math.min(1, Math.max(0, (now - RISE * 0.7) / ROLL)), at = Math.round((1 - (1 - t) ** 2) * (walk.length - 1)), lift = 0.05; if (now < RISE * 0.55) { c.globalAlpha = 1; return; }
      c.fillStyle = tone[1]; for (let i = 0; i < Math.min(at - 6, walk.length * 0.42); i += 4) { const [x, z] = walk[i], [a, b, far] = place(x, high(x, z) + 0.01, z); c.globalAlpha = 0.25 + 0.6 * (i / walk.length); c.beginPath(); c.arc(a, b, far * 4, 0, 7); c.fill(); }
      const [x, z] = walk[at], [a, b, far] = place(x, high(x, z) + lift, z); c.globalAlpha = Math.min(1, (now - RISE * 0.55) / 300); c.beginPath(); c.arc(a, b, far * Math.max(15, size * 0.045), 0, 7); c.fill(); c.globalAlpha = 1;
    };
    const step = (t: number) => { id = 0; if (!seen) { began = -1; return; } if (began < 0) began = t - now; now = t - began; turn += (want - turn) * 0.08; draw(); if (now < RISE + ROLL || Math.abs(want - turn) > 0.004) id = requestAnimationFrame(step); };
    const go = () => { if (!calm && seen && !id) id = requestAnimationFrame(step); }, tilt = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; want = (e.clientX / innerWidth - 0.5) * 2; go(); };
    const fit = () => { const q = el.getBoundingClientRect(), r = sharp(); w = q.width; h = q.height; el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); draw(); }, paint = () => { tone = colors(el, "--t0", "--brand-orange"); draw(); };
    const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { if (e.intersectionRatio > 0.35) first = false; seen = !first && e.isIntersecting; go(); }, { threshold: [0, 0.35] });
    paint(); ro.observe(el); io.observe(el); addEventListener("themechange", paint); el.parentElement!.addEventListener("pointermove", tilt, { passive: true });
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); removeEventListener("themechange", paint); el.parentElement?.removeEventListener("pointermove", tilt); };
  }, []);
  return <canvas ref={box} className="valley" aria-hidden />;
}
