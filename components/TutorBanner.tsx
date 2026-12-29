"use client";
import { useEffect, useRef } from "react";
import { random } from "@/lib/stats";
import { colors } from "@/lib/theme";

/** far: the tutor isn’t here yet. load: it arrives. held: the download is paused. stuck: no connection. failed: it broke off. rest: it is here. */
export type Mood = "far" | "load" | "held" | "stuck" | "failed" | "rest";

/** The curve, from 0 to 1 in both directions, and its slope. The lowest point is where the ball comes to rest. */
export const f = (x: number) => 2.1 * (x - 0.62) ** 2 + 0.09 * Math.cos(15 * x) + 0.09, slope = (x: number) => 4.2 * (x - 0.62) - 1.35 * Math.sin(15 * x), LOW = 0.6273;
/** Where a share of the download stands on the curve. */
const way = (at: number) => 0.1 + at * 0.8, clamp = (v: number, a = 0, b = 1) => Math.max(a, Math.min(b, v)), pop = (k: number) => 1 + 2.4 * (k - 1) ** 3 + 1.4 * (k - 1) ** 2;
const INKS = ["--p0", "--p1", "--brand-orange", "--ink", "--track"] as const;

/** The banner of the tutor is made of fine dots.
 * In an empty chat they write the words of the section on the screen, one after the other. A dot on its way is orange, and blue when it is in the right place, as a model turns errors into a fit. The dots avoid the pointer, and a tap scatters them.
 * It is the top of the conversation and scrolls away with it. Out of sight, it stops.
 * A download is a journey along the curve of the logo. The dots stream into the ball, as fast as the data comes, and become the line behind it. The ten checkpoints are stops on the way.
 * Without a connection, the stream falls to the ground, the way ahead breaks, and the ball looks for a signal. If the download fails, the ball falls as well, but the saved part of the line stays. */
