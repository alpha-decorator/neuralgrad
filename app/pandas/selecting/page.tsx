import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pd } from "@/lib/pandas-code";
import { shown } from "@/lib/pandas-shown";

export const metadata: Metadata = { title: "Pandas: Selecting", description: "Choosing columns and rows, loc and iloc, and filtering a DataFrame by one or several conditions, explained for beginners." };

export default function Page() {
  return (
    <Doc book="pandas" at={1} lead="The owner says: “Look at Ravi. Look at what happened after the 15th.” In a table of 220 rows, looking means selecting: keep what belongs to the question, and put the rest aside.">
      <Topic of={1} id="columns">
        <p>The table has six columns. For most questions, two or three are enough. A smaller table is easier to read, and so easier to check.</p>
        <Code {...pd.pdColumns} />
        <h3>One column or several</h3>
        <p>With one name in the brackets, you get a Series. With a <em>list</em> of names, you get a smaller table. A list has its own square brackets, and that is why you see two pairs:</p>
        <Shown {...shown.pairs} />
        <h3>The different values of a column</h3>
        <p><code>.unique()</code> goes through a column and lists every value once. Use it on each column of words before you trust it. You have just seen why: there are three stands, but this file knows more than three names. Some have a small letter at the start, and some have a space at the end that you can’t even see. Remember this. It will cause trouble soon.</p>
        <Note is="In machine learning">
          <p>The table that a model learns from is chosen in this way. <code>X = table[[&quot;size&quot;, &quot;rooms&quot;]]</code> holds the features, and <code>y = table[&quot;price&quot;]</code> the answers. X is a table, and y is a single column.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdTwo} />
      </Topic>

      <Topic of={1} id="rows">
        <p>Columns have names, so you ask for them by name. Rows have a name too, the index, and they also have a position. For this reason there are two ways to reach a row. On this page of the notebook, the names of the helpers are the index.</p>
        <Code {...pd.pdRows} />
        <h3>By name: loc</h3>
        <p><code>page.loc[&quot;Asha&quot;, &quot;cups&quot;]</code> reads: in the row Asha, take the column cups. The row always comes first. If you leave out the column, you get the whole row.</p>
        <h3>By position: iloc</h3>
        <p><code>page.iloc[0, 1]</code> reads: in the first row, take the second column. The <code>i</code> stands for “integer”, a whole number. It counts from 0, and −1 is the last, just as in a list.</p>
        <h3>The end of a slice</h3>
        <p>Here the two differ in a way that surprises everybody once. With names, the end is included. With positions, it isn’t:</p>
        <Shown {...shown.ends} />
        <Note is="Common mistake">
          <p>After you filter or sort a table, the numbers on the left are no longer 0, 1, 2. They are names, and every row keeps its own. Then <code>loc[0]</code> is the row <em>called</em> 0, and <code>iloc[0]</code> is the row at the top.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdSome} />
      </Topic>

      <Topic of={1} id="filter">
        <p>“Show me the Market” is neither a name of a row nor a position. It is a condition. You ask every row the same question, “is your stand the Market?”, and keep those that say yes.</p>
        <Code {...pd.pdFilter} />
        <h3>In two steps</h3>
        <dl className="steps">
          <div><dt>Ask</dt><dd><code>table[&quot;stand&quot;] == &quot;Market&quot;</code> gives a Series of True and False, one for each row.</dd></div>
          <div><dt>Keep</dt><dd><code>table[ ... ]</code> with these answers inside keeps the rows with True.</dd></div>
        </dl>
        <p>It is the mask that you know from NumPy. Here it is once more, on three rows, so that you can follow every value:</p>
        <Shown {...shown.small} />
        <p>In everyday code, both steps are written in one line. That is why the name of the table appears twice.</p>
        <h3>What a filter doesn’t tell you</h3>
        <p>Your filter found 71 rows, and it looked right. But it left out every row in which the stand is spelled differently, and it gave no warning. If you had added up the money now, a part of the Market would have been missing. A filter does what you wrote, not what you meant.</p>
        <Note is="Good practice">
          <p>Before you filter, think about how many rows you expect. Three stands with the same number of rows each would be about 73 out of 220. When the number differs, find out why.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdAt} />
      </Topic>

      <Topic of={1} id="both">
        <p>The suspicion concerns one person and one period. Both conditions must be true for the same row. Give each condition a name first. Then the last line reads almost like a sentence.</p>
        <Code {...pd.pdBoth} />
        <h3>And, or, not</h3>
        <dl className="points">
          <div><dt><code>a & b</code></dt><dd>Both must be true.</dd></div>
          <div><dt><code>a | b</code></dt><dd>At least one must be true.</dd></div>
          <div><dt><code>~a</code></dt><dd>Turns True into False, and False into True.</dd></div>
        </dl>
        <h3>One of several values</h3>
        <p>To allow several values for the same column, use <code>isin</code> with a list. It saves you a chain of “or”:</p>
        <Shown {...shown.or} />
        <Note is="Common mistake">
          <p>Two things go wrong here again and again. The words <code>and</code> and <code>or</code> don’t work for columns, so use the signs. And each condition needs round brackets: <code>(a == 1) & (b == 2)</code>. Without them, Python works out the <code>&</code> first.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdBusy} />
      </Topic>

      <Topic of={1} id="check">
        <p>One more filter. This time, whoever calls your function chooses the drinks, and there can be any number of them.</p>
        <Code {...pd.pdIn} />
      </Topic>
    </Doc>
  );
}
