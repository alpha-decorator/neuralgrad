"use client";
import { useEffect, useState } from "react";
import { Handle } from "../Plot";
import { Arrow, Guess, Plane, Play, Range, signed, useWon } from "../math/kit";
import { move, num, pair, px, type M, type V } from "./kit";

const at = (start: number, week: number): V => { const s = 200 + (start - 200) * 0.7 ** week; return [s, 300 - s]; };
/** The same matrix week after week. Every start ends in the same place. */
export function Weeks() {
  const [guess, setGuess] = useState<number | null>(null), [start, setStart] = useState(300), [week, setWeek] = useState(0), [done, setDone] = useState<number[]>([]), [won, reset] = useWon(done.length > 1), now = at(start, week);
  const go = (n: number) => { const w = week + n; setWeek(w); if (w >= 20 && start !== 200 && !done.includes(start)) setDone([...done, start]); };
  return (
    <Play task="Let the weeks go by until the numbers stop changing. Then try a very different start." won={won} again={() => { setGuess(null); setStart(300); setWeek(0); setDone([]); reset(); }}
      tip={guess === null ? "Each week, 10% of the Station’s people leave it, and 20% of the new stand’s people come back." : start === 200 ? "This start is already the end. Choose one that is far away from it." : done.includes(start) ? `The numbers no longer change.${done.length === 1 && guess !== null ? ` Your guess was ${num(guess, 0)}.` : ""} Now move the slider to a very different start.` : week ? "Go on until nothing changes any more. That takes about 20 weeks." : "Now let the first week go by."}
      win={<><strong>Every start ends at 200 and 100.</strong> The arrow turns each week, but only until it reaches one special direction. There, the matrix no longer turns it.</>}
      live={[["Week", week], ["Station", Math.round(now[0])], ["New stand", Math.round(now[1])]]}>
      {guess === null && <Guess name="All 300 begin at the Station. How many will be there after many weeks?" onSet={setGuess} />}
      <Plane label="The customers of both stands as an arrow, week after week" x={[-38, 312]} y={[-26, 312]} step={50} marks={100} max={430} names={["", "new stand"]}>
        {(s) => <>
          <g className="axis"><text className="axis-name" x={s.x(190)} y={s.y(0) - 9} textAnchor="middle">Station</text></g>
          <line className="lab-way" x1={s.x(300)} y1={s.y(0)} x2={s.x(0)} y2={s.y(300)} />
          {Array.from({ length: Math.min(week, 30) }, (_, i) => { const p = px(s, at(start, i)); return <circle key={i} className="lab-was" cx={p[0]} cy={p[1]} r={4} />; })}
          <Arrow from={px(s, [0, 0])} to={px(s, now)} tone={week >= 20 ? "green" : "blue"} />
        </>}
      </Plane>
      <div className="lab-controls one"><Range name="At the Station in week 0" value={start} min={0} max={300} step={50} disabled={guess === null} onChange={(v) => { setStart(v); setWeek(0); }} /></div>
      <div className="row mid"><button className="btn" disabled={guess === null} onClick={() => go(1)}>Next week</button><button className="btn quiet" disabled={guess === null} onClick={() => go(10)}>10 weeks on</button></div>
    </Play>
  );
}

const A: M = [[3, 0], [1, 2]];
/** Turn an arrow until the matrix no longer turns it. */
export function StillArrows() {
  const [d, setD] = useState(75), w = (d * Math.PI) / 180, v: V = [2 * Math.cos(w), 2 * Math.sin(w)], u = move(A, v);
  const line = d % 180 === 0 ? 0 : d % 180 === 135 ? 135 : null, [found, setFound] = useState<number[]>([]), [won, reset] = useWon(found.length === 2);
  const angle = line === null ? Math.abs((((Math.atan2(u[1], u[0]) - w) * 180) / Math.PI + 540) % 360 - 180) : 0, stretch = d % 180 === 0 ? 3 : 2;
  const turn = (a: number) => { const t = (((Math.round(a / 15) * 15) % 360) + 360) % 360; setD(t); };
  // Passing by isn’t finding: the arrow has to rest for a moment.
  useEffect(() => { if (line === null || found.includes(line)) return; const id = setTimeout(() => setFound((f) => [...f, line]), 400); return () => clearTimeout(id); }, [line, found]);
  return (
    <Play task="Drag the blue arrow. The matrix works out the orange one. Find the directions in which both lie on the same line. There are two such lines." won={won} again={() => { setD(75); setFound([]); reset(); }}
      tip={found.length ? "One line is found. The other one isn’t at a right angle to it." : "Drag the tip of the blue arrow around the circle."}
      win={<><strong>Almost every arrow is turned.</strong> But along (1, 0) the matrix only stretches by 3, and along (1, −1) only by 2.</>}
      live={[["v", pair(v)], ["Av", pair(u)], line === null ? ["Turned by", `${Math.round(angle)}°`] : ["Not turned, stretched by", stretch]]}>
      <div className="lab-two">
        <Plane label="An arrow v and the arrow Av that the matrix makes from it" x={[-7, 7]} y={[-7, 7]} max={480}>
          {(s) => { const o = px(s, [0, 0]), p = px(s, v), q = px(s, u), n = Math.hypot(...u); return <>
            <circle className="lab-circle" cx={o[0]} cy={o[1]} r={s.x(2) - s.x(0)} />
            {found.map((l) => { const c = 12 * Math.cos((l * Math.PI) / 180), t = 12 * Math.sin((l * Math.PI) / 180); return <line key={l} className="line-best" clipPath={s.clip} x1={s.x(-c)} y1={s.y(-t)} x2={s.x(c)} y2={s.y(t)} />; })}
            <Arrow from={o} to={q} tone="orange" /><Arrow from={o} to={p} />
            <text className="lab-label" x={s.x(u[0] * (1 + 0.5 / n))} y={s.y(u[1] * (1 + 0.5 / n)) + 5} textAnchor="middle">Av</text>
            <Handle cx={p[0]} cy={p[1]} small label="Tip of v" value={d} min={0} max={345} text={`${d} degrees`} onDrag={(x, y) => turn((Math.atan2(s.iy(y), s.ix(x)) * 180) / Math.PI)} onKey={(dx, dy) => turn(d + (dy - dx) * 15)} />
          </>; }}
        </Plane>
        <div className="columns"><div className="column"><i>This matrix never changes</i><span className="pairs">{[3, 1, 0, 2].map((n, i) => <b key={i}>{signed(n)}</b>)}</span></div></div>
      </div>
    </Play>
  );
}
