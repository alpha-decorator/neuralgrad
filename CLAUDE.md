# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

NeuralGrad (neuralgrad.com) teaches AI from the ground up through interactive lessons. `README.md` holds the product vision, curriculum, decisions and open questions: read it before planning a new lesson.

Read `WRITING-BRIEF.md` before planning or writing a lesson: it holds the storytelling, the tone and what the user asked for, separately for each section, track (Math, Code) and subject. When the user asks for something new about content, tone or exercises, add it there. A section without a brief gets one before its first lesson.

Read `LESSON-GUIDE.md` before writing or changing a lesson: it holds the structure, writing style and formatting that all lessons share.

## Commands

```bash
npm install          # once
npm run dev          # http://localhost:3000
npm run typecheck
npm run check-code                         # every Python sample, guess, solution and typical mistake (slow)
npm run check-code -- pandas               # one book: python, python-deep, numpy, numpy-deep, pandas, pandas-deep, matplotlib or matplotlib-deep
npm run check-code -- math                 # only the math problems, in seconds
npm run check-code -- matplotlib 1/4       # a quarter of it, so that parts can run side by side
npm run wants -- pandas --show             # work out the expected results again, and print them
npm run build                              # static export to out/
npm run chat-test                          # chatbot experiment (chat-test/, not on the site): http://localhost:4317/chat-test/

# Publish. Build first: wrangler uploads whatever is already in out/.
npx wrangler deploy                          # neuralgrad.com
npx wrangler deploy --dry-run                # check without publishing
npx wrangler deploy -c www/wrangler.jsonc    # the www redirect, a separate Worker
```

There is no linter or unit test suite. `check-code` tests the lesson code, and it can’t pick a single sample, so use the smallest part. The parts of a book (`1/4` to `4/4`, one digit each) don’t depend on each other: run them at the same time, and more than about five at once overload the computer. A line that begins with “check by hand” is not an error. For everything else, check changes with `typecheck`, `build` and a browser, in both themes and at phone and desktop widths. Pushing to GitHub does not update the live site. An upload with many new files can take several minutes, so don’t give `wrangler deploy` a time limit. If it is cut off, the old site stays, and the next run continues with the files that are missing.

`typecheck` also reads the page list that the last build wrote to `.next/types`. After removing or renaming a page, build first, or it reports missing modules. Don’t run it while a build is running: it then reports that `./routes.js` is missing.

## Architecture

**Static only.** Next.js App Router with `output: "export"`, served as Cloudflare static assets. The only server code is `worker/index.mjs`, which answers `/api/` (see Accounts), so route handlers, middleware, server actions and Next.js redirects are unavailable. Response headers live in `public/_headers`.

**Two kinds of lesson page.** New lessons follow the first.

1. *Stepped lessons* (`app/basics/*`, Section 1). The page is a server component: `<Doc at={n}>` holding one `<Topic of={n} id="...">` per step.
   - `lib/course.ts` is the source of truth. It holds the sections, lessons and topics, and feeds the home page, footer, contents list, step headings, takeaways (`keep`) and leading questions (`then`). Each `<Topic id>` must match an id there. To add a step, edit both files.
   - `components/Stage.tsx` shows one topic at a time, keeps it in the address (`#topic`), restores the reader’s place, and draws the dock and finish screen. `Trail` is the progress curve. The dock counts the exercises of the open topic (elements with `data-task`), keeps its button quiet until they are solved, and steps aside while the learner works in a panel that reaches below it.
   - Interactives are client components: `Land`, `FitLine`, `Cases`, `Groups` and `Vote` use data from `lib/play.ts`; `Algos` compares the small models in `lib/algos.ts`; `Ask` is one question, `Sorter` a set of quick ones.
   - History appears only in the first lesson, as a story: `components/Story.tsx` with chapters from `lib/history.ts`. `Develop` forms each picture out of dots; chapters without a free photo use a dot drawing. Use only freely licensed photos (saved in `public/history/`, cropped 4:5) and always keep the credit, source link and licence.
2. *Long scrolling pages* (`app/linear-regression`, `app/start/*`), parked for Section 3 and not linked. They are full-width `.scene` sections (plain, `.tint` or `.dark`), each holding one client component.
   - `lib/cases.ts` defines the "what if" datasets of `/linear-regression`; `components/Lab.tsx` renders them. To add a case, add its dataset to `sets` in `lib/data.ts`, an entry in `cases`, and a `<id>Fix` formula in `lib/formulas.ts` if it has a fix.
   - `components/Lesson.tsx` frames `app/start/*`, with data in `lib/first-look.ts`.

