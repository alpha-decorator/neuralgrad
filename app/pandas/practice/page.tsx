import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Problems } from "@/components/Problems";
import { pd } from "@/lib/pandas-code";

export const metadata: Metadata = { title: "Pandas: Practice set", description: "Twenty-four Pandas problems in three levels, with test cases, from filters to a table that a model can learn from." };

const moderate = [pd.pdBestDay, pd.pdAbove, pd.pdLabel, pd.pdPart, pd.pdOffer, pd.pdWeekend, pd.pdNames, pd.pdVariety];
const hard = [pd.pdFavorite, pd.pdChange, pd.pdRunning, pd.pdGroupFill, pd.pdGrid, pd.pdEach, pd.pdMoney, pd.pdRate];
const reallyHard = [pd.pdDummies, pd.pdScale, pd.pdPast, pd.pdOutliers, pd.pdSmooth, pd.pdAges, pd.pdBack, pd.pdPrepare];

export default function Page() {
  return (
    <Doc book="pandas" at={4} lead="Word has spread that you find things in tables. Now others bring you theirs. Each problem is a function that takes a table, and gives back an answer.">
      <Topic of={4} id="moderate">
        <p>These problems use what you have learned, one or two steps at a time. Before you write, read the first example, and work out its answer by hand. If you can do it on paper, you know what to tell Pandas.</p>
        <p>If you get stuck, print what you have after each step. A table that you can see is easier to repair than one that you imagine.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={4} id="hard">
        <p>Now one step isn’t enough. Often you need a result for each group, but written back into every row. Watch for the difference: does the question ask for one line per group, or one line per row?</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={4} id="really-hard">
        <p>A model wants a table without words, without gaps and without surprises. These are the steps that lead there, and some questions that companies really ask of their data.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Encoding and scaling</dt><dd>Words became numbers, and all numbers have the same range.</dd></div>
          <div><dt>A split by time</dt><dd>The model is tested on days that it hasn’t seen.</dd></div>
          <div><dt>Outliers and trends</dt><dd>You can tell an unusual day from a real change.</dd></div>
          <div><dt>A preparation in one function</dt><dd>What you do to today’s data, you can do to tomorrow’s in the same way.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
