"use client";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { books, type Book } from "@/lib/course";
import type { Args } from "@/lib/args";
import { args as matplotlibArgs } from "@/lib/matplotlib-args";
import { args as matplotlibDeepArgs } from "@/lib/matplotlib-deep-args";
import { args as numpyArgs } from "@/lib/numpy-args";
import { args as numpyDeepArgs } from "@/lib/numpy-deep-args";
import { terms as numpyDeep } from "@/lib/numpy-deep-terms";
import { args as pandasArgs } from "@/lib/pandas-args";
import { args as pandasDeepArgs } from "@/lib/pandas-deep-args";
import { args as pythonArgs } from "@/lib/python-args";
import { args as deepArgs } from "@/lib/python-deep-args";
import { terms as matplotlibDeep } from "@/lib/matplotlib-deep-terms";
import { terms as matplotlib } from "@/lib/matplotlib-terms";
import { terms as numpy } from "@/lib/numpy-terms";
import { terms as pandasDeep } from "@/lib/pandas-deep-terms";
import { terms as pandas } from "@/lib/pandas-terms";
import { terms as pythonDeep } from "@/lib/python-deep-terms";
import { terms as python } from "@/lib/python-terms";
import { finish, finished, forget, keep, resume, solved } from "@/lib/place";
import { Arrow } from "./Arrow";
import { Toc } from "./Toc";
import { Trail } from "./Trail";

const functions: Partial<Record<Book, Args>> = { python: pythonArgs, pythonDeep: deepArgs, numpy: numpyArgs, numpyDeep: numpyDeepArgs, pandas: pandasArgs, pandasDeep: pandasDeepArgs, matplotlib: matplotlibArgs, matplotlibDeep: matplotlibDeepArgs };
/** Text in which code stands between ` signs. */
const Said = ({ text }: { text: string }) => text.split("`").map((t, i) => (i % 2 ? <code key={i}>{t}</code> : t));
const END = "finish", Now = createContext<{ cur: string; book: Book }>({ cur: "", book: "basics" });

