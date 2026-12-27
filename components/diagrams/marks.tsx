/* Marks that the diagrams (drawn on the server) and the interactives (drawn in the browser) share. Keep KaTeX out of this file. */

/** An arrow from one point to another, in pixels. */
export function Arrow({ from, to, tone = "blue", faint }: { from: [number, number]; to: [number, number]; tone?: "blue" | "ink" | "orange" | "green"; faint?: boolean }) {
  const dx = to[0] - from[0], dy = to[1] - from[1], n = Math.hypot(dx, dy);
  if (n < 2) return <circle className={`vec ${tone}`} cx={from[0]} cy={from[1]} r={3} />;
  const u = dx / n, v = dy / n, k = Math.min(12, n * 0.6), bx = to[0] - u * k, by = to[1] - v * k;
  return <g className={`vec ${tone}${faint ? " faint" : ""}`}><line x1={from[0]} y1={from[1]} x2={bx} y2={by} /><path d={`M${to[0]} ${to[1]}L${bx - v * k * 0.45} ${by + u * k * 0.45}L${bx + v * k * 0.45} ${by - u * k * 0.45}Z`} /></g>;
}

/** The corners of the letter F of the shop sign. */
export const F: [number, number][] = [[0, 0], [0.3, 0], [0.3, 0.6], [0.75, 0.6], [0.75, 0.9], [0.3, 0.9], [0.3, 1.2], [1, 1.2], [1, 1.5], [0, 1.5]];
