/** What the tutor sees: the open topic of a lesson as text. It reads the page itself, so it works for every lesson and knows what the learner typed. */
type Part = { name: string; text: string; seen: number };
export type Screen = { lesson: string; topic: string; parts: Part[] };
const START = "Start of the topic";

const clean = (s: string) => s.replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
/** Rough, and on the safe side: formulas and code need more tokens than words do. */
export const tokens = (s: string) => Math.ceil(s.length / 3.2);
/** The topic on the screen. Only one is open at a time. */
export const openTopic = () => document.querySelector<HTMLElement>("article > section[id]:not([hidden])");

/** Formulas become LaTeX. Buttons, drawings and what only the eye needs are left out. */
function text(n: Node): string {
  if (n.nodeType === 3) return (n as Text).data;
  if (!(n instanceof Element) || (n as HTMLElement).hidden) return "";
  if (n.matches(".katex")) {
    // The lessons keep a full stop inside the formula, so that it doesn’t slip to the next line.
    const [, latex, end] = (n.querySelector("annotation")?.textContent?.trim() ?? "").match(/^([\s\S]*?)(?:\\text\{([.,;:?!])\})?$/)!;
    return ` $${latex}$${end ?? ""} `;
  }
  if (n.matches("svg, canvas")) return n.getAttribute("aria-label") ? `\n[Picture: ${n.getAttribute("aria-label")}]\n` : "";
  if (n instanceof HTMLInputElement || n instanceof HTMLTextAreaElement) return n.value && n.type !== "range" ? ` [the learner typed: ${n.value}] ` : "";
  if (n.matches("button, script, style, [aria-hidden=true], .step-at, .code-status")) return "";
  if (n.matches(".cm-content")) return `\n${[...n.children].map((l) => l.textContent).join("\n")}\n`;
  if (n.matches("pre")) return `\n${n.textContent}\n`;
  const inner = [...n.childNodes].map(text).join("");
  if (n.matches("dt, th, .keep strong")) return `\n${inner}: `;
  if (n.matches("td")) return `${inner} | `;
  return n.matches("p, div, li, dd, tr, h1, h2, h3, h4, figure, figcaption, aside, ul, ol, dl, table, small, label") ? `\n${inner}\n` : inner;
}

/** What the learner marked, with each formula once. */
export function marked(s: Selection): string {
  const all = s.rangeCount ? s.getRangeAt(0).cloneContents() : null;
  return all ? clean([...all.childNodes].map(text).join("")).replace(/\s+/g, " ").slice(0, 600) : "";
}

/** Splits the open topic at its headings, and notes how much of each part is in view. */
export function see(): Screen | null {
  const open = openTopic();
  if (!open) return null;
  const parts: Part[] = [];
  for (const el of open.children) {
    if (el.matches("h2, .step-at")) continue;
    const head = el.matches("h3");
    if (head || !parts.length) parts.push({ name: head ? clean(el.textContent ?? "") : START, text: "", seen: 0 });
    const part = parts[parts.length - 1], r = el.getBoundingClientRect();
    part.seen += Math.max(0, Math.min(r.bottom, innerHeight) - Math.max(r.top, 0));
    if (!head) part.text = clean(`${part.text}\n${text(el)}`);
  }
  return { lesson: document.title.split(" | ")[0], topic: clean(open.querySelector("h2")?.textContent ?? ""), parts: parts.filter((p) => p.text) };
}

const small = new Set("the and for are was what why how does this that with from you your can not have has is it in of to a an i me my do so on or be as at by if then explain tell mean means please about show give".split(" "));
const words = (s: string) => (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !small.has(w)).map((w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w));

/** The parts of the topic, first what the question is about and what is in view. `hits` counts the words they share. */
function rank(screen: Screen, question: string) {
  const ask = new Set(words(question)), most = Math.max(1, ...screen.parts.map((p) => p.seen));
  return screen.parts.map((p, at) => {
    const has = new Set(words(`${p.name} ${p.text}`)), head = new Set(words(p.name));
    const hits = [...ask].filter((w) => has.has(w)).length + [...ask].filter((w) => head.has(w)).length;
    return { ...p, at, hits, score: (ask.size ? hits / ask.size : 0) + 0.8 * (p.seen / most) };
  }).sort((a, b) => b.score - a.score || a.at - b.at);
}
/** The part that a question is about, if there is a clear one. */
export const about = (screen: Screen, question: string) => { const [p] = rank(screen, question); return p && p.hits > 1 && p.name !== START ? p.name : ""; };

/** The parts that fit into `room` tokens, in the order of the page. */
export function choose(screen: Screen, question: string, room: number): string {
  const ranked = rank(screen, question), most = Math.max(1, ...screen.parts.map((p) => p.seen));
  const used: typeof ranked = [];
  for (const p of ranked) {
    const left = room - used.reduce((s, u) => s + tokens(u.name + u.text) + 6, 0), size = tokens(p.name + p.text) + 6;
    if (size <= left) used.push(p);
    // A long part is cut only if there is space for something useful.
    else if (left > 150) used.push({ ...p, text: `${p.text.slice(0, Math.floor((left - 20) * 3.2))} …` });
  }
  return used.sort((a, b) => a.at - b.at).map((p) => `## ${p.name}${p.seen > 0.5 * most ? " (in view now)" : ""}\n${p.text}`).join("\n\n");
}

/** Opens the hint of the exercise nearest to the middle of the screen, and returns it. */
export async function hint(): Promise<{ name: string; text: string } | null> {
  const label = (t: Element) => [...t.querySelectorAll("button")].find((b) => b.textContent?.trim() === "Hint");
  const mid = innerHeight / 2, off = (t: Element) => { const r = t.getBoundingClientRect(); return r.top > mid ? r.top - mid : r.bottom < mid ? mid - r.bottom : 0; };
  const task = [...openTopic()?.querySelectorAll("[data-task]") ?? []].filter(label).sort((a, b) => off(a) - off(b))[0], button = task && label(task);
  if (!button) return null;
  if (button.getAttribute("aria-expanded") !== "true") button.click();
  await new Promise((r) => setTimeout(r, 120));
  const said = task.querySelector(".code-help.swap-in"), name = task.querySelector("figcaption strong")?.firstChild;
  return said ? { name: name ? clean(text(name)) : "this exercise", text: clean(text(said)) } : null;
}
