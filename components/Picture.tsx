"use client";
import { useEffect, useRef } from "react";
import type { Picture as Drawn } from "@/lib/run";

/** What a program drew with show(), one square for each pixel. */
export function Picture({ w, h, data, png }: Drawn) {
  const box = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    if (png) return;
    const c = box.current!.getContext("2d")!, img = c.createImageData(w, h), raw = atob(data);
    for (let i = 0; i < w * h; i++) { for (let k = 0; k < 3; k++) img.data[i * 4 + k] = raw.charCodeAt(i * 3 + k); img.data[i * 4 + 3] = 255; }
    c.putImageData(img, 0, 0);
  }, [w, h, data, png]);
  if (png) return <figure className="picture"><img src={`data:image/png;base64,${data}`} width={w} height={h} alt="The chart your program drew" /></figure>;
  return <figure className="picture"><canvas ref={box} width={w} height={h} style={{ width: `min(100%, ${Math.min(480, w * 12)}px)` }} role="img" aria-label={`A picture of ${h} rows and ${w} columns`} /><figcaption>{h} rows, {w} columns</figcaption></figure>;
}
