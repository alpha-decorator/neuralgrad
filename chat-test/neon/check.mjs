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
r = await go("auth/sign-out", {}, "POST", "https://evil.example"); ok("other site", r.s === 403, r);
r = await go("auth/admin/list-users"); ok("admin", r.s === 404, r); r = await go("auth/../../x"); ok("dots", r.s === 404, r); r = await go("auth/%2e%2e/token"); ok("dots 2", r.s === 404, r);
r = await go("auth/update-user", { name: " New name ", email: "x@example.com" }); ok("rename", r.s === 200, r); r = await go("auth/get-session"); ok("new name", r.d.user.name === "New name" && r.d.user.email === mail, r); r = await go("auth/update-user", { name: " " }); ok("no name", r.s === 400, r);
r = await go("auth/sign-out", {}); ok("out", r.s === 200, r); ok("pass gone", !/learner-pass/.test(jar), jar); r = await go("progress"); ok("after", r.s === 401, r);
for (const p of ["google", "github"]) {
  r = await go("auth/sign-in/social", { provider: p, callbackURL: "https://evil.example" }); ok(`${p} address`, r.s === 200 && r.d.url.includes(`provider=${p}`) && r.d.url.includes(encodeURIComponent(`${at}/account`)) && !r.d.url.includes("evil"), r);
  jar = ""; r = await go(`auth/get-session?neon_auth_session_verifier=${p}`); ok(`${p} back`, r.d.signed && r.d.user.email === `${p}@example.com` && r.c.length === 2, r); r = await go("progress"); ok(`${p} progress`, r.s === 200, r);
}
r = await go("auth/sign-in/social", { provider: "other" }); ok("other provider", r.s === 400, r); r = await go("auth/sign-in/social", {}); ok("no provider", r.s === 400, r);
const page = await fetch(`${at}/login`); ok("page", page.status === 200 && (await page.text()).includes("Go on where you stopped"), page.status);
console.log(at, bad ? `${bad} failed` : "all passed");
