"use client";
import { useEffect, useRef } from "react";
import { lite } from "@/lib/power";
import { colors } from "@/lib/theme";

/** Fine dust behind the lessons, as on the home page. It is drawn once and stays still: two moving layers of the size of the screen kept weak devices busy all the time. */
export function Dust() {
  const a = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    let last = 0;
    const draw = () => {
      const el = a.current; if (!el) return;
      const w = el.clientWidth, h = el.clientHeight, r = Math.min(lite() ? 1 : 1.5, devicePixelRatio), c = el.getContext("2d")!, tone = colors(el, "--p0", "--p1", "--p2");
      el.width = w * r; el.height = h * r; c.scale(r, r); last = w;
      for (let i = 0, n = Math.min(5200, (w * h) / 260) * (lite() ? 0.5 : 1); i < n; i++) {
        const x = Math.random(), y = Math.random(), size = 0.4 + Math.random() ** 2 * 0.8;
        c.fillStyle = tone[Math.random() < 0.3 ? 0 : x + (Math.random() - 0.5) * 0.5 < 0.5 ? 1 : 2]; /* Quiet behind the text in the middle. */ c.globalAlpha = (0.25 + Math.random() * 0.6) * (i % 2 ? 0.36 : 0.5) * (1 - 0.72 * Math.min(1, Math.min(x, 1 - x) / 0.26));
        c.beginPath(); c.arc(x * w, y * h, size, 0, 6.283); c.fill();
      }
    };
    // Phones change the height while scrolling; only a new width needs new dust.
    const fit = () => { if (a.current && Math.abs(a.current.clientWidth - last) > 1) draw(); };
    draw(); addEventListener("resize", fit); addEventListener("themechange", draw);
    return () => { removeEventListener("resize", fit); removeEventListener("themechange", draw); };
  }, []);
  return <canvas ref={a} className="dust" />;
}
