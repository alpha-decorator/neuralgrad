"use client";
import { useLayoutEffect, useRef, type CSSProperties, useState } from "react";

/** A row of choices. The highlight glides from the old choice to the new one. */
export function Pick({ label, items, at, onPick }: { label: string; items: (string | number)[]; at: number | null; onPick: (i: number) => void }) {
  const box = useRef<HTMLDivElement>(null);
  const [pill, setPill] = useState<CSSProperties | null>(null);
  useLayoutEffect(() => {
    const place = () => {
      const b = at === null ? null : (box.current!.querySelectorAll("button")[at] as HTMLElement | undefined);
      // A hidden topic has no size yet. The observer calls again once it is shown.
      if (b?.offsetWidth) setPill({ width: b.offsetWidth, height: b.offsetHeight, transform: `translate(${b.offsetLeft}px, ${b.offsetTop}px)` });
      else if (at === null) setPill((p) => p && { ...p, opacity: 0 });
    };
    place();
    const ro = new ResizeObserver(place);
    ro.observe(box.current!);
    // The buttons, too: they change their width when the font arrives, even if the row does not.
    box.current!.querySelectorAll("button").forEach((b) => ro.observe(b));
    return () => ro.disconnect();
  }, [at, items.length]);
  return (
    <div className={pill ? "pick slid" : "pick"} role="group" aria-label={label} ref={box}>
      {pill && <i className="pill" style={pill} aria-hidden />}
      {items.map((t, i) => <button key={t} type="button" aria-pressed={at === i} onClick={() => onPick(i)}>{t}</button>)}
    </div>
  );
}
