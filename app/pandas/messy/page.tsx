import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: Messy data", description: "Turn text into numbers, use patterns, keep the newest of repeated rows, and work with ordered categories in Pandas, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={0} lead="The tea business delivers now. Offices order with an app, and pay by phone. After four weeks, the old report says that 295,305 rupees came in. The bank has received 201,210.50. Where are the other 94,094.50?">
      <Topic of={0} id="case">
        <p>In the first case, a price was typed wrongly. This one is larger. There are several files, written by different programs, and nobody has checked whether they agree. Comparing two records of the same money, until every difference is explained, is called a <strong>reconciliation</strong>. Accountants do it every month, and so do people who work with data.</p>
        <p>Don’t begin with the report. Begin with the raw file from which it was made: one line for everything that happened to an order.</p>
        <Code {...pdx.pxCase} />
        <h3>The columns</h3>
        <dl className="points">
          <div><dt><code>order</code></dt><dd>The number of the order.</dd></div>
          <div><dt><code>placed</code>, <code>updated</code></dt><dd>When it was placed, and when this line was written.</dd></div>
          <div><dt><code>customer</code>, <code>stand</code></dt><dd>Who ordered, and which stand delivered.</dd></div>
          <div><dt><code>cups</code>, <code>amount</code></dt><dd>How much tea, and how many rupees.</dd></div>
          <div><dt><code>status</code></dt><dd>open, paid or canceled.</dd></div>
        </dl>
        <h3>One type for the whole column</h3>
        <p>All the values of a column share one type, its <strong>dtype</strong>. If a single cell can’t be read as a number, Pandas keeps the whole column as text. And adding up text doesn’t give an error. It glues the texts together, as in Python: <code>&quot;₹1,100&quot; + &quot;930.00&quot;</code>.</p>
        <Note is="Good practice">
          <p>Look at <code>dtypes</code> before you calculate. If a column of numbers says <code>str</code>, some cell holds something else, and you should find out what.</p>
        </Note>
      </Topic>

      <Topic of={0} id="types">
        <p>Three amounts from the file: <code>₹1,100</code>, <code>930.00</code> and <code>₹ 380</code>. You could ask Pandas to turn them into numbers with <code>astype(float)</code>, as you did before. It refuses, and its message says which cell is the reason:</p>
        <Shown {...shown.float} />
        <p>The program used <code>try</code> here, so that you see only the message and not the long path to it. Clean the text first, and convert it afterward:</p>
        <Code {...pdx.pxMoney} />
        <h3>Several signs at once</h3>
        <p><code>.str.replace</code> replaces a part of each text. With <code>regex=True</code>, the first argument is a <strong>pattern</strong>. Square brackets mean “any one of these signs”: the rupee sign, the comma or the space.</p>
        <Shown {...shown.letters} />
        <p>In the first line, only the ₹ was removed, and the comma and a space are still there. In the second, all three are gone.</p>
        <h3>What to do with the rest</h3>
        <p>Sometimes a cell holds something that isn’t a number at all, such as “n/a”. <code>pd.to_numeric</code> stops there. With <code>errors=&quot;coerce&quot;</code>, it makes a gap instead, and goes on:</p>
        <Shown {...shown.coerce} />
        <Note is="Common mistake">
          <p>coerce is silent. If next month’s file writes <code>1100/-</code>, as many bills do, all these amounts become gaps, and the sum is too small. Always count the gaps afterward, with <code>.isna().sum()</code>, and look at the cells that caused them. A cell can also be read wrongly without any gap: <code>1.100</code>, with a point for the thousands, becomes 1.1. So compare the smallest and the largest value with what is possible.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxAmount} />
      </Topic>

      <Topic of={0} id="text">
        <p>The stands have the old problem: too many names. Before you run the program, look for the two kinds of mistakes in its first line of output.</p>
        <Code {...pdx.pxSpelling} />
        <h3>Asking, cutting, taking out</h3>
        <p>For harder cases, <code>.str</code> has more tools. This list of drinks has a size in the name:</p>
        <Shown {...shown.extract} />
        <dl className="points">
          <div><dt><code>.str.contains(&quot;ml&quot;)</code></dt><dd>Asks each cell whether it has this in it. The answer is a mask, so you can filter with it.</dd></div>
          <div><dt><code>.str.extract(r&quot;(\d+)&quot;)</code></dt><dd>Takes out the part that fits the pattern in the round brackets.</dd></div>
          <div><dt><code>.str.split(&quot; &quot;).str[0]</code></dt><dd>Cuts at each space, and takes the first piece.</dd></div>
        </dl>
        <h3>Reading a pattern</h3>
        <p>A pattern like <code>(\d+)</code> is a <strong>regular expression</strong>. These signs are enough for most columns:</p>
        <table className="facts">
          <thead><tr><th>Sign</th><th>Fits</th><th>Example</th></tr></thead>
          <tbody>
            <tr><th><code>\d</code></th><td>One digit</td><td><code>\d\d</code> fits 90</td></tr>
            <tr><th><code>\D</code></th><td>One sign that isn’t a digit</td><td>A space, a letter, a hyphen</td></tr>
            <tr><th><code>+</code></th><td>One or more of what stands before it</td><td><code>\d+</code> fits 5, 90 and 1000</td></tr>
            <tr><th><code>[…]</code></th><td>One of these signs</td><td><code>[₹, ]</code></td></tr>
            <tr><th><code>(…)</code></th><td>The part that you want back</td><td><code>(\d+) ml</code> gives 250</td></tr>
          </tbody>
        </table>
        <p>The <code>r</code> before the quotes tells Python to leave the backslash alone. Without it, Python might read <code>\d</code> as a sign of its own.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxVolume} />
        <Code {...pdx.pxPhones} />
      </Topic>

      <Topic of={0} id="copies">
        <p>Order 1003 stands in the file twice. This isn’t a mistake of the app. It writes a new line whenever something happens: first “open”, later “paid” or “canceled”. The old lines stay. But whoever adds up all the lines counts the money twice.</p>
        <Code {...pdx.pxCopies} />
        <h3>Sort, then keep the last</h3>
        <p>The recipe has two steps, and the order matters. <code>sort_values(&quot;updated&quot;)</code> puts the newest line of each order below the older ones. Then <code>drop_duplicates(&quot;order&quot;, keep=&quot;last&quot;)</code> looks only at the order number, and keeps the last row of each.</p>
        <h3>Looking before dropping</h3>
        <p><code>duplicated</code> marks the rows that <code>drop_duplicates</code> would remove. Use it to look at them first:</p>
        <Shown {...shown.double} />
        <p>With <code>keep=&quot;first&quot;</code>, the default, the later row of order 1 is marked. With <code>keep=&quot;last&quot;</code>, the earlier one is.</p>
        <Note is="Common mistake">
          <p><code>drop_duplicates()</code> without a column compares whole rows. The two lines of an order have different states, so they aren’t equal, and both stay. Name the key: the column that says which thing a row is about.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxNewest} />
      </Topic>

      <Topic of={0} id="kinds">
        <p>The owner asks on which days the office workers order most. You count the days, and sort them. Pandas puts Friday first, and Wednesday last. For this first look, the program counts every line of the file, also the repeated ones.</p>
        <Code {...pdx.pxKinds} />
        <h3>Words with an order</h3>
        <p>For Pandas, a name of a day is a text like any other. <code>pd.Categorical</code> tells it more: these are the only allowed values, and this is their order. From then on, sorting, <code>min</code>, <code>max</code> and comparisons follow your order:</p>
        <Shown {...shown.sizes} />
        <h3>Two more advantages</h3>
        <p>A value that isn’t on your list becomes a gap, and Pandas prints a warning, so a typing mistake can’t hide. Later versions of Pandas will stop with an error there. And <code>value_counts</code> shows all the categories, also those that don’t occur, with a 0. In a later lesson, you will see that categories also save a lot of memory.</p>
        <Note is="In machine learning">
          <p>Models need numbers. For an ordered category, the position can serve as the number: small 0, medium 1, large 2. <code>.cat.codes</code> gives these positions. For words without an order, such as names of cities, this would be wrong, because it says that one city is “more” than another. For them, use one column for each value, with <code>get_dummies</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxOrdered} />
      </Topic>

      <Topic of={0} id="check">
        <p>Put the steps together, and write down the total after each one. This is the most useful habit in the whole lesson. If a step changes the total, you know by how much, and why.</p>
        <Code {...pdx.pxPaid} />
        <h3>Where you stand</h3>
        <table className="facts">
          <thead><tr><th>What was added up</th><th>Rows</th><th>Rupees</th></tr></thead>
          <tbody>
            <tr><th>Every line of the file</th><td>711</td><td>258,300</td></tr>
            <tr><th>The last line of each order</th><td>604</td><td>220,995</td></tr>
            <tr><th>Only what was paid</th><td>561</td><td>206,825</td></tr>
            <tr><th>What the bank received</th><td></td><td>201,210.50</td></tr>
          </tbody>
        </table>
        <p>Two reasons are found: lines that were counted twice, and orders that were canceled. But something is strange. Even the sum of all the lines is only 258,300, and the old report said 295,305. It has found money that isn’t in the file at all.</p>
        <h3>Exercise</h3>
        <p>Data that people type needs one more step: sort the good rows from the bad ones, and say how many were bad.</p>
        <Code {...pdx.pxGood} />
      </Topic>
    </Doc>
  );
}
