"use client";
import { useEffect, useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Arrow, Play, useWon } from "../math/kit";
import { dot, num, pair, px, type V } from "../algebra/kit";
import { cups, DialMap, Rings, slopes, unit } from "./kit";

const here: V = [3, 2], turn = (d: number): V => [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)];
/** One slope for every direction. The visited ones are written down. */
export function LookAround() {
  const [d, setD] = useState(200), [far, setFar] = useState([200]), u = turn(d), at = (k: number) => dot(slopes(here), turn(k)), m = at(d), [won, reset] = useWon(d === 45, true);
  const go = (v: number) => { const to = ((Math.round(v / 5) * 5) % 360 + 360) % 360; if (to === d) return; setD(to); setFar((o) => (o.includes(to) ? o : [...o, to])); };
  const level = Math.abs(m) < 1e-9;
  return (
    <Play task="Turn the arrow until the ground falls as fast as possible." won={won} again={() => { setD(200); setFar([200]); reset(); }}
      tip={level ? "The slope is 0. You are looking along the contour line." : m > 0 ? "This way leads up. The complaints grow." : "This way leads down. Is there a steeper one?"}
      win={<><strong>In the direction (0.71, 0.71), the slope is −5.66.</strong> No other direction is steeper. The arrow stands at a right angle to the contour line, and along that line the slope is 0.</>}
      live={[["Direction u", pair(u)], ["Slope in this direction", num(m)]]}>
      <div className="lab-two">
        <DialMap label="Map of the two dials, with a direction to look in" ground={(s) => <Rings s={s} levels={[5, 7, 10, 15, 22, 32]} marked={10} />}>
          {(s) => { const p = px(s, here), r = unit(s) * 1.35, tip: V = [p[0] + r * u[0], p[1] - r * u[1]]; return <>
            <circle className="lab-circle strong" cx={p[0]} cy={p[1]} r={r} />
            <Arrow from={p} to={tip} tone={d === 45 ? "green" : m > 1e-9 ? "orange" : "blue"} /><circle className="mark-data" cx={p[0]} cy={p[1]} r={7} />
            <Handle cx={tip[0]} cy={tip[1]} small label="Direction" value={d} min={0} max={355} text={`${d} degrees, slope ${num(m)}`} onDrag={(x, y) => go((Math.atan2(p[1] - y, x - p[0]) * 180) / Math.PI)} onKey={(dx, dy) => go(d + (dx + dy) * 5)} />
          </>; }}
        </DialMap>
        <Plot label="Slope for each direction that you looked in" height={260} left={34} x={[-5, 365]} y={[-7, 7]} xt={[0, 90, 180, 270, 360]} yt={[-5, 0, 5]} fx={(v) => `${v}°`} fy={(v) => num(v)} xName="Direction" yName="Slope">
          {(s) => <><line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} />{won && <path className="lab-other" d={curve(s, at, [0, 360], 72)} />}{far.map((k) => <circle key={k} className={at(k) > 1e-9 ? "lab-dot orange" : "lab-dot"} cx={s.x(k)} cy={s.y(at(k))} r={3.4} />)}<circle className={d === 45 ? "mark-best" : m > 1e-9 ? "mark-error" : "mark-line"} cx={s.x(d)} cy={s.y(m)} r={7} /></>}
        </Plot>
      </div>
    </Play>
  );
}

/** The steepest way down points to the lowest place only along the two middle lines of the rings. */
export function ArrowAim() {
  const [v, setV] = useState<V>([2, 1]), [got, setGot] = useState<string[]>([]), g = slopes(v), n = Math.hypot(...g), to: V = [5 - v[0], 3 - v[1]], far = Math.hypot(...to), [won, reset] = useWon(got.length === 2);
  const off = far < 0.01 ? 0 : (Math.acos(clamp(dot([-g[0], -g[1]], to) / n / far, -1, 1)) * 180) / Math.PI, hit = off < 0.5 && far >= 1;
  // Passing over a line isn’t a find. The point has to rest on it for a moment.
  const k = far < 1 ? "" : v[0] === 5 ? "up" : v[1] === 3 ? "side" : "";
  useEffect(() => { if (!k) return; const id = setTimeout(() => setGot((o) => (o.includes(k) ? o : [...o, k])), 500); return () => clearTimeout(id); }, [k, v]);
  const go = (x: number, y: number) => {
    const w: V = [clamp(Math.round(x * 4) / 4, 0, 8) + 0, clamp(Math.round(y * 4) / 4, 0, 6) + 0];
    if (w[0] !== v[0] || w[1] !== v[1]) setV(w);
  };
  return (
    <Play task="The arrow shows the steepest way down. Find a place from which it aims exactly at the bottom. Then find a second place that isn’t on the same line." won={won} again={() => { setV([2, 1]); setGot([]); reset(); }}
      tip={far < 1 ? "This is too close to the bottom. Go at least one step away." : got.length ? "One line is found. Look for a place that isn’t on it." : "Drag the point. The thin line shows where the arrow would lead you."}
      win={<><strong>It works only on the two middle lines of the rings.</strong> From every other place, the steepest way misses the bottom. So don’t follow one arrow for long: take a small step, and look again.</>}
      live={[["Heat and time", pair(v)], ["−∇C", pair([-g[0] + 0, -g[1] + 0])], ["Misses the bottom by", `${num(off, 0)}°`]]}>
      <DialMap label="Map of the two dials, with the steepest way down" ground={(s) => <>
        <Rings s={s} levels={[5, 8, 13, 22, 36]} />
        {got.includes("up") && <line className="line-best" x1={s.x(5)} x2={s.x(5)} y1={s.t} y2={s.b} />}{got.includes("side") && <line className="line-best" x1={s.l} x2={s.r} y1={s.y(3)} y2={s.y(3)} />}
        {n > 0 && <line className="lab-drop" x1={s.x(v[0])} y1={s.y(v[1])} x2={s.x(v[0] - (g[0] / n) * 12)} y2={s.y(v[1] - (g[1] / n) * 12)} />}
      </>}>
        {(s) => { const p = px(s, v), l = unit(s) * 1.4; return <>
          <circle className="mark-best" cx={s.x(5)} cy={s.y(3)} r={6} />
          {n > 0 && <Arrow from={p} to={[p[0] - (g[0] / n) * l, p[1] + (g[1] / n) * l]} tone={hit ? "green" : "blue"} />}
          <Handle cx={p[0]} cy={p[1]} tone="data" label="Setting" value={v[0]} min={0} max={8} text={`Heat and time ${pair(v)}, ${num(cups(v))} complaints`} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(v[0] + dx / 4, v[1] + dy / 4)} />
        </>; }}
      </DialMap>
    </Play>
  );
}
