# Writing brief

How NeuralGrad tells its lessons, and what the owner of the project asked for, section by section. Read this before you plan or write any lesson, so that new lessons sound like the finished ones.

**Which file holds what**

| File | Question it answers |
|---|---|
| `WRITING-BRIEF.md` (this one) | How should it sound? What did the owner ask for in this section? |
| `LESSON-GUIDE.md` | How is a lesson built? Order of blocks, formatting, files, checks |
| `CLAUDE.md` | How does the code work? Design rules |
| `README.md` | What is the product? Vision, curriculum, decisions |

**How to use it**

1. Read part 1. It holds for every section.
2. Read the brief of your section, and inside it the brief of your track (Math or Code) and your subject.
3. Open one finished lesson of the same kind and read it from top to bottom. The best models are named in each brief.
4. If your section has no brief yet, ask the owner the questions in part 6 and write the brief **before** the first lesson.

**Which rule wins.** A brief of a section or subject may change a rule of part 1. The more specific one wins, and a newer request of the owner wins over everything here. Then update this file.

**Status words.** *Asked* means that the owner said it. *Practice* means that we worked this way and the owner accepted it. *Suggestion* means that nobody has decided it yet.

## Contents

1. Rules for every section
2. Section 1: Basics of AI and ML
3. Section 2: Pre-ML foundations, Math track
4. Section 2: Pre-ML foundations, Code track
5. Sections 3 and 4: what is known so far
6. How to write the brief of a new section
7. How we work on a new part
8. Log of requests

---

## 1. Rules for every section

### 1.1 The reader

*Asked:* “Consider that you are teaching a complete beginner.”

- The reader starts from zero, is alone with the screen, and has perhaps given up on a famous ML book before. The owner started this project because reading such books sentence by sentence was hard.
- Explain every word the first time it appears, also small ones such as row, axis, index or slope.
- Never lean on something that comes later. If you need it now, teach it now or leave it out.
- Beginner-friendly means small steps and clear words. It does **not** mean less content. The goal is a person who can work in a large institution and learn anything new in the field.

### 1.2 Teach as a story

*Asked, for every lesson, also code and math.* A lesson is one thread and not a list of facts.

**The pattern of a story**

| Step | What happens | Example (Math, Functions) |
|---|---|---|
| A person with a wish | Somebody wants something real | The owner of a tea business wants a fourth stand |
| Something is in the way | It can’t be answered yet | “Will it pay?” Nobody knows the future |
| The idea | A tool that removes the obstacle | A rule that turns cups into money: a function |
| The learner does it | They use the tool before it has a name | They find the number of cups at which it pays |
| The name | Now the term means something | “A **function** is a rule that …” |
| A new question | The answer opens the next door | The next topic begins with it |

**Rules**

- **One situation for a whole lesson, and one story for a whole module.** Characters and places return. A new topic continues the story and never starts from nothing.
- **The problem comes before the tool.** If the reader doesn’t miss the tool yet, the story isn’t ready.
- **Every topic ends with a question that the next topic answers** (`then`). Read only these questions, one after the other: they must tell the story by themselves.
- **Each module has its own kind of story**: a business plan, a mystery, a damaged picture, an investigation. Don’t copy the shape of the last one.
- **Never give the solution away early**: not in the text, a tip, a heading, the outline on the home page or the picture.
- **Stay true.** Made-up data is called made-up. Real history has no invented scenes or quotes.
- The story serves the idea. If a sentence of the story teaches nothing and leads nowhere, remove it.

**The world so far.** A small tea business with three stands: the Station, the Market and the Park. A fourth stand opens in Basic math. Tea costs 15 rupees, masala chai 20, coffee 25. People: the owner (no name), Asha, Ravi and Meera (helpers in the code lessons), Dev, Esha and Gita (the team in the math lessons). Use this world again where it fits, and keep its facts the same.

### 1.3 The voice

Formal, calm and warm, like a good teacher who has time. It speaks to the reader as “you”.

