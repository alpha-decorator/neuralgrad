import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Terms } from "@/components/Text";
import { Shrink, WaitFor, Window } from "@/components/probability/random-variables";
import { DiceStairs, Stairs, WinnerMap } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Random variables", description: "Chance becomes a number: winners, rupees, and the minutes until the milk arrives. From bars that add up to 1 to areas under a curve." };

export default function Page() {
  return (
    <Doc book="probability" at={2} lead="Two weeks to go. Asha plans the evening and has two questions. How many glass cups will be won? And when does the milk cart arrive, if the street to the festival is full? Both answers are numbers, and nobody knows them yet.">
      <Topic of={2} id="variable">
        <P>{"So far, you asked whether something happens: a win, a beep, a rainy day. Asha asks how many and how long. For two games in a row, she writes: “win, lose”. Dev reads it and says: “So one cup.” Without noticing it, Dev has turned an outcome into a number."}</P>
        <WinnerMap />
        <h3>Random variable</h3>
        <P>{"A rule that gives each outcome a number is called a **random variable**. The name is a little unlucky: the rule itself is fixed. What is random is only the outcome that you put in."}</P>
        <Eq of={["W(\\text{win, lose}) = 1","W(\\text{win, win}) = 2"]} where={[["$W$","The random variable “number of winners”. It is written with a capital letter."],["1, 2","Possible values. For a value in general, you write a small w."]]} />
        <P>{"$P(W = 1)$ is then the probability of all outcomes that lead to the 1. Two of the four do: $\\frac{1}{6} \\cdot \\frac{5}{6} + \\frac{5}{6} \\cdot \\frac{1}{6} = \\frac{10}{36} \\approx 0.28$."}</P>
        <h3>Discrete and continuous</h3>
        <P>{"Asha’s two questions differ in an important way. Winners are counted: 0, 1, 2. Between 1 and 2, there is nothing. A delay is measured: between 10 and 11 minutes there is 10.5, and between those there is 10.25, without an end."}</P>
        <Facts head={["","Discrete","Continuous"]} rows={[["You …","count","measure"],["Values","can be listed","fill an interval"],["At the stand","winners, cups, rupees","minutes, grams, degrees"]]} />
        <Note is="Common mistake"><P>{"Deciding by the display. A watch shows whole seconds, but time is still continuous. Ask what could happen in reality, and not what the device shows."}</P></Note>
        <Note is="In machine learning"><P>{"The word that comes next in a text is discrete: it is one entry of a long list. A predicted price or temperature is continuous. The two need different output layers and different losses."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-variables/variable"]} />
        <Terms of="random-variables/variable" />
      </Topic>

      <Topic of={2} id="pmf">
        <P>{"Take the sum S of the two dice once more. It is a discrete random variable with the values 2 to 12, and you have already counted the fields for each of them. Now put them side by side:"}</P>
        <Window />
        <h3>Probability mass function</h3>
        <P>{"The rule that gives each value its probability is the **probability mass function**, PMF for short. You can write it as a table, as bars or as a formula:"}</P>
        <Eq of={"p(x) = P(S = x)"} where={[["$x$","One of the possible values, such as 7."],["$p(x)$","Its probability, here $\\frac{6}{36}$."]]} />
        <Facts head={["x","2","3","4","5","6","7"]} rows={[["Fields","1","2","3","4","5","6"],["p(x)","0.03","0.06","0.08","0.11","0.14","0.17"]]} />
        <P>{"From 8 to 12, the numbers go down again in the same way."}</P>
        <P>{"Two things must be true for every PMF, and they are a good test for your own tables:"}</P>
        <Eq of={["0 \\le p(x) \\le 1","\\sum_{x} p(x) = 1"]} where={[["The first line","Each value is a probability."],["The second line","One of the values always comes, so all of them together are 1."]]} />
        <h3>Questions about several values</h3>
        <P>{"Different values exclude each other, so you may add: $P(S \\ge 10) = \\frac{3 + 2 + 1}{36} = \\frac{6}{36}$. Be careful with the borders: “more than 10” leaves the 10 out, and “at least 10” takes it in."}</P>
        <Note is="In machine learning"><P>{"A classifier gives a score to each class. Its last step, called **softmax**, turns these scores into a PMF over the classes: all numbers are between 0 and 1, and together they are 1."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-variables/pmf"]} />
        <Terms of="random-variables/pmf" />
      </Topic>

      <Topic of={2} id="pdf">
        <P>{"Now to the milk cart. It is never early, and at most 30 minutes late. Hari has noticed that short delays are more frequent than long ones. Can you make a table with a probability for each possible delay? Try it with a single one."}</P>
        <Shrink />
        <h3>Probability density function</h3>
        <P>{"There are infinitely many moments, and each single one has the probability 0. So a list is useless here. Instead, you use a curve, and the probability of a stretch is the **area** below it. You know this area from Calculus: it is an integral."}</P>
        <Eq of={"P(a \\le T \\le b) = \\int_a^b f(t) \\, dt"} where={[["$T$","The delay of the cart in minutes, a continuous random variable."],["$f(t)$","The **probability density function**, PDF for short: the height of the curve at t."],["$a$, $b$","The two ends of the stretch."]]} />
        <P>{"For the cart, a straight line fits that falls from the left to the right:"}</P>
        <Eq of={"f(t) = \\frac{30 - t}{450}, \\quad 0 \\le t \\le 30"} where={[["$450$","Chosen so that the whole area is 1. The triangle is 30 wide and $\\frac{30}{450} = \\frac{1}{15}$ high: $\\frac{1}{2} \\cdot 30 \\cdot \\frac{1}{15} = 1$."]]} />
        <P>{"Two rules hold for every density, and they mirror those of a PMF:"}</P>
        <Eq of={["f(t) \\ge 0","\\int_{-\\infty}^{\\infty} f(t) \\, dt = 1"]} where={[["The first line","No height is negative."],["The second line","The whole area is 1."]]} />
        <h3>What the height means</h3>
        <P>{"At 10 minutes, the curve is 0.044 high. This isn’t a probability. It is a probability **per minute**. For the short stretch from 10 to 10.5 minutes, multiply it by the width: about $0.044 \\cdot 0.5 = 0.022$. Where the curve isn’t flat, such a product is an approximation. The narrower the stretch, the better it is."}</P>
        <P>{"A density may even be larger than 1. If a cart is always between 0 and 0.5 hours late, evenly, its density must be 2, because $2 \\cdot 0.5 = 1$. The areas still stay below 1."}</P>
        <P>{"Because a single point has no area, $P(T \\le 10)$ and $P(T < 10)$ are the same here. For counted values, that is wrong."}</P>
        <Note is="Common mistake"><P>{"Reading a height as a probability. Heights say where values are more frequent. Probabilities are areas."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-variables/pdf"]} />
        <Terms of="random-variables/pdf" />
      </Topic>

      <Topic of={2} id="cdf">
        <P>{"Asha needs an answer that Dev can use: “If you wait until 8 minutes past, the cart is there with probability …” For each such sentence, you could work out an area. It is better to do it once for all times."}</P>
        <h3>Cumulative distribution function</h3>
        <P>{"Collect everything from the left up to x. This function is called the **cumulative distribution function**, CDF for short:"}</P>
        <Eq of={"F(x) = P(X \\le x)"} where={[["$F(x)$","The probability of x or less. It is written with a capital F."]]} />
        <P>{"For the cart, F is the area under the density up to t. The integral gives a formula:"}</P>
        <Eq of={"F(t) = \\int_0^t \\frac{30 - s}{450} \\, ds = 1 - \\frac{(30 - t)^2}{900}"} where={[["$s$","The variable that runs from 0 to t."]]} />
        <P>{"Up to 15 minutes: $F(15) = 1 - \\frac{225}{900} = 0.75$. In three of four cases, the cart comes within a quarter of an hour."}</P>
        <WaitFor />
        <h3>How to use it</h3>
        <Points of={[["At most","$P(T \\le 15) = F(15) = 0.75$."],["More than","$P(T > 15) = 1 - F(15) = 0.25$."],["Between","$P(6 < T \\le 15) = F(15) - F(6) = 0.75 - 0.36 = 0.39$."],["Backward","Which time is enough with 96%? Solve $F(t) = 0.96$. This t is a **quantile**, as in Descriptive statistics."]]} />
        <h3>Density and CDF</h3>
        <P>{"F collects what f delivers. So f is the slope of F: $f(t) = F'(t)$. Where the density is high, F climbs steeply. Where it is 0, F stays flat. F never falls, begins at 0 and ends at 1."}</P>
        <P>{"A discrete variable has a CDF too, and it looks like stairs. At each value, it jumps by the probability of this value. For the sum of the dice, $F(4) = \\frac{1 + 2 + 3}{36} = \\frac{6}{36}$, and it stays there until the 5."}</P>
        <DiceStairs />
        <Note is="Common mistake"><P>{"Taking the wrong border for whole numbers. For dice, $P(S \\ge 5)$ is $1 - F(4)$, and not $1 - F(5)$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-variables/cdf"]} />
        <Terms of="random-variables/cdf" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"Asha hangs up two pictures: bars for the winners, and a curve for the milk. The helpers ask questions about them, and now you answer. Decide first whether something is counted or measured."}</P>
        <Sums of={exercises["random-variables/check"]} figs={{ "pb-c3-stairs": <Stairs /> }} />
      </Topic>
    </Doc>
  );
}
