"use client";
import { useState } from "react";
import { clamp, Handle, Plot } from "../Plot";
import { Arrow, Plane, Play, useWon } from "../math/kit";
import { dot, Line, num, pair, px, times, type V } from "./kit";

const stand: V = [3, 4], way: V = [2, 1];
/** The shortest cable meets the line at a right angle. */
export function ShortCable() {
  const [c, setC] = useState(0.5), p = times(c, way), e: V = [stand[0] - p[0], stand[1] - p[1]], there = c === 2, [won, reset] = useWon(there, true);
  const go = (v: number) => setC(clamp(Math.round(v * 4) / 4, 0, 3) + 0);
  return (
    <Play task="Slide the blue point until the cable is as short as possible. Watch the last number." won={won} again={() => { setC(0.5); reset(); }}
      tip="Drag the blue point along the power line. One step is 100 meters."
      win={<><strong>The shortest cable starts at (4, 2).</strong> It is 2.24 long, and it meets the line at a right angle. Exactly there, the dot product is 0.</>}
      live={[["Point on the line", pair(p)], ["Cable", pair(e)], ["Length", Math.hypot(...e).toFixed(2)], ["Cable · (2, 1)", num(dot(e, way))]]}>
      <Plane label="A power line, a stand and the cable between them" x={[-1, 7]} y={[-1, 6]} marks={1} max={560}>
        {(s) => { const a = px(s, p), b = px(s, stand), u = (s.x(1) - s.x(0)) * 0.32, n = Math.sqrt(5), r = (x: number, y: number) => `${a[0] + u * x} ${a[1] - u * y}`; return <>
          <Line s={s} of={[1, -2, 0]} className="lab-ink" />
          {there && <path className="lab-angle" d={`M${r(2 / n, 1 / n)}L${r(1 / n, 3 / n)}L${r(-1 / n, 2 / n)}`} />}
          <Arrow from={a} to={b} tone={there ? "green" : "orange"} />
          <circle className="mark-data" cx={b[0]} cy={b[1]} r={8} /><text className="lab-label" x={b[0]} y={b[1] - 15} textAnchor="middle">stand</text><text className="lab-label" x={s.x(5.9)} y={s.y(2.8) + 34} textAnchor="middle">power line</text>
          <Handle cx={a[0]} cy={a[1]} label="Point on the power line" value={c} min={0} max={3} text={pair(p)} onDrag={(x, y) => go(dot([s.ix(x), s.iy(y)], way) / 5)} onKey={(dx, dy) => go(c + (dx + dy) / 4)} />
        </>; }}
      </Plane>
    </Play>
  );
}

const sales = [2, 1, 6];
/** The best line makes the list of errors perpendicular to both columns. */
export function BalanceErrors() {
  const [l, setL] = useState(4), [r, setR] = useState(4), f = (x: number) => l + ((r - l) * x) / 2, e = sales.map((y, x) => y - f(x)), one = e[0] + e[1] + e[2], two = e[1] + 2 * e[2], sum = e.reduce((a, v) => a + v * v, 0), [won, reset] = useWon(one === 0 && two === 0);
  const half = (v: number) => clamp(Math.round(v * 2) / 2, 0, 7), list = e.map((v) => num(v)).join(", ");
  return (
    <Play task="Move the two ends until both dot products are 0. Then look at the sum of the squares, and try to make it smaller." won={won} again={() => { setL(4); setR(4); reset(); }}
      tip={one === 0 ? "The errors add up to 0. Now the second dot product." : two === 0 ? "The second dot product is 0. Now the first one." : "Drag the two ends of the line up and down. An orange bar is an error, the dot minus the line."}
      win={<><strong>Both dot products are 0, and the sum of the squares is 6.</strong> No other line has a smaller sum. The error is perpendicular to both columns.</>}
      live={[["Errors e", list], ["e · (1, 1, 1)", num(one)], ["e · (0, 1, 2)", num(two)], ["Sum of the squares", num(sum)]]}>
      <Plot label="Crates sold in three weeks, and a line with its errors" height={340} left={40} x={[-0.45, 2.3]} y={[-1, 7.4]} xt={[0, 1, 2]} yt={[0, 2, 4, 6]} fy={String} xName="Week" yName="Crates">
        {(s) => <>
          {e.map((v, x) => v !== 0 && <g key={x}><line className="lab-len orange" x1={s.x(x)} x2={s.x(x)} y1={s.y(sales[x])} y2={s.y(f(x))} /><text className="lab-label" x={s.x(x) + (x === 1 ? 14 : -14)} y={(s.y(sales[x]) + s.y(f(x))) / 2 + 5} textAnchor={x === 1 ? "start" : "end"}>{num(v)}</text></g>)}
          <line className={one === 0 && two === 0 ? "line-best" : "line"} x1={s.x(-0.45)} y1={s.y(f(-0.45))} x2={s.x(2.3)} y2={s.y(f(2.3))} clipPath={s.clip} />
          {sales.map((y, x) => <circle key={x} className="mark-data" cx={s.x(x)} cy={s.y(y)} r={8} />)}
          <Handle cx={s.x(0)} cy={s.y(l)} label="Left end of the line" value={l} min={0} max={7} text={`${l} crates in week 0`} onDrag={(_, y) => setL(half(s.iy(y)))} onKey={(dx, dy) => setL(half(l + (dx + dy) / 2))} />
          <Handle cx={s.x(2)} cy={s.y(r)} label="Right end of the line" value={r} min={0} max={7} text={`${r} crates in week 2`} onDrag={(_, y) => setR(half(s.iy(y)))} onKey={(dx, dy) => setR(half(r + (dx + dy) / 2))} />
        </>}
      </Plot>
    </Play>
  );
}
