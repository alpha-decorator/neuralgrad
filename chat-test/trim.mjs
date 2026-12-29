// Cuts the vocabulary of an MLC model: node chat-test/trim.mjs <from> <to> 98304 .
// <from> holds the files of mlc-ai/Qwen3.5-…-q4f16_1-MLC (Hugging Face) and its program as lib.wasm (mlc-ai/binary-mlc-llm-libs).
// It needs one package that the site doesn’t: npm i --no-save @huggingface/tokenizers
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, statSync } from "node:fs";
import { createHash } from "node:crypto";
import { join } from "node:path";
import { memory } from "./mem.mjs";
import { Tokenizer } from "@huggingface/tokenizers";
const [from, to, size, site] = process.argv.slice(2), W = Number(size), read = (f) => JSON.parse(readFileSync(join(from, f), "utf8"));
mkdirSync(to, { recursive: true });
const tk = read("tokenizer.json"), tc = read("tokenizer_config.json"), cfg = read("mlc-chat-config.json"), list = read("tensor-cache.json"), V = cfg.vocab_size;
const vocab = tk.model.vocab, special = tk.added_tokens, room = W - special.length;

// 1. Which pieces stay.
const files = (d) => readdirSync(d).flatMap((f) => { const p = join(d, f); return statSync(p).isDirectory() ? files(p) : /\.(tsx?|py|md|js)$/.test(f) ? [p] : []; });
const texts = ["lib", "app", "components", "chat-test", "public/py"].flatMap((d) => files(join(site, d))).concat(["README.md", "WRITING-BRIEF.md", "LESSON-GUIDE.md"].map((f) => join(site, f))).map((f) => readFileSync(f, "utf8"));
const old = new Tokenizer(tk, tc), used = new Set(texts.flatMap((t) => old.encode(t).ids));
const byId = Object.entries(vocab).sort((a, b) => a[1] - b[1]);
const bytes = []; for (let i = 33; i < 256; i++) if (i < 127 || (i > 160 && i !== 173)) bytes.push(i);
const map = new Map(bytes.map((b) => [String.fromCharCode(b), b])); for (let i = 0, n = 0; i < 256; i++) if (!bytes.includes(i)) map.set(String.fromCharCode(256 + n++), i);
const say = (s) => Buffer.from([...s].map((c) => map.get(c))).toString("utf8");
/** Some files write a pair as "a b", others as ["a", "b"]. */
const pair = (m) => (Array.isArray(m) ? m : m.split(" "));
const parts = new Map(); for (const m of tk.model.merges) { const [a, b] = pair(m); if (!parts.has(a + b)) parts.set(a + b, [a, b]); }
const keep = new Set(), add = (s) => { if (keep.has(s)) return; keep.add(s); parts.get(s)?.forEach(add); };
for (const [s, id] of byId) if ([...s].length === 1 && map.has(s) || used.has(id)) add(s);
const must = keep.size;
for (const [s] of byId) { const x = say(s); if (/[^\x00-\x7f]/.test(x) && /^[\x00-\x7f\u00a0-\u00ff\u0370-\u03ff\u2000-\u2bff\u{1d400}-\u{1d7ff}]*$/u.test(x) && !/[\u00c0-\u00d6\u00d8-\u00f6\u00f8-\u00ff]/.test(x)) add(s); }
const signs = keep.size;
// Pieces without letters, such as `):**`, shape code and Markdown, so all of them stay.
for (const [s] of byId) if (/^[\x00-\x40\x5b-\x60\x7b-\x7f]*$/.test(say(s))) add(s);
let last = 0; for (const [s, id] of byId) { if (keep.size >= room - 8) break; if (/^[\x00-\x7f]*$/.test(say(s))) { add(s); last = id; } }
for (const [s, id] of byId) { if (keep.size >= room) break; if (/^[\x00-\x7f]*$/.test(say(s)) && !keep.has(s) && parts.get(s)?.every((p) => keep.has(p))) { keep.add(s); last = id; } }
// Qwen3 has room left after all of these, so its most common other pieces stay as well.
for (const [s] of byId) { if (keep.size >= room) break; if (!keep.has(s) && (parts.get(s)?.every((p) => keep.has(p)) ?? true)) keep.add(s); }
if (keep.size !== room) throw new Error(`kept ${keep.size}, wanted ${room}`);

// 2. New numbers, in the old order.
const now = new Map(); byId.filter(([s]) => keep.has(s)).forEach(([, id]) => now.set(id, now.size)); special.forEach((a) => now.set(a.id, now.size));
const rows = [...now.keys()];
tk.model.vocab = Object.fromEntries(byId.filter(([s]) => keep.has(s)).map(([s, id]) => [s, now.get(id)]));
tk.model.merges = tk.model.merges.filter((m) => { const [a, b] = pair(m); return keep.has(a) && keep.has(b) && keep.has(a + b); });
tk.added_tokens = special.map((a) => ({ ...a, id: now.get(a.id) }));
if (tc.added_tokens_decoder) tc.added_tokens_decoder = Object.fromEntries(Object.entries(tc.added_tokens_decoder).map(([id, a]) => [now.get(Number(id)), a]));
const ids = (o) => { for (const k of Object.keys(o ?? {})) { if (/token_ids?$/.test(k)) o[k] = Array.isArray(o[k]) ? o[k].map((i) => now.get(i)) : now.get(o[k]) ?? o[k]; else if (k === "vocab_size") o[k] = W; else if (o[k] && typeof o[k] === "object") ids(o[k]); } };
ids(cfg);
cfg.conv_template.stop_token_ids = ["<|im_end|>", "<|endoftext|>"].map((x) => now.get(special.find((a) => a.content === x).id));
const put = (f, o) => writeFileSync(join(to, f), JSON.stringify(o)); put("tokenizer.json", tk); put("tokenizer_config.json", tc); put("mlc-chat-config.json", cfg);

