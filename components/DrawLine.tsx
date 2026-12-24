"use client";
import { useState } from "react";
import type { Formulas } from "@/lib/formulas";
import { houses, X } from "@/lib/data";
import { at, ols, rmse, sse, type Line } from "@/lib/stats";
import { clamp, curve, Dots, Handle, money, Plot, useEased } from "./Plot";
import { Tex } from "./Tex";

const best = ols(houses), least = sse(houses, best);
const Y: [number, number] = [0, 600], xa = 560, xb = 2640;

export function DrawLine({ f }: { f: Pick<Formulas, "line" | "residual"> }) {
  const [ends, setEnds] = useState([330, 270]);
  const [live, setLive] = useState(false);
  const [squares, setSquares] = useState(false);
  const shown = useEased(ends, live);
  const line: Line = { b: (shown[1] - shown[0]) / (xb - xa), a: shown[0] - (xa * (shown[1] - shown[0])) / (xb - xa) };
  const ratio = sse(houses, line) / least;
  const set = (i: number, v: number) => setEnds((e) => e.map((q, j) => (j === i ? clamp(v, 0, 600) : q)));
  const perFoot = Math.round(line.b * 1000);

  return (
    <figure className="panel bench">
      <div>
        <Plot label="Drag either end of the line to fit the houses" height={500} x={X} y={Y} xt={[500, 1000, 1500, 2000, 2500]} yt={[0, 200, 400, 600]}
          xName="Size x, sq ft" yName="Sale price y" hover={live ? undefined : houses}>
          {(s) => <>
            <g clipPath={s.clip}>
              {houses.map((p, i) => {
                const y1 = s.y(p.y), y2 = s.y(at(line, p.x)), d = Math.abs(y1 - y2);
                return <g key={i}>
                  {squares && <rect className="square" x={line.b >= 0 === y1 < y2 ? s.x(p.x) - d : s.x(p.x)} y={Math.min(y1, y2)} width={d} height={d} />}
                  <line className="miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={y1} y2={y2} />
                </g>;
              })}
              <path className="line" d={curve(s, (x) => at(line, x), X, 1)} />
            </g>
            <Dots pts={houses} s={s} />
            {[xa, xb].map((x, i) => (
              <Handle key={x} cx={s.x(x)} cy={s.y(shown[i])} label={i ? "Right end of the line" : "Left end of the line"} value={ends[i]} min={0} max={600} text={money(ends[i])}
                onActive={setLive} onDrag={(_, py) => set(i, s.iy(py))} onKey={(dx, dy) => set(i, ends[i] + (dx + dy) * 4)} />
            ))}
          </>}
        </Plot>
        <div className="panel-foot">
          <label className="switch"><input type="checkbox" checked={squares} onChange={(e) => setSquares(e.target.checked)} /><i aria-hidden />Show squared errors</label>
          <button className="btn" onClick={() => setEnds([at(best, xa), at(best, xb)])}>Show the best line</button>
        </div>
      </div>
      <div className="rail">
        <section>
          <h3>Your line</h3>
          <Tex html={f.line} />
          <dl className="values">
            <div><dt>b, where it starts</dt><dd>{money(line.a)}</dd></div>
            <div><dt>m, the slope</dt><dd>{perFoot < 0 ? "−" : ""}${Math.abs(perFoot)} per sq ft</dd></div>
          </dl>
        </section>
        <section>
          <h3>Each miss</h3>
          <Tex html={f.residual} />
          <p>The orange lines are <strong>residuals</strong>: real price minus the price your line predicts.</p>
        </section>
        <section className="readout">
          <h3>Typical miss</h3>
          <strong>{money(rmse(houses, line))}</strong>
          <p>{ratio < 1.005 ? "That’s the best any straight line can do." : `Squared loss is ${ratio.toFixed(ratio < 10 ? 2 : 0)} times the lowest possible.`}</p>
        </section>
      </div>
    </figure>
  );
}
