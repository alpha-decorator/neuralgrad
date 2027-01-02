export type Lesson = { name: string; short: string; about: string; href: string; /** What the learner can do after the lesson. */ goals?: string[]; topics: { id: string; name: string; /** What to remember from it. */ keep?: string; /** The question that leads to the next topic. */ then?: string }[] };
import { algebra, algebraDeep } from "./algebra.ts";
import { calculus, calculusDeep } from "./calculus.ts";
import { foundations, written, type Track } from "./foundations.ts";
import { math } from "./math.ts";
import { matplotlib, matplotlibDeep } from "./matplotlib.ts";
import { numpy, numpyDeep } from "./numpy.ts";
import { pandas, pandasDeep } from "./pandas.ts";
import { python, pythonDeep } from "./python.ts";
import { statistics, statisticsDeep } from "./statistics.ts";
import { probability, probabilityDeep } from "./probability.ts";
import { inference, inferenceDeep } from "./inference.ts";
import { graphs, graphsDeep } from "./graphs.ts";

/** live: it can be opened. next: being built now. soon: everything else. */
export type Status = "live" | "next" | "soon";
/** `intro` is the one line under the name. `lessons` are its lessons, or `tracks` its outline if it has parts. */
export type Section = { id: string; name: string; intro: string; status: Status; lessons: Lesson[]; tracks?: Track[] };
/** A page outside the sections. `href` is set once the page exists. */
export type Extra = { id: string; name: string; status: Status; href?: string };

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
export const books = { basics: { lessons: basics, home: "/curriculum" }, python: { lessons: python, home: "/curriculum#foundations" }, pythonDeep: { lessons: pythonDeep, home: "/curriculum#foundations" }, numpy: { lessons: numpy, home: "/curriculum#foundations" }, numpyDeep: { lessons: numpyDeep, home: "/curriculum#foundations" }, pandas: { lessons: pandas, home: "/curriculum#foundations" }, pandasDeep: { lessons: pandasDeep, home: "/curriculum#foundations" }, matplotlib: { lessons: matplotlib, home: "/curriculum#foundations" }, matplotlibDeep: { lessons: matplotlibDeep, home: "/curriculum#foundations" }, math: { lessons: math, home: "/curriculum#foundations" }, algebra: { lessons: algebra, home: "/curriculum#foundations" }, algebraDeep: { lessons: algebraDeep, home: "/curriculum#foundations" }, calculus: { lessons: calculus, home: "/curriculum#foundations" }, calculusDeep: { lessons: calculusDeep, home: "/curriculum#foundations" }, statistics: { lessons: statistics, home: "/curriculum#foundations" }, statisticsDeep: { lessons: statisticsDeep, home: "/curriculum#foundations" }, probability: { lessons: probability, home: "/curriculum#foundations" }, probabilityDeep: { lessons: probabilityDeep, home: "/curriculum#foundations" }, inference: { lessons: inference, home: "/curriculum#foundations" }, inferenceDeep: { lessons: inferenceDeep, home: "/curriculum#foundations" }, graphs: { lessons: graphs, home: "/curriculum#foundations" }, graphsDeep: { lessons: graphsDeep, home: "/curriculum#foundations" } };
export type Book = keyof typeof books;

