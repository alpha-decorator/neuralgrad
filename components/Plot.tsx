"use client";
import { useEffect, useId, useLayoutEffect, useRef, useState, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import type { Pt } from "@/lib/stats";

export type Scale = {
  x: (v: number) => number; y: (v: number) => number;
  ix: (p: number) => number; iy: (p: number) => number;
  l: number; r: number; t: number; b: number; clip: string;
};

export const money = (v: number) => {
  const n = Math.round(v);
  return `${n < 0 ? "−" : ""}$${Math.abs(n).toLocaleString("en-US")}k`;
};
export const sqft = (v: number) => `${Math.round(v).toLocaleString("en-US")} sq ft`;
export const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));

/** Eases numbers toward a target. Jumps straight there while `live`, or if reduced motion is on. */
export function useEased(target: number[], live = false, ms = 650) {
  const [v, setV] = useState(target);
  const now = useRef(target);
  const key = target.join();
  useEffect(() => {
    const from = now.current;
    const set = (n: number[]) => { now.current = n; setV(n); };
    if (live || from.length !== target.length || matchMedia("(prefers-reduced-motion: reduce)").matches) { set(target); return; }
    let id = 0;
    const t0 = performance.now();
    const step = (t: number) => {
      const p = clamp((t - t0) / ms, 0, 1), e = 1 - (1 - p) ** 4;
      set(target.map((q, i) => from[i] + (q - from[i]) * e));
      if (p < 1) id = requestAnimationFrame(step);
    };
    id = requestAnimationFrame(step);
    return () => cancelAnimationFrame(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key, live, ms]);
  return live ? target : v;
}

type PlotProps = {
  label: string; height?: number; x: [number, number]; y: [number, number];
  xt?: number[]; yt?: number[]; fx?: (v: number) => string; fy?: (v: number) => string;
  xName?: string; yName?: string; left?: number;
  /** Points that show their values on hover. */
  hover?: Pt[];
  onTap?: (x: number, y: number) => void;
  children: (s: Scale) => ReactNode;
};

export function Plot({
  label, height = 440, x, y, xt = [], yt = [], fx = (v) => v.toLocaleString("en-US"), fy = (v) => (v ? `$${v}k` : "$0"),
  xName, yName, left = 52, hover, onTap, children,
}: PlotProps) {
  const box = useRef<HTMLDivElement>(null);
  const [w, setW] = useState(680);
  const [tip, setTip] = useState<Pt | null>(null);
  const clip = useId();
  // Measure before the first paint, so a chart never shows at the wrong width.
  useLayoutEffect(() => {
    const fit = (v: number) => { if (v > 0) setW(Math.max(200, Math.round(v))); };
    fit(box.current!.clientWidth);
    const ro = new ResizeObserver(([e]) => fit(e.contentRect.width));
    ro.observe(box.current!);
    return () => ro.disconnect();
  }, []);

  const l = left, r = w - 12, t = yName ? 34 : 12, b = height - (xName ? 48 : 14);
  const s: Scale = {
    x: (v) => l + ((v - x[0]) / (x[1] - x[0])) * (r - l),
    y: (v) => b - ((v - y[0]) / (y[1] - y[0])) * (b - t),
    ix: (p) => x[0] + ((p - l) / (r - l)) * (x[1] - x[0]),
    iy: (p) => y[0] + ((b - p) / (b - t)) * (y[1] - y[0]),
    l, r, t, b, clip: `url(#${clip})`,
  };

  const move = (e: PointerEvent<SVGSVGElement>) => {
    if (!hover || e.buttons) { setTip(null); return; }
    const q = e.currentTarget.getBoundingClientRect(), px = e.clientX - q.left, py = e.clientY - q.top;
    let best: Pt | null = null, d = 24;
    for (const p of hover) { const h = Math.hypot(s.x(p.x) - px, s.y(p.y) - py); if (h < d) { d = h; best = p; } }
    setTip(best);
  };

  const ticksX = w < 460 && xt.length > 3 ? xt.filter((_, i) => i % 2 === 0) : xt;
  return (
    <div className="plot" ref={box} style={{ height }}>
      <svg
        viewBox={`0 0 ${w} ${height}`} width="100%" height={height} role="group" aria-label={label}
        onPointerMove={move} onPointerLeave={() => setTip(null)}
        onClick={onTap && ((e) => {
          const q = e.currentTarget.getBoundingClientRect(), px = e.clientX - q.left, py = e.clientY - q.top;
          if (px >= l && px <= r && py >= t && py <= b) onTap(s.ix(px), s.iy(py));
        })}
      >
        <defs><clipPath id={clip}><rect x={l} y={t} width={r - l} height={b - t} /></clipPath></defs>
        <g className="axis" aria-hidden>
          {yt.map((v) => <g key={v}><line x1={l} x2={r} y1={s.y(v)} y2={s.y(v)} /><text x={l - 10} y={s.y(v) + 4} textAnchor="end">{fy(v)}</text></g>)}
          {ticksX.map((v) => <text key={v} x={s.x(v)} y={b + 20} textAnchor="middle">{fx(v)}</text>)}
          {yName && <text className="axis-name" x={0} y={14}>{yName}</text>}
          {xName && <text className="axis-name" x={r} y={height - 6} textAnchor="end">{xName}</text>}
        </g>
        {children(s)}
        {tip && <circle className="tip-ring" cx={s.x(tip.x)} cy={s.y(tip.y)} r={9} />}
      </svg>
      {tip && (
        <div className="tip" style={{ left: clamp(s.x(tip.x), 70, w - 70), top: s.y(tip.y) }}>
          <strong>{money(tip.y)}</strong> {sqft(tip.x)}
        </div>
      )}
    </div>
  );
}

export function Dots({ pts, s, still }: { pts: Pt[]; s: Scale; still?: boolean }) {
  return (
    <g className={still ? "dots still" : "dots"}>
      {pts.map((p, i) => <circle key={i} r={5} style={{ transform: `translate(${s.x(p.x)}px, ${s.y(p.y)}px)` }} />)}
    </g>
  );
}

export function curve(s: Scale, f: (x: number) => number, x: [number, number], n = 48) {
  return Array.from({ length: n + 1 }, (_, i) => {
    const v = x[0] + ((x[1] - x[0]) * i) / n;
    return `${i ? "L" : "M"}${s.x(v).toFixed(1)} ${s.y(f(v)).toFixed(1)}`;
  }).join("");
}

type HandleProps = {
  cx: number; cy: number; label: string; value: number; min: number; max: number; text: string;
  tone?: "line" | "error" | "data"; small?: boolean;
  onDrag: (px: number, py: number) => void;
  /** Arrow keys: direction, with shift for bigger steps. */
  onKey: (dx: number, dy: number) => void;
  onRemove?: () => void; onActive?: (on: boolean) => void;
};

export function Handle({ cx, cy, label, value, min, max, text, tone = "line", small, onDrag, onKey, onRemove, onActive }: HandleProps) {
  const grab = useRef<{ x: number; y: number } | null>(null), knob = useRef<SVGGElement>(null);
  // Browsers ignore touch-action inside an SVG. Without this, the page scrolls and takes the finger away from the handle.
  useEffect(() => {
    const g = knob.current!, hold = (e: TouchEvent) => { if (e.cancelable) e.preventDefault(); };
    g.addEventListener("touchmove", hold, { passive: false });
    return () => g.removeEventListener("touchmove", hold);
  }, []);
  const local = (e: PointerEvent<SVGGElement>) => {
    const q = e.currentTarget.ownerSVGElement!.getBoundingClientRect();
    return { x: e.clientX - q.left, y: e.clientY - q.top };
  };
  const end = () => { if (grab.current) { grab.current = null; onActive?.(false); } };
  const key = (e: KeyboardEvent) => {
    const k = e.shiftKey ? 5 : 1;
    const d = ({ ArrowUp: [0, k], ArrowDown: [0, -k], ArrowRight: [k, 0], ArrowLeft: [-k, 0] } as Record<string, [number, number]>)[e.key];
    if (d) { e.preventDefault(); onKey(...d); }
    else if (onRemove && (e.key === "Delete" || e.key === "Backspace")) { e.preventDefault(); onRemove(); }
  };
  return (
    <g ref={knob}
      className={`handle on-${tone}${small ? " small" : ""}`} transform={`translate(${cx} ${cy})`}
      role="slider" tabIndex={0} aria-label={label} aria-valuenow={Math.round(value)} aria-valuemin={min} aria-valuemax={max} aria-valuetext={text}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        const p = local(e); grab.current = { x: p.x - cx, y: p.y - cy }; onActive?.(true);
      }}
      onPointerMove={(e) => { if (grab.current) { const p = local(e); onDrag(p.x - grab.current.x, p.y - grab.current.y); } }}
      onPointerUp={end} onPointerCancel={end} onLostPointerCapture={end}
      onClick={(e) => e.stopPropagation()} onDoubleClick={onRemove} onKeyDown={key}
    >
      <circle className="hit" r={small ? 14 : 24} />
      <circle className="knob" r={small ? 5 : 10} />
    </g>
  );
}
