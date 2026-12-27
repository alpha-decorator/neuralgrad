"use client";
import { useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { Plane, Play, Range, signed, useWon } from "./kit";

const stands = [{ name: "Station", x: 0, y: 0 }, { name: "Market", x: 8, y: 4 }, { name: "Park", x: -2, y: 4 }];
/** Find the point that is equally far from three others. */
export function MapSpot() {
  const [p, setP] = useState({ x: 3, y: 2 }), [on, setOn] = useState(0), q = stands[on];
  const far = stands.map((a) => Math.hypot(p.x - a.x, p.y - a.y)), there = p.x === 3 && p.y === 4, [won, reset] = useWon(there);
  const move = (x: number, y: number) => setP({ x: clamp(Math.round(x), -4, 10), y: clamp(Math.round(y), -3, 8) });
  const across = Math.abs(p.x - q.x), up = Math.abs(p.y - q.y);
  return (
    <Play task="Find the place that is equally far from all three stands." won={won} again={() => { setP({ x: 3, y: 2 }); setOn(0); reset(); }}
      tip="Drag the blue point. Tap a stand to see its triangle. One step is 100 meters."
      win={<><strong>The new stand belongs at (3, 4).</strong> To the Station it is 3 across and 4 up, which makes 7 on foot, but only 5 in a straight line.</>}
      live={[...stands.map((a, i): [string, string] => [`To the ${a.name}`, far[i].toFixed(1)]), [`Triangle to the ${q.name}`, `across ${across}, up ${up}, straight ${far[on].toFixed(1)}`]]}>
      <Plane label="A map with three stands and the place for a new one" x={[-4, 10]} y={[-3, 8]} max={620}>
        {(s) => <>
          {stands.map((a) => <line key={a.name} className={there ? "line-best" : "lab-way"} x1={s.x(a.x)} y1={s.y(a.y)} x2={s.x(p.x)} y2={s.y(p.y)} />)}
          {across > 0 && up > 0 && <><path className="lab-step" d={`M${s.x(q.x)} ${s.y(q.y)}H${s.x(p.x)}V${s.y(p.y)}`} />
            <text className="lab-label" x={(s.x(q.x) + s.x(p.x)) / 2} y={s.y(q.y) + (p.y > q.y ? -7 : 17)} textAnchor="middle">{across}</text>
            <text className="lab-label" x={s.x(p.x) + (p.x > q.x ? 8 : -8)} y={(s.y(q.y) + s.y(p.y)) / 2 + 5} textAnchor={p.x > q.x ? "start" : "end"}>{up}</text></>}
          {stands.map((a, i) => <g key={a.name} className="lab-tap" role="button" tabIndex={0} aria-pressed={on === i} aria-label={`Show the triangle to the ${a.name}`} onClick={() => setOn(i)} onKeyDown={(e) => { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); setOn(i); } }}>
            <circle className="tap" style={{ cursor: "pointer" }} cx={s.x(a.x)} cy={s.y(a.y)} r={22} /><circle className={on === i ? "day picked" : "day"} cx={s.x(a.x)} cy={s.y(a.y)} r={7} />
            <text className="lab-label" x={s.x(a.x) + (i === 1 ? 4 : -6)} y={s.y(a.y) - 13} textAnchor={i === 1 ? "middle" : i ? "middle" : "end"}>{a.name}</text></g>)}
          <Handle cx={s.x(p.x)} cy={s.y(p.y)} label="New stand" value={p.x} min={-4} max={10} text={`At ${p.x}, ${p.y}`} onDrag={(x, y) => move(s.ix(x), s.iy(y))} onKey={(dx, dy) => move(p.x + dx, p.y + dy)} />
        </>}
      </Plane>
    </Play>
  );
}

