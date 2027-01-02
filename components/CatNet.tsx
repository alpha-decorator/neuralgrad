"use client";
import { useEffect, useRef, useState } from "react";

/** What a real network sees in a photo of a cat. Nothing here is drawn by hand: public/cat/layer-*.webp are outputs of SqueezeNet 1.1 (ONNX model zoo) for public/cat/photo.webp, four of the many pictures of each layer (59, 30, 61, 16 / 149, 183, 223, 220 / 465, 356, 338, 411). Blue is a weak answer, orange a strong one.
 *  It knows 1,000 things, among them five kinds of house cat, which together get 99.1%. The words under `spots` say where each picture lights up on this photo. */
const layers = [
  { n: 1, name: "Simple marks", spots: ["edges", "light fur", "fine lines", "dark areas"] },
  { n: 9, name: "Shapes", spots: ["the outline of the face", "curves", "slanted lines", "the forehead"] },
  { n: 17, name: "Parts of a cat", spots: ["the ears", "the nose", "the whiskers", "the eyes"] },
];
const look = (n: number, i: number) => ({ backgroundImage: `url(/cat/layer-${n}.webp)`, backgroundPosition: `${(i * 100) / 3}% 0` });

/** The photo goes through the network once, when it is first seen. Afterwards every picture can be laid over the cat. */
export function CatNet() {
  const box = useRef<HTMLDivElement>(null), timers = useRef<number[]>([]), [lit, setLit] = useState(0), [on, setOn] = useState<[number, number] | null>(null);
  const stop = () => { timers.current.forEach(clearTimeout); timers.current = []; setLit(4); };
  useEffect(() => {
    const list = timers, io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return; io.disconnect();
      if (matchMedia("(prefers-reduced-motion: reduce)").matches) { setLit(4); return; }
      list.current = [...layers.map((_, i) => window.setTimeout(() => { setLit(i + 1); setOn([i, 0]); }, 700 + i * 1500)), window.setTimeout(() => { setLit(4); setOn(null); }, 5200)];
    }, { threshold: 0.35 });
    io.observe(box.current!); return () => { io.disconnect(); list.current.forEach(clearTimeout); };
  }, []);
  return <div className="cat" ref={box}>
    <figure className={on ? "cat-photo on" : "cat-photo"}>
      <div><img src="/cat/photo.webp" alt="A tabby cat in warm sunlight, one ear up, looking to the side." width={720} height={720} loading="lazy" />{on && <i key={on.join()} className={on[0] ? "raw" : ""} style={look(layers[on[0]].n, on[1])} />}</div>
      <figcaption aria-live={lit === 4 ? "polite" : "off"}>{on ? <>Layer {layers[on[0]].n} lights up at <b>{layers[on[0]].spots[on[1]]}</b>.</> : <>The photo. <a href="https://commons.wikimedia.org/wiki/File:Cat_face_in_sunlight_(Unsplash).jpg">Alicja Koczaska, CC0</a></>}</figcaption>
    </figure>
    {layers.map((l, i) => <div key={l.n} className={lit > i ? "cat-layer lit" : "cat-layer"} role="group" aria-label={`Layer ${l.n}: ${l.name}`}>
      <div className="cat-maps">{l.spots.map((s, k) => { const here = on?.[0] === i && on[1] === k; return <button key={s} type="button" aria-pressed={here} aria-label={`Show ${s} on the photo`} onClick={() => { stop(); setOn(here ? null : [i, k]); }}><i className={i ? "raw" : ""} style={look(l.n, k)} /></button>; })}</div>
      <strong>{l.name}</strong><span>Layer {l.n}</span>
    </div>)}
    <div className={lit > 3 ? "cat-answer lit" : "cat-answer"}><b>99%</b><strong>It’s a cat.</strong><span>The answer</span></div>
    <p className="cat-hint">Tap any small picture to see it on the cat. This is a real network with 18 layers.</p>
  </div>;
}