| Write | Not |
|---|---|
| “Suppose you own a plot of land and want to sell it. Ask too much and nobody calls. Ask too little and you lose money.” | “In this section, we will discuss regression.” |
| “A list of steps that is clear enough for a computer is called an **algorithm**.” (after the reader has seen one) | “Definition: An algorithm is a finite sequence of well-defined instructions.” |
| “You worked out 2x instead of x². For x = 2 both are 4, so the first answer hides the mistake.” | “Wrong, try again!” |
| “The gradient points uphill, so go the other way.” | “Simply subtract the gradient!” |

- Short sentences, one idea in each. Common words. American spelling.
- No exclamation marks, no “simply”, “just”, “easy” or “obviously”, and no jokes at the reader’s cost.
- **Don’t summarize, teach.** *Asked,* after a version in which the lessons had become too short. Never cut an explanation to save space.
- It must not feel like reading a book either. *Asked.* So there is one topic on a screen, something to do in it, and text in small blocks with headings.
- End a paragraph when the thought ends. No filler such as “As we have seen” or “It is important to note”.

### 1.4 The order inside a topic

Situation → idea → the learner tries it → what it showed → the proper name → the exact rules → a worked example → a remark → an exercise → what to remember → the next question.

- The learner **predicts before seeing the answer**, everywhere.
- The definition never comes first.
- Headings are the standard terms that people search for (“Slice notation”, “Chain rule”).
- `LESSON-GUIDE.md`, parts 3 and 4, has the exact order of blocks.

### 1.5 Depth: every parameter and its math

*Asked permanently, for all future lessons.* An overview isn’t enough.

- Every function, method, model or score is explained with **all the parameters that people use**: what each one means, which values it takes, and what happens without it.
- If math is involved (F1, ROC, softmax, a loss), show the formula, say what each symbol means, and work it out once with small numbers.
- The learner should get the code **and** the math to the fullest. Each has its own place, and each points to the other.

*Asked:* show where an idea helps in AI, machine learning or deep learning, so that the learner sees why it is worth the effort. Not too much: only where the link is important and real, in one to three sentences, with a concrete example (what a model does with it, or what goes wrong without it). Usually this is a `Note` “In machine learning”. Explain any new ML word in the same sentence, and leave it out where the link is forced.

### 1.6 Interaction

- *Asked:* few interactives, only relevant ones. Use one when it shows something that text can’t, usually one per topic at most.
- Each has a task in words, a goal that can be reached, live numbers, and one sentence about what it showed.
- Learners drag, slide, type or write code. *Asked:* they shouldn’t only click on an option.
- Show the special cases too: what if the data is skewed, has two peaks, or can’t be separated? A line through clean points isn’t enough. *Asked on the first day.*
- *Asked:* a diagram wherever a concept is hard to grasp without seeing it, and only there. Decide it yourself whenever a concept will be hard for a beginner. First search thoroughly for the kind of diagram that explains this concept best, then draw it, or take the best one from the internet if its license is free. `LESSON-GUIDE.md`, part 4, has the steps.

### 1.7 Exercises

- *Asked:* easy ones at the end of a lesson, moderate and hard ones in between, and a practice set after each level: moderate, hard and really hard.
- *Asked:* a wrong answer is a chance to teach. The exercise finds out **which** mistake was made, explains that one, and shows the way out.
- *Asked:* every exercise can be tried again, after a pass and after a fail.
- *Asked, for sections written from now on:* a question in “Check yourself” or at the end of a section may have a diagram that explains the question. Not in every question, and not in most: only when the question itself demands one. `LESSON-GUIDE.md`, part 5, has the rules.
- Well-known interview problems are welcome, in our own words.

### 1.8 Structure and look of the text

- *Asked:* well structured and professional. Use headings, numbered steps for things in order, tables for comparisons, and a frame around the interactive and the takeaway only.
- *Asked:* minimal, so that the background can breathe, but never so minimal that a lesson loses its structure or a button stops looking like a button.
- *Asked:* readable on a phone, a tablet and a laptop. Long formulas are split and tables stay narrow.

### 1.9 Words we decided on

- **Move on** and **Deep dive** split a subject by **need**, not by difficulty. Ask: would a later lesson stop making sense without it? Nothing in Move on may need Deep dive.
- Optional lessons say in their first sentence that they are optional.
- Use standard names. “Basic charts” and “Advanced charts (optional)”, not “ML charts” and “DL charts”.

