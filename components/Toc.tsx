"use client";
import Link from "next/link";
import { useEffect, useState, type MouseEvent } from "react";
import { basics } from "@/lib/course";

const KEY = "contents-closed";

export function Toc({ at, cur, done, go }: { at: number; cur: string; done: string[]; go: (id: string) => void }) {
  const [shut, setShut] = useState(false);
  useEffect(() => { try { setShut(localStorage.getItem(KEY) === "1"); } catch {} }, []);
  const flip = () => { setShut(!shut); try { localStorage.setItem(KEY, shut ? "0" : "1"); } catch {} };
  const pick = (id: string) => (e: MouseEvent) => { if (e.metaKey || e.ctrlKey || e.shiftKey) return; e.preventDefault(); go(id); };
  return (
    <nav className={shut ? "toc shut" : "toc"} aria-label="Contents">
      <button onClick={flip} aria-expanded={!shut} title={shut ? "Show contents" : "Hide contents"}>
        <svg viewBox="0 0 20 20" aria-hidden><rect x="2.500" y="3.500" width="15" height="13" rx="3" /><path d="M8 3.500v13" /></svg><span>{shut ? "Show contents" : "Contents"}</span>
      </button>
      {basics.map((l, i) => i === at
        ? <div key={l.href}><strong>{l.short}</strong>
            <ul>{l.topics.map((t) => <li key={t.id}><a href={`#${t.id}`} onClick={pick(t.id)} title={shut ? t.name : undefined} className={done.includes(t.id) ? "on" : ""} aria-current={cur === t.id ? "step" : undefined}><i><svg viewBox="0 0 16 16" aria-hidden><path d="m4 8.300 2.700 2.700L12 5.500" /></svg></i><span>{t.name}</span></a></li>)}</ul>
          </div>
        : <Link key={l.href} href={l.href}>{l.short}</Link>)}
    </nav>
  );
}
