"use client";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import type { Snippet } from "@/lib/python-code";
import { examples, hide, PUBLIC } from "@/lib/show-examples";
import { answered, mine, saveAnswer, saveMine, solve, solved } from "@/lib/place";
import { current, libraries, run, stop, warm, watch, type Fault, type Library, type Reply, type Step } from "@/lib/run";
import { Picture } from "./Picture";
import type { Editor } from "./editor";

/** What each error means, in plain words. Python’s own message is always shown too. */
const plain: Record<string, string> = {
  SyntaxError: "Python can’t read this line. Look for a missing colon, bracket or quote, here or on the line above.",
  IndentationError: "The spaces at the start of this line don’t fit. Lines that belong together start at the same place.",
  NameError: "Python doesn’t know this name. Check the spelling, and that the name was made before this line.",
  UnboundLocalError: "A name that gets a value inside a function belongs to this function. Here it is read before it has a value.",
  TypeError: "These kinds of values don’t go together here, such as text with a number.",
  ValueError: "The kind of value is right, but its content isn’t, such as int(\"closed\").",
  IndexError: "There is no item at that position. Remember that counting starts at 0.",
  KeyError: "The dictionary has no such key. Check the spelling, or use .get().",
  ZeroDivisionError: "Something was divided by zero. Is a list empty?",
  AttributeError: "This kind of value doesn’t have what you wrote after the dot.",
  FileNotFoundError: "There is no file with that name here. Check the spelling.",
  ModuleNotFoundError: "That module isn’t available on this page.",
  RecursionError: "A function keeps calling itself and never stops.",
};
const ended: Record<string, string> = {
  TooLong: "Stopped after 10 seconds. Is there a loop that never ends?",
  TooMuch: "Stopped, because it went on for too long. Is there a loop that never ends?",
  Stopped: "Stopped.",
  NoPython: "Python couldn’t be loaded. Check your connection and press Run again.",
  Broken: "Something went wrong on our side. Press Run again.",
};
/** The class of an object that lacks an attribute, if the learner wrote it. A list or a table needs another sentence. */
const theirs = (e: Fault, text: string) => { const c = e.last.match(/'(\w+)' object has no attribute/)?.[1]; return !!c && new RegExp(`class ${c}\\b`).test(text); };
const explain = (e: Fault, text: string) => /\b___\b/.test(text) ? "Replace ___ with your own code first." : libraries(text).includes("pandas") && e.kind === "KeyError" ? "The table has no column or row with that name. Print table.columns, and compare the spelling and the capital letters." : /takes \d+ positional arguments? but \d+ (was|were) given/.test(e.last) ? `The call hands over more values than the definition has names for.${/\w\.\w+\(\) takes/.test(e.last) ? " For a method, the object itself comes first, so its definition must begin with self." : ""}` : /missing \d+ required positional argument.*'self'/.test(e.last) ? "The method was called on the class. Make an object first, with brackets after the name of the class." : /'NoneType' object has no attribute/.test(e.last) ? "There is None where an object was expected. Often it comes from a function or method that has no return." : /object is not callable/.test(e.last) ? "The brackets stand behind something that isn’t a function. Perhaps a value has the same name as a function, and hides it." : theirs(e, text) ? "The object has nothing with this name. Check the spelling, and that it was stored with self. in front." : /\bbroadcast|cannot reshape|matmul/.test(e.last) ? "The shapes don’t fit together. Print the shape of each array just before this line." : plain[e.kind];

const Mark = ({ ok }: { ok?: boolean }) => <svg className={ok ? "mark-ok" : "mark-no"} viewBox="0 0 16 16" role="img" aria-label={ok ? "right" : "not yet"}><path d={ok ? "m3 8.500 3.200 3.200L13 5" : "M4 4l8 8M12 4l-8 8"} /></svg>;
const Icon = ({ d }: { d: string }) => <svg className="code-icon" viewBox="0 0 16 16" aria-hidden><path d={d} /></svg>;
const Chevron = () => <svg className="code-icon code-chev" viewBox="0 0 16 16" aria-hidden><path d="m4 6 4 4 4-4" /></svg>;
const Lock = () => <svg className="code-icon" viewBox="0 0 16 16" aria-hidden><path d="M4 7.200h8v6H4zM5.700 7V5.300a2.300 2.300 0 0 1 4.600 0V7" /></svg>;
/** A part of the problem that can be put away. */
const Fold = ({ name, on, flip, children }: { name: string; on: boolean; flip: () => void; children: ReactNode }) => <div className="code-fold"><button aria-expanded={on} onClick={flip}>{name}<Chevron /></button><div hidden={!on}>{children}</div></div>;
/** Words between backticks are code. */
export const Say = ({ children }: { children: string }) => children.split("`").map((p, i) => (i % 2 ? <code key={i}>{p}</code> : p));

