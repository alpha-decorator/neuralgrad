"use client";
import { useEffect, useMemo, useState } from "react";
import { clamp, Handle } from "../Plot";
import { Arrow, Plane, Play, Range, useWon } from "../math/kit";
import { dot, move, pair, px, type M, type V } from "./kit";

const A: M = [[2, 2], [-1, 2]], exact = (Math.atan2(1, 2) * 180) / Math.PI, unit = (deg: number): V => [Math.cos((deg * Math.PI) / 180), Math.sin((deg * Math.PI) / 180)];
/** One pair of perpendicular arrows stays perpendicular. */
export function CircleEllipse() {
  const [k, setK] = useState(0), there = k === 5, d = there ? exact : k * 5, v: V[] = [unit(d), unit(d + 90)], r = v.map((a) => move(A, a)), n = r.map((a) => Math.hypot(...a)), [won, reset] = useWon(there, true);
  const go = (deg: number) => setK(clamp(Math.round(deg / 5), 0, 17)), angle = there ? 90 : Math.round((Math.acos(dot(r[0], r[1]) / n[0] / n[1]) * 180) / Math.PI), tone = (i: number) => (there ? "green" : i ? "ink" : "blue");
  const chart = (label: string, arrows: V[], m: M, drag: boolean) => (
    <Plane label={label} x={[-3.3, 3.3]} y={[-3.3, 3.3]} marks={1} max={400}>
      {(s) => { const o = px(s, [0, 0]), t = arrows.map((a) => { const l = Math.hypot(...a); return [(a[0] / l) * 14, (-a[1] / l) * 14]; }); return <>
        <path className="lab-circle strong" d={`M${Array.from({ length: 73 }, (_, i) => px(s, move(m, unit(i * 5))).map((c) => c.toFixed(1)).join(" ")).join("L")}Z`} />
        {there && <path className="lab-angle" d={`M${o[0] + t[0][0]} ${o[1] + t[0][1]}l${t[1].join(" ")}L${o[0] + t[1][0]} ${o[1] + t[1][1]}`} />}
        {arrows.map((a, i) => <Arrow key={i} from={o} to={px(s, a)} tone={tone(i)} />)}
        {arrows.map((a, i) => { const l = Math.hypot(...a), p = px(s, [a[0] * (1 + 0.42 / l), a[1] * (1 + 0.42 / l)]); return <text key={i} className="lab-label" x={p[0]} y={p[1] + 5} textAnchor="middle">{drag ? "" : "A"}v{i ? "₂" : "₁"}</text>; })}
        {drag && <Handle cx={px(s, v[0])[0]} cy={px(s, v[0])[1]} small label="Tip of v₁" value={Math.round(d)} min={0} max={85} text={`${Math.round(d)} degrees`} onDrag={(x, y) => { const q: V = [s.ix(x), s.iy(y)]; go(q[1] < 0 ? (q[0] < 0 ? 85 : 0) : (Math.atan2(q[1], q[0]) * 180) / Math.PI); }} onKey={(dx, dy) => go(k * 5 + (dy - dx) * 5)} />}
      </>; }}
    </Plane>
  );
  return (
    <Play task="The two arrows on the circle always stand at a right angle. Turn them until the two results stand at a right angle as well." won={won} again={() => { setK(0); reset(); }}
      tip={angle < 90 ? "The results stand too close together. Drag the tip of v₁, or use the slider." : "The results stand too far apart. Turn back a little."}
      win={<><strong>Now both pairs are perpendicular.</strong> The results lie on the long and the short axis of the ellipse, with the lengths 3 and 2. Every matrix has such a pair.</>}
      live={[["Angle between the results", `${angle}°`], ["Length of Av₁", there ? "3" : n[0].toFixed(2)], ["Length of Av₂", there ? "2" : n[1].toFixed(2)]]}>
      <div className="lab-two even"><div><p className="lab-name">Before: a circle</p>{chart("A circle with two perpendicular arrows", v, [[1, 0], [0, 1]], true)}</div><div><p className="lab-name">After: an ellipse</p>{chart("The ellipse and the two arrows that the matrix makes", r, A, false)}</div></div>
      <div className="lab-controls one"><Range name="Angle of the pair" shown={`${there ? "26.6" : d}°`} value={k} min={0} max={17} onChange={setK} /></div>
    </Play>
  );
}

