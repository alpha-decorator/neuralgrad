// Imitates Neon Auth and the Data API as documented, on port 4500, for tests without the real Neon. CLAUDE.md, “Accounts”, says how to use it. Codes are always 123456. /_set?down=1|expire=1 changes its state.
import { createServer } from "node:http"; import { randomUUID as id } from "node:crypto";
const users = new Map(), sess = new Map(), rows = new Map(), boxes = new Map(), gifts = new Map() /* GIFT */; let down = false, slow = 0, auths = 0, sent = 0; const jwt = (id) => `x.${Buffer.from(JSON.stringify({ sub: id, exp: Math.floor(Date.now() / 1000) + 900 })).toString("base64url")}.x`, sub = (t) => { try { return JSON.parse(Buffer.from(t.split(".")[1], "base64url")).sub; } catch { return null; } };
createServer(async (q, r) => {
  let b = ""; for await (const c of q) b += c; b = b ? JSON.parse(b) : {}; const u = new URL(q.url, "http://x"), p = u.pathname;
  const out = (s, d, h = {}) => r.writeHead(s, { "Content-Type": "application/json", ...h }).end(d === undefined ? "" : JSON.stringify(d));
  if (p === "/_set") { if (u.searchParams.has("down")) down = u.searchParams.get("down") === "1"; if (u.searchParams.has("slow")) slow = +u.searchParams.get("slow"); if (u.searchParams.has("expire")) sess.clear(); const was = { rows: [...rows.values()], boxes: [...boxes], auths, sent }; auths = sent = 0; return out(200, was); }
  if (slow) await new Promise((k) => setTimeout(k, slow)); if (down) return out(500, {});
  // GIFT: the function in db/gift.sql, and Claude. A question with “broke” finds no credit.
  if (p === "/data/rpc/gift") { const me = sub(q.headers.authorization?.replace("Bearer ", "") ?? ""); if (!me) return out(401, {}); const n = gifts.get(me) ?? 0, ok = b.take && n < 10; if (ok) gifts.set(me, n + 1); return out(200, { ok: !!ok, left: 10 - n - (ok ? 1 : 0), of: 10 }); }
  if (p === "/claude/v1/messages") { const ask = b.messages.at(-1).content; if (ask.includes("broke")) return out(400, { type: "error", error: { type: "invalid_request_error", message: "Your credit balance is too low to access the Anthropic API." } }); r.writeHead(200, { "Content-Type": "text/event-stream" }); const ev = (d) => r.write(`event: ${d.type}\ndata: ${JSON.stringify(d)}\n\n`); ev({ type: "content_block_delta", index: 0, delta: { type: "thinking_delta", thinking: "Hm." } }); for (const w of ["You ", "asked: ", ask, ` [${b.model}, ${b.messages.length}, ${b.system.includes("tutor of NeuralGrad")}]`]) { await new Promise((k) => setTimeout(k, 60)); ev({ type: "content_block_delta", index: 1, delta: { type: "text_delta", text: w } }); } ev({ type: "message_delta", delta: { stop_reason: "end_turn" } }); return r.end(); }
  if (p.startsWith("/data/")) { const me = sub(q.headers.authorization?.replace("Bearer ", "") ?? ""); sent++; if (!me) return out(401, {}); const kept = p.endsWith("/tutor_keys") ? boxes : rows, row = kept.get(me);
    if (q.method === "GET") return out(200, row && u.searchParams.get("rev") !== `neq.${row.rev}` ? [row] : []); if (q.method === "POST") { if (row) return out(409, { code: "23505" }); kept.set(me, { data: b.data, rev: b.rev }); return out(201); }
    const rev = +u.searchParams.get("rev").slice(3); if (!row || row.rev !== rev) return out(200, []); kept.set(me, { data: b.data, rev: b.rev }); return out(200, [{ rev: b.rev }]); }
  auths++; const path = p.replace("/neondb/auth/", ""), tok = q.headers.cookie?.match(/session_token=([^;]+)/)?.[1], me = users.get(sess.get(tok));
  if (q.method === "POST" && !/^http:\/\/(\w+\.)?localhost/.test(q.headers.origin ?? "")) return out(403, { code: "INVALID_ORIGIN" });
  const enter = (x) => { const t = id(); sess.set(t, x.email); return { "Set-Cookie": [`__Secure-neon-auth.session_token=${t}; Max-Age=604800; Path=/; HttpOnly; Secure; SameSite=None; Partitioned`, "other=1; Path=/"] }; }, pub = (x) => ({ id: x.id, name: x.name, email: x.email, emailVerified: x.ok });
  const x = users.get(b.email);
  if (path === "sign-up/email") { if (x) return out(422, { code: "USER_ALREADY_EXISTS_USE_ANOTHER_EMAIL" }); const n = { id: id(), name: b.name, email: b.email, pw: b.password, ok: false }; users.set(b.email, n); return out(200, { token: null, user: pub(n) }); }
  if (path === "sign-in/email") { if (!x || x.pw !== b.password) return out(401, { code: "INVALID_EMAIL_OR_PASSWORD" }); if (!x.ok) return out(403, { code: "EMAIL_NOT_VERIFIED" }); return out(200, { token: "secret", user: pub(x) }, enter(x)); }
  if (path === "email-otp/send-verification-otp") return out(200, { success: true });
  if (path === "email-otp/verify-email") { if (b.otp !== "123456") return out(400, { code: "INVALID_OTP" }); x.ok = true; return out(200, { status: true, token: "secret", user: pub(x) }, enter(x)); }
  if (path === "email-otp/reset-password") { if (b.otp !== "123456") return out(400, { code: "INVALID_OTP" }); x.pw = b.password; return out(200, { success: true }); }
  const word = u.searchParams.get("neon_auth_session_verifier");
  if (path === "get-session" && word) { if (!/^(google|github)$/.test(word)) return out(200, null); const mail = `${word}@example.com`, y = users.get(mail) ?? { id: id(), name: `Learner of ${word}`, email: mail, ok: true }; users.set(mail, y); return out(200, { session: { token: "secret" }, user: pub(y) }, enter(y)); }
  if (path === "get-session") return me ? out(200, { session: { token: "secret" }, user: pub(me) }, { "set-auth-jwt": jwt(me.id) }) : out(200, null);
  // Google and GitHub: the address where the learner would go, and the word with which they come back.
  if (path === "sign-in/social") return out(200, { url: `https://example.com/?provider=${b.provider}&back=${encodeURIComponent(b.callbackURL)}`, redirect: false });
  if (path === "update-user") { if (!me) return out(401, { code: "UNAUTHORIZED" }); if (Object.keys(b).join() !== "name") return out(400, {}); me.name = b.name; return out(200, { status: true }); }
  if (path === "sign-out") { sess.delete(tok); return out(200, { success: true }, { "Set-Cookie": "__Secure-neon-auth.session_token=; Max-Age=0; Path=/; Secure" }); }
  out(404, {});
}).listen(4500, "127.0.0.1");
