import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pd } from "@/lib/pandas-code";
import { shown } from "@/lib/pandas-shown";

export const metadata: Metadata = { title: "Pandas: Changing", description: "New columns, sorting, cleaning text, missing values and changing cells with loc in Pandas, explained for beginners." };

export default function Page() {
  return (
    <Doc book="pandas" at={2} lead="The question is about money, but the table has no column for it. It also has gaps, repeated rows and eight names for three stands. Before you can trust any answer, the table needs work.">
      <Topic of={2} id="new">
        <p>The money that comes in is called <strong>revenue</strong>: the number of cups times the price of one. Both are in the table. So you can work out the missing column yourself.</p>
        <Code {...pd.pdNew} />
        <h3>Making a column</h3>
        <p>On the right is a calculation with whole columns. On the left is the name under which the result is stored. If the name is new, the table gets a new column. If it already exists, the old values are replaced, without a question.</p>
        <p>The calculation goes row by row: the cups of row 0 with the price of row 0, and so on. You need no loop.</p>
        <Note is="In machine learning">
          <p>A good new column often helps a model more than a better algorithm. From the length and width of a plot you can make its area, and from a date the weekday. This is called <strong>feature engineering</strong>.</p>
        </Note>
        <h3>Exercise</h3>
        <p>The exercise starts with <code>table.copy()</code>. In this way, your function leaves the original table alone, and whoever calls it gets no surprise.</p>
        <Code {...pd.pdRevenue} />
      </Topic>

      <Topic of={2} id="sort">
        <p>What was the best sale of the month, and who made it? Sort the table by cups, and look at the top.</p>
        <Code {...pd.pdSort} />
        <h3>sort_values</h3>
        <p>Name the column to sort by. The usual order is from small to large. <code>ascending=False</code> turns it around, because “ascending” means “going up”. With a list of names, you sort by the first column, and by the second where the first is equal. Rows with a gap in that column go to the end.</p>
        <h3>The row numbers move along</h3>
        <p>Sorting moves whole rows, and each keeps its number. If you want fresh numbers, ask for them:</p>
        <Shown {...shown.reset} />
        <Note is="Common mistake">
          <p>Most methods of Pandas return a new table, and leave the old one as it was. <code>sales.sort_values(&quot;cups&quot;)</code> alone on a line seems to do nothing. Store the result: <code>sales = sales.sort_values(&quot;cups&quot;)</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdTopN} />
      </Topic>

      <Topic of={2} id="text">
        <p>The notebooks were typed by several people. One wrote “market”, another put a space after the word. For you, that is the same place. For a computer, two texts are equal only if every character is the same, and a space is a character.</p>
        <Code {...pd.pdText} />
        <h3>Text methods for a whole column</h3>
        <p>You know <code>strip</code>, <code>lower</code> and <code>replace</code> from Python’s own texts. For a column, put <code>.str</code> in front of each one:</p>
        <Shown {...shown.strip} />
        <h3>Rows that appear twice</h3>
        <p>Four entries were typed twice, and each of them counts its cups two times. <code>drop_duplicates()</code> keeps the first of several equal rows. Do this after you have cleaned the text. Otherwise, “Market” and “market” still look like two different rows.</p>
        <Note is="Good practice">
          <p>Think before you remove copies. Here, a row stands for one drink, at one stand, on one day, so the same row twice must be an error. In a list of single sales, two equal rows can be two real customers.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdTidy} />
      </Topic>

      <Topic of={2} id="gaps">
        <p>Five numbers of cups are missing. On those evenings, somebody forgot to write them down. What should stand in the gaps? Your answer changes every result that follows.</p>
        <Code {...pd.pdMissing} />
        <h3>Three ways to treat a gap</h3>
        <dl className="points">
          <div><dt>Look it up</dt><dd>The best way, if you can. The true value is worth more than any estimate.</dd></div>
          <div><dt>Leave the row out</dt><dd><code>dropna()</code>. Good if only a few are missing, by chance.</dd></div>
          <div><dt>Fill it in</dt><dd><code>fillna(value)</code>. A common choice is the median, because a few extreme values can’t pull it away.</dd></div>
        </dl>
        <Shown {...shown.drop} />
        <Note is="Common mistake">
          <p>Filling with 0 is tempting, and often wrong. “We don’t know how many” is different from “none”. The mean in your program fell from 45 to 30 because of a single invented zero.</p>
        </Note>
        <Note is="In machine learning">
          <p>Most models can’t work with gaps at all. So this decision is a part of nearly every project, and it should be written down.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdFill} />
      </Topic>

      <Topic of={2} id="cells">
        <p>Somebody typed 400 cups instead of 40. You don’t want to change the column, only one cell in it. In the next line, you want to set the price for all the rows with tea. Both are done by <code>loc</code>, which you already know from reading.</p>
        <Code {...pd.pdCells} />
        <h3>Which rows, which column</h3>
        <p><code>table.loc[rows, column] = value</code>. For the rows, you can write a name, as in <code>2</code>, or a condition. All the cells that meet it get the value, and all others stay as they are.</p>
        <Shown {...shown.chain} />
        <Note is="Common mistake">
          <p>It is tempting to write <code>table[table[&quot;item&quot;] == &quot;Coffee&quot;][&quot;price&quot;] = 25</code>. This doesn’t change your table. The first pair of brackets makes a new table, and you change that one, which nobody keeps. It is called <strong>chained assignment</strong>, and Pandas warns you about it. Use <code>loc</code>, with one pair of brackets.</p>
        </Note>
      </Topic>

      <Topic of={2} id="joining">
        <p>The owner wants to know what is left of the money after the milk, the tea and the sugar are paid. The cost of a drink isn’t in the sales. It is in a second file, <code>menu.csv</code>, with one line for each drink. You could type the cost into 220 rows. Or you let Pandas look it up.</p>
        <Code {...pd.pdMerge} />
        <h3>Joining on a key</h3>
        <p><code>merge</code> goes through the rows of the first table. For each one, it looks for the same <code>item</code> in the second, and brings the other columns along. The column that both tables share is called the <strong>key</strong>. The menu has one row for tea, and it is used again for every row of the sales with tea.</p>
        <h3>Which rows stay</h3>
        <p>What happens to a row that has no partner? You decide it with <code>how</code>:</p>
        <table className="facts">
          <thead><tr><th><code>how</code></th><th>What stays</th></tr></thead>
          <tbody>
            <tr><th><code>&quot;left&quot;</code></th><td>Every row of the first table. The usual choice, because you lose nothing.</td></tr>
            <tr><th><code>&quot;inner&quot;</code></th><td>Only rows with a partner. This is what you get if you leave <code>how</code> out.</td></tr>
            <tr><th><code>&quot;right&quot;</code></th><td>Every row of the second table.</td></tr>
            <tr><th><code>&quot;outer&quot;</code></th><td>Every row of both.</td></tr>
          </tbody>
        </table>
        <p>A row without a partner gets a gap. Juice isn’t on this menu, so nobody knows its cost:</p>
        <Shown {...shown.partner} />
        <Note is="Common mistake">
          <p>If a drink is on the menu twice, each of its sales appears twice after the merge, and the total is too high. Compare <code>len</code> before and after. With <code>how=&quot;left&quot;</code> and a clean menu, it stays the same.</p>
        </Note>
        <h3>Tables below each other</h3>
        <p>Sometimes the columns are the same, and only the rows are in two files, such as June and July. Then nothing has to be matched. <code>pd.concat</code> takes a list of tables and puts them below each other. <code>ignore_index=True</code> numbers the rows again:</p>
        <Shown {...shown.below} />
        <h3>Exercise</h3>
        <p>One exercise for each of the two: first bring columns together, then rows.</p>
        <Code {...pd.pdCosts} />
        <Code {...pd.pdMonths} />
      </Topic>

      <Topic of={2} id="check">
        <p>The price of a drink changes, or was typed wrongly. Write the function that corrects it. You may want to keep this one.</p>
        <Code {...pd.pdCorrect} />
      </Topic>
    </Doc>
  );
}
