"use client";
import { useEffect, useRef, useState } from "react";
import { film } from "@/lib/home";

const file = (kind: string) => `/videos/neuralgrad-film-${kind.replace(".", `-v${film.version}.`)}`;
const Triangle = () => <svg viewBox="0 0 24 24" aria-hidden><path d="M8 5.2v13.600a1 1 0 0 0 1.500.860l11-6.800a1 1 0 0 0 0-1.720l-11-6.800A1 1 0 0 0 8 5.200z" /></svg>;

/** The film of the home page: a picture, and the video only after a click. Its version and its texts are in lib/home.ts. */
export function Film() {
  const [now, setNow] = useState<"still" | "play" | "end" | "lost">("still"), [src, setSrc] = useState(""), button = useRef<HTMLButtonElement>(null);
  // After the film, the keyboard goes on at the button.
  useEffect(() => { if (now === "end" || now === "lost") button.current?.focus({ preventScroll: true }); }, [now]);
  const play = () => { setSrc(file(matchMedia("(max-width: 900px)").matches ? "720.mp4" : "1080.mp4")); setNow("play"); };
  return (
    <figure className="film-box">
      <div className="film">
        {now === "play"
          ? <video src={src} controls autoPlay playsInline aria-label="The NeuralGrad film" aria-describedby="film-about" ref={(v) => v?.focus({ preventScroll: true })} onEnded={() => setNow("end")} onError={() => setNow("lost")} />
          : <>
            <img src={file("poster.webp")} alt="" width={1600} height={900} decoding="async" />
            {now === "lost" && <p role="alert">The film could not load. Please try again.</p>}
            {now === "still"
              ? <button ref={button} type="button" className="btn film-play" aria-label="Play the NeuralGrad film" aria-describedby="film-about" onClick={play}><Triangle /></button>
              : <button ref={button} type="button" className="btn film-again" onClick={play}><Triangle />{now === "end" ? "Watch again" : "Try again"}</button>}
          </>}
      </div>
      <figcaption id="film-line">{film.line}</figcaption>
      <p id="film-about" className="sr">{film.about}</p>
    </figure>
  );
}
