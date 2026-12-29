"use client";
import { useEffect, useState, useSyncExternalStore } from "react";
import { cancel, load, pause, read, readFirst, resume, seenIt, watch } from "@/lib/tutor";
import { model } from "@/lib/tutor-model";
import { f } from "./TutorBanner";

export const useTutor = () => useSyncExternalStore(watch, read, readFirst);
export const time = (s: number) => (s > 90 ? `about ${Math.round(s / 60)} minutes left` : s > 8 ? `about ${Math.ceil(s / 10) * 10} seconds left` : "almost here");

const Y = (x: number) => 21 - f(x) * 17, LINE = Array.from({ length: 33 }, (_, i) => `${i ? "L" : "M"}${(2 + (i / 32) * 52).toFixed(1)} ${Y(i / 32).toFixed(2)}`).join("");
/** The curve of the tutor in small. The ball shows how far the download is. */
export function Slope({ at, state = "" }: { at: number; /** stuck, held or failed. */ state?: string }) {
  const cut = `inset(-4px ${(1 - (2 + at * 52) / 56) * 100}% -4px 0)`;
  return <svg className={`slope ${state}`} viewBox="0 0 56 24" aria-hidden><path d={LINE} className="all" /><path d={LINE} style={{ clipPath: cut }} /><path d={LINE} pathLength={100} className="run" style={{ clipPath: cut }} /><circle className="ball" r="3.600" style={{ transform: `translate(${2 + at * 52}px, ${Y(at) - 4}px)` }} /></svg>;
}

/** A number whose digits roll, so that one sees it grow. */
export function Digits({ n }: { n: number }) {
  const all = String(n).split("");
  return <span className="digits"><span className="tutor-say">{n}</span>{all.map((d, i) => <span key={all.length - i} aria-hidden><i style={{ transform: `translateY(${-Number(d) * 10}%)` }}>{[..."0123456789"].map((x) => <b key={x}>{x}</b>)}</i></span>)}</span>;
}

/** Keeps a download going on every page, and shows it where no lesson does. The lessons show it in the button of the tutor. */
export function TutorLoad() {
  const { phase, at, left, stuck, fresh } = useTutor(), loads = phase === "load", half = at > 0 && at < 1, paused = phase === "ask" && half, failed = (phase === "failed" || phase === "space") && half, part = Math.floor(at * 100), [sure, setSure] = useState(false);
  useEffect(resume, []);
  useEffect(() => { if (!fresh) return; const t = setTimeout(seenIt, 12_000); return () => clearTimeout(t); }, [fresh]);
  // A hidden tab tells the progress in its title.
  useEffect(() => {
    if (!loads && !fresh) return;
    let own = ""; const say = loads ? `${stuck ? "Waiting, " : ""}${part}% | Tutor` : "The tutor is here";
    const show = () => { if (document.hidden && !own) { own = document.title; document.title = say; } else if (!document.hidden && own) { document.title = own; own = ""; } };
    show(); document.addEventListener("visibilitychange", show);
    return () => { document.removeEventListener("visibilitychange", show); if (own) document.title = own; };
  }, [loads, fresh, stuck, part]);
  if (!loads && !paused && !failed && !fresh) return null;
  const again = paused || failed;
  if (sure && !fresh) return (
    <aside className="tutor-load sure" role="group" aria-label="Cancel the download of the tutor">
      <p><strong>Cancel the download?</strong><span>It deletes {Math.floor(at * model.size)} MB</span></p>
      <button autoFocus onClick={() => setSure(false)}>No</button><button onClick={() => { setSure(false); cancel(); }}>Delete</button>
    </aside>
  );
  return (
    <aside className={`tutor-load${failed || stuck ? " bad" : ""}`} aria-label="Download of the tutor">
      <Slope at={fresh ? 0.6273 : at} state={fresh ? "done" : failed ? "failed" : paused ? "held" : stuck ? "stuck" : ""} />
      <p><strong>{fresh ? "The tutor is here" : <><Digits n={part} />%</>}</strong><span key={`${phase}${stuck}${fresh}`} className="swap-in">{fresh ? "Open a lesson and ask it" : failed ? "The download stopped" : paused ? "Paused" : stuck ? "Waiting for the internet" : left === null ? `${model.size - Math.floor(at * model.size)} MB left` : time(left)}</span></p>
      <button onClick={fresh ? seenIt : again ? load : pause} aria-label={fresh ? "Close" : again ? "Go on with the download" : "Pause the download"}>
        <svg viewBox="0 0 20 20" aria-hidden><path d={fresh ? "M5 5l10 10M15 5 5 15" : failed ? "M15.500 8A6 6 0 1 0 16 11M16 4v4h-4" : paused ? "M7 4.500v11l8.500-5.500Z" : "M7 5v10M13 5v10"} /></svg>
      </button>
      {!fresh && <button className="plain" onClick={() => setSure(true)} aria-label="Cancel the download"><svg viewBox="0 0 20 20" aria-hidden><path d="M5 5l10 10M15 5 5 15" /></svg></button>}
    </aside>
  );
}
