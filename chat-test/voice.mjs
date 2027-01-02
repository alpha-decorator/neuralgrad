// Tests the speech to text of the tutor (public/voice/engine.js) without a browser, with the files in models/TinyASR.
// node --no-warnings chat-test/voice.mjs <folder with recordings: WAV, one channel, 16 bits, 16,000 samples a second> ["words that may come up"]
import { readFileSync, readdirSync } from "node:fs"; import { join, resolve } from "node:path"; import { gunzipSync } from "node:zlib";
import { engine } from "../public/voice/engine.js";
const root = resolve(import.meta.dirname, ".."), [, , folder, about = ""] = process.argv, open = (f) => new Uint8Array(gunzipSync(readFileSync(join(root, "models/TinyASR", f))));
for (const kind of ["-relaxed", ""]) {
  const listen = await engine(readFileSync(join(root, `public/voice/tinyasr-10${kind}.wasm`)), open("en-ru-uk.tzf.gz"), open("silero_vad.onnx.gz")); let audio = 0, work = 0;
  for (const f of readdirSync(folder).filter((f) => f.endsWith(".wav"))) {
    const b = readFileSync(join(folder, f)), at = b.indexOf("data") + 8, pcm = Float32Array.from({ length: (b.length - at) >> 1 }, (_, i) => b.readInt16LE(at + 2 * i) / 32768), r = listen(about), t = performance.now();
    for (let i = 0; i < pcm.length; i += 1600) r.push(pcm.slice(i, i + 1600)); const text = r.end(); audio += pcm.length / 16; work += performance.now() - t; console.log(`${f}: ${text}`);
  }
  console.log(`tinyasr-10${kind}.wasm: ${(audio / work).toFixed(1)} times real time\n`);
}
