import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { WideLong } from "@/components/diagrams/pandas";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: Reshaping", description: "melt, pivot, pivot_table, MultiIndex, stack and unstack in Pandas, explained with one case, diagrams and code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={3} lead="244.85 rupees are missing, somewhere in four weeks and at four stands. The bank has sent a small table with one column for each stand. Yours has 561 rows, one for each order. Before you can compare them, they need the same shape.">
      <Topic of={3} id="melt">
        <p>Look at the table of the bank. It is good to read: the weeks go down, the stands go across, and you find any amount at a glance. But try to add up everything, or to sort by the amount. The amounts are spread over four columns, and the names of the stands are headings, so you can’t filter by them.</p>
        <Code {...pdx.pxWide} />
        <h3>Two shapes, the same data</h3>
        <WideLong />
        <p>In a <strong>wide table</strong>, each category has a column of its own. In a <strong>long table</strong>, each single value has a row of its own, and other columns say what it belongs to. The long shape is also called tidy data, and <code>groupby</code>, <code>merge</code> and most chart libraries expect it.</p>
        <h3>How melt works</h3>
        <ol className="steps">
          <li><strong>id_vars</strong><span>The columns that stay. Their values are repeated in each new row. Here, it is the week.</span></li>
          <li><strong>All the others</strong><span>Each heading becomes a value in one new column, and each cell a value in another.</span></li>
          <li><strong>var_name, value_name</strong><span>The names of these two new columns. Without them, they are called variable and value.</span></li>
        </ol>
        <h3>Exercise</h3>
        <Code {...pdx.pxLong} />
      </Topic>

      <Topic of={3} id="pivot">
        <p>Now the other way. Your orders are long, and you would like to see them on a board like that of the bank. First add up the net amount for each week and stand. Then let the stands become columns.</p>
        <Code {...pdx.pxPivot} />
        <p>After <code>groupby</code>, the groups usually become the names of the rows. With <code>as_index=False</code>, they stay ordinary columns, and <code>pivot</code> can use them.</p>
        <h3>Three questions</h3>
        <dl className="points">
          <div><dt><code>index</code></dt><dd>What goes down? The weeks.</dd></div>
          <div><dt><code>columns</code></dt><dd>What goes across? The stands.</dd></div>
          <div><dt><code>values</code></dt><dd>What stands in the cells? The net amount.</dd></div>
        </dl>
        <h3>pivot or pivot_table?</h3>
        <p><code>pivot</code> only moves values. If two rows want to go into the same cell, it stops:</p>
        <Shown {...shown.twice} />
        <p><code>pivot_table</code> summarizes them instead. It can also fill empty cells, and add the totals at the edges:</p>
        <Shown {...shown.margins} />
        <p>The cell for week 1 and the Park is 10 + 12 = 22. In week 1, the Harbor has no row, so its cell is 0. The row and the column called All hold the totals.</p>
        <Note is="Common mistake">
          <p>If you don’t say how to summarize, <code>pivot_table</code> takes the <em>mean</em>. For 10 and 12, the cell would say 11, and nothing would warn you. Always write <code>aggfunc</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxBoard} />
      </Topic>

      <Topic of={3} id="levels">
        <p>Group by two columns, and the result looks strange. There is only one column of numbers, but two names in front of it. And some of the names seem to be missing.</p>
        <Code {...pdx.pxLevels} />
        <h3>The MultiIndex</h3>
        <p>Each row has two names here, a stand and a week. Such an index is called a <strong>MultiIndex</strong>, and each of the names is a <strong>level</strong>. Nothing is missing: Pandas prints a repeated name of the first level only once, so that the groups stand out.</p>
        <h3>Four ways to use it</h3>
        <Shown {...shown.xs} />
        <dl className="points">
          <div><dt><code>.loc[&quot;Park&quot;]</code></dt><dd>One name selects by the first level. All the weeks of the Park come back.</dd></div>
          <div><dt><code>.loc[(&quot;Harbor&quot;, 2)]</code></dt><dd>A tuple with both names selects a single value, 40.</dd></div>
          <div><dt><code>.xs(1, level=&quot;week&quot;)</code></dt><dd>Selects by any level: week 1 of all the stands.</dd></div>
          <div><dt><code>.reset_index()</code></dt><dd>Turns the names back into ordinary columns. If you don’t know how to go on, this always works.</dd></div>
        </dl>
        <h3>Exercise</h3>
        <Code {...pdx.pxPick} />
      </Topic>

      <Topic of={3} id="stack">
        <p>A long list with two names contains the same as a grid with rows and columns. So there should be a direct way from one to the other. There is, and it is a single word.</p>
        <Code {...pdx.pxStack} />
        <h3>Up and down</h3>
        <p><code>unstack</code> takes one level of the rows, and puts it up into the columns. You name the level. Without a name, it is the last one. <code>stack</code> is the way back: the headings come down, and become a level of the rows.</p>
        <h3>Which tool when?</h3>
        <table className="facts">
          <thead><tr><th>You have</th><th>You want</th><th>Use</th></tr></thead>
          <tbody>
            <tr><th>A wide table from a file</th><td>Long</td><td><code>melt</code></td></tr>
            <tr><th>A long table, one row for each cell</th><td>Wide</td><td><code>pivot</code></td></tr>
            <tr><th>A long table, several rows for each cell</th><td>Wide, summarized</td><td><code>pivot_table</code></td></tr>
            <tr><th>The result of groupby with two columns</th><td>Wide</td><td><code>unstack</code></td></tr>
          </tbody>
        </table>
        <Note is="Good practice">
          <p>Calculate in the long shape, and show the wide one. Only the last step before a report or a chart should be a pivot.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxSide} />
      </Topic>

      <Topic of={3} id="check">
        <p>Your board and the table of the bank have the same shape now: weeks down, stands across. But look closely. The bank begins with the Station, and your board with the Harbor. Can you subtract them all the same?</p>
        <Code {...pdx.pxGrid} />
        <h3>Names, not positions</h3>
        <p>Pandas doesn’t subtract the first column from the first column. It looks for the same names in both tables, for rows and for columns, and calculates then. This is called <strong>alignment</strong>. A name that is missing on one side gives a gap, unless you say what to use instead:</p>
        <Shown {...shown.align} />
        <p>The Market is missing in <code>ours</code>. Without <code>fill_value</code>, the answer is a gap. With <code>fill_value=0</code>, it is 0 − 60 = −60.</p>
        <Note is="Good practice">
          <p>The program rounds the differences to 2 decimals. Decimals aren’t stored exactly: before rounding, the one difference is 244.85000000000036. In another month, a cell that should be 0 could show such a tiny leftover, and it would count as different.</p>
        </Note>
        <h3>What the grid says</h3>
        <p>15 of the 16 cells are 0. Your cleaning, your joins, your fees and your clock are right, to the cent, for 531 orders. The whole difference sits in a single cell: the Harbor, in the week from 14 September.</p>
        <h3>Exercise</h3>
        <p>In the first exercise, no pivot is needed: some questions fit a wide table better. The second is the comparison from the program above, in a form that works for every month.</p>
        <Code {...pdx.pxSurvey} />
        <Code {...pdx.pxGaps} />
      </Topic>
    </Doc>
  );
}
