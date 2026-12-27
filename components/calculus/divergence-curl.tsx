"use client";
import { useEffect, useState } from "react";
import { clamp, Handle } from "../Plot";
import { Arrow, Plane, Play, useWon, type Scale } from "../math/kit";
import { num, pair, px, type V } from "../algebra/kit";
import { unit } from "./kit";

/** Faint arrows of a field, drawn at a scale of k so that they don’t cover each other. */
function Field({ s, at, of, k }: { s: Scale; at: V[]; of: (v: V) => V; k: number }) {
  return <>{at.map((p) => { const f = of(p); return Math.hypot(...f) * k * unit(s) > 3 && <Arrow key={p.join()} from={px(s, p)} to={px(s, [p[0] + k * f[0], p[1] + k * f[1]])} tone="ink" faint />; })}</>;
}
const grid = (w: number, h: number, by = 1) => { const out: V[] = []; for (let x = -w; x <= w; x += by) for (let y = -h; y <= h; y += by) out.push([x, y]); return out; };

const spots: V[] = [[2, 1], [-1, 2], [0, -2]], stir = ([x, y]: V): V => [-y, x];
/** The learner draws three arrows of the stirred pot. Then all the others appear. */
export function DrawField() {
  const start: V[] = [[1, 1], [1, 1], [1, 1]], [tips, setTips] = useState(start), right = tips.map((t, i) => { const f = stir(spots[i]); return t[0] === f[0] && t[1] === f[1]; }), [won, reset] = useWon(right.every(Boolean), true);
  const go = (i: number, x: number, y: number) => setTips(tips.map((t, k) => (k === i ? [clamp(Math.round(x), -4 - spots[i][0], 4 - spots[i][0]) + 0, clamp(Math.round(y), -4 - spots[i][1], 4 - spots[i][1]) + 0] : t)));
  return (
    <Play task="Draw the arrow of F(x, y) = (−y, x) at each of the three points." won={won} again={() => { setTips(start); reset(); }}
      tip="Drag the tips. Put the numbers of the point into (−y, x), and count from the point. A right arrow turns green."
      win={<><strong>The water goes around in a circle, against the clock.</strong> The arrows are longer further out, so the leaves there are faster. In the middle, nothing moves.</>}
      live={spots.map((p, i) => [`Arrow at ${pair(p)}`, pair(tips[i])])}>
      <Plane label="Three points in the pot, each with an arrow" x={[-4.3, 4.3]} y={[-4.3, 4.3]} marks={2} max={440}>
        {(s) => <>
          {won && <Field s={s} at={grid(3, 3).filter(([x, y]) => x || y)} of={stir} k={0.25} />}
          {spots.map((p, i) => { const a = px(s, p), b = px(s, [p[0] + tips[i][0], p[1] + tips[i][1]]); return <g key={i}>
            <Arrow from={a} to={b} tone={right[i] ? "green" : "blue"} /><circle className="mark-data" cx={a[0]} cy={a[1]} r={6} />
            <Handle cx={b[0]} cy={b[1]} small label={`Arrow at ${pair(p)}`} value={tips[i][0]} min={-8} max={8} text={pair(tips[i])} onDrag={(x, y) => go(i, s.ix(x) - p[0], s.iy(y) - p[1])} onKey={(dx, dy) => go(i, tips[i][0] + dx, tips[i][1] + dy)} />
          </g>; })}
        </>}
      </Plane>
    </Play>
  );
}

