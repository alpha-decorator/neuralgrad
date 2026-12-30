import { lite, sharp } from "./power";

/** Light and dark. The page starts dark, like the home page, and remembers what the visitor picks. */
export type Theme = "light" | "dark";
const KEY = "theme", paper = { light: "#f4f7fb", dark: "#0a0b0e" };

/** Runs in the page before the first paint, so the wrong theme never flashes. */
export const early = `try{if(localStorage.getItem("${KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;
export const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme;
/** Canvases can't use CSS colors directly, so they read them from here and listen for "themechange". */
export const colors = (el: Element, ...names: string[]) => { const s = getComputedStyle(el); return names.map((n) => s.getPropertyValue(n).trim()); };
export const tintBrowser = () => document.querySelector('meta[name="theme-color"]')?.setAttribute("content", paper[theme()]);

const TIME = 1500;

/** Slow at both ends, like the curve of the wave in globals.css. */
const ease = (t: number) => (t < 0.5 ? 4 * t ** 3 : 1 - (2 - 2 * t) ** 3 / 2);

/** Dust that lies still until the wave of the new theme passes, lifts, glows and settles. With `veil`, the wave itself is drawn, too, in that color (six hex digits). */
function dust(x: number, y: number, far: number, band: number, veil?: string) {
  const el = document.createElement("canvas"), w = innerWidth, h = innerHeight, r = sharp(), c = el.getContext("2d")!;
  el.className = "wave"; el.width = w * r; el.height = h * r; c.scale(r, r); document.body.append(el);
  const tone = colors(document.documentElement, "--p1", "--p2", "--p0"), n = lite() ? Math.min(2200, (w * h) / 400) : Math.min(9000, (w * h) / 130);
  const at = Array.from({ length: n }, () => {
    const px = Math.random() * w, py = Math.random() * h, dx = px - x, dy = py - y, d = Math.hypot(dx, dy) || 1, k = Math.random();
    return { px, py, d: d + (Math.random() + Math.random() - 1) * band * 0.55, ux: dx / d, uy: dy / d, a: Math.random() * 6.283, s: 0.35 + Math.random() ** 2 * 0.95, c: k < 0.55 ? 0 : k < 0.8 ? 1 : 2 };
  });
  /** p runs from 0 to 1, in step with the wave. */
  const draw = (p: number) => {
    const front = far * p; c.clearRect(0, 0, w, h);
    if (veil && front > 0) {
      const g = c.createRadialGradient(x, y, Math.max(0, front - band), x, y, front);
      g.addColorStop(0, veil); g.addColorStop(0.5, veil + "80"); g.addColorStop(1, veil + "00");
      c.globalAlpha = 1; c.fillStyle = g; c.fillRect(0, 0, w, h);
    }
    for (const q of at) {
      const life = (front - q.d + band * 0.1) / (band * 1.25); if (life <= 0 || life >= 1) continue;
      const lift = 1 - (1 - life) ** 2, turn = q.a + life * 2.4;
      c.globalAlpha = Math.sin(life * Math.PI) ** 1.4; c.fillStyle = tone[q.c]; c.beginPath();
      c.arc(q.px + q.ux * lift * 46 + Math.cos(turn) * 12 * lift, q.py + q.uy * lift * 46 + Math.sin(turn) * 12 * lift, q.s * (1 + 0.5 * Math.sin(life * Math.PI)), 0, 6.283); c.fill();
    }
  };
  return { el, draw };
}

/** The new theme spreads out of (x, y) as a soft wave of light that carries fine dust. Every device gets it: a weak one with less dust, an old browser without View Transitions with a wave drawn on a canvas. Reduced motion gets a short fade, in which nothing moves. */
export function flip(x: number, y: number) {
  const root = document.documentElement;
  const set = () => { const t = theme() === "dark" ? "light" : "dark"; root.dataset.theme = t; try { localStorage.setItem(KEY, t); } catch {} tintBrowser(); dispatchEvent(new Event("themechange")); };
  if (root.classList.contains("diffusing")) return;
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { if (document.startViewTransition) document.startViewTransition(set); else set(); return; }
  const band = Math.max(innerWidth, innerHeight) * 0.26, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + band * 1.2;
  if (!document.startViewTransition) return veil(x, y, far, band, set);
  const vars: Record<string, string> = { "--x": `${x}px`, "--y": `${y}px`, "--band": `${band}px`, "--far": `${far}px`, "--wave": `${TIME}ms` };
  for (const k in vars) root.style.setProperty(k, vars[k]);
  root.classList.add("diffusing");
  let wave: ReturnType<typeof dust> | undefined, id = 0;
  const change = document.startViewTransition(() => { set(); wave = dust(x, y, far, band); });
  change.ready.then(() => {
    const move = document.getAnimations().find((a) => (a as CSSAnimation).animationName === "diffuse");
    const start = performance.now();
    const step = () => { const p = move ? move.effect?.getComputedTiming().progress : ease(Math.min(1, (performance.now() - start) / TIME)); if (p != null) wave?.draw(p); id = requestAnimationFrame(step); };
    step();
  }).catch(() => {});
  change.finished.finally(() => { cancelAnimationFrame(id); wave?.el.remove(); root.classList.remove("diffusing"); for (const k in vars) root.style.removeProperty(k); });
}

/** The same wave for browsers without View Transitions: the new background covers the page, the theme changes behind it, and the cover fades. */
function veil(x: number, y: number, far: number, band: number, set: () => void) {
  const root = document.documentElement, cover = TIME * 0.7, fade = 450; root.classList.add("diffusing");
  const wave = dust(x, y, far, band, paper[theme() === "dark" ? "light" : "dark"]); let start = 0, shown = 0;
  const step = (now: number) => {
    start ||= now;
    if (!shown) {
      const t = Math.min(1, (now - start) / cover); wave.draw(ease(t));
      if (t === 1) { set(); shown = -1; }
    } else {
      if (shown < 0) shown = now; // Counted from the first frame of the new theme, because redrawing the page can take a while.
      const t = (now - shown) / fade; if (t >= 1) { wave.el.remove(); root.classList.remove("diffusing"); return; }
      wave.el.style.opacity = String(1 - t);
    }
    requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
