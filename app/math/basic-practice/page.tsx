import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { problems } from "@/lib/math-problems";

export const metadata: Metadata = { title: "Basic math: Practice set", description: "Twenty-four math problems in three levels. A wrong answer tells you which mistake you made." };

export default function Page() {
  return (
    <Doc book="math" at={8} lead="Do you still know your high school math? Find out by using it. A wrong answer is welcome here, because it shows what to look at.">
      <Topic of={8} id="moderate">
        <p>Take pen and paper. You can write an answer as 4, -2.5 or 1/3. If it is wrong, the page works out what probably happened and tells you, so try before you open the hint.</p>
        <Sums of={problems.moderate} level="Moderate" />
        <h3>Can you skip Basic math?</h3>
        <p>If you solved these without hints, probably yes. If two or three gave you trouble, open their steps and go through them once more with your own numbers. The lesson on that topic has the pictures and the rules behind it.</p>
      </Topic>
      <Topic of={8} id="hard">
        <p>These need more than one step: slopes, areas, matrices and angles. They come back in almost every part of machine learning.</p>
        <Sums of={problems.hard} level="Hard" />
      </Topic>
      <Topic of={8} id="really-hard">
        <p>Eight problems straight out of machine learning. They are the same steps a computer takes when it trains a model, done once by hand.</p>
        <Sums of={problems["really-hard"]} level="Really hard" />
        <h3>What you have done</h3>
        <p>You ran <strong>gradient descent</strong>, found why sigmoids learn slowly, fitted a line with <strong>least squares</strong>, and trained a model by <strong>maximum likelihood</strong>. You turned scores into probabilities with <strong>softmax</strong>, measured doubt with <strong>cross-entropy</strong>, found an <strong>eigenvalue</strong>, and went backward through a network with <strong>backpropagation</strong>. The lessons on calculus and probability will take each of them further.</p>
      </Topic>
    </Doc>
  );
}
