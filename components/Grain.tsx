"use client";
import { useEffect, useRef } from "react";
import { clock, sharp } from "@/lib/power";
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
  } else if (of.endsWith("what-is-ml")) { // a machine that learns: a robot over an open book
    for (const [a, b, c, d] of [[88, 28, 172, 28], [88, 84, 172, 84], [88, 28, 88, 84], [172, 28, 172, 84]]) line(a, b, c, d, 1, 210, 1.7);
    line(130, 26, 130, 13, 1, 50, 1); disc(130, 9, 6, 2, 90); disc(111, 54, 8, 0, 120); disc(149, 54, 8, 0, 120); line(118, 72, 142, 72, 0, 60, 1);
    line(77, 48, 77, 66, 1, 70, 1.8); line(183, 48, 183, 66, 1, 70, 1.8);
    for (const m of [-1, 1]) { path([130, 112, 130 + 22 * m, 96, 130 + 52 * m, 96, 130 + 84 * m, 104], 2, 230, 1.3); path([130, 142, 130 + 22 * m, 126, 130 + 52 * m, 126, 130 + 84 * m, 134], 2, 230, 1.3); line(130 + 84 * m, 104, 130 + 84 * m, 134, 2, 90, 1.3); for (const y of [111, 120]) line(130 + 24 * m, y - 3, 130 + 68 * m, y - 1, 0, 45, 0.8); }
    line(130, 112, 130, 142, 2, 90, 1.3);
  } else if (of.endsWith("regression")) { // points and their line
    line(34, 126, 228, 26, 1, 420, 1);
    [[46, 92], [70, 136], [98, 66], [126, 108], [150, 42], [184, 80], [208, 14]].forEach(([x, y]) => disc(x, y, 7, 2, 60));
  } else if (of === "Basic math") { // plus, times, equals
    line(22, 75, 78, 75, 1, 230, 3); line(50, 47, 50, 103, 1, 230, 3);
    line(108, 53, 152, 97, 2, 230, 3); line(108, 97, 152, 53, 2, 230, 3);
    line(184, 62, 240, 62, 0, 230, 3); line(184, 88, 240, 88, 0, 230, 3);
  } else if (of === "Linear algebra") { // two arrows and the area between them
    for (let i = 0; i < 420; i++) { const a = r.u(), b = r.u(); dot(44 + 118 * a + 48 * b, 128 - 22 * a - 82 * b, 0); }
    line(44, 128, 162, 106, 1, 300, 2); line(162, 106, 145, 98, 1, 70, 2); line(162, 106, 149, 119, 1, 70, 2);
    line(44, 128, 92, 46, 2, 260, 2); line(92, 46, 91, 65, 2, 70, 2); line(92, 46, 75, 56, 2, 70, 2);
  } else if (of === "Calculus and optimization") { // a valley and the slope at one place
    path([26, 18, 78, 176, 156, 176, 234, 18], 1, 640, 1.8);
    line(18, 40, 124, 146, 0, 240, 0.8); disc(71, 93, 13, 2, 260);
  } else if (of === "Descriptive statistics") { // a box plot
    line(18, 75, 70, 75, 0, 130, 1.4); line(176, 75, 240, 75, 0, 160, 1.4); line(18, 55, 18, 95, 0, 110, 1.4); line(240, 55, 240, 95, 0, 110, 1.4);
    for (const [a, b, c, d] of [[70, 34, 176, 34], [70, 116, 176, 116], [70, 34, 70, 116], [176, 34, 176, 116]]) line(a, b, c, d, 1, 210, 1.8);
    line(112, 34, 112, 116, 2, 300, 2.4);
  } else if (of === "Probability") { // a die
    for (const [a, b, c, d] of [[76, 21, 184, 21], [76, 129, 184, 129], [76, 21, 76, 129], [184, 21, 184, 129]]) line(a, b, c, d, 1, 230, 1.8);
    for (const [x, y] of [[103, 48], [157, 48], [130, 75], [103, 102], [157, 102]]) disc(x, y, 10, x === 130 ? 2 : 0, 120);
  } else if (of === "Inferential statistics") { // a crowd and the few that were asked
    for (let i = 0; i < 9; i++) for (let k = 0; k < 5; k++) { const x = 26 + i * 26, y = 21 + k * 27, asked = Math.hypot(x - 169, y - 75) < 42; disc(x, y, 6.5, asked ? 2 : 0, asked ? 34 : 14); }
    for (let i = 0; i < 520; i++) { const a = r.u() * 6.283; put(169 + 52 * Math.cos(a), 75 + 52 * Math.sin(a), 1, 1.4); }
  } else if (of === "Graphs") { // nodes, links, and a path through them
    const n = [[34, 80], [92, 28], [104, 122], [166, 62], [226, 114], [218, 24]];
    for (const [a, b] of [[0, 2], [1, 2], [2, 4], [3, 5], [4, 5]]) line(n[a][0], n[a][1], n[b][0], n[b][1], 0, 90, 0.8);
    for (const [a, b] of [[0, 1], [1, 3], [3, 4]]) line(n[a][0], n[a][1], n[b][0], n[b][1], 2, 170, 1.4);
    n.forEach(([x, y]) => disc(x, y, 12, 1, 130));
  } else if (of === "Python") { // a silly snake: a wavy body with stripes, googly eyes, a grin and its tongue out
    const wave = (x: number) => 104 - 24 * Math.sin((x - 12) / 19.5) * Math.min(1, x / 60);
    for (let i = 0; i < 1500; i++) { const x = 8 + 150 * r.u() ** 0.8, thick = 3 + 9 * Math.min(1, x / 70), y = wave(x), long = Math.hypot(1, wave(x + 1) - y), off = thick * (2 * r.u() - 1); dot(x - (off * (wave(x + 1) - y)) / long, y + off / long, x % 25 < 6 && x > 30 ? 2 : 1); }
    path([154, 84, 164, 104, 176, 96, 176, 66], 1, 330, 4.6);
    const eyes = [[168, 27, 172, 31], [199, 24, 203, 19]]; // the middle of each eye, and where it looks
    for (let i = 0; i < 900; i++) { const k = r.u() * 6.283, d = Math.sqrt(r.u()), x = 184 + 37 * d * Math.cos(k), y = 53 + 22 * d * Math.sin(k), grin = 54 + 10 * (1 - ((x - 194) / 24) ** 2); if (!(Math.abs(x - 194) < 24 && Math.abs(y - grin) < 2.6) && eyes.every((e) => Math.hypot(x - e[0], y - e[1]) > 17)) dot(x, y, 1); }
    for (const [x, y, a, b] of eyes) for (let i = 0; i < 300; i++) { const k = r.u() * 6.283, d = 14.5 * Math.sqrt(r.u()), u = x + d * Math.cos(k), v = y + d * Math.sin(k); if (Math.hypot(u - a, v - b) > 5.5) dot(u, v, 0); }
    path([212, 60, 226, 52, 226, 80, 240, 72], 2, 150, 1.6); line(240, 72, 253, 64, 2, 50, 1.2); line(240, 72, 252, 82, 2, 50, 1.2);
  } else if (of === "NumPy") { // an array with three dimensions, one layer picked out
    const R = [21, 10], L = [-21, 10], D = [0, 23];
    for (const [x, y, a, b, side] of [[130, 6, R, L, 0], [67, 36, R, D, 1], [130, 66, [21, -10], D, 2]] as [number, number, number[], number[], number][])
      for (let m = 0; m < 3; m++) for (let n = 0; n < 3; n++) for (let q = 0; q < (side === 1 ? 74 : 50); q++) { const e = m + 0.09 + 0.82 * r.u(), f = n + 0.09 + 0.82 * r.u(); dot(x + a[0] * e + b[0] * f, y + a[1] * e + b[1] * f, !side ? 0 : n === 1 ? 2 : 1); }
  } else if (of === "Pandas") { // a table: names on top, labels on the left
    for (let i = 0; i < 330; i++) dot(28 + 204 * r.u(), 14 + 22 * r.u(), 2);
    for (let k = 0; k < 4; k++) { const y = 54 + k * 26; line(30, y, 68, y, 1, 90, 2.4); [94, 146, 198].forEach((x, i) => line(x, y, x + [30, 22, 34, 26, 32][(i + k) % 5], y, 0, 60, 2)); }
  } else if (of === "Matplotlib") { // bars and a line
    [44, 72, 56, 96, 112].forEach((h, i) => { for (let j = 0; j < h * 1.5; j++) dot(32 + i * 42 + 26 * r.u(), 136 - h * r.u(), 1); });
    [[45, 74], [87, 44], [129, 60], [171, 24], [213, 10]].forEach(([x, y], i, a) => { disc(x, y, 6, 2, 60); if (i) line(a[i - 1][0], a[i - 1][1], x, y, 2, 90, 0.9); });
  } else { // three groups
    for (let i = 0; i < 240; i++) put(68, 48, 1, 13); for (let i = 0; i < 240; i++) put(192, 46, 2, 13); for (let i = 0; i < 240; i++) put(130, 112, 0, 13);
  }
  return out;
}

