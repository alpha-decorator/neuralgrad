import katex from "katex";
import { rich } from "@/lib/say";

/** About how many characters a symbol takes on the page. Long ones get a line of their own. */
const long = (s: string) => { const n = s.replace(/\\(text|begin|end|sqrt|frac|lVert|rVert|left|right|quad|,|;|\s)/g, "").replace(/\\(cos|sin|det|max)/g, "abc").replace(/\\[a-zA-Z]+/g, "x").replace(/[$\\{}_^*\s]/g, "").length; return n > 11 ? "long" : n > 7 ? "mid" : undefined; };

/** A formula inside a lesson, and what each symbol means. Text between $ signs is a formula too. Server only, so that KaTeX never reaches the browser. */
export const Eq = ({ of, where = [] }: { of: string | string[]; where?: [symbol: string, meaning: string][] }) => (
  <div className="eq">
    {[of].flat().map((f) => <div key={f} tabIndex={0} role="group" aria-label="Formula" dangerouslySetInnerHTML={{ __html: katex.renderToString(f, { displayMode: true, throwOnError: true, strict: false }) }} />)}
    {where.length > 0 && <dl>{where.map(([s, m]) => <div key={s} className={long(s)}><dt dangerouslySetInnerHTML={{ __html: rich(s) }} /><dd dangerouslySetInnerHTML={{ __html: rich(m) }} /></div>)}</dl>}
  </div>
);
