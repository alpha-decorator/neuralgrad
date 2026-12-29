/** Light and dark. The page starts dark, like the home page, and remembers what the visitor picks. */
export type Theme = "light" | "dark";
const KEY = "theme", paper = { light: "#f4f7fb", dark: "#0a0b0e" };

/** Runs in the page before the first paint, so the wrong theme never flashes. On the live site it also marks the page, which hides the tutor (globals.css) until its model is hosted. */
export const early = `if(/(^|\\.)neuralgrad\\.com$/.test(location.hostname))document.documentElement.dataset.live="";try{if(localStorage.getItem("${KEY}")==="light")document.documentElement.dataset.theme="light"}catch{}`;
export const theme = () => (document.documentElement.dataset.theme === "light" ? "light" : "dark") as Theme;
/** Canvases can't use CSS colors directly, so they read them from here and listen for "themechange". */
export const colors = (el: Element, ...names: string[]) => { const s = getComputedStyle(el); return names.map((n) => s.getPropertyValue(n).trim()); };
export const tintBrowser = () => document.querySelector('meta[name="theme-color"]')?.setAttribute("content", paper[theme()]);

const TIME = 1500;

/** Dust that lies still until the wave of the new theme passes, lifts, glows and settles. */
function dust(x: number, y: number, far: number, band: number) {
  const el = document.createElement("canvas"), w = innerWidth, h = innerHeight, r = Math.min(2, devicePixelRatio), c = el.getContext("2d")!;
  el.className = "wave"; el.width = w * r; el.height = h * r; c.scale(r, r); document.body.append(el);
  const tone = colors(document.documentElement, "--p1", "--p2", "--p0"), n = Math.min(9000, (w * h) / 130);
  const at = Array.from({ length: n }, () => {
    const px = Math.random() * w, py = Math.random() * h, dx = px - x, dy = py - y, d = Math.hypot(dx, dy) || 1, k = Math.random();
    return { px, py, d: d + (Math.random() + Math.random() - 1) * band * 0.55, ux: dx / d, uy: dy / d, a: Math.random() * 6.283, s: 0.35 + Math.random() ** 2 * 0.95, c: k < 0.55 ? 0 : k < 0.8 ? 1 : 2 };
  });
  /** p runs from 0 to 1, in step with the wave. */
  const draw = (p: number) => {
    const front = far * p; c.clearRect(0, 0, w, h);
    for (const q of at) {
      const life = (front - q.d + band * 0.1) / (band * 1.25); if (life <= 0 || life >= 1) continue;
      const lift = 1 - (1 - life) ** 2, turn = q.a + life * 2.4;
      c.globalAlpha = Math.sin(life * Math.PI) ** 1.4; c.fillStyle = tone[q.c]; c.beginPath();
      c.arc(q.px + q.ux * lift * 46 + Math.cos(turn) * 12 * lift, q.py + q.uy * lift * 46 + Math.sin(turn) * 12 * lift, q.s * (1 + 0.5 * Math.sin(life * Math.PI)), 0, 6.283); c.fill();
    }
  };
  return { el, draw };
}

/** The new theme spreads out of (x, y) as a soft wave of light that carries fine dust. */
export function flip(x: number, y: number) {
  const root = document.documentElement;
  const set = () => { const t = theme() === "dark" ? "light" : "dark"; root.dataset.theme = t; try { localStorage.setItem(KEY, t); } catch {} tintBrowser(); dispatchEvent(new Event("themechange")); };
  if (!document.startViewTransition || matchMedia("(prefers-reduced-motion: reduce)").matches) return set();
  if (root.classList.contains("diffusing")) return;
  const band = Math.max(innerWidth, innerHeight) * 0.26, far = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y)) + band * 1.2;
  const vars: Record<string, string> = { "--x": `${x}px`, "--y": `${y}px`, "--band": `${band}px`, "--far": `${far}px`, "--wave": `${TIME}ms` };
  for (const k in vars) root.style.setProperty(k, vars[k]);
  root.classList.add("diffusing");
  let wave: ReturnType<typeof dust> | undefined, id = 0;
  const change = document.startViewTransition(() => { set(); wave = dust(x, y, far, band); });
  change.ready.then(() => {
    const move = document.getAnimations().find((a) => (a as CSSAnimation).animationName === "diffuse");
    const step = () => { const p = move?.effect?.getComputedTiming().progress; if (p != null) wave?.draw(p); id = requestAnimationFrame(step); };
    step();
  }).catch(() => {});
  change.finished.finally(() => { cancelAnimationFrame(id); wave?.el.remove(); root.classList.remove("diffusing"); for (const k in vars) root.style.removeProperty(k); });
}
