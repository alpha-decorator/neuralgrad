"use client";
import { useEffect, useRef, type KeyboardEvent, type PointerEvent, type ReactNode } from "react";
import type { Net, Spot } from "@/lib/net";
import { NetEdge, NetNode, told, type Style } from "../diagrams/net";

const press = (go?: () => void) => (e: KeyboardEvent) => { if (go && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); go(); } };

/** A graph that answers to a tap: on a node, on an edge, or by dragging a node to another place. */
export function TapNet({ net, style = {}, label, sayNode, sayEdge, onNode, onEdge, onMove, children }: {
  net: Net; style?: Style; label?: string; sayNode?: (n: string) => string; sayEdge?: (i: number) => string;
  onNode?: (n: string) => void; onEdge?: (i: number) => void; onMove?: (n: string, to: Spot) => void; children?: ReactNode;
}) {
  const svg = useRef<SVGSVGElement>(null), held = useRef<string | null>(null);
  // Browsers ignore touch-action inside an SVG. Without this, the page scrolls and takes the finger away from the node.
  useEffect(() => {
    const el = svg.current!, hold = (e: TouchEvent) => { if (held.current && e.cancelable) e.preventDefault(); };
    el.addEventListener("touchmove", hold, { passive: false });
    return () => el.removeEventListener("touchmove", hold);
  }, []);
  const keep = ([x, y]: Spot): Spot => [Math.max(20, Math.min(320, x)), Math.max(20, Math.min(net.h - 20, y))];
  const move = (e: PointerEvent) => { if (!held.current || !onMove) return; const b = svg.current!.getBoundingClientRect(), k = 340 / b.width; onMove(held.current, keep([(e.clientX - b.left) * k, (e.clientY - b.top) * k])); };
  const nudge = (n: string) => (e: KeyboardEvent) => { const d = ({ ArrowLeft: [-12, 0], ArrowRight: [12, 0], ArrowUp: [0, -12], ArrowDown: [0, 12] } as Record<string, Spot>)[e.key]; if (d) { e.preventDefault(); onMove!(n, keep([net.at[n][0] + d[0], net.at[n][1] + d[1]])); } };
  return (
    <svg ref={svg} className="net" viewBox={`0 0 340 ${net.h}`} role="group" aria-label={label ?? told(net)} onPointerMove={move} onPointerUp={() => (held.current = null)} onPointerCancel={() => (held.current = null)}>
      {net.edges.map((e, i) => { const a = net.at[e[0]], b = net.at[e[1]], go = onEdge && (() => onEdge(i)), edge = <NetEdge net={net} e={e} i={i} look={style.edge?.(e, i)} mark={style.mark?.(e, i)} />;
        return go ? <g key={`${e[0]}${e[1]}`} className="net-tap" role="button" tabIndex={0} aria-label={sayEdge?.(i) ?? `${e[0]} to ${e[1]}`} onClick={go} onKeyDown={press(go)}><line className="hit" x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} />{edge}</g> : <g key={`${e[0]}${e[1]}`}>{edge}</g>; })}
      {Object.keys(net.at).map((n) => { const go = onNode && (() => onNode(n)), [x, y] = net.at[n], node = <NetNode net={net} n={n} look={style.node?.(n)} note={style.note?.(n)} name={style.names ? net.names?.[n] : undefined} />;
        return onMove ? <g key={n} className="net-tap drag" role="button" tabIndex={0} aria-label={`Node ${n}. Move it with the arrow keys.`} onKeyDown={nudge(n)} onPointerDown={(e) => { held.current = n; svg.current!.setPointerCapture(e.pointerId); }}><circle className="hit" cx={x} cy={y} r={26} />{node}</g>
          : go ? <g key={n} className="net-tap" role="button" tabIndex={0} aria-label={sayNode?.(n) ?? n} onClick={go} onKeyDown={press(go)}>{net.box ? <rect className="hit" x={x - 44} y={y - 23} width={88} height={46} rx={14} /> : <circle className="hit" cx={x} cy={y} r={25} />}{node}</g> : <g key={n}>{node}</g>; })}
      {children}
    </svg>
  );
}
export const Line = ({ name, of }: { name: string; of: ReactNode }) => <p className="net-list" aria-live="polite"><span>{name}:</span> {of || "–"}</p>;
export const Say = ({ children }: { children: ReactNode }) => <span className="net-say swap-in">{children}</span>;
