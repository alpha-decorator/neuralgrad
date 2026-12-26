"use client";
import { useEffect, useRef } from "react";
import { random } from "@/lib/stats";
import { colors } from "@/lib/theme";

/** x, y: its place in the picture. u, v: where it floats when the picture is scattered. */
type P = { x: number; y: number; u: number; v: number; c: number; a: number; s: number };
const W = 260, H = 150, LOOSE = 0.9, SHARP = 0.012;
const bend = (p: number[], t: number) => [0, 1].map((i) => (1 - t) ** 3 * p[i] + 3 * (1 - t) ** 2 * t * p[2 + i] + 3 * (1 - t) * t * t * p[4 + i] + t ** 3 * p[6 + i]);

/** Pictures made of fine dots, in the spirit of the cover. */
function make(of: string): P[] {
  const r = random(7), out: P[] = [];
  const dot = (x: number, y: number, c: number) => out.push({ x, y, c, s: 0.55 + 0.75 * r.u() ** 2, u: W / 2 + W * 0.21 * r.normal(), v: H / 2 + H * 0.22 * r.normal(), a: r.u() * 6.283 });
  const put = (x: number, y: number, c: number, wide = 2.2) => dot(x + wide * r.normal(), y + wide * r.normal(), c);
  const disc = (x: number, y: number, size: number, c: number, n: number) => { for (let i = 0; i < n; i++) { const a = r.u() * 6.283, d = size * Math.sqrt(r.u()); put(x + d * Math.cos(a), y + d * Math.sin(a), c, 0.3); } };
  const path = (p: number[], c: number, n: number, wide: number) => { for (let i = 0; i < n; i++) { const [x, y] = bend(p, r.u()); put(x, y, c, wide); } };
  const line = (x0: number, y0: number, x1: number, y1: number, c: number, n: number, wide: number) => { for (let i = 0; i < n; i++) { const t = r.u(); put(x0 + (x1 - x0) * t, y0 + (y1 - y0) * t, c, wide); } };
  if (of === "basics") {
    const s = [[30, 128, 30, 56, 46, 24, 72, 24], [72, 24, 106, 24, 106, 122, 146, 122], [146, 122, 196, 122, 226, 78, 236, 22]];
    for (let i = 0; i < 1300; i++) { const [x, y] = bend(s[i % 3], r.u()); put(x, y, i % 4 ? 1 : 0, 2); }
    disc(147, 84, 17, 2, 420);
  } else if (of === "foundations") { // a bell curve over its data, the average in orange
    const bell = (x: number) => 136 - 118 * Math.exp(-(((x - 130) / 38) ** 2) / 2);
    for (let k = -5; k <= 5; k++) { const x = 130 + k * 17, top = bell(x) + 11, tall = 136 - top, n = Math.round(tall * 2.2); for (let i = 0; i < n; i++) dot(x - 4.5 + 9 * r.u(), top + (tall * (i + r.u())) / n, k ? 0 : 2); }
    for (let x = 12; x < 248; x++) { // the line is fullest at the top and thins out at both ends
      const high = (136 - bell(x)) / 118, long = Math.hypot(1, bell(x + 1) - bell(x)), n = Math.round(long * (3 + 5 * high));
      for (let i = 0; i < n; i++) { const t = (i + r.u()) / n, off = (r.u() + r.u() - 1) * (0.9 + 2.3 * high), rise = bell(x + 1) - bell(x); dot(x + t - (off * rise) / long, bell(x + t) + off / long, 1); }
    }
  } else if (of === "algorithms") {
    for (let i = 0; i < 460; i++) put(80, 60, 1, 17); for (let i = 0; i < 460; i++) put(184, 94, 2, 17);
    path([96, 142, 108, 78, 162, 82, 176, 10], 0, 460, 0.9);
  } else if (of === "deep-learning") {
    const cols = [[28, 75, 122], [50, 100], [28, 75, 122], [75]].map((ys, c) => ys.map((y) => [34 + c * 64, y]));
    for (let c = 0; c < 3; c++) for (const a of cols[c]) for (const b of cols[c + 1]) line(a[0], a[1], b[0], b[1], 0, 38, 0.5);
    cols.forEach((col, c) => col.forEach(([x, y]) => disc(x, y, 9, c === 3 ? 2 : 1, 110)));
  } else if (of.endsWith("what-is-ml")) { // a handwritten 7
    line(82, 26, 176, 24, 1, 260, 3); line(176, 24, 118, 130, 1, 330, 3); line(106, 78, 164, 78, 2, 150, 2.4);
  } else if (of.endsWith("regression")) { // points and their line
    line(34, 126, 228, 26, 1, 420, 1);
    [[46, 92], [70, 136], [98, 66], [126, 108], [150, 42], [184, 80], [208, 14]].forEach(([x, y]) => disc(x, y, 7, 2, 60));
  } else { // three groups
    for (let i = 0; i < 240; i++) put(68, 48, 1, 13); for (let i = 0; i < 240; i++) put(192, 46, 2, 13); for (let i = 0; i < 240; i++) put(130, 112, 0, 13);
  }
  return out;
}

