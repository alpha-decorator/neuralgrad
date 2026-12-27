"use client";
import { useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Pick } from "../Pick";
import { Arrow, Plane, Play, useWon, type Scale } from "../math/kit";
import { num, pair, px, type V } from "../algebra/kit";
import { unit } from "./kit";

export const edge = 1.7;
const side = (t: number) => t ** 3 - 3 * t;
export const old = ([x, y]: V) => side(x) + side(y) + 10;
/** Contour lines by marching squares: for each small square, the pieces where the height passes a level. */
const pieces = [6.5, 7.5, 9, 10, 11, 12.5, 13.5].flatMap((c) => {
  // An odd number of squares and a tiny shift keep the grid off the crossing at a saddle point.
  const n = 63, out: [V, V][] = [], at = (i: number) => -edge + (2 * edge * i) / n, c1 = c + 1e-6;
  for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) {
    const p: V[] = [[at(i), at(j)], [at(i + 1), at(j)], [at(i + 1), at(j + 1)], [at(i), at(j + 1)]], h = p.map((v) => old(v) - c1), cut: V[] = [];
    for (let k = 0; k < 4; k++) { const m = (k + 1) % 4; if (h[k] < 0 !== h[m] < 0) { const t = h[k] / (h[k] - h[m]); cut.push([p[k][0] + t * (p[m][0] - p[k][0]), p[k][1] + t * (p[m][1] - p[k][1])]); } }
    for (let k = 0; k + 1 < cut.length; k += 2) out.push([cut[k], cut[k + 1]]);
  }
  return out;
});
export const ground = (s: Scale) => pieces.map(([a, b]) => `M${s.x(a[0]).toFixed(1)} ${s.y(a[1]).toFixed(1)}L${s.x(b[0]).toFixed(1)} ${s.y(b[1]).toFixed(1)}`).join("");

/** Four places without any slope. The arrow can’t tell them apart. */
export function FlatPlaces() {
  const [v, setV] = useState<V>([0, 0]), [got, setGot] = useState<V[]>([]), g: V = [3 * v[0] ** 2 - 3, 3 * v[1] ** 2 - 3], n = Math.hypot(...g), [won, reset] = useWon(got.length === 4);
  const go = (x: number, y: number) => {
    const r = (t: number) => clamp(Math.round(t * 10) / 10, -edge, edge) + 0, w: V = [r(x), r(y)];
    setV(w);
    if (Math.abs(w[0]) === 1 && Math.abs(w[1]) === 1) setGot((o) => (o.some((p) => p[0] === w[0] && p[1] === w[1]) ? o : [...o, w]));
  };
  return (
    <Play task="Find all four places at which both slopes are 0." won={won} again={() => { setV([0, 0]); setGot([]); reset(); }}
      tip={n < 0.01 ? "Flat. Remember how many people complain here, and look for the next place." : "Drag the point. The arrow shows the way down, and it becomes shorter where the ground gets flat."}
      win={<><strong>Four flat places, with 6, 10, 10 and 14 complaints.</strong> At each of them, the arrow disappears. So the gradient alone can’t tell you which one is good.</>}
      live={[["Dials", pair(v)], ["Gradient", pair(g)], ["Complaints", num(old(v), 1)], ["Found", `${got.length} of 4`]]}>
      <Plane label="Map of the old machine, with its contour lines" x={[-2, 2]} y={[-2, 2]} marks={1} max={440} names={["First dial", "Second dial"]}>
        {(s) => { const p = px(s, v), l = unit(s) * 0.15; return <>
          <rect className="lab-circle" x={s.x(-edge)} y={s.y(edge)} width={2 * edge * unit(s)} height={2 * edge * unit(s)} />
          <path className="ring-line" d={ground(s)} />
          {got.map((q) => <g key={q.join()}><circle className="mark-best" cx={s.x(q[0])} cy={s.y(q[1])} r={7} /><text className="lab-label" x={s.x(q[0])} y={s.y(q[1]) - 22} textAnchor="middle">{num(old(q))}</text></g>)}
          {n > 0.01 && <Arrow from={p} to={[p[0] - g[0] * l, p[1] + g[1] * l]} />}
          <Handle cx={p[0]} cy={p[1]} tone="data" label="Dials" value={v[0]} min={-edge} max={edge} text={`${pair(v)}, ${num(old(v), 1)} complaints`} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(v[0] + dx / 10, v[1] + dy / 10)} />
        </>; }}
      </Plane>
    </Play>
  );
}

