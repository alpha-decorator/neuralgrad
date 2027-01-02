"use client";
import { useEffect, useState, type FormEvent, type ReactNode } from "react";
import { called, choice, connect, count, Fault, offered, providers, recheck, rest, whose, type Note, type Who } from "@/lib/keys";
import { addKey, alignKeys, allowPaid, alone, gives, keepKeys, dropKey, look, own, recheck as remeasure, sense, setModel, spent, stands, turnTo, useKey } from "@/lib/tutor";
import { model, models, type No } from "@/lib/tutor-model";
import { Pick } from "./Pick";
import { GiftRow } from "./TutorGift"; // GIFT
import { useTutor } from "./TutorLoad";

const said = (e: unknown) => (e instanceof Fault ? e.message : "Something went wrong. Try again.");
/** Whether the key goes into the account of the learner. */
const goes = (who: Who, brief: boolean, saves: string) => saves === "all" && !brief && !providers[who].stay;
/** Where the keys are saved: only on the account page. The small “i” explains it. */
function Place() {
  const { saves } = useTutor(), [why, setWhy] = useState(false), [busy, setBusy] = useState(false), [bad, setBad] = useState(""); if (!saves) return null;
  const turn = async (i: number) => { const to = i ? "one" : "all"; if (busy || to === saves) return; setBusy(true); setBad(""); try { await keepKeys(to); } catch (e) { setBad(said(e)); } setBusy(false); };
  return (
    <section className="key-place">
      <div className="key-label"><h4>Save my keys on</h4><button type="button" className="key-i" aria-label="What is the difference?" aria-expanded={why} aria-controls="key-why" onClick={() => setWhy(!why)}><svg viewBox="0 0 16 16" aria-hidden><circle cx="8" cy="8" r="6.500" /><path d="M8 7.300v3.700M8 4.900v.1" /></svg></button></div>
      <Pick label="Save my keys on" items={["All my devices", "Only this device"]} at={saves === "one" ? 1 : 0} onPick={turn} />
      {why && <div id="key-why" className="key-text small swap-in"><p><b>All my devices:</b> your keys are saved encrypted in your account. Log in on another device, and the tutor works there. No website can promise that a saved key never leaks, so use one with a low limit.</p><p><b>Only this device:</b> more private, because your keys are not saved on our server. But logging in elsewhere doesn’t bring them along, and logging out here deletes them.</p><p>Keys of OpenAI and Mistral always stay on one device, because these companies forbid passing keys on.</p></div>}
      <p className={bad ? "key-bad" : "key-text small"} role="status">{bad || (busy ? "Saving…" : "")}</p>
    </section>
  );
}
/** Why our own model isn’t offered on a computer. */
export const NO: Record<No, [string, string]> = {
  gpu: ["This browser can’t run the chat", "Our own model thinks on your own computer and needs WebGPU for that. A current Chrome, Edge or Brave on a laptop usually has it."],
  memory: ["This computer is too small for the chat", "Our own model thinks on your own computer and needs more than 4 GB of memory. Here it would slow down everything else."],
  slow: ["This computer is too slow for the chat", "Our own model thinks on your own graphics chip. On this one, you would wait too long for each answer, and other programs could lag."],
  lag: ["The chat was too heavy for this computer", "The page began to lag while the tutor was answering, so it was turned off here."],
  crash: ["The chat was too heavy for this computer", "The page closed while the tutor was running the last time, so it was turned off here."],
};

/** A page behind the list, with the way back. */
const Head = ({ name, onBack }: { name: string; onBack: () => void }) => <div className="key-head"><button type="button" className="btn quiet" autoFocus aria-label="Back to the list" onClick={onBack}><svg className="key-way" viewBox="0 0 16 16" aria-hidden><path d="M10 3 5 8l5 5" /></svg></button><strong>{name}</strong></div>;
/** What isn’t needed at first sight. */
const More = ({ children }: { children: ReactNode }) => <details className="key-more"><summary>Details<svg className="key-way" viewBox="0 0 16 16" aria-hidden><path d="M4 6l4 4 4-4" /></svg></summary><div className="key-text small">{children}</div></details>;
/** Which model of the service answers, and what it costs, unless the row above already says it. */
function Models({ who, model, cost, onPick }: { who: Who; model: string; cost?: boolean; onPick: (id: string) => void }) {
  const { models, name } = providers[who], at = Math.max(0, models.findIndex((m) => m.id === model));
  return models.length < 2 ? null : <div className="key-field"><Pick label={`Models of ${name}`} items={models.map((m) => m.name)} at={at} onPick={(i) => onPick(models[i].id)} />{cost && <p className="key-text small">{models[at].says}</p>}</div>;
}