/** One lesson, one topic on screen at a time. The address keeps the topic, so links and the Back button work. */
export function Stage({ book, at, lead, children }: { book: Book; at: number; lead: string; children: ReactNode }) {
  const { lessons, home } = books[book], lesson = lessons[at], next = lessons[at + 1], path = lesson.href;
  const steps = [...lesson.topics.map((t) => t.id), END], names = [...lesson.topics.map((t) => t.name), "Finish"];
  const [cur, setCur] = useState(steps[0]);
  const [dir, setDir] = useState("");
  const [done, setDone] = useState<string[]>([]);
  const [back, setBack] = useState(false);
  const [ready, setReady] = useState(false);
  const settled = useRef(false), y = useRef(0), now = useRef(cur), box = useRef<HTMLElement>(null), dock = useRef<HTMLDivElement>(null);
  const [tasks, setTasks] = useState({ right: 0, all: 0 }), [away, setAway] = useState(false);
  const i = steps.indexOf(cur), key = steps.join();

  const show = useCallback((id: string, top = 0) => {
    const all = key.split(",");
    setDir(all.indexOf(id) < all.indexOf(now.current) ? "back" : "on");
    now.current = id; y.current = top; setCur(id);
  }, [key]);
  const go = (n: number) => {
    if (steps[n] === cur) return;
    history.pushState(null, "", `#${steps[n]}`);
    settled.current = true; show(steps[n]); setBack(false);
    box.current?.focus({ preventScroll: true });
  };

  useLayoutEffect(() => {
    const all = key.split(","), hash = () => location.hash.slice(1), old = resume(path);
    setDone(finished(path));
    if (all.includes(hash())) show(hash(), old?.step === hash() ? old.y : 0);
    else if (old && all.includes(old.step) && old.step !== END && (old.step !== all[0] || old.y > 200)) { show(old.step, old.y); setBack(true); }
    setDir(""); setReady(true);
    const moved = () => { const h = hash() || all[0]; if (all.includes(h) && h !== now.current) { show(h); setBack(false); } };
    addEventListener("popstate", moved); addEventListener("hashchange", moved);
    return () => { removeEventListener("popstate", moved); removeEventListener("hashchange", moved); };
  }, [key, path, show]);

  // Go to the right height once the topic is on screen, and remember it from then on.
  useLayoutEffect(() => {
    if (!ready) return;
    let timer = 0, live = false;
    const put = () => scrollTo({ top: y.current, behavior: "instant" });
    put();
    const free = () => { live = settled.current = true; };
    // On a busy computer Next.js can jump to the top a little late. Hold the place until then, or until the learner scrolls.
    const frame = requestAnimationFrame(() => { put(); if (settled.current) requestAnimationFrame(free); });
    const hold = window.setTimeout(free, settled.current ? 100 : 1500), acts = ["wheel", "touchmove", "pointerdown", "keydown"];
    acts.forEach((a) => addEventListener(a, free, { passive: true }));
    const save = () => keep(path, cur, y.current);
    const moved = () => { if (!live) { if (Math.abs(scrollY - y.current) > 1) put(); return; } y.current = scrollY; clearTimeout(timer); timer = window.setTimeout(save, 200); };
    save();
    addEventListener("scroll", moved, { passive: true }); addEventListener("pagehide", save);
    return () => { cancelAnimationFrame(frame); clearTimeout(timer); clearTimeout(hold); acts.forEach((a) => removeEventListener(a, free)); removeEventListener("scroll", moved); removeEventListener("pagehide", save); save(); };
  }, [cur, ready, path]);

  // How many exercises of this topic are solved. Each one names itself with data-task.
  useEffect(() => {
    const look = () => { const ids = [...new Set([...document.getElementById(cur)?.querySelectorAll<HTMLElement>("[data-task]") ?? []].map((e) => e.dataset.task!))]; setTasks({ right: ids.filter(solved).length, all: ids.length }); };
    look(); addEventListener("solved", look);
    return () => removeEventListener("solved", look);
  }, [cur]);

  // The dock steps aside while the learner works in a panel that reaches below it. The panel counts until they press or focus something else,
  // because a button that disappears, such as Run, takes the focus with it.
  useEffect(() => {
    let frame = 0, panel: Element | null = null;
    const look = () => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => {
      const r = panel?.getBoundingClientRect(), edge = innerHeight - (dock.current?.offsetHeight ?? 0) - 24;
      setAway(!!r && r.top < edge && r.bottom > edge);
    }); };
    const grows = new ResizeObserver(look), use = (e: Event) => { panel = e.target instanceof Element ? e.target.closest(".doc .panel") : null; grows.disconnect(); if (panel) grows.observe(panel); look(); }, uses = ["focusin", "pointerdown"], moves = ["scroll", "resize"];
    uses.forEach((e) => addEventListener(e, use, { passive: true })); moves.forEach((e) => addEventListener(e, look, { passive: true }));
    return () => { cancelAnimationFrame(frame); grows.disconnect(); uses.forEach((e) => removeEventListener(e, use)); moves.forEach((e) => removeEventListener(e, look)); };
  }, []);

  // A finished lesson counts every topic the learner continued from.
  useEffect(() => { if (cur === END) { finish(path, END); setDone(finished(path)); } }, [cur, path]);
  const onward = () => { finish(path, cur); setDone(finished(path)); go(i + 1); };
  const again = () => { forget(path); setDone([]); setBack(false); if (i) go(0); else scrollTo({ top: 0, behavior: "instant" }); };

  return (
    <Now.Provider value={{ cur, book }}>
      <div className="wrap">
        <Toc book={book} at={at} cur={cur} done={done} go={(id) => go(steps.indexOf(id))} />
        <article ref={box} tabIndex={-1} className={dir} aria-label={names[i]}>
          {back && <p className="welcome" role="status">Welcome back.<button onClick={again}>Start from the beginning</button></p>}
          {i === 0 ? <header><h1>{lesson.name}</h1><p className="lead">{lead}</p>{lesson.goals && <div className="goals"><strong>In this lesson you will</strong><ul>{lesson.goals.map((g) => <li key={g}>{g[0].toLowerCase() + g.slice(1)}</li>)}</ul></div>}</header> : null}
          {children}
          {cur === END && <section className="end">
            <div className="petals" aria-hidden>{Array.from({ length: 14 }, (_, k) => <i key={k} />)}</div>
            <h2>That’s the whole lesson</h2>
            <ul>{lesson.topics.filter((t) => t.keep).map((t) => <li key={t.id} className={done.includes(t.id) ? "on" : ""}><button onClick={() => go(steps.indexOf(t.id))}><svg viewBox="0 0 16 16" aria-hidden><path d="m3 8.500 3.200 3.200L13 5" /></svg><span>{t.keep}</span></button></li>)}</ul>
            <button className="btn quiet" onClick={again}>Go again</button>
          </section>}
        </article>
      </div>
      <div ref={dock} className={away ? "dock away" : "dock"} role="group" aria-label="Lesson progress">
        <button className="dock-back" disabled={!i} onClick={() => go(i - 1)} aria-label="Back"><svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg></button>
        <Trail names={names} at={i} done={steps.map((s) => done.includes(s))} go={go} />
        {tasks.all > 0 && <span className="dock-count" role="status"><b>{tasks.right} of {tasks.all}</b> <span>solved</span></span>}
        {cur === END ? <Link className="btn" href={next ? next.href : home}>{next ? "Next lesson" : "Curriculum"}<Arrow /></Link>
          : <button className={tasks.right < tasks.all ? "btn quiet" : "btn"} onClick={onward}>{i === steps.length - 2 ? "Finish" : "Continue"}<Arrow /></button>}
      </div>
    </Now.Provider>
  );
}

/** One topic. Its heading comes from lib/course.ts, so the contents list always matches. */
export function Topic({ of, id, children }: { of: number; id: string; children: ReactNode }) {
  const { cur, book } = useContext(Now), all = books[book].lessons[of].topics, n = all.findIndex((t) => t.id === id), topic = all[n];
  const key = `${books[book].lessons[of].href.split("/").pop()}/${id}`, calls = functions[book]?.[key];
  const words = ({ python, pythonDeep, numpy, numpyDeep, pandas, pandasDeep, matplotlib, matplotlibDeep } as Partial<Record<Book, typeof python>>)[book]?.[key];
  return <section id={id} hidden={cur !== id} style={{ counterReset: `topic ${n + 1} part` }}>
    <p className="step-at">Step {n + 1} of {all.length}</p><h2>{topic.name}</h2>
    {children}
    {calls && <><h3 className="plain">Functions and parameters</h3><div className="args">{calls.map(([call, does, ...params]) => <div key={call}>
      <p className="call">{call.split(" · ").map((c) => <code key={c}>{c}</code>)}</p><p><Said text={does} /></p>
      {params.length > 0 && <dl>{params.map(([name, meaning]) => <div key={name}><dt><code>{name}</code></dt><dd><Said text={meaning} /></dd></div>)}</dl>}
    </div>)}</div></>}
    {words && <><h3 className="plain">Key terms</h3><dl className="terms">{words.map(([w, m]) => <div key={w}><dt>{w}</dt><dd>{m}</dd></div>)}</dl></>}
    {topic.keep && <aside className="keep"><p><strong>Remember</strong>{topic.keep}</p>{topic.then && <p><strong>Up next</strong>{topic.then}</p>}</aside>}
  </section>;
}
