"use client";
import { useEffect, useRef, useState } from "react";
import { sharp } from "@/lib/power";
import { chance, fresh, hidden, learn, STEPS, X, type Extra, type Net } from "@/lib/spiral";
import { colors } from "@/lib/theme";
import { Play, Range, useWon } from "./math/kit";
import { Pick } from "./Pick";
import { Plot } from "./Plot";

const sizes = [2, 4, 8, 16], HALF = 1.22, MORE = 500, MOST = 60, many = (n: number) => n.toLocaleString("en-US"), still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
type State = { net: Net; step: number; loss: number; right: number; path: number[]; /** The visitor’s own points. */ more: Extra[]; /** Where the training ends. A new point adds some steps. */ last: number };
/** Runs so many steps. The loss of every tenth step is kept for the chart. */
const ahead = (s: State, k: number): State => {
  let { net, step, loss, right } = s; const { more, last } = s; const path = [...s.path];
  for (; k > 0 && step < last; k--) { const r = learn(net, more); net = r.net; loss = r.loss; right = r.right; step++; if (step % 10 === 0) path.push(loss); }
  return { net, step, loss, right, path, more, last };
};
const start = (n: number, more: Extra[] = []): State => { const net = fresh(n), { loss, right } = learn(net, more); return { net, step: 0, loss, right, path: [loss], more, last: STEPS }; };
/** The same network with other points, and time to learn them. */
const given = (s: State, more: Extra[]): State => { const { loss, right } = learn(s.net, more); return { ...s, more, loss, right, last: Math.max(STEPS, s.step + MORE) }; };

