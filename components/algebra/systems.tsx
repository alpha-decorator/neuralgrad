"use client";
import { useState } from "react";
import { Arrow, Guess, Plane, Play, Range, useWon } from "../math/kit";
import { Line, num, px, type V } from "./kit";

const label = (s: { x: (v: number) => number; y: (v: number) => number }, x: number, y: number, t: string, anchor: "start" | "end" = "start") => <text className="lab-label" x={s.x(x)} y={s.y(y)} textAnchor={anchor}>{t}</text>;
/** The same system twice: as two lines that cross, and as two arrows that reach a target. */
export function TwoPictures() {
  const [x, setX] = useState(1), [y, setY] = useState(0), g = 2 * x + y, c = x + y, there = x === 3 && y === 2, [won, reset] = useWon(there);
  return (
    <Play task="Fill the pot. Watch both pictures while you move the sliders." won={won} again={() => { setX(1); setY(0); reset(); }}
      tip={g === 8 ? "The ginger is right. Now the cardamom." : c === 5 ? "The cardamom is right. Now the ginger." : "The pot should hold 8 grams of ginger and 5 grams of cardamom."}
      win={<><strong>Both pictures show the same answer, 3 and 2.</strong> In the first one, the dot has reached the crossing. In the second one, the arrows have reached the target.</>}
      live={[["Ginger in the pot", `2 · ${x} + ${y} = ${g} g`], ["Cardamom in the pot", `${x} + ${y} = ${c} g`]]}>
      <div className="lab-two even low">
        <div><p className="lab-name">Rows: one line for each spice</p>
          <Plane label="The two equations as lines, and a dot for the spoons" x={[-1, 9]} y={[-1, 9]} names={["red spoons", "blue spoons"]}>
            {(s) => <><Line s={s} of={[2, 1, 8]} className={g === 8 ? "line-best" : "lab-ink"} /><Line s={s} of={[1, 1, 5]} className={c === 5 ? "line-best" : "lab-ink"} />
              {label(s, 1.3, 6.2, "ginger")}{label(s, 4, 1.7, "cardamom")}<circle className="mark-data lab-dot" cx={s.x(x)} cy={s.y(y)} r={8} /></>}
          </Plane></div>
        <div><p className="lab-name">Columns: one arrow for each tin</p>
          <Plane label="The content of the spoons as two arrows, and a target" x={[-1, 16]} y={[-1, 11]} names={["ginger", "cardamom"]}>
            {(s) => { const a: V = [2 * x, x]; return <><circle className={there ? "ring there" : "ring"} cx={s.x(8)} cy={s.y(5)} r={12} /><Arrow from={px(s, [0, 0])} to={px(s, a)} /><Arrow from={px(s, a)} to={px(s, [g, c])} tone="ink" /></>; }}
          </Plane></div>
      </div>
      <div className="lab-controls"><Range name="Red spoons (x)" value={x} min={0} max={5} onChange={setX} /><Range name="Blue spoons (y)" value={y} min={0} max={5} onChange={setY} /></div>
    </Play>
  );
}

/** “0.5x − 0.5y = 0.5” */
const equation = (a: number, b: number, c: number) => {
  const part = (k: number, v: string) => `${Math.abs(k) === 1 ? "" : num(Math.abs(k))}${v}`;
  return `${a ? `${a < 0 ? "−" : ""}${part(a, "x")}${b ? (b < 0 ? " − " : " + ") : ""}` : b < 0 ? "−" : ""}${b ? part(b, "y") : ""} = ${num(c)}`;
};
/** Subtracting one equation from the other turns its line around the crossing. */
export function TurnLine() {
  const [guess, setGuess] = useState<number | null>(null), [m, setM] = useState(0), a = 2 - m, b = 1 - m, c = 8 - 5 * m, [won, reset] = useWon(guess !== null && m === 2, true);
  return (
    <Play task="Take away the first equation until the second one has no x." won={won} again={() => { setGuess(null); setM(0); reset(); }}
      tip={guess === null ? "Look at the numbers in front of x, and then write down your guess." : m === 1 ? "Now y has disappeared instead, and the line stands upright. Go on." : `Your guess was ${num(guess)}. Move the slider and watch the blue line.`}
      win={<><strong>The line turned, but it always went through (3, 2).</strong> Without the x, it lies flat and tells you y at once. Row operations change the equations, and not the solution.{guess !== null && guess !== 2 && ` Your guess was ${num(guess)}. It takes 2, because the second equation has 2x and the first has one x.`}</>}
      live={[["First equation", "x + y = 5"], ["Second equation", equation(a, b, c)], ["Crossing", "(3, 2)"]]}>
      {guess === null && <Guess name="Which multiple of the first equation makes the x in the second one disappear?" onSet={setGuess} />}
      <Plane label="Two lines that cross at (3, 2)" x={[-1, 9]} y={[-1, 9]} max={460}>
        {(s) => <><Line s={s} of={[1, 1, 5]} className="lab-way" /><Line s={s} of={[a, b, c]} className={m === 2 ? "line-best" : "line"} /><circle className="mark-data" cx={s.x(3)} cy={s.y(2)} r={7} /></>}
      </Plane>
      <div className="lab-controls one"><Range name="Take away m times the first equation" shown={num(m)} value={m} min={-1} max={3} step={0.5} disabled={guess === null} onChange={setM} /></div>
    </Play>
  );
}
