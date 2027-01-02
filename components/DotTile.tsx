"use client";
import { useEffect, useRef } from "react";
import { lite, sharp } from "@/lib/power";
import { random } from "@/lib/stats";
import { colors } from "@/lib/theme";

type Draw = (c: CanvasRenderingContext2D) => void;
/** Shapes are drawn once in these colors on a hidden sheet of 400 × 300, and then sampled into dots. */
const INK = "#00f", BLUE = "#f00", WARM = "#0f0";
const pen = (c: CanvasRenderingContext2D, tone: string, w = 3) => { c.strokeStyle = c.fillStyle = tone; c.lineWidth = w; c.lineCap = c.lineJoin = "round"; };
const ball = (c: CanvasRenderingContext2D, x: number, y: number, r: number, tone: string) => { c.fillStyle = tone; c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); };
const way = (c: CanvasRenderingContext2D, ...p: number[][]) => { c.beginPath(); p.forEach(([x, y], i) => (i ? c.lineTo(x, y) : c.moveTo(x, y))); c.stroke(); };
/** A network between x0 and x1, around the height y. */
const net = (c: CanvasRenderingContext2D, x0: number, x1: number, y: number, high: number, layers: number[], r: number, line: number) => {
  const at = layers.map((n, i) => Array.from({ length: n }, (_, k) => [x0 + ((x1 - x0) * i) / (layers.length - 1), y + (k - (n - 1) / 2) * (high / Math.max(...layers))]));
  pen(c, BLUE, line); at.slice(1).forEach((l, i) => l.forEach((b) => at[i].forEach((a) => way(c, a, b)))); at.forEach((l, i) => l.forEach(([x, q]) => ball(c, x, q, r, i === at.length - 1 ? WARM : INK)));
};
const spin = (c: CanvasRenderingContext2D, x: number, y: number, r: number, n: number, turn = 0) => Array.from({ length: n }, (_, i) => [x + r * Math.cos((i / n) * 6.283 + turn), y + r * Math.sin((i / n) * 6.283 + turn)]);

