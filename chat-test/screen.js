// The layer that “sees the screen”: it turns the open topic of a lesson into text for the model.
// It reads the page itself, so it works for every lesson, and also knows what the learner typed.

const clean = (s) => s.replace(/[ \t\u00a0]+/g, " ").replace(/ *\n */g, "\n").replace(/\n{2,}/g, "\n").trim();
/** Rough, and on the safe side: formulas and code need more tokens than words do. */
export const tokens = (s) => Math.ceil(s.length / 3.2);

/** The text of an element, with formulas as LaTeX, and without buttons, drawings and what only the eye needs. */
function text(el) {
  if (el.nodeType === 3) return el.data;
  if (el.nodeType !== 1 || el.hidden) return "";
  if (el.matches(".katex")) return ` $${el.querySelector("annotation")?.textContent.trim() ?? ""}$ `;
  if (el.matches("svg, canvas")) return el.getAttribute("aria-label") ? `\n[Picture: ${el.getAttribute("aria-label")}]\n` : "";
  if (el.matches("input, textarea")) return el.value && el.type !== "range" ? ` [the learner typed: ${el.value}] ` : "";
  if (el.matches("button, script, style, [aria-hidden=true], .step-at, .code-status")) return "";
  if (el.matches(".cm-content")) return `\n${[...el.children].map((l) => l.textContent).join("\n")}\n`;
  if (el.matches("pre")) return `\n${el.textContent}\n`;
  const inner = [...el.childNodes].map(text).join("");
  if (el.matches("dt, th, .keep strong")) return `\n${inner}: `;
  if (el.matches("td")) return `${inner} | `;
  return el.matches("p, div, li, dd, tr, h1, h2, h3, h4, figure, figcaption, aside, pre, ul, ol, dl, table, small, label") ? `\n${inner}\n` : inner;
}

export const read = (el) => (el ? clean(text(el)) : "");

/** Splits the open topic at its headings, and says which parts are in view at this moment. */
export function see(doc) {
  const open = doc.querySelector("article > section[id]:not([hidden])");
  if (!open) return null;
  const parts = [], height = doc.defaultView.innerHeight;
  for (const el of open.children) {
    if (el.matches("h2, .step-at")) continue;
    if (el.matches("h3") || !parts.length) parts.push({ name: el.matches("h3") ? clean(el.textContent) : "Start of the topic", text: "", seen: 0 });
    const part = parts.at(-1), r = el.getBoundingClientRect();
    part.seen += Math.max(0, Math.min(r.bottom, height) - Math.max(r.top, 0));
    if (!el.matches("h3")) part.text = clean(`${part.text}\n${text(el)}`);
  }
  const marked = doc.defaultView.getSelection()?.toString().trim().slice(0, 600) ?? "";
  return { lesson: doc.title.split(/ [|·–—-] /)[0], topic: clean(open.querySelector("h2")?.textContent ?? ""), parts: parts.filter((p) => p.text), marked };
}

const small = new Set("the and for are was what why how does this that with from you your can not have has is it in of to a an i me my do so on or be as at by if then explain tell mean means please about".split(" "));
const words = (s) => (s.toLowerCase().match(/[a-z0-9]+/g) ?? []).filter((w) => !small.has(w)).map((w) => (w.length > 4 ? w.replace(/(ing|ed|es|s)$/, "") : w));

/** Chooses the parts that fit into `room` tokens: first what the question is about and what is in view, in the order of the page. */
export function choose(screen, question, room) {
  const ask = new Set(words(question)), most = Math.max(1, ...screen.parts.map((p) => p.seen));
  const ranked = screen.parts.map((p, at) => {
    const has = new Set(words(`${p.name} ${p.text}`)), head = new Set(words(p.name));
    const hits = [...ask].filter((w) => has.has(w)).length + [...ask].filter((w) => head.has(w)).length;
    return { ...p, at, score: (ask.size ? hits / ask.size : 0) + 0.8 * (p.seen / most) };
  }).sort((a, b) => b.score - a.score || a.at - b.at);
  const used = [];
  for (const p of ranked) {
    const left = room - used.reduce((s, u) => s + tokens(u.name + u.text) + 6, 0), size = tokens(p.name + p.text) + 6;
    if (size <= left) used.push(p);
    // A long part is cut only if there is space for something useful.
    else if (left > 150) used.push({ ...p, text: `${p.text.slice(0, Math.floor((left - 20) * 3.2))} …`, cut: true });
  }
  used.sort((a, b) => a.at - b.at);
  return { used, all: screen.parts.length, text: used.map((p) => `## ${p.name}${p.seen > 0.5 * most ? " (in view now)" : ""}\n${p.text}`).join("\n\n") };
}
