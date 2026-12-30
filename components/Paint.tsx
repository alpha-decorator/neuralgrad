"use client";
import { Arrow } from "./Arrow";
import Link from "next/link";
import { useEffect, useRef, useState, type MouseEvent, type PointerEvent } from "react";
import { basics } from "@/lib/course";
import { latest } from "@/lib/place";
import { clock, lite, sharp, slow } from "@/lib/power";
import { colors } from "@/lib/theme";

type Dot = { x: number; y: number; k: number; born: number };
const names = ["Blue", "Orange", "Green"], tint = ["var(--t0)", "var(--t1)", "var(--t2)"];
const W = 72, H = 45, MOST = 60, SPREAD = 0.017, STEPS = 6;
const first: [number, number, number][] = [[0.09, 0.28, 0], [0.17, 0.62, 0], [0.06, 0.84, 0], [0.84, 0.2, 1], [0.93, 0.44, 1], [0.87, 0.64, 1], [0.4, 0.86, 2], [0.62, 0.8, 2], [0.76, 0.9, 2]];
const seed = (): Dot[] => first.map(([x, y, k]) => ({ x, y, k, born: -1e4 }));

function shape(c: CanvasRenderingContext2D, k: number, x: number, y: number, r: number) {
  c.beginPath();
  if (k === 1) c.roundRect(x - r * 0.88, y - r * 0.88, r * 1.76, r * 1.76, 3);
  else if (k === 2) { c.moveTo(x, y - r * 1.15); c.lineTo(x + r * 1.1, y + r * 0.8); c.lineTo(x - r * 1.1, y + r * 0.8); c.closePath(); }
  else c.arc(x, y, r, 0, 7);
}
/** How strongly the examples around a spot speak for each color: near ones count more. */
function votes(dots: { x: number; y: number; k: number; s: number }[], x: number, y: number, wide: number) {
  const v = [0, 0, 0];
  for (const d of dots) v[d.k] += d.s * Math.exp(-(((x - d.x) * wide) ** 2 + (y - d.y) ** 2) / SPREAD / 2);
  return v;
}

