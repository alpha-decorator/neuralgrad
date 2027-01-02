// Checks worker/index.mjs from sign-up to logout: node chat-test/neon/check.mjs http://localhost:4418 (with fake.mjs behind it)
const at = process.argv[2]; let jar = "", bad = 0; const cookies = new Map(), fake = process.argv[3]; const mail = `t${Date.now()}@example.com`, pw = Math.random().toString(36).slice(2) + "Aa1";
const go = async (p, b, m = b ? "POST" : "GET", o = at) => { const r = await fetch(`${at}/api/${p}`, { method: m, headers: { ...(b ? { "Content-Type": "application/json" } : {}), ...(o ? { Origin: o } : {}), Cookie: jar }, body: b && JSON.stringify(b) }); const c = r.headers.getSetCookie(); if (!jar) cookies.clear(); for (const x of c) { const [k, v] = x.split(";")[0].split(/=(.*)/); if (/Max-Age=0/.test(x)) cookies.delete(k); else cookies.set(k, v); } if (c.length) jar = [...cookies].map(([k, v]) => `${k}=${v}`).join("; ") || "none=1"; return { s: r.status, c, d: await r.json().catch(() => null) }; };
const ok = (n, t, x) => { if (!t) { bad++; console.log("FAILED", n, JSON.stringify(x)); } };
let r = await go("auth/sign-up/email", { name: "T", email: mail, password: pw, role: "admin" }); ok("sign up", r.s === 200 && !r.d.signed, r);
r = await go("auth/sign-in/email", { email: mail, password: pw }); ok("unverified", r.d.code === "EMAIL_NOT_VERIFIED", r);
r = await go("auth/email-otp/verify-email", { email: mail, otp: "1" }); ok("wrong code", r.d.code === "INVALID_OTP", r);
r = await go("progress"); ok("no cookie", r.s === 401, r);
r = await go("auth/email-otp/verify-email", { email: mail, otp: "123456" }); ok("cookie", r.c.length === 2 && /learner-pass=; Max-Age=0/.test(r.c[1]) && /Path=\/; HttpOnly; Secure; SameSite=Lax$/.test(r.c[0]) && !/None|Partitioned/.test(r.c[0]) && !JSON.stringify(r.d).includes("secret"), r);
r = await go("auth/get-session"); ok("session", r.d.signed && r.d.user.email === mail, r);
r = await go("progress"); ok("empty", r.d.rev === 0, r);
r = await go("progress", { data: { a: 1 }, rev: 0 }, "PUT"); ok("first", r.d.rev === 1, r);
r = await go("progress", { data: { a: 2 }, rev: 0 }, "PUT"); ok("race", r.s === 409, r);
r = await go("progress", { data: { a: 2 }, rev: 1 }, "PUT"); ok("second", r.d.rev === 2, r);
r = await go("progress?known=2"); ok("nothing new", r.d.same && r.d.rev === 2 && !("data" in r.d), r); r = await go("progress?known=1"); ok("something new", r.d.rev === 2 && r.d.data.a === 2, r); ok("pass kept", /learner-pass=x\./.test(jar), jar);
if (fake) { await fetch(`${fake}/_set`); for (let i = 0; i < 5; i++) await go("progress?known=2"); const n = await (await fetch(`${fake}/_set`)).json(); ok("five reads ask Neon five times, not ten", n.auths === 0 && n.sent === 5, n); }
{ const good = jar; jar = good.replace(/(learner-pass=)[^;]+/, "$1x.broken.x"); cookies.set("__Host-learner-pass", "x.broken.x"); r = await go("progress"); ok("a broken pass is replaced", r.s === 200 && r.d.rev === 2 && r.c.some((c) => c.includes("learner-pass=x.")), r); }
r = await go("progress", { data: { a: 3 }, rev: 1 }, "PUT"); ok("old", r.s === 409, r);
r = await go("progress", { data: [], rev: 1 }, "PUT"); ok("array", r.s === 400, r);
r = await go("progress", { data: { a: "x".repeat(800000) }, rev: 2 }, "PUT"); ok("large", r.s === 413, r);
{ // The learner’s own API keys: encrypted in the database, and only for their owner.
  const add = (who, key, x = {}) => go("keys", { do: "add", who, model: "m", key, ...x });
  r = await go("keys?have="); ok("no keys", r.s === 200 && !r.d.only && !r.d.keys.length, r);
  r = await add("claude", "sk-ant-PLAINone"); const one = r.d.id; ok("key added", r.s === 200 && one, r); r = await add("claude", "sk-ant-PLAINone"); ok("same key once", r.d.id === one, r); r = await add("claude", "sk-ant-PLAINtwo"); ok("second key", r.s === 200 && r.d.id !== one, r);
  await add("openrouter", "sk-or-PLAINa"); await add("openrouter", "sk-or-PLAINb"); r = await go("keys?have=" + one); ok("list", r.d.keys.length === 3 && !r.d.keys.find((k) => k.id === one).key && r.d.keys.some((k) => k.key === "sk-ant-PLAINtwo") && r.d.keys.filter((k) => k.who === "openrouter").map((k) => k.key).join() === "sk-or-PLAINb", r);
  for (const [n, b] of [["OpenAI", { do: "add", who: "openai", model: "m", key: "sk-proj-PLAIN" }], ["Mistral", { do: "add", who: "mistral", model: "m", key: "PLAINPLAINPLAIN" }], ["prototype", { do: "add", who: "constructor", model: "m", key: "PLAINPLAIN" }], ["line break", { do: "add", who: "claude", model: "m", key: "sk-ant-PLAIN\nx" }], ["nothing", {}]]) { r = await go("keys", b); ok("refused: " + n, r.s === 400, r); }
  r = await go("keys", { do: "drop", id: one }, "POST", "https://evil.example"); ok("keys from another site", r.s === 403, r);
  if (fake) { const b = (await (await fetch(`${fake}/_set`)).json()).boxes, t = JSON.stringify(b); ok("only encrypted in the database", b.some(([, x]) => x.data.keys.length === 3) && !t.includes("PLAIN"), t); }
  const both = await Promise.all([add("huggingface", "hf_PLAIN1"), add("together", "tgp_v1_PLAIN2")]); ok("two at once", both.every((x) => x.s === 200) && (await go("keys")).d.keys.length === 5, both);
  await go("keys", { do: "drop", id: one }); r = await go("keys"); ok("key dropped", r.d.keys.length === 4 && !r.d.keys.some((k) => k.id === one), r);
  r = await go("keys", { do: "only", is: true }); r = await go("keys"); ok("only here empties the account", r.d.only && !r.d.keys.length, r); r = await add("claude", "sk-ant-PLAINone"); ok("then nothing is added", r.s === 409, r); await go("keys", { do: "only", is: false }); r = await go("keys"); ok("on again", !r.d.only, r);
}
{ // GIFT: free answers. The server needs GIFT_KEY and GIFT_URL for this.
  const ask = async (q, x = {}) => { const r = await fetch(`${at}/api/gift`, { method: "POST", headers: { "Content-Type": "application/json", Origin: at, Cookie: jar }, body: JSON.stringify({ lesson: "L", topic: "T", text: "x", lines: [{ role: "system", content: q }], ...x }) }); return { s: r.status, left: r.headers.get("x-gift-left"), t: await r.text() }; };
  r = await go("gift"); if (r.s === 503) console.log("no GIFT_KEY: the free answers were not checked"); else {
    ok("gift at first", r.d.left === 10, r); r = await ask("", { lines: [] }); ok("no question", r.s === 400, r); r = await go("gift"); ok("a bad question costs nothing", r.d.left === 10, r);
    r = await ask("hello"); const first = JSON.stringify(r); ok("gift answers", r.s === 200 && r.left === "9" && r.t.includes("hello") && r.t.includes("claude-haiku-5-5, 1, true"), r);
    const many = await Promise.all(Array.from({ length: 14 }, () => ask("more"))); ok("ten, also all at once", many.filter((x) => x.s === 200).length === 9 && many.filter((x) => x.s === 429 && x.t.includes("GIFT_USED")).length === 5, many.map((x) => x.s));
    r = await go("gift"); ok("nothing left", r.d.left === 0, r); r = await go("gift", { lines: [{ content: "x" }] }, "POST", "https://evil.example"); ok("gift from another site", r.s === 403, r);
    { const all = []; for (const [m, b] of [["GET"], ["POST", "{}"], ["PUT", "{}"], ["POST", "x"]]) { const x = await fetch(`${at}/api/gift`, { method: m, body: b, headers: { Origin: at, Cookie: jar } }); all.push(JSON.stringify([...x.headers]) + await x.text()); } ok("the key never comes out", !/SECRET-KEY|api.?key/i.test(all.join() + first), all); }
    const good = jar; jar = "none=1"; r = await ask("hello"); ok("gift without login", r.s === 401, r); jar = good;
  }
}
r = await go("auth/sign-out", {}, "POST", "https://evil.example"); ok("other site", r.s === 403, r);
r = await go("auth/admin/list-users"); ok("admin", r.s === 404, r); r = await go("auth/../../x"); ok("dots", r.s === 404, r); r = await go("auth/%2e%2e/token"); ok("dots 2", r.s === 404, r);
r = await go("auth/update-user", { name: " New name ", email: "x@example.com" }); ok("rename", r.s === 200, r); r = await go("auth/get-session"); ok("new name", r.d.user.name === "New name" && r.d.user.email === mail, r); r = await go("auth/update-user", { name: " " }); ok("no name", r.s === 400, r);
r = await go("auth/sign-out", {}); ok("out", r.s === 200, r); ok("pass gone", !/learner-pass/.test(jar), jar); r = await go("progress"); ok("after", r.s === 401, r); r = await go("keys"); ok("keys after", r.s === 401, r);
for (const p of ["google", "github"]) {
  r = await go("auth/sign-in/social", { provider: p, callbackURL: "https://evil.example" }); ok(`${p} address`, r.s === 200 && r.d.url.includes(`provider=${p}`) && r.d.url.includes(encodeURIComponent(`${at}/account`)) && !r.d.url.includes("evil"), r);
  jar = ""; r = await go(`auth/get-session?neon_auth_session_verifier=${p}`); ok(`${p} back`, r.d.signed && r.d.user.email === `${p}@example.com` && r.c.length === 2, r); r = await go("progress"); ok(`${p} progress`, r.s === 200, r);
}
r = await go("auth/sign-in/social", { provider: "other" }); ok("other provider", r.s === 400, r); r = await go("auth/sign-in/social", {}); ok("no provider", r.s === 400, r);
const page = await fetch(`${at}/login`); ok("page", page.status === 200 && (await page.text()).includes("Go on where you stopped"), page.status);
console.log(at, bad ? `${bad} failed` : "all passed");
process.exitCode = bad ? 1 : 0;
