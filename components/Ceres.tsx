"use client";
import { useState } from "react";
import { random } from "@/lib/stats";

// A schematic of 1801. Ceres takes about 4.6 years to go round the Sun, the Earth one.
const C = { x: 330, y: 218 }, RE = 74, RC = 172, YEAR = 364;
const rad = (d: number) => (d * Math.PI) / 180;
const pos = (r: number, deg: number) => ({ x: C.x + r * Math.cos(rad(deg)), y: C.y - r * Math.sin(rad(deg)) });
const ceres = (day: number) => pos(RC, 28 + (day / 365) * 78);
const earth = (day: number) => pos(RE, 68 + (day / 365) * 360);
const date = (day: number) => new Date(Date.UTC(1801, 0, 1 + day)).toLocaleDateString("en-GB", { day: "numeric", month: "long", timeZone: "UTC" });
const r1 = (n: number) => n.toFixed(1);
const arc = (a: number, b: number) => { const p = ceres(a), q = ceres(b); return `M${r1(p.x)} ${r1(p.y)}A${RC} ${RC} 0 0 0 ${r1(q.x)} ${r1(q.y)}`; };

const g = random(1801);
const stars = Array.from({ length: 90 }, () => [r1(70 + 520 * g.u()), r1(6 + 300 * g.u()), (0.3 + 0.6 * g.u() ** 3).toFixed(2)]);

const phases = [
  { until: 41, title: "A new light", text: "In Palermo, Giuseppe Piazzi spots a faint object that moves against the stars. He follows it for 41 days, until 11 February." },
  { until: 270, title: "Lost", text: "It slips into the glare of the Sun. Piazzi saw only a sliver of its path, so nobody can say where it will come out." },
  { until: 363, title: "A prediction", text: "Carl Friedrich Gauss, aged 24, works out a full orbit from those few sightings and says where to look." },
  { until: 999, title: "Found", text: "On 31 December, Franz Xaver von Zach finds Ceres close to where Gauss said it would be." },
];

export function Ceres() {
  const [day, setDay] = useState(0);
  const phase = phases.findIndex((p) => day <= p.until), c = ceres(day), e = earth(day);
  const lost = phase === 1 || phase === 2;
  return (
    <figure className="night">
      <svg viewBox="70 6 520 300" role="img" aria-label={`${date(day)} 1801. ${phases[phase].title}. ${phases[phase].text}`}>
        {stars.map(([x, y, r], i) => <circle key={i} className="star" cx={x} cy={y} r={r} />)}
        <circle className="orbit" cx={C.x} cy={C.y} r={RE} />
        <circle className="sun" cx={C.x} cy={C.y} r={13} />
        <text x={C.x} y={C.y + 32} textAnchor="middle">Sun</text>
        <path className={phase >= 2 ? "gauss on" : "gauss"} pathLength={1} d={arc(41, YEAR)} />
        {!lost && <line className="sight" x1={e.x} y1={e.y} x2={c.x} y2={c.y} />}
        {[0, 8, 16, 24, 32, 41].map((d) => day >= d && <circle key={d} className="sighting" cx={r1(ceres(d).x)} cy={r1(ceres(d).y)} r={3.5} />)}
        <circle className="earth" cx={r1(e.x)} cy={r1(e.y)} r={7} />
        <text x={r1(e.x + 13)} y={r1(e.y + 4)}>Earth</text>
        <g className={lost ? "ceres lost" : "ceres"}>
          <circle cx={r1(c.x)} cy={r1(c.y)} r={7} />
          <text x={r1(c.x + 6)} y={r1(c.y - 14)}>{lost ? "Ceres?" : "Ceres"}</text>
        </g>
      </svg>
      <div className="slider">
        <label htmlFor="day">Date <strong>{date(day)} 1801</strong></label>
        <input id="day" type="range" min={0} max={YEAR} value={day} aria-valuetext={`${date(day)} 1801`} onChange={(ev) => setDay(+ev.target.value)}
          style={{ "--fill": `${(day / YEAR) * 100}%` } as React.CSSProperties} />
      </div>
      <figcaption className="phase" aria-live="polite"><strong>{phases[phase].title}</strong><p>{phases[phase].text}</p></figcaption>
    </figure>
  );
}