**How learner code runs.** `Code.tsx` → `run` in `lib/run.ts` → `public/py/worker.js` → `handle` in `public/py/harness.py`, which runs, checks (`judge`, then `compare`, `diagnose` and the slips) or steps through it. `check-code` and `wants` load the same harness in Node, so a change to it affects all eight books: check them all. It also imports the learner’s own `.py` files (`files` of a snippet, folders included), shows objects in Step by step, and accepts a test `call` of several lines, whose last line is the value.

The lesson data in `lib/` is therefore loaded both by Next.js and directly by Node. Those files import each other with the ending (`./lab.ts`), never with `@/`, and contain only types that Node can strip (no enums, no JSX).

**Python lessons** (`app/python/*`, Section 2) are stepped lessons too: `<Doc book="python" at={n}>`. `books` in `lib/course.ts` lists the runs of lessons; their topics are in `lib/python.ts`, and the outline of Section 2 is in `lib/foundations.ts`.

- `components/Code.tsx` is the editor: `<Code {...code.id} />`. Samples and tasks live in `lib/python-code.ts`, the first task of each last page in `lib/python-drills.ts`, and the practice set in `lib/python-practice.ts`. It looks like a real code editor (the user asked for this), so its file tabs and result tabs are square and don’t use `Pick`. Run `npm run check-code` after changing one. An id is also the key of the learner’s saved version, so never rename it.
- Python is Pyodide in a worker (`public/py/worker.js`), and `public/py/harness.py` runs, checks and steps through code. `lib/run.ts` talks to it. Every run starts fresh; samples don’t share variables. `scripts/copy-python.mjs` copies Pyodide into `public/pyodide/` (not in git) before dev and build.
- Python lessons ask for code, not for clicks: the learner types a prediction (`guess`), and then changes each sample against tests (`lib/python-moves.ts`). Don’t add option buttons or `Sorter` there.
- Every topic also has a deeper section with the exact terms and a short example (`<Shown {...shown.id} />` from `lib/python-shown.ts`, whose output `check-code` verifies).
- The structure of a Python topic: the story, the program, numbered sections with standard names as headings (“Slice notation”, not “How to read it”), then “Functions and parameters” from `lib/python-args.ts` and “Key terms” from `lib/python-terms.ts`. The other code books have the same files. `scripts/check-args.mjs`, a part of `check-code`, fails if a lesson uses a function or keyword that no topic has explained, or if a default is wrong. `goals` in `lib/python.ts` opens a lesson. Remarks use `components/Note.tsx`, which has only three kinds: Common mistake, Good practice, In machine learning. `Toc` lists the sections of the open topic from its `h3`s.
- `components/Problems.tsx` shows a practice set as a list with one workspace: 8 problems per level. Well-known interview problems are fine, but in our own words, never copied.
- Exercises teach from the mistake. `lib/python-slips.ts` lists the typical wrong programs of each task; a learner’s code that gives the same results gets that explanation. Other mistakes are judged by `compare` and `diagnose` in the harness. Every new task needs a `level` (easy if left out), its own slips, and exactly 8 cases with input and output: tests with a `want` and no `say`, most of them in `lib/python-examples.ts`. `lib/show-examples.ts` makes the first 4 public and the other 4 private: the learner sees only whether a private case passes, and the explanation must never show its values. They are hidden on screen, not secret, because everything runs in the browser.

**Python Deep dive** (`<Doc book="pythonDeep" at={n}>`, also in `app/python/*`): the outline is `pythonDeep` in `lib/python.ts`.

- Samples are in `lib/python-deep-code.ts` (exported as `deep`, together with all exercises), exercises in `lib/python-deep-tasks.ts`, the practice set in `lib/python-deep-practice.ts`, results in `lib/python-deep-wants.ts` (generated by `npm run wants -- python-deep`), and terms, parameters and text examples in `-terms`, `-args` and `-shown`. `listed` in the last one holds code that is only read, such as terminal commands and real PyTorch.
- `lib/python-deep-files.ts` has the modules in the tabs. `tiny.py` is the small PyTorch as it stands at the end of the lesson: the text quotes its numbers, so check the text after a change there.
- A slip must never run forever: the browser runs the slips, too, to find the learner’s mistake.
- One story: three stands, one program, and the owner’s wish for a number for tomorrow. Diagrams are in `components/diagrams/python.tsx`.

