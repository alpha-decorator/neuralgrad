import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { problems } from "@/lib/algebra-problems";

export const metadata: Metadata = { title: "Linear algebra: Deep dive practice", description: "Twenty-four more problems for the optional lessons. Nothing later needs them." };

export default function Page() {
  return (
    <Doc book="algebraDeep" at={3} lead="These problems belong to the optional lessons on the null space, Gram-Schmidt and similar matrices. You don’t need them for anything that follows. They are for you if you want to be sure that the ideas hold.">
      <Topic of={3} id="moderate">
        <p>One idea for each problem. Many of them have a quick test: put a null vector into the matrix, or multiply two directions and look for 0.</p>
        <Sums of={problems["deep-practice/moderate"]} level="Moderate" />
        <p>If one of the three subjects gave you trouble, open its lesson once more and go through the example with other numbers.</p>
      </Topic>

      <Topic of={3} id="hard">
        <p>Now two or three steps follow each other. Write down what you expect before you calculate: which shape, which rank, which sign?</p>
        <Sums of={problems["deep-practice/hard"]} level="Hard" />
        <p>Rank plus nullity, trace and determinant are the cheapest checks there are. Use them after every calculation.</p>
      </Topic>

      <Topic of={3} id="really-hard">
        <p>Eight situations from machine learning in which something is hidden: weights without a fixed meaning, columns that repeat each other, and signals that fade away.</p>
        <Sums of={problems["deep-practice/really-hard"]} level="Really hard" />
        <p>You have seen why some weights can’t be trusted one by one, why a table needs one column less than you think, and why signals fade in deep networks. That completes linear algebra, including the part that most people skip.</p>
      </Topic>
    </Doc>
  );
}
