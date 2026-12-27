import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/statistics-problems";

export const metadata: Metadata = { title: "Descriptive statistics: Deep dive practice", description: "Twenty-four more problems for the optional lesson. Nothing later needs them." };

export default function Page() {
  return (
    <Doc book="statisticsDeep" at={1} lead="These problems belong to the optional lesson about a number and a category. You don’t need them for anything that follows. They are for you if you want to be sure that the ideas hold.">
      <Topic of={1} id="moderate">
        <P>{"One idea for each problem. Write down the means and the sizes of the groups before you calculate. As before, $\\sigma$ means division by $n$. Only $s_p$ divides by $n_1 + n_0 - 2$."}</P>
        <Sums of={problems["deep-practice/moderate"]} level="Moderate" />
        <p>If one of the measures gave you trouble, open its topic once more and go through the example with other numbers.</p>
      </Topic>

      <Topic of={1} id="hard">
        <p>Now two or three steps follow each other, and some problems go backward. A good first line is always the same: total = between + within.</p>
        <Sums of={problems["deep-practice/hard"]} level="Hard" />
        <P>{"Check your results with two limits: $r_{pb}$ stays between −1 and 1, and $\\eta^2$ between 0 and 1."}</P>
      </Topic>

      <Topic of={1} id="really-hard">
        <p>Eight situations from machine learning. A model has to decide between groups, and somebody has to know which columns help it.</p>
        <Sums of={problems["deep-practice/really-hard"]} level="Really hard" />
        <p>You have ranked features, judged clusters and chosen the best cut of a decision tree, each time with the same question: how much of the spread lies between the groups? That completes descriptive statistics, including the part that most people skip.</p>
      </Topic>
    </Doc>
  );
}
