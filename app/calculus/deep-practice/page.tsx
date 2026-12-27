import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { problems } from "@/lib/calculus-problems";

export const metadata: Metadata = { title: "Calculus: Deep dive practice", description: "Twenty-four more problems for the optional lessons. Nothing later needs them." };

export default function Page() {
  return (
    <Doc book="calculusDeep" at={2} lead="These problems belong to the optional lessons on the Jacobian, the Hessian, divergence and curl. You don’t need them for anything that follows. They are for you if you want to be sure that the ideas hold.">
      <Topic of={2} id="moderate">
        <p>One idea for each problem. Before you calculate, say how many numbers the answer has: one, a vector, or a table.</p>
        <Sums of={problems["deep-practice/moderate"]} level="Moderate" />
        <p>If one of the subjects gave you trouble, open its lesson once more and go through the example with other numbers.</p>
      </Topic>

      <Topic of={2} id="hard">
        <p>Now two or three steps follow each other. A good first line is always the matrix or the field with its letters still in it. Put the numbers in at the end.</p>
        <Sums of={problems["deep-practice/hard"]} level="Hard" />
        <p>A Hessian must be symmetric, and the curl of a gradient must be 0. Use both as a check.</p>
      </Topic>

      <Topic of={2} id="really-hard">
        <p>Eight situations from machine learning in which one slope isn’t enough: layers with many outputs, valleys that bend, and models that play against each other.</p>
        <Sums of={problems["deep-practice/really-hard"]} level="Really hard" />
        <p>You have worked out why training goes backward through a network, why narrow valleys are slow, and why two players can circle around the goal without ever reaching it. That completes calculus, including the part that most people skip.</p>
      </Topic>
    </Doc>
  );
}
