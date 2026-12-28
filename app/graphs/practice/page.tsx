import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { askFigs } from "@/components/diagrams/graphs";
import { problems } from "@/lib/graphs-problems";

export const metadata: Metadata = { title: "Graphs: Practice set", description: "Twenty-four problems, from handshakes to graph neural networks and transformers." };

export default function Page() {
  return (
    <Doc book="graphs" at={3} lead="Hari is well again. He looks at the drawing on the wall, at the table in the computer and at the plan of the morning. “I carried this around for thirty years,” he says, “and you needed one week.” Then he takes the chalk. “Now let me ask the questions.”">
      <Topic of={3} id="moderate">
        <P>{"Eight problems with one or two steps. Decide first what the nodes are and what the edges are."}</P>
        <Sums of={problems["practice/moderate"]} figs={askFigs(problems["practice/moderate"])} level="Moderate" />
      </Topic>

      <Topic of={3} id="hard">
        <P>{"Here, the graph is often hidden: in words, in friendships, in a timetable. Once you have found it, most of the work is done."}</P>
        <Sums of={problems["practice/hard"]} figs={askFigs(problems["practice/hard"])} level="Hard" />
      </Topic>

      <Topic of={3} id="really-hard">
        <P>{"These situations come from machine learning. The question explains every new word. Two decimals are enough, unless it says something else. Round only the result."}</P>
        <Sums of={problems["practice/really-hard"]} figs={askFigs(problems["practice/really-hard"])} level="Really hard" />
      </Topic>
    </Doc>
  );
}
