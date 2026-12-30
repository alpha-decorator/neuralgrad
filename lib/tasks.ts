import { exercises as algebraExercises } from "./algebra-exercises.ts";
import { problems as algebraProblems } from "./algebra-problems.ts";
import { exercises as calculusExercises } from "./calculus-exercises.ts";
import { problems as calculusProblems } from "./calculus-problems.ts";
import { exercises as graphExercises } from "./graphs-exercises.ts";
import { problems as graphProblems } from "./graphs-problems.ts";
import { exercises as inferenceExercises } from "./inference-exercises.ts";
import { problems as inferenceProblems } from "./inference-problems.ts";
import { exercises as mathExercises } from "./math-exercises.ts";
import { problems as mathProblems } from "./math-problems.ts";
import { plt } from "./matplotlib-code.ts";
import { pltx } from "./matplotlib-deep-code.ts";
import { aims } from "./numpy-aims.ts";
import { np } from "./numpy-code.ts";
import { nd } from "./numpy-deep-code.ts";
import { pd } from "./pandas-code.ts";
import { pdx } from "./pandas-deep-code.ts";
import { exercises as probabilityExercises } from "./probability-exercises.ts";
import { problems as probabilityProblems } from "./probability-problems.ts";
import { code } from "./python-code.ts";
import { deep } from "./python-deep-code.ts";
import { exercises as statisticsExercises } from "./statistics-exercises.ts";
import { problems as statisticsProblems } from "./statistics-problems.ts";

// Only for the server, because these files hold every exercise of the course. A page gets the ids alone.
type Sums = Record<string, { id: string }[]>;
const math = (...sets: Sums[]) => sets.flatMap((s) => Object.values(s).flat()).map((p) => `math-${p.id}`);

/** Which exercises and samples belong to a subject (the names are those of the outline), so that the account can count and clear one subject. A new subject needs a line here. */
const list: Record<string, string[]> = {
  "Basic math": math(mathExercises, mathProblems), "Linear algebra": math(algebraExercises, algebraProblems), "Calculus and optimization": math(calculusExercises, calculusProblems),
  "Descriptive statistics": math(statisticsExercises, statisticsProblems), Probability: math(probabilityExercises, probabilityProblems), "Inferential statistics": math(inferenceExercises, inferenceProblems), Graphs: math(graphExercises, graphProblems),
  Python: Object.keys({ ...code, ...deep }), NumPy: [...Object.keys({ ...np, ...nd }), ...Object.entries(aims).flatMap(([k, a]) => a.map((_, i) => `np-aim-${k}-${i}`))], Pandas: Object.keys({ ...pd, ...pdx }), Matplotlib: Object.keys({ ...plt, ...pltx }),
};
/** One string for each subject, with spaces between the ids. */
export const tasks: Record<string, string> = Object.fromEntries(Object.entries(list).map(([k, ids]) => [k, ids.join(" ")]));
