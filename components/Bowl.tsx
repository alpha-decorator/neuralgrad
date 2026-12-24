"use client";
import { useState } from "react";
import { houses, X } from "@/lib/data";
import { at, ols, sse } from "@/lib/stats";
import { clamp, curve, Dots, Plot, useEased } from "./Plot";

const best = ols(houses);
const mx = houses.reduce((s, p) => s + p.x, 0) / houses.length, my = at(best, mx);
const lineFor = (b: number) => ({ b, a: my - b * mx });
const cost = (dollars: number) => sse(houses, lineFor(dollars / 1000)) / houses.length;
const B: [number, number] = [0, 320], top = cost(0) * 1.12, target = Math.round(best.b * 1000);

export function Bowl() {
  const [slope, setSlope] = useState(30);
  const [live, setLive] = useState(true);
  const [seen, setSeen] = useState<[number, number]>([10, 50]);
  const [v] = useEased([slope], live, 1100);
  const go = (n: number, isLive: boolean) => {
    setLive(isLive); setSlope(n);
    setSeen(([a, b]) => [Math.min(a, n), Math.max(b, n)]);
  };
  const line = lineFor(v / 1000);
  const found = Math.abs(slope - target) <= 2;

  return (
    <figure className="panel">
      <div className="pair">
        <div>
          <h3>The line</h3>
          <Plot label="The line turning around the average house" height={300} x={X} y={[0, 600]} xt={[500, 1000, 1500, 2000, 2500]} yt={[0, 300, 600]} xName="Size, sq ft" yName="Sale price">
            {(s) => <>
              <g clipPath={s.clip}>
                {houses.map((p, i) => <line key={i} className="miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y(at(line, p.x))} />)}
                <path className="line" d={curve(s, (x) => at(line, x), X, 1)} />
              </g>
              <Dots pts={houses} s={s} />
            </>}
          </Plot>
        </div>
        <div>
          <h3>Its loss <span>L = {Math.round(cost(v)).toLocaleString("en-US")}</span></h3>
          <Plot label="Loss for every slope tried so far" height={300} x={B} y={[0, top]} xt={[0, 100, 200, 300]} fx={(n) => `$${n}`} left={12} xName="Slope m, $ per sq ft">
            {(s) => <>
              <line className="floor" x1={s.l} x2={s.r} y1={s.b} y2={s.b} />
              <path className="bowl" clipPath={s.clip} d={curve(s, cost, seen)} />
              <line className="miss" x1={s.x(v)} x2={s.x(v)} y1={s.b} y2={s.y(cost(v))} />
              <circle className="mark-line" cx={s.x(v)} cy={s.y(cost(v))} r={8} />
            </>}
          </Plot>
        </div>
      </div>
      <div className="slider">
        <label htmlFor="slope">Slope m <strong>${slope} per sq ft</strong></label>
        <input id="slope" type="range" min={B[0]} max={B[1]} value={slope} onChange={(e) => go(+e.target.value, true)}
          style={{ "--fill": `${clamp((slope / B[1]) * 100, 0, 100)}%` } as React.CSSProperties} />
      </div>
      <figcaption className="panel-foot">
        <p aria-live="polite">{found
          ? <><strong>That’s the bottom.</strong> Turn the line either way and the loss goes up.</>
          : "Move the slope and trace out the curve. Where is the lowest point?"}</p>
        <button className="btn quiet" onClick={() => go(target, false)}>Take me to the bottom</button>
      </figcaption>
    </figure>
  );
}
