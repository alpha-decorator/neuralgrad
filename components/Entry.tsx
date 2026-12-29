"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { confirm, google, logIn, newPassword, sendCode, signUp, Trouble, withGoogle } from "@/lib/account";
import { Arrow } from "./Arrow";
import { Fit } from "./Fit";

type Step = "form" | "code" | "forgot" | "reset";
type Name = "name" | "email" | "password" | "code";
const LEAST = 8, mail = (s: string) => /^\S+@\S+\.\S+$/.test(s.trim());
const wrong: Record<Name, (v: string, fresh: boolean) => string> = {
  name: (v) => (v.trim() ? "" : "Write the name that you want to see here."),
  email: (v) => (mail(v) ? "" : "Write an email address, such as name@example.com."),
  password: (v, fresh) => (!v ? "Write your password." : fresh && v.length < LEAST ? `The password needs at least ${LEAST} characters.` : ""),
  code: (v) => (/^\d{4,8}$/.test(v.replace(/\D/g, "")) ? "" : "Write the numbers from the email."),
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
  const [busy, setBusy] = useState(false), [show, setShow] = useState(false), [rest, setRest] = useState(0), [from, setFrom] = useState<string | null>(null);
  useEffect(() => { const q = new URLSearchParams(location.search); setFrom(inside(q.get("from"))); if (q.has("google")) setTrouble("Google didn’t finish the login. Try again, or use your email."); }, []);
  useEffect(() => { if (step !== "form") form.current?.querySelector("input")?.focus(); }, [step]);
  useEffect(() => { if (!rest) return; const t = setTimeout(() => setRest(rest - 1), 1000); return () => clearTimeout(t); }, [rest]);

  const need: Name[] = step === "code" ? ["code"] : step === "forgot" ? ["email"] : step === "reset" ? ["code", "password"] : fresh ? ["name", "email", "password"] : ["email", "password"];
  const strict = fresh || step === "reset", check = (n: Name, value = v[n]) => wrong[n](value, strict);
  const put = (n: Name, value: string) => { setV((o) => ({ ...o, [n]: value })); if (n === "email") typed = value; if (bad[n]) setBad((b) => ({ ...b, [n]: check(n, value) })); setTrouble(""); };
  const turn = (s: Step) => { setStep(s); setBad({}); setTrouble(""); setNote(""); setV((o) => ({ ...o, code: "", password: s === "code" ? o.password : "" })); };
  /** A job that answers true leaves this page, and the button stays busy until the next one is there. */
  const run = async (job: () => Promise<boolean | void>) => { setBusy(true); setTrouble(""); setNote(""); try { if (await job()) return; } catch (e) { setTrouble(e instanceof Trouble ? e.message : new Trouble("BUSY").message); } setBusy(false); };
  const go = () => { router.push(from ?? "/account"); return true; };

  const submit = (e: FormEvent) => {
    e.preventDefault(); if (busy) return;
    const errors = Object.fromEntries(need.map((n) => [n, check(n)])), first = need.find((n) => errors[n]); setBad(errors);
    if (first) { form.current?.querySelector<HTMLInputElement>(`[name="${first}"]`)?.focus(); return; }
    const email = v.email.trim().toLowerCase(), code = v.code.replace(/\D/g, "");
    void run(async () => {
      if (step === "forgot") { await sendCode(email, true); turn("reset"); setRest(30); return; }
      if (step === "reset") { await newPassword(email, code, v.password); return go(); }
      if (step === "code") { await confirm(email, code, v.password); return go(); }
      if (fresh ? await signUp(v.name.trim(), email, v.password) : await logIn(email, v.password)) return go();
      turn("code"); setRest(30);
    });
  };
  const again = () => run(async () => { await sendCode(v.email.trim().toLowerCase(), step === "reset"); setRest(30); setNote("A new code is on its way."); });

  const field = (n: Name, label: string, more: React.InputHTMLAttributes<HTMLInputElement>, hint = "") => {
    const error = bad[n], secret = n === "password";
    return (
      <div className="entry-field">
        <label htmlFor={`entry-${n}`}>{label}</label>
        <div className={`entry-box${error ? " bad" : ""}`}>
          <input id={`entry-${n}`} name={n} value={v[n]} onChange={(e) => put(n, e.target.value)} onBlur={() => { if (v[n]) setBad((b) => ({ ...b, [n]: check(n) })); }} aria-invalid={!!error} aria-describedby={`entry-${n}-help`} {...more} />
          {secret && <button type="button" className="entry-show" aria-pressed={show} aria-label="Show the password" onClick={() => setShow(!show)}>{show ? "Hide" : "Show"}</button>}
        </div>
        <p id={`entry-${n}-help`} className={error ? "bad" : secret && strict && v.password.length >= LEAST ? "good" : undefined}>{error || hint}</p>
      </div>
    );
  };
  const password = () => field("password", step === "reset" ? "New password" : "Password", { type: show ? "text" : "password", autoComplete: strict ? "new-password" : "current-password", maxLength: 128, spellCheck: false, autoCapitalize: "none" }, strict ? (v.password.length >= LEAST ? "Long enough." : `At least ${LEAST} characters.`) : "");
  const code = () => field("code", "Code", { inputMode: "numeric", autoComplete: "one-time-code", maxLength: 12, className: "entry-code" });
  const email = () => field("email", "Email", { type: "email", autoComplete: "email", inputMode: "email", spellCheck: false, autoCapitalize: "none" });

  const [head, text, act, doing] = step === "code" ? ["Look at your email", <>We sent a code to <b>{v.email.trim()}</b>. It can take a minute, so look in the spam folder, too.</>, "Confirm the email", "Checking the code"]
    : step === "forgot" ? ["Choose a new password", "We send a code to your email. With it, you can set a new password.", "Send the code", "Sending"]
    : step === "reset" ? ["Choose a new password", <>If <b>{v.email.trim()}</b> has an account, a code is on its way there.</>, "Save the password", "Saving"]
    : fresh ? ["Keep what you learn", "With an account, your finished topics and your code are there on every device.", "Create the account", "Creating the account"]
    : ["Go on where you stopped", "Log in, and your topics and your code come with you.", "Log in", "Logging in"];
  const other = `${fresh ? "/login" : "/signup"}${from ? `?from=${encodeURIComponent(from)}` : ""}`;
  const right = need.filter((n) => v[n] && !check(n)).length / need.length;

  return (
    <div className="entry-in">
      <div className="entry-side"><Fit at={busy ? 1 : 0.06 + right * 0.8} /></div>
      <form ref={form} className="entry-form" onSubmit={submit} noValidate aria-busy={busy}>
        <div key={step} className="entry-step">
          <h1>{head}</h1>
          <p className="entry-lead">{text}</p>
          {step === "form" && google && <><button type="button" className="btn quiet entry-google" disabled={busy} onClick={() => run(async () => { await withGoogle(); return true; })}>Go on with Google</button><p className="entry-or">or with your email</p></>}
          {step === "form" && fresh && field("name", "Name", { autoComplete: "name", maxLength: 80 })}
          {(step === "form" || step === "forgot") && email()}
          {(step === "code" || step === "reset") && code()}
          {(step === "form" || step === "reset") && password()}
        </div>
        <p className="entry-trouble" role="alert">{trouble}</p>
        <button className="btn big" disabled={busy}>{busy ? `${doing}…` : act}{!busy && <Arrow />}</button>
        <p className="entry-note" role="status">{note}</p>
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