const Row = ({ on, name, text, onClick, onManage, more, children }: { on: boolean; /** Shows the details also when it isn’t chosen. */ more?: boolean; name: string; text: string; onClick: () => void; onManage?: () => void; children?: ReactNode }) => <li className={on ? "on" : undefined}><div><button type="button" aria-pressed={on} onClick={onClick}><i aria-hidden /><span><strong>{name}</strong><span>{text}</span></span></button>{onManage && <button type="button" className="key-tag" aria-label={`Manage ${name}`} onClick={onManage}>Manage</button>}</div>{(on || more) && children}</li>;

/** Who answers: a model on this computer, or a service that the learner has a key for. The chat and the account page show the same. */
export function TutorChoice({ api, onDone, children }: { /** Starts with the services. */ api?: boolean; /** Something is chosen, so the chat can go on. */ onDone?: () => void; /** More about the model on this computer. */ children?: ReactNode }) {
  const all = useTutor(), weak = alone(all), { key, keys, link, spare, paid, phase, at, no } = all, mine = own(all), gift = gives(all), free = gift || spent(all) /* GIFT: both can be false */, [seen, setSeen] = useState<number | null>(api ? 1 : null), [who, setWho] = useState<Who | "other" | null>(null), [open, setOpen] = useState("");
  useEffect(() => { void look(); void alignKeys(); sense(); }, []);
  if (link === "wait") return <p className="key-text" role="status">Connecting to OpenRouter…</p>;
  if (who) return <Add who={who} onBack={() => setWho(null)} onDone={() => { setWho(null); setOpen(""); onDone?.(); }} />;
  const shown = keys.find((k) => k.id === open); if (shown) return <Manage k={shown} onBack={() => setOpen("")} onMore={() => setWho(shown.who)} />;
  const tab = weak || link ? 1 : seen ?? (mine || (no && !children) ? 1 : 0), { here } = stands(), others = offered.filter((w) => !providers[w].extra && !keys.some((k) => k.who === w));
  // The slider also chooses, as soon as there is something to choose on that side.
  const turn = (i: number) => { setSeen(i); if (i && key && !mine && !gift) turnTo("own"); if (!i && mine && here) turnTo("ours"); };
  const state = here ? "Ready" : phase === "load" ? `${Math.floor(at * 100)}% downloaded` : no ? "Too heavy for this computer" : `Free, ${model.size} MB to download`;
  return (
    <div className="key">
      <GiftRow onDone={onDone} />{/* GIFT */}
      {!weak && <Pick label="Who answers" items={["This computer", "API"]} at={tab} onPick={turn} />}
      <div key={tab} className="key-side swap-in">
        {link && <p className="key-bad" role="alert">{link}</p>}
        {!tab ? <>
          <ul className="key-list" aria-label="Models">{models.map((m) => <Row key={m.id} more on={!mine && !free} name={m.name} text={state} onClick={() => { if (mine || free) turnTo("ours"); onDone?.(); }}>{children}</Row>)}</ul>
          <More><p>The model runs in your browser, so your questions stay on this computer.</p></More>
        </> : <>
          {keys.length ? <section>
            <h4>Your keys</h4>
            <ul className="key-list key-cards">{keys.map((k) => { const on = mine && k.id === key?.id; return <Row key={k.id} on={on} name={called(k)} text={rest(k, spare)} onClick={() => { if (!on) useKey(k.id); }} onManage={() => setOpen(k.id)}>{providers[k.who].models.length > 1 && <div className="key-mine swap-in"><Models who={k.who} model={choice(k).id} onPick={(id) => setModel(k.id, id)} /></div>}</Row>; })}</ul>
            {keys.length > 1 && <label className="tick"><input type="checkbox" checked={paid} onChange={(e) => allowPaid(e.target.checked)} /><span><strong>Switch to paid keys automatically</strong></span></label>}
          </section> : <p className="key-text">Choose an AI service for the tutor.</p>}
          <section>
            {!!keys.length && <h4>Add a service</h4>}
            <ul className="key-list key-cards" aria-label="Services">{others.map((w) => <li key={w}><button type="button" onClick={() => setWho(w)}><span><strong>{providers[w].name}</strong><span>{providers[w].short}</span></span><span className="key-tag" aria-hidden>Add</span></button></li>)}
              <li><button type="button" onClick={() => setWho("other")}><span><strong>Other API key</strong><span>Finds the company by itself</span></span><span className="key-tag" aria-hidden>Add</span></button></li></ul>
          </section>
          {children && <Place />}
          <More>{keys.length > 1 && <p>When a key is used up, a free one answers next. A paid one follows only if you allow it.</p>}<p>You need an account at the service. Nothing has to be downloaded. OpenRouter also reaches the models of most other companies with one key.</p>{weak && no && <><p>{NO[no][1]}</p>{no !== "memory" && <button type="button" className="btn quiet" onClick={remeasure}>Check again</button>}</>}</More>
        </>}
      </div>
    </div>
  );
}

