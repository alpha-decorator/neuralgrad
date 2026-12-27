"use client";
import { useId, useState } from "react";
import { clamp, Handle, Plot } from "../Plot";
import { Arrow, Play, Range, useWon } from "../math/kit";
import { dot, num, pair, px, type V } from "../algebra/kit";
import { away, cups, DialMap, Rings, slopes, trail, unit, walk } from "./kit";

const levels = [4.5, 5.5, 7, 9, 11, 13.5, 16.5, 20, 24, 28, 33, 38], home: V = [1, 1], size = 0.8;
/** Only the ground close to you is visible. The learner feels the slope and takes each step. */
export function FogWalk() {
  const [way, setWay] = useState<V[]>([home]), [d, setD] = useState(180), id = useId(), v = way[way.length - 1], u: V = [Math.cos((d * Math.PI) / 180), Math.sin((d * Math.PI) / 180)], m = dot(slopes(v), u), [won, reset] = useWon(cups(v) < 5);
  const go = (a: number) => setD(((Math.round(a / 15) * 15) % 360 + 360) % 360);
  const step = () => setWay([...way, [clamp(v[0] + size * u[0], 0, 8), clamp(v[1] + size * u[1], 0, 6)]]);
  return (
    <Play task="Go down to fewer than 5 complaints. You see only the ground close to you." won={won} again={() => { setWay([home]); setD(180); reset(); }}
      tip={m < 0 ? "The ground falls this way. Is there a direction in which it falls more steeply?" : "Turn the arrow, and look at the slope. A negative slope leads down."}
      win={<><strong>The fog is gone, and there is your way.</strong> You never saw the whole map. The slope under your feet was enough to come down.</>}
      live={[["Complaints", num(cups(v), 1)], ["Slope this way", num(m, 1)], ["Steps", way.length - 1]]}>
      <DialMap label="Map of the two dials in the fog" ground={(s) => { const p = px(s, v); return <>
        <clipPath id={id}><circle cx={p[0]} cy={p[1]} r={unit(s) * 1.15} /></clipPath>
        <g clipPath={won ? undefined : `url(#${id})`}><Rings s={s} levels={levels} /></g>
        <path className="lab-walk" d={trail(s, way)} />{way.slice(0, -1).map((q, i) => <circle key={i} className="lab-was" cx={s.x(q[0])} cy={s.y(q[1])} r={4} />)}
      </>; }}>
        {(s) => { const p = px(s, v), r = unit(s) * 1.15, tip: V = [p[0] + r * u[0], p[1] - r * u[1]]; return <>
          <circle className="lab-circle strong" cx={p[0]} cy={p[1]} r={r} />
          {won ? <circle className="mark-best" cx={p[0]} cy={p[1]} r={9} /> : <>
            <Arrow from={p} to={tip} tone={m > 0 ? "orange" : "blue"} /><circle className="mark-data" cx={p[0]} cy={p[1]} r={7} />
            <Handle cx={tip[0]} cy={tip[1]} small label="Direction" value={d} min={0} max={345} text={`${d} degrees, slope ${num(m, 1)}`} onDrag={(x, y) => go((Math.atan2(p[1] - y, x - p[0]) * 180) / Math.PI)} onKey={(dx, dy) => go(d + (dx + dy) * 15)} />
          </>}
        </>; }}
      </DialMap>
      <div className="row mid"><button className="btn" disabled={won} onClick={step}>Take a step</button></div>
    </Play>
  );
}

