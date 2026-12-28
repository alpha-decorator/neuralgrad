import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: One report from start to end", description: "Method chaining, pipe, checks with assert, large files and a report that you can run again for a new month, in Pandas." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={5} lead="The money is back, and the owner is happy. “Can you do this every month?” The work took five lessons. Now put it into one program that anybody can run, and that says by itself when something is wrong.">
      <Topic of={5} id="chain">
        <p>Your programs so far have many small steps, and each needs a name for its result: table, rows, newest, both. After ten steps, nobody remembers which is which. In a chain, each step works with the result of the one before, and no names are needed.</p>
        <Code {...pdx.pxChain} />
        <h3>How to write it</h3>
        <ol className="steps">
          <li><strong>Round brackets</strong><span>They surround the whole chain, so that Python lets it go over several lines.</span></li>
          <li><strong>One step on each line</strong><span>Each line begins with a dot and a verb. Read it as “then”.</span></li>
          <li><strong>query and assign</strong><span>They do inside a chain what masks and new columns do outside.</span></li>
        </ol>
        <h3>query</h3>
        <p>In <code>query</code>, the condition is a text, and names of columns stand without quotes. An <code>@</code> marks a variable of your program:</p>
        <Shown {...shown.query} />
        <h3>Why a lambda in assign?</h3>
        <p>In the middle of a chain, the table has no name yet. The name <code>best</code> exists only when the whole chain is finished. <code>lambda t: t[&quot;spent&quot;] / t[&quot;cups&quot;]</code> is a small function, and Pandas calls it with the table as it is at this step. Here, <code>t</code> has one row for each customer of the Harbor, and the columns that <code>agg</code> made one line before. Dividing the two sums gives the weighted mean of the price, as in the last lesson.</p>
        <Note is="Common mistake">
          <p>A chain of thirty steps is as hard to read as thirty names. And if it fails, you don’t see where. To look inside, put a <code>#</code> before the last steps, and run what is left.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxChained} />
      </Topic>

      <Topic of={5} id="steps">
        <p>Cleaning, days, fees, comparison: you will need these four parts every month. So each becomes a function, and all of them live in a file of their own, <code>books.py</code>. Open its tab beside the program, and read it. You know every line.</p>
        <Code {...pdx.pxSteps} />
        <h3>The four functions</h3>
        <dl className="points">
          <div><dt><code>clean</code></dt><dd>From the lesson about messy data: numbers, names, the last line of each order, only what was paid.</dd></div>
          <div><dt><code>add_days</code></dt><dd>From the lesson about dates. <code>dt.dayofweek</code> counts from Monday, which is 0. <code>pd.to_timedelta</code> turns this number into a span of days. Take it away from the date, and you get the Monday of its week.</dd></div>
          <div><dt><code>charge</code></dt><dd>From the lesson about joins: the rate of the day, the fee and the net amount.</dd></div>
          <div><dt><code>compare</code></dt><dd>From the lesson about reshaping: a pivot, and a subtraction.</dd></div>
        </dl>
        <h3>pipe</h3>
        <p>A function of your own isn’t a method of the table, so you can’t write a dot before it. <code>pipe</code> makes it a step of the chain. It hands over the table as the first argument, and everything else after it:</p>
        <Shown {...shown.pipe} />
        <h3>Rules for such functions</h3>
        <ol className="steps">
          <li><strong>A table in, a table out</strong><span>Then they fit together in any order that makes sense.</span></li>
          <li><strong>Don’t change what you were given</strong><span>assign returns a new table, so the raw data stays as it was.</span></li>
          <li><strong>What may change is a parameter</strong><span>The zone and the fees are handed over, and don’t stand somewhere in the middle of the code.</span></li>
        </ol>
      </Topic>

      <Topic of={5} id="trust">
        <p>Next month’s file will have a surprise. Perhaps a fifth stand, or an amount of −300. The program will run all the same, and show a wrong number with two decimals. A wrong result that looks right is worse than an error.</p>
        <Code {...pdx.pxTrust} />
        <h3>assert</h3>
        <p>Write down what must always be true. If it isn’t, the program stops, and shows your message:</p>
        <Shown {...shown.stop} />
        <p>After <code>assert</code> stands a condition, then a comma and the message. The condition must be a single True or False, but a question to a column gives one answer for each row. <code>.all()</code> makes one out of them: True, if every answer is True. <code>.any()</code> is True if at least one is.</p>
        <h3>Good questions to ask</h3>
        <dl className="points">
          <div><dt>Is the key unique?</dt><dd><code>orders[&quot;order&quot;].is_unique</code></dd></div>
          <div><dt>Is something missing?</dt><dd><code>orders[&quot;amount&quot;].notna().all()</code></dd></div>
          <div><dt>Are the values possible?</dt><dd><code>(orders[&quot;amount&quot;] &gt; 0).all()</code></dd></div>
          <div><dt>Are the words known?</dt><dd><code>orders[&quot;stand&quot;].isin([…]).all()</code></dd></div>
          <div><dt>Has the length changed?</dt><dd><code>len(after) == len(before)</code>, around every join</dd></div>
        </dl>
        <Note is="In machine learning">
          <p>Models don’t complain about bad data. They learn it. Teams that run models every day check the table before each training, with exactly such questions. There are libraries for it, such as Pandera and Great Expectations, but asserts are a good beginning.</p>
        </Note>
        <h3>Exercise</h3>
        <p>An assert stops at the first problem. Sometimes, you want a list of all of them:</p>
        <Code {...pdx.pxProblems} />
      </Topic>

      <Topic of={5} id="large">
        <p>Your file has 711 lines. The payment company has all the orders of the country, hundreds of millions of lines. Pandas keeps the whole table in the memory of the computer, and at some point, it doesn’t fit any more. Three habits help for a long time.</p>
        <Code {...pdx.pxLarge} />
        <h3>Three habits</h3>
        <ol className="steps">
          <li><strong>Read only what you need</strong><span>usecols leaves out the other columns while reading, so they never use memory.</span></li>
          <li><strong>Give each column a small type</strong><span>Words that repeat become a category. Hand it over right away: <code>dtype=&#123;&quot;stand&quot;: &quot;category&quot;&#125;</code>. <code>memory_usage(deep=True)</code> tells you how many bytes a column takes, with all its letters.</span></li>
          <li><strong>Work in pieces</strong><span>chunksize gives you the file in parts. Keep only a small result of each, such as a sum, and add these up.</span></li>
        </ol>
        <h3>What fits into pieces?</h3>
        <p>Sums, counts, the smallest and the largest value can be put together from pieces. A mean can, too, if you keep the sum and the count. A median can’t: the middle of all the values isn’t the middle of the middles.</p>
        <h3>A file forgets the types</h3>
        <p>A CSV file is only text. Dates and categories that you save come back as text, unless you ask for them again:</p>
        <Shown {...shown.lost} />
        <Note is="Good practice">
          <p>For your own files, use the Parquet format: <code>to_parquet</code> and <code>read_parquet</code>. It remembers the types, and it is smaller and faster. Pandas needs a second library for it, <code>pyarrow</code>. For more data than one computer can hold, there are tools such as DuckDB, Polars and Spark. Their ideas are the ones that you have learned here: join, group, pivot, window.</p>
        </Note>
      </Topic>

      <Topic of={5} id="check">
        <p>October is over, and there are two new files. Your program has never seen them. Nobody has cleaned them, and nobody has looked at them. Change the names of the files, and run it.</p>
        <Code {...pdx.pxOctober} />
        <p>Sixteen zeros. Every rupee is where it should be, and it took a second to know it. The fee was taken once, as it should be.</p>
        <h3>What you can do now</h3>
        <dl className="points">
          <div><dt>Distrust a total</dt><dd>You ask how many rows are behind it, and whether they repeat.</dd></div>
          <div><dt>Join without fear</dt><dd>You know the key, and Pandas checks it for you.</dd></div>
          <div><dt>Work with time</dt><dd>You know whose clock it is, and what each row could know.</dd></div>
          <div><dt>Repeat it</dt><dd>One program, a new file, and a result that others can check.</dd></div>
        </dl>
        <h3>Exercise</h3>
        <p>The last exercise is the whole case in one function. Take your time, and print the table after every step.</p>
        <Code {...pdx.pxReconcile} />
      </Topic>
    </Doc>
  );
}
