"use client";
import { useRef, useState, type KeyboardEvent } from "react";
import { cases, straight, type Case, type Fit } from "@/lib/cases";
import { sets, X } from "@/lib/data";
import { median, type Pt } from "@/lib/stats";
import { clamp, curve, Dots, Handle, money, Plot, sqft, type Scale } from "./Plot";
import type { Formulas } from "@/lib/formulas";
import { Tex } from "./Tex";

const axis = { x: X, xt: [500, 1000, 1500, 2000, 2500], xName: "Size, sq ft", yName: "Sale price" };

function Band({ s, fit, better }: { s: Scale; fit: Fit; better?: boolean }) {
  if (!fit.band) return null;
  const f = fit.lines[0], n = 30, xs = Array.from({ length: n + 1 }, (_, i) => X[0] + ((X[1] - X[0]) * i) / n);
  const p = (x: number, k: number) => `${s.x(x).toFixed(1)} ${s.y(f(x) + k * fit.band!(x)).toFixed(1)}`;
  return <path className={better ? "band better" : "band"} d={`M${xs.map((x) => p(x, 1)).join("L")}L${xs.reverse().map((x) => p(x, -1)).join("L")}Z`} />;
}

function Leftovers({ pts, fit, note, fixed }: { pts: Pt[]; fit: Fit | null; note: string; fixed: boolean }) {
  const miss = fit ? pts.map(fit.miss) : [];
  const max = Math.max(1e-9, ...miss.map(Math.abs)) * 1.12, bins = 13;
  const count = Array(bins).fill(0) as number[];
  miss.forEach((m) => count[clamp(Math.floor(((m + max) / (2 * max)) * bins), 0, bins - 1)]++);
  const tall = Math.max(4, ...count);
  return (
    <div className={fixed ? "leftovers fixed" : "leftovers"}>
      <h3>What the {fixed ? "better fit" : "line"} missed</h3>
      <div className="mini">
        <div>
          <Plot label="Each house’s miss, by size" height={150} left={4} x={X} y={[-max, max]}>
            {(s) => <>
              <line className="floor" x1={s.l} x2={s.r} y1={s.y(0)} y2={s.y(0)} />
              {fit && pts.map((p, i) => <circle key={i} className="miss-dot" r={4} style={{ transform: `translate(${s.x(p.x)}px, ${s.y(miss[i])}px)` }} />)}
            </>}
          </Plot>
          <span>Each miss, small to large houses</span>
        </div>
        <div>
          <Plot label="How often each size of miss happens" height={150} left={4} x={[0, bins]} y={[0, tall]}>
            {(s) => <>
              {count.map((c, i) => <rect key={i} className="miss-bar" x={s.x(i) + 1} width={Math.max(1, s.x(1) - s.x(0) - 2)} y={s.t} height={s.b - s.t}
                style={{ transform: `scaleY(${c / tall})`, transformOrigin: `0 ${s.b}px` }} />)}
              <line className="floor" x1={s.l} x2={s.r} y1={s.b} y2={s.b} />
            </>}
          </Plot>
          <span><b>Line too high</b><b>Line too low</b></span>
        </div>
      </div>
      <p>{fit ? note : "Make your prediction first. Then we’ll look at what the line leaves behind."}</p>
    </div>
  );
}