**A new code book** is registered in `books` in `lib/course.ts`, in `components/Stage.tsx` (its `-args` and `-terms`), in `lib/foundations.ts`, and in all three scripts: `check-code.mjs` (`names` and `exported`), `check-args.mjs` and `wants.mjs`. In a slip, `[from, to, why]`, `from` must occur exactly once in the solution, and no two slips of a task may give the same results.

**Math lessons** (`app/math/*`, Section 2): `<Doc book="math" at={n}>`, topics in `lib/math.ts`. The eight lessons of Basic math tell one story: the tea business wants a fourth stand, and each lesson solves one part of the plan. The outline in `lib/foundations.ts` reads them from there.

- Problems use `components/Solve.tsx`: those inside the lessons are in `lib/math-exercises.ts` (key: lesson/topic, shown by `<Sums of={…} />`), the practice set in `lib/math-problems.ts`. `by` proves each answer and each slip in Python: `npm run check-code -- math` takes seconds. Ids are the keys of saved progress, so never rename one.
- `components/Text.tsx` has the text blocks `P`, `Facts`, `Points`, `Steps` and `Terms` (from `lib/math-terms.ts`). In them, $…$ is a formula (`lib/say.ts`), **…** is bold and `…` is code. Server only. Split a long `<Eq>` into an array of lines, or it is wider than a phone.
- Diagrams are still pictures in `components/diagrams/` (`math.tsx`, `algebra.tsx`, `calculus.tsx`), drawn on the server with the tools in `draw.tsx`: `Fig` is the frame with a description (`label`) and a caption (`note`), `Pane` one picture of at most 340px, `plane` a coordinate plane, `eye` and `Land` a look at space. `marks.tsx` is shared with the interactives, so keep KaTeX out of it. Panes stand below each other on a phone, so a caption says “the second picture”, not “on the right”. `LESSON-GUIDE.md` says when a diagram is needed.
- Interactives are in `components/math/<lesson>.tsx`, built from `kit.tsx`: `Play` is the frame (task, live numbers, what it showed), `useWon` keeps a goal reached, `Guess` asks for a prediction before anything moves, `Plane` is a coordinate plane with equal units, `Arrow` a vector. Learners reach a goal by dragging, sliding or typing. No multiple choice.
- A new math subject is registered in four places: `books` in `lib/course.ts`, `lib/foundations.ts`, the terms in `components/Text.tsx`, and the imports and the loop over problems in `scripts/check-code.mjs`. Without the last one, its problems are never checked, and nothing warns you. Terms of all math books share one object with the key lesson/topic, so a lesson needs a slug that no other math book uses.
- The error “everything is additive” gets its name in Functions and returns in later lessons.
- **Linear algebra** (`app/linear-algebra/*`) has the same structure and two books, one for each level: `algebra` (Move on, eight lessons) and `algebraDeep` (Deep dive, four), both in `lib/algebra.ts`. Its data is in `lib/algebra-exercises.ts`, `lib/algebra-problems.ts` and `lib/algebra-terms.ts`, and `check-code -- math` checks it too. The story of Move on: the fourth stand gets a character of its own (spice tins, a sign with the letter F, tastes, a forecast, regulars who change stands, a table of ratings). In Deep dive, Gita finds an old map and a notebook.
- Its interactives are in `components/algebra/<lesson>.tsx`. `components/algebra/kit.tsx` holds a matrix as its two columns (`M`), the arrow tip that snaps to whole numbers (`Tip`), the moved `Grid` and the letter F (`Sign`). Vectors that a matrix works out, such as Av, can’t be dragged. Don’t call a color dark or white in a text, because ink is light in the dark theme.
- **Calculus** (`app/calculus/*`): two books in `lib/calculus.ts`, `calculus` (Move on, six pages) and `calculusDeep` (Deep dive, three). Its data is in `lib/calculus-exercises.ts`, `lib/calculus-problems.ts` and `lib/calculus-terms.ts`. One story: a tea machine with a heat and a time dial, whose complaints C(x, y) = (x − 5)² + 2(y − 3)² + 4 return in every lesson. In Deep dive, Gita builds a test machine with two meters, and then watches tea leaves in the pot. `components/calculus/kit.tsx` has this function, its map of the dials (`DialMap`) and its contour lines (`Rings`). Momentum, NAG, Adagrad, RMSprop and Adam are only named, at the end of Gradient descent, because they belong to the deep learning lessons (the user asked for this).
- **Descriptive statistics** (`app/statistics/*`): two books in `lib/statistics.ts`, `statistics` (Move on, seven pages) and `statisticsDeep` (Deep dive, two). Its data is in `lib/statistics-exercises.ts`, `lib/statistics-problems.ts` and `lib/statistics-terms.ts`. One story: the owner wants one honest page about the first season of the fourth stand, and each lesson adds a line to it. The 90 days are in `lib/season.ts`; the text, the interactives and the diagrams all use them, so check every number in the text after a change there. Conventions: divide by n unless a text says “sample”, and a quartile or percentile stands at the position 1 + (n − 1)p, the default of NumPy and Pandas. Exercises whose result would differ under another rule explain that rule as a slip. That rain divides the season into two groups comes out only in Center, so don’t give it away before.
- **Probability** (`app/probability/*`): two books in `lib/probability.ts`, `probability` (Move on, nine pages) and `probabilityDeep` (Deep dive, four). Its data is in `lib/probability-exercises.ts`, `lib/probability-problems.ts` and `lib/probability-terms.ts`. One story: a countdown to the town festival, from the dice game (a 7 wins a cup for 30 rupees) to the orders sent with a lamp. `lib/chance.ts` has the exact numbers (dice, binomial, normal, the delay of the milk cart, the table of teas and samosas, entropy) for the interactives and diagrams, so check the text after a change there. Conventions: maximum likelihood divides by n, and in a transition matrix a column is today and a row tomorrow, as in Linear algebra.
- **Inferential statistics** (`app/inference/*`): two books in `lib/inference.ts`, `inference` (Move on, six pages) and `inferenceDeep` (Deep dive, two). Its data is in `lib/inference-exercises.ts`, `lib/inference-problems.ts` and `lib/inference-terms.ts`. One story: the owner needs a loan for a bottling machine, and Nila at the bank answers each claim with a question. `lib/sample.ts` has the numbers that the text, the interactives and the diagrams share (bottles per household, the nine bottles, the cups, the two labels, the t-distribution), so check the text after a change there. Conventions: σ is estimated with n − 1, means use t, and a p-value is always explained with “if H₀ were true”. ANOVA is only named.
- **Graphs** (`app/graphs/*`): two books in `lib/graphs.ts`, `graphs` (Move on, four pages) and `graphsDeep` (Deep dive, four). Its data is in `lib/graphs-exercises.ts`, `lib/graphs-problems.ts` and `lib/graphs-terms.ts`. One story: Hari, who knows every lane by heart, is ill. `lib/net.ts` has every graph of the section (with positions in a picture 340 wide) and the algorithms that the text, the interactives and the diagrams share, so check the text after a change there. `components/diagrams/net.tsx` draws nodes and edges for both, without KaTeX. `components/graphs/kit.tsx` makes them tappable (`TapNet`, with keys and a wide target). `asks` holds the graphs of the questions, drawn by `askFigs`. Conventions: neighbors come in the order of the alphabet, a wrong tap gets its own explanation, and a weight is a time in the town but a price for the cables.
- The editor (CodeMirror, `components/editor.ts`) is imported only when it is first seen.

