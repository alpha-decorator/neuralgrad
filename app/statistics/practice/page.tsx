import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/statistics-problems";

export const metadata: Metadata = { title: "Descriptive statistics: Practice set", description: "Twenty-four problems, from one short list to the numbers behind a model." };

export default function Page() {
  return (
    <Doc book="statistics" at={6} lead="The owner has signed, and the page hangs on the wall of the fourth stand. Now it is your turn, with data that you have never seen. A wrong answer is welcome here: the page tells you which mistake it probably was, and how to get out of it.">
      <Topic of={6} id="moderate">
        <P>{"Each of these takes one idea from one lesson. Unless a question says something else, divide by $n$, and find quartiles at the position $1 + (n - 1) \\cdot p$."}</P>
        <Sums of={problems["practice/moderate"]} level="Moderate" />
        <p>If you solved most of them without hints, go on. If one kind gave you trouble, go back to that lesson and change the numbers in its example.</p>
      </Topic>

      <Topic of={6} id="hard">
        <p>These need two or three steps, and some of them go backward: you know the result and look for the data. Nobody tells you which measure to use.</p>
        <Sums of={problems["practice/hard"]} level="Hard" />
        <p>Did you check your results? A mean lies between the smallest and the largest value, a standard deviation is never negative, and r never leaves the space from −1 to 1.</p>
      </Topic>

      <Topic of={6} id="really-hard">
        <p>Eight problems straight out of machine learning. The question explains every new word, and the calculation uses only what you have learned.</p>
        <Sums of={problems["practice/really-hard"]} level="Really hard" />
        <p>You have done by hand what happens before and after every training: look at the columns, fill the gaps, bring them to one scale, and judge the answers. Whoever skips these steps doesn’t know what the model has learned from.</p>
      </Topic>
    </Doc>
  );
}
