import katex from "katex";

const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Text with formulas between $ signs, as HTML. Like formulas.ts, import it only from server components.
    A period or comma after a formula becomes a part of it. Otherwise it could fall onto the next line on its own. */
export const say = (text: string) => {
  const parts = text.split("$");
  return parts.map((part, i) => {
    if (i % 2 === 0) return safe(part);
    const mark = /^[.,:;?!)”’]+/.exec(parts[i + 1] ?? "")?.[0] ?? "";
    if (mark) parts[i + 1] = parts[i + 1].slice(mark.length);
    return katex.renderToString(part + (mark && `\\text{${mark}}`), { throwOnError: true, strict: false });
  }).join("");
};
/** The same, and **…** is bold and `…` is code. */
export const rich = (text: string) => say(text).replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>").replace(/`(.+?)`/g, "<code>$1</code>");
