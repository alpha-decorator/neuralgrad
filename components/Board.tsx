"use client";
import Link from "next/link";
import { useEffect, useRef, useState, useSyncExternalStore, type FormEvent, type ReactNode } from "react";
import { read, readFirst, rename, sync, Trouble, watch, type User } from "@/lib/account";
import { clear, finished, latest, mark, place, share, tally } from "@/lib/place";
import { phone } from "@/lib/power";
import { groups, has, type Subject } from "@/lib/subjects";
import { flip, theme } from "@/lib/theme";
import { load, pause, remove, stands } from "@/lib/tutor";
import { model } from "@/lib/tutor-model";
import { Arrow } from "./Arrow";
import { Dial } from "./Dial";
import { firstName, Fit } from "./Fit";
import { Pick } from "./Pick";
import { useTutor } from "./TutorLoad";

const subjects = groups.flatMap((g) => g.subjects), lessons = subjects.flatMap((s) => [...s.lessons, ...s.deep]), total = lessons.reduce((n, l) => n + l.topics.length, 0);
const count = (n: number, one: string) => `${n.toLocaleString("en")} ${one}${n === 1 ? "" : "s"}`;
/** Topics that no longer exist don’t count. */
const sum = () => ({ topics: lessons.reduce((n, l) => { const done = finished(l.href); return n + l.topics.filter((t) => done.includes(t.id)).length; }, 0), tasks: tally().tasks, path: latest() });
const paths = (s: Subject) => [...s.lessons, ...s.deep].map((l) => l.href);

/** A question before something is deleted. The safe answer has the focus. */
function Sure({ ask, yes, no, onYes, onNo }: { ask: ReactNode; yes: string; no: string; onYes: () => void; onNo: () => void }) {
  return <div className="board-sure swap-in" role="group" aria-label={yes}><p>{ask}</p><div className="row"><button type="button" autoFocus className="btn quiet" onClick={onNo}>{no}</button><button type="button" className="btn quiet bad" onClick={onYes}>{yes}</button></div></div>;
}

/** What is done in each subject, read again after every change. */
function useRows(tasks: Record<string, string>) {
  const [, look] = useState(0);
  useEffect(() => { const f = () => look((n) => n + 1); addEventListener("solved", f); addEventListener("progress", f); return () => { removeEventListener("solved", f); removeEventListener("progress", f); }; }, []);
  // The quizzes of the first section have ids made from their text, and no other section has quizzes.
  const owns = (s: Subject) => { const ids = new Set((tasks[s.name] ?? "").split(" ")), first = s === subjects[0]; return (id: string) => ids.has(id) || (first && /^(ask|sort)-/.test(id)); };
  return subjects.map((s) => {
    const mine = owns(s), p = share(paths(s), mine), of = (ls: Subject["lessons"]) => ({ n: ls.reduce((n, l) => n + l.topics.filter((t) => p.done[l.href]?.includes(t.id)).length, 0), all: ls.reduce((n, l) => n + l.topics.length, 0) });
    const main = of(s.lessons), deep = of(s.deep), level = deep.n && main.n === main.all ? s.deep : s.lessons, i = place(level.map((l) => l.href)), solved = p.solved.length;
    const says = `${main.n === main.all ? "Finished" : `${main.n} of ${count(main.all, "topic")}`}${deep.n ? `, Deep dive ${deep.n} of ${deep.all}` : ""}${solved ? `, ${count(solved, "exercise")}` : ""}`;
    return { s, mine, main, deep, says, done: p.done, to: level[i ?? 0].href, on: [p.done, p.spots, p.text, p.said].some((x) => Object.keys(x).length > 0) || solved > 0 };
  });
}