/** Everything about one key, away from the list. */
function Manage({ k, onBack, onMore }: { k: Note; onBack: () => void; /** Adds another key of this service. */ onMore: () => void }) {
  const p = providers[k.who], [busy, setBusy] = useState(false), [bad, setBad] = useState(""), [good, setGood] = useState(""), [sure, setSure] = useState(false);
  const test = async () => { setBusy(true); setBad(""); setGood(""); try { await recheck(k); setGood("The key works."); void look(); } catch (e) { setBad(said(e)); } setBusy(false); };
  return (
    <div className="key swap-in">
      <Head name={called(k)} onBack={onBack} />
      <ul className="key-list">
        <li><button type="button" disabled={busy} onClick={test}><span><strong>Test key</strong><span className={bad ? "key-bad" : good ? "key-good" : undefined} role="status">{busy ? "Testing…" : bad || good}</span></span></button></li>
        <li><a href={p.money} target="_blank" rel="noopener noreferrer"><span><strong>See your balance</strong><span>{count(k)}</span></span><svg className="key-way" viewBox="0 0 16 16" aria-hidden><path d="M5 11 11 5M6 5h5v5" /></svg></a></li>
        {p.several && <li><button type="button" onClick={onMore}><span><strong>Add another key</strong></span><svg className="key-way" viewBox="0 0 16 16" aria-hidden><path d="M6 3l5 5-5 5" /></svg></button></li>}
        <li>{sure ? <div className="key-sure swap-in" role="group" aria-label="Remove the key"><p className="key-text">This deletes the key {k.cloud ? "from your account and all your devices" : "from this browser"}. It still exists at {p.name}, where you can delete it, too.</p><div className="key-row"><button type="button" autoFocus className="btn quiet" onClick={() => setSure(false)}>Keep it</button><button type="button" className="btn quiet bad" onClick={() => { onBack(); void dropKey(k.id); }}>Remove</button></div></div>
          : <button type="button" onClick={() => setSure(true)}><span><strong className="key-bad">Remove key</strong></span></button>}</li>
      </ul>
      <More><p>{k.brief ? "Your key is encrypted, and forgotten when you close this tab." : k.cloud ? "Your key is encrypted and saved in your account, for all your devices." : p.stay ? `Your key is encrypted and saved only in this browser, because ${p.name} forbids passing keys on.` : "Your key is encrypted and saved in this browser."}{p.several && " Another key is used only when this one has no credit left."}</p><p>{p.note}</p></More>
    </div>
  );
}