const rad = (d: number) => (d * Math.PI) / 180;
/** A bar from −1 to 1. */
const Part = ({ name, v, tone }: { name: string; v: number; tone: string }) => (
  <div className="lab-part"><p><span>{name}</span><strong>{signed(v, 2)}</strong></p><div aria-hidden><i className={tone} style={{ left: `${50 + Math.min(0, v) * 50}%`, width: `${Math.abs(v) * 50}%` }} /><b /></div><p aria-hidden><small>−1</small><small>0</small><small>1</small></p></div>
);
/** The arm turns around its hinge. Its end shows the cosine and the sine. */
export function Hinge() {
  const [d, setD] = useState(60), [seen, setSeen] = useState<number[]>([]), [won, reset] = useWon(seen.length === 2);
  const c = Math.cos(rad(d)), n = Math.sin(rad(d));
  const turn = (v: number) => { const a = (((Math.round(v / 5) * 5) % 360) + 360) % 360; setD(a); if ((a === 30 || a === 150) && !seen.includes(a)) setSeen([...seen, a]); };
  return (
    <Play task="The end of the arm should be exactly half a meter above the hinge. There are two such angles. Find both." won={won} again={() => { setD(60); setSeen([]); reset(); }}
      tip={seen.length ? "That is one of them. The other one is on the opposite side." : "Drag the end of the arm around the circle."}
      win={<><strong>At 30 and at 150 degrees the height is the same, 0.5.</strong> The way across is 0.87 to the right in one case, and 0.87 to the left in the other, so the cosine becomes negative.</>}
      live={[["Angle", `${d}°`], ["cos", signed(c, 2)], ["sin", signed(n, 2)], ["tan", d % 180 === 90 ? "none" : signed(n / c, 2)]]}>
      <div className="lab-two">
        <Plane label="An arm of length 1 that turns inside a circle" x={[-1.2, 1.2]} y={[-1.2, 1.2]} step={0.5} marks={1} max={400}>
          {(s) => { const r = s.x(1) - s.x(0), o = [s.x(0), s.y(0)], a = Math.min(26, r * 0.25); return <>
            <circle className="lab-circle" cx={o[0]} cy={o[1]} r={r} />
            {d > 0 && <path className="lab-angle" d={`M${o[0] + a} ${o[1]}A${a} ${a} 0 ${d > 180 ? 1 : 0} 0 ${o[0] + a * c} ${o[1] - a * n}`} />}
            <line className="lab-len blue" x1={o[0]} y1={o[1]} x2={s.x(c)} y2={o[1]} /><line className="lab-len orange" x1={s.x(c)} y1={o[1]} x2={s.x(c)} y2={s.y(n)} />
            <line className="lab-ink" x1={o[0]} y1={o[1]} x2={s.x(c)} y2={s.y(n)} />
            {seen.map((v) => <circle key={v} className="mark-best" cx={s.x(Math.cos(rad(v)))} cy={s.y(0.5)} r={8} />)}
            <Handle cx={s.x(c)} cy={s.y(n)} label="Angle of the arm" value={d} min={0} max={355} text={`${d} degrees`} onDrag={(x, y) => turn((Math.atan2(o[1] - y, x - o[0]) * 180) / Math.PI)} onKey={(dx, dy) => turn(d + (dy - dx) * 5)} />
          </>; }}
        </Plane>
        <div><Part name="Across: cosine" v={c} tone="blue" /><Part name="Up: sine" v={n} tone="orange" /></div>
      </div>
    </Play>
  );
}

const wave = (A: number, k: number) => (t: number) => 30 + A * Math.sin((k * 2 * Math.PI * t) / 12), real = Array.from({ length: 25 }, (_, i) => ({ t: i / 2, y: wave(15, 2)(i / 2) }));
/** Find the height and the number of waves that fit a day. */
export function RushHours() {
  const [A, setA] = useState(5), [k, setK] = useState(1), f = wave(A, k), there = A === 15 && k === 2, [won, reset] = useWon(there);
  const miss = real.reduce((m, p) => m + Math.abs(p.y - f(p.t)), 0) / real.length;
  return (
    <Play task="Change the wave until it runs through all the dots." won={won} again={() => { setA(5); setK(1); reset(); }}
      tip="Each dot is the number of customers at one moment, counted as customers an hour."
      win={<><strong>Two waves in 12 hours, 15 up and 15 down around a mean of 30.</strong> Three numbers describe the whole day.</>}
      live={[["Height (A)", A], ["Waves a day (k)", k], ["Mean miss", `${miss.toFixed(1)} customers`]]}>
      <Plot label="Customers an hour over a day of 12 hours, and a wave" height={300} x={[0, 12.2]} y={[0, 60]} xt={[0, 2, 4, 6, 8, 10, 12]} yt={[0, 15, 30, 45, 60]} fy={String} xName="Hours since opening" yName="Customers an hour">
        {(s) => <>
          <line className="guide" x1={s.l} x2={s.r} y1={s.y(30)} y2={s.y(30)} />
          <path className={there ? "line-best" : "line"} d={curve(s, f, [0, 12], 160)} />
          {real.map((p) => <circle key={p.t} className="day" cx={s.x(p.t)} cy={s.y(p.y)} r={4.5} />)}
        </>}
      </Plot>
      <div className="lab-controls"><Range name="Height of the wave (A)" value={A} min={0} max={25} onChange={setA} /><Range name="Waves a day (k)" value={k} min={1} max={4} onChange={setK} /></div>
    </Play>
  );
}
