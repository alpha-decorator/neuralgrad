"use client";
import { useState } from "react";
import { season } from "@/lib/season";
import { Plot } from "../Plot";
import { Play, Range, useWon } from "../math/kit";

const widths = [1, 2, 5, 10, 20, 40], tops = [7, 10, 20, 40, 60, 60];
/** All days of the season. The width of the bins decides whether the two hills can be seen. */
export function BinWidth() {
  const [at, setAt] = useState(5), w = widths[at], n = Math.ceil(160 / w), bars = Array.from({ length: n }, (_, i) => season.filter((v) => Math.floor(v / w) === i).length), [won, reset] = useWon(w === 5 || w === 10, true);
  return (
    <Play task="Change the width of the bins until you clearly see two hills." won={won} again={() => { setAt(5); reset(); }}
      tip={w > 10 ? "These bins are too wide. Different days fall into the same box, and the shape is lost." : w < 5 ? "These bins are too narrow. There are so many gaps that every day looks like a hill." : "Look at the bars between 35 and 45 cups."}
      win={<><strong>There are two hills, one around 25 cups and one around 52.</strong> With a width of 40, nobody would have noticed them. With a width of 1, they are hidden between many small bars.</>}
      live={[["Width of a bin", `${w} ${w === 1 ? "cup" : "cups"}`], ["Highest bar", `${Math.max(...bars)} days`], ["All bars together", `${season.length} days`]]}>
      <Plot label={`Histogram of the cups on 90 days, with bins of width ${w}`} height={320} left={34} x={[0, 160]} y={[0, tops[at]]} xt={[0, 20, 40, 60, 80, 100, 120, 140, 160]} yt={[0, tops[at] / 2, tops[at]]} fy={String} xName="Cups" yName="Days">
        {(s) => <>{bars.map((c, i) => c > 0 && <rect key={`${w}-${i}`} className="bar on" x={s.x(i * w) + 0.5} width={Math.max(1, s.x(w) - s.x(0) - 1)} y={s.y(c)} height={s.y(0) - s.y(c)} />)}<line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} /></>}
      </Plot>
      <div className="lab-controls one"><Range name="Width of a bin" shown={`${w} ${w === 1 ? "cup" : "cups"}`} value={at} min={0} max={5} onChange={setAt} /></div>
    </Play>
  );
}