/** “other”: the learner only pastes a key, and we see whose it is. */
function Add({ who: from, onBack, onDone }: { who: Who | "other"; onBack: () => void; onDone: () => void }) {
  const [text, setText] = useState(""), [brief, setBrief] = useState(false), [paste, setPaste] = useState(false), [busy, setBusy] = useState(false), [bad, setBad] = useState(""), [picked, pick] = useState("");
  const { keys, saves } = useTutor(), clean = text.trim(), is = whose(clean), any = from === "other", who = any ? is.who : from, p = who && providers[who], click = from === "openrouter" && !paste;
  const model = p?.models.find((m) => m.id === picked)?.id ?? p?.models[0].id;
  /** Why this key can’t be added. It is found out here, before the key goes anywhere. */
  const wrong = is.not ? `This is a key of ${is.not}, which doesn’t work here. OpenRouter has models of most companies.` : !who ? "We don’t recognize this key. If its company is in the list, add it there." : is.who && is.who !== who && is.who !== "mistral" ? `This is a key of ${providers[is.who].name}, not of ${providers[who].name}.` : any && !providers[who].several && keys.some((k) => k.who === who) ? `You already have a key of ${providers[who].name}. Remove that one first.` : "";
  const run = async (f: () => Promise<unknown>) => { if (busy) return false; setBusy(true); setBad(""); try { await f(); return true; } catch (e) { setBad(said(e)); return false; } finally { setBusy(false); } };
  const save = async (e: FormEvent) => { e.preventDefault(); if (click) return; if (!clean) return setBad("Paste your key first."); if (wrong || !who) return setBad(wrong); if (await run(() => addKey(who, clean, brief, model!))) onDone(); };
  return (
    <form className="key swap-in" onSubmit={save} noValidate autoComplete="off">
      <Head name={any ? "Other API key" : p!.name} onBack={onBack} />
      {!any && <p className="key-text">{p!.need}</p>}
      {!click && <><div className="key-field swap-in">
        <div className="key-label"><label htmlFor="own-key">{any ? "Your API key" : `Your ${p!.name} key`}</label>{!any && <a href={p!.page} target="_blank" rel="noopener noreferrer">Get a key</a>}</div>
        {/* Not a password field, because the browser would offer to save it, and might send it to its cloud. */}
        <div className={`entry-box${bad ? " bad" : ""}`}><input id="own-key" className="key-in" type="text" value={text} onChange={(e) => { setText(e.target.value); setBad(""); }} placeholder="Paste it here" autoComplete="off" autoCorrect="off" autoCapitalize="off" spellCheck={false} data-1p-ignore="" data-lpignore="true" maxLength={400} aria-invalid={!!bad} aria-describedby="own-key-bad" /></div>
      </div>
      {any && who && !wrong && <div className="key-found swap-in" role="status"><strong>{who === "mistral" ? "Looks like a key of Mistral" : `Key of ${p!.name}`}</strong><p className="key-text small">{p!.need}</p></div>}
      {who && !wrong && <Models cost who={who} model={model!} onPick={pick} />}</>}
      <label className="tick"><input type="checkbox" checked={brief} onChange={(e) => setBrief(e.target.checked)} /><span>Forget it when I close this tab</span></label>
      {who && goes(who, brief, saves) && <p className="key-text small">Saved encrypted in your account, for all your devices. <a href="/account#tutor" onClick={(e) => { if (location.pathname === "/account") { e.preventDefault(); onBack(); } }}>Change this</a></p>}
      <p id="own-key-bad" className="key-bad" role="alert">{bad}</p>
      {click ? <button type="button" className="btn" disabled={busy} onClick={() => run(() => connect(brief))}>{busy ? "Opening OpenRouter…" : "Connect OpenRouter"}</button> : <button className="btn" disabled={busy}>{busy ? "Testing the key…" : "Test and save"}</button>}
      {from === "openrouter" && <button type="button" className="key-other" onClick={() => { setPaste(!paste); setBad(""); }}>{paste ? "Connect with one click instead" : "Paste a key instead"}</button>}
      <More>{any && <p>It works with keys of {offered.map((w) => providers[w].name).join(", ").replace(/, (?=[^,]*$)/, " and ")}. The company is recognized in your browser, before the key is sent anywhere.</p>}<p>Your key is stored encrypted{who && goes(who, brief, saves) ? " in this browser and in your account" : " in this browser"}. The tutor sends it only to {p?.name ?? "its own company"}, with your questions and the text of the open topic. Use a key with a low limit, and not on a shared computer.</p>{p && <p>{p.note}</p>}</More>
    </form>
  );
}
