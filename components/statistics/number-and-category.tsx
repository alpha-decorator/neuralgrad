"use client";
import { useEffect, useState } from "react";
import { Plot } from "../Plot";
import { Play, Range, useWon } from "../math/kit";
import { num } from "../algebra/kit";

/** Four days whose squares have the mean 1, so that the spread of a group is exactly the number on the slider. */
const pattern = [-1.3416, -0.4472, 0.4472, 1.3416];
/** Only the distance compared with the spread counts. */
export function TwoGroups() {
  const [gap, setGap] = useState(24), [w, setW] = useState(4), [got, setGot] = useState<string[]>([]), all = Math.sqrt(gap * gap / 4 + w * w), r = -gap / 2 / all, hit = Math.abs(r + 0.6) < 1e-9, key = `${gap} and ${w}`, [won, reset] = useWon(got.length >= 2);
  useEffect(() => { if (!hit) return; const id = setTimeout(() => setGot((o) => (o.includes(key) ? o : [...o, key])), 500); return () => clearTimeout(id); }, [hit, key]);
  return (
    <Play task="Find two different settings with a correlation of exactly −0.6." won={won} again={() => { setGap(24); setW(4); setGot([]); reset(); }}
      tip={got.length === 1 && hit ? "This is one. Now change both sliders, and find another one." : r < -0.6 ? "The groups are separated too clearly. Bring them closer, or make them wider." : r > -0.6 ? "The groups overlap too much." : "Stay here for a moment."}
      win={<><strong>A distance of 12 with a spread of 8 gives the same as 24 with 16.</strong> If the distance and the spread grow by the same factor, the correlation doesn’t change. Only their relation to each other counts.</>}
      live={[["Correlation", num(r)], ["Spread of all days", num(all, 1)], ["Settings found", `${Math.min(got.length, 2)} of 2`]]}>
      <Plot label="Four dry and four rainy days on a scale of cups" height={230} left={56} x={[0, 100]} y={[-0.6, 1.6]} xt={[0, 20, 40, 60, 80, 100]} yt={[0, 1]} fy={(v) => (v ? "Dry" : "Rainy")} xName="Cups">
        {(s) => <>{[0, 1].map((g) => { const m = 50 + (g ? gap / 2 : -gap / 2); return <g key={g}><line className="lab-tangent" x1={s.x(m)} x2={s.x(m)} y1={s.y(g) - 26} y2={s.y(g) + 26} style={{ stroke: "var(--blue)" }} />{pattern.map((p) => <circle key={p} className="mark-data" cx={s.x(m + p * w)} cy={s.y(g)} r={7} />)}</g>; })}</>}
      </Plot>
      <div className="lab-controls"><Range name="Distance of the two means" shown={`${gap} cups`} value={gap} min={0} max={48} step={6} onChange={setGap} /><Range name="Spread inside each group" shown={`${w} cups`} value={w} min={4} max={16} step={4} onChange={setW} /></div>
    </Play>
  );
}
