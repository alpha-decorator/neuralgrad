"use client";
import { useEffect, useState } from "react";
import { clamp, Handle } from "../Plot";
import { Arrow, Plane, Play, Range, signed, useWon } from "../math/kit";
import { Line, num, px, type V } from "./kit";

/** The dot product as a length times a shadow. */
export function TurnArrow() {
  const [d, setD] = useState(30), [n, setN] = useState(3), [right, setRight] = useState(false), [seen, setSeen] = useState<number[]>([]);
  const c = d === 90 ? 0 : Math.cos((d * Math.PI) / 180), v: V = [n * c, n * Math.sin((d * Math.PI) / 180)], [won, reset] = useWon(right && seen.length === 2);
  const set = (a: number, l: number) => {
    const w = clamp(Math.round(a / 15) * 15, 0, 180), k = clamp(Math.round(l), 1, 5);
    setD(w); setN(k);
    if (w === 90) setRight(true);
    else if (right && w === 60 && (k === 1 || k === 5) && !seen.includes(k)) setSeen([...seen, k]);
  };
  return (
    <Play task={right ? "Now set the angle to 60 degrees and try the lengths 1 and 5. Which number changes, and which one stays?" : "Turn the blue arrow until the dot product is 0."} won={won} again={() => { setD(30); setN(3); setRight(false); setSeen([]); reset(); }}
      tip={right ? (seen.length ? `Length ${seen[0]} is done. Now length ${6 - seen[0]}.` : d === 90 ? "At a right angle, the shadow is gone." : "The orange line is the shadow of the blue arrow.") : "Drag the tip of the blue arrow, or use the sliders. The orange line is its shadow."}
      win={<><strong>The dot product grew from 2 to 10 with the length, but the cosine stayed at 0.5.</strong> It knows only the direction. And at 90 degrees, both were 0.</>}
      live={[["Angle", `${d}°`], ["Dot product a · v", `4 · ${c < 0 ? `(${signed(v[0], 2)})` : signed(v[0], 2)} = ${signed(4 * v[0], 1)}`], ["Cosine", signed(c, 2)]]}>
      <Plane label="Two arrows, and the shadow of one on the other" x={[-6, 6]} y={[-1, 6]} marks={1} max={620}>
        {(s) => { const o = px(s, [0, 0]), p = px(s, v); return <>
          <line className="lab-drop" x1={p[0]} y1={p[1]} x2={p[0]} y2={o[1]} />
          <Arrow from={o} to={px(s, [4, 0])} tone="ink" />
          <line className="lab-len orange" x1={o[0]} y1={o[1]} x2={p[0]} y2={o[1]} />
          <Arrow from={o} to={p} />
          <text className="lab-label" x={s.x(4)} y={o[1] - 12} textAnchor="middle">a</text><text className="lab-label" x={p[0] + (c < 0 ? -12 : 12)} y={p[1] - 10} textAnchor="middle">v</text>
          <Handle cx={p[0]} cy={p[1]} small label="Tip of v" value={d} min={0} max={180} text={`${d} degrees, length ${n}`} onDrag={(x, y) => { const q: V = [s.ix(x), s.iy(y)]; set(q[1] <= 0 ? (q[0] < 0 ? 180 : 0) : (Math.atan2(q[1], q[0]) * 180) / Math.PI, Math.hypot(...q)); }} onKey={(dx, dy) => set(d - dx * 15, n + dy)} />
        </>; }}
      </Plane>
      <div className="lab-controls"><Range name="Angle" shown={`${d}°`} value={d} min={0} max={180} step={15} onChange={(a) => set(a, n)} /><Range name="Length of v" value={n} min={1} max={5} onChange={(l) => set(d, l)} /></div>
    </Play>
  );
}

/** The smallest point of a line, measured in two ways. */
export function SmallestPot() {
  const [x, setX] = useState(3), y = (5 - x) / 2, one = Math.abs(x) + Math.abs(y), two = Math.hypot(x, y), [found, setFound] = useState<number[]>([]), [won, reset] = useWon(found.length === 2);
  // Passing by isn’t finding: the point has to rest for a moment.
  useEffect(() => { if ((x !== 0 && x !== 1) || found.includes(x)) return; const id = setTimeout(() => setFound((f) => [...f, x]), 500); return () => clearTimeout(id); }, [x, found]);
  const go = (v: number) => setX(clamp(Math.round(v * 2) / 2, -1, 5) + 0);
  return (
    <Play task="Every point on the line is hot enough. Find the pot with the smallest L2 norm, and the one with the smallest L1 norm." won={won} again={() => { setX(3); setFound([]); reset(); }}
      tip={found.length ? (found[0] === 1 ? "That is the smallest circle. Now look for the smallest diamond." : "That is the smallest diamond. Now look for the smallest circle.") : "Drag the point along the line, and rest where one of the two norms is smallest."}
      win={<><strong>The norm that you choose changes the answer.</strong> The circle touches the line at (1, 2), so you use a little of both. The diamond touches it with a corner, at (0, 2.5), so one amount is exactly 0.</>}
      live={[["Pot", `${num(x)} ginger, ${num(y)} chili`], ["L2 norm (circle)", two.toFixed(2)], ["L1 norm (diamond)", num(one)]]}>
      <Plane label="A line of possible pots, with a circle and a diamond through the chosen one" x={[-3, 6]} y={[-3, 5]} marks={1} max={520} names={["ginger", "chili"]}>
        {(s) => { const o = px(s, [0, 0]), u = s.x(1) - s.x(0); return <>
          <g clipPath={s.clip}><circle className="lab-ring blue" cx={o[0]} cy={o[1]} r={two * u} /><path className="lab-ring orange" d={`M${px(s, [one, 0])}L${px(s, [0, one])}L${px(s, [-one, 0])}L${px(s, [0, -one])}Z`} /></g>
          <Line s={s} of={[1, 2, 5]} className="lab-ink" />
          {found.map((f) => { const p = px(s, [f, (5 - f) / 2]); return <g key={f}><circle className="mark-best" cx={p[0]} cy={p[1]} r={8} /><text className="lab-label" x={p[0] + 12} y={p[1] - (f ? 8 : 16)}>{f ? "smallest L2: 2.24" : "smallest L1: 2.5"}</text></g>; })}
          <Handle cx={s.x(x)} cy={s.y(y)} label="Pot" value={x} min={-1} max={5} text={`${num(x)} ginger, ${num(y)} chili`} onDrag={(a, b) => go(s.ix(a) * 0.8 + (5 - 2 * s.iy(b)) * 0.2)} onKey={(dx, dy) => go(x + (dx - dy) / 2)} />
        </>; }}
      </Plane>
    </Play>
  );
}
