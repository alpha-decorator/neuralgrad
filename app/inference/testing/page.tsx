import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Limit, TwoWorlds } from "@/components/inference/testing";
import { Guesser, Ideas, NullBars } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Hypothesis testing", description: "Gita recognizes 9 of 10 cups. Talent or luck? The null hypothesis, the p-value and what it doesn’t mean, and the two ways to be wrong." };

export default function Page() {
  return (
    <Doc book="inference" at={3} lead="The bank has its range, and the number of buyers looks good. But one worry is left: does tea from the bottle taste like fresh tea? “No,” says Gita. “I can tell them apart at once.” The owner turns pale. Nila stays calm. “Let us test it. Ten cups. For each one, a coin decides whether it is fresh or from the bottle.” Gita tastes, and names 9 of 10 correctly.">
      <Topic of={3} id="null">
        <P>{"9 of 10. That sounds like a proof. But Nila asks: “Could that be luck?” It could. Somebody who tastes nothing and only guesses is right with about 5 cups, sometimes with 7, and once in a while with 9. So the question isn’t whether luck is possible. The question is how well luck explains what you saw."}</P>
        <h3>Two explanations</h3>
        <Points of={[["Null hypothesis, $H_0$","The dull explanation: nothing is going on. Gita guesses, and each cup is right with $p = 0.5$."],["Alternative hypothesis, $H_1$","What you suspect: Gita tastes a difference, so $p > 0.5$."]]} />
        <P>{"A test always begins with $H_0$, for a practical reason. “She guesses” is an exact statement: p is 0.5, and with that, every probability can be calculated. “She tastes something” isn’t exact. Is p 0.6, or 0.95?"}</P>
        <h3>As in a court</h3>
        <P>{"In a court, the accused counts as innocent until the evidence is strong enough. $H_0$ is this assumption of innocence. At the end, there are two results:"}</P>
        <Facts head={["Result","Meaning"]} rows={[["Reject $H_0$","The data fits so badly that we no longer believe in luck alone."],["Don’t reject $H_0$","The evidence isn’t enough. This doesn’t prove that $H_0$ is true."]]} />
        <P>{"The judge doesn’t say “innocent”, but “not guilty”. The difference matters: with only two cups, even the best taster couldn’t convince anybody."}</P>
        <h3>How to write hypotheses</h3>
        <Points of={[["About the population","$H_0$: p = 0.5, and not $\\hat{p}$ = 0.5. You know the sample already. There is nothing to suspect about it."],["With an equals sign in $H_0$","The change, the difference or the effect belongs to $H_1$."],["Before the data","Whoever looks first and then writes the hypothesis always finds something."]]} />
        <P>{"This experiment has a famous ancestor. Around 1920, the scientist Muriel Bristol told the statistician Ronald Fisher that she could taste whether the milk or the tea had been poured in first. He tested her with eight cups, and later used the story to explain tests in a book. By guessing alone, all eight are right with a chance of only 1 in 70. According to a colleague, she got them all."}</P>
        <Note is="In machine learning"><P>{"“The new model is better than the old one” is an $H_1$. The dull explanation is that both are equally good, and that the new one had luck with these test examples."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["testing/null"]} />
        <Terms of="testing/null" />
      </Topic>

      <Topic of={3} id="p-value">
        <P>{"So let us believe for a moment that Gita only guesses. How often would a guesser do as well as she did? Each cup is a coin toss, so the number of right cups is binomial, with n = 10 and p = 0.5. You know everything that is needed."}</P>
        <h3>The world of the null hypothesis</h3>
        <Guesser />
        <Steps of={[["Exactly 9 right","$\\binom{10}{9} \\cdot 0.5^{10} = \\frac{10}{1024}$."],["All 10 right","$\\frac{1}{1024}$."],["At least 9","$\\frac{11}{1024} \\approx 0.011$."]]} />
        <P>{"Why “at least 9”, and not exactly 9? Because 10 of 10 would have convinced you even more. Also, with many cups, every single number is rare, even the most likely one. So you always ask for a result **at least as extreme** as yours."}</P>
        <h3>p-value</h3>
        <Eq of={"p\\text{-value} = P(X \\ge 9 \\mid H_0) \\approx 0.011"} where={[["$X$","The test statistic, here the number of right cups."],["$9$","What you observed."],["$\\mid H_0$","“If the null hypothesis is true.” Everything is calculated inside this world."]]} />
        <P>{"Only about 1 of 90 pure guessers does as well as Gita. Luck is possible, but it is a poor explanation."}</P>
        <h3>What the p-value doesn’t say</h3>
        <Facts head={["Wrong","Why"]} rows={[["“Gita guesses with a probability of 1.1%.”","The p-value is calculated **under the assumption** that she guesses. It can’t say how likely this assumption is."],["“She is right with 98.9%.”","The same mistake, turned around."],["“A small p-value means a large effect.”","It can also come from a tiny effect and a lot of data."],["“A large p-value proves that nothing is going on.”","Perhaps there was too little data."]]} />
        <P>{"You know the first mistake from the bank notes. P(beep | fake) isn’t P(fake | beep). In the same way, P(data | $H_0$) isn’t P($H_0$ | data)."}</P>
        <Note is="Good practice"><P>{"Say it with an “if”: “If Gita only guessed, a result this good would come in 1.1% of all tests.” This sentence is always right."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["testing/p-value"]} />
        <Terms of="testing/p-value" />
      </Topic>

      <Topic of={3} id="level">
        <P>{"The owner isn’t satisfied. “1% or 10%, how am I supposed to decide?” Somebody has to draw a line, and it has to be drawn **before** the tasting. Otherwise everybody moves it to where it suits them. Suppose that Nila allows a pure guesser to pass in at most 5% of all tests."}</P>
        <Limit />
        <h3>Significance level</h3>
        <Eq of={"\\text{reject } H_0 \\text{ if } \\; p\\text{-value} \\le \\alpha"} where={[["$\\alpha$","The **significance level**, read “alpha”. It is the largest risk of a false alarm that you accept."],["p-value","The number from the data."]]} />
        <P>{"If the p-value isn’t above α, the result is called **statistically significant**. For Gita, 0.011 is below 0.05, so $H_0$ is rejected: she does taste a difference. With 8 right cups, the p-value would have been 0.055, and $H_0$ would not have been rejected."}</P>
        <P>{"0.05 is a habit, and not a law of nature. If a false alarm is expensive, take 0.01. In particle physics, a discovery needs about 0.0000003."}</P>
        <h3>One side or two?</h3>
        <P>{"Gita claims that she is **better** than chance, so only many right cups count. That is a **one-sided** test. But if you ask whether a coin is fair, 9 heads are as suspicious as 9 tails. Then both ends count, and the test is **two-sided**:"}</P>
        <Steps of={[["9 or more heads","$\\frac{11}{1024}$."],["9 or more tails","$\\frac{11}{1024}$ again."],["Two-sided p-value","$\\frac{22}{1024} \\approx 0.021$."]]} />
        <P>{"If you aren’t sure, test two-sided. Most programs do that by default."}</P>
        <h3>The recipe for every test</h3>
        <Steps of={[["Hypotheses","Write down $H_0$ and $H_1$."],["Level","Fix α, one-sided or two-sided, and the size of the sample."],["Data","Collect it, and calculate the test statistic."],["p-value","How often would $H_0$ give something at least as extreme?"],["Decision","Compare with α. Then report the p-value, the size of the effect and an interval, and not only “significant”."]]} />
        <Note is="Common mistake"><P>{"Treating 0.049 and 0.051 as two different worlds. The evidence is practically the same. The American Statistical Association warned in 2016: a decision should not rest only on whether a p-value passes a limit."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["testing/level"]} />
        <Terms of="testing/level" />
      </Topic>

      <Topic of={3} id="errors">
        <P>{"Now there is a rule, and no rule is always right. If Gita only guesses, she may still be lucky with 9 cups. And if she really can taste it, she may have a bad day. The owner’s next plan is a new label, tested over many days. Here, both mistakes cost money."}</P>
        <h3>Two ways to be wrong</h3>
        <Facts head={["","$H_0$ is true (no effect)","$H_0$ is false (an effect)"]} rows={[["You reject $H_0$","**Type I error**: false alarm, α","right, **power** 1 − β"],["You don’t reject","right, 1 − α","**Type II error**: missed, β"]]} />
        <P>{"A smoke alarm knows both. It rings because of toast: type I. Or it sleeps through a fire: type II. Make it less sensitive, and the toast stops bothering you, but the fire becomes more dangerous."}</P>
        <h3>Find a good plan</h3>
        <P>{"The label costs money, so it should bring at least 3 bottles a day more. Single days vary with σ = 10. The neutral line in the picture is the world without an effect, and the blue line is the world with 3 bottles more. You decide where the limit lies and how long the test runs."}</P>
        <TwoWorlds />
        <h3>Power</h3>
        <Eq of={"\\text{power} = 1 - \\beta = P(\\text{reject } H_0 \\mid H_1)"} where={[["$\\beta$","The probability of a type II error, read “beta”."],["power","The chance to find an effect of this size, if it is there."]]} />
        <Points of={[["More data","makes both hills narrower, so both errors can fall at the same time."],["A larger effect","moves the hills apart. A label that brings 10 bottles is found after a few days."],["A larger α","gives more power, but also more false alarms."],["Less noise","helps like more data. For example, compare days with the same weather."]]} />
        <P>{"80% power is a common goal. Plan it before the test. If the power is low, “not significant” says next to nothing."}</P>
        <h3>How many discoveries are wrong?</h3>
        <P>{"Dev tests 1,000 ideas over the years, all with α = 5% and a power of 80%. Suppose that 100 of them really work. Count, as you did with the bank notes:"}</P>
        <Ideas />
        <P>{"Of 125 significant results, 45 are false: 36%, and not 5%. α says how many of the **useless** ideas shine. How many of the **shining** ideas are useless depends on how many good ones there were at the start. The rarer good ideas are, the more careful you should be with a single significant result."}</P>
        <Note is="In machine learning"><P>{"You know these two errors under other names. The power is the recall of a spam filter: the share of all spam that it catches. The type I error is its **false positive rate**: the share of good mails that it stops all the same. And the limit is its **threshold**, the score from which on a mail counts as spam. Moving it makes the same trade as here."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["testing/errors"]} />
        <Terms of="testing/errors" />
      </Topic>

      <Topic of={3} id="check">
        <P>{"Nine exercises. Begin each time with the world in which nothing is going on, and calculate inside it."}</P>
        <Sums of={exercises["testing/check"]} figs={{ "is-c4-bars": <NullBars /> }} />
      </Topic>
    </Doc>
  );
}