const spring = ([x, y]: V): V => [(x * x) / 4, y / 2];
/** What flows through the four sides of a box. */
export function FlowBox() {
  const [v, setV] = useState<V>([1, 1]), [x, y] = v, h = 0.5;
  // The flow out through the right, left, top and bottom side. Each side is 1 long, and on each one the flow across it is the same everywhere.
  const sides = [spring([x + h, y])[0], -spring([x - h, y])[0], spring([x, y + h])[1], -spring([x, y - h])[1]], sum = (f: (t: number) => number) => sides.reduce((a, t) => a + f(t), 0), out = sum((t) => Math.max(t, 0)), into = sum((t) => Math.max(-t, 0)), net = out - into, [won, reset] = useWon(Math.abs(net) < 1e-9, true);
  const go = (a: number, b: number) => setV([clamp(Math.round(a * 2) / 2, -3, 3) + 0, clamp(Math.round(b * 2) / 2, -2, 2) + 0]);
  const ends: [V, V][] = [[[x + h, y], [1, 0]], [[x - h, y], [-1, 0]], [[x, y + h], [0, 1]], [[x, y - h], [0, -1]]];
  return (
    <Play task="Find a place at which exactly as much flows into the box as out of it." won={won} again={() => { setV([1, 1]); reset(); }}
      tip={net > 0 ? "More flows out than in. The tea comes up here." : net < 0 ? "More flows in than out. The tea sinks here." : "In and out are equal here."}
      win={<><strong>It works everywhere at x = −1.</strong> To the right of this line, tea comes up, and to the left, it sinks. The height of the box makes no difference in this pot.</>}
      live={[["Middle of the box", pair(v)], ["Flows out", num(out, 3)], ["Flows in", num(into, 3)], ["Out minus in", num(net, 3)]]}>
      <Plane label="A small box in the current, with the flow through its sides" x={[-4.4, 4.4]} y={[-3, 3]} marks={2} max={560}>
        {(s) => { const u = unit(s), p = px(s, v); return <>
          <Field s={s} at={grid(4, 2).filter((q) => q[0] || q[1])} of={spring} k={0.2} />
          <rect className="lab-sign" x={p[0] - u / 2} y={p[1] - u / 2} width={u} height={u} />
          {ends.map(([q, n], i) => { const a = px(s, q), l = Math.min(46, Math.abs(sides[i]) * 26), b: V = [a[0] + n[0] * l, a[1] - n[1] * l]; return Math.abs(sides[i]) > 0.02 && <Arrow key={i} from={sides[i] > 0 ? a : b} to={sides[i] > 0 ? b : a} tone={sides[i] > 0 ? "blue" : "orange"} />; })}
          <Handle cx={p[0]} cy={p[1]} small tone="data" label="Box" value={x} min={-3} max={3} text={`${pair(v)}, out minus in ${num(net)}`} onDrag={(a, b) => go(s.ix(a), s.iy(b))} onKey={(dx, dy) => go(x + dx / 2, y + dy / 2)} />
        </>; }}
      </Plane>
    </Play>
  );
}

const river = ([, y]: V): V => [1 - (y * y) / 4, 0], turns = ["with the clock", "not at all", "against the clock"];
/** Straight arrows turn a wheel, because they aren’t equally long. */
export function Wheel() {
  const [v, setV] = useState<V>([0, -1]), curl = v[1] / 2, now = Math.sign(curl) + 1, [got, setGot] = useState<number[]>([]), [moved, setMoved] = useState(false), [won, reset] = useWon(got.length === 3);
  // The wheel has to stay for a moment, so that passing by doesn’t count.
  useEffect(() => { if (!moved) return; const id = setTimeout(() => setGot((o) => (o.includes(now) ? o : [...o, now])), 500); return () => clearTimeout(id); }, [now, moved]);
  const go = (x: number, y: number) => { setMoved(true); setV([clamp(Math.round(x * 2) / 2, -3, 3) + 0, clamp(Math.round(y * 4) / 4, -1.5, 1.5) + 0]); };
  return (
    <Play task="Find a place where the wheel turns against the clock, one where it turns with the clock, and one where it doesn’t turn." won={won} again={() => { setV([0, -1]); setGot([]); setMoved(false); reset(); }}
      tip="Drag the wheel. Compare the arrows above it with those below it."
      win={<><strong>All the arrows are straight, and the wheel still turns.</strong> It feels the difference between its two sides. Only in the middle of the channel, both sides push equally.</>}
      live={[["Place", pair(v)], ["The wheel turns", turns[now]], ["Curl", num(curl, 3)], ["Found", `${got.length} of 3`]]}>
      <Plane label="A wheel in a straight channel" x={[-4.2, 4.2]} y={[-2.5, 2.5]} marks={3} max={560}>
        {(s) => { const p = px(s, v), r = unit(s) * 0.42; return <>
          {[2, -2].map((y) => <line key={y} className="lab-ink" x1={s.l} x2={s.r} y1={s.y(y)} y2={s.y(y)} />)}
          <Field s={s} at={grid(3.6, 1.5, 0.5).filter(([x]) => Math.abs((x + 3.6) % 1.5) < 0.01)} of={river} k={1.1} />
          <circle className="wheel-rim" cx={p[0]} cy={p[1]} r={r} />
          <g transform={`translate(${p[0]} ${p[1]})`}><g className="wheel-arms" style={curl ? { animationDuration: `${(2.2 / Math.abs(curl)).toFixed(2)}s`, animationDirection: curl > 0 ? "reverse" : "normal" } : { animationName: "none" }}>{[0, 45, 90, 135].map((d) => <line key={d} x1={-r} x2={r} y1={0} y2={0} transform={`rotate(${d})`} />)}</g></g>
          <Handle cx={p[0]} cy={p[1]} small label="Wheel" value={v[1]} min={-1.5} max={1.5} text={`${pair(v)}, turns ${turns[now]}`} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(v[0] + dx / 2, v[1] + dy / 4)} />
        </>; }}
      </Plane>
    </Play>
  );
}