// 3. The rows of the weights.
for (const r of list.records) {
  if (!r.records.some((x) => x.shape[0] === V)) { copyFileSync(join(from, r.dataPath), join(to, r.dataPath)); continue; }
  const b = readFileSync(join(from, r.dataPath)), out = []; let at = 0;
  for (const x of r.records) {
    let d = b.subarray(x.byteOffset, x.byteOffset + x.nbytes);
    if (x.shape[0] === V) { const n = x.nbytes / V; if (!Number.isInteger(n)) throw new Error(x.name); d = Buffer.concat(rows.map((i) => d.subarray(i * n, (i + 1) * n))); x.shape[0] = W; }
    x.byteOffset = at; x.nbytes = d.length; at += d.length; out.push(d);
  }
  const all = Buffer.concat(out); writeFileSync(join(to, r.dataPath), all); r.nbytes = all.length; r.md5sum = createHash("md5").update(all).digest("hex");
}
const total = list.records.reduce((s, r) => s + r.nbytes, 0); if (list.metadata.ParamBytes) list.metadata.ParamBytes = total; put("tensor-cache.json", list);

// 4. The program: numbers in texts keep their length with spaces in front, and the size checks keep theirs.
let w = readFileSync(join(from, "lib.wasm")); const t = w.toString("latin1"), found = {};
for (const m of t.matchAll(/(?<![\w.])(\d{6,9})(?=i\b|\b)/g)) { const n = Number(m[1]); if (n % V || n / V > 4096 || !Number.isInteger(Math.log2(n / V))) continue; found[n / V] = (found[n / V] ?? 0) + 1; w.write(String(n / V * W).padStart(m[1].length), m.index, "latin1"); }
const leb = (n) => Buffer.from([0x42, (n & 127) | 128, ((n >> 7) & 127) | 128, n >> 14]); let checks = 0;
for (let i = w.indexOf(leb(V)); i >= 0; i = w.indexOf(leb(V), i + 1)) { leb(W).copy(w, i); checks++; }
// Counted by hand: Qwen3 has 14 size checks and one shape in 64 bits, and Qwen3.5 has 10 and none. Look again before you add another model.
const old3 = cfg.model_type === "qwen3";
if (checks !== (old3 ? 14 : 10)) throw new Error(`${checks} size checks`);
// The shape of the output (1, 1, vocabulary) stands in the data as 32-bit numbers. Of the 64-bit ones, only 3, 1, 1, vocabulary (its size, then the shape) is real. The others are labels of slots.
const { m, where } = memory(w), four = (n) => { const b = Buffer.alloc(4); b.writeInt32LE(n); return b; }; let shapes = 0;
for (let i = m.indexOf(four(V)); i >= 0; i = m.indexOf(four(V), i + 1)) if (m.readInt32LE(i + 4) !== 0 && m[i - 1] === 1) { four(W).forEach((x, k) => { if (where[i + k] < 0) { if (x) throw new Error("a byte isn’t in the file"); } else w[where[i + k]] = x; }); shapes++; }
if (shapes !== 6) throw new Error(`${shapes} shapes`);
const wide = Buffer.alloc(32); [3, 1, 1, V].forEach((n, i) => wide.writeBigInt64LE(BigInt(n), i * 8)); let sizes = 0;
for (let i = m.indexOf(wide); i >= 0; i = m.indexOf(wide, i + 1)) { four(W).forEach((x, k) => { if (where[i + 24 + k] < 0) { if (x) throw new Error("a byte isn’t in the file"); } else w[where[i + 24 + k]] = x; }); sizes++; }
if (sizes !== (old3 ? 1 : 0)) throw new Error(`${sizes} shapes in 64 bits`);
if (!WebAssembly.validate(w)) throw new Error("the program is broken"); writeFileSync(join(to, "lib.wasm"), w);

// 5. The same text must come back, and the lessons must read exactly as before.
const neu = new Tokenizer(tk, tc); let same = 0; for (const x of texts) { const a = old.encode(x).ids.map((i) => now.get(i)), b = neu.encode(x).ids; if (a.length === b.length && a.every((n, i) => n === b[i])) same++; }
const hard = "Überfitting नमस्ते 你好 🙂 ∇L(θ) ≤ ε, heteroscedasticity"; console.log(JSON.stringify({ must, signs, last, found, checks, MB: Math.round(total / 1e6), lessonsSame: `${same}/${texts.length}`, back: neu.decode(neu.encode(hard).ids) === hard, stop: cfg.conv_template?.stop_token_ids }));
