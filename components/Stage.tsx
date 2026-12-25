"use client";
import Link from "next/link";
import { createContext, useCallback, useContext, useEffect, useLayoutEffect, useRef, useState, type ReactNode } from "react";
import { basics } from "@/lib/course";
import { finish, finished, forget, keep, resume } from "@/lib/place";
import { Toc } from "./Toc";
import { Trail } from "./Trail";

const END = "finish", Now = createContext("");

/** One lesson, one topic on screen at a time. The address keeps the topic, so links and the Back button work. */
export function Stage({ at, lead, children }: { at: number; lead: string; children: ReactNode }) {
  const lesson = basics[at], next = basics[at + 1], path = lesson.href;
  const steps = [...lesson.topics.map((t) => t.id), END], names = [...lesson.topics.map((t) => t.name), "Finish"];
  const [cur, setCur] = useState(steps[0]);
  const [dir, setDir] = useState("");
  const [done, setDone] = useState<string[]>([]);
  const [back, setBack] = useState(false);
  const [ready, setReady] = useState(false);
  const settled = useRef(false), y = useRef(0), now = useRef(cur), box = useRef<HTMLElement>(null);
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

  // A finished lesson counts every topic the learner continued from.
  useEffect(() => { if (cur === END) { finish(path, END); setDone(finished(path)); } }, [cur, path]);
  const onward = () => { finish(path, cur); setDone(finished(path)); go(i + 1); };
  const again = () => { forget(path); setDone([]); setBack(false); if (i) go(0); else scrollTo({ top: 0, behavior: "instant" }); };

  return (
    <Now.Provider value={cur}>
      <div className="wrap">
        <Toc at={at} cur={cur} done={done} go={(id) => go(steps.indexOf(id))} />
        <article ref={box} tabIndex={-1} className={dir} aria-label={names[i]}>
          {back && <p className="welcome" role="status">Welcome back. This is where you stopped.<button onClick={again}>Start from the beginning</button></p>}
          {i === 0 ? <header><h1>{lesson.name}</h1><p className="lead">{lead}</p></header> : cur !== END && <p className="crumb">{lesson.name}</p>}
          {children}
          {cur === END && <section className="end">
            <div className="petals" aria-hidden>{Array.from({ length: 14 }, (_, k) => <i key={k} />)}</div>
            <p className="crumb">{lesson.name}</p>
            <h2>That’s the whole lesson</h2>
            <ul>{lesson.topics.filter((t) => t.keep).map((t) => <li key={t.id} className={done.includes(t.id) ? "on" : ""}><button onClick={() => go(steps.indexOf(t.id))}><svg viewBox="0 0 16 16" aria-hidden><path d="m3 8.500 3.200 3.200L13 5" /></svg><span>{t.keep}</span></button></li>)}</ul>
            <button className="btn quiet" onClick={again}>Go again</button>
          </section>}
        </article>
      </div>
      <div className="dock dark" role="group" aria-label="Lesson progress">
        <button className="dock-back" disabled={!i} onClick={() => go(i - 1)} aria-label="Back"><svg viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg></button>
        <span className="dock-at" aria-hidden>{cur === END ? "Done" : <><b>{i + 1}</b> of {steps.length - 1}</>}</span>
        <Trail names={names} at={i} done={steps.map((s) => done.includes(s))} go={go} />
        {cur === END ? <Link className="btn" href={next ? next.href : "/#curriculum"}>{next ? "Next lesson" : "Curriculum"}</Link>
          : <button className="btn" onClick={onward}>{i === steps.length - 2 ? "Finish" : "Continue"}</button>}
      </div>
    </Now.Provider>
  );
}

/** One topic. Its heading comes from lib/course.ts, so the contents list always matches. */
export function Topic({ of, id, children }: { of: number; id: string; children: ReactNode }) {
  const topic = basics[of].topics.find((t) => t.id === id)!;
  return <section id={id} hidden={useContext(Now) !== id}><h2>{topic.name}</h2>{children}{topic.keep && <p className="keep"><i aria-hidden />{topic.keep}</p>}{topic.then && <p className="then">{topic.then}</p>}</section>;
}