function CaseView({ c, f }: { c: Case; f: Formulas }) {
  const [pick, setPick] = useState<number | null>(null);
  const [fixed, setFixed] = useState(false);
  const [pts, setPts] = useState<Pt[]>(sets[c.id]);
  const [drag, setDrag] = useState(false);
  const known = pick !== null, base = straight(pts, c.band), better = fixed && c.fix ? c.fix.fit(pts) : null;
  const moveTo = (x: number, y: number) => setPts((q) => q.map((p, i) => (i === c.drag ? { x: clamp(x, 450, 2750), y: clamp(y, 5, 595) } : p)));
  const odd = c.drag !== undefined ? pts[c.drag] : null;
  const split = better && better.lines.length === 2;

  return (
    <div className="case">
      <div className="case-chart">
        <Plot label={`${c.tab}: house prices by size`} height={430} {...axis} y={c.y} yt={c.yt} hover={drag ? undefined : pts}>
          {(s) => <>
            <g clipPath={s.clip}>
              {known && !better && <Band s={s} fit={base} />}
              {better && <Band s={s} fit={better} better />}
              {known && <path className={better ? "line faded" : "line draw"} pathLength={1} d={curve(s, base.lines[0], X, 1)} />}
              {better?.lines.map((f, i) => <path key={i} className="line-best draw" pathLength={1} d={curve(s, f, X)} />)}
            </g>
            {split
              ? <g className="dots">{pts.map((p, i) => p.g
                  ? <rect key={i} className="village" x={-4.5} y={-4.5} width={9} height={9} style={{ transform: `translate(${s.x(p.x)}px, ${s.y(p.y)}px)` }} />
                  : <circle key={i} r={5} style={{ transform: `translate(${s.x(p.x)}px, ${s.y(p.y)}px)` }} />)}</g>
              : <Dots pts={odd ? pts.filter((_, i) => i !== c.drag) : pts} s={s} />}
            {split && [0, 1].map((g) => <text key={g} className="note" x={s.r - 6} textAnchor="end" y={s.y(better.lines[g](2700)) + (g ? 34 : -22)}>{g ? "Village" : "City"}</text>)}
            {odd && <Handle cx={s.x(odd.x)} cy={s.y(odd.y)} tone="error" label="The odd house" value={odd.y} min={5} max={595} text={`${money(odd.y)}, ${sqft(odd.x)}`}
              onActive={setDrag} onDrag={(px, py) => moveTo(s.ix(px), s.iy(py))} onKey={(dx, dy) => moveTo(odd.x + dx * 30, odd.y + dy * 10)} />}
          </>}
        </Plot>
        <div className="legend" aria-hidden={!known}>
          {known && <span><i className="key-line" />Straight line</span>}
          {better && <span><i className="key-best" />Better fit</span>}
        </div>
      </div>

      <div className="case-text">
        <p className="intro">{c.intro}</p>
        <fieldset className="ask">
          <legend>{c.question}</legend>
          {c.options.map((o, i) => (
            <button key={o} disabled={known} className={known ? (i === c.right ? "right" : i === pick ? "wrong" : "") : ""} onClick={() => setPick(i)}>
              {o}{known && i === c.right && <em>Correct</em>}{known && i === pick && i !== c.right && <em>Your answer</em>}
            </button>
          ))}
        </fieldset>
        <div aria-live="polite">
          {known && <div className="answer">
            <h3>{c.verdict}</h3>
            {c.why.map((t) => <p key={t}>{t}</p>)}
            {c.id === "clean" && <Tex html={f.clean} className="tex boxed" />}
            {c.id === "outlier" && <Tex html={f.outlier} className="tex boxed" />}
            {c.fix && <label className="switch"><input type="checkbox" checked={fixed} onChange={(e) => setFixed(e.target.checked)} /><i aria-hidden />{c.fix.label}</label>}
            {fixed && c.fix && <><Tex html={f[`${c.id}Fix` as keyof Formulas]} className="tex boxed" /><p>{c.fix.text}</p></>}
          </div>}
        </div>
      </div>
      <Leftovers pts={pts} fit={known ? better ?? base : null} fixed={!!better}
        note={better ? (c.id === "outlier" ? "The odd house still stands out, which is what you want. The rest now sit close to zero." : "The pattern has gone. What remains looks much more like plain noise.") : c.leftovers} />
    </div>
  );
}

