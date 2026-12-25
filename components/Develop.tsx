"use client";
import { useEffect, useRef, useState } from "react";
import type { Chapter } from "@/lib/history";
import { random } from "@/lib/stats";
import { colors, theme } from "@/lib/theme";

type P = { x: number; y: number; u: number; v: number; c: number; s: number };
const W = 480, H = 600;

function drawing(of: NonNullable<Chapter["art"]>): P[] {
  const r = random(11), out: P[] = [];
  const put = (x: number, y: number, c: number, s = 2, wide = 1.6) => out.push({ x: x + wide * r.normal(), y: y + wide * r.normal(), u: r.u() * W, v: r.u() * H, c, s });
  const line = (a: number[], b: number[], c: number, n: number, wide: number) => { for (let i = 0; i < n; i++) { const t = r.u(); put(a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, c, 1.8, wide); } };
  const disc = (x: number, y: number, size: number, c: number, n: number) => { for (let i = 0; i < n; i++) { const a = r.u() * 6.283, d = size * Math.sqrt(r.u()); put(x + d * Math.cos(a), y + d * Math.sin(a), c, 2, 0.4); } };
  if (of === "winter") {
    for (let i = 0; i < 520; i++) put(r.u() * W, r.u() * 470, r.u() < 0.2 ? 1 : 0, 1.4 + r.u() * 2.4, 0);
    for (let i = 0; i < 2600; i++) { const x = r.u() * W, top = 470 - 46 * Math.sin((x / W) * 3.1 + 0.3); put(x, top + (H - top) * r.u() ** 1.7, 0, 1.6, 0.8); }
    for (const [x, y, h] of [[330, 440, 120], [372, 446, 84]]) for (let i = 0; i < 420; i++) { const t = r.u(); put(x + (r.u() - 0.5) * h * 0.62 * t, y - h * (1 - t), 1, 1.8, 0.8); }
  } else if (of === "network") {
    const cols = [[150, 300, 450], [110, 235, 365, 490], [190, 300, 410], [300]].map((ys, c) => ys.map((y) => [70 + c * 114, y]));
    for (let c = 0; c < 3; c++) for (const a of cols[c]) for (const b of cols[c + 1]) line(a, b, 0, 62, 0.7);
    for (const [a, b] of [[cols[3][0], cols[2][0]], [cols[2][0], cols[1][1]], [cols[1][1], cols[0][0]]]) line(a, b, 2, 330, 2.2);
    cols.forEach((col, c) => col.forEach(([x, y]) => disc(x, y, 18, c === 3 ? 2 : 1, 190)));
  } else for (const [x, y, w, h, c, tail] of [[60, 130, 290, 140, 1, 1], [130, 330, 290, 140, 2, -1]]) {
    for (let i = 0; i < 1100; i++) { const t = r.u() * 2 * (w + h), [px, py] = t < w ? [t, 0] : t < w + h ? [w, t - w] : t < 2 * w + h ? [t - w - h, h] : [0, t - 2 * w - h]; put(x + px, y + py, c, 2, 2); }
    for (const [k, len] of [[0.28, 0.76], [0.5, 0.6], [0.72, 0.4]]) line([x + 30, y + h * k], [x + 30 + (w - 60) * len, y + h * k], 0, 190, 1.6);
    const tx = tail > 0 ? x + 44 : x + w - 44; line([tx, y + h], [tx - 14 * tail, y + h + 34], c, 130, 1.6); line([tx - 14 * tail, y + h + 34], [tx + 34 * tail, y + h], c, 150, 1.6);
  }
  return out;
}
/** Turns a photo into dots: light ones for the bright parts on a dark page, dark ones for the shadows on a light page. */
function dots(img: HTMLImageElement): P[] {
  const n = 72, m = 90, el = document.createElement("canvas"); el.width = n; el.height = m;
  const c = el.getContext("2d", { willReadFrequently: true })!; c.drawImage(img, 0, 0, n, m);
  const d = c.getImageData(0, 0, n, m).data, out: P[] = [], light = theme() === "light";
  for (let i = 0; i < n * m; i++) { const b = (d[i * 4] * 0.3 + d[i * 4 + 1] * 0.59 + d[i * 4 + 2] * 0.11) / 255, l = light ? 1 - b : b; if (l > 0.09) out.push({ x: ((i % n) + 0.5) * (W / n), y: (Math.floor(i / n) + 0.5) * (H / m), u: Math.random() * W, v: Math.random() * H, c: 0, s: 1 + l * 5 }); }
  return out;
}

/** A picture that gathers out of dust, like a photo developing. */
export function Develop({ of }: { of: Chapter }) {
  const view = useRef<HTMLCanvasElement>(null), photo = useRef<HTMLImageElement>(null);
  const [clear, setClear] = useState(false);
  useEffect(() => {
    const c = view.current!.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    let id = 0, off = false, start = 0, timer = 0;
    const run = (pts: P[], whole = calm) => {
      if (off) return;
      cancelAnimationFrame(id);
      const tone = colors(view.current!, "--ink", "--p1", "--p2");
      const step = (t: number) => {
        start ||= t; const p = whole ? 1 : Math.min(1, (t - start) / 1500), v = (1 - p) ** 3;
        c.clearRect(0, 0, W, H);
        tone.forEach((color, k) => { c.fillStyle = color; c.globalAlpha = 0.35 + 0.65 * p; c.beginPath(); for (const q of pts) if (q.c === k) { const s = 1.6 + (q.s - 1.6) * p; c.rect(q.x + (q.u - q.x) * v - s / 2, q.y + (q.v - q.y) * v - s / 2, s, s); } c.fill(); });
        if (p < 1) id = requestAnimationFrame(step); else if (of.img) setClear(true);
      };
      id = requestAnimationFrame(step);
    };
    const img = photo.current;
    if (of.art) run(drawing(of.art));
    // If the photo can't be read as dots, show it plainly.
    else if (img) { timer = window.setTimeout(() => setClear(true), 4000); img.decode().then(() => { clearTimeout(timer); run(dots(img)); }).catch(() => setClear(true)); }
    const again = () => { if (of.art) run(drawing(of.art), true); else if (img?.complete) run(dots(img), true); };
    addEventListener("themechange", again);
    return () => { off = true; removeEventListener("themechange", again); cancelAnimationFrame(id); clearTimeout(timer); };
  }, [of]);
  return (
    <div className={clear ? "develop clear" : "develop"}>
      {/* eslint-disable-next-line @next/next/no-img-element */}
      {of.img && <img key={of.img} ref={photo} src={`/history/${of.img}.jpg`} alt={of.alt} width={W} height={H} />}
      <canvas ref={view} width={W} height={H} {...(of.img ? { "aria-hidden": true } : { role: "img", "aria-label": of.alt })} />
    </div>
  );
}
