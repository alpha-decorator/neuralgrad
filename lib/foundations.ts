/** The outline of Section 2. Math and Code are separate tracks. */
import type { Lesson } from "./course";
import { math as mathLessons } from "./math";
import { matplotlib } from "./matplotlib";
import { numpy } from "./numpy";
import { pandas } from "./pandas";
import { python } from "./python";

/** `lesson` is set once it is written. */
export type Unit = { name: string; topics: string[]; lesson?: Lesson };
export type Level = { name: string; about: string; lessons: Unit[] };
/** A math part has `lessons`, with rarely used theory in `optional`. A code part has `levels`; one without lessons comes later. */
export type Part = { name: string; about: string; lessons?: Unit[]; optional?: Unit[]; levels?: Level[] };
export type Track = { name: string; about: string; parts: Part[] };

const u = (name: string, ...topics: string[]): Unit => ({ name, topics });
const levels = (move: Unit[], deep: Unit[]): Level[] => [
  { name: "Move on", about: "Just enough for the next part.", lessons: move },
  { name: "Deep dive", about: "What a junior developer uses at work.", lessons: deep },
  { name: "Expert", about: "For those who want to know it all.", lessons: [] },
];

/** Written lessons as units of the outline. Their exercises pages aren’t topics of their own. */
const done = (lessons: Lesson[]) => lessons.map((l): Unit => ({ name: l.name, topics: l.topics.filter((t) => t.id !== "check").map((t) => t.name), lesson: l }));

const math: Part[] = [
  { name: "Basic math", about: "Skip it if you know your high school math.", lessons: [
    u("Functions", "What a function is", "Types of functions", "Exponentials and logs"),
    u("Sets and sums", "Set theory", "Reading Σ notation"),
    u("Coordinates and angles", "Coordinate systems", "Sine, cosine and tangent"),
    u("Counting", "Permutations", "Combinations"),
    u("Derivatives", "Rate of change", "Rules", "Applications"),
    u("Integrals", "Adding up small pieces", "Area under a curve"),
    u("Vectors", "Size and direction", "Adding and scaling"),
    u("Matrices and determinants", "Matrix operations", "Determinant", "Inverse"),
    ...mathLessons.map((l): Unit => ({ name: l.name, topics: l.topics.map((t) => t.name), lesson: l })),
  ] },
  { name: "Linear algebra", about: "What vectors and matrices do to space.", lessons: [
    u("Systems of equations", "Rows and columns", "Elimination"),
    u("Vector spaces", "Span", "Linear independence", "Basis"),
    u("Linear transformations", "A matrix as a movement of the plane", "Combining transformations"),
    u("Rank and nullity", "What they mean in the picture", "Ways to find them"),
    u("Inner products and norms", "Dot product", "Length and distance", "Angle"),
    u("Orthogonality", "Orthonormal vectors", "Projections", "Gram-Schmidt process", "Rotations"),
    u("Equivalent and similar matrices", "Change of basis", "What stays the same"),
    u("Eigenvalues and eigenvectors", "Directions that do not turn", "Diagonalization"),
    u("Singular value decomposition", "Rotate, stretch, rotate", "Keeping the important part"),
  ] },
  { name: "Calculus and optimization", about: "How a model finds the way down.", lessons: [
    u("Functions of many variables", "Surfaces and contours", "Partial derivatives"),
    u("Gradient", "Directional derivatives", "Tangent planes", "Steepest ascent and descent"),
    u("Chain rule", "One variable", "Many variables", "Jacobian"),
    u("Critical points", "Minimum, maximum and saddle", "Hessian matrix", "Convexity"),
    u("Gradient descent", "The idea in pictures", "The math", "Learning rate", "Drawbacks"),
    u("Better optimizers", "Momentum", "NAG", "Adagrad"),
  ], optional: [u("Divergence and curl", "What they mean", "The math in pictures")] },
  { name: "Descriptive statistics", about: "Describing the data you have.", lessons: [
    u("Data and its types", "Descriptive and inferential", "Numeric, ordinal and categorical", "Frequency"),
    u("Center", "Mean", "Median", "Mode"),
    u("Position", "Quartiles", "Percentiles"),
    u("Spread", "Range", "Variance", "Standard deviation", "IQR", "Outliers"),
    u("Two categories", "Contingency tables", "Relative frequency"),
    u("Two numbers", "Scatterplot", "Covariance", "Correlation", "Correlation is not causation"),
    u("A number and a category", "Point-biserial correlation"),
  ] },
  { name: "Probability", about: "Reasoning when you can’t be sure.", lessons: [
    u("Events", "Sample space", "Basic rules"),
    u("Conditional probability", "Multiplication rule", "Independence", "Law of total probability", "Bayes’ theorem"),
    u("Random variables", "Discrete and continuous", "PMF and PDF", "CDF"),
    u("Expectation and variance", "Long-run average", "Spread around it"),
    u("Discrete distributions", "Bernoulli", "Binomial", "Poisson"),
    u("Continuous distributions", "Uniform", "Normal", "Exponential"),
    u("Several random variables", "Joint", "Marginal", "Conditional", "Covariance"),
    u("Estimation", "Maximum likelihood", "Bayesian estimation"),
    u("Information", "Entropy", "Cross-entropy", "KL divergence"),
  ] },
  { name: "Inferential statistics", about: "From a sample to everyone.", lessons: [
    u("Sampling", "Population and sample", "Bias", "Law of large numbers"),
    u("Central limit theorem", "Why averages look normal", "Standard error"),
    u("Confidence intervals", "How sure are we?", "Reading them correctly"),
    u("Hypothesis testing", "Null and alternative", "p-value", "Two kinds of error"),
    u("Common tests", "z-test", "t-test", "Chi-square test"),
  ] },
  { name: "Graphs", about: "Points, links and the paths between them.", lessons: [
    u("What a graph is", "Nodes and edges", "Directed and weighted", "Storing a graph"),
    u("Walking a graph", "Breadth-first search", "Depth-first search"),
    u("DAGs", "No way back", "Topological sorting", "Longest path"),
  ], optional: [
    u("Shortest paths", "Dijkstra", "Bellman-Ford", "A*"),
    u("Spanning trees", "Minimum cost", "Kruskal", "Prim"),
  ] },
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
