# NeuralGrad

Domain: neuralgrad.com (purchased)
Status: in development. The theory and visualization part of the first lesson, linear regression, is built.

Run it locally with `npm install` and `npm run dev`, then open http://localhost:3000.

## Vision

A website where anyone, including a complete beginner, can learn AI from the ground up: machine learning, deep learning, NLP, computer vision, LLMs and agentic workflows, through to deployment.

Learning should be truly interactive, not passive. Someone who completes it should be able to learn anything new in the field and be capable of working at a large institution, so the content must be industry relevant.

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

### Phase 1 (current focus)

1. Pre-ML: what a beginner needs before ML
2. Machine learning
3. Deep learning, up to transformers
4. LLMs

### Later: separate tracks

- NLP
- Computer vision
- Agents and agentic workflows
- Deployment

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
- Accounts are needed, to save progress and code.
- Code runs in the browser for early ML. Deep learning is still to be decided.
- Hosting: Cloudflare Workers (static pages). Accounts and database: Neon, with Google sign-in.

## First lesson

Linear regression, then pre-ML. The theory and visualization part is built first, then code, math and test.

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
- Is LLMs part of Phase 1, or the first thing after it? (Listed in Phase 1 for now.)
- Where does code run for larger deep learning models?
- Can people try a lesson before signing in?