**NumPy lessons** (`app/numpy/*`, Section 2): `<Doc book="numpy" at={n}>`, topics in `lib/numpy.ts`, terms in `lib/numpy-terms.ts`. Same structure as Python, but a more formal tone and one mystery: a damaged picture (`lib/signal.ts`) arrives as numbers and each lesson repairs a part. Never say in the text what it shows, or that a message is hidden, before the learner’s own code reveals it.

- Samples are in `lib/numpy-code.ts`, exercises with their slips in `lib/numpy-tasks.ts`. Expected results aren’t typed: `npm run wants -- numpy` works them out from the solutions into `lib/numpy-wants.ts`. Run it after changing a case, and read the result.
- `from viewer import show` draws an array on the page (`show` in the harness, `components/Picture.tsx`).
- `components/Aim.tsx` is the puzzle in which a typed index lights up cells (`lib/numpy-aims.ts`).
- The files of NumPy, Pandas and Matplotlib are in `vendor/pyodide/` (in git, because npm doesn’t have them). Each library is loaded only when code mentions it. A new Pyodide version needs new files.

**NumPy Deep dive** (`<Doc book="numpyDeep" at={n}>`, also in `app/numpy/*`): the outline is `numpyDeep` in `lib/numpy.ts`.

- Samples are in `lib/numpy-deep-code.ts` (exported as `nd`, together with all exercises), exercises in `lib/numpy-deep-tasks.ts`, the practice set in `lib/numpy-deep-practice.ts`, results in `lib/numpy-deep-wants.ts` (generated by `npm run wants -- numpy-deep`), and terms, parameters and text examples in `-terms`, `-args` and `-shown`. Diagrams are in `components/diagrams/numpy.tsx`.
- One mystery: `film.npy`, forty noisy pictures of the same piece of sky. `film()` in the harness makes it from a seed, and a program gets it when its `files` name it. The text quotes many of its numbers (16 bright pictures, the limit of 60, the line), so check the text after a change there. Never say in a text, an exercise, a hint or `lib/numpy.ts` what the film shows, before the learner’s own program does it in the last lesson.
- Pyodide answers nan where NumPy on a computer raises `LinAlgError: Singular matrix`. The lesson says so; don’t build an exercise on it.

