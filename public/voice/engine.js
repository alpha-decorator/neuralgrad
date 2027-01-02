// Speech to text with TinyASR (github.com/dkaraush/tinyasr, Apache 2.0, see LICENSE.txt): its WebAssembly, unchanged, and this thin layer around it.
// It is a file of its own, so that Node can test it, too (chat-test/voice.mjs).

/** `wasm`, `model` (.tzf) and `vad` (the detector of speech) are bytes, unpacked. */
export async function engine(wasm, model, vad) {
  const { instance: { exports: x } } = await WebAssembly.instantiate(wasm, { env: { now: () => performance.now() / 1000 } });
  const bytes = () => new Uint8Array(x.memory.buffer);
  const put = (b) => { const p = x.tinyasr_alloc(b.length); bytes().set(b, p); return [p, b.length]; }, free = ([p, n]) => x.tinyasr_dealloc(p, n);
  const text = (s) => put(new TextEncoder().encode(`${s}\0`));
  const read = (p) => { if (!p) return ""; const b = bytes(); return new TextDecoder().decode(b.slice(p, b.indexOf(0, p))); };
  /** Calls `make` with room for the reason of a failure. */
  const need = (make) => { const err = put(new Uint8Array(512)), p = make(err[0], 512), why = read(err[0]); free(err); if (!p) throw new Error(why || "TinyASR failed"); return p; };
  const a = put(model), v = put(vad), loaded = need((e, n) => x.tinyasr_load(...a, ...v, e, n)); free(a); free(v);

  /** One recording. `about` are words that may come up, such as the terms of the topic: without them, NumPy becomes “number pie”.
   *  This is the mode for recordings. The live mode of TinyASR shows words while somebody speaks, but it needs five times the work (1.4 to 2 times real time on a fast laptop, against 10) and made more mistakes. So worker.js looks ahead with this mode, too. `beam`: 4 is the most accurate, 1 the fastest. */
  return function listen(about = "", beam = 4) {
    const en = text("en"), s = need((e, n) => x.tinyasr_file_new(loaded, en[0], beam, e, n)), words = []; free(en);
    if (about) { const t = text(about); x.tinyasr_file_set_context(s, t[0], 0, 0, 2.5); free(t); } // 2.5 is how much the words count. With the 1.5 of TinyASR, NumPy was still missed.
    const drain = () => { for (let p; (p = x.tinyasr_file_next(s));) words.push(...JSON.parse(read(p))); };
    return {
      /** Hears mono samples, 16,000 a second. */
      push(pcm) { const p = put(new Uint8Array(pcm.buffer, pcm.byteOffset, pcm.byteLength)); x.tinyasr_file_push(s, p[0], pcm.length); free(p); drain(); },
      /** The words with their times in seconds. The recording is over then. */
      words() { x.tinyasr_file_finish(s); drain(); x.tinyasr_file_free(s); return words; },
      /** The text. The recording is over then. */
      end() { return join(this.words()); },
    };
  };
}
export const join = (words) => words.reduce((all, w) => all + (all && !w.join ? " " : "") + w.text, "").trim();
