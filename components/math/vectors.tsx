"use client";
import { useState } from "react";
import { clamp, Handle } from "../Plot";
import { Arrow, Plane, Play, Range, signed, useWon } from "./kit";

type V = [number, number];
const len = (v: V) => Math.hypot(...v), Col = ({ name, v, tone }: { name: string; v: V; tone: string }) => <div className={`column ${tone}`}><i>{name}</i><span><b>{signed(v[0])}</b><b>{signed(v[1])}</b></span></div>;

/** One walk after the other, and the shortcut. */
export function TwoWalks() {
  const [u, setU] = useState<V>([3, 0]), [v, setV] = useState<V>([0, 4]), w: V = [u[0] + v[0], u[1] + v[1]];
  const same = len(u) > 0 && len(v) > 0 && u[0] * v[1] === u[1] * v[0] && u[0] * v[0] + u[1] * v[1] > 0, [won, reset] = useWon(same);
  const to = (set: (v: V) => void, x: number, y: number) => set([clamp(Math.round(x), -4, 4), clamp(Math.round(y), -4, 4)]);
  return (
    <Play task="The orange shortcut is shorter than the two walks. Change the arrows until both ways are equally long." won={won} again={() => { setU([3, 0]); setV([0, 4]); reset(); }}
      tip="Drag the tips of the two arrows. The second walk begins where the first one ends."
      win={<><strong>Only two walks in the same direction are as long as their sum.</strong> After any turn, there is a shortcut.</>}
      live={[["Length of u + length of v", (len(u) + len(v)).toFixed(1)], ["Length of u + v", len(w).toFixed(1)]]}>
      <Plane label="Two arrows, one after the other, and their sum" x={[-8, 8]} y={[-8, 8]} max={460}>
        {(s) => { const o: V = [s.x(0), s.y(0)], a: V = [s.x(u[0]), s.y(u[1])], b: V = [s.x(w[0]), s.y(w[1])]; return <>
          <Arrow from={o} to={b} tone={same ? "green" : "orange"} /><Arrow from={o} to={a} /><Arrow from={a} to={b} tone="ink" />
          <Handle cx={a[0]} cy={a[1]} small label="Tip of u" value={u[0]} min={-4} max={4} text={`${u[0]}, ${u[1]}`} onDrag={(x, y) => to(setU, s.ix(x), s.iy(y))} onKey={(dx, dy) => to(setU, u[0] + dx, u[1] + dy)} />
          <Handle cx={b[0]} cy={b[1]} small tone="data" label="Tip of v" value={v[0]} min={-4} max={4} text={`${v[0]}, ${v[1]}`} onDrag={(x, y) => to(setV, s.ix(x) - u[0], s.iy(y) - u[1])} onKey={(dx, dy) => to(setV, v[0] + dx, v[1] + dy)} />
        </>; }}
      </Plane>
      <div className="columns"><Col name="u" v={u} tone="blue" /><em>+</em><Col name="v" v={v} tone="ink" /><em>=</em><Col name="u + v" v={w} tone="orange" /></div>
    </Play>
  );
}

const A: V = [2, 1], ring: V = [0, 5];
/** Two streets reach the whole map, unless they are the same street. */
export function TwoStreets() {
  const [s1, setS] = useState(1), [t, setT] = useState(0), [flat, setFlat] = useState(false), [tried, setTried] = useState<string[]>([]), [said, setSaid] = useState<"" | "early" | "yes">("");
  const B: V = flat ? [4, 2] : [-1, 2], p: V = [s1 * A[0], s1 * A[1]], q: V = [p[0] + t * B[0], p[1] + t * B[1]];
  const [there, reset] = useWon(!flat && q[0] === ring[0] && q[1] === ring[1]);
  const slide = (a: number, b: number) => { setS(a); setT(b); setSaid(""); if (flat && !tried.includes(`${a} ${b}`)) setTried([...tried, `${a} ${b}`]); };
  return (
    <Play task={flat ? "Try it again with the new street. If you think that it can’t be done, press the button." : there ? "You are there. What if the second street ran somewhere else?" : "Drive to the ring. Use as much of each street as you like, also half of it or backward."}
      won={said === "yes"} again={() => { setS(1); setT(0); setFlat(false); setTried([]); setSaid(""); reset(); }}
      tip={flat ? (said === "early" ? "Try at least three different trips first. Where do they all end?" : "The second street now goes along (4, 2).") : there ? "One time the first street and two times the second one lead to (0, 5)." : "The second arrow begins where the blue one ends."}
      win={<><strong>Two streets with different directions reach every place on the map.</strong> But (4, 2) is only 2 · (2, 1), so both streets are the same line, and the ring isn’t on it.</>}
      live={[["The trip", `${signed(s1, 1)} · (2, 1) + ${signed(t, 1)} · (${signed(B[0])}, ${B[1]}) = (${signed(q[0], 1)}, ${signed(q[1], 1)})`]]}>
      <Plane label="Two arrows along two streets, and a ring to reach" x={[-8, 8]} y={[-8, 8]} max={460}>
        {(s) => { const at = (v: V): V => [s.x(v[0]), s.y(v[1])], end = at(q); return <g clipPath={s.clip}>
          {flat && <line className="guide" x1={s.x(-8)} y1={s.y(-4)} x2={s.x(8)} y2={s.y(4)} />}
          <circle className={there && !flat ? "ring there" : "ring"} cx={s.x(ring[0])} cy={s.y(ring[1])} r={13} />
          <Arrow from={at([0, 0])} to={at(p)} /><Arrow from={at(p)} to={end} tone="ink" /><circle className="mark-data" cx={end[0]} cy={end[1]} r={6} />
        </g>; }}
      </Plane>
      <div className="lab-controls"><Range name="First street (s)" shown={signed(s1, 1)} value={s1} min={-3} max={3} step={0.5} onChange={(v) => slide(v, t)} /><Range name="Second street (t)" shown={signed(t, 1)} value={t} min={-3} max={3} step={0.5} onChange={(v) => slide(s1, v)} /></div>
      {(there || flat) && <div className="row mid">{flat ? <button className="btn" disabled={said === "yes"} onClick={() => setSaid(tried.length >= 3 ? "yes" : "early")}>It can’t be reached</button> : <button className="btn" onClick={() => { setFlat(true); setS(1); setT(0); }}>Change the second street</button>}</div>}
    </Play>
  );
}
