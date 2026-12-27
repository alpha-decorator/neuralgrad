"use client";
import { useState } from "react";
import { clamp, Handle, Plot } from "../Plot";
import { Arrow, Plane, Play, useWon, type Scale } from "../math/kit";
import { Line, num, pair, px, type V } from "../algebra/kit";
import { edge, ground, old } from "./critical-points";
import { cups, DialMap, Rings, unit } from "./kit";

const meters = ([x, y]: V): V => [x * y, x + y * y], half = 0.35;
/** A small square of settings, and what the two meters make of it. */
export function Flatten() {
  const [v, setV] = useState<V>([3, 2]), [x, y] = v, d = 2 * y * y - x, [won, reset] = useWon(d === 0, true);
  const go = (a: number, b: number) => setV([clamp(Math.round(a * 2) / 2, 0.5, 4), clamp(Math.round(b * 2) / 2, 0.5, 3)]);
  const around: V[] = []; for (const [a, b, c, e] of [[-1, -1, 1, 0], [1, -1, 0, 1], [1, 1, -1, 0], [-1, 1, 0, -1]]) for (let i = 0; i < 8; i++) around.push([x + half * (a + (c * i) / 4), y + half * (b + (e * i) / 4)]);
  const shape = (s: Scale, f: (p: V) => V) => around.map((p, i) => { const [a, b] = px(s, f(p)); return `${i ? "L" : "M"}${a.toFixed(1)} ${b.toFixed(1)}`; }).join("") + "Z";
  const good = d === 0 ? " good" : "", m = meters(v);
  return (
    <Play task="Find a setting at which the shape on the meters becomes flat, almost like a line." won={won} again={() => { setV([3, 2]); reset(); }}
      tip="Drag the square. The blue arrow belongs to the spoons, and the orange one to the minutes. The meters are drawn at a smaller scale, so compare the numbers and not the sizes."
      win={<><strong>Here the determinant is 0.</strong> Both arrows on the right point the same way. A little more of the spoons and a little more of the minutes now push the meters the same way, so one dial can’t correct the other.</>}
      live={[["Spoons, minutes", pair(v)], ["Meters", pair(m)], ["Determinant", num(d)]]}>
      <div className="lab-two even">
        <Plot label="A small square of settings" height={290} left={28} x={[0, 5.2]} y={[0, 4.2]} xt={[0, 1, 2, 3, 4]} yt={[0, 1, 2, 3]} fy={String} xName="Spoons" yName="Minutes">
          {(s) => { const p = px(s, v); return <>
            <path className={`lab-sign${good}`} d={shape(s, (q) => q)} />
            <Arrow from={p} to={px(s, [x + 0.9, y])} /><Arrow from={p} to={px(s, [x, y + 0.9])} tone="orange" />
            <Handle cx={p[0]} cy={p[1]} small tone="data" label="Setting" value={x} min={0.5} max={4} text={pair(v)} onDrag={(a, b) => go(s.ix(a), s.iy(b))} onKey={(dx, dy) => go(x + dx / 2, y + dy / 2)} />
          </>; }}
        </Plot>
        <Plot label="The same square, as the two meters show it" height={290} left={28} x={[0, 17]} y={[0, 20]} xt={[0, 5, 10, 15]} yt={[0, 5, 10, 15]} fy={String} xName="Strength" yName="Bitterness">
          {(s) => { const p = px(s, m); return <>
            <path className={`lab-sign${good}`} d={shape(s, meters)} />
            <Arrow from={p} to={px(s, [m[0] + 0.9 * y, m[1] + 0.9])} /><Arrow from={p} to={px(s, [m[0] + 0.9 * x, m[1] + 1.8 * y])} tone="orange" />
            <circle className="mark-data" cx={p[0]} cy={p[1]} r={5} />
          </>; }}
        </Plot>
      </div>
    </Play>
  );
}

