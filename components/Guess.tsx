"use client";
import { useState } from "react";
import { houses, X } from "@/lib/data";
import { at, ols } from "@/lib/stats";
import { clamp, curve, Dots, Handle, money, Plot, useEased } from "./Plot";

const best = ols(houses), size = 1700, answer = at(best, size);
const Y: [number, number] = [0, 600];

export function Guess() {
  const [guess, setGuess] = useState(120);
  const [touched, setTouched] = useState(false);
  const [done, setDone] = useState(false);
  const [reveal] = useEased([done ? 1 : 0], false, 900);
  const set = (v: number) => { if (!done) { setGuess(clamp(v, 10, 590)); setTouched(true); } };
  const off = Math.abs(Math.round(guess) - Math.round(answer));

  return (
    <figure className="stage">
      <Plot label="House prices by size, with your guess for a 1,700 square foot house" height={320} x={X} y={Y}
        xt={[500, 1000, 1500, 2000, 2500]} yt={[0, 200, 400, 600]} xName="Size, sq ft" yName="Sale price" hover={houses} onTap={(_, y) => set(y)}>
        {(s) => <>
          <line className="guide" x1={s.x(size)} x2={s.x(size)} y1={s.t} y2={s.b} />
          {reveal > 0 && <path className="line-best" clipPath={s.clip} d={curve(s, (x) => at(best, x), [X[0], X[0] + (X[1] - X[0]) * reveal], 2)} />}
          <Dots pts={houses} s={s} />
          {done && reveal > 0.6 && <>
            <line className="miss" x1={s.x(size)} x2={s.x(size)} y1={s.y(guess)} y2={s.y(answer)} />
            <circle className="mark-best" cx={s.x(size)} cy={s.y(answer)} r={7} />
          </>}
          {done
            ? <circle className="mark-guess" cx={s.x(size)} cy={s.y(guess)} r={9} />
            : <Handle cx={s.x(size)} cy={s.y(guess)} label="Your price guess for the 1,700 square foot house" value={guess} min={10} max={590} text={money(guess)}
                onDrag={(_, py) => set(s.iy(py))} onKey={(dx, dy) => set(guess + (dx + dy) * 5)} />}
          <text className="note" x={s.x(size) + (done ? 0 : 32)} textAnchor={done ? "middle" : "start"} y={clamp(s.y(guess) + (done ? (guess >= answer ? -18 : 30) : 5), s.t + 14, s.b - 8)}>
            {done ? `You: ${money(guess)}` : touched ? money(guess) : "Drag me up"}
          </text>
        </>}
      </Plot>
      <figcaption className="panel-foot">
        <p aria-live="polite">
          {done
            ? <>The best line through these houses says <strong>{money(answer)}</strong>. {off <= 15
                ? "You were almost exactly on it. You just did linear regression by eye."
                : `You were ${money(off)} away. Your eye was already looking for a line.`}</>
            : <>This house is 1,700 sq ft. <strong>What would it sell for?</strong></>}
        </p>
        {done
          ? <button className="btn quiet" onClick={() => { setDone(false); setTouched(false); setGuess(120); }}>Guess again</button>
          : <button className="btn" disabled={!touched} onClick={() => setDone(true)}>Check my guess</button>}
      </figcaption>
    </figure>
  );
}
