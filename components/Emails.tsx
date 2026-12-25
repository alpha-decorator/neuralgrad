"use client";
import { useState } from "react";
import { emails } from "@/lib/first-look";
import { Ask } from "./Ask";

/** A spam filter with one setting. Every setting makes some kind of mistake. */
export function Emails() {
  const [cut, setCut] = useState(100);
  const [moved, setMoved] = useState(false);
  const lost = emails.filter((e) => !e.spam && e.score >= cut).length, through = emails.filter((e) => e.spam && e.score < cut).length;
  return (
    <figure className="mail">
      <div className="slider">
        <label htmlFor="strict">{cut >= 100 ? "Nothing is blocked yet. Slide to block spam." : <>Block emails that score <strong>{cut} or more</strong></>}</label>
        <input id="strict" type="range" min={0} max={100} value={100 - cut} aria-valuetext={cut >= 100 ? "Nothing blocked" : `Block ${cut} or more`} onChange={(e) => { setCut(100 - +e.target.value); setMoved(true); }} style={{ "--fill": `${100 - cut}%` } as React.CSSProperties} />
        <div className="ends"><span>Relaxed</span><span>Strict</span></div>
      </div>
      <div className="two" aria-live="polite">
        <div className={lost ? "bad" : ""}><strong>{lost}</strong> real {lost === 1 ? "email" : "emails"} lost</div>
        <div className={through ? "bad" : ""}><strong>{through}</strong> spam let in</div>
      </div>
      <ol>
        {emails.map((e) => {
          const out = e.score >= cut, bad = out !== e.spam;
          return <li key={e.text} className={`${out ? "out" : ""}${bad ? " bad" : ""}`}>
            <b>{e.score}</b><span>{e.text}</span><em>{bad ? (out ? "Real email, lost" : "Spam, let in") : out ? "Blocked" : "Inbox"}</em>
          </li>;
        })}
      </ol>
      {moved && <Ask q="Can one setting get both down to zero?" options={["Yes, I just need to find it", "No, not with these scores"]} right={1}
        why="Maya’s tickets sound like spam and score 76. The fake invoice sounds normal and scores 44. Wherever you cut, one of them is on the wrong side. Someone has to decide which mistake is worse." />}
    </figure>
  );
}
