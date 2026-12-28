# Lesson guide

How the lessons of NeuralGrad are structured, written and formatted. Read this before writing or changing a lesson, so that new ones match the finished ones. `WRITING-BRIEF.md` holds the storytelling and the tone of each section: read it first. `CLAUDE.md` explains how the code works, and `README.md` holds the vision and the curriculum.

Best models to copy from: `app/matplotlib/basic/page.tsx` (code lesson), `app/matplotlib/practice/page.tsx` (practice set), `app/basics/*` (lesson without code), `app/math/functions/page.tsx` (math lesson).

## 1. How the content is divided

| Part | What it is | Example |
|---|---|---|
| Section | A large step of the course | Section 1 Basics, Section 2 Pre-ML foundations, Section 3 machine learning |
| Track | Only in Section 2: Math and Code are kept apart | Code |
| Module | One subject, with its own story | Matplotlib |
| Level | Code: Move on, Deep dive, Expert. Math: Move on, Deep dive | Move on |
| Lesson | One page, about 4 to 9 topics | Basic charts |
| Topic | One screen with one idea | Histograms |

Rules that the user decided:

- Math has two levels, by how much machine learning needs a topic, **not** by how hard it is. Ask: would a later ML lesson stop making sense without it? If yes, it is “Move on”. If no, it is “Deep dive”: very mathematical, or rarely used. Nothing in “Move on” may depend on “Deep dive”. Basic math has no levels; it is a refresher.
- Sections 3 and 4 use the same two levels. Only code tools also have “Expert”.
- “Move on” is just enough for the next part. Longer subjects, such as classes for PyTorch, belong to “Deep dive”.
- Name things by what they are, and use standard terms. Charts are “Basic charts” and “Advanced charts (optional)”, **not** “ML charts” and “DL charts”.
- An optional lesson says so in its name and in its first sentence, and nothing after it may depend on it. It comes after the practice set, so that “Next lesson” never leads a beginner into it by default.

## 2. What exists

| Module | Lessons | Story |
|---|---|---|
| Section 1 | What machine learning is, Regression, Classification | A plot of land, and the history of AI |
| Python | Values, Collections, Decisions and loops, Functions, Errors, Files, Practice | A small tea business |
| Python, Deep dive | Better Python, Classes, Inheritance, Special methods, Building with objects, Safe code, Generators and decorators, Modules, Small PyTorch, Practice (`app/python/`) | Three stands with three copies of the old program become one. The owner’s wish from the first page, a number for tomorrow, comes true in the last lesson |
| NumPy | Arrays, Selecting, Math without loops, Reshaping, Practice | A damaged picture arrives as numbers, and each lesson repairs a part |
| NumPy, Deep dive | Many dimensions, Memory and speed, Finding and counting, Randomness and simulation, Linear algebra, One program from start to end, Practice (`app/numpy/`) | Forty noisy pictures of the same piece of sky. Each lesson adds a tool, and the last one puts them together and finds out what is in them |
| Pandas | Tables, Selecting, Changing, Summarizing, Practice | Takings fall from 15 June, and a helper is suspected |
| Pandas, Deep dive | Messy data, Joining in depth, Dates and times, Reshaping, Advanced grouping, One report from start to end, Practice (`app/pandas/`) | The report and the bank differ by 94,094.50 rupees. Each lesson explains a part of it |
| Matplotlib | First plot, Basic charts, Making it clear, Practice, Advanced charts (optional) | Hot tea sells worse every week, and the owner thinks of closing a stand |
| Matplotlib, Deep dive | Anatomy of a figure, Showing spread, Contour lines, Your own style, One page for the council, Practice (`app/matplotlib/`) | A newspaper prints a misleading chart about the queue at the Station. By Friday, the learner has to show the council what is really going on |
| Basic math | Functions, Sets and sums, Coordinates, Counting, Derivatives, Integrals, Vectors, Matrices, Practice (`app/math/`) | The tea business plans a fourth stand, and each lesson solves one part of the plan |
| Linear algebra | Move on: Systems, Spaces, Movements, Products, Orthogonality, Eigenvectors, SVD, Practice. Deep dive: Null space, Gram-Schmidt, Similarity, Practice (`app/linear-algebra/`) | Move on: the fourth stand gets a character of its own. Deep dive: an old map and a notebook from the storeroom |
| Calculus | Move on: Many inputs, Gradient, Chain rule, Critical points, Gradient descent, Practice. Deep dive: Jacobian and Hessian, Divergence and curl, Practice (`app/calculus/`) | Move on: a tea machine with two dials, a repaired heater, an old hotel machine, and a walk in the fog. Deep dive: a test machine with two meters, and tea leaves in a pot |
| Descriptive statistics | Move on: Data and its types, Center, Position, Spread, Two categories, Two numbers, Practice. Deep dive: A number and a category, Practice (`app/statistics/`) | Move on: one honest page about the first season of the fourth stand. Deep dive: one number for how much the weather matters |
| Probability | Move on: Events, Conditional probability, Random variables, Expectation and variance, Common distributions, Several random variables, Estimation, Information, Practice. Deep dive: More distributions, Bayesian estimation, Random processes, Practice (`app/probability/`) | Move on: a countdown to the town festival, in which everything has to be decided before anyone can know. Deep dive: the days after the festival, with Gita’s list of arrivals, a new tea and Hari’s notebook |
| Inferential statistics | Move on: Sampling, Central limit theorem, Confidence intervals, Hypothesis testing, Comparing groups, Practice. Deep dive: Common tests, Practice (`app/inference/`) | Move on: a loan for a bottling machine, and a banker who asks how sure each number is. Deep dive: the machine runs, and three questions come back every morning |
| Graphs | Move on: What a graph is, Storing a graph, DAGs, Practice. Deep dive: Searching a graph, Shortest paths, Spanning trees, Practice (`app/graphs/`) | Move on: Hari is ill, and what Hari knows about the town has to be written down. Deep dive: a lost crate, a hurry to the Harbor, and cables for the coolers |