const pots = [1, 3, 5];
const errors = ([w, b]: V) => pots.map((y, x) => w * x + b - y), mse = (v: V) => errors(v).reduce((a, e) => a + e * e, 0) / 3;
const learn = (v: V): V => { const e = errors(v); return [v[0] - (0.2 / 3) * (e[1] + 2 * e[2]), v[1] - (0.2 / 3) * (e[0] + e[1] + e[2])]; };
/** A line learns from three points, one update at a time. */
export function LineSteps() {
  const [run, setRun] = useState<V[]>([[0, 0]]), v = run[run.length - 1], [w, b] = v, l = mse(v), n = run.length - 1, [won, reset] = useWon(l < 0.01);
  const go = (k: number) => { const out = [...run]; for (let i = 0; i < k && out.length <= 80; i++) out.push(learn(out[out.length - 1])); setRun(out); }, end = Math.max(10, n);
  return (
    <Play task="Let the model take steps until the loss is below 0.01. Watch when the loss falls fast, and when it falls slowly." won={won} again={() => { setRun([[0, 0]]); reset(); }}
      tip={n ? "The orange bars are the errors. Each step uses all three of them." : "The model starts with w = 0 and b = 0, so it always says 0. The learning rate is 0.1."}
      win={<><strong>The line has found the points, close to ŷ = 2x + 1.</strong> The first steps did most of the work. After that, the slopes were small, and so were the steps.</>}
      live={[["Steps", n], ["w", num(w)], ["b", num(b)], ["Loss", l.toFixed(3)]]}>
      <div className="lab-two even">
        <Plot label="Pots of tea sold in three hours, and the line of the model" height={280} left={28} x={[-0.3, 2.4]} y={[-0.5, 6]} xt={[0, 1, 2]} yt={[0, 2, 4, 6]} fy={String} xName="Hour" yName="Pots">
          {(s) => <>
            {pots.map((y, x) => Math.abs(w * x + b - y) > 0.02 && <line key={x} className="lab-len orange" x1={s.x(x)} x2={s.x(x)} y1={s.y(y)} y2={s.y(w * x + b)} />)}
            <line className={l < 0.01 ? "line-best" : "line"} x1={s.x(-0.3)} y1={s.y(b - 0.3 * w)} x2={s.x(2.4)} y2={s.y(b + 2.4 * w)} clipPath={s.clip} />
            {pots.map((y, x) => <circle key={x} className="mark-data" cx={s.x(x)} cy={s.y(y)} r={7} />)}
          </>}
        </Plot>
        <Plot label="Loss after each step" height={280} left={28} x={[-0.02 * end, end]} y={[0, 12.5]} xt={[0, Math.round(end / 2), end]} fx={String} yt={[0, 4, 8, 12]} fy={String} xName="Steps" yName="Loss">
          {(s) => <><path className="line" d={run.map((q, i) => `${i ? "L" : "M"}${s.x(i)} ${s.y(mse(q))}`).join("")} /><circle className={l < 0.01 ? "mark-best" : "mark-line"} cx={s.x(n)} cy={s.y(l)} r={7} /></>}
        </Plot>
      </div>
      <div className="row mid"><button className="btn" disabled={n >= 80} onClick={() => go(1)}>Take a step</button><button className="btn quiet" disabled={n >= 80} onClick={() => go(10)}>Take 10 steps</button></div>
    </Play>
  );
}

const Path = ({ s, way, good }: { s: Parameters<typeof trail>[0]; way: V[]; good: boolean }) => <><path className="lab-walk" d={trail(s, way)} />{way.slice(0, -1).map((q, i) => <circle key={i} className="lab-was" cx={s.x(q[0])} cy={s.y(q[1])} r={3.5} />)}<circle className={good ? "mark-best" : "mark-data"} cx={s.x(way[way.length - 1][0])} cy={s.y(way[way.length - 1][1])} r={8} /></>;

