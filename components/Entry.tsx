"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { confirm, logIn, newPassword, sendCode, signUp, socials, Trouble, withSocial, type Social } from "@/lib/account";
import { Arrow } from "./Arrow";
import { firstName, Fit } from "./Fit";

const open = socials.filter((s) => s.on);
const marks: Record<Social, React.ReactNode> = {
  google: <><path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.27-4.74 3.27-8.1z" /><path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.29-2.65l-3.57-2.77c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84A11 11 0 0 0 12 23z" /><path fill="#FBBC05" d="M5.84 14.11a6.6 6.6 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9z" /><path fill="#EA4335" d="M12 5.36c1.62 0 3.06.56 4.2 1.64l3.16-3.15A11 11 0 0 0 2.18 7.05l3.66 2.84C6.71 7.29 9.14 5.36 12 5.36z" /></>,
  github: <path fill="currentColor" d="M12 .5a11.5 11.5 0 0 0-3.64 22.41c.58.1.79-.25.79-.55v-2.16c-3.2.7-3.88-1.36-3.88-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.04-.71.08-.7.08-.7 1.16.09 1.77 1.19 1.77 1.19 1.03 1.76 2.7 1.25 3.35.96.1-.75.4-1.25.73-1.54-2.55-.29-5.24-1.28-5.24-5.68 0-1.26.45-2.28 1.19-3.09-.12-.29-.52-1.46.11-3.04 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.76 0c2.2-1.49 3.16-1.18 3.16-1.18.63 1.58.23 2.75.11 3.04.74.81 1.19 1.83 1.19 3.09 0 4.41-2.69 5.38-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .31.21.66.79.55A11.5 11.5 0 0 0 12 .5z" />,
};

type Step = "form" | "code" | "forgot" | "reset";
type Name = "name" | "email" | "password" | "code";
const LEAST = 8, DIGITS = 6, mail = (s: string) => /^\S+@\S+\.\S+$/.test(s.trim());
const wrong: Record<Name, (v: string, fresh: boolean) => string> = {
  name: (v) => (v.trim() ? "" : "What should we call you?"),
  email: (v) => (mail(v) ? "" : "Write it like name@example.com."),
  password: (v, fresh) => (!v ? "Write your password." : fresh && v.length < LEAST ? `It needs at least ${LEAST} characters.` : ""),
  code: (v) => (v.length === DIGITS ? "" : `Write the ${DIGITS} numbers from the email.`),
};
/** Only a page of this site. */
const inside = (to: string | null) => { try { const u = new URL(to ?? "", location.origin); return to?.startsWith("/") && u.origin === location.origin ? u.pathname : null; } catch { return null; } };
/** The email goes along when somebody changes between the two pages. It stays in memory. */
let typed = "";