---

## 2. Section 1: Basics of AI and ML

**Purpose.** The very first contact. After it, a person knows what machine learning is, and can tell regression, classification and clustering apart.

**The brief for the whole section**

- *Asked:* **No code and no formulas.** Only situations, pictures and things to play with.
- *Asked:* the three pages must be interactive and not a wall of text.
- Everyday situations that everybody can picture: a phone call, a plot of land, a shop.
- Very light. A topic is a few short paragraphs, one interactive and one takeaway.
- Use the proper terms, but always after the picture.
- *Asked:* **history appears only in the first lesson**, as a story. Not in Regression or Classification.

| Page | Story | What was asked, and the tone |
|---|---|---|
| **What machine learning is** | Teaching a friend to make tea over the phone, then a five-year-old who recognizes a handwritten 7, although nobody can write down the rule | From algorithms, to where they fail, to programs that learn. Curious and a little surprising. The history is a tale with chapters: every chapter ends with a question, has an idea that it added, and is true |
| **Regression** | You sell a plot of land. What is a fair price? | *Asked:* area against price of plots, with an animation in which it grows. Practical, like advice to a friend. Always “how much?” |
| **Classification** | You run a shop with 54 customers. Who gets which offer? | *Asked:* begin with clustering to show why classification is needed, then put new customers into the groups. Always “which one?”, and which mistake costs more |

**Model to copy:** `app/basics/regression/page.tsx`.

> “Regression answers ‘how much?’ and ‘how many?’ The answer is always a number.”

---

## 3. Section 2: Pre-ML foundations, Math track

**Purpose.** All the math that later lessons need, for a person whose last math class was long ago or went badly.

### 3.1 The brief for all of Math

**What the owner asked for**

- Follow the **same story** as before, structured and with a good layout.
- Use **formulas whenever they are needed**, and interactives wherever possible and useful.
- Do the **research first**, from authentic sources, section by section, and only then write.
- Write for **beginners**.
- **8 to 10 exercises** in “Check yourself”. Three were too few. We write 9.
- Exercises must find the mistake and teach from it, as in the code lessons.
- Two levels, Move on and Deep dive. Topics that ML rarely needs, or that are very mathematical, go to Deep dive. Basic math has no levels, because it is a refresher that people may skip.
- Graphs are a part of their own, and not a piece of linear algebra.

**How math is told**

1. **A question about money, distance or taste comes first**, and the symbol second. The reader must want the number before they see the letter.
2. **Numbers before letters.** Work it out with 3 and 5, then write the same thing with x and y.
3. **Every formula stands alone with a list of its symbols.** Each symbol gets a meaning from the story: “S: the strength”.
4. **Always one example by hand**, in steps, with numbers small enough for the head.
5. **Picture and calculation belong together.** The interactive shows what the formula says, on the same example.
6. **One example returns in many lessons.** The complaints of the tea machine, C(x, y) = (x − 5)² + 2(y − 3)² + 4, carry the whole of Calculus. A known example leaves room for the new idea.
7. **Name the typical mistakes.** “Everything is additive” gets its name in Functions and returns in later lessons.
8. **Say why ML needs it**, in one remark “In machine learning” per topic, such as “Linear regression looks for exactly this line”.
9. **No proofs for their own sake.** A derivation appears if it makes the rule believable. Otherwise test the rule with numbers.
10. No multiple choice. Learners drag, slide or type a number.

**Exercises.** One after each topic, 9 in “Check yourself”, 24 in the practice set (8 for each level). Each has a hint, a solution in three steps, and three or four typical mistakes. A wrong number must really come out of the mistake that its text describes: calculate it.

**Models to copy:** `app/math/functions/page.tsx`, `app/calculus/gradient/page.tsx`.

> “From 30 cups a day, the new stand pays. But the owner has a doubt. ‘Many people buy at the Station in the morning and at the Market in the afternoon. If they only change their stand, I gain nothing.’”

### 3.2 The finished subjects

