import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Shuffle } from "@/components/inference/comparing";
import { Hundred, SameGap } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Comparing groups", description: "Two labels, twelve days. How to compare fairly, how shuffling replaces a formula, how large an effect is, and why testing everything finds nothing." };

export default function Page() {
  return (
    <Doc book="inference" at={4} lead="The tea needs a label. Dev has two drafts: a plain one, and one with a picture of the park. Last week, the shop sold bottles with the plain label, and this week with the picture. This week was clearly better. “So we take the picture,” says Dev. Nila turns a page. “Last week it rained.”">
      <Topic of={4} id="ab">
        <P>{"You know this trap from the season report: rain changes everything. If all plain days were rainy and all picture days dry, you can’t tell the label from the weather. The weather is a **confounder**: something that differs between the groups and has an effect of its own."}</P>
        <h3>Why not adjust for the weather?</h3>
        <P>{"You could compare only dry days with dry days. But what about the market day, the holidays, the heat? You can only adjust for things that you know. For a comparison, you want two groups that are alike in **everything**, also in what nobody has thought of."}</P>
        <h3>Randomized experiment</h3>
        <P>{"Chance can do that. Esha takes twelve days and draws lots: six of them get the plain label, and six get the picture. Now, rain and market days have the same chance to land in either group. They can still be uneven by accident, but there is no system in it any more."}</P>
        <Steps of={[["Treatment and control","The group with the new thing is the **treatment** group, and the one with the old thing the **control** group."],["Random assignment","Lots decide which day gets what, and neither the weather nor Dev."],["The same rest","Same shop, same price, same shelf. Only the label differs."],["Blind, if possible","Whoever counts or judges shouldn’t know the group. Expectations influence people."]]} />
        <P>{"After such an experiment, only two explanations are left for a difference: the label, or luck. And for luck, you have tools."}</P>
        <h3>Two kinds of lots</h3>
        <Facts head={["What is drawn","What it allows"]} rows={[["**Who is asked** (random sample)","Conclusions about the whole population"],["**Who gets what** (random assignment)","Conclusions about the cause"]]} />
        <P>{"Many medical studies have only the second one: volunteers, but divided by lot. They show that the medicine works, but perhaps not for everybody else."}</P>
        <Note is="In machine learning"><P>{"On websites, such an experiment is called an **A/B test**. Each visitor gets version A or B by chance. Large sites run many of them at the same time, and also compare a new model with the old one in this way, because a better score on old data doesn’t always mean happier users."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["comparing/ab"]} />
        <Terms of="comparing/ab" />
      </Topic>

      <Topic of={4} id="shuffle">
        <P>{"Twelve days later, the numbers are there. Plain label: 18, 20, 21, 23, 24 and 26 bottles, with a mean of 22. Picture: 22, 25, 26, 27, 30 and 32, with a mean of 27. The picture has sold 5 bottles a day more. The lots have made the comparison fair. But could luck alone make a gap of 5?"}</P>
        <P>{"$H_0$ says: the label does nothing. Then these twelve days would have sold the same numbers with any label. The label is only a sticker on the number, and you may hand out the stickers again:"}</P>
        <Shuffle />
        <h3>Permutation test</h3>
        <Steps of={[["Measure","The real difference: 27 − 22 = 5."],["Shuffle","Mix the labels and calculate the difference again. The numbers themselves stay."],["Repeat","Do it 1,000 times or more. This gives you the world of $H_0$, without any formula."],["Count","The p-value is the share of shuffles that are at least as extreme as reality."]]} />
        <P>{"With twelve days, there are $\\binom{12}{6} = 924$ ways to hand out the labels, so you can even check them all. In 30 of them, the difference is at least 5 in one direction or the other: $\\frac{30}{924} \\approx 0.032$. This is below 0.05, so $H_0$ is rejected."}</P>
        <h3>Why this test is so useful</h3>
        <Points of={[["No bell needed","It works with small and lopsided samples as well."],["Any statistic","Compare medians or whatever you like. The recipe stays the same."],["Honest","It uses exactly what the experiment did: chance has handed out the labels."]]} />
        <P>{"The same idea is behind the famous tests with formulas, such as the t-test. They calculate what the shuffles would show. You will find them in the Deep dive of this subject."}</P>
        <Note is="Common mistake"><P>{"Mixing up permutation and bootstrap. The permutation test shuffles the **labels**, without replacement, and shows the world without an effect. The bootstrap draws **values** with replacement, and shows how much your estimate varies."}</P></Note>
        <Note is="In machine learning"><P>{"Permutation importance works like this. Shuffle one column of the test data, so that it loses its connection to the answer. If the model gets much worse, it needed this column. If nothing happens, it didn’t."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["comparing/shuffle"]} />
        <Terms of="comparing/shuffle" />
      </Topic>

      <Topic of={4} id="effect">
        <P>{"“Significant,” Dev reads out, “so it is a great label.” Nila disagrees. “Significant means that you can see it. It doesn’t say how large it is.” The printer wants 80 rupees a day more for the picture. Whether that pays depends on the size of the effect, and not on the p-value."}</P>
        <h3>An interval for the difference</h3>
        <P>{"The difference of 5 is an estimate, too. Both means are uncertain, and the variances of independent variables add up:"}</P>
        <Eq of={"\\text{SE} = \\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}"} where={[["$s_1^2$, $s_2^2$","The sample variances of the two groups, here 12.8 for the picture and 8.4 for the plain label."],["$n_1$, $n_2$","The sizes of the groups, here 6 and 6."]]} />
        <Steps of={[["Standard error","$\\sqrt{\\frac{12.8}{6} + \\frac{8.4}{6}} = \\sqrt{3.53} \\approx 1.88$ bottles."],["Margin","With so few days, take a t-value. Here, it is about 2.24: $2.24 \\cdot 1.88 \\approx 4.2$."],["Interval","From 0.8 to 9.2 bottles a day. 0 isn’t inside, which agrees with the test."]]} />
        <P>{"With a profit of 20 rupees per bottle, the picture has to bring 4 bottles a day to pay for itself. The estimate of 5 is above that. But 1 bottle a day would fit the data as well. An honest answer is: probably, but test a few more days."}</P>
        <h3>Effect size</h3>
        <P>{"Are 5 bottles much? That depends on how much the days vary anyway:"}</P>
        <SameGap />
        <Eq of={"d = \\frac{\\bar{x}_1 - \\bar{x}_2}{s}"} where={[["$d$","**Cohen’s d**: the difference, counted in standard deviations."],["$\\bar{x}_1 - \\bar{x}_2$","The difference of the two means."],["$s$","The common standard deviation. For groups of equal size, it is $\\sqrt{\\frac{s_1^2 + s_2^2}{2}}$."]]} />
        <P>{"Here, $s = \\sqrt{\\frac{12.8 + 8.4}{2}} \\approx 3.26$ and $d = \\frac{5}{3.26} \\approx 1.5$. As a rough guide, 0.2 is called small, 0.5 medium and 0.8 large. What counts in the end is the situation."}</P>
        <h3>Significant isn’t the same as important</h3>
        <P>{"z grows with $\\sqrt{n}$, and d doesn’t. With a million visitors, a difference of three seconds becomes highly significant, and it stays three seconds. The other way round, a large effect in a tiny study can fail to be significant."}</P>
        <Facts head={["","Small effect","Large effect"]} rows={[["Little data","you see nothing","often not significant"],["Much data","significant, but is it important?","significant and important"]]} />
        <Note is="Good practice"><P>{"Report three things: the difference in real units, its interval, and the p-value. The first one says how much, the second one how sure, and the third one whether luck is enough."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["comparing/effect"]} />
        <Terms of="comparing/effect" />
      </Topic>

      <Topic of={4} id="many">
        <P>{"Dev is in the mood for more. “Let us try 20 colors for the lid. Whatever is significant, we take.” After a month, he comes back with shining eyes. “Green. p is 0.03.” Nila asks only one thing: “How many colors did you test?”"}</P>
        <h3>The more you test, the more you find</h3>
        <P>{"Suppose that no color does anything. A single test gives a false alarm with 5%. And 20 of them?"}</P>
        <Eq of={"P(\\text{at least one false alarm}) = 1 - (1 - \\alpha)^m"} where={[["$\\alpha$","The level of each single test, here 0.05."],["$m$","The number of independent tests, here 20."]]} />
        <P>{"$1 - 0.95^{20} \\approx 0.64$. So with a probability of 64%, at least one useless color looks like a winner. On average, there is exactly one: $20 \\cdot 0.05 = 1$. Dev’s green is what you have to expect if **nothing** works."}</P>
        <Facts head={["Tests","At least one false alarm"]} rows={[["1","5%"],["5","23%"],["10","40%"],["20","64%"],["100","99.4%"]]} />
        <h3>Bonferroni correction</h3>
        <P>{"The most well-known protection is strict and short. Divide the level by the number of tests:"}</P>
        <Eq of={"\\alpha_{\\text{each}} = \\frac{\\alpha}{m}"} where={[["$\\alpha_{\\text{each}}$","The new limit for each single test."],["$m$","The number of tests that you have made, and not only the ones that you report."]]} />
        <P>{"For 20 colors: $\\frac{0.05}{20} = 0.0025$. Green, with 0.03, is far away from that. The price: real effects are found less often as well."}</P>
        <Points of={[["Say how many tests there were","A p-value without this number says little."],["Test the winner again","With new data, and only the winner. A real effect comes back. Luck doesn’t."],["Decide before","Write down the one question that counts before you see the data."]]} />
        <Note is="Common mistake"><P>{"**p-hacking**: leaving out a day, stopping early, trying another measure, until p falls below 0.05. Usually nobody means to cheat. Each step sounds reasonable. But each one is another ticket in the lottery."}</P></Note>
        <Note is="In machine learning"><P>{"Models have settings, and people try 50 of them and keep the one with the best score on the **validation set**: data that was put aside for such comparisons. This is the same game. The winner had skill and luck, and the luck won’t come back. That is why there is a **test set** that nobody touches until the very end. And if you look at the test set again and again, it becomes a validation set, too."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["comparing/many"]} />
        <Terms of="comparing/many" />
      </Topic>

      <Topic of={4} id="check">
        <P>{"Nine exercises, and the last ones come from the work with models. In each one, ask how many chances luck has had. Keep more decimals while you calculate, and round only the result."}</P>
        <Sums of={exercises["comparing/check"]} figs={{ "is-c5-hundred": <Hundred /> }} />
      </Topic>
    </Doc>
  );
}
