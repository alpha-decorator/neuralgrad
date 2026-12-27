import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { problems } from "@/lib/algebra-problems";
import { ThreePages } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Linear algebra: Practice set", description: "Twenty-four problems, from single steps to calculations out of machine learning." };

export default function Page() {
  return (
    <Doc book="algebra" at={7} lead="No story and no owner this time, only you and the matrices. A wrong answer is welcome here: the page tells you which mistake it probably was, and how to get out of it.">
      <Topic of={7} id="moderate">
        <p>Each of these takes one idea from one lesson. Take pen and paper, and make a small drawing if there are arrows. You can write an answer as 4, −2.5 or 1/3.</p>
        <Sums of={problems["practice/moderate"]} level="Moderate" />
        <p>If you solved most of them without hints, go on. If one kind gave you trouble, go back to that lesson and change the numbers in its example.</p>
      </Topic>

      <Topic of={7} id="hard">
        <p>These need two or three steps, and you have to choose the tool yourself. Before you calculate, say what the matrix is here: a system, a table, or a movement.</p>
        <Sums of={problems["practice/hard"]} level="Hard" />
        <p>Did you check your results? Put a solution back into the system, test an error with a dot product, and compare eigenvalues with the trace.</p>
      </Topic>

      <Topic of={7} id="really-hard">
        <p>Eight problems straight out of machine learning. The question explains every new word, and the calculation uses only what you have learned.</p>
        <Sums of={problems["practice/really-hard"]} level="Really hard" figs={{ "la-pr-pages": <ThreePages /> }} />
        <p>You have done by hand what programs do millions of times: attention, ridge regression, page ranking, PCA, and the steps of gradient descent. Underneath, each of them was a system, a projection, or a direction that stays. The deep dive that follows is optional, and nothing later depends on it.</p>
      </Topic>
    </Doc>
  );
}