| Subject | The story | Its own tone |
|---|---|---|
| **Basic math** (8 lessons and practice) | The tea business plans a fourth stand. Each lesson solves one part of the plan, and the last one answers the question of the first: does it pay? | The gentlest one. Assume nothing. Each lesson is a favor for the owner |
| **Linear algebra, Move on** (7 lessons and practice) | The new stand gets a character of its own: spice tins, a sign with the letter F, tastes of guests, a forecast, regulars who change stands, a table of ratings | See the movement first, calculate second. A matrix is something that **does** something |
| **Linear algebra, Deep dive** (3 lessons and practice) | Gita finds an old map and a notebook in the storeroom | Quiet curiosity, for people who want to know what lies behind it |
| **Calculus, Move on** (5 lessons and practice) | A tea machine with two dials and many complaints. Find the best setting | A search, step by step. The reader feels the slope before calculating it |
| **Calculus, Deep dive** (2 lessons and practice) | Gita builds a test machine with two meters, then watches tea leaves in the pot | “Why does it work?”, still with small numbers |
| **Descriptive statistics, Move on** (6 lessons and practice) | The first season of the fourth stand is over. The owner wants one page about it, short and true. Each lesson adds a line, and rain turns out to be behind most of the surprises. The umbrella shop next door is suspected without reason | Honest and a little suspicious: every number is right, and the question is what it hides. Show how it misleads before you name the better measure |
| **Descriptive statistics, Deep dive** (1 lesson and practice) | The landlord wants one number for how much the weather matters | Calm, one idea in four steps: how much of the spread lies between the groups? |
| **Probability, Move on** (8 lessons and practice) | A countdown to the town festival. Four weeks before, the owner plans a dice game, then the rent, the milk, the tables, the samosas and a new tea. On the evening itself, orders are sent with a lamp. Statistics looked back, probability looks forward | Intuition fails here, so the learner guesses first, and then tries it. Count before you use formulas. Bayes with whole notes (“of 1,000 notes …”) before the formula |
| **Probability, Deep dive** (3 lessons and practice) | After the festival: how guests arrive at the gate, whether three happy tasters prove anything, and whether rain brings more rain | Calm and optional. Each lesson begins with something that the tools of Move on can’t explain |
| **Inferential statistics, Move on** (5 lessons and practice) | After the festival, guests want the tea in bottles. The owner needs a loan, and Nila at the bank answers each claim with a question: “Whom did you ask?”, “And if you had drawn 100 others?”, “95% of what?”, “Could that be luck?” | From a sample to everyone. Our town is made up, so the learner may see the truth that Esha can’t. Simulate first, then the formula. Say exactly what a p-value and a confidence interval do **not** mean |
| **Inferential statistics, Deep dive** (1 lesson and practice) | The machine runs. Do the lids leak, are the bottles full, and does the taste depend on the stand? | Calm and optional. One test at a time: when it fits, the formula, an example by hand, the call in Python |
| **Graphs, Move on** (3 lessons and practice) | Hari drives the bottles through the town and keeps every lane in his head. One morning Hari is ill, so the town has to be drawn, stored for Dev’s computer, and Dev’s plan for the morning goes in circles | Draw first, store second. More pictures and interactives than elsewhere: the learner plays each algorithm by hand, and each wrong tap says why it is wrong |
| **Graphs, Deep dive** (3 lessons and practice) | A crate fell off the cart, Hari wants the fastest way to the Harbor, and the coolers need cables | Calm and optional. Keep the algorithms apart: what each one compares, and what it promises |

*Asked for Graphs:* more diagrams and more interactives than in the other subjects, chosen after a search for the kind that teaches best. Theory and exercises as everywhere.

*Asked for Calculus:* momentum, RMSprop, Adam and the others get **no lesson here**. Gradient descent only names them at its end and says that the deep learning lessons will teach them.

### 3.3 The subjects that come next

None: every subject of the Math track is written. All of 3.1 applies to changes.

---

## 4. Section 2: Pre-ML foundations, Code track

**Purpose.** To write real programs with the four tools of every ML project.

### 4.1 The brief for all of Code

**What the owner asked for**

