// The language model of the tutor, away from the page, so that a lesson stays smooth while it answers. lib/tutor.ts talks to it.
// The model stays in the browser. Nothing that a learner writes leaves their computer.
import { download } from "./download.js";

// WebLLM (scripts/copy-python.mjs puts it there; a new version needs its name here) comes only when the model wakes up, so a download can also go on without it.
const library = () => import("./lib/web-llm-0.2.89.js");
let engine;
const place = (home, id) => new URL(`${home}${id}/resolve/main/`, location.origin).href;
const card = (home, id, room) => { const at = place(home, id); return { model: at, model_id: id, model_lib: `${at}lib.wasm`, required_features: ["shader-f16"], overrides: { context_window_size: room } }; };
const failed = (e) => postMessage({ type: "failed", full: e?.name === "QuotaExceededError", text: String(e?.message ?? e) });

/** One tab downloads, and the others watch it. If that tab is closed, the next one goes on. The lock also keeps the browser from freezing a hidden tab. */
async function fetchAll({ id, home }) {
  const air = new BroadcastChannel("tutor"), hear = ({ data }) => postMessage(data), say = (m) => { const x = { type: "progress", ...m }; postMessage(x); air.postMessage(x); };
  air.onmessage = hear;
  try {
    await navigator.locks.request("tutor-download", async () => {
      air.onmessage = ({ data }) => { if (data.type === "now") now(); };
      await download(place(home, id), say);
    });
    postMessage({ type: "here" });
  } catch (e) { failed(e); }
  air.close();
}
/** Ends the pause before the next try, also in the tab that downloads. The downloader listens for the internet coming back. */
const now = () => dispatchEvent(new Event("online"));
async function wake({ id, home, room }) {
  try {
    const { MLCEngine, hasModelInCache } = await library(), appConfig = { model_list: [card(home, id, room)] };
    // The page thinks that the model is here, but the browser may have deleted it. Don't download again without being asked.
    if (!(await hasModelInCache(id, appConfig))) return postMessage({ type: "missing" });
    engine = new MLCEngine({ appConfig });
    await engine.reload(id);
    postMessage({ type: "ready" });
  } catch (e) { failed(e); }
}
async function ask({ id, messages, tokens, think }) {
  const began = performance.now(); let first = 0, count = 0;
  try {
    const chunks = await engine.chat.completions.create({ messages, stream: true, ...(think ? { temperature: 0.6, top_p: 0.95 } : { temperature: 0.3, top_p: 0.9 }), max_tokens: tokens, extra_body: { enable_thinking: think } });
    let end = "stop";
    for await (const c of chunks) {
      const choice = c.choices[0], text = choice?.delta?.content;
      if (text) { first ||= performance.now() - began; count++; } if (text) postMessage({ type: "text", id, text });
      end = choice?.finish_reason ?? end;
    }
    // How fast it really was, if the answer was long enough to tell.
    postMessage({ type: "end", id, end, first, rate: count > 20 ? (count - 1) / ((performance.now() - began - first) / 1000) : 0 });
  } catch (e) { postMessage({ type: "error", id, long: /context.?window|exceed/i.test(`${e?.name} ${e?.message}`), text: String(e?.message ?? e) }); }
}
onmessage = ({ data }) => { if (data.type === "now") { now(); const air = new BroadcastChannel("tutor"); air.postMessage(data); air.close(); } else if (data.type === "download") fetchAll(data); else if (data.type === "wake") wake(data); else if (data.type === "ask") ask(data); else if (data.type === "stop") engine?.interruptGenerate(); };
