import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pd } from "@/lib/pandas-code";
import { shown } from "@/lib/pandas-shown";

export const metadata: Metadata = { title: "Pandas: Tables", description: "What a DataFrame is, reading a CSV file, columns, dates and a first look at data, explained from zero, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandas" at={0} lead="A small tea business has three stands: at the Station, at the Market and in the Park. Since 15 June, it takes less money than before. On that very day, a helper named Ravi changed stands, and people have started to talk. Before anyone is accused, somebody should look at the numbers. That is you.">
      <Topic of={0} id="page">
        <p>In the evening, each helper writes into a notebook how many cups they sold. A page of it has a line for each helper, with the name on the left and the number on the right. That is already a <strong>table</strong>. You know tables from spreadsheets such as Excel. Pandas brings them into Python, and there they can hold millions of rows.</p>
        <p>The business and its numbers are made up for this course. The work is what an analyst does every day. Here is the first page:</p>
        <Code {...pd.pdPage} />
        <h3>Rows and columns</h3>
        <dl className="points">
          <div><dt>A row</dt><dd>Goes from left to right. It holds everything about one entry: Asha, and Asha’s 36 cups.</dd></div>
          <div><dt>A column</dt><dd>Goes from top to bottom. It holds one kind of information about every entry, and it has a name, such as <code>cups</code>.</dd></div>
          <div><dt>The index</dt><dd>The names of the rows, at the far left. If you don’t give any, Pandas counts 0, 1, 2.</dd></div>
        </dl>
        <h3>The DataFrame</h3>
        <p>A table in Pandas is called a <strong>DataFrame</strong>. You make one from a dictionary: each key becomes the name of a column, and each list becomes its values. All lists must have the same length, because every row needs a value in every column. The line <code>import pandas as pd</code> loads the library and gives it the short name <code>pd</code>. Everybody uses this name, so you will see it in every example.</p>
        <Shown {...shown.types} />
        <Note is="Common mistake">
          <p>The numbers on the left of a printed table are not data. They are the index. <code>page.shape</code> doesn’t count them, and neither should you.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Replace each <code>___</code> with your own code.</p>
        <Code {...pd.pdMade} />
      </Topic>

      <Topic of={0} id="file">
        <p>The notebooks of four weeks have been typed into a spreadsheet, and saved as <code>sales.csv</code>. You will work with this file until the case is solved. You can open it in the second tab of the editor.</p>
        <Code {...pd.pdRead} />
        <h3>What a CSV file is</h3>
        <p>CSV stands for “comma-separated values”. It is plain text: each line is a row, and commas separate the columns. The first line holds the names. Every spreadsheet can save it, which is why data so often arrives in this form. Here is a tiny one, first as text and then as a table:</p>
        <Shown {...shown.csv} />
        <h3>What each column means</h3>
        <table className="facts">
          <tbody>
            <tr><th><code>date</code></th><td>The day of the sale</td></tr>
            <tr><th><code>stand</code></th><td>Station, Market or Park</td></tr>
            <tr><th><code>helper</code></th><td>Who worked there on that day</td></tr>
            <tr><th><code>item</code></th><td>The drink</td></tr>
            <tr><th><code>cups</code></th><td>How many cups were sold</td></tr>
            <tr><th><code>price</code></th><td>The price of one cup, in rupees</td></tr>
          </tbody>
        </table>
        <Note is="Good practice">
          <p>Say in one sentence what a row stands for. Here: “one drink, at one stand, on one day”. If you can’t say it, you don’t know your table yet, and every sum you make from it is a guess.</p>
        </Note>
      </Topic>

      <Topic of={0} id="column">
        <p>How many cups were sold in all? For that, you don’t need the whole table, only one column. You ask for it by its name, in square brackets, just as you ask a dictionary for a key.</p>
        <Code {...pd.pdSeries} />
        <h3>The Series</h3>
        <p>A single column is a <strong>Series</strong>. It looks like a list, but every value still has its row name on the left. As with a NumPy array, a calculation applies to all the values at once, without a loop:</p>
        <Shown {...shown.column} />
        <h3>Summaries of a column</h3>
        <p>You know most of these from NumPy: <code>.sum()</code>, <code>.mean()</code>, <code>.min()</code>, <code>.max()</code>. The <strong>median</strong> is the value in the middle when you sort them all. Half of the values are below it, and half are above.</p>
        <Note is="Common mistake">
          <p>Names must match exactly, with the same capital letters. <code>page[&quot;Cups&quot;]</code> stops with a KeyError if the column is called <code>cups</code>. When you see a KeyError, print <code>page.columns</code> first.</p>
        </Note>
        <Shown {...shown.key} />
      </Topic>

      <Topic of={0} id="look">
        <p>You have seen five rows out of 220. What about the others? Nobody reads them all. Instead, you ask the table four short questions, always the same ones.</p>
        <Code {...pd.pdLook} />
        <h3>Four questions for any table</h3>
        <dl className="steps">
          <div><dt><code>table.shape</code></dt><dd>How large is it? Rows, then columns.</dd></div>
          <div><dt><code>table.dtypes</code></dt><dd>What kind of data is in each column? <code>str</code> is text, <code>int64</code> is whole numbers, and <code>float64</code> is decimals.</dd></div>
          <div><dt><code>table.isna().sum()</code></dt><dd>How many values are missing in each column?</dd></div>
          <div><dt><code>table.describe()</code></dt><dd>Which values do the number columns have? The smallest, the largest, the mean, and the quartiles.</dd></div>
        </dl>
        <h3>Reading describe</h3>
        <p><code>count</code> is the number of values that are there. <code>std</code> is the standard deviation, which says how far the values typically lie from the mean. <code>50%</code> is the median. For a check, <code>min</code> and <code>max</code> are the most useful, because errors tend to sit at the ends.</p>
        <p>The menu says: tea 15 rupees, masala chai 20, coffee 25. Compare that with the column <code>price</code> in your summary. If something seems odd, write it down and go on. A clue often turns up long before you know what it means.</p>
        <Note is="In machine learning">
          <p>These four questions come before every model. A model never complains about a strange value. It simply learns from it.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdSize} />
      </Topic>

      <Topic of={0} id="dates">
        <p>The money fell from 15 June on. So you will need to compare dates. But according to <code>dtypes</code>, the column <code>date</code> holds text. To Pandas, “2026-06-01” is ten characters, and not a day.</p>
        <Code {...pd.pdDates} />
        <h3>From text to dates</h3>
        <p><code>pd.to_datetime(...)</code> reads the text and gives you real dates. After that, you can subtract two of them, or ask for the weekday. For a whole column, these questions start with <code>.dt</code>: <code>.dt.day_name()</code>, <code>.dt.month</code>, <code>.dt.year</code>.</p>
        <h3>Why text isn’t enough</h3>
        <p>Text is compared letter by letter, from the left. So “9 June” comes after “10 June”, because 9 is larger than 1:</p>
        <Shown {...shown.text} />
        <Note is="Good practice">
          <p>Write dates as year-month-day, as in 2026-06-15. In this form, even the text sorts correctly, and nobody has to wonder whether 03/06 is in March or in June.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pd.pdWeekday} />
      </Topic>

      <Topic of={0} id="check">
        <p>In your first look, five numbers of cups were missing. Write a function that finds such gaps in any column of any table.</p>
        <Code {...pd.pdGaps} />
      </Topic>
    </Doc>
  );
}