- A **real editor in the page**, which looks like a professional coding environment, with the real output.
- **The learner writes code.** Not clicking on an option, in the exercises as well as inside the lessons.
- **Input and output examples** for each exercise: 8 cases, 4 public and 4 private, which can be folded away.
- Known interview problems may be used.
- If the code is wrong, **teach at that moment**, depending on what went wrong.
- Every exercise can be tried again.
- The structure and formatting of the lessons must be professional.
- **Every function with every parameter** that people use, and the math behind it if there is any. The confusion matrix and ROC were the examples of what was missing.
- Three levels: **Move on** is just enough to continue, **Deep dive** is what a junior developer uses at work, and **Expert** comes later.

- *Asked for every code lesson from the Python Deep dive on:* **a beginner must be able to understand everything**, also in Deep dive. The story goes on, every method comes with all its parameters, and where mathematics is involved, it is explained too. More content is welcome if it makes an idea clearer. It has to be well made and well structured, and it may be a little formal where that helps.

**What beginner-friendly means in code**

- Explain each new sign, keyword and method in words before the learner has to use it, also in Deep dive.
- One new idea in a program. If a program needs two, make two programs.
- Show the old way first and let it hurt, then the new way with the same numbers.
- Say what Python does behind the line: `asha.sell(3)` is `Stand.sell(asha, 3)`.
- Show the error that a beginner will really get, and read it together.
- Formal means exact terms and a clear order. It never means longer words.

**How code is told**

1. **A job comes first**, then the program that does it. “You have typed the same three lines three times. It is time to give them a name.”
2. **The learner reads a short program, types a prediction, and runs it.** Then the text explains what happened.
3. **Then they change it**, with a small test, and at the end they write one from scratch.
4. **Line by line at the beginning.** Say what each new sign does, also brackets, colons and spaces.
5. **Every number in the text comes from the program beside it.** Run it, don’t guess.
6. **Error messages are friends.** Show them, read them together, and never blame the reader.
7. **Terms are exact**, because people search for them and hear them in interviews: argument, axis, index, aggregation.
8. **Less math than in the Math track.** Only the formula that the function calculates, its symbols and one example.

**Models to copy:** `app/matplotlib/basic/page.tsx`, `app/pandas/tables/page.tsx`.

### 4.2 The four tools

| Tool | The story | What was asked, and its own tone |
|---|---|---|
| **Python** | A tea stall. Every evening the sums are done in a notebook, and now a computer learns to do them | The slowest and friendliest one, for people who have never programmed. *Asked:* reading files belongs to Move on, because every ML project starts with it |
| **NumPy** | A picture arrives as numbers and is damaged. Each lesson repairs a part of it | *Asked:* same structure as Python, but its own way of learning: formal, with a storyline, and hard to put down. A mystery. Never say what the picture shows |
| **Pandas** | An investigation. The takings fall from 15 June, people suspect a helper, and the learner looks at the numbers | *Asked:* for complete beginners. Fair and careful, like a good detective: evidence before blame. Don’t reveal the cause before “Following the trail” |
| **Matplotlib** | Anscombe’s four tables, then a meeting tomorrow where each chart is seen for ten seconds | *Asked:* for complete beginners. Every chart answers a question. Clear before beautiful |

### 4.3 The levels that come next

- **Python, Deep dive** (written, nine lessons and practice). *Asked:* focus on **classes and objects**, because PyTorch is built from them. It ends with a small PyTorch of our own: a layer, a model, a dataset, a training loop. *The story:* three stands have three copies of the old program, and the owner wants one, and one day “a number for tomorrow”. *The tone:* friendly and slow, with exact terms. Always at least two objects of each class, so that nobody mistakes the class for the object. Gradients are found by nudging a weight, so no calculus is needed.
- **NumPy, Deep dive** (written, six lessons and practice). *Asked:* the same as for Python: story, code, every parameter, the math explained, and understandable for a beginner. *The story:* a film of forty noisy pictures arrives, with a note that nobody can see anything in it. The learner averages, searches, asks whether it could be chance, fits a line, and reads the result. The questions of a real analysis lead from lesson to lesson. Never say what the film shows. *Tone:* calm and a little formal, like a colleague at an observatory.
- **Pandas, Deep dive** (written, six lessons and practice). *Asked:* the same as for Python and NumPy. *The story:* the report for September and the bank differ by a third. Each lesson finds one reason, with a table that explains the difference step by step, and the last one was nobody’s guess. *Tone:* fair and patient, like an accountant who likes puzzles. No reason is given away before its lesson.
- **Matplotlib, Deep dive** (written, five lessons and practice). *Asked:* the same again. *The story:* a newspaper prints a misleading chart about the queue at the Station, and the town council will vote on Friday. The learner takes the chart apart, shows everybody who waited, explains the queue, and builds one page. *Tone:* clear and honest. Don’t mock the newspaper, whose numbers are right, and say openly what a model or a trial can’t prove.
- **Expert** has no outline yet.