/** The cover is a small learning machine. The large marks are examples. Every grain takes the color the machine would guess there. */
export function Paint({ start }: { start: string }) {
  const box = useRef<HTMLElement>(null), view = useRef<HTMLCanvasElement>(null);
  const dots = useRef<Dot[]>(seed()), wake = useRef(() => {});
  const [k, setK] = useState(0);
  const [n, setN] = useState(0);
  const [probe, setProbe] = useState<{ x: number; y: number; k: number; p: number } | null>(null);
  const [go, setGo] = useState({ href: start, name: "Start learning" });

  useEffect(() => {
    const l = basics.find((b) => b.href === latest());
    if (l) setGo({ href: l.href, name: `Continue: ${l.short}` });
  }, []);
  useEffect(() => {
    const el = box.current!, c = view.current!.getContext("2d")!, calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const kind = new Uint8Array(W * H), sure = new Float32Array(W * H);
    let [back, ...tone] = colors(el, "--paper", "--t0", "--t1", "--t2");
    let grains: { x: number; y: number; a: number; b: number }[] = [], id = 0, seen = true, before = 0, w = 0, h = 0, float = 0, drawn = -10, spent = 0, late = 0;
    // The grains float while somebody is here and for some seconds longer. Then they rest until the pointer moves again.
    const air = clock(6000);
    const draw = (t: number) => {
      if (!w) return;
      // A frame can carry a time from just before the tap, so an age is never below zero.
      const old = (d: Dot) => Math.max(0, t - d.born), wide = w / h, now = dots.current.map((d) => { const age = calm ? 1 : Math.min(1, old(d) / 900); return { ...d, s: 1 - (1 - age) ** 3 }; });
      for (let j = 0, q = 0; j < H; j++) for (let i = 0; i < W; i++, q++) {
        const v = votes(now, (i + 0.5) / W, (j + 0.5) / H, wide), m = v[0] > v[1] ? (v[0] > v[2] ? 0 : 2) : v[1] > v[2] ? 1 : 2, sum = v[0] + v[1] + v[2];
        kind[q] = m; sure[q] = sum ? ((v[m] / sum - 0.34) / 0.66) * Math.min(1, sum * 2.4) : 0;
      }
      const rings = now.filter((d) => old(d) < 1500).map((d) => ({ x: d.x * w, y: d.y * h, r: (old(d) / 1500) * 420, s: 1 - old(d) / 1500 }));
      const paths = Array.from({ length: 3 * STEPS }, () => new Path2D());
      for (const g of grains) {
        const x = g.x + (calm ? 0 : Math.sin(float / 2400 + g.a) * 5), y = g.y + (calm ? 0 : Math.cos(float / 2900 + g.b) * 5);
        const q = Math.min(H - 1, Math.max(0, (y / h * H) | 0)) * W + Math.min(W - 1, Math.max(0, (x / w * W) | 0));
        // Quiet behind the headline, so it stays easy to read.
        const hush = 1 - 0.86 * Math.exp(-(((x / w - 0.5) / 0.3) ** 4) - (((y / h - 0.42) / 0.24) ** 4));
        let light = (0.1 + 0.8 * sure[q] * (0.55 + 0.45 * Math.sin(g.a * 7 + float / 1700))) * hush;
        for (const r of rings) light += r.s * 0.8 * Math.exp(-(((Math.hypot(x - r.x, y - r.y) - r.r) / 26) ** 2));
        const step = Math.min(STEPS - 1, Math.max(0, Math.floor(light * STEPS))), size = 0.9 + step * 0.2, p = paths[kind[q] * STEPS + step];
        // Faint grains are too small for their shape to show, so only the bright ones are drawn round.
        if (step < 2) p.rect(x, y, size, size); else { p.moveTo(x + size / 2, y); p.arc(x, y, size / 2, 0, 6.283); }
      }
      c.clearRect(0, 0, w, h);
      paths.forEach((p, i) => { c.globalAlpha = 0.14 + ((i % STEPS) / (STEPS - 1)) * 0.86; c.fillStyle = tone[Math.floor(i / STEPS)]; c.fill(p); });
      c.globalAlpha = 1;
      for (const d of now) { shape(c, d.k, d.x * w, d.y * h, 5 * (d.s < 1 ? d.s * (1 + 0.6 * (1 - d.s)) : 1)); c.lineWidth = 5; c.strokeStyle = back; c.stroke(); c.fillStyle = tone[d.k]; c.fill(); }
    };
    const loop = (t: number) => {
      id = 0; if (!seen) return;
      if (t - before > 30) {
        before = t; float = air.tick(t); const s = performance.now(); draw(t); if (drawn >= 0) spent += performance.now() - s;
        // Too slow for this device, twice in a row of 30 pictures: fewer grains from now on. The first pictures are always slow, because the page still loads.
        if (++drawn === 30) { if (spent / drawn > 11 && ++late === 2 && !lite()) { slow(); fit(); } drawn = spent = 0; }
      }
      if (!air.resting() || dots.current.some((d) => t - d.born < 1600)) id = requestAnimationFrame(loop);
    };
    const go = () => { if (calm) return; air.wake(); if (!id && seen) id = requestAnimationFrame(loop); };
    const fit = () => {
      const r = sharp(), q = el.getBoundingClientRect(); w = q.width; h = q.height;
      view.current!.width = w * r; view.current!.height = h * r; c.setTransform(r, 0, 0, r, 0, 0);
      const gap = (w < 700 ? 9.5 : Math.max(12, Math.sqrt((w * h) / 14000))) * (lite() ? 1.35 : 1); grains = [];
      for (let y = 0; y < h; y += gap) for (let x = 0; x < w; x += gap) grains.push({ x: x + Math.random() * gap, y: y + Math.random() * gap, a: Math.random() * 6.3, b: Math.random() * 6.3 });
      draw(performance.now());
    };
    const ro = new ResizeObserver(fit), io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; go(); });
    ro.observe(el); io.observe(el); wake.current = () => { draw(performance.now()); go(); }; el.addEventListener("pointermove", go, { passive: true });
    const paint = () => { [back, ...tone] = colors(el, "--paper", "--t0", "--t1", "--t2"); draw(performance.now()); };
    addEventListener("themechange", paint);
    return () => { removeEventListener("themechange", paint); el.removeEventListener("pointermove", go); cancelAnimationFrame(id); ro.disconnect(); io.disconnect(); };
  }, []);

  const ask = (x: number, y: number) => {
    const q = box.current!.getBoundingClientRect(), v = votes(dots.current.map((d) => ({ ...d, s: 1 })), x, y, q.width / q.height), sum = v[0] + v[1] + v[2], m = v.indexOf(Math.max(...v));
    setProbe({ x, y, k: m, p: sum > 0.004 ? v[m] / sum : 0 });
  };
  const spot = (e: MouseEvent) => { const q = box.current!.getBoundingClientRect(); return [(e.clientX - q.left) / q.width, (e.clientY - q.top) / q.height] as const; };
  const add = (x: number, y: number, of = k) => { dots.current = [...dots.current, { x, y, k: of, born: performance.now() }].slice(-MOST); setN(n + 1); wake.current(); };
  const tools = (e: MouseEvent) => !!(e.target as Element).closest("a, button, .palette");
  const move = (e: PointerEvent) => { if (e.pointerType !== "mouse") return; if (tools(e)) setProbe(null); else ask(...spot(e)); };
  const say = n === 0 ? "Then tap anywhere on the page. Your mark teaches the machine." : n < 4 ? "The tiny dots are its guesses. Add a few more." : n < 9 ? "See the colors spread? It is learning from you." : "You just trained a classifier.";
  return (
    <section className="scene paint" ref={box} onClick={(e) => { if (tools(e)) return; add(...spot(e)); if (probe) ask(...spot(e)); }} onPointerMove={move} onPointerLeave={() => setProbe(null)}>
      <canvas ref={view} aria-hidden />
      {probe && probe.p > 0 && <span className="probe" style={{ left: `${probe.x * 100}%`, top: `${probe.y * 100}%`, transform: `translate(${probe.x > 0.8 ? "calc(-100% - 16px)" : "16px"}, ${probe.y < 0.2 ? "18px" : "-44px"})` }}><i style={{ background: tint[probe.k] }} />{names[probe.k]}, {Math.round(probe.p * 100)}% sure</span>}
      <div className="wrap">
        <h1>Learn AI by <br />playing with it</h1>
        <p className="lead">From zero. No experience needed.</p>
        <div className="row center"><Link className="btn big" href={go.href}>{go.name}<Arrow /></Link><a className="btn quiet big" href="#curriculum">Curriculum</a></div>
      </div>
      <div className="palette">
        <strong>Pick a color</strong>
        <div className="brushes" role="group" aria-label="Color">{names.map((t, i) => <button key={t} aria-pressed={k === i} aria-label={t} onClick={(e) => { setK(i); /* From the keyboard, a color also drops a mark. */ if (!e.detail) add(0.06 + Math.random() * 0.88, 0.12 + Math.random() * 0.76, i); }}><svg viewBox="-10 -10 20 20" aria-hidden style={{ fill: tint[i] }}>{i === 1 ? <rect x={-6} y={-6} width={12} height={12} rx={2} /> : i === 2 ? <path d="M0-8 7.500 5.500H-7.500Z" /> : <circle r={6.5} />}</svg></button>)}</div>
        <p aria-live="polite">{say}</p>
        {n > 0 && <button className="btn quiet" onClick={() => { dots.current = seed(); setN(0); wake.current(); }}>Reset</button>}
      </div>
    </section>
  );
}
