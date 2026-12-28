import type { Lesson } from "./course";

/** Section 2, Math: Inferential statistics. One story runs through Move on: the owner wants to sell bottled tea and needs a loan for the machine. Nila at the bank answers every claim with a question. */
export const inference: Lesson[] = [
  { name: "Sampling", short: "Sampling", href: "/inference/sampling", about: "Guests ask for tea in bottles. Would the whole town buy it? There are 20,000 adults, and nobody can ask them all.",
    goals: ["Tell a population from a sample, and a parameter from a statistic", "Recognize a sample that misleads", "Draw a sample by chance, in three ways", "Say what a larger sample can repair, and what it can’t"],
    topics: [
      { id: "population", name: "Population and sample", keep: "The parameter belongs to everyone and is unknown. The statistic belongs to the sample, and it is your best guess.", then: "Esha asks 40 people and finds 25 buyers. Nila has one question: “Whom did you ask?”" },
      { id: "bias", name: "Bias", keep: "A biased sample misses in the same direction every time. Ask who had no chance to be in it.", then: "How do you choose 40 people if you can’t even trust your own eye?" },
      { id: "random", name: "Random sampling", keep: "Let chance choose. Then nobody is preferred, not even by accident.", then: "The first sample was too friendly. Wouldn’t it have been enough to ask far more people there?" },
      { id: "large", name: "Law of large numbers", keep: "More answers make the result steady. Only a fair choice makes it right.", then: "A share can be estimated fairly now. Is that also true for every other number, such as a variance?" },
      { id: "estimator", name: "Unbiased estimators", keep: "An estimator is unbiased if it is right on average. For a variance, this takes n − 1.", then: "Can you find out what is wrong with a survey?" },
      { id: "check", name: "Check yourself", keep: "Before you look at a number, ask how it came to you.", then: "Now the names are drawn by lot. “And if you had drawn 100 others?” Nila asks." },
    ] },
  { name: "Central limit theorem", short: "Averages", href: "/inference/central-limit", about: "A hundred households say how many bottles they would buy. A hundred others would say something else. How different could it be?",
    goals: ["Explain what a sampling distribution is", "Work out a standard error for a mean and for a share", "Say why averages follow a bell, and when they don’t"],
    topics: [
      { id: "repeat", name: "Sampling distribution", keep: "A statistic is a random variable. Its distribution shows all the results that you could have got.", then: "The means crowd together, although the households don’t. How close, exactly?" },
      { id: "standard-error", name: "Standard error", keep: "Divide σ by the root of n. That is the typical miss of a mean.", then: "You know how wide the hill of the means is. Why does it always look like a bell?" },
      { id: "clt", name: "Central limit theorem", keep: "Averages of many independent values follow a bell, whatever the single values look like.", then: "Can you say how far an average may stray?" },
      { id: "check", name: "Check yourself", keep: "Ask first: one household, or the mean of many? Then σ, or σ over the root of n.", then: "Nila nods. “So your number may be off. Then don’t tell me one number. Between which two does the truth lie?”" },
    ] },
  { name: "Confidence intervals", short: "Intervals", href: "/inference/confidence", about: "Of 100 people, 34 would buy. The bank wants two numbers, and an honest word about how sure they are.",
    goals: ["Build a confidence interval for a share and for a mean", "Say what 95% means, and what it doesn’t", "Plan how many people you have to ask", "Get an interval by resampling when there is no formula"],
    topics: [
      { id: "interval", name: "Confidence interval", keep: "Estimate, plus and minus a few standard errors. For 95%, it is 1.96 of them.", then: "“95%,” Nila repeats. “95% of what?”" },
      { id: "reading", name: "Reading a confidence interval", keep: "The method hits in 95% of all surveys. One finished interval has hit or missed, and you don’t know which.", then: "This worked with 100 people. What if you only have nine bottles?" },
      { id: "t", name: "t-distribution", keep: "If s replaces σ, the interval needs a little more room. The t-distribution says how much.", then: "The interval is too wide for the bank. How many people would have been enough?" },
      { id: "size", name: "Sample size", keep: "Half the margin costs four times the sample.", then: "All this rests on formulas for means and shares. What do you do with a median?" },
      { id: "bootstrap", name: "Bootstrap", keep: "Draw from your own sample, with replacement, again and again. The spread of the results shows how sure you can be.", then: "Can you say how sure you are?" },
      { id: "check", name: "Check yourself", keep: "Estimate, standard error, a factor: every interval has these three parts.", then: "Now for the taste. Gita says that she can tell bottled tea from fresh tea. She is right with 9 of 10 cups. Could that be luck?" },
    ] },
  { name: "Hypothesis testing", short: "Testing", href: "/inference/testing", about: "Ten cups, some fresh and some from the bottle. Does Gita taste a difference, or is she guessing well?",
    goals: ["Set up a null and an alternative hypothesis", "Work out a p-value, and say what it doesn’t mean", "Decide with a level that was fixed before", "Weigh the two kinds of error, and plan a test that can find something"],
    topics: [
      { id: "null", name: "Null and alternative hypothesis", keep: "Begin with the dull explanation, and ask how well it fits the data.", then: "A guesser can be lucky too. How often would a guesser do as well as Gita?" },
      { id: "p-value", name: "p-value", keep: "The p-value is the chance of data at least this extreme, if the null hypothesis is true. It isn’t the chance that it is true.", then: "1% sounds rare. But who decides what is rare enough?" },
      { id: "level", name: "Significance level", keep: "Fix the limit before you see the data. Then reject, or don’t reject.", then: "A limit of 5% means that you will be fooled at times. Is that the only way to be wrong?" },
      { id: "errors", name: "Type I and type II errors", keep: "A false alarm or a missed effect: with the same data, less of one means more of the other. More data helps against both.", then: "Can you judge a test before you believe its result?" },
      { id: "check", name: "Check yourself", keep: "Write down the null hypothesis first. Everything else is calculated inside it.", then: "One question remains: the label. The new one sold more. “In another week,” Nila says. “With other weather.”" },
    ] },
  { name: "Comparing groups", short: "Comparing", href: "/inference/comparing", about: "A plain label or one with a picture? Twelve days, two groups, and the question of what made the difference.",
    goals: ["Plan a fair comparison", "Test a difference by shuffling", "Give the size of an effect, and not only its p-value", "Protect yourself when you test many things"],
    topics: [
      { id: "ab", name: "Randomized experiment", keep: "Let chance decide who gets what. Then only the treatment and luck are left as reasons.", then: "The picture label sold 5 bottles a day more. How much of that could luck alone do?" },
      { id: "shuffle", name: "Permutation test", keep: "If the label doesn’t matter, you may shuffle it. Count how often shuffling does as well as reality.", then: "The difference is probably real. But is it worth the money?" },
      { id: "effect", name: "Effect size", keep: "The p-value says whether you can see an effect. The effect size and its interval say whether it matters.", then: "Dev has 20 more ideas for labels. Why not test them all, and keep the winner?" },
      { id: "many", name: "Multiple comparisons", keep: "Test 20 useless things at 5%, and one of them will probably shine. Count your tests.", then: "Can you compare two things fairly?" },
      { id: "check", name: "Check yourself", keep: "How was it assigned, how large is the difference, how many did you try?", then: "Nila closes the folder. “One last pile of cases. Then we talk about your loan.”" },
    ] },
  { name: "Practice set", short: "Practice", href: "/inference/practice", about: "Twenty-four problems, from one drawn name to two language models that differ by one percent.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Estimate, standard error, factor. Most answers begin with these three.", then: "The recipe was named here. What if you have to choose it yourself?" },
      { id: "hard", name: "Hard", keep: "Ask what would happen if nothing were going on. Then compare.", then: "Where do people who train models need this every day?" },
      { id: "really-hard", name: "Really hard", keep: "A score without its uncertainty is half an answer." },
    ] },
];

