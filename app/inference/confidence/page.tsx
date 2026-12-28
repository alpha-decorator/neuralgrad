import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { Boot, Nets } from "@/components/inference/confidence";
import { BothWays, Forest, Tails } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Confidence intervals", description: "One number is always a little wrong. Two numbers can be honest: what 95% means, how many people to ask, and what to do without a formula." };

export default function Page() {
  return (
    <Doc book="inference" at={2} lead="Back to the first question: how many people would buy a bottle every week? Esha has drawn 100 names from the list, and all of them have answered. 34 say yes. “So 34%,” the owner says. Nila smiles for the first time. “Exactly 34? You told me yourself that another sample would give another number. So don’t give me a point. Give me a range.”">
      <Topic of={2} id="interval">
        <P>{"What do you know? $\\hat{p} = 0.34$, and its standard error is $\\sqrt{\\frac{0.34 \\cdot 0.66}{100}} \\approx 0.047$. And by the central limit theorem, 95% of all estimates lie within about 2 standard errors of the true p."}</P>
        <h3>Turn it around</h3>
        <P>{"This is the whole trick, and it is a small one. If the estimate isn’t far from p, then p isn’t far from the estimate. The distance is the same from both sides:"}</P>
        <BothWays />
        <h3>Confidence interval</h3>
        <Eq of={"\\hat{p} \\pm z^* \\cdot \\sqrt{\\frac{\\hat{p} \\, (1 - \\hat{p})}{n}}"} where={[["$\\hat{p}$","The estimate, the middle of the interval."],["$z^*$","The critical value: how many standard errors to go to each side."],["$\\sqrt{\\dots}$","The standard error of the share."],["$\\pm$","Once minus, for the lower end, and once plus, for the upper end."]]} />
        <Steps of={[["Standard error","$\\sqrt{\\frac{0.34 \\cdot 0.66}{100}} \\approx 0.0474$."],["Margin of error","$1.96 \\cdot 0.0474 \\approx 0.093$."],["Both ends","$0.34 - 0.093 = 0.247$ and $0.34 + 0.093 = 0.433$."]]} />
        <P>{"“Between 24.7% and 43.3%, with a confidence of 95%.” For 20,000 adults, that is between about 4,900 and 8,700 buyers. This is a **confidence interval**. For the mean of a large sample, the recipe is the same: $\\bar{x} \\pm z^* \\cdot \\frac{s}{\\sqrt{n}}$."}</P>
        <h3>Which confidence?</h3>
        <P>{"The 2 of the 68–95–99.7 rule was rounded. Exactly 95% of a bell lie within 1.96. For other levels, you go more or less far:"}</P>
        <Facts head={["Confidence level","$z^*$","Our interval"]} rows={[["90%","1.645","26.2% to 41.8%"],["95%","1.96","24.7% to 43.3%"],["99%","2.576","21.8% to 46.2%"]]} />
        <P>{"More confidence makes the interval wider. A statement that is never wrong is “between 0 and 100%”, and it is useless."}</P>
        <Note is="Common mistake"><P>{"Using this formula with very few yes or no answers. With 1 yes among 20 people, the lower end is below 0. The bell doesn’t fit there. Ask for at least 10 of each kind."}</P></Note>
        <Note is="In machine learning"><P>{"When a paper says that a model reaches 84.1% ± 0.6, ask what the ± means: a standard deviation, a standard error or the margin of a 95% interval. The three differ a lot, and papers use all of them."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["confidence/interval"]} />
        <Terms of="confidence/interval" />
      </Topic>

      <Topic of={2} id="reading">
        <P>{"“95%,” Nila repeats. “So the truth lies in your interval with a probability of 95%?” Nearly everybody says it like this. To see what is wrong with it, you need many surveys, and somebody who knows the truth. In our made-up town, that is you."}</P>
        <Nets />
        <h3>What 95% means</h3>
        <P>{"Think of a fisher who throws a net. The fish, the true share, stays where it is. The nets land in different places. **95% of the nets catch the fish.** So the 95% belongs to the way of throwing:"}</P>
        <Facts head={["Statement","Right?"]} rows={[["“95% of such surveys give an interval that contains p.”","Yes. This is the definition."],["“p lies in **this** interval with a probability of 95%.”","No. p is a fixed number. It is inside, or it isn’t."],["“95% of the people lie in the interval.”","No. It is about the share, and not about people."],["“95% of all new estimates will fall into this interval.”","No. This interval may itself lie off the center."]]} />
        <P>{"Then how should you say it? For example like this: “We are 95% confident that the share lies between 24.7% and 43.3%.” The word **confident** is the short form for “our method hits in 95% of all cases”."}</P>
        <h3>Is the difference important?</h3>
        <P>{"In everyday life, often not. But think of a survey at the tea stand. Its interval may go from 58% to 62%, narrow and with 95% written on it. It counts only the random error. Against bias, it is blind."}</P>
        <P>{"If you want a real probability for p, you need a belief from before the data. That way is called Bayesian, and the optional Deep dive of Probability shows how it works. Its interval has a name of its own: **credible interval**."}</P>
        <Note is="Good practice"><P>{"Always give the interval, the level and the number of people: “34% (95% CI 25% to 43%, n = 100)”. CI stands for confidence interval."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["confidence/reading"]} />
        <Terms of="confidence/reading" />
      </Topic>

      <Topic of={2} id="t">
        <P>{"A trial machine has filled nine bottles. Each one should hold 500 ml. Dev measures: 492, 494, 496, 496, 497, 498, 498, 500, 502. The mean is 497 ml. Is the machine set too low, or was it chance?"}</P>
        <P>{"You need an interval for μ. The squared deviations add up to 72, so $s = \\sqrt{\\frac{72}{8}} = 3$ ml, and $\\text{SE} = \\frac{3}{\\sqrt{9}} = 1$ ml. With 1.96, you would get 495.04 to 498.96. But something is not right here."}</P>
        <h3>s is a guess too</h3>
        <P>{"1.96 was made for a known σ. Here, s comes from nine bottles, and it could be quite wrong. If the sample happens to have similar values, s is too small, and the interval too short. So these intervals would hit in fewer than 95% of all cases. In 1908, William Gosset found the cure. He worked for the brewery Guinness, where samples were small, and he published under the name “Student”."}</P>
        <h3>t-distribution</h3>
        <P>{"Instead of the bell, take a curve with fatter tails:"}</P>
        <Tails />
        <Eq of={"\\bar{x} \\pm t^* \\cdot \\frac{s}{\\sqrt{n}} \\qquad \\text{df} = n - 1"} where={[["$t^*$","The critical value of the t-distribution. It depends on the level and on df."],["$s$","The sample standard deviation, with n − 1."],["$\\text{df}$","The **degrees of freedom**. The more there are, the better s is, and the closer t comes to the bell."]]} />
        <Facts head={["n","df","$t^*$ for 95%"]} rows={[["5","4","2.776"],["9","8","2.306"],["25","24","2.064"],["100","99","1.984"],["very large","","1.96"]]} />
        <Steps of={[["Critical value","n = 9, so df = 8 and $t^* = 2.306$."],["Margin","$2.306 \\cdot 1 \\approx 2.3$ ml."],["Interval","From 494.7 to 499.3 ml. 500 isn’t inside, so the machine is probably set too low."]]} />
        <P>{"With small samples, the t-interval also assumes that the single values are roughly normal. For filled bottles, that is realistic. For incomes, it isn’t."}</P>
        <Note is="Good practice"><P>{"Use t for every mean with an estimated s, also with large samples. Then it hardly differs from 1.96, and you can’t forget it. In Python: `stats.t.ppf(0.975, df=8)` from SciPy gives 2.306. The 0.975 is the area to the left, because 2.5% stay on the right."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["confidence/t"]} />
        <Terms of="confidence/t" />
      </Topic>

      <Topic of={2} id="size">
        <P>{"Nila puts the interval for the buyers next to the price of the machine. “Between 25% and 43%. At 25%, you lose money. At 43%, you get rich. I need a margin of 5 points.” How many people does Esha have to ask? This question comes **before** the survey, and the formula can answer it."}</P>
        <h3>Solve for n</h3>
        <P>{"The margin of error is E. Set it equal to the formula, and bring n to one side:"}</P>
        <Eq of={["E = z^* \\sqrt{\\frac{p(1 - p)}{n}}","n = \\left( \\frac{z^*}{E} \\right)^2 p \\, (1 - p)"]} where={[["$E$","The margin that you want, here 0.05."],["$z^*$","1.96 for 95%."],["$p$","The share. It isn’t known yet, so take a cautious value."]]} />
        <P>{"Which p do you take, if you are only about to measure it? $p(1 - p)$ is largest at 0.5, with 0.25. So with p = 0.5, you are on the safe side."}</P>
        <Steps of={[["Put in","$\\left( \\frac{1.96}{0.05} \\right)^2 \\cdot 0.25 = 1536.64 \\cdot 0.25 = 384.16$."],["Round up","385 people. With 384, the margin would be a tiny bit too large."],["For 3 points","$\\left( \\frac{1.96}{0.03} \\right)^2 \\cdot 0.25 \\approx 1067.1$, so 1,068 people. That is why so many polls ask about 1,000 people."]]} />
        <h3>The price of precision</h3>
        <Facts head={["Margin","People, for p = 0.5"]} rows={[["10 points","97"],["5 points","385"],["2.5 points","1,537"],["1 point","9,604"]]} />
        <P>{"Half the margin costs four times the people. At some point, one more point of precision isn’t worth its price."}</P>
        <P>{"For a mean, the same way leads to $n = \\left( \\frac{z^* \\sigma}{E} \\right)^2$. For σ, take a value from an earlier study or from a small trial."}</P>
        <Note is="In machine learning"><P>{"The size of a test set can be planned in the same way. If you want to measure an accuracy near 90% within 1 point, you need about 3,458 examples. With 200 examples, the margin is 4 points, and most improvements disappear in it."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["confidence/size"]} />
        <Terms of="confidence/size" />
      </Topic>

      <Topic of={2} id="bootstrap">
        <P>{"Esha asks nine drawn people how many cups of tea they drink in a week: 2, 3, 3, 4, 5, 6, 8, 11 and 30. The 30 pulls the mean up to 8, so she prefers the median, 5. “And the interval?” asks Nila. Esha looks through all the formulas so far. They are made for means and shares, and none of them fits a median."}</P>
        <h3>The idea</h3>
        <P>{"What you would need are many new samples from the town. You don’t have them. But you have the best picture of the town that exists: your sample. So treat it as if it were the town, and draw from **it**. Each value goes back after the draw, otherwise you would always get the same nine:"}</P>
        <Boot />
        <h3>Bootstrap</h3>
        <Steps of={[["Resample","Draw n values from the sample **with replacement**. Some appear several times, others not at all."],["Calculate","Work out your statistic for this resample: a median, a ratio, a score, whatever you like."],["Repeat","Do this 1,000 times or more, and collect the results."],["Cut","Sort them, and cut off 2.5% on each side. What remains is the **percentile interval**."]]} />
        <P>{"The spread of these medians is about as large as the spread of the medians of real new samples. The name comes from the saying about pulling yourself up by your own bootstraps. Bradley Efron published the method in 1979, when computers became fast enough for it."}</P>
        <h3>How many values are missing?</h3>
        <P>{"One draw misses a certain value with $\\frac{n - 1}{n}$. All n draws miss it with:"}</P>
        <Eq of={"\\left( 1 - \\frac{1}{n} \\right)^n \\;\\approx\\; e^{-1} \\approx 0.368"} where={[["$n$","The size of the sample and of the resample."],["$e$","Euler’s number, 2.718…"]]} />
        <P>{"For n = 9, it is $\\left( \\frac{8}{9} \\right)^9 \\approx 0.346$. So on average, 5.9 of the nine cards appear, and 3.1 are missing."}</P>
        <Note is="Common mistake"><P>{"Hoping that the bootstrap creates new knowledge. It can’t show anything that isn’t in the sample. With nine people, the interval stays wide, and if the sample is biased, so is every resample."}</P></Note>
        <Note is="In machine learning"><P>{"A random forest is a model made of many decision trees, and it trains each tree on another bootstrap sample. That is the “bagging” in its description: **b**ootstrap **agg**regat**ing**. The trees see different data, so they make different mistakes, and their average is calmer. For any score on a test set, the bootstrap also gives you an interval: resample the test examples, and calculate the score again each time."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["confidence/bootstrap"]} />
        <Terms of="confidence/bootstrap" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"Nine exercises. Each interval has the same three parts: an estimate, a standard error, and a factor that depends on the confidence. Keep more decimals while you calculate, and round only the result."}</P>
        <Sums of={exercises["confidence/check"]} figs={{ "is-c3-forest": <Forest /> }} />
      </Topic>
    </Doc>
  );
}