/** The pictures of each tile, with their names for screen readers. */
const shapes: Record<string, [name: string, draw: Draw][]> = {
  path: [
    ["Math", (c) => { pen(c, INK); c.font = "600 130px Inter, system-ui, sans-serif"; c.textAlign = "center"; c.textBaseline = "middle"; c.fillText("1 + 1", 200, 158); }],
    ["Chat", (c) => { const say = (x: number, y: number, w: number, h: number, tone: string, tail: number, lines: number[]) => { pen(c, tone, 5); c.beginPath(); c.roundRect(x, y, w, h, 26); c.stroke(); way(c, [tail, y + h], [tail + (tail < 200 ? -14 : 14), y + h + 20], [tail + (tail < 200 ? 24 : -24), y + h]); pen(c, tone, 8); lines.forEach((l, i) => way(c, [x + 28, y + 30 + i * 24], [x + 28 + l, y + 30 + i * 24])); }; say(150, 30, 210, 62, WARM, 318, [140]); say(40, 132, 250, 110, BLUE, 82, [190, 160, 104]); }],
    ["Images", (c) => { pen(c, INK, 5); c.beginPath(); c.roundRect(70, 50, 260, 200, 20); c.stroke(); ball(c, 264, 106, 22, WARM); pen(c, BLUE, 5); way(c, [82, 226], [152, 124], [206, 200], [246, 152], [318, 226]); pen(c, BLUE, 3); way(c, [128, 160], [146, 172], [160, 158], [176, 158]); }],
    // A robot that waves.
    ["Agents", (c) => { pen(c, INK, 5); c.beginPath(); c.roundRect(126, 76, 148, 104, 28); c.stroke(); c.beginPath(); c.roundRect(146, 196, 108, 72, 20); c.stroke(); way(c, [200, 76], [200, 50]); ball(c, 200, 40, 11, WARM); ball(c, 168, 122, 12, BLUE); ball(c, 232, 122, 12, BLUE); pen(c, BLUE, 5); c.beginPath(); c.arc(200, 138, 20, 0.5, 2.64); c.stroke(); pen(c, INK, 5); way(c, [146, 216], [112, 244]); way(c, [254, 216], [296, 186], [306, 142]); ball(c, 307, 132, 11, WARM); ball(c, 106, 249, 11, WARM); }],
  ],
  fields: [
    ["Medicine", (c) => { pen(c, INK, 5); c.beginPath(); c.moveTo(200, 248); c.bezierCurveTo(60, 160, 88, 52, 152, 56); c.bezierCurveTo(180, 58, 194, 78, 200, 94); c.bezierCurveTo(206, 78, 220, 58, 248, 56); c.bezierCurveTo(312, 52, 340, 160, 200, 248); c.stroke(); pen(c, WARM, 5); way(c, [66, 146], [150, 146], [168, 112], [192, 190], [214, 126], [228, 146], [334, 146]); }],
    // DNA
    ["Biology", (c) => { const at = (x: number, d: number) => 150 + 62 * Math.sin((x - 40) / 51 + d); pen(c, WARM, 3); for (let x = 52; x < 360; x += 20) if (Math.abs(at(x, 0) - at(x, Math.PI)) > 24) way(c, [x, at(x, 0)], [x, at(x, Math.PI)]); [0, Math.PI].forEach((d, i) => { pen(c, i ? BLUE : INK, 7); way(c, ...Array.from({ length: 81 }, (_, k) => [40 + k * 4, at(40 + k * 4, d)])); }); }],
    ["Chips", (c) => { pen(c, INK, 5); c.beginPath(); c.roundRect(122, 72, 156, 156, 16); c.stroke(); pen(c, BLUE, 5); for (let i = 0; i < 5; i++) { const q = 94 + i * 28; way(c, [122 + q - 78, 66], [122 + q - 78, 40]); way(c, [122 + q - 78, 234], [122 + q - 78, 260]); way(c, [116, q], [90, q]); way(c, [284, q], [310, q]); } pen(c, WARM, 4); c.beginPath(); c.roundRect(164, 114, 72, 72, 8); c.stroke(); for (let y = 130; y < 180; y += 20) for (let x = 180; x < 230; x += 20) ball(c, x, y, 5, WARM); }],
    // Caffeine: a ring of six and a ring of five, with its three methyl groups and two oxygens.
    ["Chemistry", (c) => { const a = spin(c, 168, 150, 56, 6, Math.PI / 6), [tr, br] = [a[5], a[0]], p = [[272, 122], [272, 178]].map(([x, y], i) => [x - 2, y + (i ? 10 : -10)]), tip = [304, 150]; pen(c, INK, 4); way(c, ...a, a[0]); way(c, tr, p[0], tip, p[1], br); const out = (i: number, r = 46) => { const q = a[i], d = Math.hypot(q[0] - 168, q[1] - 150); return [q[0] + ((q[0] - 168) / d) * r, q[1] + ((q[1] - 150) / d) * r]; }; [1, 2, 3, 4].forEach((i) => way(c, a[i], out(i))); way(c, p[0], [296, 66]); a.forEach((q, i) => ball(c, q[0], q[1], 10, i === 1 || i === 3 ? BLUE : INK)); p.forEach(([x, y]) => ball(c, x, y, 10, BLUE)); ball(c, tip[0], tip[1], 10, INK); [2, 4].forEach((i) => ball(c, out(i)[0], out(i)[1], 13, WARM)); [1, 3].forEach((i) => ball(c, out(i)[0], out(i)[1], 9, INK)); ball(c, 296, 66, 9, INK); }],
  ],
  phone: [
    ["Big model", (c) => net(c, 24, 376, 150, 276, [6, 8, 8, 8, 3], 8, 1)],
    ["Servers", (c) => { for (let i = 0; i < 3; i++) { const x = 52 + i * 104; pen(c, INK, 5); c.beginPath(); c.roundRect(x, 36, 88, 228, 12); c.stroke(); for (let k = 0; k < 6; k++) { const y = 62 + k * 35; pen(c, BLUE, 5); way(c, [x + 18, y], [x + 54, y]); ball(c, x + 70, y, 5, (i + k) % 3 ? BLUE : WARM); } } }],
    ["Laptop", (c) => { pen(c, INK, 5); c.beginPath(); c.roundRect(84, 46, 232, 158, 16); c.stroke(); c.beginPath(); c.moveTo(50, 226); c.lineTo(350, 226); c.lineTo(334, 246); c.lineTo(66, 246); c.closePath(); c.stroke(); net(c, 118, 282, 125, 128, [4, 5, 5, 2], 7, 1.6); }],
    ["Phone", (c) => { pen(c, INK, 5); c.beginPath(); c.roundRect(134, 14, 132, 272, 26); c.stroke(); c.beginPath(); c.roundRect(180, 27, 40, 8, 4); c.fill(); net(c, 158, 242, 158, 150, [3, 4, 2], 7, 2); }],
  ],
};
const SOFT = (t: number) => { const x = Math.min(1, Math.max(0, t)); return x < 0.5 ? 4 * x ** 3 : 1 - (2 - 2 * x) ** 3 / 2; };
const FLY = 1300, HOLD = 1000;

