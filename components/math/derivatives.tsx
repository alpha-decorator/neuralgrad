"use client";
import { useState } from "react";
import { clamp, curve, Handle, Plot } from "../Plot";
import { count, Guess, Play, Range, signed, useWon } from "./kit";

const sq = (t: number) => t * t;
/** The second point slides toward the first, and the slope settles on a value. */
export function TwoMoments() {
  const [q, setQ] = useState(6), [guess, setGuess] = useState<number | null>(null), h = +(q - 3).toFixed(2), way = sq(q) - 9, m = 6 + h, near = h > 0 && h <= 0.05;
  const [won, reset] = useWon(near), line = (t: number) => 9 + m * (t - 3);
  const move = (v: number) => { if (guess === null) return; const to = clamp(v, 3, 6); setQ(+(to - 3 < 0.2 ? Math.round(to * 100) / 100 : Math.round(to * 10) / 10).toFixed(2)); };
  return (
    <Play task={guess === null ? "How fast is the cart at exactly 3 seconds? Type your guess, in meters per second." : "Drag Q toward P. Watch which number the speed settles on."} won={won} again={() => { setQ(6); setGuess(null); reset(); }}
      tip={guess === null ? "The curve shows how far the cart is from the Station." : h === 0 ? "Now no time passes at all, and 0 ÷ 0 has no answer. Go back a little." : `You guessed ${guess}. The slope of the line is the mean speed between the two moments.`}
      win={<><strong>The speed settles on 6 meters per second.</strong> You never divide by 0. You only watch where the numbers are going.</>}
      live={[["Time between them (h)", `${h.toFixed(2)} s`], ["Way between them", `${way.toFixed(2)} m`], ["Way ÷ time", h === 0 ? "0 ÷ 0" : `${m.toFixed(2)} m/s`]]}>
      {guess === null && <Guess name="Speed" unit="m/s" onSet={setGuess} />}
      <Plot label="Distance of the cart over time, with two moments" height={340} x={[0, 6.3]} y={[0, 40]} xt={[0, 1, 2, 3, 4, 5, 6]} yt={[0, 10, 20, 30, 40]} fy={String} xName="Seconds" yName="Meters">
        {(s) => <>
          <path className="line" d={curve(s, sq, [0, 6.3])} />
          {h > 0 && <><path className={near ? "lab-tangent good" : "lab-tangent"} clipPath={s.clip} d={curve(s, line, [0, 6.3], 1)} /><path className="lab-step" d={`M${s.x(3)} ${s.y(9)}H${s.x(q)}V${s.y(sq(q))}`} /></>}
          {h > 0.6 && <><text className="lab-label" x={s.x(3 + h / 2)} y={s.y(9) + 18} textAnchor="middle">h</text><text className="lab-label" x={s.x(q) + (q > 5.5 ? -8 : 8)} y={s.y(9 + way / 2) + 5} textAnchor={q > 5.5 ? "end" : "start"}>{way.toFixed(1)}</text></>}
          <circle className="mark-data" cx={s.x(3)} cy={s.y(9)} r={7} /><text className="note" x={s.x(3) - 20} y={s.y(9) - 8}>P</text>
          <Handle cx={s.x(q)} cy={s.y(sq(q))} tone="error" label="Point Q" value={q} min={3} max={6} text={`${q} seconds, ${sq(q).toFixed(1)} meters`} onDrag={(x) => move(s.ix(x))} onKey={(dx, dy) => move(q + (dx + dy) * (q < 3.2 || (q === 3.2 && dx + dy < 0) ? 0.01 : 0.1))} />
          <text className="note" x={s.x(q) - 26} y={s.y(sq(q)) - 8}>Q</text>
        </>}
      </Plot>
    </Play>
  );
}

