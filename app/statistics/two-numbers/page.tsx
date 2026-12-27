import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { GuessR, SignedAreas } from "@/components/statistics/two-numbers";
import { FourReasons, RainInside, SeasonCloud, TeaCloud, WhatRMisses } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Two numbers", description: "Many umbrellas, few cups. Does the neighbor take your guests away?" };

export default function Page() {
  return (
    <Doc book="statistics" at={5} lead="Next to the fourth stand, there is a small shop that sells umbrellas. The owner has watched it for weeks. “Whenever the shop is full, my stand is empty. They take my guests away!” Dev has written down the umbrellas in the notebook, one number for each day. So this time, you can check it.">
      <Topic of={5} id="scatter">
        <P>{"Each day has two numbers now: the umbrellas next door and the cups of tea. You could compare the two columns line by line, 90 times. Or you turn each day into one dot."}</P>
        <h3>Scatterplot</h3>
        <P>{"Go to the right for the umbrellas and up for the cups, and put a dot there. All the dots together are a **scatterplot**. Each dot is one day:"}</P>
        <SeasonCloud />
        <h3>How to read it</h3>
        <Points of={[["Direction","If the dots rise from left to right, the relation is **positive**: both grow together. If they fall, it is **negative**: one grows, and the other becomes smaller. Here, they fall."],["Shape","Do they follow a straight line, a curve, or neither? Or are they several groups?"],["Strength","Are the dots close to the line or curve, or far around it?"],["Lonely dots","The festival, with its 135 cups, is far above all the others."]]} />
        <P>{"The owner seems to be right about one thing: on days with many umbrellas, there are few cups. To put a number on it, you take five days that can still be done by hand:"}</P>
        <Facts head={["Day","Umbrellas $x$","Cups $y$"]} rows={[["A","0","57"],["B","2","41"],["C","4","49"],["D","6","33"],["E","8","25"]]} />
        <Note is="Common mistake"><p>Connecting the dots with a line, as in a chart over time. In a scatterplot, two neighboring dots have nothing to do with each other. They can be weeks apart.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-numbers/scatter"]} />
        <Terms of="two-numbers/scatter" />
      </Topic>

      <Topic of={5} id="covariance">
        <P>{"You want one number that is negative if the cloud falls, and positive if it rises. The idea comes from the variance. There, you multiplied each deviation by itself. Now you have two columns, so multiply the deviation in one column by the deviation in the other one."}</P>
        <h3>Four corners</h3>
        <P>{"Draw a line at each mean: 4 umbrellas and 41 cups. They divide the picture into four corners. Look at day A: 4 umbrellas **fewer** than the mean, and 16 cups **more**. The product is $-4 \\cdot 16 = -64$. As a picture, it is a rectangle between the dot and the crossing of the two lines."}</P>
        <Points of={[["Top right, bottom left","Both deviations have the same sign, so the product is positive."],["Top left, bottom right","The signs differ, so the product is negative."]]} />
        <h3>Covariance</h3>
        <P>{"The mean of all these products is the **covariance**:"}</P>
        <Eq of={["\\operatorname{cov}(x, y) =","\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})(y_i - \\bar{y})"]} where={[["$x_i - \\bar{x}$","The deviation of the umbrellas on day $i$."],["$y_i - \\bar{y}$","The deviation of the cups on the same day."],["$n$","The number of days."]]} />
        <Facts head={["Day","$x_i - \\bar{x}$","$y_i - \\bar{y}$","Product"]} rows={[["A","−4","16","−64"],["B","−2","0","0"],["C","0","8","0"],["D","2","−8","−16"],["E","4","−16","−64"]]} />
        <P>{"The sum is −144, so the covariance is $\\frac{-144}{5} = -28.8$. It is negative: the cloud falls. If you take a column with itself, $\\operatorname{cov}(x, x)$, you get its variance."}</P>
        <SignedAreas />
        <h3>What the size doesn’t tell you</h3>
        <P>{"Is −28.8 a lot? You can’t say. Its unit is “umbrellas times cups”. If you write down the takings in rupees and not the cups, each $y$ is 15 times as large, and the covariance is −432. The days are still the same. So only the **sign** can be read directly."}</P>
        <Note is="Good practice"><P>{"`np.cov(x, y)` divides by $n - 1$, although `np.var` divides by $n$. It gives −36 here. It returns a whole table, the covariance matrix: the two variances on the diagonal, and the covariance beside it. With `ddof=0`, you get −28.8."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-numbers/covariance"]} />
        <Terms of="two-numbers/covariance" />
      </Topic>

      <Topic of={5} id="correlation">
        <P>{"Cups or rupees, umbrellas or dozens of umbrellas: the strength of a relation shouldn’t depend on what you count in. You have already solved this problem once. For the days of Dev and Meera, you divided by the standard deviation, and the unit was gone."}</P>
        <h3>Correlation coefficient</h3>
        <P>{"Divide the covariance by both standard deviations. The result is the **correlation**, or **Pearson’s r**:"}</P>
        <Eq of={"r = \\frac{\\operatorname{cov}(x, y)}{\\sigma_x \\cdot \\sigma_y}"} where={[["$\\operatorname{cov}(x, y)$","The covariance, here −28.8."],["$\\sigma_x$","The standard deviation of the umbrellas."],["$\\sigma_y$","The standard deviation of the cups."],["$r$","A number from −1 to 1, without a unit."]]} />
        <Steps of={[["Umbrellas","The squares are $16 + 4 + 0 + 4 + 16 = 40$, so $\\sigma_x = \\sqrt{8} \\approx 2.83$"],["Cups","$256 + 0 + 64 + 64 + 256 = 640$, so $\\sigma_y = \\sqrt{128} \\approx 11.31$"],["Multiply","$\\sqrt{8} \\cdot \\sqrt{128} = \\sqrt{1024} = 32$"],["Divide","$r = \\frac{-28.8}{32} = -0.9$"]]} />
        <P>{"You can also turn both columns into z-scores first. Then $r$ is the mean of their products. And if you divide by $n - 1$ everywhere, $r$ stays the same, because it cancels out: $\\frac{-36}{40} = -0.9$."}</P>
        <h3>What the number says</h3>
        <Facts head={["$r$","The dots"]} rows={[["1","all on a rising straight line"],["near 0.7","a rising cloud, clearly visible"],["0","no **straight** direction"],["near −0.7","a falling cloud, clearly visible"],["−1","all on a falling straight line"]]} />
        <P>{"The order doesn’t matter: umbrellas with cups gives the same $r$ as cups with umbrellas. When is it “strong”? This depends on the field. In physics, 0.9 can be too weak, and among people, 0.4 can be a lot."}</P>
        <h3>Train your eye</h3>
        <p>Can you see the number in a cloud? Write it down before you look.</p>
        <GuessR />
        <Note is="Common mistake"><P>{"Reading $r = 0.8$ as “80%” or as “twice as strong as 0.4”. It is neither a percentage nor a slope. A line can be steep or flat, and in both cases $r = 1$ if all dots lie on it."}</P></Note>
        <Note is="In machine learning"><P>{"A table often has columns that say nearly the same, such as the size of a flat in square meters and in square feet, with $r = 1$. A linear model can’t tell which of them deserves the credit, so their weights become unreliable. People look at the correlations of all pairs first, and drop one of two such columns."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-numbers/correlation"]} />
        <Terms of="two-numbers/correlation" />
      </Topic>

      <Topic of={5} id="limits">
        <P>{"The team has another idea for the page. They measured how warm the tea was, and asked five guests for a grade. “There is no relation,” says Hari. “$r$ is exactly 0.” The notes: at 40, 50, 60, 70 and 80 degrees, the grades were 1, 4, 5, 4 and 1. Look at them once more. Is there really no relation?"}</P>
        <h3>Only straight lines</h3>
        <P>{"There is a perfect relation: tea can be too cold and too hot. But the left half rises, and the right half falls, and the products cancel out: $-2 \\cdot (-2) + (-1) \\cdot 1 + 0 \\cdot 2 + 1 \\cdot 1 + 2 \\cdot (-2) = 0$, counted in steps of ten degrees. **Pearson’s r measures only the straight part of a relation.** An $r$ near 0 means “no line”, and not “no relation”."}</P>
        <WhatRMisses />
        <P>{"One far value can also create an $r$ out of nothing, or destroy a real one. The mean and the variance are inside the formula, and you know how sensitive they are. In the season, $r$ is −0.68 for all 90 days. Without the day of the festival, it is −0.79."}</P>
        <h3>Rank correlation</h3>
        <P>{"Sometimes a relation always rises, but not in a straight line. Then replace each value by its **rank**, its place in the sorted list, and work out $r$ with the ranks. This is the **rank correlation**, also called Spearman’s correlation:"}</P>
        <Facts head={["$x$","$y$","Rank of $x$","Rank of $y$"]} rows={[["1","1","1","1"],["2","10","2","2"],["3","100","3","3"],["4","1,000","4","4"]]} />
        <P>{"Pearson’s $r$ of the four pairs is only about 0.82. The ranks agree perfectly, so the rank correlation is 1. It also works for ordinal data, such as the grades on the cards, because it needs only an order. In Pandas, it is `df.corr(method=\"spearman\")`. If several values are equal, they share the mean of their places."}</P>
        <Note is="Good practice"><p>Draw the scatterplot first, and work out r afterward. Very different pictures can have the same mean, the same standard deviation and the same r. The statistician Francis Anscombe built four famous tables that prove it.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-numbers/limits"]} />
        <Terms of="two-numbers/limits" />
      </Topic>

      <Topic of={5} id="causation">
        <P>{"“Minus 0.9!” says the owner. “There is your proof. The umbrella shop ruins my business. I will write a letter to the landlord.” Gita holds the pen back. “The number says that the two go together. It doesn’t say **why**.”"}</P>
        <h3>Four explanations</h3>
        <p>If two columns go together, at least four stories are possible:</p>
        <FourReasons />
        <Points of={[["The first causes the second","The shop takes the guests away. Fewer people drink tea."],["The second causes the first","If the stand is empty, people have time to look at umbrellas. This is called the **reverse direction**."],["Something else causes both","A **common cause**, a confounder: like the time of day in Simpson’s paradox."],["Chance","With few cases or many comparisons, some pair will always fit by accident."]]} />
        <h3>Hold the third thing still</h3>
        <P>{"What makes people buy umbrellas **and** stay away from a tea stand? You take the weather column and color the dots with it:"}</P>
        <RainInside />
        <P>{"Now compare only equal days. Among the 30 rainy days, $r$ is 0.00. Among the 60 dry days, it is 0.00 as well, rounded to two decimals. If it rains anyway, it doesn’t matter at all for the tea how many umbrellas the shop sells. The whole relation came from the rain. The neighbor is innocent."}</P>
        <h3>How do you find a cause?</h3>
        <P>{"The surest way is an **experiment**: change one thing yourself, let chance decide when, and keep everything else the same. If the shop closed on days drawn by lot and the tea still sold as before, everybody would believe it. Often this isn’t possible. Then compare within equal groups, as you did here, and stay careful. There may be another cause that nobody wrote down."}</P>
        <Note is="Common mistake"><p>Going too far the other way: “Correlation is not causation, so it means nothing.” It is a hint, and it can be useful. On a day with many umbrellas, you may well order less milk. But closing the umbrella shop wouldn’t sell more tea.</p></Note>
        <Note is="In machine learning"><p>Models learn from what goes together, and they don’t ask why. In a well-known experiment, researchers trained a program to tell wolves from huskies, and they chose photos in which every wolf stood in snow and no husky did. The program learned to look at the snow. In the test, it took a husky in the snow for a wolf, and a wolf without snow for a husky. Such a false friend is called a <strong>shortcut</strong>.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-numbers/causation"]} />
        <Terms of="two-numbers/causation" />
      </Topic>

      <Topic of={5} id="check">
        <p>The page is finished. This is what the owner reads aloud:</p>
        <Steps of={[["A typical day","52 cups if it is dry, 26 if it rains."],["How sure is it?","On half of the dry days, between 48 and 56 cups. Once 135, on the festival."],["Rain","Of 30 rainy days, 21 didn’t pay their rent."],["Guests","At every time of day, more satisfied than at the Station."],["The neighbor","Has nothing to do with it. It is the rain."]]} />
        <P>{"The owner takes the page to the landlord and shows the third line. They agree on another year, with half the rent on rainy days. That is 150 rupees, which 15 cups pay for, and even the weakest rainy day had 17. One honest page was worth more than one good number."}</P>
        <Sums of={exercises["two-numbers/check"]} figs={{ "ds-c6-read": <TeaCloud /> }} />
      </Topic>
    </Doc>
  );
}