/** The login page and the sign-up page, with the code from the email and a new password. */
export function Entry({ kind }: { kind: "login" | "signup" }) {
  const router = useRouter(), form = useRef<HTMLFormElement>(null), fresh = kind === "signup";
  const [step, setStep] = useState<Step>("form"), [v, setV] = useState<Record<Name, string>>({ name: "", email: typed, password: "", code: "" });
  const [bad, setBad] = useState<Partial<Record<Name, string>>>({}), [trouble, setTrouble] = useState(""), [note, setNote] = useState("");
  const [busy, setBusy] = useState(false), [show, setShow] = useState(false), [jolt, setJolt] = useState(0), [rest, setRest] = useState(0), [from, setFrom] = useState<string | null>(null);
  useEffect(() => { const q = new URLSearchParams(location.search); setFrom(inside(q.get("from"))); const failed = socials.find((s) => s.id === q.get("failed")); if (failed) setTrouble(q.get("error") === "account_not_linked" ? "This email already has an account. Log in the way you did before." : `${failed.name} didn’t finish the login. Try again, or use your email.`); }, []);
  // Somebody who comes back from Google with the back button finds the page as it was, still busy.
  useEffect(() => { const again = (e: PageTransitionEvent) => { if (e.persisted) setBusy(false); }; addEventListener("pageshow", again); return () => removeEventListener("pageshow", again); }, []);
  useEffect(() => { if (step !== "form") form.current?.querySelector("input")?.focus(); }, [step]);
  useEffect(() => { if (!rest) return; const t = setTimeout(() => setRest(rest - 1), 1000); return () => clearTimeout(t); }, [rest]);

  const need: Name[] = step === "code" ? ["code"] : step === "forgot" ? ["email"] : step === "reset" ? ["code", "password"] : fresh ? ["name", "email", "password"] : ["email", "password"];
  const strict = fresh || step === "reset", check = (n: Name, value = v[n]) => wrong[n](value, strict);
  const put = (n: Name, value: string) => { setV((o) => ({ ...o, [n]: value })); if (n === "email") typed = value; if (bad[n]) setBad((b) => ({ ...b, [n]: check(n, value) })); setTrouble(""); };
  const turn = (s: Step) => { setStep(s); setBad({}); setTrouble(""); setNote(""); setV((o) => ({ ...o, code: "", password: s === "code" ? o.password : "" })); };
  /** A job that answers true leaves this page, and the button stays busy until the next one is there. */
  const run = async (job: () => Promise<boolean | void>) => { setBusy(true); setTrouble(""); setNote(""); try { if (await job()) return; } catch (e) { setTrouble(e instanceof Trouble ? e.message : new Trouble("BUSY").message); setJolt((n) => n + 1); } setBusy(false); };
  const go = () => { router.push(from ?? "/account"); return true; };

  const submit = (e: FormEvent) => {
    e.preventDefault(); if (busy) return;
    const errors = Object.fromEntries(need.map((n) => [n, check(n)])), first = need.find((n) => errors[n]); setBad(errors);
    if (first) { form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus(); return; }
    const email = v.email.trim().toLowerCase(), code = v.code;
    void run(async () => {
      if (step === "forgot") { await sendCode(email, true); turn("reset"); setRest(30); return; }
      if (step === "reset") { await newPassword(email, code, v.password); return go(); }
      if (step === "code") { await confirm(email, code, v.password); return go(); }
      if (fresh ? await signUp(v.name.trim(), email, v.password) : await logIn(email, v.password)) return go();
      turn("code"); setRest(30);
    });
  };
  // The last number of the code sends it, because nothing else is left to do.
  useEffect(() => { if (step === "code" && v.code.length === DIGITS) form.current?.requestSubmit(); }, [step, v.code]);
  const again = () => run(async () => { await sendCode(v.email.trim().toLowerCase(), step === "reset"); setRest(30); setNote("A new code is on its way."); });

  const field = (n: Name, label: string, more: React.InputHTMLAttributes<HTMLInputElement>, hint = "", cells = false) => {
    const error = bad[n], secret = n === "password";
    return (
      <div className="entry-field">
        <div className="entry-label"><label htmlFor={`entry-${n}`}>{label}</label><p id={`entry-${n}-help`} className={error ? "bad" : secret && strict && v.password.length >= LEAST ? "good" : undefined}>{error || hint}</p></div>
        <div className={`${cells ? "entry-cells" : "entry-box"}${error ? " bad" : ""}`}>
          {cells && Array.from({ length: DIGITS }, (_, i) => <span key={i} aria-hidden className={`entry-box${i === Math.min(v.code.length, DIGITS - 1) ? " entry-next" : ""}`}>{v.code[i] && <b>{v.code[i]}</b>}</span>)}
          <input id={`entry-${n}`} name={n} value={v[n]} onChange={(e) => put(n, cells ? e.target.value.replace(/\D/g, "").slice(0, DIGITS) : e.target.value)} onBlur={() => { if (v[n]) setBad((b) => ({ ...b, [n]: check(n) })); }} aria-invalid={!!error} aria-describedby={`entry-${n}-help`} {...more} />
          {secret && <button type="button" className="entry-show" aria-pressed={show} aria-label="Show the password" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>}
        </div>
      </div>
    );
  };
  const password = () => field("password", step === "reset" ? "New password" : "Password", { type: show ? "text" : "password", autoComplete: strict ? "new-password" : "current-password", maxLength: 128, spellCheck: false, autoCapitalize: "none" }, strict ? (v.password.length >= LEAST ? "Long enough." : `At least ${LEAST} characters.`) : "");
  const code = () => field("code", "Code", { inputMode: "numeric", autoComplete: "one-time-code", maxLength: 12 }, "", true);
  const email = () => field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", spellCheck: false, autoCapitalize: "none" });

  const [head, text, act, doing] = step === "code" ? ["Look at your email", <>We sent a code to <b>{v.email.trim()}</b>. It can take a minute, so look in the spam folder, too.</>, "Confirm the email", "Checking the code"]
    : step === "forgot" ? ["Choose a new password", "We send a code to your email. With it, you can set a new password.", "Send the code", "Sending"]
    : step === "reset" ? ["Choose a new password", <>If <b>{v.email.trim()}</b> has an account, a code is on its way there.</>, "Save the password", "Saving"]
    : fresh ? ["Start your learning curve", "Your topics and your code, saved on every device.", "Create the account", "Creating the account"]
    : ["Go on where you stopped", "Log in, and your topics and your code come with you.", "Log in", "Logging in"];
  const other = `${fresh ? "/login" : "/signup"}${from ? `?from=${encodeURIComponent(from)}` : ""}`;
  /** What the dots write. The name appears while it is typed. */
  const word = step === "code" || step === "reset" ? "Almost\nthere" : step === "forgot" ? "No\nworries" : fresh ? firstName(v.name) || "Hello" : "Welcome\nback";
  const right = need.filter((n) => v[n] && !check(n)).length / need.length;

  return (
    <div className="entry-in">
      <div className="entry-side"><Fit at={busy ? 1 : 0.06 + right * 0.8} word={word} jolt={jolt} busy={busy} /></div>
      <form ref={form} className="entry-form" onSubmit={submit} noValidate aria-busy={busy}>
        <div key={step} className="entry-step">
          <h1>{head}</h1>
          <p className="entry-lead">{text}</p>
          {step === "form" && open.length > 0 && <>
            <div className="entry-social">{open.map((s) => <button key={s.id} type="button" className="btn quiet" aria-label={`Continue with ${s.name}`} disabled={busy} onClick={() => run(async () => { await withSocial(s.id); return true; })}><svg viewBox="0 0 24 24" aria-hidden>{marks[s.id]}</svg>{s.name}</button>)}</div>
            <p className="entry-or">or with your email</p>
          </>}
          {step === "form" && fresh && field("name", "Name", { autoComplete: "name", maxLength: 80 })}
          {(step === "form" || step === "forgot") && email()}
          {(step === "code" || step === "reset") && code()}
          {(step === "form" || step === "reset") && password()}
        </div>
        <p className="entry-trouble" role="alert">{trouble}</p>
        <button className="btn big" disabled={busy}>{busy ? `${doing}…` : act}{!busy && <Arrow />}</button>
        {(step === "code" || step === "reset") && <p className="entry-note" role="status">{note}</p>}
        <div className="entry-links">
          {step === "form" && <p>{fresh ? "Already have an account?" : "New here?"} <Link href={other}>{fresh ? "Log in" : "Create an account"}</Link></p>}
          {step === "form" && !fresh && <button type="button" onClick={() => turn("forgot")}>I forgot my password</button>}
          {(step === "code" || step === "reset") && <button type="button" disabled={rest > 0 || busy} onClick={again}>{rest ? `Send a new code in ${rest} s` : "Send a new code"}</button>}
          {step !== "form" && <button type="button" onClick={() => turn("form")}>{fresh ? "Change the email" : "Back to the login"}</button>}
        </div>
      </form>
    </div>
  );
}