/** A network that learns two spirals while you watch. It is the program `homeNet` in lib/numpy-code.ts, step for step, so both give the same numbers. When it is first seen, the points fly into their places and the training begins by itself, once. It rests off screen. */
export function SpiralNet() {
  const [n, setN] = useState(16), [s, setS] = useState(() => start(16)), [on, setOn] = useState(false), [look, setLook] = useState(0), view = useRef<HTMLCanvasElement>(null), here = useRef(0), paint = useRef(() => {}), touched = useRef(false), [kind, setKind] = useState<0 | 1>(0), mine = s.more.length;
  const end = s.step >= s.last, good = s.step > 0 && s.loss < 0.06 && s.right > 0.98, [won, reset] = useWon(good);
  const again = (k = n, more = s.more) => { touched.current = true; setOn(false); setS(start(k, more)); setLook(0); reset(); };
  const train = () => { touched.current = true; if (end) again(); if (still()) setS((q) => ahead(q, q.last)); else setOn(!on || end); };
  /** The network goes on from where it is, so that one sees how it makes room for a new point. */
  const give = (more: Extra[]) => { touched.current = true; here.current = 1; setS((q) => (still() ? ahead(given(q, more), q.last + MORE) : given(q, more))); if (!still()) setOn(true); };
  const add = (x: number, y: number, t: 0 | 1) => { if (mine < MOST) give([...s.more, [x, y, t]]); };

  useEffect(() => {
    const el = view.current!; if (matchMedia("(prefers-reduced-motion: reduce)").matches) { here.current = 1; paint.current(); return; }
    let id = 0, t0 = 0; const fly = (t: number) => { t0 ||= t; here.current = Math.min(1, (t - t0) / 1700); paint.current(); if (here.current < 1) id = requestAnimationFrame(fly); else if (!touched.current) setOn(true); };
    const io = new IntersectionObserver(([e]) => { if (e.intersectionRatio < 0.45) return; io.disconnect(); id = requestAnimationFrame(fly); }, { threshold: [0.45] }); io.observe(el);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, []);
  useEffect(() => {
    if (!on) return;
    let id = 0, seen = true; const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; view.current?.parentElement?.querySelector(".spiral-wires")?.toggleAttribute("data-away", !seen); if (seen && !id) id = requestAnimationFrame(go); });
    // Slow at first, when the most happens, and then faster.
    const go = () => { id = 0; if (!seen) return; setS((q) => ahead(q, q.last > STEPS ? 4 : 1 + Math.floor(q.step / 150))); id = requestAnimationFrame(go); };
    io.observe(view.current!); id = requestAnimationFrame(go);
    return () => { cancelAnimationFrame(id); io.disconnect(); };
  }, [on]);
  useEffect(() => { if (end) setOn(false); }, [end]);

  useEffect(() => {
    const el = view.current!, c = el.getContext("2d")!;
    const draw = () => {
      const w = el.clientWidth, r = sharp(); if (!w) return;
      if (el.width !== Math.round(w * r)) { el.width = el.height = Math.round(w * r); } c.setTransform(r, 0, 0, r, 0, 0); c.clearRect(0, 0, w, w);
      const [paper, blue, orange, ink] = colors(el, "--paper", "--t0", "--t1", "--ink"), cells = Math.round(w / 11.5), gap = w / cells, to = (v: number) => (v / HALF + 1) * w / 2, fields = [new Path2D(), new Path2D()];
      for (let j = 0; j < cells; j++) for (let i = 0; i < cells; i++) {
        const x = (i + 0.5) * gap, y = (j + 0.5) * gap, h = hidden(s.net, (x / w * 2 - 1) * HALF, (1 - y / w * 2) * HALF), p = look ? (h[look - 1] + 1) / 2 : chance(s.net, h), size = 0.5 + Math.abs(p - 0.5) * 2 * (gap * 0.36 - 0.5) * Math.max(0, here.current * 2 - 1), f = fields[+(p > 0.5)];
        f.moveTo(x + size, y); f.arc(x, y, size, 0, 6.283);
      }
      c.globalAlpha = 0.5; [blue, orange].forEach((t, i) => { c.fillStyle = t; c.fill(fields[i]); }); c.globalAlpha = 1;
      const size = Math.max(3.6, w / 110); c.lineWidth = 2.5; c.strokeStyle = paper;
      X.forEach(([a, b], i) => { const k = Math.min(1, Math.max(0, here.current * 1.5 - (i % 70) / 140)), m = 1 - (1 - k) ** 3, r1 = (i * 0.618) % 1, r2 = (i * 0.755) % 1, turn = (1 - m) * 2.4, a2 = a * Math.cos(turn) - b * Math.sin(turn), b2 = a * Math.sin(turn) + b * Math.cos(turn), x = r1 * w + (to(a2) - r1 * w) * m, y = r2 * w + (to(-b2) - r2 * w) * m; c.beginPath(); if (i < X.length / 2) c.arc(x, y, size, 0, 6.283); else c.roundRect(x - size * 0.9, y - size * 0.9, size * 1.8, size * 1.8, 1.5); c.stroke(); c.fillStyle = i < X.length / 2 ? blue : orange; c.fill(); });
      // The visitor’s own points are larger and have a ring.
      const own = size * 1.45; c.strokeStyle = ink; c.lineWidth = 2; s.more.forEach(([a, b, t]) => { const x = to(a), y = to(-b); c.beginPath(); if (t) c.roundRect(x - own * 0.9, y - own * 0.9, own * 1.8, own * 1.8, 2); else c.arc(x, y, own, 0, 6.283); c.fillStyle = t ? orange : blue; c.fill(); c.stroke(); });
    };
    paint.current = draw; draw(); const ro = new ResizeObserver(draw); ro.observe(el); addEventListener("themechange", draw);
    return () => { ro.disconnect(); removeEventListener("themechange", draw); };
  }, [s, look]);

  const row = (k: number) => 104 + (k - (n - 1) / 2) * Math.min(38, 200 / n), pen = (w: number) => ({ className: w > 0 ? "plus" : "minus", strokeWidth: Math.min(4, 0.3 + Math.abs(w) * 0.55), opacity: Math.min(0.9, 0.16 + Math.abs(w) * 0.14) });
  const faint = (k: number) => (look && look !== k + 1 ? { opacity: 0.06 } : {});
  return (
    <Play task="Can it learn with only 2 neurons?" won={won} again={() => again(n, [])}
      tip={on ? (s.last > STEPS ? "It learns again, now with your points." : "Every dot is a guess. Larger means surer.") : end ? (mine ? "This is the best border it found for your points." : n === 2 ? "No. Two neurons can’t bend around a spiral." : "Not good enough yet. Try another number of neurons.") : s.step ? "Paused." : "Random weights, random guesses."}
      win={mine ? <><strong>It learns from your points, too.</strong> Put a blue one among the orange ones and watch the border bend.</> : <><strong>The network has found both spirals.</strong> Move the slider to see what each neuron adds.</>}
      live={[["Step", many(s.step)], ["Loss", s.loss.toFixed(3)], ["Right", `${Math.round(s.right * 100)}%`], ["Weights and biases", 4 * n + 1]]}>
      <div className="spiral">
        <div className="spiral-left"><canvas ref={view} className="spiral-field" onClick={(e) => { const q = e.currentTarget.getBoundingClientRect(); add(((e.clientX - q.left) / q.width * 2 - 1) * HALF, (1 - (e.clientY - q.top) / q.height * 2) * HALF, kind); }} role="img" aria-label={`Two spirals of points, blue and orange, and what ${look ? `neuron ${look}` : "the network"} answers at every place. ${Math.round(s.right * 100)}% of the points are right.`} />
          <div className="spiral-add"><b>Add a point</b><div className="brushes" role="group" aria-label="Color of your point">{([0, 1] as const).map((t) => <button key={t} type="button" aria-pressed={kind === t} aria-label={t ? "Orange" : "Blue"} onClick={(e) => { setKind(t); /* From the keyboard, a color also adds a point. */ if (!e.detail) add((Math.random() * 1.8 - 0.9) * HALF, (Math.random() * 1.8 - 0.9) * HALF, t); }}><svg viewBox="0 0 24 24" aria-hidden>{t ? <rect x="5.5" y="5.5" width="13" height="13" rx="2" fill="var(--t1)" /> : <circle cx="12" cy="12" r="7" fill="var(--t0)" />}</svg></button>)}</div>{mine ? <button type="button" className="btn quiet" onClick={() => give([])}>Remove my points ({mine})</button> : <span>Then tap the picture.</span>}</div></div>
        <div className="spiral-side">
          <div className="spiral-set"><span>Hidden neurons</span><Pick label="Hidden neurons" items={sizes} at={sizes.indexOf(n)} onPick={(i) => { setN(sizes[i]); again(sizes[i]); }} /></div>
          <svg className={on ? "spiral-wires busy" : "spiral-wires"} viewBox="0 0 420 208" role="img" aria-label={`The network: two inputs, ${n} hidden neurons and one output. Thick lines are strong weights.`}>
            {s.net.v.map((v, k) => <g key={k} {...faint(k)}>{[62, 146].map((y, d) => <line key={d} x1={52} y1={y} x2={210} y2={row(k)} {...pen(s.net.W[d][k])} {...faint(k)} />)}<line x1={210} y1={row(k)} x2={368} y2={104} {...pen(v)} {...faint(k)} /></g>)}
            {s.net.v.map((_, k) => <circle key={k} cx={210} cy={row(k)} r={n > 8 ? 4.5 : 8} className={look === k + 1 ? "seen" : undefined} />)}
            {[62, 146].map((y) => <circle key={y} cx={52} cy={y} r={9} />)}<circle cx={368} cy={104} r={9} />
            <text x={34} y={67} textAnchor="end">x</text><text x={34} y={151} textAnchor="end">y</text><text x={386} y={109}>p</text>
          </svg>
          <Range name="Look at" shown={look ? `Neuron ${look}` : "The whole network"} value={look} min={0} max={n} onChange={setLook} />
          <Plot label="Loss after each step" height={170} left={34} x={[-20, Math.max(STEPS, s.last)]} y={[0, 0.9]} xt={Array.from({ length: 4 }, (_, i) => i * Math.ceil(s.last / 1500) * 500).filter((q) => q <= s.last)} fx={many} yt={[0, 0.4, 0.8]} fy={String} xName="Steps" yName="Loss">
            {(q) => <><path className="line" d={s.path.map((l, i) => `${i ? "L" : "M"}${q.x(i * 10)} ${q.y(Math.min(0.9, l))}`).join("")} /><circle className={good ? "mark-best" : "mark-line"} cx={q.x(s.step)} cy={q.y(Math.min(0.9, s.loss))} r={6} /></>}
          </Plot>
        </div>
      </div>
      <div className="row mid"><button className="btn" onClick={train}>{on ? "Pause" : end ? "Train it again" : s.step ? "Go on" : "Train the network"}</button></div>
    </Play>
  );
}