Never give a mystery away early: not in the text, not in the outline, and not in a comment that the home page shows. In NumPy it is what the picture shows (in the Deep dive, what the film shows), in Pandas the real cause (in the Deep dive, the last reason for the missing money), and in the Matplotlib Deep dive when and why people wait long.

## 3. The structure of a code lesson

1. **Lead** (`lead` of `<Doc>`): two to four sentences that continue the story and say what today’s problem is.
2. **Goals** (`goals` in the outline): about four, each starting with a verb (“Draw a line from two columns”).
3. **Topics**, one on screen at a time.
4. **Check yourself**, the last topic: exercises that combine the lesson. In a math lesson there are 9 (the user asked for 8 to 10), from easy to hard, which cover every topic of the lesson and mix them. In a code lesson, one or two are enough. It has a `keep` and a `then` too, and its `then` leads to the next lesson.

## 4. The structure of a topic

Always in this order. Leave out what isn’t needed, but don’t change the order.

1. **Story**: one or two paragraphs. A situation in which the learner needs the idea. No definition yet.
2. **Program** (`<Code {...plt.sample} />`), with
   - a question whose answer the learner **types** before running (`guess`),
   - “Now write it yourself”: a small change that is tested (`move`).
3. **Numbered sections** (`h3`): what the program showed, each part of the syntax, and the exact terms. The numbers are added automatically.
4. **A short example with its output** (`<Shown {...shown.x} />`) for a detail.
5. **Remarks** (`<Note>`): at most two in a topic.
6. **Exercise** (`h3` “Exercise”, then `<Code />` with a `task`).
7. **Functions and parameters**: added automatically from `lib/<book>-args.ts`. See below.
8. **Key terms**: added automatically from the terms file.
9. **Remember** (`keep`) and **Up next** (`then`): from the outline. `then` is a question that the next topic answers.

### Every function and every parameter is explained

An overview isn’t enough. The first topic that uses a function lists it with **every keyword that the lessons use**, and the others that people often need. For each one, say what it means, which values it takes, and what happens without it. This holds for later libraries too: the lesson on random forests explains `n_estimators`, `max_depth`, `max_features` and the others.