const shapes = [(x: number) => (x - 4) ** 2 + 3, (x: number) => ((x - 2) ** 2 * (x - 6.5) ** 2) / 8 + 0.4 * x + 2];
/** A rope between two points of a curve. On the wavy one, a part of the curve can rise above it. */
export function Rope() {
  const [which, setWhich] = useState(0), [a, setA] = useState(0.5), [b, setB] = useState(2), f = shapes[which], m = (f(b) - f(a)) / (b - a), rope = (x: number) => f(a) + m * (x - a);
  let top = 0; const over: [number, number][] = [];
  for (let i = 0; i < 80; i++) { const x = a + ((b - a) * i) / 80, z = a + ((b - a) * (i + 1)) / 80, h = f((x + z) / 2) - rope((x + z) / 2); if (h > 1e-6) { top = Math.max(top, h); over.push([x, z]); } }
  const [won, reset] = useWon(which === 1 && top > 0.5, true), snap = (v: number) => Math.round(v * 10) / 10, left = (v: number) => setA(clamp(snap(v), 0, b - 0.5)), right = (v: number) => setB(clamp(snap(v), a + 0.5, 8));
  return (
    <Play task="Try to stretch the rope so that a part of it lies below the curve. Test both curves." won={won} again={() => { setWhich(0); setA(0.5); setB(2); reset(); }}
      tip={top > 0 ? "A small part of the curve is above the rope. Can you make it larger?" : which ? "Drag the two ends. What happens above the hill in the middle?" : "Drag the two ends. If you find nothing here, try the second curve."}
      win={<><strong>Here the curve rises above the rope, so it isn’t convex.</strong> It has two valleys with a hill between them. On the first curve, you can try as long as you like: the rope always stays on top.</>}
      live={[["Ends of the rope", `${num(a)} and ${num(b)}`], ["Curve above the rope by", num(top, 1)]]}>
      <div className="row mid"><Pick label="Curve" items={["First curve", "Second curve"]} at={which} onPick={setWhich} /></div>
      <Plot label="A curve and a straight rope between two of its points" height={320} left={34} x={[-0.2, 8.2]} y={[0, 25]} xt={[0, 2, 4, 6, 8]} yt={[0, 10, 20]} fy={String} xName="Dial" yName="Height">
        {(s) => <>
          <path className="line" d={curve(s, f, [0, 8], 90)} />
          {over.map(([x, z]) => <path key={x} className="lab-tangent" d={`M${s.x(x)} ${s.y(f(x))}L${s.x(z)} ${s.y(f(z))}`} />)}
          <line className="lab-ink" x1={s.x(a)} y1={s.y(f(a))} x2={s.x(b)} y2={s.y(f(b))} />
          <Handle cx={s.x(a)} cy={s.y(f(a))} tone="data" label="Left end" value={a} min={0} max={b - 0.5} text={num(a)} onDrag={(x) => left(s.ix(x))} onKey={(dx, dy) => left(a + (dx + dy) / 10)} />
          <Handle cx={s.x(b)} cy={s.y(f(b))} tone="data" label="Right end" value={b} min={a + 0.5} max={8} text={num(b)} onDrag={(x) => right(s.ix(x))} onKey={(dx, dy) => right(b + (dx + dy) / 10)} />
        </>}
      </Plot>
    </Play>
  );
}