**Pandas and Matplotlib lessons** (`app/pandas/*`, `app/matplotlib/*`, Section 2) have the same structure and are written for people who have never used a table or a chart library. Data comes from `lib/stall-data.ts`: a made-up tea business, plus Anscombe’s four sets.

- Pandas is a case: takings fall from 15 June, a helper is suspected, and the learner finds a price typed as 2.5 instead of 25. Don’t give this away before “Following the trail”, and not in `lib/pandas.ts` at all, because the home page shows it.
- Exercises are built by `lib/lab.ts` from short descriptions in `lib/pandas-tasks.ts` and `lib/matplotlib-tasks.ts`. A case with `|` in it is a small table, `start` is code that is already there, `post` stands below the function, and `also` is one more import line. Run `npm run wants -- pandas` (or `matplotlib`) after a change, with `--show` to read the results.
- Charts are divided into Basic charts and Advanced charts (optional), and not into ML and DL charts (the user asked for this).
- A chart is judged by `look` in the harness, which describes it in words. Colors count only with `colors: true`. `wants` also draws the goal pictures into `public/charts/`: look at them, because a course about clear charts can’t show unclear ones.

**Pandas Deep dive** (`<Doc book="pandasDeep" at={n}>`, also in `app/pandas/*`): the outline is `pandasDeep` in `lib/pandas.ts`.

- Samples are in `lib/pandas-deep-code.ts` (exported as `pdx`, together with all exercises), exercises in `lib/pandas-deep-tasks.ts`, the practice set in `lib/pandas-deep-practice.ts`, results in `lib/pandas-deep-wants.ts` (generated by `npm run wants -- pandas-deep`), and terms, parameters and text examples in `-terms`, `-args` and `-shown`. Diagrams are in `components/diagrams/pandas.tsx`.
- One case: the report for September says 295,305 rupees, and the bank paid 201,210.50. `lib/order-data.ts` makes the files from a seed, and the text quotes many of their numbers, so check the text after a change there. Each lesson finds one reason. That the payment company took the fee of the Harbor twice for one week comes out only at the end of “Advanced grouping”, so don’t hint at it before, and not in `lib/pandas.ts` at all.

**Matplotlib Deep dive** (`<Doc book="matplotlibDeep" at={n}>`, also in `app/matplotlib/*`): the outline is `matplotlibDeep` in `lib/matplotlib.ts`.

- Samples are in `lib/matplotlib-deep-code.ts` (exported as `pltx`, together with all exercises), and the other files are named like those of Pandas. `charts.py`, the module of the last lesson, is in the first one. Diagrams are in `components/diagrams/matplotlib.tsx`.
- One story: a newspaper prints a misleading chart about the queue at the Station, and the town council will vote. `lib/queue-data.ts` makes the data from a seed, so check the text after a change there. When and why people wait long comes out in “Showing spread”. Don’t say it in `lib/matplotlib.ts`, because the home page shows it.
- `look` in the harness must describe everything that an exercise asks for, or a wrong chart passes. If `check-code` says “this mistake passes every test”, extend `look`, and then run `wants` for both Matplotlib books.

**Tutor.** Every stepped lesson has a chat (`Doc` renders `Tutor` and `TutorButton`). A language model runs in the learner’s browser with WebGPU, so it needs no server and no API: `public/tutor/worker.js` runs it with WebLLM from a CDN, and the model is downloaded only after a click. `lib/tutor.ts` holds the conversation outside React, so it goes on when the lesson changes. `lib/screen.ts` turns the open topic into text, `lib/rich.ts` formats the answers.

