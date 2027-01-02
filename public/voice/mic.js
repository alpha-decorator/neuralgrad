// The microphone, as TinyASR wants it: one channel with 16,000 samples a second, in pieces of a tenth of a second. Based on the demo of TinyASR.
registerProcessor("mic", class extends AudioWorkletProcessor {
  rate = sampleRate / 16000; at = 0; last = 0; flat = 0; out = [];
  process([[now]]) {
    if (!now) return true;
    const n = now.length, soft = new Float32Array(n);
    // The mean of three neighbors removes the high tones that 16,000 samples can't hold.
    for (let i = 0; i < n; i++) soft[i] = this.rate >= 2 ? ((i ? now[i - 1] : this.last) + now[i] + (i + 1 < n ? now[i + 1] : now[i])) / 3 : now[i];
    let t = this.at;
    for (; t < n - 1; t += this.rate) { const k = Math.floor(t), a = k < 0 ? this.flat : soft[k]; this.out.push(a + (soft[k + 1] - a) * (t - k)); }
    this.at = t - n; this.last = now[n - 1]; this.flat = soft[n - 1];
    if (this.out.length >= 1600) { const pcm = Float32Array.from(this.out); this.out = []; this.port.postMessage(pcm, [pcm.buffer]); }
    return true;
  }
});
