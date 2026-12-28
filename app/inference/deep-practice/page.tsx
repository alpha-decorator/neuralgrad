import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Sums } from "@/components/Sums";
import { P } from "@/components/Text";
import { problems } from "@/lib/inference-problems";

export const metadata: Metadata = { title: "Inferential statistics: Deep dive practice", description: "Optional: twenty-four problems for z-tests, t-tests and the chi-square test." };

export default function Page() {
  return (
    <Doc book="inferenceDeep" at={1} lead="Optional, like the lesson before. Gita has collected cases in which a test was needed, and some in which the wrong one was used. In the last ones, models are tested instead of bottles.">
      <Topic of={1} id="moderate">
        <P>{"Eight problems that say which test is needed. The limits are given, so paper and a calculator are enough. Round only the result."}</P>
        <Sums of={problems["deep-practice/moderate"]} level="Moderate" />
      </Topic>

      <Topic of={1} id="hard">
        <P>{"Here, you have to watch out: for pairs, for several tests at once, for tiny effects and for missing evidence."}</P>
        <Sums of={problems["deep-practice/hard"]} level="Hard" />
      </Topic>

      <Topic of={1} id="really-hard">
        <P>{"The same tests in the work with models: two classifiers, random seeds, data that has changed, cross-validation."}</P>
        <Sums of={problems["deep-practice/really-hard"]} level="Really hard" />
      </Topic>
    </Doc>
  );
}