- There is one model (the user asked for this). A smaller one (Qwen3.5 0.8B) was removed, because it gave wrong answers. Only a browser without WebGPU or `shader-f16` can’t download it, and then the hints of the lesson are left. For a light device or little space, `risk` in `lib/tutor-model.ts` gives a warning, never a ban (the user asked for this, because a strong laptop was refused). `tidy` deletes other models before it looks at the space.
- The model is Qwen3 1.7B with a smaller vocabulary. It did better on our questions than Qwen3.5 2B. `node chat-test/trim.mjs <from> <to> 98304 .` makes it from the official MLC files plus the matching `lib.wasm`. It keeps every English and code piece; a deeper cut (65,536) changed the answers. The files are in `models/` (not in git), and `npm run chat-test` serves them. Neither `npm run dev` nor the live site has them yet: where to host them is still open. Until then, `data-live` (`early` in `lib/theme.ts`) hides the button of the tutor on neuralgrad.com.
- Chain of thought is on (the user asked for this). If the thoughts end without an answer, `lib/tutor.ts` asks once more without them. Keep the prompt short: longer rules made this small model worse. Hints for exercises come from the lesson, never from the model, because it gives answers away and gets them wrong.
- The download goes on while the learner uses the site, hides the chat or changes the tab, and after a broken connection or a reload it continues where it stopped (the user asked for this). `public/tutor/download.js` saves every 4 MB in the cache `tutor-parts` and puts finished files where WebLLM looks for them, so check it after a WebLLM update. One tab downloads (a Web Lock), the others watch. The model wakes up only when somebody waits for it. `components/TutorLoad.tsx` is in the layout: it shows the progress on pages without a lesson and in the title of a hidden tab, and in a lesson the button of the tutor shows it.
- `components/TutorBanner.tsx` is the banner of the chat, and the scene of the download (the user asked for a dynamic and unique style): the dots stream into the ball, as fast as the data comes, and become the line behind it, with ten checkpoints as stops. Without a connection the stream falls and the way breaks, after a failure the ball falls, too, and at the end a wave runs through the line. The ball belongs only to the download: the banner is the first thing inside the scrolling conversation, so a question pushes it out of sight, and scrolling up brings it back (the user asked for this). It stops drawing when nothing moves.
- An empty chat is alive (the user asked for this): the dots write the words of the section (`words` in `lib/ideas.ts`), one after the other. A dot far from its place is orange, and blue when it has arrived, as a model turns errors into a fit. They avoid the pointer, a tap scatters them, and after three rounds they rest. A rolling ball in pictures of the subject was tried before, and the user didn’t want it.
- The suggestions come from the section on the screen (`lib/ideas.ts`: headings, terms, formulas, programs, pictures, tables), change only with the section, and leave out what was asked. Try a new kind of suggestion with the real model first: “Quiz me” was removed, because it gave the answer away at once.
- From 1100px, `data-tutor="side"` on `html` moves the lesson aside. Between 1100 and 1619px the lesson then stands in the middle of the space that is left, at most 800px wide (the user asked for this). The browser of the user is 1411 × 758, so check that size, too. Below 1400px the chat is 368px and the lesson 720px (`--chat` and `--room`), because the lesson needs a margin on both sides. Below 1620px the lesson then takes its one-column shape, so a new rule for wide screens in a lesson needs a look with the tutor open. Test it with the contents list folded, too (`.toc.shut`, saved in the browser): its `:has` rules are stronger than plain ones, and once squeezed the whole lesson into 24px.
- `chat-test/` compares models and prompts with fixed questions (`questions.js`). `npm run chat-test` also serves the last build.

**Data.** `lib/stats.ts` has the pure math and the seeded random generator. Datasets are seeded, so every visitor sees the same points and the lesson text can make claims about them. If you change a seed or generator, check that the text is still true.

**Home page.** `components/Paint.tsx` is the cover, a small live classifier. `Curriculum` opens one section at a time; `/#<section id>` opens it from a link. `Outline` starts at Math, the first track, with every part closed (the user asked for this). An open part stays small, so that the next ones remain in sight (the user asked for this): one level at a time and three lessons, the next ones for this learner. One button (“4 more lessons”) brings the others with their topics. Each part of the outline has its own `Grain` picture, found by the part’s name (an unknown name gets the picture of Classification); the lessons inside it have none (the user asked for this).

**Accounts.** `/login`, `/signup` (`components/Entry.tsx`) and `/account`, with Neon Auth and a Neon database. The site stays fully usable without an account.

