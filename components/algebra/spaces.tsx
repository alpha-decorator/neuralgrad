"use client";
import { useEffect, useMemo, useState } from "react";
import { Arrow, Plane, Play, useWon } from "../math/kit";
import { add, Cols, det, dot, Grid, pair, px, same, solve, Tip, times, type M, type V } from "./kit";

const rings: V[] = [[1, 4], [4, 1], [-3, -2]], whole = (v: number) => Math.abs(v * 2 - Math.round(v * 2)) < 1e-6;
/** Can the arrows reach v, with any amounts or only with amounts from 0 upward? */
const reaches = (m: M, v: V, free: boolean) => {
  if (det(m)) { const [s, t] = solve(m, v); return free || (s >= -1e-9 && t >= -1e-9); }
  return det([m[0], v]) === 0 && (free || dot(m[0], v) >= 0 || dot(m[1], v) >= 0);
};
/** All places that two arrows can reach. */
export function Reach() {
  const [a, setA] = useState<V>([2, 1]), [b, setB] = useState<V>([1, 1]), [round, setRound] = useState(1), [free, setFree] = useState(false);
  const m: M = [a, b], goals = rings.slice(0, round === 1 ? 2 : 3), hit = goals.map((r) => reaches(m, r, free)), all = hit.every(Boolean), [won, reset] = useWon(round === 2 && all);
  useEffect(() => { if (round === 1 && all) setRound(2); }, [round, all]);
  const spots = useMemo(() => {
    const out: V[] = [];
    for (let x = -6; x <= 6; x += 0.5) for (let y = -6; y <= 6; y += 0.5) {
      const v: V = [x, y];
      if (!reaches([a, b], v, free)) continue;
      if (det([a, b])) { if (solve([a, b], v).every(whole)) out.push(v); }
      else { // Both arrows lie on one line. Try the amounts of the first one, and see if the second can make up the rest.
        const n = dot(b, b);
        for (let s = free ? -12 : 0; s <= 12; s += 0.5) { const rest = add(v, times(-s, a)), t = dot(rest, b) / n; if (whole(t) && (free || t >= 0)) { out.push(v); break; } }
      }
    }
    return out;
  }, [a, b, free]);
  const flat = det(m) === 0, both = flat && (free || dot(a, b) < 0);
  return (
    <Play task={round === 1 ? "Choose two arrows that can reach both rings. Spoons can’t be negative." : "Now there are three rings. Try to reach the third one with your arrows as well. If you can’t, allow negative amounts."} won={won}
      again={() => { setA([2, 1]); setB([1, 1]); setRound(1); setFree(false); reset(); }}
      tip={flat ? "Both arrows lie on one line, so everything you reach lies on it too." : round === 1 ? "Drag the tips of the two arrows. Every dot is a place that you can reach." : free ? "Give the arrows two different directions." : "The wedge can’t become wide enough for all three. The button helps."}
      win={<><strong>With negative amounts too, two arrows in different directions reach the whole plane.</strong> With amounts from 0 upward, you reach only the wedge between them.</>}
      live={[["First arrow", pair(a)], ["Second arrow", pair(b)], ["Rings reached", `${hit.filter(Boolean).length} of ${goals.length}`]]}>
      <Plane label="Two arrows and everything they can reach" x={[-6, 6]} y={[-6, 6]} max={480}>
        {(s) => { const o = px(s, [0, 0]), far = (v: V, k = 30) => px(s, times(k, v)).join(" "); return <>
          <g clipPath={s.clip}>
            {flat ? <path className="lab-reach line" d={`M${both ? far(a, -30) : o.join(" ")}L${far(a)}`} /> : <path className="lab-reach" d={free ? `M${s.l} ${s.t}H${s.r}V${s.b}H${s.l}Z` : `M${o.join(" ")}L${far(a)}L${far(add(a, b))}L${far(b)}Z`} />}
            <path className="lab-spots" d={spots.map((v) => `M${px(s, v).map((n) => n.toFixed(1)).join(" ")}h0`).join("")} />
          </g>
          {goals.map((r, i) => <circle key={i} className={hit[i] ? "ring there" : "ring"} cx={s.x(r[0])} cy={s.y(r[1])} r={11} />)}
          <Arrow from={o} to={px(s, a)} /><Arrow from={o} to={px(s, b)} tone="ink" />
          <Tip s={s} v={a} name="First arrow" most={4} onMove={setA} /><Tip s={s} v={b} name="Second arrow" most={4} tone="data" onMove={setB} />
        </>; }}
      </Plane>
      {round === 2 && <div className="row mid"><button className="btn quiet" aria-pressed={free} onClick={() => setFree(!free)}>{free ? "Only amounts from 0 upward" : "Also allow negative amounts"}</button></div>}
    </Play>
  );
}

const place: V = [4, 7];
/** A place keeps still while its address changes with the streets. */
export function Addresses() {
  const [a, setA] = useState<V>([1, 0]), [b, setB] = useState<V>([0, 1]), m: M = [a, b], d = det(m), at = d ? solve(m, place) : null, there = !!at && same([+at[0].toFixed(6), +at[1].toFixed(6)], [3, 2]), [won, reset] = useWon(there);
  return (
    <Play task="The point stays where it is. Change the two streets until its address is (3, 2)." won={won} again={() => { setA([1, 0]); setB([0, 1]); reset(); }}
      tip={d ? "Drag the tips of the two arrows. The blue line is the way along the first street, and the other line the way along the second." : "Both streets lie on one line, so the point has no address. Turn one of them."}
      win={<><strong>The point never moved, and its address changed all the time.</strong> Numbers describe a place only together with a basis.</>}
      live={[["Place", "(4, 7)"], ["Address in your streets", at ? pair(at) : "none"]]}>
      <div className="lab-two">
        <Plane label="Two streets, their grid and a point" x={[-8, 8]} y={[-8, 8]} max={480}>
          {(s) => { const o = px(s, [0, 0]), turn = at && px(s, times(at[0], a)), end = px(s, place); return <>
            <Grid s={s} m={m} w={8} />
            {turn && <g clipPath={s.clip}><path className="lab-route blue" d={`M${o}L${turn}`} /><path className="lab-route" d={`M${turn}L${end}`} /></g>}
            <Arrow from={o} to={px(s, a)} /><Arrow from={o} to={px(s, b)} tone="ink" />
            <circle className={there ? "mark-best" : "mark-error"} cx={end[0]} cy={end[1]} r={8} />
            <Tip s={s} v={a} name="First street" most={3} onMove={setA} /><Tip s={s} v={b} name="Second street" most={3} tone="data" onMove={setB} />
          </>; }}
        </Plane>
        <Cols m={m} names={["First street", "Second street"]} />
      </div>
    </Play>
  );
}
