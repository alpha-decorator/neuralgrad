"use client";
import { useEffect, useState, type MouseEvent } from "react";
import { books, type Book } from "@/lib/course";

const KEY = "contents-closed";

export function Toc({ book, at, cur, done, go }: { book: Book; at: number; cur: string; done: string[]; go: (id: string) => void }) {
  const [shut, setShut] = useState(false);
  useEffect(() => { try { setShut(localStorage.getItem(KEY) === "1"); } catch {} }, []);
  // The sections of the open topic, read from the page itself, and the one being read.
  const [parts, setParts] = useState<string[]>([]), [on, setOn] = useState(-1);
  useEffect(() => {
    const all = [...document.querySelectorAll<HTMLElement>(`#${CSS.escape(cur)} > h3`)];
    setParts(all.map((h) => h.textContent ?? ""));
    const look = () => setOn(all.findLastIndex((h) => h.getBoundingClientRect().top < 180));
    look(); addEventListener("scroll", look, { passive: true });
    return () => removeEventListener("scroll", look);
  }, [cur]);
  // The header must not take this movement for the reader’s own scrolling, so it is marked until it ends or the reader takes over.
  const jump = (i: number) => {
    const root = document.documentElement, ends = ["scrollend", "wheel", "touchstart", "keydown"];
    const end = () => { clearTimeout(timer); delete root.dataset.jump; ends.forEach((e) => removeEventListener(e, end)); };
    const timer = window.setTimeout(end, 2000);
    root.dataset.jump = ""; ends.forEach((e) => addEventListener(e, end, { passive: true }));
    document.querySelectorAll(`#${CSS.escape(cur)} > h3`)[i]?.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  };
  const flip = () => { setShut(!shut); try { localStorage.setItem(KEY, shut ? "0" : "1"); } catch {} };
  const pick = (id: string) => (e: MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(id); };
  return (
    <nav className={shut ? "toc shut" : "toc"} aria-label="Contents">
      <button onClick={flip} aria-expanded={!shut} title={shut ? "Show contents" : "Hide contents"}>
        <svg viewBox="0 0 20 20" aria-hidden><rect x="2.500" y="3.500" width="15" height="13" rx="3" /><path d="M8 3.500v13" /></svg><span>{shut ? "Show contents" : "Contents"}</span>
      </button>
      {books[book].lessons.filter((_, i) => i === at).map((l) => <div key={l.href}><strong>{l.short}</strong><ul>{l.topics.map((t) => <li key={t.id}><a href={`#${t.id}`} onClick={pick(t.id)} title={shut ? t.name : undefined} className={done.includes(t.id) ? "on" : ""} aria-current={cur === t.id ? "step" : undefined}><i /><span>{t.name}</span></a>{!shut && cur === t.id && parts.length > 1 && <ol>{parts.map((p, k) => <li key={k}><button onClick={() => jump(k)} aria-current={on === k ? "true" : undefined}>{p}</button></li>)}</ol>}</li>)}</ul></div>)}
    </nav>
  );
}
