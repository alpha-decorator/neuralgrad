import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Problems } from "@/components/Problems";
import { pdx } from "@/lib/pandas-deep-code";

export const metadata: Metadata = { title: "Pandas: Deep dive practice set", description: "Twenty-four Pandas problems in three levels, with test cases: classics from interviews, website visits, cohorts and features for models." };

const moderate = [pdx.pqNames, pdx.pqCross, pdx.pqTags, pdx.pqLastPrice, pdx.pqMonth, pdx.pqBack, pdx.pqGroupShare, pdx.pqDays];
const hard = [pdx.pqSecond, pdx.pqManager, pdx.pqLastSeen, pdx.pqSessions, pdx.pqStreak, pdx.pqTopTwo, pdx.pqInterpolate, pdx.pqTogether];
const reallyHard = [pdx.pqCohort, pdx.pqTarget, pdx.pqOverlap, pdx.pqFunnel, pdx.pqTwoKeys, pdx.pqConfusion, pdx.pqPeriods, pdx.pqLeak];

export default function Page() {
  return (
    <Doc book="pandasDeep" at={6} lead="The case is closed. The same tools answer questions about salaries, websites, patients and machines. Here are 24 of them. Several are asked at interviews again and again.">
      <Topic of={6} id="moderate">
        <p>Before you write a line, finish this sentence: “One row of the result is one …”. One month, one stand, one order? If you know it, you know what to group by, or that you don’t have to group at all.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={6} id="hard">
        <p>In most of these, a row has to know something about another row: the one before, its manager, or its partner in the same order. You have three tools for this. <code>shift</code> looks at a neighbor, <code>transform</code> at the group, and a join at any other row, also of the same table.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={6} id="really-hard">
        <p>These take several tables on the way to the answer. Write the plan first, and give each table on the way a good name. A single problem can take an hour, and that is normal.</p>
        <h3>A formula for the second problem</h3>
        <p>For each row, you need the mean of the <em>other</em> rows of its city. You don’t have to go through them. Take the row out of the sum, and out of the count:</p>
        <Eq of={String.raw`e_i = \frac{S - y_i}{n - 1}`} where={[["$e_i$", "The new number for row i."], ["$S$", "The sum of bought in its city."], ["$y_i$", "The value of row i itself."], ["$n$", "The number of rows of the city."]]} />
        <p>By hand, for a city with the values 1, 0 and 1: S = 2 and n = 3. The first row gets (2 − 1) / 2 = 0.5, and the second (2 − 0) / 2 = 1.</p>
        <h3>Formulas for the sixth problem</h3>
        <p>A classifier can be wrong in two ways. It says “cat” although it isn’t one, or it misses a cat. Each way has its own number:</p>
        <Eq of={[String.raw`\text{precision} = \frac{r}{g}`, String.raw`\text{recall} = \frac{r}{t}`]} where={[["$r$", "The rows of this class that were guessed right."], ["$g$", "All the rows for which this class was guessed."], ["$t$", "All the rows that truly belong to this class."]]} />
        <p>By hand: there are 2 cats and 2 dogs. The guesses are cat, dog, dog, dog, so one cat was missed. For “cat”, 1 of 1 guess is right, so the precision is 1. But only 1 of 2 cats was found, so the recall is 0.5. For “dog”, the precision is 2 / 3, and the recall is 1.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Sessions, funnels and cohorts</dt><dd>The three questions that every company with a website asks.</dd></div>
          <div><dt>Periods out of single days</dt><dd>The same trick finds streaks, sessions and prices: compare each row with the one before.</dd></div>
          <div><dt>Precision and recall</dt><dd>The scores of a classifier. You will meet them again in machine learning.</dd></div>
          <div><dt>Features without the future</dt><dd>A table from which a model can learn honestly.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