export function TutorBanner({ mood, at, words }: { mood: Mood; at: number; /** Empty while the chat is closed. */ words: string[] }) {
  const box = useRef<HTMLCanvasElement>(null), now = useRef({ mood, at, words, flow: 0.2, when: 0 }), kick = useRef<() => void>(() => {}), burst = useRef(() => {}), said = words.join("|");
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, r = random(11), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, font = getComputedStyle(el).fontFamily;
    const dots = Array.from({ length: 1700 }, (_, i) => {
      const x = r.u(), on = i % 5 < 3;
      // Most dots draw the line, and the rest are the dust below it.
      return { x, fy: f(x) + (on ? 0.022 * r.normal() : -0.62 * r.u() ** 2.2), c: on ? (i % 5 ? 1 : 0) : 0, dim: on ? 1 : 0.42, s: 0.5 + 0.8 * r.u() ** 2, u: r.u(), v: r.u(), a: r.u() * 6.283, q: r.u(), i, k: 0.7 + 0.6 * r.u(), px: 0, py: 0, vx: 0, vy: 0, al: 0, hot: false };
    });
    let w = 0, h = 0, id = 0, before = 0, seen = false, tone = colors(el, ...INKS), last: Mood = now.current.mood;
    let x = way(now.current.at), drop = 0, fall = 0, flow = 0.2, since = 0, wave = -1, road = 0, sag = 0, ping = 0, shake = 0, there = 0;
    // The word: its points, one for each dot, when it began, and which one it is.
    let text = "", list = "", turn = 0, began = 0, spots: [number, number][] = [], old: [number, number][] = [];
    const mouse = { x: -999, y: -999, on: false };
    const hits: number[] = Array.from({ length: 10 }, (_, i) => (now.current.at >= (i + 1) / 10 - 0.0005 ? -9e9 : 0)), rings: { x: number; y: number; t: number; c: number }[] = [];
    const line = (y: number) => h - 14 - y * (h - 30) * 0.92, size = () => Math.min(8, h * 0.085), floor = () => h - 5;
    /** The center of a ball that touches the line at x. */
    const seat = (x: number) => { const m = (slope(x) * (h - 30) * 0.92) / w, n = Math.hypot(1, m), d = size() + 1.5; return { bx: x * w - (d * m) / n, by: line(f(x)) - d / n }; };
    const ball = () => { const s = seat(x); return { bx: s.bx, by: s.by + drop }; };
    /** Finds a place in the word for each dot. Long words get two lines. */
    const write = (word: string) => {
      old = spots; spots = []; text = word; if (!word || w < 80 || h < 50) return;
      const pad = document.createElement("canvas"), W = Math.floor(w), H = Math.floor(h); pad.width = W; pad.height = H; const p = pad.getContext("2d", { willReadFrequently: true })!;
      const parts = word.split(" "); let lines = [word];
      if (word.length > 11 && parts.length > 1) { let best = 99; for (let i = 1; i < parts.length; i++) { const a = parts.slice(0, i).join(" "), b = parts.slice(i).join(" "), long = Math.max(a.length, b.length); if (long < best) { best = long; lines = [a, b]; } } }
      const face = (n: number) => `600 ${n}px ${font}`; p.font = face(100); const wide = Math.max(...lines.map((l) => p.measureText(l).width)), n = Math.min(92, (100 * (W - 52)) / wide, ((H - 34) / lines.length) * 0.86);
      p.font = face(n); p.textAlign = "center"; p.textBaseline = "middle"; lines.forEach((l, i) => p.fillText(l, W / 2, H / 2 + (i - (lines.length - 1) / 2) * n * 1.08));
      const px = p.getImageData(0, 0, W, H).data, ink = (x: number, y: number) => px[(Math.floor(y) * W + Math.floor(x)) * 4 + 3] > 120; let all = 0; for (let i = 3; i < px.length; i += 4) if (px[i] > 120) all++;
      const gap = Math.sqrt(all / (dots.length * 0.9)), found: [number, number][] = []; for (let y = 0, row = 0; y < H; y += gap, row++) for (let x = (row % 2) * gap / 2; x < W; x += gap) if (ink(x, y)) found.push([x + (r.u() - 0.5) * gap * 0.55, y + (r.u() - 0.5) * gap * 0.55]);
      if (!found.length) return; for (let i = found.length - 1; i > 0; i--) { const j = Math.floor(r.u() * (i + 1)); [found[i], found[j]] = [found[j], found[i]]; }
      // Nine of ten dots write, and the others stay dust.
      spots = dots.map((d, i) => (i % 10 ? found[i % found.length] : [d.x * w, d.v * h]));
    };

    const draw = (t: number) => {
      const { mood, at } = now.current, { bx, by } = ball(), R = size();
      c.clearRect(0, 0, w, h); c.save();
      if (shake > 0.01) c.translate(0, Math.sin(t / 22) * shake * 4);
      // The way ahead, with its stops. Without a connection it breaks off and sinks.
      if (road > 0.01 && h > 90) {
        const gap = sag * 0.05; c.lineWidth = 1.25; c.strokeStyle = tone[4]; c.globalAlpha = road * (1 - 0.45 * sag); c.setLineDash(sag > 0.02 ? [5, 5 + 4 * sag] : []);
        c.beginPath(); for (let k = 0, a = Math.min(0.9, x + gap + 0.015); k <= 40; k++) { const X = a + (0.9 - a) * (k / 40), Y = line(f(X)) + sag * (6 + 16 * clamp((X - x) * 3)); if (k) c.lineTo(X * w, Y); else c.moveTo(X * w, Y); } c.stroke(); c.setLineDash([]);
        hits.forEach((hit, i) => {
          const X = way((i + 1) / 10), is = hit !== 0, k = is ? clamp((t - hit) / 420) : 1, Y = line(f(X)) + (is ? 0 : sag * (6 + 16 * clamp((X - x) * 3)));
          c.beginPath(); c.arc(X * w, Y, is ? 4 * Math.max(0, pop(k)) : 3, 0, 6.283); c.globalAlpha = road * (is ? 1 : 1 - 0.45 * sag); if (is) { c.fillStyle = tone[1]; c.fill(); } else { c.strokeStyle = tone[4]; c.lineWidth = 1.5; c.stroke(); }
        });
      }
      for (const k of [0, 1, 2]) { c.fillStyle = tone[k]; for (const p of dots) if ((p.hot ? 2 : p.c) === k && p.al > 0.01) { c.globalAlpha = p.al; c.beginPath(); c.arc(p.px, p.py, text && p.i % 10 ? 0.72 + p.s * 0.4 : p.s, 0, 6.283); c.fill(); } }
      for (const g of rings) { const k = clamp((t - g.t) / 1100), e = 1 - (1 - k) ** 3; c.globalAlpha = 0.7 * (1 - k); c.strokeStyle = tone[g.c]; c.lineWidth = 1.5; c.beginPath(); c.arc(g.x, g.y, R + e * Math.min(46, h * 0.28), 0, 6.283); c.stroke(); }
      const swell = mood === "load" && !calm ? 2.1 + 0.25 * Math.sin(t / 420) : 2.1;
      if (there > 0.01) { c.fillStyle = tone[2]; c.globalAlpha = (mood === "failed" ? 0.08 : 0.16) * there; c.beginPath(); c.arc(bx, by, R * swell, 0, 6.283); c.fill(); c.globalAlpha = there; c.beginPath(); c.arc(bx, by, R * (0.4 + 0.6 * there), 0, 6.283); c.fill(); }
      // Beside a chat, the banner is low, and the percentage has no other place.
      if (road > 0.01 && h <= 90 && h > 30) { c.globalAlpha = road; c.fillStyle = tone[3]; c.font = `500 14px ${font}`; c.textAlign = "center"; c.fillText(`${Math.floor(at * 100)}%`, clamp(bx, 62, w - 62), Math.max(14, by - R * 2.1 - 3)); }
      c.restore();
    };
    /** Moves everything by dt. Tells whether something still moves. */
    const move = (t: number, dt: number) => {
      const { mood, at } = now.current, jump = calm || dt === 0, ease = (k: number) => (jump ? 1 : Math.min(1, dt * k)); let still = true;
      if (mood !== last) {
        if (last === "load" && at >= 1 && !calm) { wave = 0; rings.push({ x: x * w, y: line(f(x)), t, c: 1 }); }
        if (last === "stuck" && mood === "load" && !calm) rings.push({ x: ball().bx, y: ball().by, t, c: 1 });
        since = t; ping = t + 900; if (mood === "failed") fall = -70; last = mood;
      }
      const trip = mood === "load" || mood === "held" || mood === "stuck" || (mood === "failed" && at > 0 && at < 1), front = trip ? way(at) : 1;
      flow += ((mood === "load" ? now.current.flow : 0) - flow) * ease(mood === "load" ? 1.5 : 5);
      road += ((trip ? 1 : 0) - road) * ease(4); sag += ((mood === "stuck" || mood === "failed" ? 1 : 0) - sag) * ease(3.5); shake *= 1 - ease(7);
      if (Math.abs((trip ? 1 : 0) - road) > 0.01 || shake > 0.01) still = false;
      // The words take turns, 4.5 seconds each. After three rounds the first one stays, until somebody moves the pointer.
      const { words } = now.current, route = mood === "load" || mood === "held" || mood === "stuck" || mood === "failed", writes = !route && words.length > 0 && h > 50, key = writes ? words.join("|") : "";
      if (key !== list) { list = key; turn = 0; began = t; write(writes ? words[0] : ""); }
      else if (writes && !calm && words.length > 1 && turn < words.length * 3 && t - began > 4500) { turn++; began = t; write(words[turn % words.length]); }
      if (writes && !calm && words.length > 1 && turn < words.length * 3) still = false; if (t - began < 1200) still = false;
      there += ((route ? 1 : 0) - there) * ease(5); if (Math.abs((route ? 1 : 0) - there) > 0.01) still = false;
      // The ball.
      if (trip) {
        const s = (t - since) / 1000, rock = mood === "stuck" && !calm ? 0.016 * Math.exp(-s * 0.9) * Math.sin(s * 8) : 0;
        x += (front + rock + (mood === "failed" ? 0.035 : 0) - x) * ease(mood === "stuck" ? 9 : 3); if (Math.abs(front - x) > 0.004 && mood !== "failed") still = false;
      }
      if (mood === "failed") {
        const deep = floor() - size() - seat(x).by;
        if (jump) drop = deep; else { fall += 900 * dt; drop += fall * dt; if (drop >= deep) { drop = deep; if (fall > 260) shake = 1; fall *= -0.38; if (Math.abs(fall) < 30) fall = 0; } if (Math.abs(fall) > 1 || drop < deep - 1) still = false; }
      } else { drop -= drop * ease(6); fall = 0; if (Math.abs(drop) > 0.5) still = false; }
      const { bx, by } = ball();
      // A stop that is reached answers once.
      hits.forEach((hit, i) => { const is = trip ? x >= way((i + 1) / 10) - 0.004 && at >= (i + 1) / 10 - 0.0005 : hit !== 0 && at > 0; if (is && !hit) { hits[i] = t; if (!calm) rings.push({ x: way((i + 1) / 10) * w, y: line(f(way((i + 1) / 10))), t, c: 1 }); } else if (!is && hit && at < (i + 1) / 10 - 0.0005) hits[i] = 0; });
      if (mood === "stuck" && !calm && t > ping) { rings.push({ x: bx, y: by, t, c: 2 }); ping = t + 2300; }
      while (rings.length && t - rings[0].t > 1100) rings.shift(); if (rings.length) still = false;
      const was = wave; if (wave >= 0) { wave += dt * 1.5; still = false; if (wave > 1.1) wave = -1; }

      for (const p of dots) {
        p.hot = false; const edge = Math.min(1, p.x * 9, (1 - p.x) * 9), joined = !route || (mood === "failed" && !trip ? false : p.x < front);
        let tx = p.x * w, ty = line(p.fy), al = edge * p.dim, falls = false, stiff = 70 * p.k;
        if (writes) {
          // The word appears from left to right.
          const s = spots[p.i], o = old[p.i], late = s && !jump && t - began < 120 + (s[0] / w) * 620; if (s) { [tx, ty] = late && o ? o : s; al = p.i % 10 ? (late && !o ? 0.25 : 0.95) : 0.3; stiff = 46 * p.k; }
        } else if (!route) {
          // Before a word, the dots are scattered.
          ty = p.v * h; al = edge * 0.4; stiff = 60 * p.k;
        }
        if (!joined) {
          if (mood === "stuck" || mood === "failed") { falls = true; al *= 0.45; }
          else {
            // The stream: it comes from the right and narrows toward the ball.
            p.q -= dt * flow * (0.55 + 0.9 * p.u); const back = p.q < 0; if (back) p.q += 1;
            const q = p.q, e = q * q * (3 - 2 * q), reach = w - bx; tx = bx + q * reach; ty = by + (p.v * (h - 12) + 4 - by) * e + Math.sin(t / 700 + p.a) * 3 * e * (mood === "held" ? 0 : 1);
            al = p.dim * clamp(Math.min(q * 7, (1 - q) * 5)) * clamp(reach / 60) * (mood === "held" ? 0.4 : 0.85); if (back) { p.px = tx; p.py = ty; p.vx = p.vy = 0; p.al = 0; }
          }
        }
        if (jump) { p.px = tx; p.py = falls ? floor() - p.v * 5 : ty; p.vx = p.vy = 0; p.al = al; continue; }
        if (falls) {
          const ground = floor() - p.v * 5; p.vy += 620 * p.k * dt; p.vx *= 1 - Math.min(1, dt * 1.5); p.px += p.vx * dt; p.py += p.vy * dt;
          if (p.py > ground) { p.py = ground; p.vy *= -0.3; p.vx *= 0.5; if (Math.abs(p.vy) < 14) p.vy = 0; } if (Math.abs(p.vy) > 1) still = false;
        } else {
          // A spring with a little too much swing, so that a dot lands and settles.
          const damp = 1.35 * Math.sqrt(stiff); p.vx += ((tx - p.px) * stiff - p.vx * damp) * dt; p.vy += ((ty - p.py) * stiff - p.vy * damp) * dt;
          // Far from its place, a dot is an error.
          if (!route) p.hot = p.i % 10 !== 0 && (tx - p.px) ** 2 + (ty - p.py) ** 2 > 500;
          if (mouse.on) { const dx = p.px - mouse.x, dy = p.py - mouse.y, d2 = dx * dx + dy * dy; if (d2 < 2700) { const d = Math.sqrt(d2) || 1, a = 1900 * (1 - d / 52) * dt; p.vx += dx / d * a; p.vy += dy / d * a; } }
          if (wave >= 0) { const d = Math.abs(p.x - 0.9); if (d > was && d <= wave) p.vy -= 170 * p.k; }
          p.px += p.vx * dt; p.py += p.vy * dt; if (Math.abs(tx - p.px) + Math.abs(ty - p.py) > 0.4) still = false;
        }
        p.al += (al - p.al) * Math.min(1, dt * 5);
      }
      return still;
    };
    const step = (t: number) => {
      id = 0; if (!seen || h < 2) return;
      if (t - before < 15) { id = requestAnimationFrame(step); return; }
      const dt = Math.min(0.033, (t - before) / 1000); before = t;
      const still = move(t, calm ? 0 : dt), { mood } = now.current; draw(t);
      if (!calm && (!still || mood === "load" || mood === "stuck")) id = requestAnimationFrame(step);
    };
    kick.current = () => { if (!id && seen) { before = performance.now() - 16; id = requestAnimationFrame(step); } };
    // While the size changes, the word stretches. Afterwards it is written once in its right shape.
    let late = 0;
    const fit = () => {
      const k = Math.min(2, devicePixelRatio), W = w, H = h; w = el.clientWidth; h = el.clientHeight; el.width = w * k; el.height = h * k; c.setTransform(k, 0, 0, k, 0, 0);
      const t = performance.now(); if (text && W && H) { spots = spots.map(([a, b]) => [(a * w) / W, (b * h) / H]); clearTimeout(late); late = window.setTimeout(() => { write(text); kick.current(); }, 160); }
      if (!W || !H) { const { mood, at } = now.current; if (mood !== "far" && mood !== "rest") x = way(at); move(t, 0); if (!calm && mood !== "far") for (const p of dots) p.al = 0; }
      else for (const p of dots) { p.px *= w / W; p.py *= h / H; }
      draw(t); kick.current();
    };
    burst.current = () => { if (calm || !seen || !text) return; for (const p of dots) { const dx = p.px - w / 2, dy = p.py - h / 2, d = Math.hypot(dx, dy) || 1, a = 260 + 420 * p.u; p.vx += (dx / d) * a + (p.q - 0.5) * 300; p.vy += (dy / d) * a * 0.7 + (p.v - 0.5) * 300; } kick.current(); };
    const over = (e: PointerEvent) => { if (e.pointerType === "touch" && e.type === "pointermove" && !e.pressure) return; const b = el.getBoundingClientRect(); mouse.x = e.clientX - b.left; mouse.y = e.clientY - b.top; mouse.on = true; if (list && turn >= now.current.words.length * 3) { turn = 0; began = performance.now(); } kick.current(); }, away = () => { mouse.on = false; };
    if (!calm) { el.addEventListener("pointermove", over); el.addEventListener("pointerleave", away); }
    const paint = () => { tone = colors(el, ...INKS); draw(performance.now()); };
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; kick.current(); }), ro = new ResizeObserver(fit);
    io.observe(el); ro.observe(el); addEventListener("themechange", paint);
    return () => { clearTimeout(late); cancelAnimationFrame(id); io.disconnect(); ro.disconnect(); removeEventListener("themechange", paint); el.removeEventListener("pointermove", over); el.removeEventListener("pointerleave", away); };
  }, []);
  useEffect(() => {
    // The stream is as fast as the download.
    const n = now.current, t = performance.now(), gone = (t - n.when) / 1000; if (at > n.at && gone < 3) n.flow += (clamp(0.16 + 14 * (at - n.at) / Math.max(0.05, gone), 0.16, 0.9) - n.flow) * 0.25;
    now.current = { mood, at, words, flow: n.flow, when: t }; kick.current();
  }, [mood, at, said]);
  return <canvas ref={box} className="tutor-banner" onClick={() => burst.current()} aria-hidden />;
}
