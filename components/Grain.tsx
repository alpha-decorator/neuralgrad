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
  /** Dots all over a shape inside a box. */
  const fill = (x0: number, y0: number, x1: number, y1: number, c: number, n: number, inside: (x: number, y: number) => boolean) => { for (let i = 0; i < n;) { const x = x0 + (x1 - x0) * r.u(), y = y0 + (y1 - y0) * r.u(); if (inside(x, y)) { dot(x, y, c); i++; } } };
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
  } else if (of === "reinforcement-learning") { // a robot acts, and a reward comes back
    for (const [a, b, c, d] of [[28, 50, 92, 50], [28, 104, 92, 104], [28, 50, 28, 104], [92, 50, 92, 104]]) line(a, b, c, d, 1, Math.hypot(c - a, d - b) * 2.6, 1.6);
    line(60, 50, 60, 36, 1, 50, 1.1); disc(60, 31, 6, 1, 80); disc(46, 71, 6.5, 0, 90); disc(74, 71, 6.5, 0, 90); line(48, 90, 72, 90, 0, 60, 1.2);
    const star = Array.from({ length: 10 }, (_, k) => { const a = (k * Math.PI) / 5 - Math.PI / 2, d = k % 2 ? 14 : 33; return [203 + d * Math.cos(a), 78 + d * Math.sin(a)]; });
    star.forEach(([x, y], k) => { const [u, v] = star[(k + 1) % 10]; for (let n = 0; n < 62; n++) { let a = r.u(), b = r.u(); if (a + b > 1) { a = 1 - a; b = 1 - b; } dot(203 + a * (x - 203) + b * (u - 203), 78 + a * (y - 78) + b * (v - 78), 2); } });
    path([84, 34, 108, 8, 156, 8, 182, 36], 0, 190, 1.1); line(182, 36, 169, 33, 0, 36, 0.8); line(182, 36, 182, 22, 0, 36, 0.8);
    path([182, 120, 156, 146, 108, 146, 84, 120], 2, 190, 1.1); line(84, 120, 97, 123, 2, 36, 0.8); line(84, 120, 84, 134, 2, 36, 0.8);
  } else if (of === "llm-leaderboard") { // the three best
    for (const [x, h, c] of [[46, 62, 1], [104, 98, 2], [162, 42, 1]]) for (let n = 0; n < h * 5.2; n++) dot(x + 50 * r.u(), 138 - h * r.u(), c);
    disc(71, 58, 10, 0, 130); disc(129, 21, 12, 0, 180); disc(187, 78, 10, 0, 130);
  } else if (of === "compression-leaderboard") { // a cup for the winner
    const star = (x: number, y: number, size: number) => { const a = Math.atan2(x - 130, 44 - y) + 6.2832, k = Math.abs(((a / 1.25664) % 1) * 2 - 1) * 0.62832, h = 0.62832 - k; return Math.hypot(x - 130, y - 44) < (size * 0.2245) / (0.2245 * Math.cos(h) + 0.4532 * Math.sin(h)); };
    fill(84, 10, 176, 88, 2, 1180, (x, y) => Math.abs(x - 130) < (y < 40 ? 42 : 42 * Math.sqrt(Math.max(0, 1 - ((y - 40) / 48) ** 2))) && !star(x, y, 27)); fill(106, 20, 154, 68, 0, 330, (x, y) => star(x, y, 20)); line(84, 10, 176, 10, 2, 170, 1.2);
    for (const m of [-1, 1]) path([130 + 43 * m, 21, 130 + 76 * m, 16, 130 + 72 * m, 64, 130 + 32 * m, 67], 2, 250, 1.7);
    fill(123, 86, 137, 114, 2, 170, () => true); fill(102, 114, 158, 125, 1, 260, () => true); fill(90, 128, 170, 142, 1, 420, () => true);
  } else if (of === "papers") { // a page with a folded corner, and one line that is marked
    for (const [a, b, c, d] of [[74, 10, 158, 10], [158, 10, 186, 38], [186, 38, 186, 140], [74, 140, 186, 140], [74, 10, 74, 140], [158, 10, 158, 38], [158, 38, 186, 38]]) line(a, b, c, d, 1, Math.hypot(c - a, d - b) * 1.7, 1.4);
    line(90, 34, 140, 34, 0, 120, 2.6); for (const y of [58, 74, 106, 122]) line(90, y, 170, y, 0, 90, 1.4); line(90, 90, 170, 90, 2, 210, 3);
  } else if (of === "glossary") { // an open book with its marker
    for (const m of [-1, 1]) { path([130, 34, 130 + 28 * m, 16, 130 + 62 * m, 16, 130 + 96 * m, 26], 1, 260, 1.4); path([130, 132, 130 + 28 * m, 114, 130 + 62 * m, 114, 130 + 96 * m, 124], 1, 260, 1.4); line(130 + 96 * m, 26, 130 + 96 * m, 124, 1, 150, 1.4); for (const y of [50, 70, 90]) line(130 + 22 * m, y - 4, 130 + 78 * m, y - 5, 0, 70, 1.4); }
    line(130, 34, 130, 132, 1, 150, 1.4); line(190, 20, 190, 62, 2, 190, 3.6);
  } else if (of === "computer-vision") { // an eye inside the frame of a detector
    for (const m of [-1, 1]) path([58, 75, 96, 75 + 56 * m, 164, 75 + 56 * m, 202, 75], 1, 420, 1.3);
    disc(130, 75, 22, 2, 420); disc(130, 75, 8, 0, 130);
    for (const x of [-1, 1]) for (const y of [-1, 1]) { line(130 + 98 * x, 75 + 64 * y, 130 + 68 * x, 75 + 64 * y, 0, 75, 1.2); line(130 + 98 * x, 75 + 64 * y, 130 + 98 * x, 75 + 38 * y, 0, 65, 1.2); }
  } else if (of === "speech") { // a sound wave
    [10, 24, 46, 30, 66, 104, 130, 88, 116, 60, 78, 38, 52, 22, 10].forEach((h, i) => { const x = 25 + i * 15, c = i === 6 ? 2 : i % 3 ? 1 : 0; line(x, 75 - h / 2, x, 75 + h / 2, c, 24 + h * 1.5, 1.9); });
  } else if (of === "generative-models") { // a picture that comes out of noise
    const clear = (x: number) => Math.max(0, Math.min(1, (x - 40) / 76)) ** 1.1, grow = (x: number, y: number, c: number) => { const k = 1 - clear(x); dot(Math.max(4, x + 13 * k * r.normal()), Math.max(6, Math.min(144, y + 24 * k * r.normal())), r.u() < k * 0.75 ? Math.floor(3 * r.u()) : c); };
    const hill = (x: number) => Math.min(132 - 74 * Math.max(0, 1 - Math.abs(x - 116) / 66), 132 - 50 * Math.max(0, 1 - Math.abs(x - 184) / 52));
    for (let i = 0; i < 2900; i++) { const x = 30 + 200 * r.u(), top = hill(x); if (r.u() < (132 - top) / 66) grow(x, top + (132 - top) * r.u(), 1); }
    for (let i = 0; i < 330; i++) { const a = r.u() * 6.283, d = 15 * Math.sqrt(r.u()); grow(192 + d * Math.cos(a), 46 + d * Math.sin(a), 2); }
    for (let i = 0; i < 620; i++) { const t = r.u() * 636, [x, y] = t < 204 ? [28 + t, 14] : t < 408 ? [28 + t - 204, 136] : t < 522 ? [232, 14 + t - 400] : [28, 14 + t - 514]; if (y < 137) grow(x + 1.1 * r.normal(), y + 1.1 * r.normal(), 0); }
  } else if (of === "llms") { // a question and the answer of the model
    const bubble = (x0: number, y0: number, x1: number, y1: number, x: number, y: number) => Math.hypot(Math.max(x0 + 20 - x, x - x1 + 20, 0), Math.max(y0 + 20 - y, y - y1 + 20, 0)) < 20;
    const mine = (x: number, y: number, more = 0) => bubble(112 - more, 62 - more, 236 + more, 124 + more, x, y) || (x > 196 - more && x < 222 + more && y >= 120 && y < 143 + more && x > 196 - more + (y - 120) * 0.95);
    fill(20, 8, 170, 112, 1, 1500, (x, y) => (bubble(22, 10, 168, 84, x, y) || (x > 42 && x < 68 - (y - 84) * 0.95 && y >= 80 && y < 108)) && !mine(x, y, 6) && !(Math.abs(y - 34) < 6 && x > 38 && x < 152) && !(Math.abs(y - 54) < 6 && x > 38 && x < 106)); line(44, 34, 146, 34, 0, 230, 1.5); line(44, 54, 98, 54, 0, 130, 1.5);
    fill(110, 60, 238, 144, 2, 1400, (x, y) => mine(x, y) && [148, 174, 200].every((u) => Math.hypot(x - u, y - 93) > 10)); for (const u of [148, 174, 200]) disc(u, 93, 6.5, 0, 90);
  } else if (of === "fine-tuning") { // a dial, turned to the right place
    for (let i = 0; i < 620; i++) { const a = r.u() * 6.283; put(130 + 37 * Math.cos(a), 80 + 37 * Math.sin(a), 1, 1.5); }
    for (let i = 0; i < 380; i++) { const a = r.u() * 6.283, d = 31 * Math.sqrt(r.u()); dot(130 + d * Math.cos(a), 80 + d * Math.sin(a), 1); }
    for (let i = 0; i < 1150; i++) { const t = r.u(), a = ((135 + 270 * t) * Math.PI) / 180, d = 56 + 9 * r.u(); if (Math.abs(t - 2 / 3) > 0.018 && (t < 2 / 3 || i % 2)) dot(130 + d * Math.cos(a), 80 + d * Math.sin(a), t < 2 / 3 ? 2 : 0); }
    const to = (315 * Math.PI) / 180; line(130 + 8 * Math.cos(to), 80 + 8 * Math.sin(to), 130 + 33 * Math.cos(to), 80 + 33 * Math.sin(to), 2, 210, 2.2);
  } else if (of === "compression") { // the same grid, much smaller
    for (let i = 0; i < 6; i++) for (let k = 0; k < 6; k++) disc(26 + i * 21, 22 + k * 21, 7, (i + k) % 3 ? 1 : 0, 26);
    line(152, 75, 180, 75, 0, 60, 1); line(180, 75, 172, 68, 0, 25, 0.8); line(180, 75, 172, 82, 0, 25, 0.8);
    for (let i = 0; i < 3; i++) for (let k = 0; k < 3; k++) disc(202 + i * 15, 60 + k * 15, 5.5, 2, 48);
  } else if (of === "prompting") { // a prompt goes in, structured output comes out
    const bubble = (x: number, y: number) => Math.hypot(Math.max(28 - x, x - 78, 0), Math.max(38 - y, y - 88, 0)) < 20 || (x > 26 && x < 52 - (y - 104) * 0.95 && y >= 104 && y < 132), rows = [[42, 72], [63, 78], [84, 56]];
    fill(6, 16, 100, 134, 1, 1250, (x, y) => bubble(x, y) && rows.every(([v, to]) => Math.abs(y - v) > 6 || x < 22 || x > to + 8)); rows.forEach(([v, to]) => line(28, v, to, v, 0, (to - 28) * 2.3, 1.5));
    line(107, 66, 137, 66, 0, 90, 1); line(137, 66, 126, 54, 0, 55, 1); line(137, 66, 126, 78, 0, 55, 1);
    for (const m of [-1, 1]) { const x = 200 + 30 * m, o = 11 * m; path([x, 12, x + o, 12, x + o * 0.9, 20, x + o * 0.9, 40], 2, 170, 1.9); path([x + o * 0.9, 40, x + o * 0.9, 58, x + o * 1.1, 66, x + o * 1.8, 66], 2, 170, 1.9); path([x + o * 0.9, 92, x + o * 0.9, 74, x + o * 1.1, 66, x + o * 1.8, 66], 2, 170, 1.9); path([x, 120, x + o, 120, x + o * 0.9, 112, x + o * 0.9, 92], 2, 170, 1.9); }
    for (const [v, to] of [[42, 218], [66, 224], [90, 212]]) { disc(180, v, 4, 2, 50); line(191, v, to, v, 0, (to - 191) * 2.6, 1.6); }
  } else if (of === "rag") { // a page, and a lens over the line that matters
    for (const [a, b, c, d] of [[48, 14, 156, 14], [48, 136, 156, 136], [48, 14, 48, 136], [156, 14, 156, 136]]) line(a, b, c, d, 1, Math.hypot(c - a, d - b) * 1.6, 1.5);
    for (const y of [38, 58, 98, 118]) line(64, y, 138, y, 0, 80, 1.5); line(64, 78, 138, 78, 2, 150, 2.4);
    for (let i = 0; i < 460; i++) { const a = r.u() * 6.283; put(168 + 34 * Math.cos(a), 78 + 34 * Math.sin(a), 2, 1.4); } line(193, 103, 222, 132, 2, 170, 2.6);
  } else if (of === "agents") { // one model in the middle and its tools around it
    const hub = [130, 75], tools = [[48, 34], [212, 34], [48, 116], [212, 116]];
    for (const [x, y] of tools) { line(hub[0], hub[1], x, y, 0, 110, 1); for (const [a, b, c, d] of [[-14, -14, 14, -14], [-14, 14, 14, 14], [-14, -14, -14, 14], [14, -14, 14, 14]]) line(x + a, y + b, x + c, y + d, 1, 62, 1.3); }
    disc(130, 75, 23, 2, 480);
  } else if (of === "production") { // a rocket that takes off
    const turn = (x: number, y: number): [number, number] => [134 + 0.766 * x - 0.643 * y, 70 + 0.643 * x + 0.766 * y], ship = (x0: number, y0: number, x1: number, y1: number, c: number, n: number, inside: (x: number, y: number) => boolean) => { for (let i = 0; i < n;) { const x = x0 + (x1 - x0) * r.u(), y = y0 + (y1 - y0) * r.u(); if (inside(x, y)) { dot(...turn(x, y), c); i++; } } };
    const half = (y: number) => 19 * Math.sqrt(Math.max(0, 1 - (Math.max(0, 6 - y) / 64) ** 1.7)) * (y > 6 ? 1 - ((y - 6) / 30) ** 2 * 0.3 : 1);
    ship(-20, -58, 20, 34, 1, 1050, (x, y) => Math.abs(x) < half(y) && Math.hypot(x, y + 14) > 10.5); ship(-7, -21, 7, -7, 0, 90, (x, y) => Math.hypot(x, y + 14) < 7);
    for (const m of [-1, 1]) ship(Math.min(17 * m, 36 * m), 4, Math.max(17 * m, 36 * m), 46, 0, 170, (x, y) => { const e = (Math.abs(x) - 17) / 19; return y > 6 + 26 * e && y < 32 + 13 * e; });
    ship(-13, 38, 13, 84, 2, 430, (x, y) => Math.abs(x) < 12 * (1 - ((y - 38) / 46) ** 1.3)); for (const x of [-24, 24]) line(...turn(x, 56), ...turn(x, 78), 2, 60, 1.2);
  } else if (of === "llm-evaluation") { // a model, and how it did in each test
    const head = (x: number, y: number) => Math.hypot(Math.max(28 - x, x - 92, 0), Math.max(56 - y, y - 106, 0)) < 16;
    fill(10, 38, 110, 124, 1, 1350, (x, y) => head(x, y) && Math.hypot(x - 41, y - 74) > 13 && Math.hypot(x - 79, y - 74) > 13 && !(Math.abs(y - 103) < 6 && Math.abs(x - 60) < 22));
    for (const x of [41, 79]) disc(x, 74, 8.5, 0, 130); line(44, 103, 76, 103, 0, 90, 1.4); line(60, 38, 60, 22, 1, 70, 1.6); disc(60, 16, 7, 2, 120); for (const x of [6, 114]) line(x, 70, x, 92, 1, 90, 1.8);
    [[32, 246], [80, 228], [128, 204]].forEach(([y, to], k) => { if (k < 2) { line(138, y, 146, y + 9, 2, 75, 1.9); line(146, y + 9, 164, y - 12, 2, 150, 1.9); } else { line(141, y - 10, 161, y + 10, 0, 110, 1.9); line(141, y + 10, 161, y - 10, 0, 110, 1.9); } fill(178, y - 6, to, y + 6, k < 2 ? 1 : 0, (to - 178) * 5, () => true); });
  } else if (of === "security") { // a shield with a keyhole
    line(130, 10, 78, 28, 1, 130, 1.7); line(130, 10, 182, 28, 1, 130, 1.7); for (const m of [-1, 1]) path([130 + 52 * m, 28, 130 + 54 * m, 88, 130 + 34 * m, 122, 130, 142], 1, 330, 1.7);
    disc(130, 64, 13, 2, 240); line(130, 72, 130, 98, 2, 150, 3.4);
  } else if (of === "safety") { // scales
    line(130, 18, 130, 130, 0, 210, 1.7); line(98, 132, 162, 132, 0, 130, 1.8); line(58, 36, 202, 36, 1, 260, 1.7); disc(130, 22, 8, 2, 100);
    for (const x of [58, 202]) { line(x, 36, x - 30, 92, 0, 80, 0.9); line(x, 36, x + 30, 92, 0, 80, 0.9); path([x - 32, 92, x - 24, 118, x + 24, 118, x + 32, 92], x < 130 ? 1 : 2, 260, 1.8); line(x - 32, 92, x + 32, 92, x < 130 ? 1 : 2, 130, 1.3); }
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

/** Scattered at rest, sharp when its button, link or section is hovered, focused or open. On touch screens the picture of a row or a section gathers as it reaches the middle. */
export function Grain({ of, on = false }: { of: string; on?: boolean }) {
  const box = useRef<HTMLCanvasElement>(null), want = useRef(on), kick = useRef(() => {});
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, pts = make(of), host = el.closest<HTMLElement>("a, button, .tile")!;
    const calm = matchMedia("(prefers-reduced-motion: reduce)").matches, touch = matchMedia("(hover: none)").matches && host.matches("a, .part, .tile");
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
