/** The small part of Markdown that the tutor writes, as blocks of HTML. Everything is escaped first. `tex` turns LaTeX into HTML once KaTeX is here. */
export type Tex = (latex: string, block: boolean) => string;
const esc = (s: string) => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]!);

/** While a text is still being written, its last formula or bold word may be half there. Hold it back, so that nothing flickers. */
export function settle(s: string): string {
  if ((s.match(/```/g)?.length ?? 0) % 2) return s;
  const tail = s.lastIndexOf("\n") + 1, line = s.slice(tail);
  if ((s.match(/\$\$/g)?.length ?? 0) % 2) return s.slice(0, s.lastIndexOf("$$"));
  if ((line.replace(/\$\$/g, "").match(/\$/g)?.length ?? 0) % 2) return s.slice(0, s.lastIndexOf("$"));
  if ((line.match(/`/g)?.length ?? 0) % 2) return s.slice(0, s.lastIndexOf("`"));
  return (line.match(/\*\*/g)?.length ?? 0) % 2 ? `${s.replace(/\*+$/, "")}**` : s.replace(/\*$/, "");
}

export function rich(md: string, tex?: Tex): string[] {
  const kept: string[] = [], keep = (h: string) => `\u0001${kept.push(h) - 1}\u0002`;
  const math = (t: string, block: boolean) => keep(tex ? tex(t.trim(), block) : `<code>${esc(t.trim())}</code>`);
  const s = esc(md.replace(/```\w*\n?([\s\S]*?)(```|$)/g, (_, c) => `\n${keep(`<pre tabindex="0">${esc(c.trimEnd())}</pre>`)}\n`)
    .replace(/`([^`\n]+)`/g, (_, c) => keep(`<code>${esc(c)}</code>`))
    .replace(/\$\$([\s\S]+?)\$\$|\\\[([\s\S]+?)\\\]/g, (_, a, b) => `\n${math(a ?? b, true)}\n`)
    .replace(/\$([^$\n]+)\$|\\\((.+?)\\\)/g, (_, a, b) => math(a ?? b, false))).replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
  const blocks: { tag: string; html: string }[] = [];
  for (const line of s.split("\n")) {
    if (!line.trim()) continue;
    const m = line.match(/^\s*(?:([-*•])|\d+[.)])\s+(.*)/), tag = m ? (m[1] ? "ul" : "ol") : "p", last = blocks[blocks.length - 1];
    if (!m) blocks.push({ tag, html: line.replace(/^#+\s*/, "") });
    else if (last?.tag === tag) last.html += `<li>${m[2]}</li>`;
    else blocks.push({ tag, html: `<li>${m[2]}</li>` });
  }
  return blocks.map((b) => (/^\s*\u0001\d+\u0002\s*$/.test(b.html) ? b.html : `<${b.tag}>${b.html}</${b.tag}>`).replace(/\u0001(\d+)\u0002/g, (_, n) => kept[n]));
}