- One or two short sentences for each. Parameters that hardly anybody uses stay out.
- Write the call with its real defaults, as in `ax.bar(x, height, width=0.8)`. `check-code` compares them with the library, and fails if a program uses a function or a keyword that no topic has explained so far.
- Code stands between \` signs. Calls that share their parameters go into one entry, with “ · ” in between.

### Every score and method shows its math

If a topic uses a score or a method (correlation, precision, ROC, cross-entropy, softmax), show the basic formula with `<Eq of="…" where={[…]} />`, say what each symbol means, and work it out once with numbers small enough to follow by hand. Derivations belong in the math lessons.

### A diagram where the idea is hard to grasp

The user asked for this: add a diagram whenever a concept needs one, and only then. Many topics need none. Decide this yourself while writing: if you find that a concept will be hard for a beginner, add the best diagram possible, without waiting to be asked.

**When it is needed.** The learner has to see something that words, a formula or a program can’t show well: a shape, a movement, steps that depend on each other, parts inside a whole, or how data flows. Test: read the text without the diagram. If a beginner would have to draw the idea on paper to follow it, add the diagram. If the text, a table or the topic’s interactive already makes it clear, leave it out. Never add one as decoration.

**Search first, then draw or take one.** The best kind of diagram differs from concept to concept, so don’t take the first one that comes to mind.

1. Write down in one sentence what the learner should understand from the diagram.
2. Search the internet thoroughly for how this concept is usually explained: textbooks, university courses, documentation, well-known visual explainers. Compare several kinds of diagram, not several versions of one.
3. Choose the kind that shows that one sentence most directly to a beginner. If the concept has a standard diagram, prefer it, because learners will meet it again elsewhere.
4. Then choose what teaches better:
   - **Our own drawing**, with the story and the numbers of the lesson. This is the usual choice, because it fits the text, both themes and a phone.
   - **A diagram from the internet**, if it explains the concept better than we could draw it, such as a detailed or well-known figure. Use only one with a free license (public domain, CC0, CC BY, CC BY-SA) and check the license on the page of the source. Save the file in `public/`, don’t link to it on another site, and show the credit, the source link and the license below it, as for the photos in `lib/history.ts`. If the license is missing or not free, draw the idea ourselves.

Starting points for the search, not a fixed list:

| What must be understood | Diagrams to consider |
|---|---|
| Steps and decisions | Flowchart, decision tree |
| Parts that pass data on | Block diagram, computational graph, network of layers |
| Overlap of groups | Venn diagram |
| Shapes of arrays and matrices | Grid of cells with labeled axes |
| Directions and movements | Arrows on a coordinate plane, before and after |
| A surface with high and low places | Contour lines |
| Order in time | Timeline, sequence of small pictures |

**How it looks.** One diagram shows one idea. Put it right after the sentence that it explains, label the parts directly, and say in the text what to notice. It follows the “Design conventions” in `CLAUDE.md`, works in both themes and at 390 pixels, and has a text description for screen readers.

### Practice sets

A practice set is a lesson of its own with three topics: Moderate, Hard, Really hard. Each has 8 problems in `<Problems of={…} />`. Well-known interview problems are fine, in our own words.

## 5. Exercises

- **8 cases** with input and output: the first 4 are public and the last 4 private. The learner sees only whether a private case passes, so no explanation may show its values. Include edge cases: one element, equal values, zero, negative numbers.
- **Slips**: typical wrong programs, each with an explanation. Say what went wrong and why, then the way out. Don’t write “Wrong, try again”. Two slips must not give the same results.
- **Hint**: one sentence that points to the tool, not the whole solution.
- **Level**: easy if left out, otherwise `Moderate`, `Hard` or `Really hard`.
- The question names the function, its arguments, what it returns or draws, and the exact text of labels.
- Expected results are never typed by hand for NumPy, Pandas and Matplotlib: `npm run wants -- <book>` makes them, and then someone reads them.
- A chart exercise shows a picture of the goal. Colors count only if the question names them.
- Code lessons have **no buttons with answers to choose from**. Learners write code or type a prediction.
- **Every exercise can be tried again**, after a pass and after a fail. “Try again” clears the answer, a solved exercise stays marked as solved, and in the editor “Bring back my code” undoes it. A new kind of question needs this button too.

### A diagram in a question

The user asked for this, for all sections written from now on: a question in “Check yourself”, in the exercises at the end of a section or in a practice set may have a diagram. Most questions have none.

- **Only when the question itself demands one**: the learner has to read something from the picture (a graph, an angle, a network, a region), or the situation can’t be described clearly in one or two sentences. If the question is clear in words, leave it out.
- **It explains the question, never the answer.** Show what is given and mark what is asked with a question mark. Don’t draw or label the result, and don’t give it away in the caption or in the description for screen readers. The description must still hold everything that is needed to solve the question.
- The rules of part 4 hold here too: search for the best kind, draw it or take a free one, use the numbers of the question, and check it in both themes and at 390 pixels.
- In math lessons, `<Sums of={…} figs={{ "exercise-id": <Picture /> }} />` shows it between the question and the answer boxes. Those of Basic math, Linear algebra and Calculus are in `components/diagrams/questions.tsx`. Those of Descriptive statistics are at the end of `components/diagrams/statistics.tsx`, those of Probability at the end of `components/diagrams/probability.tsx`, and those of Inferential statistics at the end of `components/diagrams/inference.tsx`. Graphs has a picture for nearly every question that names a graph: the graphs are in `asks` in `lib/net.ts` (key: the id of the exercise), and `askFigs(exercises)` draws them. Read the hint first: if it tells the learner to draw the situation, the drawing is the exercise, so leave the diagram out.

## 6. Writing style

- **Reader**: a complete beginner. Explain a row, an axis or an index the first time it appears. Never assume another library or a word from machine learning.
- **Tone**: formal, calm and warm. Speak to the reader as “you”. No jokes at their cost, no exclamation marks, no “simply” or “just”.
- **Sentences**: short, one idea each. But never cut an explanation to save space.
- **Order**: situation, idea, program, what it showed, proper name, takeaway.
- **Headings**: standard names that people search for (“Slice notation”, not “How to read it”).
- **Truth**: every number in the text must come from the program beside it. If data is made up, say so. No invented scenes or quotes in true history.
- **Connection**: say where the idea returns in machine learning, usually in one `In machine learning` remark.
- **Characters**: curly quotes and apostrophes in the text (“ ” ’), a real minus sign (−0.96), and straight quotes only in code. American spelling (color, labeled).

## 7. Formatting blocks

| Block | Use it for |
|---|---|
| `<p>` | Explanations. The first use of a term is in `<strong>`, and code in `<code>` |
| `<dl className="points">` | Ideas side by side |
| `<dl className="steps">` | Things in a fixed order |
| `<table className="facts">` | Comparisons. It must be a `table`: a `dl` with this class has no styles. Two columns with a short first one fit a phone |
| `<Note is="Common mistake">` | An error that beginners really make |
| `<Note is="Good practice">` | A habit of professionals |
| `<Note is="In machine learning">` | Where this is used later |
| `<Shown />` | A few lines of code with their output |
| `<Eq />` | A formula and its symbols. `where` may hold formulas between $ signs |
| `<Fig>` with `<Pane>` | A diagram in a math lesson, from `components/diagrams/`. `label` describes it to people who can’t see it, `note` says what to notice |

These three kinds of remarks are the only ones. Keep a topic as a flat list of elements, because the layout with headings on the left comes from the CSS. Never put a frame inside a frame. The rules for colors, borders, tabs and motion are in `CLAUDE.md` under “Design conventions”.

```tsx
<Topic of={1} id="scatter">
  <p>The situation…</p>
  <Code {...plt.mpHeatTea} />
  <h3>Reading a scatter plot</h3>
  <p><code>ax.scatter(x, y)</code> draws one dot for each row…</p>
  <dl className="points">
    <div><dt>It rises</dt><dd>When one value is large, the other tends to be large too.</dd></div>
  </dl>
  <Shown {...shown.corr} />
  <Note is="In machine learning"><p>…</p></Note>
  <h3>Exercise</h3>
  <Code {...plt.mpScatter} />