/** The pictures of a tile, made of dots that flow from one to the next. They play once, when the tile is first seen, and again when somebody points at it or taps it. Then nothing is drawn. Near the pointer the dots step aside. */
export function DotTile({ kind }: { kind: string }) {
  const box = useRef<HTMLCanvasElement>(null), list = shapes[kind];
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches, n = lite() ? 1000 : 2300, { u } = random(5), host = el.parentElement!, last = shapes[kind].length - 1;
    const sheet = document.createElement("canvas"); sheet.width = 400; sheet.height = 300; const ink = sheet.getContext("2d", { willReadFrequently: true })!;
    const frames = shapes[kind].map(([, draw]) => {
      ink.clearRect(0, 0, 400, 300); draw(ink); const px = ink.getImageData(0, 0, 400, 300).data, hits: number[][] = [];
      for (let i = 0; i < 120000; i++) if (px[i * 4 + 3] > 120) hits.push([i % 400, Math.floor(i / 400), px[i * 4] > 110 ? 1 : px[i * 4 + 1] > 110 ? 2 : 0]);
      // From left to right in every picture, so that the dots travel short ways and the shapes flow into each other.
      return Array.from({ length: n }, () => { const h = hits[Math.floor(u() * hits.length)]; return [h[0] + u() - 0.5, h[1] + u() - 0.5, h[2]]; }).sort((a, b) => a[0] + a[1] * 0.3 - b[0] - b[1] * 0.3);
    });
    // `from` is where a dot was when the flight began.
    const dots = Array.from({ length: n }, () => { const x = u() * 520 - 60, y = u() * 400 - 50; return { from: [x, y, 3], now: [x, y, 3], r: 0.75 + u() * 0.75, wait: u() * 0.35, bend: (u() - 0.5) * 70 }; });
    let id = 0, before = 0, seen = false, first = true, to = calm ? last : 0, t = calm ? FLY : 0, w = 0, h = 0, mouse: { x: number; y: number } | null = null, push = 0, tone = [""];
    const draw = () => {
      if (!w) return; c.clearRect(0, 0, w, h); const k = Math.min(w / 400, h / 300), x0 = (w - 400 * k) / 2, y0 = (h - 300 * k) / 2, paths = [new Path2D(), new Path2D(), new Path2D(), new Path2D()];
      dots.forEach((d, i) => {
        const end = frames[to][i], m = SOFT((t / FLY - d.wait) / 0.65), arc = Math.sin(m * Math.PI) * d.bend;
        d.now = [d.from[0] + (end[0] - d.from[0]) * m + arc, d.from[1] + (end[1] - d.from[1]) * m - arc * 0.6, m > 0.5 ? end[2] : d.from[2]]; let x = x0 + d.now[0] * k, y = y0 + d.now[1] * k;
        if (mouse && push > 0.01) { const dx = x - mouse.x, dy = y - mouse.y, q = Math.hypot(dx, dy) || 1, f = push * 20 * Math.exp(-((q / 46) ** 2)); x += (dx / q) * f; y += (dy / q) * f; }
        const r = d.r * Math.max(0.8, k * 0.82), p = paths[d.now[2]]; p.moveTo(x + r, y); p.arc(x, y, r, 0, 6.283);
      });
      paths.forEach((p, i) => { c.globalAlpha = i === 3 ? 0.3 : i ? 0.95 : 0.8; c.fillStyle = tone[i === 3 ? 0 : i]; c.fill(p); }); c.globalAlpha = 1;
    };
    const turn = (i: number) => { dots.forEach((d) => { d.from = d.now; }); to = i; t = 0; };
    const step = (time: number) => {
      id = 0; if (!seen) { before = 0; return; }
      t += before ? Math.min(60, time - before) : 0; before = time; const more = to < last; if (more && t > FLY + HOLD) turn(to + 1);
      const aim = mouse ? 1 : 0; push += (aim - push) * 0.14; if (t < FLY + 40 || Math.abs(aim - push) > 0.01) draw();
      if (more || t < FLY || Math.abs(aim - push) > 0.01) id = requestAnimationFrame(step); else before = 0;
    };
    const go = () => { if (!calm && seen && !id) id = requestAnimationFrame(step); };
    const again = () => { if (!calm && to === last && t >= FLY) { turn(0); go(); } };
    const over = (e: PointerEvent) => { if (e.pointerType !== "mouse" || calm) return; const q = el.getBoundingClientRect(); mouse = { x: e.clientX - q.left, y: e.clientY - q.top }; draw(); go(); }, out = () => { mouse = null; go(); };
    const fit = () => { const q = el.getBoundingClientRect(), r = sharp(); w = q.width; h = q.height; el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); draw(); }, paint = () => { tone = colors(el, "--ink", "--t0", "--t1"); draw(); };
    const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { if (e.intersectionRatio > (first ? 0.4 : 0)) first = false; seen = first ? false : e.isIntersecting; go(); }, { threshold: [0, 0.4, 0.6] });
    paint(); ro.observe(el); io.observe(el); addEventListener("themechange", paint); host.addEventListener("pointerenter", again); host.addEventListener("pointermove", over, { passive: true }); host.addEventListener("pointerleave", out);
    return () => { cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); removeEventListener("themechange", paint); host.removeEventListener("pointerenter", again); host.removeEventListener("pointermove", over); host.removeEventListener("pointerleave", out); };
  }, [kind]);
  return <canvas ref={box} role="img" aria-label={`Pictures made of dots: ${list.map(([name]) => name).join(", ")}`} />;
}