const trip = (t: number) => 10 * t ** 3 - 90 * t ** 2 + 240 * t, slope = (t: number) => 30 * t * t - 180 * t + 240;
/** Drive along the curve. Its slope is written down below, and becomes a curve of its own. */
export function SlopeDiary() {
  const [t, setT] = useState(0), [far, setFar] = useState<number[]>([0]), [won, reset] = useWon(far.includes(20) && far.includes(40));
  const go = (v: number) => {
    const a = Math.round(t * 10), b = Math.round(clamp(v, 0, 6) * 10);
    if (a === b) return;
    setT(b / 10);
    // Every moment on the way has been visited too, however fast the pointer moves.
    setFar((o) => { const n = new Set(o); for (let i = Math.min(a, b); i <= Math.max(a, b); i++) n.add(i); return [...n]; });
  };
  const m = slope(t), marks = [20, 40].filter((k) => far.includes(k)), axis = { x: [-0.25, 6.2] as [number, number], xt: [0, 1, 2, 3, 4, 5, 6] };
  return (
    <Play task="Drive the whole trip. Find the two moments at which the cart stands still." won={won} again={() => { setT(0); setFar([0]); reset(); }}
      tip="Drag the point along the upper curve. The lower chart writes down each slope."
      win={<><strong>At minutes 2 and 4 the slope is 0.</strong> Between them it is negative, although the cart is 160 to 200 meters away. The height says where the cart is. The slope says where it is going.</>}
      live={[["Minute", t.toFixed(1)], ["Distance", `${count(trip(t))} m`], ["Slope", `${signed(m)} m per minute`]]}>
      <Plot label="Distance of the cart from the Station" height={250} x={axis.x} y={[0, 380]} yt={[0, 100, 200, 300]} fy={String} yName="Distance, m">
        {(s) => { const k = Math.min(0.7, 46 / Math.hypot(1, (m * (s.y(0) - s.y(1))) / (s.x(1) - s.x(0))) / (s.x(1) - s.x(0))); return <>
          <path className="line" d={curve(s, trip, [0, 6], 90)} />
          <path className={`lab-tangent${m < 0 ? "" : " ink"}`} clipPath={s.clip} d={`M${s.x(t - k)} ${s.y(trip(t) - m * k)}L${s.x(t + k)} ${s.y(trip(t) + m * k)}`} />
          {marks.map((v) => <circle key={v} className="mark-best" cx={s.x(v / 10)} cy={s.y(trip(v / 10))} r={6} />)}
          <Handle cx={s.x(t)} cy={s.y(trip(t))} label="Moment of the trip" value={t} min={0} max={6} text={`Minute ${t.toFixed(1)}, slope ${Math.round(m)}`} onDrag={(x) => go(s.ix(x))} onKey={(dx, dy) => go(t + (dx + dy) * 0.1)} />
        </>; }}
      </Plot>
      <Plot label="Slope of the upper curve at each visited moment" height={240} {...axis} y={[-60, 260]} yt={[0, 100, 200]} fy={String} xName="Minutes" yName="Slope, m per minute">
        {(s) => <>
          <line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /><line className="guide" x1={s.x(t)} x2={s.x(t)} y1={s.t} y2={s.b} />
          {far.map((v) => <circle key={v} className={slope(v / 10) < -1e-9 ? "lab-dot orange" : "lab-dot"} cx={s.x(v / 10)} cy={s.y(slope(v / 10))} r={3.4} />)}
          {marks.map((v) => <circle key={v} className="mark-best" cx={s.x(v / 10)} cy={s.y(0)} r={6} />)}
          <circle className={m < 0 ? "mark-error" : "mark-line"} cx={s.x(t)} cy={s.y(m)} r={7} />
        </>}
      </Plot>
    </Play>
  );
}

const cost = (x: number) => 2 * (x - 6) ** 2 + 10;
/** Gradient descent by hand: the learner chooses the rate and takes each step. */
export function Valley() {
  const [rate, setRate] = useState(0.02), [way, setWay] = useState([1]), [out, setOut] = useState(false), x = way[way.length - 1], g = 4 * (x - 6), n = way.length - 1;
  const [won, reset] = useWon(!out && n <= 6 && Math.abs(x - 6) < 0.1), home = () => { setWay([1]); setOut(false); };
  const step = () => { const to = x - rate * g; if (to < 0 || to > 12) { setOut(true); setWay([...way, clamp(to, 0, 12)]); } else setWay([...way, to]); };
  return (
    <Play task="Reach the bottom, closer than 0.1 liters, in at most 6 steps." won={won} again={() => { home(); setRate(0.02); reset(); }}
      tip={out ? "Too far. The step was larger than the valley." : n >= 6 ? "Six steps are used up. Go back to the start, and choose another learning rate." : "Choose a learning rate, and take a step."}
      win={<><strong>Near the bottom the slope becomes small, and so do the steps.</strong> The rule slows down by itself. If the rate is too small, you hardly move. If it is too large, you jump over the valley.</>}
      live={[["Steps", n], ["x", `${x.toFixed(2)} liters`], ["Slope", signed(g, 1)], ["Next step", signed(-rate * g, 2)]]}>
      <Plot label="Cost of the milk by the ordered amount, and your way down" height={320} x={[0, 12.2]} y={[0, 90]} xt={[0, 2, 4, 6, 8, 10, 12]} yt={[0, 20, 40, 60, 80]} fy={String} xName="Liters of milk" yName="Cost">
        {(s) => <>
          <path className="line" d={curve(s, cost, [0, 12], 80)} />
          <path className="lab-walk" d={way.map((v, i) => `${i ? "L" : "M"}${s.x(v)} ${s.y(cost(v))}`).join("")} />
          {way.slice(0, -1).map((v, i) => <circle key={i} className="lab-was" cx={s.x(v)} cy={s.y(cost(v))} r={5} />)}
          <path className="lab-tangent ink" clipPath={s.clip} d={`M${s.x(x - 0.8)} ${s.y(cost(x) - 0.8 * g)}L${s.x(x + 0.8)} ${s.y(cost(x) + 0.8 * g)}`} />
          <circle className={!out && Math.abs(x - 6) < 0.1 ? "mark-best" : out ? "mark-error" : "mark-data"} style={{ transition: "cx 0.4s, cy 0.4s" }} cx={s.x(x)} cy={s.y(cost(x))} r={9} />
        </>}
      </Plot>
      <div className="lab-controls one"><Range name="Learning rate" shown={rate.toFixed(2)} value={rate} min={0.02} max={0.6} step={0.02} onChange={setRate} /></div>
      <div className="row mid"><button className="btn" disabled={out || n >= 6} onClick={step}>Take a step</button><button className="btn quiet" disabled={n === 0} onClick={home}>Back to the start</button></div>
    </Play>
  );
}
