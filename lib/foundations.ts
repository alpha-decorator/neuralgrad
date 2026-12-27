/** The outline of Section 2. Math and Code are separate tracks. */
import { algebra, algebraDeep } from "./algebra";
import { calculus, calculusDeep } from "./calculus";
import type { Lesson } from "./course";
import { math as mathLessons } from "./math";
import { matplotlib } from "./matplotlib";
import { numpy } from "./numpy";
import { pandas } from "./pandas";
import { python } from "./python";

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
  { name: "Descriptive statistics", about: "Describing the data you have.", levels: mathLevels([
    u("Data and its types", "Descriptive and inferential", "Numeric, ordinal and categorical", "Frequency"),
    u("Center", "Mean", "Median", "Mode"),
    u("Position", "Quartiles", "Percentiles"),
    u("Spread", "Range", "Variance", "Standard deviation", "IQR", "Outliers"),
    u("Two categories", "Contingency tables", "Relative frequency"),
    u("Two numbers", "Scatterplot", "Covariance", "Correlation", "Correlation is not causation"),
  ], [
    u("A number and a category", "Point-biserial correlation"),
  ]) },
  { name: "Probability", about: "Reasoning when you can’t be sure.", levels: mathLevels([
    u("Events", "Sample space", "Basic rules"),
    u("Conditional probability", "Multiplication rule", "Independence", "Law of total probability", "Bayes’ theorem"),
    u("Random variables", "Discrete and continuous", "PMF and PDF", "CDF"),
    u("Expectation and variance", "Long-run average", "Spread around it"),
    u("Common distributions", "Bernoulli", "Binomial", "Uniform", "Normal"),
    u("Several random variables", "Joint", "Marginal", "Conditional", "Covariance"),
    u("Estimation", "Maximum likelihood"),
    u("Information", "Entropy", "Cross-entropy", "KL divergence"),
  ], [
    u("More distributions", "Poisson", "Exponential"),
    u("Bayesian estimation", "Prior and posterior", "MAP estimation"),
    u("Random processes", "Markov chains", "Transition matrix", "Stationary distribution", "Random walks"),
  ]) },
  { name: "Inferential statistics", about: "From a sample to everyone.", levels: mathLevels([
    u("Sampling", "Population and sample", "Bias", "Law of large numbers"),
    u("Central limit theorem", "Why averages look normal", "Standard error"),
    u("Confidence intervals", "How sure are we?", "Reading them correctly"),
    u("Hypothesis testing", "Null and alternative", "p-value", "Two kinds of error"),
  ], [
    u("Common tests", "z-test", "t-test", "Chi-square test"),
  ]) },
  { name: "Graphs", about: "Points, links and the paths between them.", levels: mathLevels([
    u("What a graph is", "Nodes and edges", "Directed and weighted", "Storing a graph"),
    u("DAGs", "No way back", "Topological sorting"),
  ], [
    u("Walking a graph", "Breadth-first search", "Depth-first search"),
    u("Paths", "Dijkstra", "Bellman-Ford", "A*", "Longest path in a DAG"),
    u("Spanning trees", "Minimum cost", "Kruskal", "Prim"),
  ]) },
];

const code: Part[] = [
  { name: "Python", about: "The language everything else is written in.", levels: levels(done(python), [
    u("Better Python", "Nested comprehensions", "Unpacking", "Lambda functions"),
    u("Classes and objects", "__init__ and self", "Attributes", "Methods"),
    u("Inheritance", "Parent and child classes", "super()", "Overriding a method"),
    u("Special methods", "__len__ and __getitem__", "__call__", "__repr__"),
    u("Building with objects", "Objects inside objects", "When to use a class", "Properties"),
    u("Your own small PyTorch", "A layer", "A model made of layers", "A dataset", "A training loop"),
    u("Modules and packages", "Your own modules", "Installing packages", "Virtual environments"),
    u("Safe code", "Raising errors", "Type hints", "Testing"),
    u("Iterators", "Generators", "Decorators", "Context managers"),
  ]) },
  { name: "NumPy", about: "Fast math on whole arrays.", levels: levels(done(numpy), [
    u("Broadcasting in depth", "Many dimensions", "Common mistakes"),
    u("Copies and views", "Memory", "Speed"),
    u("Linear algebra", "Matrix product", "Solving", "Eigenvalues"),
    u("Random numbers in depth", "Distributions", "Sampling", "Simulation"),
  ]) },
  { name: "Pandas", about: "Tables of real data.", levels: levels(done(pandas), [
    u("Joining in depth", "Several keys", "Repeated keys", "Checking a merge"),
    u("Reshaping", "Pivot", "Melt"),
    u("Messy data", "Types", "Duplicates", "Text"),
    u("Dates", "Parsing", "Resampling", "Rolling windows"),
    u("Advanced grouping", "Aggregate", "Transform"),
  ]) },
  { name: "Matplotlib", about: "Seeing what the data says.", levels: levels(done(matplotlib), [
    u("Figures and axes", "Uneven layouts", "Charts inside charts"),
    u("Showing spread", "Violin plot", "Error bars", "Contour lines"),
    u("Your own style", "Annotations", "Ticks", "Themes"),
  ]) },
];

/** The lessons that can be opened. */
export const written = (tracks: Track[]) => tracks.flatMap((t) => t.parts.flatMap((p) => [...(p.lessons ?? []), ...(p.levels ?? []).flatMap((l) => l.lessons)])).flatMap((x) => x.lesson ?? []);

export const foundations: Track[] = [
  { name: "Math", about: "The ideas behind every model.", parts: math },
  { name: "Code", about: "Learn enough to move on, and come back for the rest.", parts: code },
];