---

## 5. Sections 3 and 4: what is known so far

These sections have **no brief yet**. Don’t assume that the Pre-ML brief fits. The owner said on 28 December 2026 that the requests may change here. Part 1 stays the starting point.

### 5.1 Section 3: ML algorithms and workflows

Known:

- Three layers for a topic: **understand** it with pictures and play, **code** it, then do the **math** in full. Code comes before math.
- The theory shows the basic formulas with their symbols. When squared loss is named, its formula has to be there.
- The “what if” cases matter most here: outliers, skewed data, two peaks, data that can’t be separated.
- Every parameter of every scikit-learn model is explained. The owner’s example was a random forest: `n_estimators`, `max_depth` and the others.
- Two levels, Move on and Deep dive.
- Link to the optional Matplotlib lesson “Advanced charts” when a model is judged.
- Three finished pages are parked for it: `/linear-regression`, `/start/find-groups` and `/start/a-whole-project`.

### 5.2 Section 4: Deep learning

Mentioned by the owner as **possible** directions, not decided:

- More technical, with more mathematical formulas.
- PyTorch is large and heavy, so **go slowly and explain every feature**.
- Momentum, NAG, Adagrad, RMSprop and Adam get their full lessons here, as promised at the end of Gradient descent.

Still open: where the code runs, because larger models don’t fit into a browser, and whether LLMs get a section of their own.

---

## 6. How to write the brief of a new section

Before the first lesson of a new section or tool, ask the owner these questions, in one message and with a recommendation for each:

1. Who is the reader now, and what can we take for granted?
2. How technical may it be? How much math stands in the lesson itself?
3. How fast? Which parts need to be slow and complete?
4. What does the learner do: play, write code, calculate, train something?
5. Which level is written first, and what can wait?
6. How many exercises, and of which kind?
7. Does the story of the tea business go on, or does a new one begin?

Then add the brief here in this form, and copy the headings:

```md
## N. Section X: name

**Purpose.** One sentence: what can a person do afterward?

### The brief
**What the owner asked for**
- …
**How it is told** (only what differs from part 1)
1. …
**Exercises.** Kinds and numbers.
**Model to copy:** path of the best finished lesson.
> One sentence from it that has the right tone.

### The subjects
| Subject | The story | What was asked, and its own tone |
```

---

## 7. How we work on a new part

1. **Research** the subject from authentic sources (university courses, official documentation, standard books). Take facts and good examples, and write everything in our own words.
2. **Plan** the story, the outline with `keep` and `then`, the interactives and the exercises. Read the `then` questions alone.
3. **Write** the text, then the exercises, then build the interactives.
4. **Check** as in `LESSON-GUIDE.md`, part 9: every number, every interactive, phone, tablet and laptop, both themes.
5. **Review.** A second agent who hasn’t written it reads everything as a beginner, recalculates every number, looks at every page, and improves what it finds.
6. **Report** to the owner in plain words. Commit, push and publish only after a clear yes.

*Asked, for every section after Descriptive statistics:* **the main session writes, and one agent reviews.**

1. **The main session does the writing part itself**, in this order: read `WRITING-BRIEF.md`, `LESSON-GUIDE.md` and `CLAUDE.md`; research the subject well, before anything is written; choose and structure; then write the text, the questions and the interactives, and add diagrams wherever they are needed, also in questions. It doesn’t hand any of this to an agent.
2. **One reviewer agent** starts when everything is written. It looks for what is wrong, missing or could be better: facts and numbers, the structure, the words, the interactives, diagrams that are missing or not needed, and the UI on phone, tablet and laptop in both themes. It **fixes and improves** what it finds, checks again and reports.

The main session then checks the result itself and reports to the owner. No more agents than this one, to keep the token use low.

