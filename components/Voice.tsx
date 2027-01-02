"use client";
/** The microphone of the tutor. lib/voice.ts does the work. */
import { useEffect, useRef, useSyncExternalStore } from "react";
import { lite, sharp } from "@/lib/power";
import { colors } from "@/lib/theme";
import { dismiss, load, pause, read, readFirst, remove, SIZE, sound, tap, watch } from "@/lib/voice";

export const useVoice = () => useSyncExternalStore(watch, read, readFirst);

export function Mic({ onText }: { onText: (text: string) => void }) {
  const { can, phase } = useVoice(), me = useRef<HTMLButtonElement>(null); if (!can) return null;
  const on = phase === "hear";
  return (
    <button ref={me} type="button" className={`tutor-mic${on ? " on" : ""}`} aria-pressed={on} disabled={phase === "write" || phase === "load"} aria-label={on ? "Finish speaking" : "Speak your question"} title={on ? "Finish" : "Speak"}
      onClick={() => void tap(onText, (v) => me.current?.style.setProperty("--level", v.toFixed(2)))}>
      <svg viewBox="0 0 20 20" aria-hidden><path d="M10 3a2.500 2.500 0 0 1 2.500 2.500v4a2.500 2.500 0 0 1-5 0v-4A2.500 2.500 0 0 1 10 3ZM5 9.500a5 5 0 0 0 10 0M10 14.500V17" /></svg>
    </button>
  );
}

/** The voice as a wave of dots: low tones in the middle, high ones outside. Each column is a small spring, so it jumps with a syllable and swings back. When the microphone is off, the dots settle into a line, and the drawing ends. */
function Wave({ on }: { on: boolean }) {
  const box = useRef<HTMLCanvasElement>(null), live = useRef(on); live.current = on;
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, k = sharp(), calm = matchMedia("(prefers-reduced-motion: reduce)").matches, step = lite() ? 9 : 6.5;
    let w = 0, h = 0, id = 0, last = 0, peak = 110, tone = colors(el, "--blue", "--soft"), bars: { y: number; v: number }[] = [], data: Uint8Array<ArrayBuffer> | null = null;
    const size = () => { w = el.clientWidth; h = el.clientHeight; el.width = w * k; el.height = h * k; c.setTransform(k, 0, 0, k, 0, 0); bars = Array.from({ length: Math.floor(w / step) | 1 }, (_, i) => bars[i] ?? { y: 0, v: 0 }); };
    const draw = (t: number) => {
      const dt = Math.min(0.033, (t - last) / 1000 || 0.016), ear = live.current ? sound() : null, mid = (bars.length - 1) / 2; last = t; let moves = live.current;
      if (ear) { data ??= new Uint8Array(ear.frequencyBinCount); ear.getByteFrequencyData(data); let top = 0; for (const v of data) if (v > top) top = v; peak = Math.max(110, top, peak - 30 * dt); }
      c.clearRect(0, 0, w, h);
      bars.forEach((b, i) => {
        const far = Math.abs(i - mid) / mid, bin = ear ? (110 * 34 ** far) / (ear.context.sampleRate / ear.fftSize) : 0, tall = h / 2 - 3;
        // Measured against the loudest tone of the last seconds, so that a quiet voice moves it, too, and a loud one doesn't fill it. High tones are weaker, so they count more.
        const loud = ear && data ? Math.max(0, (Math.max(data[Math.floor(bin)], data[Math.floor(bin) + 1]) + 42 * far - peak + 92) / 92) : 0;
        // In silence a low ripple shows that it still listens.
        const to = Math.min(1, loud) ** 2.1 * (1 - 0.6 * far ** 1.6) * tall + (ear && !calm ? 1.6 * (1 + Math.sin(t / 260 - Math.abs(i - mid) * 0.42)) * (1 - far) : 0);
        if (calm) b.y += (to - b.y) * Math.min(1, dt * 7); else { b.v += ((to - b.y) * 560 - b.v * 22) * dt; b.y = Math.max(0, Math.min(tall, b.y + b.v * dt)); }
        if (b.y > 0.15 || Math.abs(b.v) > 1) moves = true;
        const x = w / 2 + (i - mid) * step, high = b.y / tall, r = 1.15 + 0.75 * Math.min(1, high * 1.6), gap = 4.6, n = Math.floor(b.y / gap);
        c.fillStyle = tone[b.y > 2 ? 0 : 1];
        // A column of dots up and down. The outermost ones ride on the tip and are a little fainter.
        const dot = (y: number, a: number) => { c.globalAlpha = a; c.beginPath(); c.arc(x, h / 2 - y, r, 0, 6.283); if (y) { c.moveTo(x + r, h / 2 + y); c.arc(x, h / 2 + y, r, 0, 6.283); } c.fill(); };
        const edge = 1 - 0.55 * far; dot(0, edge * (b.y > 2 ? 1 : 0.55)); for (let j = 1; j <= n; j++) dot(j * gap, edge * (1 - 0.5 * (j / (n + 1)))); if (b.y > 2) dot(b.y, edge * 0.5);
      });
      id = moves ? requestAnimationFrame(draw) : 0;
    };
    const again = () => { if (!id) id = requestAnimationFrame(draw); }, paint = () => { tone = colors(el, "--blue", "--soft"); again(); };
    const fit = new ResizeObserver(() => { size(); again(); }); fit.observe(el); addEventListener("themechange", paint);
    return () => { cancelAnimationFrame(id); fit.disconnect(); removeEventListener("themechange", paint); };
  }, []);
  return <canvas ref={box} className="tutor-wave" aria-hidden />;
}

/** Above the question field: what the microphone is doing. Only on mobile data, it asks before the download. */
export function MicSays() {
  const { phase, at, stuck, here, trouble } = useVoice(), mb = Math.round(at * SIZE);
  if (phase === "ask") return (
    <div className="tutor-voice swap-in" role="group" aria-label="Speak your questions">
      <p><strong>Speak instead of typing</strong>This downloads {SIZE} MB, once. Your voice is turned into text on this device, and the recording is never sent. Speak English.</p>
      <div className="tutor-two"><button type="button" className="btn" autoFocus onClick={load}>{at > 0 && at < 1 ? "Go on" : "Download"}</button><button type="button" className="btn quiet" onClick={dismiss}>Not now</button></div>
    </div>
  );
  const text = phase === "load" ? stuck ? "Waiting for the internet" : `The microphone is on its way: ${mb} of ${SIZE} MB` : phase === "hear" ? `Listening. Tap the microphone when you have finished.${here ? "" : " Your voice stays on this device."}` : phase === "write" ? here ? "Writing down what you said" : stuck ? "Waiting for the internet. What you said is kept." : `Getting ready for the first time: ${Math.floor(at * 100)}%` : trouble;
  const waves = phase === "hear" || phase === "write";
  return <div className={text ? `tutor-voice line swap-in${waves ? " waves" : ""}` : undefined}>{waves && <Wave on={phase === "hear"} />}<p role="status">{text}</p>{(phase === "load" || (phase === "write" && !here)) && <button type="button" onClick={pause}>{phase === "load" ? "Pause" : "Cancel"}</button>}</div>;
}

/** On the account page: gives the space back. */
export function VoiceSpace() {
  const { here } = useVoice(); if (!here) return null;
  return <p className="board-text voice-space">The microphone of the tutor takes {SIZE} MB on this device. <button type="button" onClick={() => void remove()}>Delete it</button></p>;
}
