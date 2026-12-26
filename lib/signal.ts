/** The transmission of the NumPy lessons. A made-up scene, drawn from formulas and then damaged on purpose, so that every repair is a real one.
    The lessons don’t say what it shows: the learner should find out. */
import { random } from "./stats.ts";

export const ROWS = 36, COLUMNS = 48;
const clamp = (v: number, a = 0, b = 255) => Math.min(b, Math.max(a, v));
const each = <T,>(f: (r: number, c: number) => T) => Array.from({ length: ROWS }, (_, r) => Array.from({ length: COLUMNS }, (_, c) => f(r, c)));

const stars = new Map<string, number>();
{ const next = random(41).u; for (let i = 0; i < 26; i++) stars.set(`${Math.floor(next() * ROWS)},${4 + Math.floor(next() * (COLUMNS - 4))}`, 90 + Math.floor(next() * 150)); }

/** Red, green and blue of the scene, 0 to 255. The first four columns are always empty sky. */
const scene = each((r, c): number[] => {
  const x = c - 26, y = r - 18, R = 9.6, d = Math.hypot(x, y);
  // The ring is a tilted ellipse. Its near half lies in front of the globe.
  const t = -0.33, u = x * Math.cos(t) + y * Math.sin(t), v = -x * Math.sin(t) + y * Math.cos(t), e = Math.hypot(u, v / 0.32);
  const ring = e > 13 && e < 19.4 && !(e > 16.2 && e < 16.9) && c >= 4, front = v > 0;
  if (ring && (front || d > R)) { const k = (e < 16 ? 1 : 0.72) * (d <= R + 1 ? 1 : 0.92); return [214 * k, 186 * k, 142 * k]; }
  if (d <= R) {
    const z = Math.sqrt(R * R - d * d) / R, light = clamp(0.16 + 0.98 * (-0.55 * x / R - 0.4 * y / R + 0.72 * z), 0.1, 1), band = 0.9 + 0.1 * Math.sin((y + x * 0.18) * 1.5);
    return [244 * light * band, 150 * light * band, 78 * light * (2 - band)];
  }
  const m = Math.hypot(c - 42, r - 7.2);
  if (m <= 2.3) { const k = clamp(1.05 - (c - 40.5) * 0.16, 0.35, 1); return [150 * k, 196 * k, 226 * k]; }
  const s = stars.get(`${r},${c}`);
  return s ? [s, s, s] : [0, 0, 0];
});

const LETTERS: Record<string, string> = { W: "101101101111101", E: "111100110100111", L: "100100100100111", D: "110101101101110", O: "111101101101111", N: "110101101101101" };
/** Two short words, three by five pixels a letter, hidden in the last bit of the blue plane. */
const hidden = (r: number, c: number) => ["WELL", "DONE"].some((word, w) => {
  const top = 9 + w * 10, line = Math.floor((r - top) / 1.6), at = Math.floor((c - 4) / 10), col = Math.floor((c - 4 - at * 10) / 2.6);
  return r >= top && line >= 0 && line < 5 && at >= 0 && at < 4 && col < 3 && LETTERS[word[at]][line * 3 + col] === "1";
});

const noise = random(65).u;
const drift = Array.from({ length: ROWS }, () => Math.floor(noise() * 13));
const gone = each(() => noise() < 0.03);
const text = (rows: number[][]) => rows.map((r) => r.join(",")).join("\n") + "\n";

/** The first signal: gray, 0 to 63, −1 where a number was lost, and with a drift that differs from line to line. */
export const signal = text(each((r, c) => {
  const [R, G, B] = scene[r][c];
  return gone[r][c] ? -1 : Math.min(63, Math.round((0.3 * R + 0.59 * G + 0.11 * B) / 255 * 46) + drift[r]);
}));

/** The second signal: all of red, then green, then blue, as one long line. */
export const stream = [0, 1, 2].map((k) => each((r, c) => { const v = clamp(Math.round(scene[r][c][k]), 0, 253); return k < 2 ? v : v - (v % 2) + (hidden(r, c) ? 1 : 0); }).flat().join(",")).join(",") + "\n";