- The Neon project doesn’t exist yet: `NEON_AUTH_URL` and `NEON_DATA_URL` in `wrangler.jsonc` are empty, and the pages then say that accounts aren’t open yet. So far, everything was tested only with an imitation of Neon. `db/progress.sql` makes the table. Email verification must use codes, not links.
- The browser never talks to Neon. The Worker passes on a short list of requests and puts the session cookie on our own domain, because Safari blocks foreign ones. A new auth request needs an entry in `PATHS`.
- `lib/merge.ts` joins the browser and the account by comparing both with their last common state, so that something removed doesn’t come back. `rev` stops two devices from overwriting each other. Logging out saves first and then clears the browser, and a different learner never gets the progress of the one before.
- For local tests, put the two addresses in `.dev.vars`: `npm run chat-test` answers `/api/`, too, but `npm run dev` doesn’t. `wrangler dev` needs `--host localhost:<port>`, or it refuses the origin.
- Google is written but off (`google` in `lib/account.ts`) until we have our own Google credentials.
- `scripts/name-pages.mjs` runs after each build, because Next.js on Windows gives the prefetch files wrong names. Without it, a page can stay blank after a click.

**Progress.** `lib/place.ts` stores finished topics and the last place in each lesson in localStorage; with an account, `lib/account.ts` saves it there, too. A place is kept for ten later page openings. Next.js can scroll to the top late, so `Stage` holds the restored position briefly. Do not add `scroll-behavior: smooth` to `html`: it made new pages open near the bottom.

**Plots.** Every chart goes through `Plot` in `components/Plot.tsx`. It measures its width, so one SVG unit is one pixel, and passes a `Scale` to a render function. `s.x`/`s.y` convert data to pixels, `s.ix`/`s.iy` convert back. Use `Handle` for anything draggable: it covers pointer capture, touch and arrow keys. `useEased` animates numbers and respects reduced motion.

**Formulas.** `lib/formulas.ts` renders KaTeX to HTML strings. Import it only from server components and pass the strings down as props to `<Tex html={...} />`. Inside a code lesson, use `<Eq />` (`components/Eq.tsx`), a formula with a list of its symbols. Client components may import only its `Formulas` type; importing the module itself ships KaTeX to the browser.

**Styling and themes.** Everything is in `app/globals.css`, with no CSS framework. Some phone rules (`@media`) stand above the base rule of the same class, and then the base rule wins. If a phone rule has no effect, make its selector more specific.

- Colors are variables at the top of the file, one block per theme. Use them instead of fixed values. Dark is the default; light is the visitor’s choice, stored in localStorage and applied by an inline script in `app/layout.tsx` before the first paint.
- `.dark` applies the dark block to one part of a page in either theme (only the parked `.scene.dark` sections use it).
- Canvases read colors with `colors()` from `lib/theme.ts` and must redraw on the `themechange` event.
- The name of the subject beside the logo (`components/Subjects.tsx`) opens the list of all subjects, so that a learner can change without the home page (the user asked for this). It has to look like a part of the header, not like something extra. The list is read from the outline, so a new subject appears by itself, and each link opens the lesson where the learner stopped (`place` in `lib/place.ts`). On phones the list is inside “Contents”.
- A book of five or more lessons shows only three in the header, the open one and its neighbors, and “More” opens the contents (the user asked for this, because a long header is clutter). On the last lesson, the next subject takes the place of the next lesson (`nextSubject` in `lib/subjects.ts`), and “Contents” always names it at the end, so the header leads forward as well as back (the user asked for this).
- Every page has to look professional and minimal on a phone, a tablet and a laptop (the user asked for this). Check 390, 768, 1024 and 1280px.
- Below 900px, `components/Menu.tsx` replaces the links of the header with one “Contents” button: the lessons of the book, the topics of the open lesson, and the way back to the curriculum.
- `flip()` in the same file runs the theme change: a View Transition with a canvas of dust on top. It switches at once where that is unsupported or motion is reduced.
- `Nav` takes section links (`#draw`) or page links, and picks its tone from the `.scene` behind it, so sections of the home page and the long pages need the `scene` class. Stepped lessons do not.

## Teaching conventions