function Own() {
  const [pts, setPts] = useState<Pt[]>([]);
  const [drag, setDrag] = useState(false);
  const [robust, setRobust] = useState(false);
  const ready = pts.length > 1 && new Set(pts.map((p) => Math.round(p.x))).size > 1;
  const base = ready ? straight(pts) : null, better = ready && robust ? cases[1].fix!.fit(pts) : null;
  const add = (x: number, y: number) => setPts((q) => (q.length < 80 ? [...q, { x, y }] : q));
  const move = (i: number, x: number, y: number) => setPts((q) => q.map((p, j) => (i === j ? { x: clamp(x, X[0], X[1]), y: clamp(y, 0, 600) } : p)));
  const mid = median(pts.map((p) => p.x)) || 1600;
  return (
    <div className="case">
      <div className="case-chart">
        <Plot label="Your own houses. Tap to add one." height={430} {...axis} y={[0, 600]} yt={[0, 200, 400, 600]} onTap={add}>
          {(s) => <>
            <rect className="tap" x={s.l} y={s.t} width={s.r - s.l} height={s.b - s.t} />
            <g clipPath={s.clip}>
              {base && pts.map((p, i) => <line key={i} className="miss" x1={s.x(p.x)} x2={s.x(p.x)} y1={s.y(p.y)} y2={s.y((better ?? base).lines[0](p.x))} />)}
              {base && <path className={better ? "line faded" : "line"} d={curve(s, base.lines[0], X, 1)} />}
              {better && <path className="line-best" d={curve(s, better.lines[0], X, 1)} />}
            </g>
            {pts.map((p, i) => <Handle key={i} small tone="data" cx={s.x(p.x)} cy={s.y(p.y)} label={`House ${i + 1}`} value={p.y} min={0} max={600} text={`${money(p.y)}, ${sqft(p.x)}`}
              onActive={setDrag} onDrag={(px, py) => move(i, s.ix(px), s.iy(py))} onKey={(dx, dy) => move(i, p.x + dx * 30, p.y + dy * 10)}
              onRemove={() => setPts((q) => q.filter((_, j) => j !== i))} />)}
            {!pts.length && <text className="note" x={(s.l + s.r) / 2} y={(s.t + s.b) / 2} textAnchor="middle">Tap anywhere to add a house</text>}
          </>}
        </Plot>
        <div className="legend">
          {base && <span><i className="key-line" />Straight line</span>}
          {better && <span><i className="key-best" />Robust line</span>}
        </div>
      </div>
      <div className="case-text">
        <p className="intro">Your turn to break it. Tap to add houses, drag to move them, double-tap to remove one.</p>
        <div className="answer">
          <h3>Can you do these?</h3>
          <ul>
            <li>Make a perfectly flat line from houses that clearly follow a pattern.</li>
            <li>Flip the slope from up to down by adding a single house.</li>
            <li>Build two groups that each slope up, while the line slopes down.</li>
          </ul>
          <label className="switch"><input type="checkbox" checked={robust} onChange={(e) => setRobust(e.target.checked)} /><i aria-hidden />Compare with a robust line</label>
          <div className="row">
            <button className="btn quiet" onClick={() => add(mid, 300)}>Add a house</button>
            <button className="btn quiet" disabled={!pts.length} onClick={() => setPts((q) => q.slice(0, -1))}>Undo</button>
            <button className="btn quiet" onClick={() => setPts(sets.clean)}>Load example</button>
          </div>
        </div>
      </div>
      <Leftovers pts={pts} fit={base ? better ?? base : null} fixed={!!better} note={drag ? "Watch the misses change as you drag." : "Same two views as before. Can you make an arch, or two humps?"} />
    </div>
  );
}

const tabs = [...cases.map((c) => c.tab), "Your own data"];

export function Lab({ f }: { f: Formulas }) {
  const [open, setOpen] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const key = (e: KeyboardEvent) => {
    const d = e.key === "ArrowRight" ? 1 : e.key === "ArrowLeft" ? -1 : 0;
    if (!d) return;
    e.preventDefault();
    const n = (open + d + tabs.length) % tabs.length;
    setOpen(n); refs.current[n]?.focus();
  };
  return (
    <figure className="panel lab">
      <div className="tabs" role="tablist" aria-label="Kinds of data" onKeyDown={key}>
        {tabs.map((t, i) => (
          <button key={t} id={`tab-${i}`} ref={(el) => { refs.current[i] = el; }} role="tab" aria-selected={open === i} aria-controls={`view-${i}`} tabIndex={open === i ? 0 : -1}
            onClick={(e) => { setOpen(i); e.currentTarget.scrollIntoView({ block: "nearest", inline: "center", behavior: "smooth" }); }}>{t}</button>
        ))}
      </div>
      {/* Every view stays mounted, so answers are still there when you come back. */}
      {tabs.map((t, i) => (
        <div key={t} id={`view-${i}`} role="tabpanel" aria-labelledby={`tab-${i}`} hidden={open !== i}>
          {i < cases.length ? <CaseView c={cases[i]} f={f} /> : <Own />}
        </div>
      ))}
    </figure>
  );
}
