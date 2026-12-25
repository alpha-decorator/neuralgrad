import type { Metadata } from "next";
import { RegressionAlgos } from "@/components/Algos";
import { Cases } from "@/components/Cases";
import { Doc, Topic } from "@/components/Doc";
import { FitLine } from "@/components/FitLine";
import { Land } from "@/components/Land";
import { Sorter } from "@/components/Sorter";

export const metadata: Metadata = { title: "Regression", description: "What regression is, where it is used, and how four regression algorithms behave on the same data." };

export default function Page() {
  return (
    <Doc at={1} lead="Regression answers “how much?” and “how many?” The answer is always a number.">
      <Topic of={1} id="idea">
        <p>Most machine learning problems you’ll meet first are predictions, and predictions come in two basic kinds. If the answer is a <strong>number</strong>, the problem is regression. If it is a <strong>category</strong>, it is classification, which is the next page.</p>
        <p>Start with land. A bigger plot usually costs more, but how much more?</p>
        <Land />
        <p>With numbers, being close counts: a guess of $180k for a $185k plot is a good one.</p>
      </Topic>

      <Topic of={1} id="cases">
        <p>Regression is at work wherever someone asks “how much?”. Pick a case and turn its two inputs.</p>
        <Cases kind="number" />
        <p className="fine">The formulas behind these are made up. A real model learns its own from thousands of examples, usually with many more inputs.</p>
      </Topic>

      <Topic of={1} id="line">
        <p>Nobody hands the algorithm a good line. It starts with a bad one, measures how far it misses each plot, and moves both ends a little to miss by less. Then it does that again.</p>
        <FitLine />
        <p>The orange bars are the misses. One warning: the line only knows plots like these. Ask it about one ten times larger and it will answer just as confidently, with nothing to back it up.</p>
        <p className="fine">Land prices in this lesson are simulated.</p>
      </Topic>

      <Topic of={1} id="algorithms">
        <p>A straight line is only one option. Here are four algorithms on the same 26 plots of land. Here small plots are cheap, prices climb once there is room for a house, and then they level off. Change each setting and watch the two scores: one for plots the model has seen, one for 40 it hasn’t.</p>
        <RegressionAlgos />
        <p>Look for the setting where the score on <strong>new</strong> data is best. A perfect score on old data is usually a warning. Ask 1 neighbor and you’ll see why.</p>
      </Topic>

      <Topic of={1} id="check">
        <p>Is it a regression problem?</p>
        <Sorter bins={["Regression", "Something else"]} items={[
          { text: "How many minutes until the bus arrives?", bin: 0, why: "Minutes are a number, and being off by one is better than being off by ten." },
          { text: "Is this photo a cat or a dog?", bin: 1, why: "The answer is a category, not an amount. That is classification." },
          { text: "How warm will it be tomorrow at noon?", bin: 0, why: "Temperature is a number that can take any value." },
          { text: "Which postcode is this letter for?", bin: 1, why: "A trick one. Postcodes look like numbers, but they are names. Being “close” to the right one doesn’t help." },
        ]} />
      </Topic>
    </Doc>
  );
}
