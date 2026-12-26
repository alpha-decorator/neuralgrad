import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pd } from "@/lib/pandas-code";
import { shown } from "@/lib/pandas-shown";

export const metadata: Metadata = { title: "Pandas: Summarizing", description: "value_counts, groupby and pivot tables in Pandas, explained for beginners through one case that you solve yourself." };

export default function Page() {
  return (
    <Doc book="pandas" at={3} lead="You have repaired the names and removed the copies, and the five missing numbers were found in the paper notebook. The result is in clean.csv, with 216 rows. Now the table can answer. What do you ask it?">
      <Topic of={3} id="counts">
        <p>Start with the simplest question: how often does each value occur? It also tells you whether the cleaning worked.</p>
        <Code {...pd.pdCounts} />
        <h3>value_counts</h3>
        <p>It goes through one column and counts each value, with the most frequent first. The result is a Series: the values are the index, and the counts are the data. So <code>[&quot;Tea&quot;]</code> picks out one of the counts.</p>
        <h3>Counts and shares</h3>
        <p>Often a share says more than a count. <code>normalize=True</code> divides by the total. Multiply by 100 to get percent:</p>
        <Shown {...shown.share} />
        <Note is="In machine learning">
          <p>Before you train a classifier, count its classes. If 98 percent of the emails are not spam, then a model that always answers “not spam” is right 98 percent of the time, and useless.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdHowOften} />
      </Topic>

      <Topic of={3} id="groups">
        <p>First, check whether the owner is right. Did the money really fall? For this you need the total of each week. In the calendar, every week of the year has a number, and 15 June 2026 is the first day of week 25.</p>
        <Code {...pd.pdGroup} />
        <h3>Split, summarize, combine</h3>
        <p>Imagine that you print every row on a card. Then you do three things:</p>
        <dl className="steps">
          <div><dt>Split</dt><dd>Sort the cards into piles, one for each week. That is <code>groupby(&quot;week&quot;)</code>.</dd></div>
          <div><dt>Summarize</dt><dd>Add up the revenue in each pile. That is <code>[&quot;revenue&quot;].sum()</code>.</dd></div>
          <div><dt>Combine</dt><dd>Write the totals into a new list, with the week beside each one. Pandas does this by itself.</dd></div>
        </dl>
        <p>Here are two groups that are small enough to check in your head. <code>agg</code> makes several summaries at once:</p>
        <Shown {...shown.split} />
        <h3>What you know now</h3>
        <p>The owner is right: the last two weeks brought in less. But you have also counted the cups, and there were more of them than in the first week. So people didn’t stay away. Something else happened.</p>
        <h3>Exercise</h3>
        <Code {...pd.pdTotal} />
      </Topic>

      <Topic of={3} id="grid">
        <p>A total for the whole business hides where the change took place. Split it once more, by stand. Then you have two categories at the same time, the stand and the week, and the clearest picture of two categories is a grid.</p>
        <Code {...pd.pdPivot} />
        <h3>Pivot tables</h3>
        <dl className="points">
          <div><dt><code>index</code></dt><dd>The category for the rows.</dd></div>
          <div><dt><code>columns</code></dt><dd>The category for the columns.</dd></div>
          <div><dt><code>values</code></dt><dd>The numbers to summarize.</dd></div>
          <div><dt><code>aggfunc</code></dt><dd>How to summarize them: sum, mean, count and others.</dd></div>
        </dl>
        <p>If a combination doesn’t occur, its cell is empty:</p>
        <Shown {...shown.two} />
        <h3>What you know now</h3>
        <p>The Station and the Park earn about as much as before. The Market lost more than a third of its revenue, in the very week in which Ravi began to work there. This looks bad for Ravi. But in your second grid, the same stand sold more cups than before. Would you accuse somebody on this evidence?</p>
        <Note is="Common mistake">
          <p>Two things that happen on the same day don’t have to be cause and effect. Ravi’s first day at the Market is one change. There may have been others on that day.</p>
        </Note>
      </Topic>

      <Topic of={3} id="trail">
        <p>More cups, less money. Revenue is cups times price, and you have checked the cups. That leaves only one place to look. First see how things were before 15 June. Then write the second half yourself.</p>
        <Code {...pd.pdPrices} />
        <h3>Drilling down</h3>
        <p>You began with a total for the whole business. Then you split it by week, by stand and at last by drink. This is called <strong>drilling down</strong>, and it is how most errors in data are found. No single step was difficult. Each question came from the answer before it.</p>
        <Note is="Good practice">
          <p>When a number surprises you, go on until you see the rows behind it. The cause is often in the data, and not in the world.</p>
        </Note>
      </Topic>

      <Topic of={3} id="check">
        <p>A coffee for 2.5 rupees. When the lists for the new shift were typed on 15 June, the price at the Market lost its last digit: 25 became 2.5. The customers paid the full price. Only the table was wrong, and nobody took any money.</p>
        <p>You may have seen the first trace of it long ago. The lowest price in <code>describe()</code> was 2.5.</p>
        <h3>The fair comparison</h3>
        <p>So how good is each helper’s work? Correct the price, and then add up. You will find that Ravi comes out well.</p>
        <Code {...pd.pdVerdict} />
        <h3>A report for the owner</h3>
        <p>The owner would now like to see such a summary every month. Give the columns clear names.</p>
        <Code {...pd.pdReport} />
        <h3>What you did</h3>
        <dl className="steps">
          <div><dt>Looked</dt><dd>You checked the size, the types, the gaps and the range.</dd></div>
          <div><dt>Selected</dt><dd>You found the rows of one stand, one person and one period.</dd></div>
          <div><dt>Cleaned</dt><dd>You repaired names, copies and gaps before you calculated.</dd></div>
          <div><dt>Summarized</dt><dd>You split a total until its cause was visible.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
