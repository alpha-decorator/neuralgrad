"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { answered, saveAnswer, solve, solved } from "@/lib/place";

/** A math problem, with every text already turned into HTML by lib/say.ts. */
export type Shown = { id: string; title: string; level: string; ask: string; fields: { label?: string; answer: number }[]; slips: { got: number[]; teach: string }[]; hint: string; steps: string[]; /** A diagram that belongs to the question. */ fig?: ReactNode };

const near = (a: number, b: number) => Math.abs(a - b) <= 0.006;
/** Reads 4, -2.5, 2,5, 1/3 and 45°. */
function read(text: string): number | null {
  const s = text.trim().replace(/[−–]/g, "-").replace(/[°\s]/g, "").replace(/^(-?\d+),(\d+)$/, "$1.$2"), m = s.match(/^(-?\d*\.?\d+)(?:\/(-?\d*\.?\d+))?$/);
  if (!m) return null;
  const v = m[2] ? Number(m[1]) / Number(m[2]) : Number(m[1]);
  return Number.isFinite(v) ? v : null;
}
/** Reads 14,700 and 1,47,000, where the commas only group the digits. A number like 2,500 can also mean 2.5, so `pick` decides. */
function grouped(text: string): number | null {
  const s = text.trim().replace(/[−–]/g, "-").replace(/\s/g, "");
  return /^-?[1-9]\d{0,2}(,\d{2,3})*,\d{3}(\.\d+)?$/.test(s) ? Number(s.replace(/,/g, "")) : null;
}
/** The reading that fits the question: with grouped digits if that is the answer or a known mistake, if the answer is that large, or if nothing else makes sense. */
function pick(text: string, want: number, known: number[]): number | null {
  const plain = read(text), big = grouped(text);
  return big !== null && (plain === null || (!near(plain, want) && ([want, ...known].some((v) => near(big, v)) || Math.abs(want) >= 1000))) ? big : plain;
}
/** When the mistake isn’t a known one, what the numbers themselves give away. */
function guess(got: number[], want: number[], names: string[]): string {
  const bad = want.flatMap((w, i) => (near(got[i], w) ? [] : [i]));
  if (bad.length < want.length) return `${want.length - bad.length} of ${want.length} are right. Look again at: ${bad.map((i) => names[i]).join(", ")}.`;
  if (want.every((w, i) => near(got[i], -w))) return "The size is right, and the sign is not. Go through your minus signs one by one.";
  if (want.length === 1 && got[0] && near(1 / got[0], want[0])) return "Your fraction is upside down.";
  if (want.length === 1 && (near(got[0], want[0] * 2) || near(got[0] * 2, want[0]))) return "You are off by a factor of exactly 2. Did you lose a 2 on the way, or use one twice?";
  if (want.length === 1 && Math.abs(got[0] - want[0]) < 0.06) return "Very close. Keep more decimals until the end, and round only the result.";
  return "That isn’t it. Compare your first step with the one below.";
}

export function Solve({ id, title, level, ask, fields, slips, hint, steps, fig }: Shown) {
  const [text, setText] = useState(fields.map(() => "")), [teach, setTeach] = useState(""), [right, setRight] = useState(false), [done, setDone] = useState(false);
  const [tries, setTries] = useState(0), [open, setOpen] = useState(0), [help, setHelp] = useState(false);
  // The learner’s last answer is still there. If it was right, so is the whole way below it.
  useEffect(() => {
    const was = solved(`math-${id}`); setDone(was);
    let kept: unknown = null; try { kept = JSON.parse(answered(`math-${id}`) ?? "null"); } catch {}
    if (!Array.isArray(kept) || kept.length !== fields.length) return;
    const old = kept.map(String); setText(old);
    if (was && old.every((t, i) => { const v = pick(t, fields[i].answer, slips.map((s) => s.got[i])); return v !== null && near(v, fields[i].answer); })) setRight(true);
  }, [id]); // eslint-disable-line react-hooks/exhaustive-deps
  const write = (all: string[]) => { setText(all); saveAnswer(`math-${id}`, all.some((t) => t.trim()) ? JSON.stringify(all) : null); };
  const names = fields.map((f, i) => (f.label ?? `number ${i + 1}`).replace(/<annotation.*?<\/annotation>/g, "").replace(/<span class="katex-html".*$/, "").replace(/<[^>]+>/g, "").toLowerCase());
  const check = (e: FormEvent) => {
    e.preventDefault();
    const want = fields.map((f) => f.answer), got = text.map((t, i) => pick(t, want[i], slips.map((s) => s.got[i])));
    if (got.some((v) => v === null)) { setRight(false); setTeach("Write a number in every box, such as 4, -2.5 or 1/3."); return; }
    const mine = got as number[];
    if (mine.every((v, i) => near(v, want[i]))) { setRight(true); setTeach(""); setDone(true); solve(`math-${id}`); return; }
    const known = slips.find((s) => s.got.every((v, i) => near(v, mine[i])));
    setRight(false); setTries(tries + 1); setTeach(known?.teach ?? guess(mine, want, names));
    // An unknown mistake gets the first step, and so does a second wrong answer. The last step holds the answer, so it opens only on a click.
    setOpen((n) => Math.min(steps.length - 1, Math.max(n, known ? tries : tries + 1)));
  };
  const again = () => { write(fields.map(() => "")); setTeach(""); setRight(false); setTries(0); setOpen(0); setHelp(false); };
  const shown = right ? steps.length : open;
  return (
    <figure className="panel code task solve" data-task={`math-${id}`}>
      <figcaption><strong>{title}<small>{level}</small>{done && <em>Solved</em>}</strong><p dangerouslySetInnerHTML={{ __html: ask }} /></figcaption>
      {fig}
      <form onSubmit={check}>
        <div className={fields.length === 4 ? "solve-in four" : "solve-in"}>{fields.map((f, i) => (
          <label key={i}><span dangerouslySetInnerHTML={{ __html: f.label ?? "Your answer" }} />
            <input value={text[i]} inputMode="text" autoComplete="off" onChange={(e) => { write(text.map((t, k) => (k === i ? e.target.value : t))); setRight(false); }} /></label>
        ))}</div>
        <div className="code-do">
          <button className="btn">Check</button>
          <button type="button" className="btn quiet" aria-expanded={help} onClick={() => setHelp(!help)}>Hint</button>
          {tries > 0 && !right && open < steps.length && <button type="button" className="btn quiet" onClick={() => setOpen(open + 1)}>{open ? "Next step" : "Show a step"}</button>}
          {(right || tries > 0) && <button type="button" className="btn quiet" onClick={again}>Try again</button>}
        </div>
      </form>
      {help && <p className="code-help swap-in" dangerouslySetInnerHTML={{ __html: hint }} />}
      <div aria-live="polite">{(right || teach || shown > 0) && <div className="code-out">
        {right && <p className="solve-yes">Right. Here is the whole way, to compare with yours.</p>}
        {teach && <div className="code-teach" key={tries + teach}>{tries > 0 && <strong>What happened</strong>}<p dangerouslySetInnerHTML={{ __html: teach }} /></div>}
        {shown > 0 && <ol className="solve-steps">{steps.slice(0, shown).map((s, i) => <li key={i} className="swap-in" dangerouslySetInnerHTML={{ __html: s }} />)}</ol>}
      </div>}</div>
    </figure>
  );
}
