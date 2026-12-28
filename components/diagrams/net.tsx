import type { ReactNode } from "react";
import { key, type Net, type Spot } from "@/lib/net";

/* A graph as a picture. The diagrams (drawn on the server) and the interactives (drawn in the browser) share it, so keep KaTeX out of this file. */
export type Look = "" | "blue" | "orange" | "green" | "faint" | "dash";
export type Style = {
  /** The color of a node: blue is visited, an orange ring is the current one, a green ring is finished. */
  node?: (n: string) => Look;
  /** A second line of text beside a node, such as a distance. */
  note?: (n: string) => ReactNode;
  edge?: (e: [string, string, number?], i: number) => Look;
  /** What stands on an edge instead of its weight. */
  mark?: (e: [string, string, number?], i: number) => ReactNode;
  /** Shows the names of the places below their letters. */
  names?: boolean;
};
export const R = 16;
/** Half the width of the box around a word. */
const half = (n: string) => Math.max(30, n.length * 4.6 + 12);
/** Where a line from a to b meets the edge of the node b. */
function meet(a: Spot, b: Spot, n: string, box?: boolean): Spot {
  const dx = b[0] - a[0], dy = b[1] - a[1], d = Math.hypot(dx, dy) || 1, away = box ? Math.min(half(n) / Math.max(1e-6, Math.abs(dx / d)), 17 / Math.max(1e-6, Math.abs(dy / d))) : R;
  return [b[0] - (dx / d) * (away + 2), b[1] - (dy / d) * (away + 2)];
}
export function NetEdge({ net, e, i, look = "", mark }: { net: Net; e: [string, string, number?]; i: number; look?: Look; mark?: ReactNode }) {
  const [a, b, w] = e, both = net.directed && net.edges.some((x) => x[0] === b && x[1] === a), A = net.at[a], B = net.at[b], d = Math.hypot(B[0] - A[0], B[1] - A[1]) || 1;
  const off: Spot = both ? [(-(B[1] - A[1]) / d) * 6, ((B[0] - A[0]) / d) * 6] : [0, 0], p = meet(B, A, a, net.box), q = meet(A, B, b, net.box);
  const [x1, y1, x2, y2] = [p[0] + off[0], p[1] + off[1], q[0] + off[0], q[1] + off[1]], u = [(x2 - x1) / (Math.hypot(x2 - x1, y2 - y1) || 1), (y2 - y1) / (Math.hypot(x2 - x1, y2 - y1) || 1)], text = mark ?? w;
  return (
    <g className={`net-edge ${look}`} data-edge={i}>
      <line x1={x1} y1={y1} x2={net.directed ? x2 - u[0] * 7 : x2} y2={net.directed ? y2 - u[1] * 7 : y2} />
      {net.directed && <path d={`M${x2} ${y2}L${x2 - u[0] * 11 - u[1] * 5.5} ${y2 - u[1] * 11 + u[0] * 5.5}L${x2 - u[0] * 11 + u[1] * 5.5} ${y2 - u[1] * 11 - u[0] * 5.5}Z`} />}
      {text !== undefined && text !== null && <text x={(x1 + x2) / 2 + off[0] * 1.4} y={(y1 + y2) / 2 + 5 + off[1] * 1.4} textAnchor="middle">{typeof text === "number" && text < 0 ? `−${-text}` : text}</text>}
    </g>
  );
}
export function NetNode({ net, n, look = "", note, name }: { net: Net; n: string; look?: Look; note?: ReactNode; name?: string }) {
  const [x, y] = net.at[n];
  // The note stands above its node, or below it if an edge or the border is in the way.
  const near = (s: number) => Math.max(0, ...net.edges.filter((e) => e[0] === n || e[1] === n).map((e) => { const m = net.at[e[0] === n ? e[1] : e[0]]; return (s * (m[1] - y)) / (Math.hypot(m[0] - x, m[1] - y) || 1); }));
  const below = !net.box && (y < 28 || (near(-1) > 0.75 && near(1) < near(-1) && y + R + 20 < net.h));
  return (
    <g className={`net-node ${look}`}>
      {net.box ? <rect x={x - half(n)} y={y - 17} width={half(n) * 2} height={34} rx={11} /> : <circle cx={x} cy={y} r={R} />}
      <text x={x} y={y + 5} textAnchor="middle">{n}</text>
      {name && <text className="net-name" x={Math.max(26, Math.min(314, x))} y={y + R + 15} textAnchor="middle">{name}</text>}
      {note !== undefined && note !== null && note !== "" && <text className="net-note" x={Math.max(14, Math.min(326, x))} y={below ? y + R + 16 : y - (net.box ? 23 : R + 6)} textAnchor="middle">{note}</text>}
    </g>
  );
}
/** All edges, then all nodes. */
export const NetMarks = ({ net, style = {} }: { net: Net; style?: Style }) => <>
  {net.edges.map((e, i) => <NetEdge key={`${e[0]}${e[1]}`} net={net} e={e} i={i} look={style.edge?.(e, i)} mark={style.mark?.(e, i)} />)}
  {Object.keys(net.at).map((n) => <NetNode key={n} net={net} n={n} look={style.node?.(n)} note={style.note?.(n)} name={style.names ? net.names?.[n] : undefined} />)}
</>;
/** The graph in words, for people who can’t see it. */
export const told = (net: Net) => `${Object.keys(net.at).length} nodes: ${Object.keys(net.at).join(", ")}. ${net.edges.length} ${net.directed ? "arrows" : "edges"}: ${net.edges.map(([a, b, w]) => `${net.directed ? `from ${a} to ${b}` : key(a, b)}${w === undefined ? "" : ` with ${w < 0 ? `−${-w}` : w}`}`).join(", ")}.`;
