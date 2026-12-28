import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { askFigs } from "@/components/diagrams/graphs";
import { problems } from "@/lib/graphs-problems";

export const metadata: Metadata = { title: "Graphs: Deep dive practice", description: "Optional: twenty-four problems on searching, shortest paths and spanning trees." };

export default function Page() {
  return (
    <Doc book="graphsDeep" at={3} lead="Optional, like the lessons before. “One more,” says Hari, and that is never true. This time, there are towns, jugs, a knight and a few machines that learn. The way through each of them is a graph.">
      <Topic of={3} id="moderate">
        <P>{"Eight problems that say what they want. Keep a table beside the picture. Neighbors come in the order of the alphabet."}</P>
        <Sums of={problems["deep-practice/moderate"]} figs={askFigs(problems["deep-practice/moderate"])} level="Moderate" />
      </Topic>

      <Topic of={3} id="hard">
        <P>{"Nobody names the algorithm any more. Ask first what a node is, and whether the edges have weights."}</P>
        <Sums of={problems["deep-practice/hard"]} figs={askFigs(problems["deep-practice/hard"])} level="Hard" />
      </Topic>

      <Topic of={3} id="really-hard">
        <P>{"Language models, search engines, clustering, training: the same few algorithms, under other names. Round only the result, to two decimals if nothing else is said."}</P>
        <Sums of={problems["deep-practice/really-hard"]} figs={askFigs(problems["deep-practice/really-hard"])} level="Really hard" />
      </Topic>
    </Doc>
  );
}
