import type { Metadata } from "next";
import { ClassificationAlgos } from "@/components/Algos";
import { Cases } from "@/components/Cases";
import { Doc, Topic } from "@/components/Doc";
import { Emails } from "@/components/Emails";
import { Groups, Vote } from "@/components/Groups";
import { Sorter } from "@/components/Sorter";

export const metadata: Metadata = { title: "Classification", description: "What classification is, where it is used, and how four classification algorithms behave on the same data." };

export default function Page() {
  return (
    <Doc at={2} lead="Classification answers “which one?” The answer is a category from a list you already know.">
      <Topic of={2} id="idea">
        <p>A shop has 54 customers. Each dot is one of them. Look for the groups first, then see what happens when new customers arrive.</p>
        <Groups />
        <p>With two categories it is called <strong>binary</strong> classification. With more, such as the ten digits, it is <strong>multiclass</strong>. Being close doesn’t count here. An email is spam or it isn’t.</p>
      </Topic>

      <Topic of={2} id="cases">
        <p>Pick a case and turn its two inputs. The model scores every category, and the highest score wins. Look for the point where the answer flips.</p>
        <Cases kind="category" />
        <p className="fine">The formulas behind these are made up. A real model learns its own from thousands of examples, usually with many more inputs.</p>
      </Topic>

      <Topic of={2} id="decide">
        <p>There is more than one way to write the rule. A simple one is to ask the neighbors: find the most similar customers and let them vote. Drag the new customer into the gap between two groups and watch the vote split.</p>
        <Vote />
        <p>One neighbor is a risky judge, because it might be the odd one out. Too many, and customers from far away start to vote.</p>
      </Topic>

      <Topic of={2} id="mistakes">
        <p>A model has scored ten emails from 0 to 100. A high score means it looks like spam. You decide where to cut.</p>
        <div className="panel small"><Emails /></div>
        <p>Blocking a real email is a <strong>false positive</strong>, a false alarm. Letting spam in is a <strong>false negative</strong>, a miss. A smoke detector should risk false alarms. A spam filter shouldn’t, because a lost job offer hurts more than one more advert.</p>
      </Topic>

      <Topic of={2} id="algorithms">
        <p>Four algorithms, the same 70 points, two inputs each. The shading shows how the model would label every spot on the map. Orange points are on the wrong side.</p>
        <ClassificationAlgos />
        <p>Push the SVM’s freedom to the maximum. It gets every known point right, then does worse on new ones. Compare that with setting 3 or 4.</p>
        <p className="fine">These points are simulated.</p>
      </Topic>

      <Topic of={2} id="check">
        <p>Regression or classification?</p>
        <Sorter bins={["Regression", "Classification"]} items={[
          { text: "Will this customer cancel next month?", bin: 1, why: "Yes or no: two categories." },
          { text: "How much will this customer spend next month?", bin: 0, why: "An amount of money is a number." },
          { text: "Which of these five birds is singing?", bin: 1, why: "Five known categories, so multiclass classification." },
          { text: "How many people will visit the museum on Friday?", bin: 0, why: "“How many” asks for a number." },
          { text: "Is this review positive, neutral or negative?", bin: 1, why: "Three categories, even though they have an order." },
        ]} />
      </Topic>
    </Doc>
  );
}
