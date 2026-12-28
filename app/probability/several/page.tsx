import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { Inside } from "@/components/probability/several";
import { ChildrenMap, Margins, TwoSlices } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Several random variables", description: "What a guest drinks and what a guest eats belong together. One table holds everything: totals, conditions and the covariance." };

export default function Page() {
  return (
    <Doc book="probability" at={5} lead="One week to go. The baker calls: “How many samosas do you need?” Esha has watched 100 guests on a test evening and written down two numbers for each of them: the teas and the samosas. The baker wants one number, the kitchen another one, and both are hidden in the same table.">
      <Topic of={5} id="joint">
        <P>{"If Esha had only counted all teas and all samosas, you would know two distributions. But you wouldn’t know whether the same guests order both. So each guest has to stay one row with two numbers: X teas and Y samosas."}</P>
        <h3>Joint distribution</h3>
        <P>{"There are six kinds of guests. The share of each kind is a probability, and all six together are 1:"}</P>
        <Facts head={["","0 samosas","1 samosa","2 samosas"]} rows={[["1 tea","0.30","0.25","0.05"],["2 teas","0.05","0.15","0.20"]]} />
        <Eq of={"p(x, y) = P(X = x \\text{ and } Y = y)"} where={[["$p(x, y)$","The probability of this pair of values: one cell."],["$x$","The number of teas, 1 or 2."],["$y$","The number of samosas: 0, 1 or 2."]]} />
        <P>{"$p(2, 1) = 0.15$: with 15%, a guest orders two teas and one samosa. This is the **joint distribution** of X and Y. As with every PMF, no cell is negative, and the sum is 1."}</P>
        <h3>Events in the table</h3>
        <P>{"Each question about both numbers picks some cells, and you add them. “At least one of each” is everything but the first column: $0.25 + 0.05 + 0.15 + 0.20 = 0.65$."}</P>
        <P>{"Two continuous variables, such as the time and the amount of an order, have a joint **density** instead: a landscape above a plane. The probability of a region is then the volume above it, and sums become integrals. The rest of this lesson works in the same way."}</P>
        <Note is="In machine learning"><P>{"A dataset is a sample from a joint distribution. Each row is one draw, and the columns are the variables, the label included. Whoever knows the whole joint distribution can answer every question about it. With 30 columns, such a table would have more cells than there are atoms on Earth, if each column had 100 values. That is why models exist."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["several/joint"]} />
        <Terms of="several/joint" />
      </Topic>

      <Topic of={5} id="marginal">
        <P>{"The baker doesn’t care about tea. “Tell me how many people take none, one or two.” For this, the two rows have to become one."}</P>
        <h3>Marginal distribution</h3>
        <P>{"Guests without a samosa are in two cells: those with one tea, and those with two. Together, they are 0.35. Do that for each column, and write the totals into the margin of the table. This gave the thing its name:"}</P>
        <Margins />
        <Eq of={"p_Y(y) = \\sum_{x} p(x, y)"} where={[["$p_Y(y)$","The **marginal distribution** of Y: the samosas alone."],["$\\sum_x$","Add over all numbers of teas."]]} />
        <P>{"To forget a variable, add over it. This is also called **marginalizing**. You have used it before: the law of total probability does the same, with the rainy and the dry days as the variable that is added away."}</P>
        <h3>The baker’s number</h3>
        <P>{"$E(Y) = 0 \\cdot 0.35 + 1 \\cdot 0.40 + 2 \\cdot 0.25 = 0.9$ samosas per guest. For 400 guests, that makes 360. For the teas: $E(X) = 1 \\cdot 0.6 + 2 \\cdot 0.4 = 1.4$."}</P>
        <P>{"For sums, the margins are enough: $E(X + Y) = 1.4 + 0.9 = 2.3$ things per guest."}</P>
        <Note is="Common mistake"><P>{"Trying to go back. The margins don’t tell you what is inside the table. Very different tables can have the same totals. You will see that in this lesson with your own eyes."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["several/marginal"]} />
        <Terms of="several/marginal" />
      </Topic>

      <Topic of={5} id="conditional">
        <P>{"In the kitchen, Dev hears an order: “Two teas for this guest.” How many samosas should lie on the tray already? The baker’s mean of 0.9 holds for all guests. But this one has ordered two teas."}</P>
        <h3>Conditional distribution</h3>
        <P>{"You know this from the rainy days: a condition makes the world smaller. Here, only one row is left. Its cells add up to 0.4, and not to 1. So divide by 0.4:"}</P>
        <Eq of={"p(y \\mid x) = \\frac{p(x, y)}{p_X(x)}"} where={[["$p(y \\mid x)$","The probability of y samosas, given x teas."],["$p(x, y)$","The cell."],["$p_X(x)$","The total of its row."]]} />
        <P>{"For two teas: $\\frac{0.05}{0.4} = 0.125$, $\\frac{0.15}{0.4} = 0.375$ and $\\frac{0.20}{0.4} = 0.5$. Together 1, as it has to be."}</P>
        <TwoSlices />
        <h3>Conditional expectation</h3>
        <P>{"Each of these distributions has a mean of its own. After two teas: $0 \\cdot 0.125 + 1 \\cdot 0.375 + 2 \\cdot 0.5 = 1.375$. After one tea: about 0.58. The kitchen should prepare more than twice as many samosas for the first kind of guest. You write:"}</P>
        <Eq of={"E(Y \\mid X = 2) = \\sum_{y} y \\cdot p(y \\mid 2) = 1.375"} where={[["$E(Y \\mid X = 2)$","The **conditional expectation** of Y, given that X is 2."]]} />
        <P>{"Weigh the two means with the shares of the guests, and the baker’s number comes back: $0.6 \\cdot 0.583 + 0.4 \\cdot 1.375 = 0.9$."}</P>
        <h3>Independent variables</h3>
        <P>{"If X told you nothing about Y, all rows would have the same conditional distribution. Then each cell would be the product of its two totals: $p(x, y) = p_X(x) \\cdot p_Y(y)$. One cell is enough to refute it. For two teas and two samosas, the product is $0.4 \\cdot 0.25 = 0.10$, but the table says 0.20."}</P>
        <Note is="Common mistake"><P>{"Dividing by the wrong total. $p(y \\mid x)$ needs the total of the row, because x is known. With the total of the column, you would answer the opposite question."}</P></Note>
        <Note is="In machine learning"><P>{"Regression estimates exactly such a number: $E(Y \\mid X = x)$, the mean of the target for these features. Classification estimates the whole conditional distribution $p(y \\mid x)$ of the label."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["several/conditional"]} />
        <Terms of="several/conditional" />
      </Topic>

      <Topic of={5} id="covariance">
        <P>{"The owner wants one number for the whole story: “Do they order both together, or not?” In Descriptive statistics, you measured such a thing with the covariance of data. Now there is no list of values, but a table of probabilities."}</P>
        <h3>Covariance</h3>
        <P>{"The idea is the same: how do the two distances from the mean go together?"}</P>
        <Eq of={["\\text{Cov}(X, Y) = E\\big((X - \\mu_X)(Y - \\mu_Y)\\big)","= E(XY) - E(X) \\, E(Y)"]} where={[["$\\mu_X$, $\\mu_Y$","The expected values of X and Y."],["$E(XY)$","The mean of the product: multiply x and y in each cell, weigh with its probability, and add."]]} />
        <Steps of={[["Mean of the product","Only four cells have a product above 0: $1 \\cdot 0.25 + 2 \\cdot 0.05 + 2 \\cdot 0.15 + 4 \\cdot 0.20 = 1.45$."],["Product of the means","$1.4 \\cdot 0.9 = 1.26$."],["Subtract","$\\text{Cov}(X, Y) = 1.45 - 1.26 = 0.19$. It is positive: more tea, more samosas."]]} />
        <h3>Correlation</h3>
        <P>{"The size of 0.19 is hard to judge. Divide it by both standard deviations, and the unit disappears:"}</P>
        <Eq of={"\\rho = \\frac{\\text{Cov}(X, Y)}{\\sigma_X \\, \\sigma_Y}"} where={[["$\\rho$","The correlation, read “rho”. For data, it was called r. It lies between −1 and 1."],["$\\sigma_X$, $\\sigma_Y$","Here $\\sqrt{0.24} \\approx 0.49$ and $\\sqrt{0.59} \\approx 0.77$."]]} />
        <P>{"$\\rho = \\frac{0.19}{0.49 \\cdot 0.77} \\approx 0.5$, a clear connection, but far from a perfect one."}</P>
        <h3>The inside of the table</h3>
        <P>{"Now a smaller table: sugar, yes or no, and cake, yes or no. The totals are fixed. What happens inside is up to you."}</P>
        <Inside />
        <h3>The missing term</h3>
        <P>{"In the last lesson but one, variances added up only for independent variables. Here is the rule for all of them:"}</P>
        <Eq of={["\\text{Var}(X + Y)","= \\text{Var}(X) + \\text{Var}(Y) + 2\\,\\text{Cov}(X, Y)"]} where={[["$2\\,\\text{Cov}(X, Y)$","Positive if both tend to be large together: then the sum scatters more."]]} />
        <P>{"For teas and samosas: $0.24 + 0.59 + 2 \\cdot 0.19 = 1.21$, and $\\sigma = 1.1$ things per guest."}</P>
        <Note is="Common mistake"><P>{"Reading “covariance 0” as “independent”. Independent variables always have the covariance 0, but not the other way round. If X is −1, 0 or 1 with equal chances and $Y = X^2$, the covariance is 0, although X decides Y completely."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["several/covariance"]} />
        <Terms of="several/covariance" />
      </Topic>

      <Topic of={5} id="check">
        <P>{"The baker has a number, and so has the kitchen. Now other tables land on your desk. Draw the totals into the margin first. Almost every question becomes clearer after that."}</P>
        <Sums of={exercises["several/check"]} figs={{ "pb-c6-heat": <ChildrenMap /> }} />
      </Topic>
    </Doc>
  );
}
