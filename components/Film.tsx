"use client";
import { useEffect, useRef, useState } from "react";
import { film } from "@/lib/home";
import { sharp } from "@/lib/power";
import { random } from "@/lib/stats";
import { colors } from "@/lib/theme";
import { curve } from "./Logo";

/** A still picture: loose dots gather into the curve of the logo. It is drawn once, when it is first seen. */
function Still() {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const el = box.current!, c = el.getContext("2d")!, line = document.createElementNS("http://www.w3.org/2000/svg", "path"); let seen = false, was = 0;
    line.setAttribute("d", curve); const long = line.getTotalLength(), way = Array.from({ length: 400 }, (_, i) => line.getPointAtLength((long * i) / 399));
    const draw = () => {
      const w = el.clientWidth, h = el.clientHeight, r = sharp(), { u: next } = random(7), bell = () => next() + next() + next() - 1.5; if (!w || !seen) return;
      was = w; el.width = w * r; el.height = h * r; c.setTransform(r, 0, 0, r, 0, 0);
      const [dust, blue, ball] = colors(el, "--p0", "--p1", "--brand-orange"), k = (h * 0.58) / 286, x0 = w / 2 - 536 * k, y0 = h * 0.43 - 514 * k, size = Math.max(0.8, w / 900);
      const dot = (x: number, y: number, s: number, a: number, tone: string) => { c.globalAlpha = a; c.fillStyle = tone; c.beginPath(); c.arc(x, y, s, 0, 6.283); c.fill(); };
      for (let i = 0, n = Math.min(1500, w * 1.5); i < n; i++) dot(next() * w, next() * h, size * (0.4 + next() * 0.6), 0.08 + next() * 0.3, next() < 0.75 ? dust : blue);
      for (let i = 0, n = Math.min(3600, 900 + w * 2.6); i < n; i++) { const t = next(), p = way[Math.floor(t * 399)], far = 8 + 120 * (1 - t) ** 2.6; dot(x0 + (p.x + bell() * far * 1.5) * k, y0 + (p.y + bell() * far) * k, size * (0.6 + next() * 0.7), 0.35 + 0.6 * t * next() + 0.05, blue); }
      for (let i = 0; i < 620; i++) { const a = next() * 6.283, d = 50 * Math.sqrt(next()); dot(x0 + (605 + Math.cos(a) * d) * k, y0 + (522 + Math.sin(a) * d) * k, size * (0.6 + next() * 0.6), 0.5 + next() * 0.5, ball); }
      c.globalAlpha = 1;
    };
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { seen = true; io.disconnect(); draw(); } }, { rootMargin: "300px" }), ro = new ResizeObserver(() => { if (Math.abs(el.clientWidth - was) > 1) draw(); });
    io.observe(el); ro.observe(el); addEventListener("themechange", draw);
    return () => { io.disconnect(); ro.disconnect(); removeEventListener("themechange", draw); };
  }, []);
  return <canvas ref={box} aria-hidden />;
}

/** The film of the home page. What it shows is set in lib/home.ts. The video loads only when somebody presses play. Without a video, app/page.tsx shows this only during development. */
export function Film() {
  const { video, poster, captions } = film;
  const [on, setOn] = useState(false);
  if (on) return <div className="film"><video src={video} poster={poster || undefined} controls autoPlay playsInline ref={(v) => v?.focus()}>{captions && <track kind="captions" src={captions} srcLang="en" label="English" default />}</video></div>;
  return (
    <div className="film">
      {video && poster ? <img src={poster} alt="" loading="lazy" decoding="async" /> : <Still />}
      {video ? <button className="btn big" onClick={() => setOn(true)}>Play the film</button> : <p>Our film is coming soon</p>}
    </div>
  );
}