const at: V = [2, 2], board = ([x, y]: V) => 15 - 6 * (x - 2) - 4 * (y - 2);
/** The contour lines of the ground and of the tangent plane. They agree only close to the point. */
export function Board() {
  const [v, setV] = useState<V>([2.5, 2]), t = board(v), c = cups(v), off = c - t, [won, reset] = useWon(t < 0, true);
  const go = (x: number, y: number) => setV([clamp(Math.round(x * 4) / 4, 0, 8) + 0, clamp(Math.round(y * 4) / 4, 0, 6) + 0]);
  return (
    <Play task="The board touches the ground at (2, 2). Find a setting for which it promises fewer than 0 complaints." won={won} again={() => { setV([2.5, 2]); reset(); }}
      tip={off < 0.3 ? "Here you can trust the board. Go further away." : "The rings are the ground, and the orange lines are the board, for 8, 15 and 22 complaints."}
      win={<><strong>Fewer than 0 complaints can’t exist.</strong> The board goes down forever, because it knows nothing about the bend. Close to (2, 2), it was almost right.</>}
      live={[["Heat and time", pair(v)], ["Board", num(t)], ["Ground", num(c)], ["Difference", num(off)]]}>
      <DialMap label="Contour lines of the ground and of the tangent plane" ground={(s) => <><Rings s={s} levels={[8, 15, 22]} />{[8, 15, 22].map((l) => <Line key={l} s={s} of={[6, 4, 35 - l]} className="lab-tangent" />)}</>}>
        {(s) => { const p = px(s, v), q = px(s, at); return <>
          <line className="lab-drop" x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} /><circle className="mark-data" cx={q[0]} cy={q[1]} r={6} />
          <Handle cx={p[0]} cy={p[1]} label="Setting" value={v[0]} min={0} max={8} text={`${pair(v)}, board ${num(t)}, ground ${num(c)}`} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(v[0] + dx / 4, v[1] + dy / 4)} />
        </>; }}
      </DialMap>
    </Play>
  );
}

const kinds = ["Minimum", "Saddle", "Maximum"];
/** Newton’s method on the old machine: it ends at any flat place, also on the hill. */
export function Leap() {
  const [way, setWay] = useState<V[]>([[0.6, 1.4]]), [got, setGot] = useState<number[]>([]), v = way[way.length - 1], out = Math.max(Math.abs(v[0]), Math.abs(v[1])) > edge, there = !out && Math.abs(Math.abs(v[0]) - 1) < 0.03 && Math.abs(Math.abs(v[1]) - 1) < 0.03, kind = (v[0] < 0 ? 1 : 0) + (v[1] < 0 ? 1 : 0), [won, reset] = useWon(got.length === 3);
  const put = (x: number, y: number) => { const r = (t: number) => { const k = clamp(Math.round(t * 10) / 10, -edge, edge); return k || 0.1; }; setWay([[r(x), r(y)]]); };
  const leap = () => { const w = v.map((t) => (t * t + 1) / (2 * t)) as V; setWay([...way, w]); if (Math.abs(Math.abs(w[0]) - 1) < 0.03 && Math.abs(Math.abs(w[1]) - 1) < 0.03) { const k = (w[0] < 0 ? 1 : 0) + (w[1] < 0 ? 1 : 0); setGot((o) => (o.includes(k) ? o : [...o, k])); } };
  return (
    <Play task="Choose a start and leap, until you have ended at a minimum, at a saddle point and at a maximum." won={won} again={() => { setWay([[0.6, 1.4]]); setGot([]); reset(); }}
      tip={out ? "You left the map. The closer to 0, the weaker the bend, and the longer the step. Drag the point to a new start." : there && way.length === 1 ? "You already stand on a flat place, so there is nothing to leap. Start somewhere else." : there ? `This is a ${kinds[kind].toLowerCase()}. Drag the point to another start.` : "Drag the point to a start, then leap. Two or three steps are often enough."}
      win={<><strong>All three are flat, and the method likes them equally.</strong> It never asks whether the way leads up or down. Where you start decides where you end.</>}
      live={[["Place", out ? "off the map" : pair(v)], ["Complaints", out ? "–" : num(old(v), 1)], ["Found", got.length ? [...got].sort().map((k) => kinds[k]).join(", ") : "–"]]}>
      <Plane label="Map of the old machine, with the steps of Newton’s method" x={[-2, 2]} y={[-2, 2]} marks={1} max={440} names={["First dial", "Second dial"]}>
        {(s) => { const p = px(s, v), a = px(s, way[0]); return <>
          <rect className="lab-circle" x={s.x(-edge)} y={s.y(edge)} width={2 * edge * unit(s)} height={2 * edge * unit(s)} />
          <path className="ring-line" d={ground(s)} />
          <g clipPath={s.clip}>{way.slice(1).map((q, i) => <Arrow key={i} from={px(s, way[i])} to={px(s, q)} tone="orange" />)}</g>
          {way.length > 1 && !out && <circle className={there ? "mark-best" : "mark-line"} cx={p[0]} cy={p[1]} r={8} />}
          <Handle cx={a[0]} cy={a[1]} tone="data" label="Start" value={way[0][0]} min={-edge} max={edge} text={pair(way[0])} onDrag={(x, y) => put(s.ix(x), s.iy(y))} onKey={(dx, dy) => put(way[0][0] + (dx && way[0][0] === 0.1 && dx < 0 ? -0.2 : dx / 10), way[0][1] + (dy && way[0][1] === 0.1 && dy < 0 ? -0.2 : dy / 10))} />
        </>; }}
      </Plane>
      <div className="row mid"><button className="btn" disabled={out || there} onClick={leap}>Newton step</button></div>
    </Play>
  );
}