- Teach, don’t summarize. A topic goes: a situation the learner can picture (“Suppose you own a plot of land”), the idea, the interactive, what it just showed, the proper name for it, then the takeaway. Keep one situation through the whole lesson. Short sentences, but never cut an explanation to save space.
- Teach everything as a story. Each lesson is one thread, not a list of facts: a person, a place or a problem, something that goes wrong, then the idea that fixes it. Every topic ends with a question (`then` in `lib/course.ts`) that the next topic answers, and every history chapter does the same (`then` in `lib/history.ts`). Keep it true: no invented scenes or quotes.
- A lesson must not feel like a book: one topic on screen at a time. Use an interactive only when it teaches something no other one does, usually one per topic. Every topic ends with one takeaway (`keep` in `lib/course.ts`), and the last screen collects them.
- Add a diagram wherever an idea is hard to grasp without seeing it, and only there (the user asked for this permanently). First search the internet thoroughly for the kind of diagram that explains this idea best, and then draw it ourselves with the story and the numbers of the lesson, or take a better one from the internet if its license is free, with credit, source and license. Decide this yourself whenever a concept will be hard for a beginner. `LESSON-GUIDE.md`, part 4, has the steps. In sections written from now on, a question in “Check yourself” or at the end of a section may have one too, but only when the question itself demands it (part 5).
- Learners predict before they see the answer.
- Every lesson gives both the code and the math to the fullest (the user asked for this permanently). Each function, method, model or score is taught with all its parameters, and with its formula, symbols and a small example by hand where math is involved. `LESSON-GUIDE.md` has the details.
- The theory level shows the basic formulas and explains each symbol with a real example. Derivations belong in the math level.
- Names in the curriculum are the standard terms (Regression, Clustering), so people can search for them.
- In `lib/history.ts` each chapter has a `part` (the act of the story) and an `idea` (what it added).

## Design conventions

- Color carries meaning on every chart: ink is data, blue is the line, orange is error, green is the better fit. Clusters are the exception: they use `--g0` to `--g4`, always with a different shape too.
- Logo: `components/Logo.tsx` is the vector version of `logo designs/N1 - Curve.pdf`; use `--brand-blue`, `--brand-ink` and `--brand-orange` for it. The ball on the lesson progress curve (`Trail`) is the ball in the logo.
- Look: every page shares the home page’s look (reference: smallest.ai): fine dots (`Paint`, `Grain`, `Dust`, `Develop`), light headline weight, one solid button per view. Sections are bare dot pictures with a name; the lessons inside them are rows on one sheet of glass, in the same theme, so parent and child never look alike. Real `backdrop-filter` blur is only for the header and the dock, because it is slow on large areas. No badges, gradient text or tiny uppercase labels.
- Minimal, but structured. The home page sections stay without boxes. In a lesson only the interactive (`.panel`), tables (`.facts`) and the takeaway (`.keep`) get a frame, a thin line on faint glass; never put a frame inside a frame. Text sits on the page and lists use hairlines that fade out: `.points` for ideas side by side, `.steps` for things in order, `.facts` for comparisons.
- Borders: never a flat, even outline on a frame. Frames share the glass edge (`--rim`, drawn by one `::after` rule in `globals.css`), a hairline that is brighter at the top and fades, with the soft `--depth` shadow. Add new frames to that rule. Chart grids are fine dots with a solid baseline, and diagrams use the same thin lines.
- Tabs are always `Pick` (`components/Pick.tsx`): the glass highlight glides to the new choice. Motion follows thetrata.com: colors fade in 0.3s, a press dims and gives a little at once and eases back slowly (`--glide`), arrows drift on hover. New content after a tap fades in with `.swap-in`. Use the shared press rule in `globals.css`; do not write new ones.
- On wide screens a lesson has headings (`h3`) down the left and their text, lists and tables on the right; interactives span both. This comes from the CSS, so keep topics as a flat list of elements.
- Buttons are reactive: `components/Touch.tsx` (in the layout) and the “Buttons answer the pointer” rules in `globals.css` give a light that follows the pointer, a slight lean and a ripple. A new kind of button joins both lists. The color picker on the cover has no frame at all (the user asked for this): only its color buttons have an edge.
- The header hides while reading down and returns only when the reader scrolls up themselves. A programmatic scroll must set `data-jump` on `html` while it runs, as `Toc` does, or the header jitters.
- The header never has a frame, outline, pill or shadow (the user asked for this permanently). Behind it the page only blurs and fades out with no edge.
- Every button must look like a button. The main one is solid (`.btn`), the others have an outline (`.btn.quiet`). Controls say what to do in words (“Pick a color, then tap anywhere”).
- Dot pictures always start scattered and then gather; never show the finished picture first. `Grain` rests about 90% scattered and gathers almost completely on hover, focus or opening.
- Apple devices get San Francisco from the system font stack and everyone else gets Inter. Apple's license does not allow serving San Francisco as a web font.

## Quiet launch

The site is live but unannounced. Search engines are blocked in two places, and both must be removed for the public launch: `robots` in `app/layout.tsx` and `X-Robots-Tag` in `public/_headers`.
