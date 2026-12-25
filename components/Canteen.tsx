"use client";
import { useState } from "react";
import { lunches, typicalMiss, weekday } from "@/lib/first-look";
import { Plot, type Scale } from "./Plot";

const old = weekday(0, 40), fresh = weekday(50, 55), r = Math.round;
const steps = [
  { name: "Question", q: "The canteen throws food away every day. What should the model answer?", options: ["How can we make the canteen better?", "How many lunches will we sell tomorrow?"], right: 1,
    yes: "One number, known by tomorrow evening, and the cook can act on it.", no: "Nobody could check an answer to that. A model needs something you can measure." },
  { name: "Data", q: "Which records should it learn from?", options: ["Weekday and lunches sold, for eight weeks", "The same, plus each day’s leftovers"], right: 0,
    yes: "Forty dots, one for each day. You know the weekday in advance, so you can use it.", no: "Leftovers are only known after lunch. The model would look brilliant in testing and be useless in the morning. This is called data leakage." },
  { name: "Model", q: "Which model should you try first?", options: ["The biggest neural network you can run", "The average for each weekday"], right: 1,
    yes: "The blue line. Simple, quick, and easy to explain to the cook. Anything fancier now has something to beat.", no: "With forty days of data it would mostly memorize them. Start simple, so you know if more effort helps." },
  { name: "Check", q: "How do you find out if it works?", options: ["Test it on two new weeks it hasn’t seen", "Test it on the eight weeks it learned from"], right: 0,
    yes: `The orange lines are its misses on new days: about ${r(typicalMiss(old, 40, 50))} lunches. That is an honest score.`, no: "That is like handing out the exam with the answers. It says nothing about tomorrow." },
  { name: "Use", q: "It’s running. Then a new term starts and more students arrive. What now?", options: ["Leave it alone, it passed the test", "Watch its misses and train it again"], right: 1,
    yes: `The old line was missing by about ${r(typicalMiss(old, 50, 55))} lunches. Trained on the first new week, the green line misses by about ${r(typicalMiss(fresh, 55, 60))}. Projects are never finished, only looked after.`, no: "The world changed and the model didn’t. It would run out of food every day." },
];

export function Canteen() {
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState<number | null>(null);
  const step = steps[at], ok = pick === step.right, got = at + (ok ? 1 : 0);
  const shown = got < 2 ? 0 : got < 4 ? 40 : at === 4 ? 60 : 50;
  const path = (s: Scale, m: number[], a: number, b: number) => Array.from({ length: b - a }, (_, i) => `${i ? "L" : "M"}${s.x(a + i).toFixed(1)} ${s.y(m[(a + i) % 5]).toFixed(1)}`).join("");
  const known = shown || 40;
  return (
    <figure className="panel canteen">
      <ol className="trail">{steps.map((s, i) => <li key={s.name} className={i < got ? "on" : i === at ? "now" : ""} aria-current={i === at ? "step" : undefined}>{s.name}</li>)}</ol>
      <div className="case">
        <Plot label={`Lunches sold each day. ${shown} days shown.`} height={380} x={[-1, 60]} y={[0, 260]} xt={[0, 10, 20, 30, 40, 50]} fx={(d) => `Week ${d / 5 + 1}`} yt={[0, 100, 200]} fy={String} left={36} yName="Lunches sold">
          {(s) => <>
            {got >= 4 && <rect className="known" x={s.x(39.5)} y={s.t} width={s.x(49.5) - s.x(39.5)} height={s.b - s.t} />}
            {got >= 3 && lunches.slice(40, shown).map((n, i) => { const d = 40 + i, m = got === 5 && d >= 55 ? fresh : old; return <line key={d} className="miss" x1={s.x(d)} x2={s.x(d)} y1={s.y(n)} y2={s.y(m[d % 5])} />; })}
            {got >= 3 && <path className="line thin" d={path(s, old, 0, got === 5 ? 55 : known)} />}
            {got === 5 && <path className="line-best thin" d={path(s, fresh, 55, 60)} />}
            {lunches.slice(0, shown).map((n, d) => <circle key={d} className="day" cx={s.x(d)} cy={s.y(n)} r={4} style={{ animationDelay: `${d < 40 ? d * 12 : (d % 10) * 40}ms` }} />)}
            {!shown && <text className="note" x={(s.l + s.r) / 2} y={(s.t + s.b) / 2} textAnchor="middle">{got ? "Tomorrow: how many?" : "What are we trying to find out?"}</text>}
          </>}
        </Plot>
        <div className="case-text">
          <fieldset className="ask">
            <legend>{step.q}</legend>
            {step.options.map((o, i) => <button key={o} disabled={ok} className={pick === i ? (ok ? "right" : "wrong") : ""} onClick={() => setPick(i)}>{o}</button>)}
          </fieldset>
          <div aria-live="polite">{pick !== null && <div className="answer" key={pick}><p><strong>{ok ? "Good choice. " : "Try the other one. "}</strong>{ok ? step.yes : step.no}</p></div>}</div>
          <div className="row">
            {at < 4 ? <button className="btn" disabled={!ok} onClick={() => { setAt(at + 1); setPick(null); }}>Next: {steps[at + 1].name.toLowerCase()}</button>
              : <button className="btn quiet" disabled={!ok} onClick={() => { setAt(0); setPick(null); }}>Start over</button>}
          </div>
        </div>
      </div>
    </figure>
  );
}