/** Deep dive is a run of its own, so that nobody lands in it by accident. Nothing in Move on depends on it. */
export const inferenceDeep: Lesson[] = [
  { name: "Common tests", short: "Common tests", href: "/inference/common-tests", about: "The loan is granted, and the machine is running. Three questions come up every morning, and each one has a famous test.",
    goals: ["Test a share with a z-test", "Test a mean with a t-test, for one group, two groups and pairs", "Test two categories with the chi-square test", "Choose the test that fits the question"],
    topics: [
      { id: "z-test", name: "z-test", keep: "Distance from the claim, counted in standard errors. Beyond 1.96, it is significant at 5%.", then: "Lids are counted. But the machine fills milliliters, and nine bottles are not many." },
      { id: "t-test", name: "t-test", keep: "The same distance with an estimated s, so compare it with a t-distribution. If the values come in pairs, use their differences.", then: "Counted and measured, both are covered. What if the question is whether two categories belong together?" },
      { id: "chi-square", name: "Chi-square test", keep: "Compare each count with the count that independence would give. Square, divide, add.", then: "Which test fits, if nobody tells you?" },
      { id: "check", name: "Check yourself", keep: "Shares: z. Means: t. Counts in a table: chi-square.", then: "Can you choose and calculate at the same time?" },
    ] },
  { name: "Deep dive practice", short: "Deep practice", href: "/inference/deep-practice", about: "Twenty-four more problems for the optional lesson. Nothing later needs them.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Name the kind of data first. It chooses the test.", then: "What if two tests seem to fit?" },
      { id: "hard", name: "Hard", keep: "Look for pairs, for small counts and for hidden repetition before you calculate.", then: "Do these tests also judge models?" },
      { id: "really-hard", name: "Really hard", keep: "Every test asks the same thing: how far is this from what chance alone would do?" },
    ] },
];
