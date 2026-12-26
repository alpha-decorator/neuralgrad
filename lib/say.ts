import katex from "katex";

const safe = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
/** Text with formulas between $ signs, as HTML. Like formulas.ts, import it only from server components. */
export const say = (text: string) => text.split("$").map((part, i) => (i % 2 ? katex.renderToString(part, { throwOnError: true, strict: false }) : safe(part))).join("");
