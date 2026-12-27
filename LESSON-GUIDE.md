# Lesson guide

How the lessons of NeuralGrad are structured, written and formatted. Read this before writing or changing a lesson, so that new ones match the finished ones. `CLAUDE.md` explains how the code works, and `README.md` holds the vision and the curriculum.

Best models to copy from: `app/matplotlib/basic/page.tsx` (code lesson), `app/matplotlib/practice/page.tsx` (practice set), `app/basics/*` (lesson without code).

## 1. How the content is divided

| Part | What it is | Example |
|---|---|---|
| Section | A large step of the course | Section 1 Basics, Section 2 Pre-ML foundations, Section 3 machine learning |
| Track | Only in Section 2: Math and Code are kept apart | Code |
| Module | One subject, with its own story | Matplotlib |
| Level | Only for Code: Move on, Deep dive, Expert | Move on |
| Lesson | One page, about 4 to 9 topics | Basic charts |
| Topic | One screen with one idea | Histograms |

Rules that the user decided:

- Math has no levels. Rarely used theory is marked as optional.
- “Move on” is just enough for the next part. Longer subjects, such as classes for PyTorch, belong to “Deep dive”.
- Name things by what they are, and use standard terms. Charts are “Basic charts” and “Advanced charts (optional)”, **not** “ML charts” and “DL charts”.
- An optional lesson says so in its name and in its first sentence, and nothing after it may depend on it. It comes after the practice set, so that “Next lesson” never leads a beginner into it by default.

## 2. What exists

| Module | Lessons | Story |
|---|---|---|
| Section 1 | What machine learning is, Regression, Classification | A plot of land, and the history of AI |
| Python | Values, Collections, Decisions and loops, Functions, Errors, Files, Practice | A small tea business |
| NumPy | Arrays, Selecting, Math without loops, Reshaping, Practice | A damaged picture arrives as numbers, and each lesson repairs a part |
| Pandas | Tables, Selecting, Changing, Summarizing, Practice | Takings fall from 15 June, and a helper is suspected |
| Matplotlib | First plot, Basic charts, Making it clear, Practice, Advanced charts (optional) | Hot tea sells worse every week, and the owner thinks of closing a stand |
| Math | Practice only (`app/math/`) | None yet |

Never give a mystery away early: not in the text, not in the outline, and not in a comment that the home page shows. In NumPy it is what the picture shows, and in Pandas the real cause.

## 3. The structure of a code lesson

1. **Lead** (`lead` of `<Doc>`): two to four sentences that continue the story and say what today’s problem is.
2. **Goals** (`goals` in the outline): about four, each starting with a verb (“Draw a line from two columns”).
3. **Topics**, one on screen at a time.
4. **Check yourself**, the last topic: one or two exercises that combine the lesson. It has a `keep` and a `then` too, and its `then` leads to the next lesson.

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
7. **Key terms**: added automatically from the terms file.
8. **Remember** (`keep`) and **Up next** (`then`): from the outline. `then` is a question that the next topic answers.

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
| `app/<book>/<lesson>/page.tsx` | The text |
| `lib/course.ts`, `lib/foundations.ts` | `books` and the outline of Section 2, for a new module |

Python is older and has more files (`python-moves.ts`, `python-slips.ts`, `python-examples.ts`, `python-drills.ts`, `python-practice.ts`).

The id of a sample or exercise is also the key of the learner’s saved code, so never rename a published one. `at` of `<Doc>` and `of` of `<Topic>` are the position of the lesson in the outline: change them if you insert a lesson.

## 9. Making a new lesson

1. Choose the story, and the question that each topic answers.
2. Write the outline. Read only the `then` questions in order: they should tell the story by themselves.
3. Write the samples and exercises, then run `npm run wants -- <book> --show` and read the results. Look at every goal picture in `public/charts/`.
4. Write the page, with numbers from the real output.
5. Add the key terms.
6. Check:
   - `npm run typecheck` and `npm run build` (after removing a page, build first),
   - `npm run check-code -- <book>`, for Matplotlib in four parts (`-- matplotlib 1/4` and so on),
   - in the browser: each new sample and one exercise, at 1280 and 390 pixels, dark and light.
