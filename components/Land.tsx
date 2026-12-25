"use client";
import { useEffect, useRef, useState } from "react";
import { land, landLine } from "@/lib/play";
import { at } from "@/lib/stats";
import { curve, money, Plot, sqft, useEased } from "./Plot";

const FT = 3.6, last = land.length;

/** A plot of land grows, and so does its price. Then the learner takes over. */
export function Land() {
  const box = useRef<HTMLElement>(null);
  const [n, setN] = useState(0);
  const [on, setOn] = useState(false);
  const [size, setSize] = useState(1800);
  const done = n >= last;
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setN(last); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setOn(true); io.disconnect(); } }, { threshold: 0.5 });
    io.observe(box.current!);
    return () => io.disconnect();
  }, []);
  useEffect(() => {
    if (!on || done) return;
    const id = setTimeout(() => setN(n + 1), n ? 900 : 1300);
    return () => clearTimeout(id);
  }, [on, n, done]);

  const area = done ? size : land[n].x, price = done ? at(landLine, size) : land[n].y;
  const [a, p] = useEased([area, price], done && size !== 1800, 600);
  const side = Math.sqrt(a) * FT, ft = Math.round(Math.sqrt(a));
  return (
    <figure className="panel small land" ref={box}>
      <div className="land-body">
        <svg className="ground" viewBox="0 0 250 262" role="img" aria-label={`A square plot of ${sqft(area)}, ${money(price)}`}>
          <defs><pattern id="ten-feet" width={FT * 10} height={FT * 10} patternUnits="userSpaceOnUse" x={6} y={228}><path d={`M${FT * 10} 0H0V${FT * 10}`} /></pattern></defs>
          <rect className="grass" x={6} y={228 - side} width={side} height={side} />
          <rect fill="url(#ten-feet)" x={6} y={228 - side} width={side} height={side} />
          <rect className="fence" x={6} y={228 - side} width={side} height={side} />
          {[[6, 228], [6 + side, 228], [6, 228 - side], [6 + side, 228 - side]].map(([x, y], i) => <circle key={i} className="stake" cx={x} cy={y} r={4} />)}
          <text className="price" x={6 + side / 2} y={228 - side / 2 + 8} textAnchor="middle">{money(p)}</text>
          <text x={6 + side / 2} y={250} textAnchor="middle">{ft} ft</text>
          <text x={14 + side} y={228 - side / 2 + 5}>{ft} ft</text>
        </svg>
        <Plot label="Price of each plot by its size" height={290} x={[0, 3200]} y={[0, 320]} xt={[0, 500, 1000, 1500, 2000, 2500, 3000]} yt={[0, 100, 200, 300]} xName="Size of plot, sq ft" yName="Price">
          {(s) => <>
            {done && <path className="line draw" pathLength={1} d={curve(s, (x) => at(landLine, x), [0, 3200], 1)} />}
            <path className="drop" d={`M${s.x(a)} ${s.b}V${s.y(p)}H${s.l}`} />
            {land.slice(0, n + (on || done ? 1 : 0)).map((q, i) => <circle key={i} className="sold" cx={s.x(q.x)} cy={s.y(q.y)} r={5.5} />)}
            {done && <circle className="mark-line" cx={s.x(a)} cy={s.y(p)} r={9} />}
          </>}
        </Plot>
      </div>
      <div className="land-foot">
        {done ? <div className="slider">
          <label htmlFor="land-size">{sqft(size)} <strong>about {money(price)}</strong></label>
          <input id="land-size" type="range" min={400} max={3000} step={20} value={size} aria-valuetext={`${sqft(size)}, about ${money(price)}`} onChange={(e) => setSize(+e.target.value)} style={{ "--fill": `${(size - 400) / 26}%` } as React.CSSProperties} />
        </div> : <p>{sqft(area)} sold for <strong>{money(land[n].y)}</strong></p>}
        <div className="panel-foot">
          <p aria-live="polite">{done ? <>The line sums up ten sales. <strong>Now you choose a size.</strong> No plot like yours has to exist.</> : "Each plot that sells leaves a dot. Watch where they go."}</p>
          {done && <button className="btn quiet" onClick={() => { setSize(1800); setN(0); setOn(true); }}>Play again</button>}
        </div>
      </div>
    </figure>
  );
}
