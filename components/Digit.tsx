"use client";
import { useRef, useState, type PointerEvent } from "react";

const W = 10, H = 12;
const samples: { name: string; seven: boolean; rows: string }[] = [
  { name: "Neat 7", seven: true, rows: ".........." + ".########." + ".......##." + "......##.." + "......#..." + ".....##..." + ".....#...." + "....##...." + "....#....." + "...##....." + "...#......" + ".........." },
  { name: "Tilted 7", seven: true, rows: ".........." + ".##......." + "...###...." + ".....####." + ".......##." + "......##.." + "......#..." + ".....##..." + ".....#...." + "....##...." + "....#....." + ".........." },
  { name: "Crossed 7", seven: true, rows: ".........." + ".########." + ".......##." + "......##.." + "......#..." + ".....##..." + "..#######." + "....##...." + "....#....." + "...##....." + "...#......" + ".........." },
  { name: "A 1", seven: false, rows: ".........." + ".....##..." + "....###..." + "...#.##..." + ".....##..." + ".....##..." + ".....##..." + ".....##..." + ".....##..." + ".....##..." + ".....##..." + ".........." },
  { name: "A 9", seven: false, rows: ".........." + "..#######." + "..#....##." + "..#....##." + "..######.." + "......##.." + "......#..." + ".....##..." + ".....#...." + "....##...." + "....#....." + ".........." },
];
const bits = (s: string) => [...s].map((c) => c === "#");
const runs = (row: boolean[]) => row.map((v) => (v ? "#" : " ")).join("").split(/ +/).filter(Boolean).map((r) => r.length);

function rules(b: boolean[]) {
  const rows = Array.from({ length: H }, (_, y) => b.slice(y * W, y * W + W)), inked = rows.map((r, y) => (r.some(Boolean) ? y : -1)).filter((y) => y >= 0);
  const low = rows.slice(6).filter((r) => r.some(Boolean)), last = rows[inked[inked.length - 1]] ?? [];
  const foot = last.reduce((s, v, x) => (v ? s + x : s), 0) / (last.filter(Boolean).length || 1), right = Math.max(-1, ...b.map((v, i) => (v ? i % W : -1)));
  return [
    { text: "It has a flat line across the top", ok: rows.slice(0, 4).some((r) => Math.max(0, ...runs(r)) >= 6) },
    { text: "The bottom half is one thin stroke", ok: low.length >= 3 && low.every((r) => runs(r).length === 1 && runs(r)[0] <= 2) },
    { text: "The stroke ends further left than it starts", ok: inked.length > 0 && foot < right - 2 },
  ];
}

/** Hand-written rules for recognizing a 7, and samples that break them. */
export function Digit() {
  const [b, setB] = useState(() => bits(samples[0].rows));
  const [at, setAt] = useState<number | null>(0);
  const pen = useRef<boolean | null>(null);
  const r = rules(b), says = r.every((q) => q.ok), s = at === null ? null : samples[at], right = s ? says === s.seven : null;
  const paint = (e: PointerEvent<SVGSVGElement>) => {
    const q = e.currentTarget.getBoundingClientRect(), x = Math.floor(((e.clientX - q.left) / q.width) * W), y = Math.floor(((e.clientY - q.top) / q.height) * H);
    if (x < 0 || y < 0 || x >= W || y >= H) return;
    const i = y * W + x;
    if (pen.current === null) pen.current = !b[i];
    const on = pen.current;
    if (b[i] !== on) setB((o) => o.map((v, k) => (k === i ? on : v)));
    setAt(null);
  };
  return (
    <figure className="panel small digit">
      <div>
        <svg className="pad" viewBox={`0 0 ${W} ${H}`} role="img" aria-label={s ? `${s.name}, drawn in small squares` : "Your drawing"}
          onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); pen.current = null; paint(e); }}
          onPointerMove={(e) => { if (e.buttons) paint(e); }}>
          {b.map((v, i) => <rect key={i} className={v ? "on" : ""} x={(i % W) + 0.04} y={Math.floor(i / W) + 0.04} width={0.92} height={0.92} rx={0.16} />)}
        </svg>
        <button className="link" onClick={() => { setB(Array(W * H).fill(false)); setAt(null); }}>Clear and draw your own</button>
      </div>
      <div>
        <h3>Can three rules recognize a 7?</h3>
        <div className="pick" role="group" aria-label="Samples">{samples.map((q, i) => <button key={q.name} aria-pressed={at === i} onClick={() => { setAt(i); setB(bits(q.rows)); }}>{q.name}</button>)}</div>
        <ul className="ticklist">{r.map((q) => <li key={q.text} className={q.ok ? "yes" : ""}><svg viewBox="0 0 16 16" aria-hidden>{q.ok ? <path d="m3 8.500 3.200 3.200L13 5" /> : <path d="M4 4l8 8M12 4l-8 8" />}</svg>{q.text}<span className="sr">{q.ok ? ": yes" : ": no"}</span></li>)}</ul>
        <p className="verdict" aria-live="polite"><strong>The rules say: {says ? "it’s a 7" : "not a 7"}.</strong> {right === null ? "Were they right about yours?" : right ? "Correct." : <em>{s!.seven ? "Wrong. Any person can see it’s a 7." : "Wrong. It’s a 9 with a flat top."}</em>}</p>
      </div>
    </figure>
  );
}
