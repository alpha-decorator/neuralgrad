"use client";
import { useEffect, useLayoutEffect, useMemo, useRef, useState, type FormEvent, type KeyboardEvent, type PointerEvent } from "react";
import { HINT, ideas, next, type Ideas } from "@/lib/ideas";
import { rich, settle, type Tex } from "@/lib/rich";
import { marked as pickMarked, openTopic } from "@/lib/screen";
import { budget, called, title } from "@/lib/keys";
import { NAME } from "@/lib/gift"; // GIFT
import { again, alone, ask, askWith, cancel, clear, close, free, gives, load, online, open, own, pause, recheck, retry, spent, stands, stop, type Turn } from "@/lib/tutor"; // GIFT: without gives, online and spent before
import { model, type No } from "@/lib/tutor-model";
import { Arrow } from "./Arrow";
import { TutorBanner, type Mood } from "./TutorBanner";
import { GiftHello, GiftInvite, GiftSpent } from "./TutorGift"; // GIFT
import { NO, TutorChoice } from "./TutorKey";
import { Digits, Slope, time, useTutor } from "./TutorLoad";
import { Mic, MicSays, useVoice } from "./Voice";
import { finish, quit } from "@/lib/voice";

const NONE: string[] = [];
const Icon = ({ d }: { d: string }) => <svg viewBox="0 0 20 20" aria-hidden><path d={d} /></svg>;
const CROSS = "M5 5l10 10M15 5 5 15", UP = "M10 16V4.500M5 9.500l5-5 5 5", COPY = "M7.500 7.500V5A1.500 1.500 0 0 1 9 3.500h6A1.500 1.500 0 0 1 16.500 5v6a1.500 1.500 0 0 1-1.500 1.500h-2.500M5 7.500h6A1.500 1.500 0 0 1 12.500 9v6a1.500 1.500 0 0 1-1.500 1.500H5A1.500 1.500 0 0 1 3.500 15V9A1.500 1.500 0 0 1 5 7.500Z", TICK = "m4.500 10.500 3.500 3.500 7.500-8", TURN = "M15.500 8A6 6 0 1 0 16 11M16 4v4h-4", BOOK = "M10 5.500C8.500 4.300 6.300 4 3.500 4v11c2.800 0 5 .3 6.500 1.500 1.500-1.200 3.700-1.500 6.500-1.500V4c-2.800 0-5 .3-6.500 1.500Zm0 0v11", BUBBLE = "M10 4c4 0 7 2.500 7 5.700s-3 5.800-7 5.800c-.8 0-1.600-.1-2.300-.3L4.500 16.700l.6-2.900C3.800 12.700 3 11.300 3 9.700 3 6.500 6 4 10 4Z", KEY = "M10.500 13a3.500 3.500 0 1 1-7 0 3.500 3.500 0 0 1 7 0ZM9.500 10.500l7-7M13 7l2.500 2.500", LAPTOP = "M5 4.500h10a1 1 0 0 1 1 1V13H4V5.500a1 1 0 0 1 1-1ZM2.500 15.500h15", DOWN = "m6 8 4 4 4-4", BACK = "M12 4.500 6.500 10l5.500 5.500", PEN = "M11 4H5.500A1.500 1.500 0 0 0 4 5.500v9A1.500 1.500 0 0 0 5.500 16h9a1.500 1.500 0 0 0 1.500-1.500V9M9 11l7-7";
/** Where the lesson and the tutor stand side by side. Below it, the tutor lies above the lesson. */
const SIDE = "(min-width: 960px)", PHONE = "(max-width: 640px)";
/** Goes to a section of the open topic. */
function visit(part: string) {
  const h = [...openTopic()?.querySelectorAll<HTMLElement>(":scope > h3") ?? []].find((x) => x.textContent?.replace(/\s+/g, " ").trim() === part); if (!h) return;
  const root = document.documentElement; root.dataset.jump = "";
  scrollTo({ top: scrollY + h.getBoundingClientRect().top - 100, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" });
  h.animate({ color: ["var(--blue)", "var(--blue)", "var(--ink)"] }, { duration: 1800 }); setTimeout(() => delete root.dataset.jump, 900);
}

/** What the learner marked in the lesson, with its formulas. */
const Quote = ({ text, tex }: { text: string; tex?: Tex }) => <q dangerouslySetInnerHTML={{ __html: rich(text, tex).join(" ").replace(/<\/?p>/g, "") }} />;

/** Opens the tutor. It stands on the line of the dock and leaves with it. */
export function TutorButton() {
  const all = useTutor(), { open: on, phase, at, turns, fresh, stuck } = all, loads = phase === "load" && !online(all), busy = turns.some((t) => t.state === "think" || t.state === "write");
  return (
    <button id="tutor-open" className={`tutor-open${on ? " on" : ""}${busy || fresh ? " busy" : ""}${fresh ? " fresh" : ""}${loads ? " loads" : ""}`} onClick={open} aria-expanded={on} aria-controls="tutor" aria-label={loads ? `The tutor is ${Math.floor(at * 100)}% here. Open it` : fresh ? "The tutor is ready. Open it" : "Ask the tutor about this topic"} tabIndex={on ? -1 : 0}>
      {loads ? <><Slope at={at} state={stuck ? "stuck" : ""} /><b><Digits n={Math.floor(at * 100)} />%</b><span>{stuck ? "Waiting for the internet" : `${model.size - Math.floor(at * model.size)} MB left`}</span></> : <><i aria-hidden><svg viewBox="0 0 40 40">
        <defs><linearGradient id="tb" x1="0" y1="0" x2="0.700" y2="1"><stop className="tb-a" /><stop offset="1" className="tb-b" /></linearGradient><radialGradient id="to" cx="0.360" cy="0.300" r="0.800"><stop stopColor="#ffc56b" /><stop offset="0.550" stopColor="#ff9123" /><stop offset="1" stopColor="#ef6a10" /></radialGradient></defs>
        <path className="bubble" d="M20 5.500c8.800 0 15.500 5.700 15.500 13.200S28.800 32 20 32c-1.900 0-3.700-.25-5.300-.75L8.600 34.400c-.7.35-1.450-.25-1.250-1l1.150-5C5.900 26 4.500 22.600 4.500 18.700 4.500 11.200 11.200 5.500 20 5.500Z" /><path className="gleam" d="M8.300 15.600C9.900 11.500 14.300 8.700 20 8.700" />
        <path className="curve" pathLength="1" d="M11.500 24C18.500 24 17.500 14.500 25 13.900" /><circle className="ball" cx="27" cy="13.700" r="3.500" />
      </svg></i><span aria-hidden>{fresh ? "The tutor is ready" : "Ask the tutor"}</span></>}
    </button>
  );
}

/** Thoughts and answer of one question. */
function Answer({ t, tex, last, able, waits, topic, others, onAsk, onVisit, onKey }: { t: Turn; tex?: Tex; last: boolean; able: boolean; waits: string; topic: string; /** Who else could answer. */ others: { id: string; name: string }[]; onAsk: (q: string) => void; onVisit: (part: string) => void; onKey: () => void }) {
  const [wide, setWide] = useState(false), [copied, setCopied] = useState(false), busy = t.state === "think" || t.state === "write";
  const blocks = useMemo(() => rich(t.state === "write" ? settle(t.a) : t.a, tex), [t.a, t.state, tex]);
  const copy = () => navigator.clipboard.writeText(t.a).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1600); }, () => {});
  const secs = Math.max(1, Math.round(t.thinking / 1000));
  return (
    <div className="tutor-a" aria-busy={busy}>
      {t.state === "wait" && <p className="tutor-wait">{waits}</p>}
      {t.moved && <p className="tutor-moved swap-in">{t.moved}</p>}
      {t.start > 0 && t.state !== "wait" && !(t.trouble && !t.thought) && <div className="tutor-mind">
        <button aria-expanded={wide} onClick={() => setWide(!wide)} disabled={!t.thought}>
          <span className={t.state === "think" ? "shine" : ""}>{t.state === "think" ? (t.thought ? "Thinking" : "Reading the lesson") : t.a && !t.thought ? "Read the lesson" : t.a ? `Thought for ${secs} second${secs === 1 ? "" : "s"}` : "Its thoughts"}</span>
          {t.thought && <Icon d="m5.500 8 4.500 4.500L14.500 8" />}
        </button>
        <div className="tutor-fold" inert={!wide}><div><p>{t.thought}</p></div></div>
      </div>}
      {blocks.map((h, i) => <div key={i} className="tutor-block" dangerouslySetInnerHTML={{ __html: h }} />)}
      {t.state === "failed" && <p className="tutor-wait">{t.trouble ?? (t.thought && !t.a ? "It thought for too long and found no answer. Ask again, or ask for a smaller step." : able ? "The tutor stopped working. Ask again to restart it." : "The tutor was stopped.")}</p>}
      {t.state === "stopped" && <p className="tutor-wait">You stopped this answer.</p>}
      {t.state === "done" && t.part && t.topic === topic && !t.lesson && <button className="tutor-from swap-in" onClick={() => onVisit(t.part!)}><Icon d={BOOK} /><span>In the lesson: {t.part.replace(/^[\d.]+\s*/, "")}</span></button>}
      {!busy && t.state !== "wait" && <div className="tutor-acts">
        {t.a && <button onClick={copy}><Icon d={copied ? TICK : COPY} />{copied ? "Copied" : "Copy"}</button>}
        {last && able && !t.lesson && <button onClick={() => again(t.id)}><Icon d={TURN} />Ask again</button>}
        {t.trouble && <button onClick={onKey}><Icon d={KEY} />Your keys</button>}
        {last && t.a && !t.lesson && <small>Can be wrong</small>}
        {t.lesson && <small>From the lesson</small>}
      </div>}
      {last && t.trouble && others.length > 0 && <div className="tutor-more swap-in">{others.map((o) => <button key={o.id} onClick={() => askWith(t.id, o.id)}>Ask {o.name} instead</button>)}</div>}
      {last && able && t.state === "done" && !t.lesson && <div className="tutor-more swap-in">{next(t.q, t.a, t.id).map((q) => <button key={q} onClick={() => onAsk(q)}>{q}</button>)}</div>}
    </div>
  );
}

