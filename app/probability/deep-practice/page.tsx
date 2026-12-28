import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/probability-problems";

export const metadata: Metadata = { title: "Probability, Deep dive: Deep dive practice", description: "Twenty-four more problems for the optional lessons. Nothing later needs them." };

export default function Page() {
  return (
    <Doc book="probabilityDeep" at={3} lead="These problems belong to the optional lessons about counts, beliefs and chains. You don’t need them for anything that follows. They are for you if you want to be sure that the ideas hold.">
      <Topic of={3} id="moderate">
        <P>{"One idea for each problem. For the exponential function, use a calculator: $e^{-1} \\approx 0.368$, $e^{-2} \\approx 0.135$ and $e^{-3} \\approx 0.050$."}</P>
        <Sums of={problems["deep-practice/moderate"]} level="Moderate" />
        <p>If one kind gave you trouble, open its topic once more and go through the example with other numbers.</p>
      </Topic>

      <Topic of={3} id="hard">
        <p>Now two or three steps follow each other, and some problems go backward. The tools are the old ones: a derivative that is 0, a balance, a sum over all cases.</p>
        <Sums of={problems["deep-practice/hard"]} level="Hard" />
        <p>Check your results. A rate has a unit, a posterior adds up to 1, and in a chain, each state sends out exactly 1.</p>
      </Topic>

      <Topic of={3} id="really-hard">
        <p>Eight situations from machine learning in which chance isn’t a disturbance but a tool. The question explains every new word.</p>
        <Sums of={problems["deep-practice/really-hard"]} level="Really hard" />
        <p>You have smoothed a language model, put weights on a leash, ranked pages and dissolved a picture in noise. That completes probability, including the part that most people skip.</p>
      </Topic>
    </Doc>
  );
}
