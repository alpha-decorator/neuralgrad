"use client";
/** TEMPORARY: what the learner sees of the free answers. lib/gift.ts says how to remove it. */
import Link from "next/link";
import { useSyncExternalStore } from "react";
import { read, readFirst, watch } from "@/lib/account";
import { DAILY, on } from "@/lib/gift";
import { gives, spent, turnTo } from "@/lib/tutor";
import { useTutor } from "./TutorLoad";

const useAccount = () => useSyncExternalStore(watch, read, readFirst);
const SENT = "Your question and the open topic are sent to an AI service on the internet.";

/** The first row of the list of models. */
export function GiftRow({ onDone }: { onDone?: () => void }) {
  const all = useTutor(), { user } = useAccount(), { gift } = all, is = gives(all); if (!on || (user && !gift)) return null;
  return (
    <ul className="key-list key-cards" aria-label="Free answers">
      {!user ? <li><Link href="/login"><span><strong>{DAILY} free answers a day</strong><span>With an account</span></span><span className="key-tag" aria-hidden>Log in</span></Link></li>
        : <li className={is ? "on" : undefined}><div><button type="button" aria-pressed={is} disabled={!gift!.left} onClick={() => { turnTo("gift"); onDone?.(); }}><i aria-hidden /><span><strong>{gift!.of} free answers a day</strong><span>{gift!.over ? "The free answers have ended" : gift!.left ? `${gift!.left} of ${gift!.of} left today` : `Used up for today. ${gift!.of} new ones tomorrow`}</span></span></button></div>{is && <p className="key-text small gift-sent">{SENT}</p>}</li>}
    </ul>
  );
}

/** Below the last answer, when nothing else can answer by itself. */
export function GiftSpent({ onKey }: { onKey: () => void }) {
  const all = useTutor(), { gift } = all; if (!spent(all)) return null;
  return (
    <div className="tutor-setup swap-in" role="group" aria-label="Free answers">
      <h3>{gift!.over ? "The free answers have ended" : "Your free answers for today are used up"}</h3>
      <p>{gift!.over ? "Choose another model to go on." : `Tomorrow you get ${gift!.of} new ones. To go on now, choose another model.`}</p>
      <button className="btn" onClick={onKey}>Choose a model</button>
    </div>
  );
}

/** Above the suggestions of an empty chat. */
export const GiftHello = () => (gives(useTutor()) ? <p>{SENT}</p> : null);
/** For learners without an account, where the download is offered. */
export const GiftInvite = () => (useAccount().user || !on ? null : <Link className="tutor-cancel gift-in" href="/login">Or log in for {DAILY} free answers a day</Link>);
