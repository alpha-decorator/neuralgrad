/** The outline of Section 2. Math and Code are separate tracks. */
import { algebra, algebraDeep } from "./algebra.ts";
import { calculus, calculusDeep } from "./calculus.ts";
import type { Lesson } from "./course";
import { math as mathLessons } from "./math.ts";
import { matplotlib, matplotlibDeep } from "./matplotlib.ts";
import { numpy, numpyDeep } from "./numpy.ts";
import { pandas, pandasDeep } from "./pandas.ts";
import { python, pythonDeep } from "./python.ts";
import { statistics, statisticsDeep } from "./statistics.ts";
import { probability, probabilityDeep } from "./probability.ts";
import { inference, inferenceDeep } from "./inference.ts";
import { graphs, graphsDeep } from "./graphs.ts";

/** `lesson` is set once it is written. */
export type Unit = { name: string; topics: string[]; lesson?: Lesson };
export type Level = { name: string; about: string; lessons: Unit[] };
/** Basic math has only `lessons`. The other parts have `levels`; one without lessons comes later. */
export type Part = { name: string; about: string; lessons?: Unit[]; levels?: Level[] };
export type Track = { name: string; about: string; parts: Part[] };

const u = (name: string, ...topics: string[]): Unit => ({ name, topics });
const levels = (move: Unit[], deep: Unit[]): Level[] => [
  { name: "Move on", about: "Just enough for the next part.", lessons: move },
  { name: "Deep dive", about: "What a junior developer uses at work.", lessons: deep },
  { name: "Expert", about: "For those who want to know it all.", lessons: [] },
];

/** Math has two levels, by how much machine learning needs a topic, and not by how hard it is. Nothing in Move on may depend on Deep dive. */
const mathLevels = (move: Unit[], deep: Unit[]): Level[] => [
  { name: "Move on", about: "What later lessons need.", lessons: move },
  { name: "Deep dive", about: "Very mathematical, or rarely used in ML.", lessons: deep },
];

/** Written lessons as units of the outline. Their exercises pages aren’t topics of their own. */
const done = (lessons: Lesson[]) => lessons.map((l): Unit => ({ name: l.name, topics: l.topics.filter((t) => t.id !== "check").map((t) => t.name), lesson: l }));

const math: Part[] = [
  { name: "Basic math", about: "Skip it if you know your high school math.", lessons: done(mathLessons) },
  { name: "Linear algebra", about: "What vectors and matrices do to space.", levels: mathLevels(done(algebra), done(algebraDeep)) },
  { name: "Calculus and optimization", about: "How a model finds the way down.", levels: mathLevels(done(calculus), done(calculusDeep)) },
  { name: "Descriptive statistics", about: "Describing the data you have.", levels: mathLevels(done(statistics), done(statisticsDeep)) },
  { name: "Probability", about: "Reasoning when you can’t be sure.", levels: mathLevels(done(probability), done(probabilityDeep)) },
  { name: "Inferential statistics", about: "From a sample to everyone.", levels: mathLevels(done(inference), done(inferenceDeep)) },
  { name: "Graphs", about: "Points, links and the paths between them.", levels: mathLevels(done(graphs), done(graphsDeep)) },
];

const code: Part[] = [
  { name: "Python", about: "The language everything else is written in.", levels: levels(done(python), done(pythonDeep)) },
  { name: "NumPy", about: "Fast math on whole arrays.", levels: levels(done(numpy), done(numpyDeep)) },
  { name: "Pandas", about: "Tables of real data.", levels: levels(done(pandas), done(pandasDeep)) },
  { name: "Matplotlib", about: "Seeing what the data says.", levels: levels(done(matplotlib), done(matplotlibDeep)) },
];

/** The lessons that can be opened. */
export const written = (tracks: Track[]) => tracks.flatMap((t) => t.parts.flatMap((p) => [...(p.lessons ?? []), ...(p.levels ?? []).flatMap((l) => l.lessons)])).flatMap((x) => x.lesson ?? []);

export const foundations: Track[] = [
  { name: "Math", about: "The ideas behind every model.", parts: math },
  { name: "Code", about: "Learn enough to move on, and come back for the rest.", parts: code },
];