</Topic>
```

## 8. The files of a module

With `<book>` as `pandas` or `matplotlib`, the newest pattern:

| File | What is in it |
|---|---|
| `lib/<book>.ts` | The outline: lessons, `goals`, and topics with `id`, `name`, `keep`, `then` |
| `lib/<book>-code.ts` | The samples, each with `guess` and `move` |
| `lib/<book>-tasks.ts` | The exercises: `title`, `level`, `text`, `hint`, `def`, `body`, `cases`, `slips` |
| `lib/<book>-wants.ts` | Made by `npm run wants`. Never edit it |
| `lib/<book>-shown.ts` | Short examples with their output |
| `lib/<book>-terms.ts` | Key terms. The key is `lesson/topic`, as in `basic/scatter` |
| `lib/<book>-args.ts` | Functions and their parameters, with the same keys |
| `app/<book>/<lesson>/page.tsx` | The text |
| `lib/course.ts`, `lib/foundations.ts` | `books` and the outline of Section 2, for a new module |

The Python Deep dive builds its exercises in `lib/python-deep-tasks.ts` from short descriptions: eight `cases` per exercise, and a case may have several lines that build an object first. `npm run wants -- python-deep --show` works out the results. A wrong solution in `slips` must end by itself, because the browser runs it too.

Python is older and has more files (`python-moves.ts`, `python-slips.ts`, `python-examples.ts`, `python-drills.ts`, `python-practice.ts`).

The id of a sample or exercise is also the key of the learner’s saved code, so never rename a published one. `at` of `<Doc>` and `of` of `<Topic>` are the position of the lesson in the outline: change them if you insert a lesson.

## 9. Making a new lesson

1. Choose the story, and the question that each topic answers.
2. Write the outline. Read only the `then` questions in order: they should tell the story by themselves.
3. Write the samples and exercises, then run `npm run wants -- <book> --show` and read the results. Look at every goal picture in `public/charts/`.
4. Write the page, with numbers from the real output.
5. Read each topic as a beginner. Where the idea is hard to grasp without seeing it, search for the best kind of diagram and add it (section 4).
6. Add the functions with their parameters, and the key terms.
7. Check:
   - `npm run typecheck` and `npm run build` (after removing a page, build first),
   - `npm run check-code -- <book>`, for Matplotlib and the Deep dives in four parts at the same time (`-- matplotlib 1/4` and so on),
   - in the browser: each new sample and one exercise, at 1280 and 390 pixels, dark and light,
   - each interactive to its goal and beyond it: with the mouse, with a touch drag at 390 pixels, and with the keyboard. If the goal is one exact value and a step is under 8 pixels on a phone, add buttons for a single step (`OneCup` in `components/statistics/kit.tsx`),
   - the sentence of each slip, by counting it again. `by` proves only its numbers, not what the text says about them.