/** The whole curriculum, in the order of the home page. The number of a section is its place in it. To open a section, give it lessons and change its `status` to "live". The ids are in links such as /#foundations, so never rename one. */
export const curriculum: { name: string; sections: Section[] }[] = [
  { name: "Start Here", sections: [
    { id: "basics", name: "Basics of AI and ML", intro: "What an algorithm is, why some problems need machine learning, and the two kinds of prediction behind most of it.", status: "live", lessons: basics },
    { id: "foundations", name: "Pre-ML Foundations", intro: "The math and the code that machine learning is built on.", status: "live", lessons: [], tracks: foundations },
  ] },
  { name: "Core Machine Learning", sections: [
    { id: "algorithms", name: "Machine Learning", intro: "Supervised and unsupervised learning, messy data, evaluation, recommendations, time series", status: "soon", lessons: [] },
    { id: "deep-learning", name: "Deep Learning", intro: "From a single neuron to the Transformer, with theory, code and build-it-yourself labs", status: "next", lessons: [] },
    { id: "reinforcement-learning", name: "Reinforcement Learning", intro: "Rewards, Q-learning, policy gradients, PPO", status: "soon", lessons: [] },
  ] },
  { name: "Vision, Voice and Image Generation", sections: [
    { id: "computer-vision", name: "Computer Vision", intro: "Detection, segmentation, vision transformers", status: "soon", lessons: [] },
    { id: "speech", name: "Speech and Voice AI", intro: "Audio basics, speech recognition, text to speech, voice assistants", status: "soon", lessons: [] },
    { id: "generative-models", name: "Generative Models", intro: "Autoencoders, VAEs, GANs, diffusion", status: "soon", lessons: [] },
  ] },
  { name: "Language Models", sections: [
    { id: "llms", name: "Large Language Models", intro: "Tokenization, embeddings, how LLMs work, how they are trained, multimodal models", status: "soon", lessons: [] },
    { id: "fine-tuning", name: "Fine-Tuning LLMs", intro: "Preparing data, LoRA and QLoRA, preference tuning", status: "soon", lessons: [] },
    { id: "compression", name: "Model Compression and Quantization", intro: "Quantization, pruning, distillation, fast inference, on-device models", status: "soon", lessons: [] },
  ] },
  { name: "Build with AI", sections: [
    { id: "prompting", name: "Prompt Engineering and LLM APIs", intro: "Prompt design, structured output, tool calling, streaming", status: "soon", lessons: [] },
    { id: "rag", name: "RAG", intro: "Chunking, embeddings, vector search, reranking", status: "soon", lessons: [] },
    { id: "agents", name: "AI Agents and Context Engineering", intro: "Tools, MCP, memory, and choosing what the model sees", status: "soon", lessons: [] },
    { id: "production", name: "AI in Production", intro: "System design, deployment, monitoring, cost", status: "soon", lessons: [] },
  ] },
  { name: "Test and Trust", sections: [
    { id: "llm-evaluation", name: "LLM Evaluation", intro: "Benchmarks, LLM as a judge, testing RAG and agents", status: "soon", lessons: [] },
    { id: "security", name: "AI Security", intro: "Prompt injection, jailbreaks, data leaks, defences", status: "soon", lessons: [] },
    { id: "safety", name: "AI Safety, Ethics and Policy", intro: "Bias, privacy, explaining models, AI laws", status: "soon", lessons: [] },
  ] },
];
export const sections = curriculum.flatMap((g) => g.sections);

/** Two areas beside the sections, without numbers. A hidden one stays off the site until one of its pages is open. To open a page, set its `href` and change its `status` to "live". */
export const areas: { name: string; hidden?: boolean; pages: Extra[] }[] = [
  { name: "Practice", hidden: true, pages: [
    { id: "projects", name: "Projects", status: "soon" },
    { id: "interview-prep", name: "Interview Prep", status: "soon" },
  ] },
  { name: "Explore", pages: [
    { id: "llm-leaderboard", name: "LLM Leaderboard", status: "soon" },
    { id: "compression-leaderboard", name: "Compression Leaderboard", status: "soon" },
    { id: "papers", name: "Papers Explained", status: "soon" },
    { id: "glossary", name: "Glossary", status: "soon" },
  ] },
];

/** The anchor of a group or an area on /curriculum. */
export const anchor = (name: string) => name.toLowerCase().replace(/[^a-z]+/g, "-");
/** Every lesson of a section that is written. */
export const lessonsOf = (s: Section) => [...s.lessons, ...written(s.tracks ?? [])];
/** Only what has something to show can be opened, whatever its status says. */
export const opens = (x: Section | Extra) => x.status === "live" && ("lessons" in x ? lessonsOf(x).length > 0 : !!x.href);
export const shown = areas.filter((a) => !a.hidden || a.pages.some(opens));
export const label = (x: Section | Extra) => (opens(x) ? "Live" : x.status === "next" ? "Next" : "Coming soon");

const all = [...sections, ...areas.flatMap((a) => a.pages)], names = (xs: (Section | Extra)[]) => xs.map((x) => x.name).join("; ");
/** What the tutor knows about the course, so that it never sends a learner to something that isn’t there. `brief` is for our own small model. It gets worse with long rules, so it is told only when `aboutCourse` says that the question needs it. */
export const outlook = {
  full: `These parts of the course are open: ${names(all.filter(opens))}. These are coming soon and have no lessons or pages yet: ${names(all.filter((x) => !opens(x)))}. If you mention one of them, say that it is coming soon.`,
  brief: `Sections of this course that are open: ${names(sections.filter(opens))}. Sections that are coming soon: ${names(sections.filter((s) => !opens(s)))}. If the learner asks for one of them, say that it is coming soon to this course.`,
};
/** Words that say nothing about one section alone, because lessons use them, too. */
const plain = /^(and|learning|machine|deep|computer|models?|large|language|production|context|policy|evaluation)$/i;
const closed = sections.filter((s) => !opens(s)).map((s) => s.name.toLowerCase());
// Machine learning itself is what the first lesson explains.
const cues = [...closed.flatMap((n) => n.split(/, | and /)).filter((n) => n !== "machine learning"), ...closed.flatMap((n) => n.split(/[ ,]+/)).filter((w) => w.length > 2 && !plain.test(w))].map((w) => w.replace(/s$/, ""));
/** Is a question about the course itself, or about a section that isn’t open yet? */
export const aboutCourse = (q: string) => new RegExp(`\\b(courses?|curriculum|sections?|lessons?|site|website|${cues.join("|")})(s|\\b)`, "i").test(q);
