import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { MilkLine } from "@/components/statistics/position";
import { BoxUnder, ParkBox, QuarterWalk, TwoBoxes } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Position", description: "How much can you count on, even on a weak day? And how much milk is enough on nearly every day?" };

export default function Page() {
  return (
    <Doc book="statistics" at={2} lead="“52 cups on a typical dry day,” the owner reads. “Good. But I don’t pay my bills with typical days. What about a weak one? What can I count on?” The center can’t answer that. You have to look at other places in the sorted list.">
      <Topic of={2} id="quartiles">
        <P>{"Sort the first nine days again: 42, 45, 48, 50, 52, 55, 56, 57, 135. The median cuts the list in the middle. Now cut each half once more. You get four parts, and with them an answer for the owner: on about three of four days, there were 48 cups or more."}</P>
        <h3>Quartiles</h3>
        <P>{"The three cuts are called **quartiles**:"}</P>
        <Facts head={["Quartile","Meaning","Here"]} rows={[["$Q_1$","About a quarter of the values lie below it","48"],["$Q_2$","The median: half of them lie below it","52"],["$Q_3$","About three quarters lie below it","56"]]} />
        <h3>Find the position</h3>
        <P>{"From the first value to the last, there are $n - 1$ steps. For $Q_1$, go a quarter of the way, for the median one half, and for $Q_3$ three quarters:"}</P>
        <Eq of={"h = 1 + (n - 1) \\cdot p"} where={[["$h$","The position in the sorted list. The first value has the position 1."],["$n$","The number of values."],["$p$","The share of the way: 0.25, 0.5 or 0.75."]]} />
        <P>{"For the nine days, $Q_1$ is at $1 + 8 \\cdot 0.25 = 3$. The third value is 48. $Q_3$ is at $1 + 8 \\cdot 0.75 = 7$, and the seventh value is 56."}</P>
        <h3>Between two values</h3>
        <P>{"Often the position isn’t a whole number. Take six days of the Market: 40, 44, 50, 52, 60, 70. For $Q_1$, $h = 1 + 5 \\cdot 0.25 = 2.25$. So start at the second value, and go a quarter of the way to the third one. This is called **interpolation**:"}</P>
        <Steps of={[["Second and third value","44 and 50, with a distance of 6"],["A quarter of the way","$0.25 \\cdot 6 = 1.5$"],["Result","$Q_1 = 44 + 1.5 = 45.5$"]]} />
        <QuarterWalk />
        <h3>Other books, other quartiles</h3>
        <P>{"There is more than one rule for quartiles. Many school books take the median of the lower half and the median of the upper half. For the six days, that gives 44 and 60, and not 45.5 and 58. Neither is wrong. Python’s libraries know nine rules and more. For large data, the results are almost the same."}</P>
        <P>{"**In this course, we always use the rule above.** It is the default of NumPy, `np.quantile(x, 0.25)`, and of Pandas, `s.quantile(0.25)`. If your result differs from a program, look first at which rule it uses."}</P>
        <Note is="Common mistake"><P>{"Reading $Q_1 = 48$ as “a quarter of 135” or as “a quarter of the cups”. A quartile counts **days**. A quarter of the days lie below 48 cups, no matter how far below."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["position/quartiles"]} />
        <Terms of="position/quartiles" />
      </Topic>

      <Topic of={2} id="percentiles">
        <P>{"Every morning, Dev orders milk for the fourth stand. Too little means that guests leave. Too much ends in the drain. Enough for **every** day would mean enough for 135 cups, day after day. The owner makes a suggestion: “It has to be enough on 90 of 100 days. On the others, we run to the shop.”"}</P>
        <MilkLine />
        <h3>Percentile</h3>
        <P>{"The number that you found has a name. The **90th percentile** is the value that about 90% of the data don’t exceed. Every percentage has its own percentile, and the quartiles are three of them:"}</P>
        <Facts head={["Percentile","Also called"]} rows={[["25th","$Q_1$"],["50th","$Q_2$, the median"],["75th","$Q_3$"],["90th, 95th, 99th","Used for “nearly always”"]]} />
        <P>{"If you write the percentage as a share, you say **quantile**: the 90th percentile is the quantile 0.9. In NumPy, `np.percentile(x, 90)` and `np.quantile(x, 0.9)` give the same."}</P>
        <h3>By hand</h3>
        <P>{"The rule for the position is the same as for the quartiles, with $p = 0.9$. For the waiting times 2, 3, 3, 4 and 8 minutes:"}</P>
        <Steps of={[["Position","$h = 1 + 4 \\cdot 0.9 = 4.6$"],["Fourth and fifth value","4 and 8, with a distance of 4"],["0.6 of the way","$4 + 0.6 \\cdot 4 = 6.4$ minutes"]]} />
        <P>{"For the 90 days of the season, the same rule gives 58.1 cups. You found 58 by counting, because Dev can’t order a tenth of a cup."}</P>
        <h3>From the value to the percentage</h3>
        <P>{"You can also ask the other way round: where does a certain value stand? Count how many values are not larger:"}</P>
        <Eq of={"\\text{percentile rank} = \\frac{\\text{values} \\le x}{n} \\cdot 100"} where={[["$x$","The value that you ask about."],["$n$","The number of all values."]]} />
        <P>{"In the season, 54 of the 90 days had 50 cups or fewer. So 50 cups have the percentile rank $\\frac{54}{90} \\cdot 100 = 60$. Some books count only the smaller values, or half of the equal ones. For large data, it makes little difference."}</P>
        <Note is="Common mistake"><P>{"Mixing up percentile and percent. Somebody whose exam is at the 90th percentile did better than about 90% of the **people**. That doesn’t mean 90% of the answers were right. If the exam was hard, it can be half of them."}</P></Note>
        <Note is="In machine learning"><P>{"When a chatbot or a translator answers, people notice the slowest answers most. So its speed is given with percentiles. “p95 = 2 seconds” says that 95 of 100 answers take at most 2 seconds. A mean would hide the slow ones among the many fast ones."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["position/percentiles"]} />
        <Terms of="position/percentiles" />
      </Topic>

      <Topic of={2} id="box">
        <P>{"The page has to stay short, and a histogram takes a lot of room. But some days are weak and some are strong, and the owner should see it. So take five numbers from the sorted list: the lowest value, the three quartiles, and the highest value. For the first nine days, these are 42, 48, 52, 56 and 135. Together they are called the **five-number summary**."}</P>
        <h3>Box plot</h3>
        <P>{"Now draw them on a scale. A box goes from $Q_1$ to $Q_3$, with a line at the median. From the box, two thin lines reach to the lowest and to the highest value. They are called **whiskers**. The whole picture is a **box plot**. Here is the season with its 90 days, and above it the histogram that you know:"}</P>
        <BoxUnder />
        <Points of={[["The box","It holds the middle half of the days, from 28 to 54 cups."],["The line","The median, 48. It isn’t in the middle of the box, so the two halves are of different length."],["The whiskers","A quarter of the days lies on the left one, and a quarter on the right one."]]} />
        <P>{"All four parts hold about the same number of days. A long part doesn’t mean many days. It means that the same number of days is spread over more cups."}</P>
        <h3>What the box hides</h3>
        <P>{"Look at both pictures again. The histogram has two hills. The box shows none of this. The long part from 28 to 48 looks evenly filled, and in truth, there is a gap in it: only 2 of the 90 days had between 38 and 44 cups. A box plot is good for comparing groups side by side. For the shape, you need a histogram."}</P>
        <h3>Two groups side by side</h3>
        <P>{"So don’t draw one box for the season, but two. Now the page answers the owner’s question. On at least three of four dry days, there are 48 cups or more. On a rainy day, even a strong one reaches only 37."}</P>
        <TwoBoxes />
        <Note is="Good practice"><p>Say how long your whiskers are. Here, they reach to the lowest and the highest value. Many programs draw them shorter and show values far away as single dots. You will learn their rule in the next lesson.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["position/box"]} />
        <Terms of="position/box" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"A position in a sorted list is a sentence about many days: so many below, so many above. For all exercises, use the rule of this lesson, $h = 1 + (n - 1) \\cdot p$."}</P>
        <Sums of={exercises["position/check"]} figs={{ "ds-c3-read": <ParkBox /> }} />
      </Topic>
    </Doc>
  );
}