/** Scattered at rest, sharp when its button or link is hovered, focused or open. On touch screens a lesson's picture gathers as it reaches the middle. */
export function Grain({ of, on = false }: { of: string; on?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null), want = useRef(on), kick = useRef(() => {});
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, pts = make(of), host = el.closest("a, button")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(hover: none)").matches && host.tagName === "A";
    let near = false, seen = false, v = LOOSE, id = 0, before = 0, size = 0.6, tone = colors(el, "--p0", "--p1", "--p2");
    const draw = (t: number) => {
      const swirl = Math.sin(Math.min(1, v / LOOSE) * Math.PI) * 9;
      c.clearRect(0, 0, W, H);
      tone.forEach((color, k) => {
        c.fillStyle = color; c.globalAlpha = (k ? 1 : 0.75) - v * 0.3; c.beginPath();
        for (const p of pts) if (p.c === k) { const x = p.x + (p.u - p.x) * v + Math.sin(t / 1900 + p.a) * (3.2 * v) + Math.cos(p.a) * swirl, y = p.y + (p.v - p.y) * v + Math.cos(t / 2300 + p.a * 2) * (3.2 * v) + Math.sin(p.a) * swirl, r = size * p.s; c.moveTo(x + r, y); c.arc(x, y, r, 0, 6.283); }
        c.fill();
      });
    };
    const loop = (t: number) => {
      id = 0; if (!seen) return;
      const to = near || want.current ? SHARP : LOOSE;
      if (t - before > 28 || calm) { v = calm ? to : v + (to - v) * Math.min(1, (t - before) / 190); before = t; draw(calm ? 0 : t); }
      if (!calm) id = requestAnimationFrame(loop);
    };
    kick.current = () => { if (!id && seen) { before = Math.max(before, performance.now() - 40); id = requestAnimationFrame(loop); } };
    const fit = () => { const w = el.clientWidth || W, r = (w / W) * Math.min(2, devicePixelRatio); el.width = W * r; el.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); size = Math.max(0.75, Math.min(1.5, 200 / w)); draw(performance.now()); };
    const enter = () => { near = true; kick.current(); }, leave = () => { near = false; kick.current(); };
    const paint = () => { tone = colors(el, "--p0", "--p1", "--p2"); draw(performance.now()); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick.current(); }), mid = new IntersectionObserver(([e]) => { if (e.isIntersecting) enter(); else leave(); }, { rootMargin: "-28% 0px -28% 0px" }), ro = new ResizeObserver(fit);
    io.observe(el); ro.observe(el); if (touch) mid.observe(host);
    const on: [string, () => void][] = [["pointerenter", enter], ["focus", enter], ["blur", leave]]; if (!touch) on.push(["pointerleave", leave]);
    on.forEach(([k, f]) => host.addEventListener(k, f)); addEventListener("themechange", paint);
    return () => { cancelAnimationFrame(id); io.disconnect(); mid.disconnect(); ro.disconnect(); on.forEach(([k, f]) => host.removeEventListener(k, f)); removeEventListener("themechange", paint); };
  }, [of]);
  useEffect(() => { want.current = on; kick.current(); }, [on]);
  return <canvas ref={box} className="grain" aria-hidden />;
}
