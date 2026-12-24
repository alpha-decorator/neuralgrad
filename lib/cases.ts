import { OUTLIER, sets } from "./data";
import { at, groupLines, ols, quadratic, rmse, theilSen, type Pt } from "./stats";

export type Fit = {
  /** What gets drawn. More than one for separate groups. */
  lines: ((x: number) => number)[];
  /** Miss for one house, in whatever units make this fit's errors comparable. */
  miss: (p: Pt) => number;
  /** Half-width of the range that should hold about 95% of houses. */
  band?: (x: number) => number;
};

export type Case = {
  id: keyof typeof sets; tab: string; intro: string; question: string; options: string[]; right: number;
  verdict: string; why: string[]; leftovers: string;
  fix?: { label: string; text: string; fit: (pts: Pt[]) => Fit };
  band?: boolean; drag?: number; y: [number, number]; yt: number[];
};

export const straight = (pts: Pt[], band = false): Fit => {
  const l = ols(pts), sd = rmse(pts, l);
  return { lines: [(x) => at(l, x)], miss: (p) => p.y - at(l, p.x), band: band ? () => 2 * sd : undefined };
};

const usual = { y: [0, 600] as [number, number], yt: [0, 200, 400, 600] };

export const cases: Case[] = [
  {
    id: "clean", tab: "Well-behaved", ...usual,
    intro: "Prices rise steadily with size, with a little random noise.",
    question: "How will a straight line do here?",
    options: ["It fits well", "It misses a pattern"], right: 0,
    verdict: "This is what a line is made for.",
    why: ["The trend is straight, the noise is about the same everywhere, and no single house is in charge. You can trust the slope, and predictions inside this range of sizes."],
    leftovers: "No shape on the left, one hump on the right. Nothing useful is left for the line to find.",
  },
  {
    id: "outlier", tab: "One outlier", ...usual, drag: OUTLIER,
    intro: "The same houses, but one very large home sold for almost nothing.",
    question: "What will one odd house out of 44 do to the line?",
    options: ["Almost nothing", "Pull the line toward it"], right: 1,
    verdict: "One house bends the answer for the other 43.",
    why: ["Errors are squared, so a miss 5 times bigger counts 25 times more. The line gives up a little accuracy everywhere to please one house.", "Drag the orange house. At the far end it tilts the line. Near the middle it mostly just shifts it up or down."],
    leftovers: "One point sits far away from all the rest. Look for that before you trust a slope.",
    fix: { label: "Use a robust line", text: "First ask why the point is odd: a typing error, or a real sale? If you keep it, a robust method such as Theil–Sen takes the median slope between pairs of houses, so one stranger can’t take over.",
      fit: (pts) => { const l = theilSen(pts); return { lines: [(x) => at(l, x)], miss: (p) => p.y - at(l, p.x) }; } },
  },
  {
    id: "curve", tab: "A curve", ...usual,
    intro: "In this town, extra space matters less and less as houses get bigger.",
    question: "Where will a straight line go wrong?",
    options: ["It misses at random", "Too high at both ends, too low in the middle"], right: 1,
    verdict: "The line is wrong in a predictable way.",
    why: ["It guesses too high for small and large houses, and too low in between. More data won’t help, because the shape itself is wrong. This is called underfitting."],
    leftovers: "The misses form an arch. A pattern here means the model left something behind.",
    fix: { label: "Let it bend", text: "Add size² as a second input. The curve is still linear regression: “linear” refers to how the weights are combined, not to the shape you see.",
      fit: (pts) => { const f = quadratic(pts); return { lines: [f], miss: (p) => p.y - f(p.x) }; } },
  },
  {
    id: "groups", tab: "Two hidden groups", ...usual,
    intro: "City and village sales ended up in one spreadsheet, and nobody labeled them.",
    question: "Where will the best line run?",
    options: ["Through the larger group", "Through the gap between them"], right: 1,
    verdict: "The line describes a house that doesn’t exist.",
    why: ["It runs through the empty space, too low for the city and too high for the village. The average miss hides this completely.", "Two clumps in the sizes alone would be fine. Two clumps in the misses are the warning."],
    leftovers: "Two humps on the right. That is bimodal data telling you an input is missing.",
    fix: { label: "Tell the groups apart", text: "Add location as an input. Both groups share a price per square foot, but each gets its own starting price.",
      fit: (pts) => { const l = groupLines(pts); return { lines: l.map((q) => (x: number) => at(q, x)), miss: (p) => p.y - at(l[p.g ?? 0], p.x) }; } },
  },
  {
    id: "skew", tab: "Skewed prices", ...usual,
    intro: "Most homes are ordinary. A few sell for far more than their size suggests.",
    question: "Compared with a typical home, the line will sit",
    options: ["Right on it", "Too high"], right: 1,
    verdict: "A few luxury homes lift the line for everyone.",
    why: ["Least squares aims for the average, and a long tail of high prices pulls the average up. More houses end up below the line than above it."],
    leftovers: "A long tail to the right. These misses are right-skewed; left-skewed data has the tail on the other side.",
    fix: { label: "Fit log(price)", text: "On a log scale, going from $100k to $200k counts the same as $200k to $400k, so the tail shrinks. Converted back to dollars, the curve follows the typical home, not the average one.",
      fit: (pts) => { const l = ols(pts.map((p) => ({ x: p.x, y: Math.log(p.y) }))); return { lines: [(x) => Math.exp(at(l, x))], miss: (p) => Math.log(p.y) - at(l, p.x) }; } },
  },
  {
    id: "spread", tab: "Uneven spread", y: [0, 900], yt: [0, 300, 600, 900], band: true,
    intro: "Small houses have similar prices. Large ones could sell for almost anything.",
    question: "What will go wrong?",
    options: ["The line’s direction", "How sure we are about each prediction"], right: 1,
    verdict: "The line is reasonable. Its confidence isn’t.",
    why: ["The shaded range should hold about 95% of houses. It is the same width everywhere, so it is far too cautious for small houses and too confident for large ones. The name for this is heteroscedasticity."],
    leftovers: "The misses fan out from left to right.",
    fix: { label: "Let the range grow", text: "Weighted least squares trusts the steady small houses more, and the range widens with size.",
      fit: (pts) => {
        const l = ols(pts, (p) => 1 / (p.x * p.x)), miss = (p: Pt) => (p.y - at(l, p.x)) / p.x;
        const k = Math.sqrt(pts.reduce((s, p) => s + miss(p) ** 2, 0) / pts.length);
        return { lines: [(x) => at(l, x)], miss, band: (x) => 2 * k * x };
      } },
  },
];
