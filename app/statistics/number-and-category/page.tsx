import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { TwoGroups } from "@/components/statistics/number-and-category";
import { SplitSquares, ZeroOne } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: A number and a category", description: "The landlord wants to know how much the weather matters, in one number. But weather is a word." };

export default function Page() {
  return (
    <Doc book="statisticsDeep" at={0} lead="This lesson is optional. Nothing later depends on it. The contract is signed, and the landlord has become curious. There are six more houses in the street, with an ice cream shop, a bakery and a cinema. “How much does the rain matter at your stand? Give me one number, so that I can compare it with the others.” Cups are numbers. But rain is a word.">
      <Topic of={0} id="groups">
        <P>{"The new season has begun. Gita takes its first eight days, four dry ones and four rainy ones:"}</P>
        <Facts head={["Weather","Cups","Mean"]} rows={[["Dry","37, 55, 55, 61","52"],["Rainy","19, 25, 25, 43","28"]]} />
        <P>{"The difference is $28 - 52 = -24$ cups. Is that a lot? For this stand it is, but at a cinema with 800 guests a day, 24 fewer would be nothing. So the difference alone can’t be compared with other houses."}</P>
        <h3>Compared with what?</h3>
        <P>{"You know this problem from the z-score. There, you asked how far a value lies from the mean, and you used the standard deviation as a ruler. Here, the ruler is the spread **inside** the groups: how much do dry days differ from other dry days, and rainy days from other rainy ones?"}</P>
        <h3>Pooled standard deviation</h3>
        <P>{"Add the sums of squares of both groups, and divide. The root is the common spread, the **pooled standard deviation**:"}</P>
        <Eq of={"s_p = \\sqrt{\\frac{SS_1 + SS_0}{n_1 + n_0 - 2}}"} where={[["$SS_1$, $SS_0$","The sum of squares of each group, around its own mean."],["$n_1$, $n_0$","The sizes of the two groups."],["$-2$","As with $n - 1$: one less for each of the two means."]]} />
        <Steps of={[["Dry","The deviations from 52 are $-15, 3, 3, 9$, and the squares add up to 324"],["Rainy","The deviations from 28 are $-9, -3, -3, 15$. Again 324"],["Pooled","$s_p = \\sqrt{\\frac{648}{6}} = \\sqrt{108} \\approx 10.39$"]]} />
        <h3>Cohen’s d</h3>
        <Eq of={"d = \\frac{\\bar{x}_1 - \\bar{x}_0}{s_p}"} where={[["$\\bar{x}_1$","The mean of the first group, here the rainy days."],["$\\bar{x}_0$","The mean of the other group, here the dry days."],["$d$","The difference, counted in standard deviations."]]} />
        <P>{"$d = \\frac{-24}{10.39} \\approx -2.31$. A typical rainy day lies more than two standard deviations below a dry one. Such a number without a unit is called an **effect size**. As a rough guide, 0.2 is often called small, 0.5 medium and 0.8 large. These words are a custom, and they depend on the field."}</P>
        <Note is="Common mistake"><p>Using the standard deviation of all eight days together. It contains the difference between the groups already, so a large difference would make its own ruler longer.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["number-and-category/groups"]} />
        <Terms of="number-and-category/groups" />
      </Topic>

      <Topic of={0} id="point-biserial">
        <P>{"The landlord looks at −2.31. “And what is the worst possible value?” There is none: the closer together the days of a group are, the larger $d$ becomes, without end. For two numbers, you had something better: a correlation between −1 and 1. You want the same for a number and a category."}</P>
        <h3>Point-biserial correlation</h3>
        <P>{"A category with exactly two values is called **binary**. For a number and a binary category, there is the **point-biserial correlation**:"}</P>
        <Eq of={"r_{pb} = \\frac{\\bar{x}_1 - \\bar{x}_0}{\\sigma} \\cdot \\sqrt{p_1 \\cdot p_0}"} where={[["$\\bar{x}_1$, $\\bar{x}_0$","The means of the two groups."],["$\\sigma$","The standard deviation of **all** values together, divided by $n$."],["$p_1$, $p_0$","The shares of the two groups, $\\frac{n_1}{n}$ and $\\frac{n_0}{n}$. Together they are 1."]]} />
        <Steps of={[["All eight days","The mean is 40. The squared deviations add up to 1,800, so $\\sigma = \\sqrt{\\frac{1800}{8}} = 15$"],["Shares","Four of eight days each: $p_1 = p_0 = 0.5$, and $\\sqrt{0.25} = 0.5$"],["Result","$r_{pb} = \\frac{28 - 52}{15} \\cdot 0.5 = -0.8$"]]} />
        <P>{"This is a strong relation: on rainy days, there are clearly fewer cups. The landlord can compare it with the bakery, because no unit is left in it."}</P>
        <TwoGroups />
        <h3>If your σ divides by n − 1</h3>
        <P>{"Some books and programs use the sample standard deviation $s$. Then the root has to change with it, and the result is the same:"}</P>
        <Eq of={"r_{pb} = \\frac{\\bar{x}_1 - \\bar{x}_0}{s} \\cdot \\sqrt{\\frac{n_1 \\cdot n_0}{n (n - 1)}}"} where={[["$s$","The sample standard deviation, here $\\sqrt{\\frac{1800}{7}} \\approx 16.04$."],["$n$","All values, here 8."]]} />
        <P>{"$\\frac{-24}{16.04} \\cdot \\sqrt{\\frac{16}{56}} \\approx -0.8$. In Python, `scipy.stats.pointbiserialr(rain, cups)` does all of it. `rain` holds a 0 or a 1 for each day, `cups` the numbers. It returns $r_{pb}$ and a p-value, which you will meet in inferential statistics."}</P>
        <Note is="Common mistake"><P>{"Mixing the two formulas: $s$ from Pandas together with $\\sqrt{p_1 p_0}$. Then the result is a bit too close to 0, here −0.75."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["number-and-category/point-biserial"]} />
        <Terms of="number-and-category/point-biserial" />
      </Topic>

      <Topic of={0} id="pearson">
        <P>{"Hari is suspicious. “A new formula, only for two groups? And it is called r as well?” The table can be written in another way. For each dry day, put down a 0, and for each rainy day a 1. Now there are two columns of numbers. And for two numbers, you already have a formula."}</P>
        <h3>Zero and one</h3>
        <P>{"Work out Pearson’s $r$ with $x = 0, 0, 0, 0, 1, 1, 1, 1$ and the cups as $y$:"}</P>
        <Steps of={[["Column x","The mean is 0.5. Each deviation is $\\pm 0.5$, so $\\sigma_x = 0.5$"],["Dry days","$-0.5 \\cdot (-3 + 15 + 15 + 21) = -0.5 \\cdot 48 = -24$"],["Rainy days","$0.5 \\cdot (-21 - 15 - 15 + 3) = 0.5 \\cdot (-48) = -24$"],["Covariance","$\\frac{-24 - 24}{8} = -6$"],["Correlation","$r = \\frac{-6}{0.5 \\cdot 15} = -0.8$"]]} />
        <P>{"The same number. The point-biserial correlation **is** Pearson’s $r$. The formula is only shorter, because a column of zeros and ones is so simple: its mean is $p_1$, and its standard deviation is $\\sqrt{p_1 p_0}$."}</P>
        <ZeroOne />
        <h3>What follows from it</h3>
        <Points of={[["The sign depends on the coding","If dry is 1 and rainy is 0, you get $+0.8$. So always say which group is the 1."],["It has the same weak sides","One extreme day can pull it, as with every mean and every variance."],["The shares matter","The same difference gives a smaller $r_{pb}$ if one group is rare. With 5 rainy days among 100, $\\sqrt{p_1 p_0}$ is only 0.22."]]} />
        <P>{"For the whole last season, with 60 dry and 30 rainy days, $r_{pb} = -0.73$. Without the day of the festival, it is −0.85. The festival has made the spread larger and the relation weaker."}</P>
        <Note is="In machine learning"><P>{"If a model has to choose between two categories, such as honest or fraud, this is a quick first test for each numeric column: does it have anything to do with the answer? But a column with $r_{pb}$ near 0 isn’t useless yet. It may help together with another one, or its relation may not be a straight one."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["number-and-category/pearson"]} />
        <Terms of="number-and-category/pearson" />
      </Topic>

      <Topic of={0} id="several">
        <P>{"The ice cream shop answers: “With us, it isn’t about rain or no rain. Sun, clouds and rain are three different worlds.” So there are three groups. Dev suggests 0, 1 and 2. But who says that clouds are exactly in the middle? You need a measure that asks only for the groups, and not for their order."}</P>
        <h3>Between and within</h3>
        <P>{"Take two days for each kind of weather. The mean of all six is 40 cups:"}</P>
        <Facts head={["Weather","Cups","Mean"]} rows={[["Sun","46, 58","52"],["Clouds","40, 40","40"],["Rain","22, 34","28"]]} />
        <P>{"The days differ for two reasons. The groups have different means, and inside a group, the days differ as well. The sum of squares can be split into exactly these two parts:"}</P>
        <Eq of={"SS_{\\text{total}} = SS_{\\text{between}} + SS_{\\text{within}}"} where={[["$SS_{\\text{total}}$","The squared distances of all values from the common mean."],["$SS_{\\text{between}}$","The same, but each value is replaced by the mean of its group."],["$SS_{\\text{within}}$","The squared distances of the values from the mean of their own group."]]} />
        <SplitSquares />
        <Steps of={[["Between","$2 \\cdot 12^2 + 2 \\cdot 0^2 + 2 \\cdot (-12)^2 = 576$"],["Within","$6^2 + 6^2 + 0 + 0 + 6^2 + 6^2 = 144$"],["Total","$6^2 + 18^2 + 0 + 0 + 18^2 + 6^2 = 720$, and $576 + 144 = 720$"]]} />
        <h3>Eta squared</h3>
        <P>{"The share that lies between the groups is called **eta squared**:"}</P>
        <Eq of={"\\eta^2 = \\frac{SS_{\\text{between}}}{SS_{\\text{total}}}"} where={[["$\\eta$","The Greek letter “eta”."],["$\\eta^2$","A number from 0 to 1. At 0, all groups have the same mean. At 1, all values inside a group are equal."]]} />
        <P>{"Here, $\\eta^2 = \\frac{576}{720} = 0.8$. The weather accounts for 80% of the variance, and 20% is left inside the groups. There is no sign, because with three groups, there is no direction."}</P>
        <P>{"With two groups, you get something that you know: $\\eta^2 = r_{pb}^2$. For Gita’s eight days, $SS_{\\text{between}} = 8 \\cdot 12^2 = 1152$, and $\\frac{1152}{1800} = 0.64 = (-0.8)^2$."}</P>
        <Note is="Common mistake"><P>{"Coding three groups as 0, 1, 2 and taking Pearson’s $r$. If you write sun as 1, clouds as 0 and rain as 2, you get another $r$ for the same days. $\\eta^2$ doesn’t change if you rename the groups."}</P></Note>
        <Note is="In machine learning"><P>{"A decision tree, a model that asks one question after another, uses the same split. To predict a number, it tries many questions, such as “Did it rain?”, and takes the one that leaves the smallest variance inside the two groups. That is the question with the largest $\\eta^2$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["number-and-category/several"]} />
        <Terms of="number-and-category/several" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"The landlord gets the answer: “−0.8 for our eight days, and −0.73 for the whole last season, with rain as the 1.” Each exercise asks the same: how much lies between the groups, and how much inside them?"}</P>
        <Sums of={exercises["number-and-category/check"]} />
      </Topic>
    </Doc>
  );
}
