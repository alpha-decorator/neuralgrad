"use client";
import { useState } from "react";
import { clamp, Handle, Plot } from "../Plot";
import { Plane, Play, useWon } from "../math/kit";
import { Line, pair, px, same, type V } from "./kit";

/** Different places with the same line in the notebook. */
export function SameHeight() {
  const [p, setP] = useState<V>([3, 2]), [seen, setSeen] = useState<V[]>([]), h = p[0] + p[1], of = (n: number) => seen.filter((v) => v[0] + v[1] === n), four = of(4), zero = of(0);
  const [won, reset] = useWon(four.length >= 4 && zero.length >= 4);
  const go = (x: number, y: number) => { const v: V = [clamp(Math.round(x), -5, 5) + 0, clamp(Math.round(y), -5, 5) + 0], n = v[0] + v[1]; if (same(v, p)) return; setP(v); if ((n === 4 || n === 0) && !seen.some((q) => same(q, v))) setSeen([...seen, v]); };
  return (
    <Play task="Find four places that are written down as (4, 8). Then find four that are written down as (0, 0)." won={won} again={() => { setP([3, 2]); setSeen([]); reset(); }}
      tip={four.length < 4 ? "Drag the blue point through the town. Each block to the east or to the north rises by 1 meter." : "Now the places with the height 0. You may also go to the west and to the south."}
      win={<><strong>Both sets are lines, and they are parallel.</strong> If you walk along them, your height never changes, and the notebook notices nothing.</>}
      live={[["Place", pair(p)], ["Notebook", pair([h, 2 * h])], ["Found with (4, 8)", Math.min(4, four.length) + " of 4"], ["Found with (0, 0)", Math.min(4, zero.length) + " of 4"]]}>
      <div className="lab-two even">
        <div><p className="lab-name">The town</p>
          <Plane label="The town as a map, with a place to move" x={[-5.4, 5.4]} y={[-5.4, 5.4]} max={420} names={["east", "north"]}>
            {(s) => <>
              {four.length >= 4 && <Line s={s} of={[1, 1, 4]} className="lab-marker" />}{zero.length >= 4 && <Line s={s} of={[1, 1, 0]} className="line-best" />}
              {seen.map((v) => { const q = px(s, v); return <circle key={v.join()} className={v[0] + v[1] ? "mark-error" : "mark-best"} cx={q[0]} cy={q[1]} r={6} />; })}
              <Handle cx={s.x(p[0])} cy={s.y(p[1])} label="Place in the town" value={p[0]} min={-5} max={5} text={pair(p)} onDrag={(x, y) => go(s.ix(x), s.iy(y))} onKey={(dx, dy) => go(p[0] + dx, p[1] + dy)} />
            </>}
          </Plane></div>
        <div><p className="lab-name">The notebook</p>
          <Plot label="The line in the notebook that belongs to the place" height={330} left={40} x={[-11, 11]} y={[-22, 22]} xt={[-10, -5, 0, 5, 10]} yt={[-20, -10, 0, 10, 20]} fx={minus} fy={minus} xName="Meters" yName="Half meters">
            {(s) => <><line className="lab-way" x1={s.x(-10)} y1={s.y(-20)} x2={s.x(10)} y2={s.y(20)} /><circle className="mark-data lab-dot" cx={s.x(h)} cy={s.y(2 * h)} r={9} /></>}
          </Plot></div>
      </div>
    </Play>
  );
}
const minus = (v: number) => (v < 0 ? `−${-v}` : `${v}`);
