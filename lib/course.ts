export type Lesson = { name: string; short: string; about: string; href: string; /** What the learner can do after the lesson. */ goals?: string[]; topics: { id: string; name: string; /** What to remember from it. */ keep?: string; /** The question that leads to the next topic. */ then?: string }[] };
import { algebra, algebraDeep } from "./algebra";
import { calculus, calculusDeep } from "./calculus";
import { foundations, type Track } from "./foundations";
import { math } from "./math";
import { matplotlib, matplotlibDeep } from "./matplotlib";
import { numpy, numpyDeep } from "./numpy";
import { pandas, pandasDeep } from "./pandas";
import { python, pythonDeep } from "./python";
import { statistics, statisticsDeep } from "./statistics";
import { probability, probabilityDeep } from "./probability";
import { inference, inferenceDeep } from "./inference";
import { graphs, graphsDeep } from "./graphs";

/** `tracks` is the outline of a section whose lessons are not written yet. */
export type Section = { id: string; name: string; intro: string; lessons: Lesson[]; tracks?: Track[] };

/** Section 1. The topics are also the contents list and the headings of each page. */
export const basics: Lesson[] = [
  { name: "What machine learning is", short: "What ML is", href: "/basics/what-is-ml", about: "From ordinary algorithms to programs that learn, and the people who got us there.", topics: [
    { id: "algorithm", name: "What is an algorithm?", keep: "An algorithm is a list of exact steps from an input to an output.", then: "So where do step-by-step recipes do best?" },
    { id: "strengths", name: "Where traditional algorithms did great", keep: "If you can write down every step, write an ordinary program.", then: "Is there anything they can’t do? A five-year-old can show you." },
    { id: "limits", name: "Where they fail", keep: "When you can’t explain the rule, collect examples instead.", then: "What if the computer could find the rule by itself?" },
    { id: "learning", name: "What is an ML algorithm?", keep: "An ML algorithm finds the rule by making its mistakes smaller.", then: "Who thought of this first? The story starts 1,200 years ago." },
    { id: "history", name: "A brief history", keep: "The idea dates from the 1950s. Enough data and fast computers came much later.", then: "So what really separates the two ways of working?" },
    { id: "difference", name: "How ML is different", keep: "Traditional: rules in, answers out. Machine learning: answers in, rules out.", then: "Is learning always the better choice, then?" },
    { id: "benefits", name: "Benefits and limits", keep: "A model is only as good, and as fair, as its examples.", then: "You know what learning is. Now watch a machine predict its first number." },
  ] },
  { name: "Regression", short: "Regression", href: "/basics/regression", about: "Predicting a number: prices, temperatures, demand.", topics: [
    { id: "idea", name: "The idea", keep: "Regression predicts a number from past examples.", then: "Land is only one example. Who else asks “how much?”" },
    { id: "cases", name: "Real-world cases", keep: "If the answer is an amount, it is a regression problem.", then: "These rules were made up. How does a machine find a real one?" },
    { id: "line", name: "How it finds the line", keep: "Training means moving the line until the misses are as small as they get.", then: "But what if the pattern isn’t a straight line?" },
    { id: "algorithms", name: "Algorithms for regression", keep: "Judge a model by data it hasn’t seen.", then: "Could you spot a regression problem on your own?" },
    { id: "check", name: "Check yourself" },
  ] },
  { name: "Classification", short: "Classification", href: "/basics/classification", about: "Choosing a category: spam or not, healthy or ill, which species.", topics: [
    { id: "idea", name: "Why we need it", keep: "Clustering finds the groups. Classification puts new cases into them.", then: "Where does this happen in everyday life?" },
    { id: "cases", name: "Real-world cases", keep: "The model scores every category, and the highest score wins.", then: "So how does a model choose between two groups?" },
    { id: "decide", name: "How it decides", keep: "Similar cases usually belong together.", then: "And when it decides wrong, who pays for it?" },
    { id: "mistakes", name: "Two kinds of mistake", keep: "Decide which mistake costs more, then choose where to cut.", then: "Would a different algorithm make fewer mistakes?" },
    { id: "algorithms", name: "Algorithms for classification", keep: "Choose the simplest border that still fits new data.", then: "Can you now tell the two kinds of problem apart?" },
    { id: "check", name: "Check yourself" },
  ] },
];

/** A book is a run of lessons that lead into each other, and the place to return to after the last one. */
export const books = { basics: { lessons: basics, home: "/#curriculum" }, python: { lessons: python, home: "/#foundations" }, pythonDeep: { lessons: pythonDeep, home: "/#foundations" }, numpy: { lessons: numpy, home: "/#foundations" }, numpyDeep: { lessons: numpyDeep, home: "/#foundations" }, pandas: { lessons: pandas, home: "/#foundations" }, pandasDeep: { lessons: pandasDeep, home: "/#foundations" }, matplotlib: { lessons: matplotlib, home: "/#foundations" }, matplotlibDeep: { lessons: matplotlibDeep, home: "/#foundations" }, math: { lessons: math, home: "/#foundations" }, algebra: { lessons: algebra, home: "/#foundations" }, algebraDeep: { lessons: algebraDeep, home: "/#foundations" }, calculus: { lessons: calculus, home: "/#foundations" }, calculusDeep: { lessons: calculusDeep, home: "/#foundations" }, statistics: { lessons: statistics, home: "/#foundations" }, statisticsDeep: { lessons: statisticsDeep, home: "/#foundations" }, probability: { lessons: probability, home: "/#foundations" }, probabilityDeep: { lessons: probabilityDeep, home: "/#foundations" }, inference: { lessons: inference, home: "/#foundations" }, inferenceDeep: { lessons: inferenceDeep, home: "/#foundations" }, graphs: { lessons: graphs, home: "/#foundations" }, graphsDeep: { lessons: graphsDeep, home: "/#foundations" } };
export type Book = keyof typeof books;

export const sections: Section[] = [
  { id: "basics", name: "Basics of AI and ML", intro: "What an algorithm is, why some problems need machine learning, and the two kinds of prediction behind most of it.", lessons: basics },
  { id: "foundations", name: "Pre-ML foundations", intro: "The math and the code that machine learning is built on.", lessons: [], tracks: foundations },
  { id: "algorithms", name: "ML algorithms and workflows", intro: "", lessons: [] },
  { id: "deep-learning", name: "Deep learning", intro: "", lessons: [] },
];