type Lessons = Subject["lessons"];
const Way = ({ back }: { back?: boolean }) => <svg className="board-way" viewBox="0 0 16 16" aria-hidden><path d={back ? "M10 3 5 8l5 5" : "M6 3l5 5-5 5"} /></svg>;
/** A box to tick. It is half on while only a part is done, and then a tap completes it. */
function Tick({ n, all, name, note, onSet }: { n: number; all: number; name: string; note?: string; onSet: (on: boolean) => void }) {
  return <label className="tick"><input type="checkbox" checked={n === all} ref={(e) => { if (e) e.indeterminate = n > 0 && n < all; }} onChange={() => onSet(n < all)} /><span><strong>{name}</strong>{note && <span>{note}</span>}</span></label>;
}
/** For learners who know something already (the user asked for this): first the subjects, then the lessons of one, with their topics behind a button. */
function Known({ rows, onMark }: { rows: ReturnType<typeof useRows>; onMark: (back: () => void) => void }) {
  const [name, setName] = useState<string | null>(null), [from, setFrom] = useState(""), [open, setOpen] = useState(""), row = rows.find((r) => r.s.name === name);
  if (!row) return (
    <><p className="board-text">Tick what you already know, and it counts as finished. Choose a subject first.</p>
    <ul className="board-minis swap-in">{rows.map(({ s, main, says }) => <li key={s.name}><button type="button" autoFocus={from === s.name} onClick={() => { setName(s.name); setFrom(s.name); setOpen(""); }}><Dial small value={main.n / main.all} /><span><strong>{s.name}</strong><span>{says}</span></span><Way /></button></li>)}</ul></>
  );
  const ids = (l: Lessons[number]) => l.topics.map((t) => t.id), has = (l: Lessons[number], id: string) => !!row.done[l.href]?.includes(id), num = (l: Lessons[number]) => ids(l).filter((t) => has(l, t)).length;
  const set = (ls: Lessons, on: boolean, only?: string) => onMark(mark(ls.map((l) => ({ path: l.href, ids: only ? [only] : ids(l), all: ids(l) })), on));
  const level = (title: string, ls: Lessons, at: { n: number; all: number }) => ls.length > 0 && (
    <section className="board-level" aria-label={title}>
      <Tick n={at.n} all={at.all} name={title} note={`${at.n} of ${count(at.all, "topic")} done`} onSet={(on) => set(ls, on)} />
      <ul>{ls.map((l) => { const n = num(l), all = l.topics.length, on = open === l.href; return (
        <li key={l.href}><div><Tick n={n} all={all} name={l.name} note={n === all ? "Done" : n ? `${n} of ${count(all, "topic")} done` : count(all, "topic")} onSet={(to) => set([l], to)} /><button type="button" className="btn quiet" aria-expanded={on} aria-label={`Topics of ${l.name}`} onClick={() => setOpen(on ? "" : l.href)}>Topics<Way /></button></div>
          {on && <ul className="swap-in">{l.topics.map((t) => <li key={t.id}><Tick n={has(l, t.id) ? 1 : 0} all={1} name={t.name} onSet={(to) => set([l], to, t.id)} /></li>)}</ul>}</li>
      ); })}</ul>
    </section>
  );
  return (
    <div className="swap-in" key={row.s.name}>
      <div className="board-known"><button type="button" autoFocus className="btn quiet" onClick={() => setName(null)}><Way back />All subjects</button><h3>{row.s.name}</h3></div>
      <p className="board-text">Tick what you already know. You can still open it at any time, and its exercises stay unsolved.</p>
      {level(row.s.deep.length ? "All of Move on" : "All lessons", row.s.lessons, row.main)}
      {level("All of Deep dive", row.s.deep, row.deep)}
    </div>
  );
}