**Checklist before the review**

- [ ] Does each topic begin with a situation, and does the reader need the idea before it comes?
- [ ] Do the `then` questions tell the story without the text?
- [ ] Is every new word explained where it first appears?
- [ ] Does the learner predict or try something before the answer is shown?
- [ ] Does every formula have its symbols and one example by hand?
- [ ] Is every function explained with its parameters?
- [ ] Does every wrong answer get its own explanation, and is its number right?
- [ ] Is nothing given away early?
- [ ] Would a tired beginner on a phone still want to tap “Continue”?

---

## 8. Log of requests

New requests go to the top, with the date and the section. Then change the rule above as well: the log says when and why, and the parts above say what holds now.

| Date | Where | Request |
|---|---|---|
| 28 Dec 2026 | All | At the end of a section, report with the sources and ask. Commit, push and publish only after a yes |
| 28 Dec 2026 | All pages | A learner can change the subject from the header, and the header leads on to the next one. At most three lessons in it, the rest behind “More”. Minimal and professional on phone, tablet and laptop |
| 28 Dec 2026 | Pandas and Matplotlib, Deep dive | The same as for Python and NumPy |
| 28 Dec 2026 | Code, all levels | Beginner-friendly above all, in story style. Every method with all its parameters, and the math where there is any. More content is fine, if it is well made and structured, and a little formal where needed. Python Deep dive comes first |
| 28 Dec 2026 | Graphs | Written in the same way as Inferential statistics, with more diagrams and more interactives, if they help. Search first for the interaction that teaches best |
| 28 Dec 2026 | All | Show where an idea helps in AI, ML and DL, whenever it is important, but not too much, so that learners stay engaged |
| 28 Dec 2026 | All, after Descriptive statistics | The main session researches and writes everything itself, and one agent reviews and improves it. Replaces the two agents |
| 28 Dec 2026 | All, from Descriptive statistics on | Two agents for each new section: the first researches and writes, the second investigates and improves |
| 28 Dec 2026 | All | Whenever a concept will be hard for a beginner, add the best diagram: from the internet or our own. Not everywhere |
| 28 Dec 2026 | All, from the next section on | A diagram in a question of “Check yourself” or at the end of a section, only when the question itself demands one |
| 28 Dec 2026 | All | Diagrams where a concept is hard to grasp, not everywhere. Search first for the kind that explains it best |
| 28 Dec 2026 | All | Keep this file: the tone and the requests for each section and subject, so that later sessions find the tone. Deep learning may need other rules |
| 27 Dec 2026 | Math | Calculus alone and with one reviewer, to save tokens. Optimizers only by name, and taught in deep learning |
| 27 Dec 2026 | Math | 8 to 10 exercises in “Check yourself” |
| 27 Dec 2026 | Math | Linear algebra like Basic math: research, the same story, beginners, both levels, checked on phone and laptop |
| 27 Dec 2026 | Math | Basic math: research first, the same story, formulas where needed, interactives where useful |
| 27 Dec 2026 | All | Explain every parameter of every function, and the math behind it, permanently |
| 27 Dec 2026 | Math | Two levels, split by what ML needs |
| 27 Dec 2026 | Code | Joins, random numbers and comprehensions belong to Move on. Every exercise can be tried again |
| 26 Dec 2026 | Code | NumPy with its own way of learning, formal and with a storyline. Pandas and Matplotlib for complete beginners |
| 26 Dec 2026 | Code | 4 public and 4 private cases, a professional editor, writing code instead of clicking |
| 26 Dec 2026 | Code | Files in Move on. Classes and objects in the Deep dive, for PyTorch |
| 26 Dec 2026 | Section 2 | Math and Code apart. Exercises teach from the mistake. Practice sets: moderate, hard, really hard |
| 25 Dec 2026 | All | Everything as a story. Teach, don’t summarize. Clear structure, few relevant interactives, not like a book |
| 25 Dec 2026 | Section 1 | What ML is, Regression (plots of land) and Classification (with clustering first). History only in the first lesson |
| 24 Dec 2026 | All | Visual, code and math for each topic. Show the basic formula when a term such as squared loss is named. Interesting cases, not only clean lines |
