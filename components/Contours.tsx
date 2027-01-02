"use client";
import { useEffect, useRef } from "react";
import { lite, sharp } from "@/lib/power";
import { colors } from "@/lib/theme";

const chaos = (a: number, b: number) => { const q = Math.sin(a * 127.1 + b * 311.7) * 43758.5453; return q - Math.floor(q); };

/** The background of the home page and of the curriculum: dots scattered over the whole page, a little brighter along wide, soft currents. They move with the page, more slowly than the text, so nothing is drawn while nobody scrolls. `cover`: absent on the first screen, which has its own dots. */
export function Contours({ cover = false }: { cover?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches || lite(), LEVELS = 5; let w = 0, h = 0, id = 0, tone = [""], top = 0;
    const draw = () => {
      id = 0; if (!w) return; c.clearRect(0, 0, w, h);
      const small = w < 700, gap = small ? 15 : 17, move = calm ? 0 : scrollY * 0.45, from = top - scrollY, paths = Array.from({ length: LEVELS * 2 }, () => new Path2D());
      for (let j = Math.floor(move / gap) - 1; (j - 1) * gap - move < h; j++) {
        const Y = j * gap, rise = Math.min(1, (Y - move - from) / 260); if (rise <= 0) continue;
        for (let i = 0; i * gap < w + gap; i++) {
          // Every dot has its own place, far from the grid.
          const u = chaos(i, j), x = (i + (u - 0.5) * 1.7) * gap, y = (j + (chaos(j + 9, i) - 0.5) * 1.7) * gap - move, a = i * gap - w / 2, v = Math.sin(a * 0.0034 + 1.5 * Math.sin(Y * 0.0023)) + Math.cos(Y * 0.0041 + 1.2 * Math.sin(a * 0.0027 + 1)) + 0.35 * Math.sin((a + Y) * 0.0061);
          const near = Math.abs(Math.cos(v * 2.3)) ** 2.2, light = (0.16 + near * 0.5 + u * u * 0.34) * (small ? 0.72 : 1) * rise, step = Math.min(LEVELS - 1, Math.floor(light * LEVELS)), r = 0.5 + near * 0.25 + u ** 4 * 0.75, p = paths[step + (v + u * 2.4 > 2.5 ? LEVELS : 0)];
          p.rect(x - r, y - r, r * 2, r * 2);
        }
      }
      paths.forEach((p, i) => { c.globalAlpha = 0.1 + (i % LEVELS) * 0.13; c.fillStyle = tone[i < LEVELS ? 0 : 1]; c.fill(p); }); c.globalAlpha = 1;
    };
    const go = () => { if (!id) id = requestAnimationFrame(draw); }, fit = () => { const r = Math.min(1.5, sharp()); w = el.clientWidth; h = el.clientHeight; top = cover ? innerHeight * 0.94 : -innerHeight; el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); draw(); }, paint = () => { tone = colors(el, "--t0", "--t1"); draw(); };
    const ro = new ResizeObserver(fit); paint(); ro.observe(el); addEventListener("scroll", go, { passive: true }); addEventListener("themechange", paint);
    return () => { cancelAnimationFrame(id); ro.disconnect(); removeEventListener("scroll", go); removeEventListener("themechange", paint); };
  }, [cover]);
  return <canvas ref={box} className="contours" aria-hidden />;
}