/** Scattered at rest, sharp when its button or link is hovered, focused or open. On touch screens the picture of a row gathers as it reaches the middle. */
export function Grain({ of, on = false }: { of: string; on?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null), want = useRef(on), kick = useRef(() => {});
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, pts = make(of), host = el.closest("a, button")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(hover: none)").matches && host.matches("a, .part");
    let near = false, seen = false, v = LOOSE, id = 0, float = 0, before = 0, size = 0.6, tone = colors(el, "--p0", "--p1", "--p2");
    // It floats for some seconds after it comes into view or is touched, and then rests.
    const air = clock(3500);
    const draw = (t = float) => {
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
      if (t - before > 28 || calm) { v = calm ? to : v + (to - v) * Math.min(1, (t - before) / 190); if (Math.abs(to - v) < 0.001) v = to; before = t; if (!calm) float = air.tick(t); draw(); }
      if (!calm && (v !== to || !air.resting())) id = requestAnimationFrame(loop);
    };
    kick.current = () => { air.wake(); if (!id && seen) { before = Math.max(before, performance.now() - 40); id = requestAnimationFrame(loop); } };
    const fit = () => { const w = el.clientWidth || W, r = (w / W) * sharp(); el.width = W * r; el.height = H * r; c.setTransform(r, 0, 0, r, 0, 0); size = Math.max(0.75, Math.min(1.5, 200 / w)); draw(); };
    const enter = () => { near = true; kick.current(); }, leave = () => { near = false; kick.current(); };
    const paint = () => { tone = colors(el, "--p0", "--p1", "--p2"); draw(); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick.current(); }), mid = new IntersectionObserver(([e]) => { if (e.isIntersecting) enter(); else leave(); }, { rootMargin: "-28% 0px -28% 0px" }), ro = new ResizeObserver(fit);
    io.observe(el); ro.observe(el); if (touch) mid.observe(host);
    const on: [string, () => void][] = [["pointerenter", enter], ["focus", enter], ["blur", leave]]; if (!touch) on.push(["pointerleave", leave]);
    on.forEach(([k, f]) => host.addEventListener(k, f)); addEventListener("themechange", paint);
    return () => { cancelAnimationFrame(id); io.disconnect(); mid.disconnect(); ro.disconnect(); on.forEach(([k, f]) => host.removeEventListener(k, f)); removeEventListener("themechange", paint); };
  }, [of]);
  useEffect(() => { want.current = on; kick.current(); }, [on]);
  return <canvas ref={box} className="grain" aria-hidden />;
}