type Undo = { name: string; back: () => void } | null;
/** The dial, the numbers and the subjects. “Clear progress” turns the same list into one where each subject can be cleared, so nothing is deleted by accident and nobody has to look elsewhere. The question and “Undo” always stand below the heading. */
function Progress({ tasks, undo, setUndo }: { tasks: Record<string, string>; undo: Undo; setUndo: (u: Undo) => void }) {
  const rows = useRows(tasks), on = rows.filter((r) => r.on), off = rows.filter((r) => !r.on), topics = rows.reduce((n, r) => n + r.main.n + r.deep.n, 0);
  const [edits, setEdits] = useState(false), [sure, setSure] = useState<string | null>(null), edit = edits && on.length > 0, [marks, setMarks] = useState(false), [back, setBack] = useState<(() => void) | null>(null);
  const ended = lessons.filter((l) => { const d = finished(l.href); return l.topics.every((t) => d.includes(t.id)); }).length;
  const chosen = on.find((r) => r.s.name === sure), all = sure === "";
  const wipe = () => { const back = chosen ? clear(paths(chosen.s), chosen.mine) : clear(null, () => true); setSure(null); if (all) setEdits(false); setUndo({ name: chosen?.s.name ?? "All your progress", back }); void sync(); };
  if (marks) return (
    <>
      <div className="board-head"><h2 id="b-head">Mark as done</h2><div className="row">{back && <button type="button" className="btn quiet swap-in" aria-label="Undo the last tick" onClick={() => { back(); setBack(null); }}>Undo</button>}<button type="button" className="btn quiet" onClick={() => { setMarks(false); setBack(null); void sync(); }}>Close</button></div></div>
      <div className="board-sum marks"><Dial value={topics / total}><strong>{topics.toLocaleString("en")}</strong><span>of {total} topics</span></Dial><div><Known rows={rows} onMark={(f) => setBack(() => f)} /></div></div>
    </>
  );
  const mode = (to: boolean) => { setEdits(to); setSure(null); };
  return (
    <>
      <div className="board-head"><h2 id="b-head">{edit ? "Clear progress" : "Your progress"}</h2>
        <div className="row">{!edit && <button type="button" className="btn quiet" onClick={() => { setMarks(true); setSure(null); setUndo(null); }}>Mark as done</button>}{edit && sure === null && <button type="button" className="btn quiet bad" onClick={() => setSure("")}>Clear everything</button>}{on.length > 0 && <button type="button" className="btn quiet" onClick={() => mode(!edit)}>{edit ? "Close" : "Clear progress"}</button>}</div>
      </div>
      {(chosen || all) && <Sure key={sure} ask={<><strong>{chosen ? `Clear ${chosen.s.name}?` : "Clear everything?"}</strong> This deletes the finished topics, solved exercises, answers and programs {chosen ? "of this subject" : `of ${count(on.length, "subject")}`}, here and in your account.</>} yes={chosen ? `Clear ${chosen.s.name}` : "Yes, clear everything"} no="Keep it" onNo={() => setSure(null)} onYes={wipe} />}
      <div role="status">{undo && sure === null && <p className="board-note swap-in"><span>{undo.name} is cleared.</span><button type="button" autoFocus className="btn quiet" onClick={() => { undo.back(); setUndo(null); void sync(); }}>Undo</button></p>}</div>
      <div className="board-sum">
        <Dial value={topics / total}><strong>{topics.toLocaleString("en")}</strong><span>of {total} topics</span></Dial>
        <div>
          <dl className="board-stats"><div><dt>Lessons finished</dt><dd>{ended}</dd></div><div><dt>Exercises solved</dt><dd>{tally().tasks.toLocaleString("en")}</dd></div><div><dt>Subjects started</dt><dd>{on.length} <small>of {subjects.length}</small></dd></div></dl>
          {on.length > 0 && <ul className="board-minis">{on.map(({ s, main, says, to }) => {
            const what = <><Dial small value={main.n / main.all} /><span><strong>{s.name}</strong><span>{says}</span></span></>;
            return <li key={s.name} className={sure === s.name ? "on" : undefined}>{edit ? <><div>{what}</div><button type="button" className="btn quiet swap-in" aria-label={`Clear ${s.name}`} onClick={() => setSure(s.name)}>Clear</button></> : <Link href={to}>{what}</Link>}</li>;
          })}</ul>}
          {off.length > 0 && !edit && <p className="board-text board-off">{on.length ? "Not started yet: " : "Start with: "}{off.map(({ s, to }, i) => <span key={s.name}>{i > 0 && " "}<Link href={to}>{s.name}</Link></span>)}</p>}
        </div>
      </div>
    </>
  );
}