/** The state of the model: not here yet, on its way, or not possible. */
function Setup({ hint, onAsk, onHide, onKey }: { hint?: string; onAsk: (q: string) => void; onHide: () => void; onKey: () => void }) {
  const { phase, at, left, stuck, known, no, tight, kept } = useTutor(), [sure, setSure] = useState(false);
  if (phase === "unable") return (
    <div className="tutor-setup">
      <h3>{NO[no ?? "gpu"][0]}</h3>
      <p>{NO[no ?? "gpu"][1]}</p>
      <p>{hint ? "The hints of the lesson work here, too." : "The lesson itself works as always, with a hint for each exercise."}</p>
      <button className="btn" onClick={onKey}>Use your own API key</button>
      {hint && <button className="btn quiet" onClick={() => onAsk(hint)}>{hint}</button>}
      {(no !== "memory" || kept) && <div className="tutor-two">{no !== "memory" && <button className="btn quiet" onClick={recheck}>Check again</button>}{kept && <button className="btn quiet" onClick={free}>Free its space</button>}</div>}
    </div>
  );
  const half = at > 0 && at < 1, trip = phase === "load" || half;
  const state = phase === "failed" ? "failed" : phase === "space" ? "full" : phase === "ask" && half ? "held" : phase === "load" ? stuck ? "stuck" : "load" : "far";
  const [head, text] = SAYS[state === "failed" && half ? "broken" : state], safe = Math.floor(at * model.size), stops = Math.floor(at * 10 + 0.005);
  return (
    <div className={`tutor-setup ${state}`} role="group" aria-label="Download">
      {trip && <div className="tutor-trip" role="progressbar" aria-label="Download" aria-valuemin={0} aria-valuemax={100} aria-valuenow={Math.floor(at * 100)}>
        <strong><Digits n={Math.floor(at * 100)} /><small>%</small></strong>
        <p><b><Digits n={model.size - safe} /> MB left</b><span key={state} className="swap-in">{state === "load" ? at > 0.985 ? "almost here" : left === null ? "measuring the speed" : time(left) : `${safe} MB are safe`}</span></p>
      </div>}
      <div key={state} className="swap-in"><h3>{head}</h3><p>{text}</p></div>
      {state === "load" && stops > 0 && <p key={`stop${stops}`} className="tutor-stop swap-in"><i />{stops === 10 ? "Every checkpoint is saved" : `Checkpoint ${stops} of 10 is saved`}</p>}
      {phase === "load" ? <div className="tutor-two"><button className="btn" onClick={stuck ? retry : onHide}>{stuck ? "Try now" : "Keep learning"}</button><button className="btn quiet" onClick={stuck ? onHide : pause}>{stuck ? "Keep learning" : "Pause"}</button></div>
        : sure && state === "far" ? <div className="tutor-sure swap-in" role="group" aria-label="Start the download"><p>This downloads {model.size} MB and needs that much space on this device. On mobile data, this can cost money.</p><div className="tutor-two"><button className="btn quiet" autoFocus onClick={() => setSure(false)}>Not now</button><button className="btn" onClick={() => { setSure(false); load(); }}>Download</button></div></div>
        : <button className="btn" onClick={() => (state === "far" ? setSure(true) : load())} disabled={!known && state === "far"}>{state === "failed" || state === "full" ? half ? "Go on from here" : "Try again" : state === "held" ? "Go on" : "Download the tutor"}</button>}
      {trip && (sure
        ? <div className="tutor-sure swap-in" role="group" aria-label="Cancel the download"><p>{safe ? `This deletes the ${safe} MB that are here.` : "Nothing has arrived yet."} The next download starts from zero.</p><div className="tutor-two"><button className="btn quiet" autoFocus onClick={() => setSure(false)}>Don’t cancel</button><button className="btn quiet" onClick={() => { setSure(false); cancel(); }}>{safe ? "Delete it" : "Cancel it"}</button></div></div>
        : <button className="tutor-cancel" onClick={() => setSure(true)}>Cancel the download</button>)}
      {state === "far" && !sure && <p className="tutor-fine">{known ? `${model.size} MB, once` : "Checking this device…"}</p>}
      {state === "far" && !sure && <button className="tutor-cancel" onClick={onKey}>Or use your own API key</button>}
      {state === "far" && !sure && <GiftInvite />}{/* GIFT */}
      {state === "far" && tight && <p className="tutor-warn swap-in">This browser reports little free space. The download may stop before the end.</p>}
    </div>
  );
}
const SAYS: Record<string, [string, string]> = {
  far: ["A tutor that reads along", "It answers from the topic that is open, and runs on your own computer."],
  load: ["The tutor is on its way", "Go anywhere on the site, or to another tab. You can already write your question."],
  stuck: ["The connection is gone", "Nothing is lost. The download goes on by itself, as soon as the internet is back."],
  held: ["The download is paused", "Everything up to here is saved. It goes on from exactly this place."],
  full: ["The storage is full", "The browser has no room for the rest. Free some space on your device, and then go on. What was already downloaded is kept."],
  broken: ["The download stopped", "Something went wrong on the way. Everything up to here is saved, so it can go on from this place."],
  failed: ["The tutor didn’t start", "Check your internet connection and close other heavy tabs. Then try again."],
};

