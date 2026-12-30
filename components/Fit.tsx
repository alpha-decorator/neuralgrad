"use client";
import { useEffect, useRef } from "react";
import { lite, sharp } from "@/lib/power";
import { colors } from "@/lib/theme";

type Dot = { x: number; y: number; vx: number; vy: number; tx: number; ty: number; size: number; pull: number; /** Its place on the curve, or -1 for a dot of the words. */ t: number; off: number; /** Where it drifts when the pointer is near. */ turn: number; loose: number };
const START = 0.07, WIDE = 0.86, curve = (t: number) => 1 / (1 + Math.exp(-9 * (t - 0.52)));

/** The dots write `word` (a line break starts a second line), and below it they fit a curve as far as the ball has come: `at` runs from 0 to 1.
 *  A dot far from its place is orange, and blue when it has arrived. Each new `jolt` shakes them apart, and while `busy` a wave runs through them.
 *  Near the pointer the word crumbles a little: the dots drift apart, and come back when it moves on. */
export function Fit({ at, word = "", jolt = 0, busy = false }: { at: number; word?: string; jolt?: number; busy?: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null), want = useRef({ at, word, busy }), act = useRef({ write: () => {}, shake: () => {}, wake: () => {} });
  useEffect(() => { want.current.at = at; want.current.busy = busy; act.current.wake(); }, [at, busy]);
  useEffect(() => { if (want.current.word === word) return; want.current.word = word; act.current.write(); }, [word]);
  useEffect(() => { if (jolt) act.current.shake(); }, [jolt]);
  useEffect(() => {
    const el = ref.current!, c = el.getContext("2d")!, still = matchMedia("(prefers-reduced-motion: reduce)");
    let w = 0, h = 0, dots: Dot[] = [], tone: string[] = [], ball = 0, frame = 0, before = 0, due = 0, gone = false;
    const mouse = { x: -1e4, y: -1e4 }, REACH = 78, PUSH = 26;
    const X = (t: number) => w * (START + WIDE * t), Y = (t: number) => h * (0.95 - 0.27 * curve(t));

    /** The places of the letters, from left to right, so a dot stays near its letter when the word grows. */
    const letters = () => {
      const lines = want.current.word.split("\n"), pad = document.createElement("canvas"), high = Math.floor(h * 0.6); if (!want.current.word.trim() || w < 20 || high < 20) return [];
      pad.width = Math.floor(w); pad.height = high; const p = pad.getContext("2d", { willReadFrequently: true })!, face = (s: number) => `600 ${s}px ${getComputedStyle(document.body).fontFamily}`;
      p.font = face(100); const long = Math.max(1, ...lines.map((l) => p.measureText(l).width)), size = Math.min((w * WIDE * 100) / long, (high * 0.92) / lines.length, 168);
      p.font = face(size); p.textAlign = "center"; p.textBaseline = "middle"; lines.forEach((l, i) => p.fillText(l, w / 2, high / 2 + (i - (lines.length - 1) / 2) * size * 0.98));
      const px = p.getImageData(0, 0, pad.width, high).data, out: [number, number][] = [];
      for (let x = 0; x < pad.width; x += 2) for (let y = 0; y < high; y += 2) if (px[(y * pad.width + x) * 4 + 3] > 130) out.push([x, y + h * 0.04]);
      return out;
    };
    const write = () => {
      const spots = letters(), own = dots.filter((d) => d.t < 0);
      own.forEach((d, i) => { const s = spots.length ? spots[Math.floor(((i + Math.random()) / own.length) * spots.length)] : [Math.random() * w, Math.random() * h * 0.6]; d.tx = s[0] + Math.random() * 2; d.ty = s[1] + Math.random() * 2; });
      wake();
    };
    /** Behind the ball a dot stands on the curve; before it, the dots are still noise. */
    const home = (d: Dot) => { const k = Math.max(0, Math.min(1, (ball - d.t) * 14 + 0.5)); d.tx = X(d.t); d.ty = Y(d.t) + d.off * h * (0.2 * (1 - k) + 0.014 * k); };
    const draw = (time: number) => {
      c.clearRect(0, 0, w, h); const small = w > 460 ? 1 : 0.72, wave = want.current.busy && !still.matches, paths = [new Path2D(), new Path2D(), new Path2D()];
      for (const d of dots) {
        const far = Math.hypot(d.tx - d.x, d.ty - d.y), y = d.y + (wave ? Math.sin(d.x / 46 - time / 190) * 5 : 0), r = d.size * small;
        const p = paths[far > 26 ? 1 : d.t >= 0 && d.t > ball ? 2 : 0]; p.moveTo(d.x + r, y); p.arc(d.x, y, r, 0, 6.283);
      }
      paths.forEach((p, i) => { c.fillStyle = tone[i]; c.globalAlpha = i === 2 ? 0.5 : 0.95; c.fill(p); });
      const r = w > 460 ? 11 : 7; c.globalAlpha = 1; c.fillStyle = tone[3]; c.beginPath(); c.arc(X(ball), Y(ball) - r - 3 + (wave ? Math.sin(X(ball) / 46 - time / 190) * 5 : 0), r, 0, 6.283); c.fill();
    };
    const step = (time: number) => {
      // Sixty steps a second on every screen, also on one that draws more often.
      due = Math.min(3, due + Math.max(0, time - before) / 16.7); before = time; const n = Math.floor(due + 0.05), goal = want.current.at; due -= n; if (!n) { frame = requestAnimationFrame(step); return; } let moving = want.current.busy;
      for (let q = 0; q < n; q++) {
        ball += (goal - ball) * 0.045; if (Math.abs(goal - ball) < 0.0008) ball = goal; else moving = true;
        for (const d of dots) {
          if (d.t >= 0) home(d);
          // The place decides, not where the dot is now, so it comes to rest there, and an idle page draws nothing.
          let tx = d.tx, ty = d.ty; const dx = tx - mouse.x, dy = ty - mouse.y, m = Math.hypot(dx, dy);
          if (m < REACH) { const k = (1 - m / REACH) * PUSH * d.loose; tx += ((dx / (m || 1)) * 0.6 + Math.cos(d.turn) * 0.7) * k; ty += ((dy / (m || 1)) * 0.6 + Math.sin(d.turn) * 0.7) * k; }
          d.vx = (d.vx + (tx - d.x) * d.pull) * 0.83; d.vy = (d.vy + (ty - d.y) * d.pull) * 0.83; d.x += d.vx; d.y += d.vy;
          if (Math.abs(d.vx) + Math.abs(d.vy) > 0.04) moving = true;
        }
      }
      draw(time); frame = moving ? requestAnimationFrame(step) : 0;
    };
    function wake() {
      if (gone || !w) return;
      if (still.matches) { ball = want.current.at; for (const d of dots) { if (d.t >= 0) home(d); d.x = d.tx; d.y = d.ty; } draw(0); }
      else if (!frame) { before = performance.now(); due = 1; frame = requestAnimationFrame(step); }
    }
    const shake = () => { if (still.matches) return; for (const d of dots) { const a = Math.random() * 6.283, f = 5 + Math.random() * 15; d.vx += Math.cos(a) * f; d.vy += Math.sin(a) * f; } wake(); };
    const fit = () => {
      const r = sharp(), oldW = w, oldH = h; w = el.clientWidth; h = el.clientHeight; if (!w || !h) return;
      el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0); tone = colors(el, "--p1", "--p2", "--p0", "--brand-orange");
      const less = lite() ? 0.55 : 1, words = Math.round(Math.max(900, Math.min(3000, (w * h) / 105)) * less), line = Math.round((w > 460 ? 520 : 260) * less);
      if (dots.length !== words + line) dots = Array.from({ length: words + line }, (_, i) => ({ x: Math.random() * w, y: Math.random() * h, vx: 0, vy: 0, tx: 0, ty: 0, size: 0.75 + Math.random() ** 2 * 1.15, pull: 0.012 + Math.random() * 0.03, t: i < words ? -1 : (i - words) / (line - 1), off: Math.random() + Math.random() - 1, turn: Math.random() * 6.283, loose: 0.3 + Math.random() * 0.9 }));
      else if (oldW) for (const d of dots) { d.x *= w / oldW; d.y *= h / oldH; }
      draw(0); write();
    };
    const paint = () => { tone = colors(el, "--p1", "--p2", "--p0", "--brand-orange"); if (w) draw(performance.now()); };
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse" || still.matches) return; const q = el.getBoundingClientRect(), x = e.clientX - q.left, y = e.clientY - q.top;
      if (x > -REACH && y > -REACH && x < w + REACH && y < h + REACH) { mouse.x = x; mouse.y = y; wake(); } else leave();
    };
    const leave = () => { if (mouse.x > -999) { mouse.x = mouse.y = -1e4; wake(); } };
    act.current = { write, shake, wake };
    const size = new ResizeObserver(fit); size.observe(el); addEventListener("themechange", paint); addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave);
    // The letters are measured again when the font of the page has arrived.
    void document.fonts.ready.then(() => { if (!gone && w) write(); });
    return () => { gone = true; cancelAnimationFrame(frame); size.disconnect(); removeEventListener("themechange", paint); removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); };
  }, []);
  return <canvas ref={ref} className="entry-fit" aria-hidden />;
}
/** The first name, short enough for the picture. */
export const firstName = (name: string) => Array.from(name.trim().split(/\s+/)[0] ?? "").slice(0, 14).join("");