/** One learning rate for two directions that react differently. */
export function RateMap() {
  const [rate, setRate] = useState(0.02), [way, setWay] = useState<V[]>([home]), far = away(way[way.length - 1]), gone = way.length > 1 && far > away(home), good = way.length > 1 && far < 0.1, [won, reset] = useWon(good);
  const last = way[way.length - 1], flip = way.length > 2 && (way[1][1] - 3) * (way[2][1] - 3) < 0;
  return (
    <Play task="Choose a learning rate that brings you closer than 0.1 to the best setting in 10 steps." won={won} again={() => { setRate(0.02); setWay([home]); reset(); }}
      tip={way.length === 1 ? "Choose a learning rate, and let it take 10 steps." : gone ? "The steps became larger and larger. This rate is much too large." : flip ? "The path jumps from side to side in the direction of the time. This rate is a bit too large." : "Not there yet. Is the rate too small?"}
      win={<><strong>This rate brought you closer than 0.1 to the best setting.</strong> Now try 0.5 and 0.56. The heat would still be fine with them, but the time dial reacts twice as strongly, and it breaks first.</>}
      live={[["Factor for the heat", num(1 - 2 * rate)], ["Factor for the time", num(1 - 4 * rate)], ["Distance to the goal", far > 50 ? "more than 50" : num(far)]]}>
      <DialMap label="Map of the two dials, with ten steps of gradient descent" ground={(s) => <><Rings s={s} levels={[5, 8, 13, 22, 36]} /><Path s={s} way={way} good={good} /></>}>
        {(s) => <>{!good && <circle className="lab-ring" style={{ stroke: "var(--green)" }} cx={s.x(5)} cy={s.y(3)} r={7} />}{way.length === 1 && <circle className="mark-data" cx={s.x(last[0])} cy={s.y(last[1])} r={8} />}</>}
      </DialMap>
      <div className="lab-controls one"><Range name="Learning rate" shown={rate.toFixed(2)} value={rate} min={0.02} max={0.6} step={0.02} onChange={(r) => { setRate(r); setWay([home]); }} /></div>
      <div className="row mid"><button className="btn" onClick={() => setWay(walk(home, slopes, rate, 10))}>Take 10 steps</button></div>
    </Play>
  );
}

/** In a stretched valley, no single rate is good. After scaling, almost every rate is. */
export function Narrow() {
  const [round, setRound] = useState(false), [rate, setRate] = useState(0.06), [way, setWay] = useState<V[]>([home]), [tried, setTried] = useState(0), of: V = round ? [1, 1] : [0.2, 4], far = away(way[way.length - 1]), good = way.length > 1 && far < 0.1, [won, reset] = useWon(round && good);
  const clear = () => setWay([home]);
  return (
    <Play task="Try to come closer than 0.1 to the bottom in 20 steps. Test at least two learning rates. Then scale the dials, and try again." won={won} again={() => { setRound(false); setRate(0.06); clear(); setTried(0); reset(); }}
      tip={way.length > 1 && !good ? (far > away(home) ? "The time runs away. This rate is too large for the steep direction." : round ? "Both dials come closer equally fast now. A larger rate helps both of them." : "The time is nearly right, but the heat is still far off. A larger rate would help the heat. Does the time allow it?") : tried < 2 ? "Choose a learning rate, and let it take 20 steps." : "You can scale the dials now."}
      win={<><strong>After scaling, the valley is round, and the path is straight.</strong> In the narrow valley, no rate can do it in 20 steps. The method is the same, only the shape of the ground has changed.</>}
      live={[["Factor for the heat", num(1 - 2 * of[0] * rate)], ["Factor for the time", num(1 - 2 * of[1] * rate)], ["Distance to the bottom", far > 50 ? "more than 50" : num(far)]]}>
      <DialMap label={round ? "Map with a round valley" : "Map with a narrow valley"} ground={(s) => <><Rings s={s} of={of} levels={round ? [5, 8, 13, 20, 29] : [4.2, 5, 7, 11, 18, 30]} /><Path s={s} way={way} good={good} /></>}>
        {(s) => <>{!good && <circle className="lab-ring" style={{ stroke: "var(--green)" }} cx={s.x(5)} cy={s.y(3)} r={7} />}</>}
      </DialMap>
      <div className="lab-controls one"><Range name="Learning rate" shown={rate.toFixed(2)} value={rate} min={0.02} max={0.4} step={0.02} onChange={(r) => { setRate(r); clear(); }} /></div>
      <div className="row mid"><button className="btn" onClick={() => { if (way.length === 1) setTried(tried + 1); setWay(walk(home, ([x, y]) => [2 * of[0] * (x - 5), 2 * of[1] * (y - 3)], rate, 20)); }}>Take 20 steps</button><button className="btn quiet" disabled={tried < 2} onClick={() => { setRound(!round); clear(); }}>{round ? "Back to the narrow valley" : "Scale the dials"}</button></div>
    </Play>
  );
}