const version: Record<Library, string> = { numpy: "NumPy 2.4", pandas: "Pandas 3.0", matplotlib: "Matplotlib 3.10" };
/** The rows of an array stay below each other. */
const grid = (s: string) => (/array\(|\n/.test(s) ? "grid" : undefined);
const tidy = (s: string) => s.toLowerCase().replace(/[“”"’‘]/g, "'").replace(/\s+/g, "").replace(/\.$/, "");
const agrees = (said: string, { answer, ok = [] }: NonNullable<Snippet["guess"]>) => [answer, ...ok].some((a) => tidy(a) === tidy(said) || tidy(a) === `'${tidy(said)}'`);

/** A small Python workspace. A sample is predicted, run and then changed; a task has a problem beside the editor and test cases below it. */
export function Code({ id, file, code, files = {}, guess, steps: canStep, task, move, onSolved, late }: Snippet & { onSolved?: () => void; /** Load Python only when something runs. */ late?: boolean }) {
  const python = useSyncExternalStore(watch, current, () => "off" as const);
  const job = task ?? move;
  const [text, setText] = useState(code), [tab, setTab] = useState(file), [wrote, setWrote] = useState<Record<string, string>>({});
  const [busy, setBusy] = useState<"" | "run" | "check" | "trace">(""), [out, setOut] = useState(""), [reply, setReply] = useState<Reply | null>(null);
  const [said, setSaid] = useState(""), [told, setTold] = useState(false), [ran, setRan] = useState(false);
  const [tries, setTries] = useState(0), [help, setHelp] = useState<"" | "hint" | "solution">(""), [done, setDone] = useState(false), [old, setOld] = useState<string | null>(null);
  const [walk, setWalk] = useState<Step[] | null>(null), [at, setAt] = useState(0), [pane, setPane] = useState<"cases" | "output">(task ? "cases" : "output"), [one, setOne] = useState(0);
  const [spot, setSpot] = useState([1, 1]), [big, setBig] = useState(false), [canGrow, setCanGrow] = useState(false);
  const frame = useRef<HTMLElement>(null), box = useRef<HTMLDivElement>(null), ed = useRef<Editor | null>(null), latest = useRef(code), go = useRef<(k: "run" | "check" | "trace") => void>(() => {});
  const cases = examples({ task: job, files }), open4 = task ? PUBLIC : cases.length;
  const [asked, setAsked] = useState(true), [shownEg, setShownEg] = useState(!task?.goal), [below, setBelow] = useState(true), [aim, setAim] = useState(true);

  const start = async (kind: "run" | "check" | "trace") => {
    setBusy(kind); setOut(""); setReply(null); setWalk(null); setTab(file); setRan(true); setBelow(true); ed.current?.mark(null);
    if (kind !== "check") setPane("output");
    const r = await run({ kind, code: latest.current, name: file, files, tests: task ? hide(task, files) : job?.tests, ...(kind === "check" && job ? { start: code, slips: job.slips?.map(([from, to, why]): [string, string] => [job.solution.replace(from, () => to), why]) } : {}) }, (more) => setOut((o) => o + more));
    if (r.error?.kind === "Replaced") { setBusy(""); return; }
    setBusy(""); setWrote(r.files ?? {});
    if (kind === "trace" && r.steps?.length) { setWalk(r.steps); setAt(0); setReply(r.error ? { ...r } : null); return; }
    setReply(r);
    if (r.error?.line) ed.current?.mark({ line: r.error.line, kind: "bad" });
    if (kind === "check") {
      setPane(r.error ? "output" : "cases");
      setOne(Math.max(0, cases.findIndex((c) => !r.results?.[c.n]?.ok)));
      if (!r.error && r.results?.every((t) => t.ok)) { solve(id); setDone(true); onSolved?.(); } else { setTries(tries + 1); if (tries) setHelp((h) => h || "hint"); }
    }
  };
  go.current = start;

  // Python starts loading with the page, while the learner is still reading. The editor waits until it is first seen.
  useEffect(() => {
    const kept = mine(id); if (kept !== null) { latest.current = kept; setText(kept); }
    const guessed = answered(`guess-${id}`); if (guessed !== null) { setSaid(guessed); setTold(true); }
    setDone(solved(id)); setCanGrow("showPopover" in HTMLElement.prototype); if (!late) warm(libraries(code));
    let gone = false;
    const see = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      see.disconnect();
      import("./editor").then(({ open }) => {
        if (gone || !box.current) return;
        box.current.replaceChildren();
        ed.current = open(box.current, latest.current, `Python code, ${file}. Press Escape, then Tab, to leave the editor.`, {
          change: (s) => { latest.current = s; setText(s); saveMine(id, s === code ? null : s); setWalk(null); },
          run: () => go.current("run"), test: () => go.current("check"), at: (l, c) => setSpot([l, c]),
        });
      });
    }, { rootMargin: "300px" });
    see.observe(box.current!);
    return () => { gone = true; see.disconnect(); ed.current?.end(); ed.current = null; };
  }, [id, file, code]);

  // Fills the window as a popover: it lies above everything, and works on phones that have no full screen for pages.
  useEffect(() => {
    const el = frame.current;
    if (!big || !el) return;
    const root = document.documentElement, y = scrollY, leave = (e: KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented) setBig(false); };
    el.setAttribute("popover", "manual"); el.showPopover(); root.style.overflow = "hidden";
    addEventListener("keydown", leave);
    return () => { removeEventListener("keydown", leave); el.removeAttribute("popover"); root.style.overflow = ""; scrollTo({ top: y, behavior: "instant" }); };
  }, [big]);

  const step = walk?.[at];
  useEffect(() => { if (step) ed.current?.mark(step.end ? null : { line: step.line, kind: "now" }); }, [step]);

  const put = (s: string) => { latest.current = s; setText(s); ed.current?.set(s); saveMine(id, s === code ? null : s); };
  /** Back to the beginning. The learner’s code is kept, in case they want it back. A solved task stays solved. */
  const reset = () => { setOld(latest.current === code ? null : latest.current); put(code); setReply(null); setOut(""); setWalk(null); setWrote({}); setHelp(""); setTab(file); ed.current?.mark(null); if (task) setPane("cases"); };
  const back = () => { if (old !== null) put(old); setOld(null); };
  const guessAgain = () => { setTold(false); setSaid(""); saveAnswer(`guess-${id}`, null); requestAnimationFrame(() => document.getElementById(`say-${id}`)?.focus({ preventScroll: true })); };
  const predict = (e: FormEvent) => { e.preventDefault(); if (!said.trim()) return; setTold(true); saveAnswer(`guess-${id}`, said); start("run"); };
  const grow = () => setBig(!big);
  const tabs = { ...files, ...wrote }, names = [file, ...Object.keys(tabs)], shown = tab !== file && tab in tabs ? tab : file;
  const e = reply?.error, screen = step ? step.out : out, waiting = busy && python !== "ready";
  const marks = !e && reply?.results || null, right = marks?.filter((t) => t.ok).length ?? 0, other = marks?.filter((t, i) => !t.ok && !cases.some((r) => r.n === i)) ?? [];
  const now = cases[one], got = now && marks?.[now.n];
  // A sample asks for its change only once it has been run.
  const asks = !!task || (!!move && (ran || done));
  const state = busy ? (waiting ? "Starting Python…" : busy === "check" ? "Testing…" : "Running…") : e ? (e.kind in ended ? "Stopped" : e.kind) : marks ? `${right} of ${marks.length} tests passed` : reply ? "Finished" : python === "ready" || (late && python !== "failed") ? "Ready" : python === "failed" ? "Offline" : "Python is loading";
  const undo = old !== null && text === code, again = undo || ((tries > 0 || done) && (text !== code || !!reply));
  const helpers = job && <>
    <button className="btn quiet" aria-expanded={help === "hint"} onClick={() => setHelp(help === "hint" ? "" : "hint")}>Hint</button>
    {(tries > 0 || done) && <button className="btn quiet" aria-expanded={help === "solution"} onClick={() => setHelp(help === "solution" ? "" : "solution")}>Solution</button>}
  </>;
  const helped = <>
    {help === "hint" && <p className="code-help swap-in">{job!.hint}</p>}
    {help === "solution" && <pre className="code-data swap-in" tabIndex={0} aria-label="Solution">{job!.solution}</pre>}
  </>;

  return (
    <figure ref={frame} data-task={task && id} className={`panel code${task ? " task" : ""}${task && !asked && !shownEg && !(task.goal && aim) ? " slim" : ""}`}><div className="code-in">
      {task && <div className="code-brief">
        <figcaption><strong>{task.title}</strong><span className={`code-level ${(task.level ?? "Easy").replace(" ", "-").toLowerCase()}`}>{task.level ?? "Easy"}</span>{done && <em>Solved</em>}</figcaption>
        <Fold name="Question" on={asked} flip={() => setAsked(!asked)}><p><Say>{task.text}</Say></p></Fold>
        {task.goal && <Fold name="Your goal" on={aim} flip={() => setAim(!aim)}><img className="code-goal" src={task.goal} alt={`The chart to make. ${cases[0]?.output.split("\n").join(". ") ?? ""}`} width={500} height={340} /></Fold>}
        <Fold name="Examples" on={shownEg} flip={() => setShownEg(!shownEg)}>{cases.slice(0, 3).map((r, i) => <dl className="code-eg" key={r.n} aria-label={`Example ${i + 1}`}><dt>Input</dt><dd className={r.input.includes("\n") ? "grid" : undefined}>{r.input}</dd><dt>Output</dt><dd className={grid(r.output)}>{r.output}</dd></dl>)}</Fold>
        <div className="code-aid">{helpers}</div>
        {helped}
      </div>}
      <div className="code-desk">
        <div className="code-top">
          <div role="group" aria-label="Files">{names.map((n) => <button key={n} className="code-file" aria-pressed={n === shown} onClick={() => setTab(n)}>{n}</button>)}</div>
          <div>
            {text !== code && <button className="code-tool" onClick={reset} title="Start over"><Icon d="M3.500 8a4.500 4.500 0 1 0 1.400-3.250M3.500 2.500v2.700h2.700" /><span>Start over</span></button>}
            {canGrow && <button className="code-tool" onClick={grow} aria-label={big ? "Leave full screen" : "Full screen"} title={big ? "Leave full screen" : "Full screen"}><Icon d={big ? "M6 2.500V6H2.500M10 2.500V6h3.500M6 13.500V10H2.500M10 13.500V10h3.500" : "M2.500 6V2.500H6M10 2.500h3.500V6M2.500 10v3.500H6M10 13.500h3.500V10"} /></button>}
          </div>
        </div>
        <div className="code-edit" ref={box} hidden={shown !== file} suppressHydrationWarning><pre dangerouslySetInnerHTML={{ __html: text.replace(/&/g, "&amp;").replace(/</g, "&lt;") }} /></div>
        {shown !== file && <pre className="code-data" tabIndex={0} aria-label={shown}>{tabs[shown]}</pre>}

        {guess && <form className="code-guess" onSubmit={predict}>
          <label htmlFor={`say-${id}`}>{guess.q}</label>
          {told ? <><p className="swap-in"><strong>{agrees(said, guess) ? `Yes, ${guess.answer}.` : `You wrote ${said.trim()}. It is ${guess.answer}.`}</strong> {guess.why}</p><button type="button" className="btn quiet again" onClick={guessAgain}>Try again</button></>
            : <div><input id={`say-${id}`} value={said} onChange={(e) => setSaid(e.target.value)} placeholder="Type what you expect" autoComplete="off" autoCapitalize="off" spellCheck={false} /><button className="btn">Run and compare</button></div>}
        </form>}
        {!task && asks && <div className="code-move swap-in"><strong>Now write it yourself{done && <em>Solved</em>}</strong><p><Say>{move!.text}</Say></p></div>}

        <div className="code-do">
          {busy ? <button className="btn" onClick={() => stop()}>Stop</button> : <>
            <button className={asks || (guess && !told) ? "btn quiet" : "btn"} onClick={() => start("run")} title="Ctrl or ⌘ + Enter"><Icon d="M5 3.200v9.600L12.500 8z" />Run</button>
            {asks && <button className="btn" onClick={() => start("check")} title="Shift + Ctrl or ⌘ + Enter">Run tests</button>}
            {canStep && <button className="btn quiet" onClick={() => start("trace")}>Step by step</button>}
            {asks && again && <button className="btn quiet" onClick={undo ? back : reset}>{undo ? "Bring back my code" : "Try again"}</button>}
            {!task && asks && helpers}
          </>}
        </div>
        {!task && helped}

        {(task || busy || reply || walk) && <div className="code-out">
          {cases.length > 0 && asks && <div className="code-panes" role="group" aria-label="Results">
            <button aria-pressed={pane === "cases"} onClick={() => { setPane("cases"); setBelow(true); }}>Test cases{marks && <Mark ok={right === marks.length} />}</button>
            <button aria-pressed={pane === "output"} onClick={() => { setPane("output"); setBelow(true); }}>Output</button>
            <button className="code-shut" aria-expanded={below} onClick={() => setBelow(!below)}>{below ? "Collapse" : "Expand"}<Chevron /></button>
          </div>}
          <div className="code-below" hidden={!below && asks && cases.length > 0}><div aria-live="polite">
          {marks && <p className={`code-score${right === marks.length ? " all" : ""}`}>{right === marks.length ? "All tests passed" : `${right} of ${marks.length} tests passed`}</p>}
          {reply?.teach && <div className="code-teach"><strong>What happened</strong><p>{reply.teach}</p></div>}
          {reply?.unseen && !reply.error && <p className="code-help">A chart is ready, but nothing shows it yet. End the program with plt.show().</p>}
          {reply?.pictures && <div className="code-pictures">{reply.pictures.map((p, i) => <Picture key={i} {...p} />)}</div>}
          {other.length > 0 && <ul className="code-tests">{other.map((t) => <li key={t.say}><Mark /><span><b>Not yet: </b>{t.say}</span></li>)}</ul>}
          </div>
          {pane === "cases" && asks && now ? <div className="code-case">
            <div className="code-chips" role="group" aria-label="Test cases">{cases.map((r, i) => <button key={r.n} aria-pressed={i === one} onClick={() => setOne(i)}>{marks ? <Mark ok={marks[r.n]?.ok} /> : i >= open4 && <Lock />}{i < open4 ? `Case ${i + 1}` : `Private ${i + 1 - open4}`}</button>)}</div>
            {one >= open4 ? <p className="code-private"><Lock /><span>{!marks ? "This case is private. After you run the tests, you see only whether your code passes it." : marks[now.n]?.ok ? "Your code passes this private case." : "Your code doesn’t pass this private case yet. Its input stays hidden, so think of unusual inputs: something empty, equal values, zero, or a value exactly on a limit."}</span></p> : <dl>
              <dt>Input</dt><dd className={now.input.includes("\n") ? "grid" : undefined}>{now.input}</dd>
              <dt>Expected{now.of && <span>{now.of}</span>}</dt><dd className={grid(now.output)}>{now.output}</dd>
              {got && <><dt>Yours</dt><dd className={`${got.ok ? "ok" : "no"} ${grid(got.got) ?? ""}`}>{got.got}</dd></>}
            </dl>}
          </div> : <>
            {step && <div className="code-walk">
              <div className="code-steps">
                <button className="btn quiet" disabled={!at} onClick={() => setAt(at - 1)}>Back</button>
                <button className="btn" disabled={at === walk!.length - 1} onClick={() => setAt(at + 1)}>Next step</button>
                <span>{step.end ? "The end" : step.back != null ? `${step.fn} gives back ${step.back}` : `About to run line ${step.line}`}</span>
              </div>
              <dl>{[...(step.own ?? []).map(([k, v]) => [`${k} (in ${step.fn})`, v]), ...step.vars].map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}{!step.vars.length && !step.own?.length && <div><dd>No names yet</dd></div>}</dl>
            </div>}
            {(!asks || !cases.length || step) && <strong>Output</strong>}
            {waiting ? <p className="code-wait">{python === "failed" ? "Trying again…" : libraries(code).length ? `Starting Python and ${libraries(code).map((n) => version[n].split(" ")[0]).join(" and ")}. The first time can take up to half a minute.` : "Starting Python. The first time takes a few seconds."}</p>
              : <pre tabIndex={0} aria-label="Output">{screen || (busy ? " " : e || step ? "" : reply ? "Nothing was printed." : "Press Run to see what your program prints.")}</pre>}
            {e && (e.text ? <><pre className="code-err" tabIndex={0} aria-label="Error">{e.text.trimEnd()}</pre>{!reply?.teach && explain(e, text) && <p className="code-help">{explain(e, text)}</p>}</> : <p className="code-help">{ended[e.kind]}</p>)}
          </>}
          </div>
        </div>}
        <div className="code-status"><span className={busy ? "on" : e ? "bad" : marks && right === marks.length ? "good" : ""}>{state}</span>{reply?.ms !== undefined && !busy && <span>{reply.ms} ms</span>}<span>Ln {spot[0]}, Col {spot[1]}</span><span className="code-wide">Spaces: 4</span><span className="code-wide">{["Python 3.14", ...libraries(code).map((n) => version[n])].join(", ")}</span></div>
      </div>
    </div></figure>
  );
}
