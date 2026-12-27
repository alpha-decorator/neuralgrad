"use client";
import { useState } from "react";
import { Pick } from "../Pick";
import { clamp, curve, Handle, Plot, type Scale } from "../Plot";
import { count, Guess, Play, Range, signed, useWon } from "./kit";

const v = (t: number) => 0.06 * t * t, sum = (n: number, end: number) => Array.from({ length: n }, (_, i) => v(((i + end) * 10) / n) * (10 / n)).reduce((a, b) => a + b, 0);
/** More and thinner pieces: one sum comes from below, the other from above. */
export function Pieces() {
  const [n, setN] = useState(2), [end, setEnd] = useState(0), [guess, setGuess] = useState<number | null>(null), low = sum(n, 0), high = sum(n, 1), [won, reset] = useWon(n >= 61);
  const boxes = (s: Scale, e: number) => Array.from({ length: n }, (_, i) => { const y = s.y(v(((i + e) * 10) / n)); return `M${s.x((i * 10) / n).toFixed(1)} ${s.b}V${y.toFixed(1)}H${s.x(((i + 1) * 10) / n).toFixed(1)}V${s.b}`; }).join("");
  return (
    <Play task={guess === null ? "How many meters did the cart go in 10 seconds? Type your guess." : "Use more pieces until the two sums are less than 1 meter apart."} won={won} again={() => { setN(2); setEnd(0); setGuess(null); reset(); }}
      tip={guess === null ? "The curve shows its speed at every moment." : `You guessed ${guess} meters. The thin lines show the pieces of the other choice.`}
      win={<><strong>One sum comes from below, and the other from above.</strong> More pieces don’t make the result larger. They make it more exact, and both close in on 20 meters.</>}
      live={[["Width of a piece", `${+(10 / n).toFixed(2)} s`], ["Speed at the start", `${low.toFixed(1)} m`], ["Speed at the end", `${high.toFixed(1)} m`], ["Difference", `${(high - low).toFixed(1)} m`]]}>
      {guess === null && <Guess name="Way" unit="m" onSet={setGuess} />}
      <Plot label={`Speed of the cart, cut into ${n} pieces`} height={310} x={[0, 10.2]} y={[0, 6.4]} xt={[0, 2, 4, 6, 8, 10]} yt={[0, 1, 2, 3, 4, 5, 6]} fy={String} xName="Seconds" yName="Meters per second">
        {(s) => <><path className="lab-other" d={boxes(s, 1 - end)} /><path className="lab-boxes" d={boxes(s, end)} style={{ strokeWidth: n > 40 ? 0.4 : 1 }} /><path className="line" d={curve(s, v, [0, 10])} /></>}
      </Plot>
      <div className="lab-choice"><span>Speed of each piece</span><Pick label="Speed of each piece" items={["At its start", "At its end"]} at={end} onPick={setEnd} /></div>
      <div className="lab-controls one"><Range name="Number of pieces" value={n} min={1} max={100} disabled={guess === null} onChange={setN} /></div>
    </Play>
  );
}

const speed = (t: number) => 30 * t * t - 180 * t + 240, way = (t: number) => 10 * t ** 3 - 90 * t ** 2 + 240 * t;
/** The area under the speed is the distance. Below the axis, it counts as negative. */
export function FillArea() {
  const [t, setT] = useState(0.5), [seen, setSeen] = useState<number[]>([]), [won, reset] = useWon(seen.length === 2);
  const below = t <= 2 ? 0 : 200 - way(Math.min(t, 4)), above = way(t) + below;
  const go = (x: number) => { const to = Math.round(clamp(x, 0, 6) * 10) / 10; setT(to); if ((to === 2 || to === 5) && !seen.includes(to)) setSeen([...seen, to]); };
  const fill = (s: Scale, a: number, b: number) => `${curve(s, speed, [a, b], 40)}L${s.x(b)} ${s.y(0)}L${s.x(a)} ${s.y(0)}Z`;
  return (
    <Play task="The market gate is 200 meters from the Station. When is the cart there? Find both moments." won={won} again={() => { setT(0.5); setSeen([]); reset(); }}
      tip={seen.length ? "That is one of them. Find the other." : "Drag the point to the right, and compare the area above the line with the one below."}
      win={<><strong>After 2 minutes, the area is 200.</strong> Then the orange part takes 40 meters away, and at minute 5 the cart is at the gate again. The area under the speed is the distance.</>}
      live={[["Minute", t.toFixed(1)], ["Area above", `${count(above)} m`], ["Area below", `${count(below)} m`], ["Above − below", `${signed(way(t))} m`]]}>
      <Plot label="Speed of the cart, and the area between the curve and the line at 0" height={330} x={[0, 6.2]} y={[-60, 260]} xt={[0, 1, 2, 3, 4, 5, 6]} yt={[0, 100, 200]} fy={String} xName="Minutes" yName="Meters per minute">
        {(s) => <>
          {t > 0 && <path className="lab-area" d={fill(s, 0, Math.min(t, 2))} />}{t > 2 && <path className="lab-area minus" d={fill(s, 2, Math.min(t, 4))} />}{t > 4 && <path className="lab-area" d={fill(s, 4, t)} />}
          <line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><path className="line" d={curve(s, speed, [0, 6], 80)} />
          <line className="guide" x1={s.x(t)} x2={s.x(t)} y1={s.t} y2={s.b} />
          {seen.map((x) => <circle key={x} className="mark-best" cx={s.x(x)} cy={s.y(0)} r={7} />)}
          <Handle cx={s.x(t)} cy={s.y(0)} label="Moment" value={t} min={0} max={6} text={`Minute ${t.toFixed(1)}, ${Math.round(way(t))} meters`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(t + (dx + dy) * 0.1)} />
        </>}
      </Plot>
    </Play>
  );
}
