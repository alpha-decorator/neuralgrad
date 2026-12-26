import { autocompletion, closeBrackets, closeBracketsKeymap, completionKeymap } from "@codemirror/autocomplete";
import { defaultKeymap, history, historyKeymap, indentWithTab } from "@codemirror/commands";
import { python } from "@codemirror/lang-python";
import { bracketMatching, foldGutter, foldKeymap, HighlightStyle, indentOnInput, indentUnit, syntaxHighlighting } from "@codemirror/language";
import { EditorState, StateEffect, StateField } from "@codemirror/state";
import { Decoration, EditorView, highlightActiveLine, highlightActiveLineGutter, highlightSpecialChars, keymap, lineNumbers, type DecorationSet } from "@codemirror/view";
import { tags as t } from "@lezer/highlight";

// The colors are variables in globals.css, so the editor follows the theme by itself.
const look = HighlightStyle.define([
  { tag: [t.keyword, t.operatorKeyword, t.controlKeyword, t.definitionKeyword, t.moduleKeyword], color: "var(--g3)" },
  { tag: [t.string, t.special(t.string)], color: "var(--g2)" },
  { tag: [t.number, t.bool, t.null], color: "var(--g1)" },
  { tag: [t.function(t.variableName), t.function(t.definition(t.variableName))], color: "var(--g0)" },
  { tag: [t.self, t.className, t.definition(t.className)], color: "var(--g4)" },
  { tag: t.comment, fontStyle: "italic", color: "var(--soft)" },
]);

type Mark = { line: number; kind: "bad" | "now" } | null;
const setMark = StateEffect.define<Mark>();
const marks = StateField.define<DecorationSet>({
  create: () => Decoration.none,
  update(old, tr) {
    for (const e of tr.effects) if (e.is(setMark)) {
      const m = e.value;
      return m && m.line >= 1 && m.line <= tr.state.doc.lines ? Decoration.set([Decoration.line({ class: `line-${m.kind}` }).range(tr.state.doc.line(m.line).from)]) : Decoration.none;
    }
    return tr.docChanged ? Decoration.none : old;
  },
  provide: (f) => EditorView.decorations.from(f),
});

export type Editor = { set: (text: string) => void; mark: (m: Mark) => void; end: () => void };

export function open(parent: HTMLElement, text: string, label: string, on: { change: (text: string) => void; run: () => void; /** Shift and Ctrl Enter. */ test?: () => void; at?: (line: number, column: number) => void }): Editor {
  const view = new EditorView({
    parent,
    state: EditorState.create({
      doc: text,
      extensions: [
        lineNumbers(), foldGutter(), highlightActiveLineGutter(), highlightSpecialChars(), history(), bracketMatching(), closeBrackets(), autocompletion({ icons: false }), indentOnInput(), highlightActiveLine(), indentUnit.of("    "), python(), syntaxHighlighting(look), marks,
        keymap.of([{ key: "Shift-Mod-Enter", run: () => { (on.test ?? on.run)(); return true; } }, { key: "Mod-Enter", run: () => { on.run(); return true; } }, ...completionKeymap, ...closeBracketsKeymap, ...defaultKeymap, ...historyKeymap, ...foldKeymap, indentWithTab]),
        EditorView.contentAttributes.of({ "aria-label": label, autocapitalize: "off", autocorrect: "off", spellcheck: "false" }),
        EditorView.updateListener.of((u) => { if (u.docChanged) on.change(u.state.doc.toString()); if (u.docChanged || u.selectionSet) { const p = u.state.selection.main.head, l = u.state.doc.lineAt(p); on.at?.(l.number, p - l.from + 1); } }),
      ],
    }),
  });
  return {
    set: (s) => view.dispatch({ changes: { from: 0, to: view.state.doc.length, insert: s } }),
    mark: (m) => view.dispatch({ effects: setMark.of(m) }),
    end: () => view.destroy(),
  };
}
