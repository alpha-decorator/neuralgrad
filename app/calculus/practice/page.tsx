import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { problems } from "@/lib/calculus-problems";
import { OpenBox } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Calculus: Practice set", description: "Twenty-four problems, from single slopes to the training step of a small network." };

export default function Page() {
  return (
    <Doc book="calculus" at={5} lead="No tea and no fog this time, only you and the slopes. A wrong answer is welcome here: the page tells you which mistake it probably was, and how to get out of it.">
      <Topic of={5} id="moderate">
        <p>Each of these takes one idea from one lesson. Before you calculate, say which input is turned and which ones are held still.</p>
        <Sums of={problems["practice/moderate"]} level="Moderate" />
        <p>If you solved most of them without hints, go on. If one kind gave you trouble, go back to that lesson and change the numbers in its example.</p>
      </Topic>

      <Topic of={5} id="hard">
        <p>These need two or three steps, and nobody tells you which tool to use. Write down the chain first: what depends on what?</p>
        <Sums of={problems["practice/hard"]} level="Hard" figs={{ "ca-pr-box": <OpenBox /> }} />
        <p>Did you check your results? Move one input by 0.01 and look at the change. It should fit the slope that you worked out.</p>
      </Topic>

      <Topic of={5} id="really-hard">
        <p>Eight problems straight out of machine learning. The question explains every new word, and the calculation uses only what you have learned.</p>
        <Sums of={problems["practice/really-hard"]} level="Really hard" />
        <p>You have done by hand what a library does in every step of the training: a forward pass, the slopes on the way back, and a small step downhill. Large models do the same, only with more weights.</p>
      </Topic>
    </Doc>
  );
}
