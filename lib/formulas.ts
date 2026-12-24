import katex from "katex";

// Rendered to plain HTML at build time, so visitors never download the formula library.
const tex = (s: string, displayMode = false) =>
  katex.renderToString(s, { displayMode, throwOnError: true, strict: false, trust: ({ command }) => command === "\\htmlClass" });

const hat = "\\htmlClass{c-line}{\\hat{y}_i}";
const big = (s: string) => tex(s, true);

export const formulas = {
  line: big("\\htmlClass{c-line}{\\hat{y}} = b + m\\,x"),
  residual: big("\\htmlClass{c-miss}{e_i} = y_i - \\htmlClass{c-line}{\\hat{y}_i}"),
  best: big("m = \\frac{\\sum (x_i-\\bar{x})(y_i-\\bar{y})}{\\sum (x_i-\\bar{x})^2} \\qquad b = \\bar{y} - m\\,\\bar{x}"),
  // The loss formula in pieces, so each one can be tapped.
  L: tex("\\displaystyle L ="), mean: tex("\\displaystyle \\frac{1}{n}"), sum: tex("\\displaystyle \\sum_{i=1}^{n}"),
  y: tex("y_i"), yhat: tex(hat), minus: tex("-"), open: tex("("), close: tex(")"), square: tex("\\vphantom{(}^{2}"),
  // What-if datasets: the idea at work, then the fix.
  clean: big("\\hat{y} = b + m\\,x"),
  outlier: big("5^2 = 25 \\times 1^2"),
  outlierFix: big("m = \\operatorname{median}\\left(\\frac{y_j - y_i}{x_j - x_i}\\right)"),
  curveFix: big("\\hat{y} = b + m_1 x + m_2 x^2"),
  groupsFix: big("\\hat{y} = b + m\\,x + c \\cdot \\text{city}"),
  skewFix: big("\\log \\hat{y} = b + m\\,x"),
  spreadFix: big("\\min \\sum \\frac{1}{x_i^2}\\,(y_i - \\hat{y}_i)^2"),
};
export type Formulas = typeof formulas;