const picture = "......##....##......|.....##....##.......|.....##....##.......|......##....##......|......##....##......|.....##....##.......|....................|..#############.....|..#############.....|..##############....|..#############.##..|..#############..#..|..#############..#..|..#############.##..|...##############...|...###########......|....#########.......|.....#######........|....................|.################...".split("|").map((r) => [...r].map((c) => (c === "#" ? 1 : 0)));
type Layer = { size: number[]; mix: number[]; power: number };
/** Turns pairs of columns until all are perpendicular. What is left are the layers of the SVD, from strong to weak. */
function layers(table: number[][]): Layer[] {
  const n = table[0].length, u = Array.from({ length: n }, (_, j) => table.map((r) => r[j])), v = u.map((_, j) => u.map((_, i) => (i === j ? 1 : 0))), by = (a: number[], b: number[]) => a.reduce((t, x, i) => t + x * b[i], 0);
  for (let round = 0, big = 1; round < 60 && big > 1e-11; round++) {
    big = 0;
    for (let p = 0; p < n; p++) for (let q = p + 1; q < n; q++) {
      const a = by(u[p], u[p]), b = by(u[q], u[q]), g = by(u[p], u[q]);
      if (Math.abs(g) < 1e-12) continue;
      big = Math.max(big, Math.abs(g));
      const z = (b - a) / (2 * g), t = (z < 0 ? -1 : 1) / (Math.abs(z) + Math.hypot(1, z)), c = 1 / Math.hypot(1, t), s = c * t;
      for (const m of [u, v]) for (let i = 0; i < m[p].length; i++) { const x = m[p][i], y = m[q][i]; m[p][i] = c * x - s * y; m[q][i] = s * x + c * y; }
    }
  }
  return u.map((size, j) => ({ size, mix: v[j], power: by(size, size) })).filter((l) => l.power > 1e-6).sort((a, b) => b.power - a.power);
}
/** A picture as a sum of layers. Keep only the first ones. */
export function KeepLayers() {
  const all = useMemo(() => layers(picture), []), total = all.reduce((t, l) => t + l.power, 0), [k, setK] = useState(1), [rest, setRest] = useState(0), [won, reset] = useWon(rest === 5);
  // Passing by isn’t an answer: the slider has to rest for a moment.
  useEffect(() => { const id = setTimeout(() => setRest(k), 600); return () => clearTimeout(id); }, [k]);
  const kept = all.slice(0, k), share = (kept.reduce((t, l) => t + l.power, 0) / total) * 100, most = all[0].power;
  return (
    <Play task="At first, you see only blocks. Add layers, and find the smallest number that keeps at least 95%." won={won} again={() => { setK(1); setRest(0); reset(); }}
      tip={share < 95 ? "Move the slider. Each layer is one column of sizes times one row." : k > 5 ? "That is enough, but it isn’t the smallest number. Take some layers away again." : "Rest here for a moment."}
      win={<><strong>Five of eleven layers keep 97%, with 205 numbers for 400 dots.</strong> The first layers bring the large shapes, and the later ones add details such as the handle.</>}
      live={[["Kept", `${share.toFixed(1)}%`], ["Numbers to store", `${41 * k} of 400`]]}>
      <div className="lab-two">
        <svg className="lab-dots" viewBox="0 0 200 200" role="img" aria-label={`A picture of 20 times 20 dots, built from ${k} of ${all.length} layers`}>
          {picture.map((r, i) => r.map((_, j) => { const v = clamp(kept.reduce((t, l) => t + l.size[i] * l.mix[j], 0), 0, 1); return <circle key={`${i} ${j}`} cx={j * 10 + 5} cy={i * 10 + 5} r={+(0.7 + v * 3.7).toFixed(2)} opacity={+(0.18 + v * 0.82).toFixed(2)} />; }))}
        </svg>
        <div>
          <p className="lab-name">Share of each layer</p>
          <div className="lab-shares" aria-hidden>{all.map((l, i) => <i key={i} className={i < k ? "on" : ""} style={{ height: `${Math.max(2, (l.power / most) * 100)}%` }} />)}</div>
          <div className="lab-controls"><Range name="Layers (k)" value={k} min={1} max={all.length} onChange={setK} /></div>
        </div>
      </div>
    </Play>
  );
}

const cloud: V[] = [[2, 1], [1, 2], [-2, -1], [-1, -2]];
/** Turn a line until the shadows of the data are spread out as far as possible. */
export function MainDirection() {
  const [d, setD] = useState(0), w = unit(d), along = cloud.reduce((t, p) => t + dot(p, w) ** 2, 0), [won, reset] = useWon(d === 45, true), go = (deg: number) => setD((((Math.round(deg / 15) * 15) % 180) + 180) % 180), slide = (v: number) => setD(v);
  return (
    <Play task="Turn the line until the shadows are spread out as far as possible." won={won} again={() => { setD(0); reset(); }}
      tip="Drag the end of the blue line, or use the slider. The orange lines lead from each customer to the shadow."
      win={<><strong>Along this line lie 18 of the 20 parts of the spread.</strong> The most spread along the line is also the least error across it, because the two always add up to 20.</>}
      live={[["Along the line", along.toFixed(1)], ["Across the line", (20 - along).toFixed(1)], ["Together", "20"]]}>
      <Plane label="Four customers, a line that turns, and their shadows on it" x={[-3.5, 3.5]} y={[-3.5, 3.5]} marks={1} max={460} names={["chai", "coffee"]}>
        {(s) => { const p = px(s, [2.55 * w[0], 2.55 * w[1]]), q = px(s, [-2.55 * w[0], -2.55 * w[1]]); return <>
          <line className={d === 45 ? "line-best" : "line"} x1={q[0]} y1={q[1]} x2={p[0]} y2={p[1]} />
          {cloud.map((c, i) => { const t = dot(c, w), a = px(s, c), b = px(s, [t * w[0], t * w[1]]); return <g key={i}><line className="lab-marker" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} /><circle className="lab-dot" cx={b[0]} cy={b[1]} r={5} /><circle className="mark-data" cx={a[0]} cy={a[1]} r={7}><title>{pair(c)}</title></circle></g>; })}
          <Handle cx={p[0]} cy={p[1]} label="End of the line" value={d} min={0} max={165} text={`${d} degrees`} onDrag={(x, y) => go((Math.atan2(s.iy(y), s.ix(x)) * 180) / Math.PI)} onKey={(dx, dy) => go(d + (dy - dx) * 15)} />
        </>; }}
      </Plane>
      <div className="lab-controls one"><Range name="Angle" shown={`${d}°`} value={d} min={0} max={165} step={15} onChange={slide} /></div>
    </Play>
  );
}
