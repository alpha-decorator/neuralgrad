# NeuralGrad

Domain: neuralgrad.com (purchased)
Status: live but unannounced (see Launch plan). Built so far: the home page, Section 1 (three pages), and three lessons parked for Section 3.

Run it locally with `npm install` and `npm run dev`, then open http://localhost:3000.

## Vision

A website where anyone, including a complete beginner, can learn AI from the ground up: machine learning, deep learning, NLP, computer vision, LLMs and agentic workflows, through to deployment.

Learning should be truly interactive, not passive. Someone who completes it should be able to learn anything new in the field and be capable of working at a large institution, so the content must be industry relevant.

It should also feel like one story. Each lesson follows a thread: a person, a place or a problem, something that goes wrong, then the idea that fixes it. Every topic ends with the question that the next one answers. This applies to every lesson, including code and math.

## The problem we are solving

Popular ML books are hard to get through sentence by sentence. Here, people read and interact with the data side by side, so the theory never feels like a wall of text.

## Who it is for

- Beginners starting from zero
- Interns and job seekers
- Senior people who know half of a topic and want to fill a specific gap, so every topic must be searchable and useful on its own

## Three levels for every topic

1. **Understand**: theory plus interactive visualization. Learners pick different types of data, play with them, and see how the algorithm behaves.
2. **Code**: implement the topic.
3. **Math**: the full derivations.

The Understand level still shows the basic formulas (such as squared loss) and explains every symbol with a real example.

Code comes before Math by default.

## Depth of the visualizations

Not just a line drawn through clean points. Each topic explores "what if" cases, for example:

- What if the data is bimodal?
- What if it is left-skewed?
- What if it has many dimensions?
- What if it is not linearly separable, and how do kernels help?

We study each topic properly ourselves before building its lesson.

## Practice and exercises

**After every section**: a short practice set on that topic, not just a quiz. It combines all three levels, followed by a test:

1. Visualize it
2. Write the code
3. Work through the math

**After every 5 or 6 sections**: a larger exercise section with three levels:

1. **Practice**: easy data, solvable from the lessons alone.
2. **Real World**: harder, realistic data that needs extra reading and practice.
3. **Expert**: very hard, a challenge even for a senior employee.

## Curriculum

Six groups with 18 sections. Two are live, Deep Learning is next, and the others are coming soon.

**Start Here**

1. Basics of AI and ML (built): what ML is, regression, classification. No code, no formulas.
2. Pre-ML Foundations: two separate tracks. The Move on level of the code track is written (`/python/*`, `/numpy/*`, `/pandas/*` and `/matplotlib/*`, each with a practice set), and so are Basic math and both levels of Linear algebra, of Calculus, of Descriptive statistics, of Probability, of Inferential statistics and of Graphs; the rest is an outline.
   - **Math**: basic math (skippable), linear algebra, calculus and optimization, descriptive statistics, probability, inferential statistics, graphs. Each part except basic math has two levels: *Move on* holds what later lessons need, and *Deep dive* what is very mathematical or rarely used in ML. The split goes by need, not by difficulty, and nothing in *Move on* depends on *Deep dive*. Sections 3 and 4 will use the same two levels.
   - **Code**: Python, NumPy, Pandas and Matplotlib, each in three levels. *Move on* is just enough to continue, *Deep dive* is junior developer level, and *Expert* comes later. The *Move on* level of all four is written, and so are the *Deep dive* of Python (nine lessons and a practice set, from unpacking to a small PyTorch), of NumPy (six and a practice set, around a film of forty noisy pictures), of Pandas (six and a practice set, around a report and a bank that disagree) and of Matplotlib (five and a practice set, around a misleading chart in the newspaper). When Section 3 is written, its lessons on judging a model should link to the optional Matplotlib lesson “Advanced charts”.
   - Every lesson ends with easy exercises. Moderate and hard exercises also sit inside the lessons. Every level, in math and in code, ends with a practice set: moderate, hard and really hard. Basic math is written completely: eight lessons (`/math/*`) and its practice set. Linear algebra has seven lessons and a practice set in *Move on*, and three lessons and a practice set in *Deep dive* (`/linear-algebra/*`). Calculus has five lessons and a practice set in *Move on*, and two lessons and a practice set in *Deep dive* (`/calculus/*`); its optimizers beyond gradient descent are taught in Section 4. Descriptive statistics has six lessons and a practice set in *Move on*, and one lesson and a practice set in *Deep dive* (`/statistics/*`). Probability has eight lessons and a practice set in *Move on*, and three lessons and a practice set in *Deep dive* (`/probability/*`). Inferential statistics has five lessons and a practice set in *Move on*, and one lesson and a practice set in *Deep dive* (`/inference/*`). Graphs has three lessons and a practice set in *Move on*, and three lessons and a practice set in *Deep dive* (`/graphs/*`). With it, the Math track is written completely.
   - A wrong answer is a chance to teach: the exercise finds out which mistake was made and explains that one.

