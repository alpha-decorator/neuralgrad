"use client";
import { useEffect, useState } from "react";

const parts = [["guess", "Guess"], ["draw", "Draw"], ["measure", "Measure"], ["history", "History"], ["what-if", "What if"]];

export function Nav() {
  const [here, setHere] = useState("guess");
  const [dark, setDark] = useState(true);
  useEffect(() => {
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(e.target.id)), { rootMargin: "-40% 0px -55% 0px" });
    parts.forEach(([id]) => { const el = document.getElementById(id); if (el) spy.observe(el); });
    // The bar takes on the tone of whichever scene is behind it.
    const scenes = [...document.querySelectorAll<HTMLElement>(".scene")];
    const tone = () => {
      const s = scenes.find((el) => { const q = el.getBoundingClientRect(); return q.top <= 26 && q.bottom > 26; });
      if (s) setDark(s.classList.contains("dark"));
    };
    tone();
    addEventListener("scroll", tone, { passive: true });
    addEventListener("resize", tone);
    return () => { spy.disconnect(); removeEventListener("scroll", tone); removeEventListener("resize", tone); };
  }, []);
  return (
    <header className={dark ? "nav dark" : "nav"}>
      <div>
        <a className="mark" href="#top">NeuralGrad</a>
        <nav aria-label="Lesson sections">
          {parts.map(([id, name]) => <a key={id} href={`#${id}`} aria-current={here === id ? "true" : undefined}>{name}</a>)}
        </nav>
      </div>
      <i className="progress" aria-hidden />
    </header>
  );
}
