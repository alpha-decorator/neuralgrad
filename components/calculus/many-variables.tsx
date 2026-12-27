"use client";
import { useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Play, useWon } from "../math/kit";
import { num, pair, px, type V } from "../algebra/kit";
import { cups, DialMap, Rings, slopes, unit } from "./kit";

const parts = 12;
/** The learner draws a contour line by hand, by looking for places with the same height. */
export function SameHeights() {
  const [v, setV] = useState<V>([8, 3]), [got, setGot] = useState<number[]>([0]), c = cups(v), on = Math.abs(c - 13) <= 1, [won, reset] = useWon(got.length >= 8);
  const go = (x: number, y: number) => {
    const w: V = [clamp(Math.round(x * 10) / 10, 0, 8) + 0, clamp(Math.round(y * 10) / 10, 0, 6) + 0];
    setV(w);
    if (Math.abs(cups(w) - 13) <= 1) { const k = (Math.round((Math.atan2((w[1] - 3) * Math.SQRT2, w[0] - 5) / (2 * Math.PI)) * parts) + parts) % parts; setGot((o) => (o.includes(k) ? o : [...o, k])); }
  };
  return (
    <Play task="This setting brings 13 complaints. Find more settings with about 13, on all sides. Each one leaves a mark." won={won} again={() => { setV([8, 3]); setGot([0]); reset(); }}
      tip="Drag the point. If it turns green, you are at the right height."
      win={<><strong>You have drawn a contour line.</strong> All around this ring, about 13 people complain. The other rings belong to 5, 8 and 22 complaints. In the middle lies the best cup.</>}
      live={[["Heat and time", pair(v)], ["Complaints", num(c, 1)], ["Marks, at least 8", got.length]]}>
      <DialMap label="Map of the two dials, with the places that bring 13 complaints" ground={(s) => won && <Rings s={s} levels={[5, 8, 13, 22]} marked={13} names />}>
        {(s) => { const u = unit(s); return <>
          {got.map((k) => { const a = (k / parts) * 2 * Math.PI; return <circle key={k} className="mark-best" cx={s.x(5) + 3 * u * Math.cos(a)} cy={s.y(3) - (3 / Math.SQRT2) * u * Math.sin(a)} r={5} />; })}
          {on && <circle className="lab-ring" style={{ stroke: "var(--green)" }} cx={s.x(v[0])} cy={s.y(v[1])} r={17} />}
          <Handle cx={s.x(v[0])} cy={s.y(v[1])} label="Setting" value={v[0]} min={0} max={8} text={`Heat and time ${pair(v)}, ${num(c, 1)} complaints`} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(v[0] + dx / 5, v[1] + dy / 5)} />
        </>; }}
      </DialMap>
    </Play>
  );
}

/** Each dial has a slice of its own through the place where you stand. */
export function TwoSlices() {
  const [v, setV] = useState<V>([2, 1]), [a, b] = slopes(v), [won, reset] = useWon(a === 0 && b === 0, true);
  const go = (x: number, y: number) => setV([clamp(Math.round(x * 2) / 2, 0, 8) + 0, clamp(Math.round(y * 2) / 2, 0, 6) + 0]);
  const slice = (i: 0 | 1, name: string, end: number, m: number) => {
    const f = (t: number) => cups(i ? [v[0], t] : [t, v[1]]), t = v[i], k = 0.9;
    return (
      <Plot label={`Slice along the ${name.toLowerCase()}`} height={210} left={34} x={[-0.2, end + 0.2]} y={[0, 50]} xt={end === 8 ? [0, 2, 4, 6, 8] : [0, 2, 4, 6]} yt={[0, 20, 40]} fy={String} xName={name} yName="Complaints">
        {(s) => <><path className="line" d={curve(s, f, [0, end])} /><path className={m === 0 ? "lab-tangent good" : "lab-tangent"} clipPath={s.clip} d={`M${s.x(t - k)} ${s.y(f(t) - k * m)}L${s.x(t + k)} ${s.y(f(t) + k * m)}`} /><circle className="mark-data" cx={s.x(t)} cy={s.y(f(t))} r={7} /></>}
      </Plot>
    );
  };
  return (
    <Play task="First find a place where only the slope of the heat is 0. Then go on until both slopes are 0." won={won} again={() => { setV([2, 1]); reset(); }}
      tip={a === 0 ? "The slope of the heat is 0. Which dial can you turn now without losing it?" : b === 0 ? "The slope of the time is 0. Now the heat." : "Drag the point on the map. The two curves show the ground along the two lines."}
      win={<><strong>At (5, 3), both slopes are 0.</strong> If you turn only the time, the slope of the heat stays 0. Here, each slope depends on its own dial alone.</>}
      live={[["Heat and time", pair(v)], ["Complaints", num(cups(v))], ["Slope of the heat", num(a)], ["Slope of the time", num(b)]]}>
      <div className="lab-two">
        <DialMap label="Map of the two dials, with a line along each dial" ground={(s) => <><Rings s={s} levels={[5, 8, 13, 22, 36]} /><line className="guide" x1={s.l} x2={s.r} y1={s.y(v[1])} y2={s.y(v[1])} /><line className="guide" x1={s.x(v[0])} x2={s.x(v[0])} y1={s.t} y2={s.b} /></>}>
          {(s) => { const [x, y] = px(s, v); return <Handle cx={x} cy={y} label="Setting" value={v[0]} min={0} max={8} text={`Heat and time ${pair(v)}`} onDrag={(p, q) => go(s.ix(p), s.iy(q))} onKey={(dx, dy) => go(v[0] + dx / 2, v[1] + dy / 2)} />; }}
        </DialMap>
        <div>{slice(0, "Heat", 8, a)}{slice(1, "Time", 6, b)}</div>
      </div>
    </Play>
  );
}