**Core Machine Learning**

3. Machine Learning: Supervised and unsupervised learning, messy data, evaluation, recommendations, time series
4. Deep Learning (next): From a single neuron to the Transformer, with theory, code and build-it-yourself labs
5. Reinforcement Learning: Rewards, Q-learning, policy gradients, PPO

**Vision, Voice and Image Generation**

6. Computer Vision: Detection, segmentation, vision transformers
7. Speech and Voice AI: Audio basics, speech recognition, text to speech, voice assistants
8. Generative Models: Autoencoders, VAEs, GANs, diffusion

**Language Models**

9. Large Language Models: Tokenization, embeddings, how LLMs work, how they are trained, multimodal models
10. Fine-Tuning LLMs: Preparing data, LoRA and QLoRA, preference tuning
11. Model Compression and Quantization: Quantization, pruning, distillation, fast inference, on-device models

**Build with AI**

12. Prompt Engineering and LLM APIs: Prompt design, structured output, tool calling, streaming
13. RAG: Chunking, embeddings, vector search, reranking
14. AI Agents and Context Engineering: Tools, MCP, memory, and choosing what the model sees
15. AI in Production: System design, deployment, monitoring, cost

**Test and Trust**

16. LLM Evaluation: Benchmarks, LLM as a judge, testing RAG and agents
17. AI Security: Prompt injection, jailbreaks, data leaks, defences
18. AI Safety, Ethics and Policy: Bias, privacy, explaining models, AI laws

Two areas stand beside the sections, without numbers: **Practice** (Projects, Interview Prep) and **Explore** (LLM Leaderboard, Compression Leaderboard, Papers Explained, Glossary).

Groups, sections, order, descriptions and statuses are in `curriculum` and `areas` in `lib/course.ts`. To open a section, give it lessons and change its `status` to `"live"`. To open a page of Practice or Explore, set its `href`, too. All of them are on `/curriculum`. The home page only presents the project; its film and its plans are in `lib/home.ts`. Practice is hidden until one of its pages is open.

The outline of Pre-ML lives in `lib/foundations.ts`. The sections, pages and topics live in `lib/course.ts`, which also draws `/curriculum` and the contents list of each page. A topic leaves out code or math when it adds nothing.

Parked for Section 3: `/linear-regression` (theory part), `/start/find-groups` (clustering) and `/start/a-whole-project` (workflow). They work, but nothing links to them.

### Later: separate tracks

- NLP

## UI principles

- UI is a top priority, not a finishing touch.
- Professional and interactive at the same time.
- It must grab and hold attention so people keep learning.

## Timeline

Rough estimate: 6 months for ML and deep learning alone. Revisit after the first lesson is finished.

## Launch plan

1. **Quiet launch**: put the site live without announcing it, and test it on different devices.
2. **Public launch**: once Pre-ML and ML are complete. Collect feedback and recommendations from learners.
3. Deep learning and LLMs follow after the public launch.

## Product decisions

- Free to start with.
- Accounts are needed, to save progress and code. The site works fully without one. The pages are built, and at login the progress of the browser moves into the account, but Neon isn’t connected yet, so nothing links to them.
- Code runs in the visitor’s browser for early ML, with Pyodide served from our own site, so it is free and needs no server. Deep learning is still to be decided.
- File reading is taught in the Move on level of Python, because every ML project starts with it. The Python Deep dive centers on classes and objects, and ends with a small PyTorch, to prepare for the real one.
- Hosting: Cloudflare Workers (static pages). Accounts and database: Neon, with Google, GitHub and email.
- Learners can speak their question to the tutor. The speech is turned into text on their own device (TinyASR), after a download of 35 MB.
- The tutor in the lessons is free for everybody: a small language model runs in the browser and is downloaded from Hugging Face. The download asks first, and can be paused or cancelled. Learners can use their own API keys instead (OpenRouter, Claude, OpenAI, Hugging Face, or another key that the site recognizes; with an account, it is saved there encrypted and works on all their devices, unless they choose “Only this device”), also on phones and tablets.

## First lesson

The first thing a learner sees is `/basics/what-is-ml`. The first full lesson is linear regression: its theory part is built, and code, math and test follow after Pre-ML.

## Future idea: adaptive learning

Later, use AI to judge each learner's level from how they are doing, and give different lessons to different levels. Not part of the current build, but keep it in mind when deciding what progress data to save.

## Suggestions from Claude (not yet agreed)

- Make the top exercise level hard through judgment (leakage, drift, choice of metric), not only messier data.
- Limit each topic to the 3 to 5 "what if" cases that matter most.
- Let people search by problem ("my data is skewed") as well as by topic name.
- Show prerequisites on each topic page so people can jump in anywhere.
- Have someone with ML experience check each lesson, and test it with a few real learners.

## Open questions

- How are the hardest exercises graded?
- Where does code run for larger deep learning models?
