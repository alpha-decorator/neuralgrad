import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Solve } from "@/components/Solve";
import { problems, type Problem } from "@/lib/math-problems";
import { say } from "@/lib/say";

export const metadata: Metadata = { title: "Basic math: Practice set", description: "Twenty-four math problems in three levels. A wrong answer tells you which mistake you made." };

const Set = ({ of, level }: { of: Problem[]; level: string }) => of.map((p) => (
  <Solve key={p.id} id={p.id} title={p.title} level={level} ask={say(p.ask)} hint={say(p.hint)} steps={p.steps.map(say)}
    fields={p.fields.map((f) => ({ label: f.label && say(f.label), answer: f.answer }))} slips={p.slips.map((s) => ({ got: s.got, teach: say(s.teach) }))} />
));

export default function Page() {
  return (
    <Doc book="math" at={0} lead="Do you still know your high school math? Find out by using it. A wrong answer is welcome here, because it shows what to look at.">
      <Topic of={0} id="moderate">
        <p>Take pen and paper. You can write an answer as 4, -2.5 or 1/3. If it is wrong, the page works out what probably happened and tells you, so try before you open the hint.</p>
        <Set of={problems.moderate} level="Moderate" />
        <h3>Can you skip Basic math?</h3>
        <p>If you solved these without hints, probably yes. If two or three gave you trouble, open their steps and go through them once more with your own numbers. The lessons for these topics are still being written, and you can go on with the code track until then.</p>
      </Topic>
      <Topic of={0} id="hard">
        <p>These need more than one step: slopes, areas, matrices and angles. They come back in almost every part of machine learning.</p>
        <Set of={problems.hard} level="Hard" />
      </Topic>
      <Topic of={0} id="really-hard">
        <p>Eight problems straight out of machine learning. They are the same steps a computer takes when it trains a model, done once by hand.</p>
        <Set of={problems["really-hard"]} level="Really hard" />
        <h3>What you have done</h3>
        <p>You ran <strong>gradient descent</strong>, found why sigmoids learn slowly, fitted a line with <strong>least squares</strong>, and trained a model by <strong>maximum likelihood</strong>. You turned scores into probabilities with <strong>softmax</strong>, measured doubt with <strong>cross-entropy</strong>, found an <strong>eigenvalue</strong>, and went backward through a network with <strong>backpropagation</strong>. The lessons on calculus and probability will take each of them further.</p>
      </Topic>
    </Doc>
  );
}
