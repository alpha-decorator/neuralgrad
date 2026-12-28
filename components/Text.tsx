import { terms as algebra } from "@/lib/algebra-terms";
import { terms as calculus } from "@/lib/calculus-terms";
import { terms as math } from "@/lib/math-terms";
import { rich } from "@/lib/say";
import { terms as statistics } from "@/lib/statistics-terms";
import { terms as probability } from "@/lib/probability-terms";
import { terms as inference } from "@/lib/inference-terms";
import { terms as graphs } from "@/lib/graphs-terms";

/* The text blocks of the math lessons. Server only. In every text, $…$ is a formula, **…** is bold and `…` is code. */
const terms = { ...math, ...algebra, ...calculus, ...statistics, ...probability, ...inference, ...graphs };
const Rich = ({ as: As, of }: { as: "p" | "td" | "th" | "dt" | "dd" | "span" | "strong"; of: string }) => <As dangerouslySetInnerHTML={{ __html: rich(of) }} />;

export const P = ({ children }: { children: string }) => <Rich as="p" of={children} />;
export const Facts = ({ head, rows }: { head: string[]; rows: string[][] }) => (
  <table className="facts">
    <thead><tr>{head.map((h) => <Rich key={h} as="th" of={h} />)}</tr></thead>
    <tbody>{rows.map((r) => <tr key={r[0]}>{r.map((c, i) => <Rich key={i} as={i ? "td" : "th"} of={c} />)}</tr>)}</tbody>
  </table>
);
export const Points = ({ of }: { of: [name: string, text: string][] }) => <dl className="points">{of.map(([n, t]) => <div key={n}><Rich as="dt" of={n} /><Rich as="dd" of={t} /></div>)}</dl>;
export const Steps = ({ of }: { of: [name: string, text: string][] }) => <ol className="steps">{of.map(([n, t]) => <li key={n}><Rich as="strong" of={n} /><Rich as="span" of={t} /></li>)}</ol>;
/** The key terms at the end of a math topic. The other books get theirs from Stage, but these contain formulas. */
export const Terms = ({ of }: { of: string }) => <><h3 className="plain">Key terms</h3><dl className="terms">{terms[of]!.map(([w, m]) => <div key={w}><Rich as="dt" of={w} /><Rich as="dd" of={m} /></div>)}</dl></>;