function Profile({ user, how }: { user: User; how: string }) {
  const [light, setLight] = useState(false), [name, setName] = useState<string | null>(null), [bad, setBad] = useState(""), [busy, setBusy] = useState(false), box = useRef<HTMLDivElement>(null);
  useEffect(() => { const f = () => setLight(theme() === "light"); f(); addEventListener("themechange", f); return () => removeEventListener("themechange", f); }, []);
  const turn = (i: number) => { if ((i === 1) === light) return; const q = box.current!.querySelectorAll("button")[i].getBoundingClientRect(); flip(q.left + q.width / 2, q.top + q.height / 2); };
  const save = async (e: FormEvent) => {
    e.preventDefault(); const to = name!.trim(); if (busy) return; if (!to) return setBad("What should we call you?"); if (to === user.name) return setName(null);
    setBusy(true); setBad(""); try { await rename(to); setName(null); } catch (x) { setBad(x instanceof Trouble ? x.message : "Something went wrong. Try again."); } setBusy(false);
  };
  return (
    <dl className="board-list">
      <div><dt>Name</dt><dd>{name === null ? <><span>{user.name || "No name yet"}</span><button type="button" className="btn quiet" aria-label="Change your name" onClick={() => setName(user.name)}>Change</button></>
        : <form className="board-name swap-in" onSubmit={save} noValidate><div className={`entry-box${bad ? " bad" : ""}`}><input autoFocus aria-label="Your name" autoComplete="name" maxLength={80} value={name} aria-invalid={!!bad} aria-describedby="name-help" onChange={(e) => { setName(e.target.value); setBad(""); }} onKeyDown={(e) => { if (e.key === "Escape") { setName(null); setBad(""); } }} /></div><div className="row"><button className="btn quiet" disabled={busy}>{busy ? "Saving…" : "Save"}</button><button type="button" className="btn quiet" onClick={() => { setName(null); setBad(""); }}>Cancel</button></div><p id="name-help" className="entry-trouble" role="alert">{bad}</p></form>}</dd></div>
      <div><dt>Email</dt><dd><span>{user.email}</span></dd></div>
      <div><dt>Theme</dt><dd><div ref={box}><Pick label="Theme" items={["Dark", "Light"]} at={light ? 1 : 0} onPick={turn} /></div></dd></div>
      <div><dt>Progress</dt><dd role="status"><span className={`board-sync ${how}`}>{how === "saved" ? "Saved in your account" : how === "saving" ? "Saving" : "Not yet in your account"}</span>{how === "waiting" && <button type="button" className="btn quiet" onClick={() => sync(true)}>Try again</button>}</dd></div>
    </dl>
  );
}

