// TEMPORARY: some free answers of Claude a day for each learner with an account, paid from our own credit. lib/gift.ts says how to remove it.
// The key is GIFT_KEY, a secret of the Worker. Without it, nothing of this exists. The database counts (db/gift.sql), because a browser could cheat.
// Never log a question, an answer or the key.

import Anthropic from "@anthropic-ai/sdk";
import { rules } from "../lib/keys.ts";

/** Less than a fifth of a cent for most answers. Opus would cost about 40 times as much. */
const MODEL = "claude-haiku-5-5";
/** Enough for the thoughts and a short answer. It also limits what one question can cost. */
const LONG = 4000;
/** After the credit has run out, this is the time until we try again. */
let over = 0;
const text = (v, most) => (typeof v === "string" ? v.slice(0, most) : "");

/** GET: what is left today. POST: one answer, as the stream that Claude sends. Null if the database no longer takes the token. */
export async function gift(request, env, token, cookies, { say, wrong, reach }) {
  if (!env.GIFT_KEY) return wrong(503, "NOT_READY", cookies);
  if (Date.now() < over) return wrong(503, "GIFT_OVER", cookies);
  const count = (take) => reach(!take, () => fetch(`${env.NEON_DATA_URL}/rpc/gift`, { method: "POST", signal: AbortSignal.timeout(15_000), headers: { Authorization: `Bearer ${token}`, Accept: "application/json", "Content-Type": "application/json" }, body: JSON.stringify({ take }) }));

  if (request.method === "GET") {
    const r = await count(false); if (r.status === 401) return null; if (!r.ok) return wrong(503, "BUSY", cookies);
    const { left, of } = await r.json(); return say(200, { left, of }, cookies);
  }
  if (request.method !== "POST") return wrong(405, "NOT_FOUND");
  const raw = await request.text(); if (raw.length > 80_000) return wrong(413, "TOO_LARGE");
  let b; try { b = JSON.parse(raw); } catch { return wrong(400, "BAD_REQUEST"); }
  const lines = (Array.isArray(b?.lines) ? b.lines : []).slice(-7).map((l, i, all) => ({ role: (all.length - i) % 2 ? "user" : "assistant", content: text(l?.content, 2000) }));
  if (!lines.length || lines[0].role !== "user" || lines.some((l) => !l.content.trim())) return wrong(400, "BAD_REQUEST");
  // The rules are ours and not the browser's, so this stays a tutor.
  const system = rules(b.lesson ? { lesson: text(b.lesson, 200), topic: text(b.topic, 200) } : null, text(b.text, 40_000), text(b.marked, 600));

  const r = await count(true); if (r.status === 401) return null; if (!r.ok) return wrong(503, "BUSY", cookies);
  const { ok, left } = await r.json(); if (!ok) return wrong(429, "GIFT_USED", cookies);
  try {
    const claude = new Anthropic({ apiKey: env.GIFT_KEY, baseURL: env.GIFT_URL || undefined, maxRetries: 1 });
    // Passed on unread, because the free plan of Cloudflare allows only a few milliseconds of work for each request.
    const answer = await claude.messages.create({ model: MODEL, max_tokens: LONG, system, messages: lines, stream: true, thinking: { type: "adaptive", display: "summarized" }, output_config: { effort: "low" } }, { signal: request.signal }).asResponse();
    const h = new Headers({ "Content-Type": "text/event-stream", "Cache-Control": "no-store", "X-Content-Type-Options": "nosniff", "X-Gift-Left": String(left) });
    cookies.forEach((c) => h.append("Set-Cookie", c));
    return new Response(answer.body, { headers: h });
  } catch (e) {
    const status = e instanceof Anthropic.APIError ? e.status : undefined;
    console.error("Gift:", status, e?.name);
    // No credit, or a key that no longer works.
    if (status === 401 || status === 402 || status === 403 || (status === 400 && /credit.?balance|usage limits/i.test(e.message))) { over = Date.now() + 600_000; return wrong(503, "GIFT_OVER", cookies); }
    return wrong(503, "GIFT_BUSY", cookies);
  }
}
