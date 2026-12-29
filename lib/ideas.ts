/** What a learner could ask about the section on the screen. The questions come from the lesson itself: its headings, formulas, programs, pictures, warnings and terms. */
import { openTopic } from "./screen";

export const HINT = "Give me a hint for the exercise";
const name = (h: Element) => (h.textContent ?? "").replace(/^[\d.]+\s*/, "").trim(), plain = /exercise|key terms|check yourself|functions and parameters/i;
export type Ideas = { /** The section in view. */ part: string; list: string[]; /** What the dots of the banner write. */ words: string[]; /** The open topic has an exercise. */ task: boolean };

/** `turn` changes with each visit, so the same section doesn’t always offer the same. `asked` is left out. */
export function ideas(turn = 0, asked: string[] = []): Ideas {
  const open = openTopic(); if (!open) return { part: "", list: [], words: [], task: false };
  const all = [...open.children], heads = all.filter((h) => h.matches("h3")), at = heads.filter((h) => h.getBoundingClientRect().top < innerHeight * 0.55).at(-1);
  const from = at ? all.indexOf(at) : 0, next = all.findIndex((e, i) => i > from && e.matches("h3")), here = all.slice(from, next < 0 ? undefined : next);
  const has = (s: string) => here.some((e) => e.matches(s) || e.querySelector(s)), title = at && !plain.test(name(at)) ? name(at) : "";
  const text = here.map((e) => e.textContent).join(" ").toLowerCase(), task = [...open.querySelectorAll("[data-task] button")].some((b) => b.textContent?.trim() === "Hint");
  // Terms of this topic that the section really uses.
  const terms = [...open.querySelectorAll(".terms dt")].map((d) => d.textContent?.split(",")[0].trim() ?? "").filter((t) => t && t.length < 32 && text.includes(t.toLowerCase()));
  // “Why we need it” or “Feel, step, repeat” is a good heading, but nothing to ask an example of. A term of the section is.
  const thing = title && title.split(" ").length < 4 && !/^(why|how|what|where|when|who|which|is|are|can|do|does|from|in|on|at|with|without|all|two|three|the|a|an|one|more|first|reading|using|finding|making)\b|[,?!:]/i.test(title) ? title : terms[0] ?? "", it = thing ? `“${thing}”` : "";
  const lesson = document.querySelector("article h1")?.textContent?.trim() ?? "", written = [...new Set([thing, ...terms].filter(Boolean))].slice(0, 4); if (!written.length) written.push(lesson);
  const words = terms.filter((t) => t.toLowerCase() !== thing.toLowerCase()), turned = <T,>(l: T[], by = 0) => l.map((_, i) => l[(i + turn + by) % l.length]);
  // A page of problems has no sections to explain, so it offers help with solving.
  if (!heads.length || (at && task && /exercise|check yourself/i.test(name(at)))) {
    const help = turned(["What do I need to know for this?", "How do I start with a problem like this?", "Which mistakes are common here?", "Show me a similar problem with its solution"]).filter((q) => !asked.includes(q));
    if (task) return { part: "", list: [HINT, ...help].slice(0, 3), words: written, task };
  }
  const about = turned(!it ? ["Explain this section in simple words", "Explain this section with an everyday example", "Sum this section up in two sentences"] : [`Explain ${it} in simple words`, `Give me an everyday example of ${it}`, `Why do we need ${it}?`, `What do beginners get wrong about ${it}?`]);
  const seen = turned([
    ...(has(".eq") ? ["What does each symbol in the formula mean?", "Use the formula with small numbers"] : []),
    ...(has(".code:not(.solve)") ? ["Go through the program line by line", "What happens if I change the program?"] : []),
    ...(has(".aside.mistake") ? ["Why is that mistake so common?"] : []),
    ...(has(".fig") ? ["What should I notice in the picture?"] : []),
    ...(has(".facts") ? ["What does the table show?"] : []),
    ...(words[0] ? [`What does “${words[turn % words.length]}” mean?`] : []),
  ]);
  const last = turned([...(task ? [HINT] : []), "Where does machine learning use this?", "What should I remember from this?"]);
  const fresh = (l: string[]) => l.filter((q) => !asked.includes(q)), list: string[] = [];
  for (const l of [fresh(about), fresh(seen), fresh(last)]) if (l[0]) list.push(l[0]);
  for (const q of [...fresh(last), ...fresh(about)]) if (list.length < 3 && !list.includes(q)) list.push(q);
  return { words: written, part: title.replace(/\?$/, ""), list, task };
}
/** What could follow an answer: always a simpler version, and one more that fits what was said. */
export function next(q: string, a: string, turn: number): string[] {
  const fits = [...(/\d\s*[=+·×*/−-]|\$[^$]*\d/.test(a) ? ["Show it with other numbers", "Check this result another way"] : []), ...(/```|`[^`]+\(/.test(a) ? ["Show it in a short program"] : []), "Give me an everyday example", "Why is that so?", "What do beginners get wrong here?"].filter((x) => x !== q);
  const simple = "Explain it more simply"; return [...(q === simple ? [] : [simple]), ...fits.map((_, i) => fits[(i + turn) % fits.length])].slice(0, 2);
}
