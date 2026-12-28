import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/inference-problems";

export const metadata: Metadata = { title: "Inferential statistics: Practice set", description: "Twenty-four problems about samples, intervals and tests, from counting fish to judging language models." };

export default function Page() {
  return (
    <Doc book="inference" at={5} lead="Nila closes the folder. “Whom you asked, how sure you are, what luck can do: you can answer all of it now. The loan is granted.” Before the machine arrives, one last pile of cases lands on the table. The first ones need one idea. The last ones come from the work of people who train models.">
      <Topic of={5} id="moderate">
        <P>{"Eight problems with one or two steps. Write down the estimate, its standard error and the question, in this order. Keep more decimals while you calculate, and round only the result."}</P>
        <Sums of={problems["practice/moderate"]} level="Moderate" />
      </Topic>

      <Topic of={5} id="hard">
        <P>{"In these problems, you have to find out yourself which idea fits. A small table or a drawing helps."}</P>
        <Sums of={problems["practice/hard"]} level="Hard" />
      </Topic>

      <Topic of={5} id="really-hard">
        <P>{"Leaderboards, random forests, chatbots, an app with a million users. New words are explained in the problem. Everything else, you know."}</P>
        <Sums of={problems["practice/really-hard"]} level="Really hard" />
      </Topic>
    </Doc>
  );
}