/** The model lies in this browser and not in the account, so everything here is only about this computer. */
function Tutor() {
  const { phase, at, no } = useTutor(), [sure, setSure] = useState<"" | "load" | "delete">(""), [gone, setGone] = useState(false);
  if (phone()) return <p className="board-text">The tutor answers questions about the lesson. It needs a computer, so there is nothing of it on this device.</p>;
  const { here, at: kept } = stands(), loads = phase === "load", part = here ? 1 : loads ? Math.max(at, kept) : kept, mb = Math.round(part * model.size);
  const text = here ? "Ask it about anything in a lesson. It runs in your browser, and your questions stay on this computer." : loads ? "It is on its way. You can go on learning, and it comes along." : part ? "The download is paused. It goes on from here whenever you like."
    : no ? "This computer can’t run the tutor smoothly. The hints in the lessons work without it." : `The tutor answers questions about the lesson. It runs on your own computer, and needs a download of ${model.size} MB.`;
  return (
    <div className={part > 0 || !no ? "board-sum mid" : undefined}>
      {(part > 0 || !no) && <Dial value={part}><strong>{mb}</strong><span>{here ? "MB, ready" : `of ${model.size} MB`}</span></Dial>}
      <div><p className="board-text" role="status">{gone && !part ? `The tutor is deleted. ` : ""}{text}</p>
      {sure ? <Sure ask={sure === "load" ? `This downloads ${model.size} MB. You can pause it at any time.` : "This frees the space on this computer. To use the tutor again, you have to download it again."} yes={sure === "load" ? "Download" : "Delete the tutor"} no={sure === "load" ? "Not now" : "Keep it"} onNo={() => setSure("")} onYes={() => { if (sure === "load") { setGone(false); load(); } else { setGone(true); void remove(); } setSure(""); }} />
        : <div className="row">
          {loads ? <button type="button" className="btn quiet" onClick={pause}>Pause</button> : !here && !no && (part ? <button type="button" className="btn quiet" onClick={load}>Go on</button> : <button type="button" className="btn quiet" onClick={() => setSure("load")}>Download the tutor</button>)}
          {part > 0 || loads ? <button type="button" className="btn quiet" onClick={() => setSure("delete")}>Delete the tutor</button> : null}
        </div>}</div>
    </div>
  );
}

const TABS = ["Profile", "Progress", "Tutor"];
/** The page of the learner: where to go on, and below it one section at a time. The address keeps the open one (#progress). */
export function Board({ user, tasks, out }: { user: User; tasks: Record<string, string>; out: ReactNode }) {
  const { sync: how } = useSyncExternalStore(watch, read, readFirst), [seen, setSeen] = useState(sum), [tab, setTab] = useState(0), [undo, setUndo] = useState<Undo>(null);
  useEffect(() => { const f = () => { const i = TABS.findIndex((t) => `#${t.toLowerCase()}` === location.hash); if (i >= 0) setTab(i); }; f(); addEventListener("hashchange", f); return () => removeEventListener("hashchange", f); }, []);
  const turn = (i: number) => { setTab(i); history.replaceState(history.state, "", `#${TABS[i].toLowerCase()}`); };
  useEffect(() => { const look = () => setSeen(sum()); look(); addEventListener("solved", look); return () => removeEventListener("solved", look); }, []);
  const next = lessons.find((l) => l.href === seen.path), part = next && subjects.find((s) => has(s, next.href));
  return (
    <div className="board">
      <header>
        <div>
          <h1>Hello, {user.name || user.email}</h1>
          <p className="entry-lead">{seen.topics || seen.tasks ? <>You have finished <b>{count(seen.topics, "topic")}</b> and solved <b>{count(seen.tasks, "exercise")}</b>.</> : "Your progress will stand here after the first topic."}{next && part && <> You stopped at <b>{next.name}</b>, in {part.name}.</>}</p>
          <Link className="btn big" href={next?.href ?? (seen.topics ? "/#curriculum" : lessons[0].href)}>{next ? "Go on" : seen.topics ? "Choose a lesson" : "Start the first lesson"}<Arrow /></Link>
        </div>
        <div className="entry-side"><Fit at={Math.max(0.06, Math.min(1, seen.topics / total))} word={firstName(user.name) || "Hello"} /></div>
      </header>
      <Pick label="Sections of your account" items={TABS} at={tab} onPick={turn} />
      <section key={tab} className="board-card swap-in" aria-labelledby="b-head">
        {tab !== 1 && <h2 id="b-head">{tab ? "The tutor" : "Profile"}</h2>}
        {tab === 0 ? <><Profile user={user} how={how} /><div className="board-end">{out}</div></> : tab === 1 ? <Progress tasks={tasks} undo={undo} setUndo={setUndo} /> : <Tutor />}
      </section>
    </div>
  );
}