export function Tutor() {
  const { phase: mic, heard } = useVoice(), speaks = mic === "hear" || mic === "write";
  const all = useTutor(), { open: on, phase, turns, at, stuck, key, link, spare } = all, gift = gives(all), over = spent(all) /* GIFT: both can be false */, mine = own(all) || gift, weak = alone(all), bare = weak && !key && !gift && !over, [asks, setAsks] = useState<"" | "all" | "api">("");
  // The view of the key: asked for, or the only thing that a phone or a weak computer can offer.
  const keys = !!asks || !!link || bare, local = (!!key || gift || over) && !weak && on && stands().here, others = [...all.keys.filter((k) => gift || over || k.id !== key?.id).map((k) => ({ id: k.id, name: called(k) })), ...(local ? [{ id: "ours", name: "NeuralGrad" }] : [])], ready = mine || phase === "ready" || phase === "wake";
  const [starts, setStarts] = useState<Ideas>({ part: "", list: [], words: [], task: false }), visits = useRef(0), asked = useRef<string[]>([]), [text, setText] = useState(""), [topic, setTopic] = useState(""), [marked, setMarked] = useState(""), [tex, setTex] = useState<Tex>();
  const box = useRef<HTMLElement>(null), log = useRef<HTMLDivElement>(null), field = useRef<HTMLTextAreaElement>(null), stick = useRef(true), was = useRef(on);
  const busy = turns.some((t) => t.state === "wait" || t.state === "think" || t.state === "write"), said = turns[turns.length - 1], formula = /\$|\\\(|\\\[/.test(marked + turns.map((t) => t.marked + t.a).join());

  // The lesson makes room. It is measured before and after, so that it glides there and the line being read stays where it is.
  useLayoutEffect(() => {
    const root = document.documentElement, side = matchMedia(SIDE), first = was.current === on; was.current = on;
    const set = () => { if (on) root.dataset.tutor = side.matches ? "side" : "over"; else delete root.dataset.tutor; };
    const moves = [...document.querySelectorAll<HTMLElement>(".doc > .wrap > article, .dock, .nav > :not(.mark)")], left = moves.map((m) => m.getBoundingClientRect().left);
    const line = [...openTopic()?.children ?? []].find((e) => e.getBoundingClientRect().bottom > 110), top = line?.getBoundingClientRect().top ?? 0;
    set();
    if (!first && side.matches) {
      const jump = scrollY > 0 && line ? line.getBoundingClientRect().top - top : 0;
      if (Math.abs(jump) > 1) { root.dataset.jump = ""; scrollBy({ top: jump, behavior: "instant" }); setTimeout(() => delete root.dataset.jump, 200); }
      if (!matchMedia("(prefers-reduced-motion: reduce)").matches) moves.forEach((m, i) => {
        const r = m.getBoundingClientRect(), by = left[i] - r.left;
        if (r.width && left[i] && Math.abs(by) > 1) m.animate({ transform: [`translateX(${by}px)`, "none"] }, { duration: 520, easing: "cubic-bezier(0.22, 1, 0.36, 1)" });
        if (m.matches("article")) m.animate({ opacity: [0.35, 1] }, { duration: 420, easing: "ease-out" });
      });
    }
    side.addEventListener("change", set);
    return () => { side.removeEventListener("change", set); delete root.dataset.tutor; };
  }, [on]);

  // Focus goes where the learner acts. A phone would open its keyboard over the sheet, so there it waits for a tap.
  useEffect(() => {
    if (!on) return;
    if (matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true });
    const key = (e: globalThis.KeyboardEvent) => { if (e.key === "Escape" && !e.defaultPrevented && !document.querySelector(":popover-open")) shut(); };
    addEventListener("keydown", key);
    return () => removeEventListener("keydown", key);
  }, [on]);
  const shut = () => { quit(); const inside = box.current?.contains(document.activeElement); close(); if (inside) document.getElementById("tutor-open")?.focus({ preventScroll: true }); };

  // The open topic, and the words that the learner marked in it.
  useEffect(() => {
    if (!on) return;
    const article = document.querySelector(".doc article")!, look = () => { visits.current ||= Math.floor(Math.random() * 12); visits.current++; setTopic(openTopic()?.querySelector("h2")?.textContent ?? ""); setStarts(ideas(visits.current, asked.current)); };
    // The questions follow the section on the screen. They change only when the section does, so that nobody loses a line while reading it.
    let late = 0; const follow = () => { clearTimeout(late); late = window.setTimeout(() => setStarts((old) => { const now = ideas(visits.current, asked.current); return now.part === old.part && (now.list[0] === HINT) === (old.list[0] === HINT) ? old : now; }), 260); };
    addEventListener("scroll", follow, { passive: true });
    const spy = new MutationObserver(() => { look(); setMarked(""); });
    look(); spy.observe(article, { attributes: true, attributeFilter: ["hidden"], subtree: false, childList: true });
    article.querySelectorAll(":scope > section").forEach((s) => spy.observe(s, { attributes: true, attributeFilter: ["hidden"] }));
    const pick = () => { const s = getSelection(); if (s?.anchorNode && article.contains(s.anchorNode)) setMarked(pickMarked(s)); };
    pick(); document.addEventListener("selectionchange", pick);
    return () => { clearTimeout(late); removeEventListener("scroll", follow); spy.disconnect(); document.removeEventListener("selectionchange", pick); };
  }, [on]);

  // KaTeX is loaded with the first formula.
  useEffect(() => { if (formula && !tex) import("katex").then((k) => setTex(() => (s: string, block: boolean) => k.default.renderToString(s, { throwOnError: false, displayMode: block }))); }, [formula, tex]);

  // The newest line stays in view, unless the learner has scrolled up to read.
  // A new question glides to the top, because its turn is as high as the window of the chat.
  const glides = useRef(0), count = useRef(turns.length);
  useLayoutEffect(() => {
    const l = log.current, more = turns.length > count.current; count.current = turns.length; if (!l || !stick.current) return;
    const end = () => { if (stick.current) l.scrollTop = l.scrollHeight; };
    if (more && !matchMedia("(prefers-reduced-motion: reduce)").matches) { glides.current = performance.now() + 700; l.scrollTo({ top: l.scrollHeight, behavior: "smooth" }); setTimeout(end, 720); }
    else if (performance.now() > glides.current) end();
  }, [turns, tex, on]);
  // While somebody speaks, the field shows the words so far. They become its text when the recording is over.
  const plus = (t: string, said: string) => `${t.trim() ? `${t.trimEnd()} ` : ""}${said}`.slice(0, 1200), shown = speaks && heard ? plus(text, heard) : text;
  // The field grows with the text.
  useLayoutEffect(() => { const f = field.current; if (f) { f.style.height = "0"; f.style.height = `${Math.min(140, f.scrollHeight)}px`; if (speaks) f.scrollTop = f.scrollHeight; } }, [shown, speaks]);
  // On a phone, the keyboard covers a part of the page. The sheet stays above it.
  useEffect(() => {
    const v = visualViewport; if (!v || !on) return;
    const fit = () => { box.current?.style.setProperty("--keys", `${Math.max(0, innerHeight - v.height - v.offsetTop)}px`); };
    fit(); v.addEventListener("resize", fit); v.addEventListener("scroll", fit);
    return () => { v.removeEventListener("resize", fit); v.removeEventListener("scroll", fit); };
  }, [on]);

  const put = (q: string) => { if (!q.trim() || busy) return; asked.current = [...asked.current, q].slice(-12); setStarts(ideas(++visits.current, asked.current)); stick.current = true; void ask(q.trim(), marked); setText(""); setMarked(""); };
  // What was said stands behind what was typed, and waits there, so that a wrong word can be corrected.
  const spoke = (said: string) => { setText((t) => plus(t, said)); if (matchMedia("(pointer: fine)").matches) field.current?.focus({ preventScroll: true }); };
  const send = (e: FormEvent) => { e.preventDefault(); if (speaks) finish(); else if (busy) stop(); else put(text); };
  const enter = (e: KeyboardEvent) => { if (e.key === "Enter" && !e.shiftKey && !e.nativeEvent.isComposing) { e.preventDefault(); if (speaks) finish(); else put(text); } };

  // On a phone, the sheet follows the finger, and closes after a quarter of its height or a quick flick.
  const drag = useRef<{ y: number; at: number; last: number; speed: number } | null>(null);
  const grab = (e: PointerEvent<HTMLElement>) => { if (!matchMedia(PHONE).matches || (e.target as Element).closest("button")) return; e.currentTarget.setPointerCapture(e.pointerId); drag.current = { y: e.clientY, at: e.timeStamp, last: e.clientY, speed: 0 }; box.current!.style.transition = "none"; };
  const pull = (e: PointerEvent) => { const d = drag.current; if (!d) return; const dt = e.timeStamp - d.at; if (dt > 0) d.speed = 0.6 * d.speed + 0.4 * ((e.clientY - d.last) / dt); d.at = e.timeStamp; d.last = e.clientY; box.current!.style.transform = `translateY(${Math.max(0, e.clientY - d.y)}px)`; };
  const drop = (e: PointerEvent) => { const d = drag.current; if (!d) return; drag.current = null; const s = box.current!; s.style.transition = ""; s.offsetHeight; s.style.transform = ""; if (e.type === "pointerup" && (d.last - d.y > s.offsetHeight / 4 || d.speed > 0.4)) shut(); };

  const leave = () => { setAsks(""); if (matchMedia("(pointer: fine)").matches) requestAnimationFrame(() => field.current?.focus({ preventScroll: true })); };
  const waits = phase === "ready" ? "Your question is next." : phase === "wake" ? "The tutor is waking up. Your question is next." : phase === "load" ? "Your question is answered as soon as the tutor is here." : "Your question waits until the tutor is downloaded.";
  const who = gift ? NAME : mine ? title(key!) : model.name; // GIFT: without NAME before
  const half = at > 0 && at < 1, scene = mine || over || phase !== "unable";
  const mood: Mood = mine || over || keys ? "rest" : phase === "load" ? stuck ? "stuck" : "load" : phase === "failed" || phase === "space" ? "failed" : phase === "ask" && half ? "held" : phase === "ready" || phase === "wake" ? "rest" : "far";
  const reads = said?.state === "think" ? "Thinking" : said?.state === "write" ? "Answering" : topic ? `Reads “${topic}”` : "Open a topic to ask about it";
  const state = keys ? "" : over ? "" : mine ? reads : phase === "load" ? stuck ? "Waiting for the internet" : "On its way" : phase === "failed" || phase === "space" ? "Stopped" : phase === "ask" && half ? "Paused" : phase === "wake" ? "Waking up" : phase === "unable" ? "Hints from the lesson" : reads;
  return (
    <>
      <div className="tutor-dim" data-on={on || undefined} onClick={shut} aria-hidden />
      <aside id="tutor" ref={box} className="tutor airy" data-on={on || undefined} data-scene={keys ? "key" : scene ? (ready ? "idle" : "way") : undefined} inert={!on} aria-label="Tutor">
        <header onPointerDown={grab} onPointerMove={pull} onPointerUp={drop} onPointerCancel={drop}>
          <i className="tutor-grip" aria-hidden />
          {asks && !bare && <button className="tutor-tool back" autoFocus onClick={leave} aria-label="Back to the chat" title="Back to the chat"><Icon d={BACK} /></button>}
          <div><strong>{keys ? "Model" : "Tutor"}</strong>{state && <span key={state} className="swap-in">{state}</span>}</div>
          {turns.length > 0 && !keys && <button className="tutor-tool" onClick={() => { clear(); field.current?.focus(); }} aria-label="New chat" title="New chat"><Icon d={PEN} /></button>}
          <button className="tutor-tool" onClick={shut} aria-label="Close the tutor" title="Close"><Icon d={CROSS} /></button>
        </header>
        {keys && <div className="tutor-log tutor-choice swap-in"><TutorChoice api={asks === "api"} onDone={leave} />{!bare && <button className="btn" onClick={leave}>Back to the chat</button>}</div>}
        <div className="tutor-log" hidden={keys} ref={log} onScroll={(e) => { const l = e.currentTarget; if (performance.now() > glides.current) stick.current = l.scrollHeight - l.scrollTop - l.clientHeight < 60; }} tabIndex={-1}>
          {/* The top of the conversation: it scrolls away with the first question, and comes back to whoever scrolls up. */}
          <TutorBanner mood={mood} at={at} words={on ? starts.words : NONE} />
          {ready && !turns.length && <div className="tutor-hello swap-in">
            <h3 key={starts.part || "none"} className="swap-in">{starts.part ? `Stuck on “${starts.part}”?` : starts.list[0] === HINT ? "Stuck on an exercise?" : "What is unclear?"}</h3>
            <p>Ask anything, or mark a sentence in the lesson.</p><GiftHello />{/* GIFT */}
            <ul key={starts.list.join()}>{starts.list.map((s, i) => <li key={s} style={{ animationDelay: `${i * 60}ms` }}><button onClick={() => put(s)}>{s}<Arrow /></button></li>)}</ul>
          </div>}
          {turns.map((t, i) => <div key={t.id} className="tutor-turn">
            <div className="tutor-q">{t.marked && <Quote text={t.marked} tex={tex} />}<p>{t.q}</p></div>
            <Answer t={t} tex={tex} last={i === turns.length - 1} able={!over && (mine || phase !== "unable")} others={others} onKey={() => setAsks("api")} waits={waits} topic={topic} onAsk={put} onVisit={(p) => { if (matchMedia(PHONE).matches) shut(); visit(p); }} />
          </div>)}
          {over ? <GiftSpent onKey={() => setAsks("all")} /> /* GIFT */ : !ready && <Setup onKey={() => setAsks("api")} hint={starts.task ? HINT : undefined} onAsk={put} onHide={shut} />}
        </div>
        {!keys && !over && (mine || phase !== "unable") && <form onSubmit={send}>
          {marked && <div className="tutor-mark swap-in"><Quote text={marked} tex={tex} /><button type="button" onClick={() => setMarked("")} aria-label="Remove the marked text"><Icon d={CROSS} /></button></div>}
          <MicSays />
          <div className="tutor-in">
            <textarea ref={field} rows={1} value={shown} readOnly={speaks} className={speaks ? "heard" : undefined} onChange={(e) => setText(e.target.value)} onKeyDown={enter} placeholder={marked ? "Ask about the marked text" : "Ask about this topic"} aria-label="Your question" enterKeyHint="send" maxLength={1200} />
            <Mic onText={spoke} />
            <button className="btn" disabled={!busy && !text.trim()} aria-label={busy ? "Stop" : "Send"}><Icon d={UP} /><i className={busy ? "on" : ""} aria-hidden /></button>
          </div>
          <div className="tutor-who"><button type="button" onClick={() => setAsks("all")} aria-label={`Model: ${who}. Change it`}><Icon d={gift ? BUBBLE : mine ? KEY : LAPTOP} /><span>{who}</span><Icon d={DOWN} /></button><small>{gift ? `${all.gift!.left} of ${all.gift!.of} left today` : mine && budget(key!, spare)}</small></div>
        </form>}
        <p className="tutor-say" role="status">{said?.state === "think" ? "The tutor is thinking." : said?.state === "done" ? `The tutor answered: ${said.a.slice(0, 600)}` : ""}</p>
      </aside>
    </>
  );
}
