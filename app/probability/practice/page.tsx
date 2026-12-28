import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/probability-problems";

export const metadata: Metadata = { title: "Probability: Practice set", description: "Twenty-four problems, from one die to the loss of a language model." };

export default function Page() {
  return (
    <Doc book="probability" at={8} lead="The festival is over, the cups are washed, and the owner has earned more than ever. Not one of the decisions was sure, and all of them were reasonable. Now it is your turn, with games, tests and models that you haven’t seen. A wrong answer is welcome here: the page tells you which mistake it probably was, and how to get out of it.">
      <Topic of={8} id="moderate">
        <P>{"Each of these takes one idea from one lesson. Give decimals as numbers from 0 to 1, unless the question asks for percent. Two decimals are enough if nothing else is said."}</P>
        <Sums of={problems["practice/moderate"]} level="Moderate" />
        <p>If you solved most of them without hints, go on. If one kind gave you trouble, go back to that lesson and change the numbers in its example.</p>
      </Topic>

      <Topic of={8} id="hard">
        <p>Now two ideas work together, or you know the result and look for the beginning. Nobody tells you which rule to use.</p>
        <Sums of={problems["practice/hard"]} level="Hard" />
        <p>Did you check your results? A probability is never above 1, a variance never below 0, and all the ends of a tree add up to 1.</p>
      </Topic>

      <Topic of={8} id="really-hard">
        <p>Eight situations straight out of machine learning. The question explains every new word, and the calculation uses only what you have learned.</p>
        <Sums of={problems["practice/really-hard"]} level="Really hard" />
        <p>Every model that says how sure it is speaks this language: conditional probabilities for its answers, likelihood for its training, and cross-entropy for its loss. You can now read all three.</p>
      </Topic>
    </Doc>
  );
}
