"use client";
import { useState } from "react";
import { Arrow, Plane, Play, useWon } from "../math/kit";
import { Cols, det, Grid, move, num, px, Sign, solve, Tip, type M } from "./kit";

const one: M = [[1, 0], [0, 1]], A: M = [[1, -2], [1, 4]], tidy = (v: number) => (Math.abs(v) < 1e-9 ? 0 : v);
/** The movement stays, and its matrix changes with the streets. */
export function ManyMatrices() {
  const [p, setP] = useState<M>(one), B = det(p) ? (p.map((v) => solve(p, move(A, v)).map(tidy)) as M) : null, [won, reset] = useWon(!!B && B[0][1] === 0 && B[1][0] === 0);
  return (
    <Play task="The movement stays the same. Find streets for which both numbers beside the diagonal become 0." won={won} again={() => { setP(one); reset(); }}
      tip={!B ? "These two streets can’t reach the whole town. Turn one of them." : B[0][1] === 0 || B[1][0] === 0 ? "One of the two numbers is 0, so one street is right. Keep it, and turn the other one." : "Drag the tips of the two streets. The blue F is the faint one after the movement."}
      win={<><strong>On your map, the movement only stretches, by 2 and by 3.</strong> These streets are the eigenvectors. The trace and the determinant never changed.</>}
      live={[["Trace", B ? num(B[0][0] + B[1][1]) : "no matrix"], ["Determinant", B ? num(det(B)) : "no matrix"], ["Beside the diagonal", B ? `${num(B[1][0])} and ${num(B[0][1])}` : "no matrix"]]}>
      <div className="lab-two">
        <Plane label="A letter F before and after a fixed movement, and two streets" x={[-5, 5]} y={[-3.6, 6.4]} marks={1} max={480}>
          {(s) => { const o = px(s, [0, 0]); return <>
            <Grid s={s} m={p} w={6.4} /><Sign s={s} m={one} className="was" /><Sign s={s} m={A} className="" />
            <Arrow from={o} to={px(s, p[0])} /><Arrow from={o} to={px(s, p[1])} tone="ink" />
            <Tip s={s} v={p[0]} name="First street" most={3} onMove={(v) => setP([v, p[1]])} /><Tip s={s} v={p[1]} name="Second street" most={3} tone="data" onMove={(v) => setP([p[0], v])} />
          </>; }}
        </Plane>
        <div><Cols m={p} names={["First street", "Second street"]} />
          <div className="columns"><div className="column"><i>The same movement on your map</i><span className="pairs">{(B ? [B[0][0], B[1][0], B[0][1], B[1][1]] : [null, null, null, null]).map((v, i) => <b key={i}>{v === null ? "–" : num(v)}</b>)}</span></div></div></div>
      </div>
    </Play>
  );
}
