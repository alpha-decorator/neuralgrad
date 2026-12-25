"use client";
import { useEffect, useMemo, useRef, useState } from "react";
import { correct, green, rule, says, train, usual, type W } from "@/lib/first-look";
import { Plot } from "./Plot";

type Stage = "rule" | "learned" | "new" | "again";
const STEPS = 400;

export function Mango() {
  const [cut, setCut] = useState(20);
  const [touched, setTouched] = useState(false);
  const [stage, setStage] = useState<Stage>("rule");
  const [step, setStep] = useState(STEPS);
  const raf = useRef(0);
  // Real training, worked out once and then played back.
  const runs = useMemo(() => { const a = train(usual, [0.4, 0.5, -1.2], STEPS); return { learned: a, again: train(green, a[STEPS], STEPS * 4).filter((_, i) => i % 4 === 0) }; }, []);
  useEffect(() => () => cancelAnimationFrame(raf.current), []);
  const learn = (to: Stage) => {
    setStage(to);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setStep(STEPS); return; }
    const t0 = performance.now();
    const tick = (t: number) => {
      const p = Math.min(1, Math.max(0, (t - t0) / 2600));
      setStep(Math.round(STEPS * p ** 2.4));
      if (p < 1) raf.current = requestAnimationFrame(tick);
    };
    setStep(0); raf.current = requestAnimationFrame(tick);
  };

  const pts = stage === "new" || stage === "again" ? green : usual, busy = step < STEPS;
  const w: W = stage === "rule" ? rule(cut) : stage === "learned" ? runs.learned[step] : stage === "new" ? runs.learned[STEPS] : runs.again[step];
  const right = correct(pts, w);
  // Two far ends of the line w0 + w1·X + w2·Y = 0, back in chart units.
  const n = Math.hypot(w[1], w[2]) || 1, px = (-w[0] * w[1]) / n ** 2, py = (-w[0] * w[2]) / n ** 2;
  const end = (k: number) => ({ x: 50 * (px - (k * w[2]) / n + 1), y: 50 * (py + (k * w[1]) / n + 1) });
  const a = end(4), b = end(-4);

  const say: Record<Stage, string> = {
    rule: touched ? "Keep sliding. Is there any setting that gets them all right?" : "Write a rule: move the slider to say how soft a ripe mango is.",
    learned: busy ? "It tries a line, checks its mistakes, and shifts a little. Then again." : `Nobody typed that rule in. It came from ${usual.length} examples, and it uses softness and color together.`,
    new: "This variety is ripe while still green. The old rule doesn’t know that.",
    again: busy ? "Same method, new examples." : "No code was rewritten. New examples gave it a new rule. That is machine learning.",
  };
  return (
    <figure className="stage mango">
      <Plot label={`${pts.length} mangoes by softness and color. ${right} sorted correctly.`} height={300} x={[0, 100]} y={[0, 100]} left={12} xName="Softer" yName="Yellower">
        {(s) => <>
          <line className="floor" x1={s.l} x2={s.r} y1={s.b} y2={s.b} /><line className="floor" x1={s.l} x2={s.l} y1={s.t} y2={s.b} />
          <line className={stage === "rule" || stage === "new" ? "line" : "line-best"} clipPath={s.clip} x1={s.x(a.x)} y1={s.y(a.y)} x2={s.x(b.x)} y2={s.y(b.y)} />
          {pts.map((m, i) => <circle key={`${pts === green}${i}`} className={`fruit${m.ripe ? " ripe" : ""}${says(w, m) === m.ripe ? "" : " bad"}`} cx={s.x(m.x)} cy={s.y(m.y)} r={7.5} />)}
        </>}
      </Plot>
      <div className="keys"><span><i className="k-ripe" />Ripe</span><span><i className="k-raw" />Not ripe</span><span><i className="k-bad" />Sorted wrong</span></div>
      <div className="tally"><strong>{right}</strong><span>of {pts.length} correct{stage === "learned" || stage === "again" ? `, after ${step * (stage === "again" ? 4 : 1)} tries` : ""}</span></div>
      <p className="say" aria-live="polite">{say[stage]}</p>
      {stage === "rule" && <div className="slider">
        <label htmlFor="cut">Call it ripe if softness is above <strong>{cut}</strong></label>
        <input id="cut" type="range" min={0} max={100} value={cut} onChange={(e) => { setCut(+e.target.value); setTouched(true); }} style={{ "--fill": `${cut}%` } as React.CSSProperties} />
      </div>}
      <div className="row center">
        {stage === "rule" && <button className="btn" disabled={!touched} onClick={() => learn("learned")}>Let it learn from examples</button>}
        {stage === "learned" && <button className="btn" disabled={busy} onClick={() => setStage("new")}>Bring in a new variety</button>}
        {stage === "new" && <button className="btn" onClick={() => learn("again")}>Learn again</button>}
        {stage === "again" && <button className="btn quiet" disabled={busy} onClick={() => { setStage("rule"); setTouched(false); setCut(20); }}>Start over</button>}
      </div>
    </figure>
  );
}
