import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { AsOf, FanOut } from "@/components/diagrams/pandas";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: Joining in depth", description: "Repeated keys, validate, indicator, joins by several columns and merge_asof in Pandas, explained with one case and code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={1} lead="You have cleaned the orders and saved them as paid.csv: 561 orders, 206,825 rupees. The old report has one step more. It adds the area of each customer, from a second file. Can such a harmless step create money?">
      <Topic of={1} id="twice">
        <p>Do what the old report did. Take the orders, and join the list of customers, so that each order knows its area. Then add up the amounts again.</p>
        <Code {...pdx.pxTwice} />
        <h3>One row, two partners</h3>
        <p>Six customers moved to another part of the town. The list keeps both addresses, each with the day from which it holds. So these customers stand in it twice. A join doesn’t choose between two partners. It makes a row for each:</p>
        <FanOut />
        <Shown {...shown.fan} />
        <p>Check the sums by hand. Before: 100 + 50 + 30 = 180. After: 100 + 50 + 50 + 30 + 30 = 260. Every order of C2 is counted twice. This is called a <strong>fan-out</strong>.</p>
        <h3>Four kinds of joins</h3>
        <table className="facts">
          <thead><tr><th>Name</th><th>The key repeats</th><th>Rows after an inner join, if all find a partner</th></tr></thead>
          <tbody>
            <tr><th>One to one</th><td>On neither side</td><td>As before</td></tr>
            <tr><th>Many to one</th><td>Only on the left</td><td>As before</td></tr>
            <tr><th>One to many</th><td>Only on the right</td><td>More</td></tr>
            <tr><th>Many to many</th><td>On both sides</td><td>Many more</td></tr>
          </tbody>
        </table>
        <p>You want “many to one”: many orders, and one customer for each. The old report was “many to many”. It joined all 711 lines, and got 295,305. That number is explained now: 258,300 rupees of lines, and 37,005 that never existed.</p>
        <Note is="Common mistake">
          <p>This error is so common because nothing looks wrong. There is no message and no gap, and each single row is correct. Only the number of rows gives it away. Print it before and after every join.</p>
        </Note>
      </Topic>

      <Topic of={1} id="one">
        <p>Each order needs one address, the current one. You know the recipe from the last lesson: sort by the day, and keep the last row of each customer.</p>
        <Code {...pdx.pxCurrent} />
        <h3>validate</h3>
        <p>The list may be clean today, and have a repeated customer next month. <code>validate=&quot;m:1&quot;</code> says what you expect: many orders, one customer. If the keys on the right repeat, Pandas stops, and shows you which:</p>
        <Shown {...shown.validate} />
        <h3>how=&quot;left&quot;</h3>
        <p>An inner join would silently drop an order whose customer isn’t in the list. With <code>how=&quot;left&quot;</code>, every order stays, and a missing area is a gap that you can count. With <code>validate</code> against too many rows and <code>left</code> against too few, the number of rows can’t change.</p>
        <Note is="Good practice">
          <p>For looking something up, always write both: <code>how=&quot;left&quot;, validate=&quot;m:1&quot;</code>. It costs a few letters, and it would have saved the old report 37,005 rupees of confusion.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxSafe} />
      </Topic>

      <Topic of={1} id="alone">
        <p>The list has 64 customers. Has every one of them ordered? The owner would like to call those who are silent. You are looking for rows that have <em>no</em> partner, so an ordinary join, which looks for partners, seems to be the wrong tool.</p>
        <Code {...pdx.pxMissing} />
        <h3>indicator</h3>
        <p><code>indicator=True</code> adds a column <code>_merge</code>, which says where each row was found. With <code>how=&quot;outer&quot;</code>, you see all three answers:</p>
        <Shown {...shown.outer} />
        <dl className="points">
          <div><dt><code>both</code></dt><dd>The orders 2 and 3 were ordered and paid.</dd></div>
          <div><dt><code>left_only</code></dt><dd>Order 1 stands only on the left: ordered, and not paid.</dd></div>
          <div><dt><code>right_only</code></dt><dd>Order 4 was paid, but nobody ordered it. That deserves a phone call.</dd></div>
        </dl>
        <p>Keeping only the rows without a partner is called an <strong>anti-join</strong>. In a reconciliation, it is often the first thing to do: what do they have that we don’t, and the other way round?</p>
        <h3>A gap in the key</h3>
        <p>What if an order has no customer number at all? In most databases, an empty key never finds a partner. Pandas is different: for <code>merge</code>, two gaps are equal. If ten orders have no number, and two rows of the list have none either, each of the ten orders gets both rows. So count the gaps in the key before you join, with <code>.isna().sum()</code>.</p>
        <Note is="Common mistake">
          <p>The column <code>cups</code> shows 4.0 instead of 4. As soon as a join makes gaps, a column of whole numbers becomes one of decimals. If numbers suddenly end in .0 after a join, look for rows without a partner.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxNever} />
      </Topic>

      <Topic of={1} id="keys">
        <p>Who served the 31 cups in the Park? The rota says who worked, but the Park stands in it twice, once for each shift. The stand alone doesn’t name a single row, and neither does the shift. Together, they do.</p>
        <Code {...pdx.pxKeys} />
        <h3>A key of two columns</h3>
        <p>Give <code>on</code> a list, and a partner must agree in all its columns. Such a key is called a <strong>composite key</strong>. How do you know which columns belong to it? Ask for each table: which columns, taken together, occur only once? <code>table.duplicated([&quot;stand&quot;, &quot;shift&quot;]).sum()</code> has to be 0.</p>
        <h3>Different names</h3>
        <p>Two files rarely use the same headings. <code>left_on</code> and <code>right_on</code> name the key for each side. And if both tables have another column with the same name, <code>suffixes</code> keeps them apart:</p>
        <Shown {...shown.names} />
        <p>Both keys are in the result, <code>stand</code> and <code>place</code>. They say the same, so one of them can go: <code>drop(columns=&quot;place&quot;)</code>.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxRota} />
      </Topic>

      <Topic of={1} id="nearest">
        <p>Back to the case. 206,825 rupees were paid, and 201,210.50 arrived. The company that handles the payments keeps a fee: 3 percent of each order. On 16 September, the owner got a better rate, 2 percent. So each order needs the rate that was valid on its day. But the file <code>fees.csv</code> has only two rows, for 1 January and 16 September. On most days, no key is equal.</p>
        <Code {...pdx.pxFee} />
        <p>A new rate begins at midnight, so the time of an order doesn’t matter here. <code>.dt.normalize()</code> sets it to 00:00, and only the day is left.</p>
        <h3>The last one before</h3>
        <p><code>pd.merge_asof</code> doesn’t look for an equal key. For each row on the left, it takes the last row on the right at or before it. Here it is with prices and three sales:</p>
        <Shown {...shown.asof} />
        <AsOf />
        <h3>Three conditions</h3>
        <ol className="steps">
          <li><strong>Sorted</strong><span>Both tables must be sorted by the key. Otherwise, Pandas stops with an error. In <code>paid.csv</code>, the orders already stand in the order of time.</span></li>
          <li><strong>The same type</strong><span>Both keys must be dates, or both numbers. That is why the program converts <code>valid_from</code> too.</span></li>
          <li><strong>One item at a time</strong><span>If the table has prices for several items, name the column with <code>by</code>. Then tea gets only prices of tea.</span></li>
        </ol>
        <h3>What the fee is</h3>
        <p>fee = amount · rate. For the first order: 1100 · 0.03 = 33 rupees. The bank rounds each fee to 2 decimals, so you have to do it for each order too, and not only for the sum.</p>
        <p>After the fees, 201,448.30 rupees should have arrived. The bank has 201,210.50. Of the 94,094.50 rupees at the beginning, only 237.80 are left.</p>
        <Note is="In machine learning">
          <p>With <code>direction=&quot;backward&quot;</code>, the default, each row gets only what was known at its time. This matters for training data. If a model learns from a value that was recorded later, it looks brilliant in the test, and fails in real life.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxPriceThen} />
      </Topic>

      <Topic of={1} id="check">
        <p>A join has a length that you can work out before you run it. Each row on the left brings as many rows as it has partners. In the little example, that was 1 for order 1, 2 for order 2 and 2 for order 3. So 1 + 2 + 2 = 5.</p>
        <p>To write this as a program, you need a tool that looks up a value for each row. <code>.map</code> does it. Give it a dictionary, or a Series, whose names on the left are what you look for. A name that isn’t there gives a gap. It is a small join with a single column.</p>
        <Code {...pdx.pxFan} />
        <h3>The checklist for a join</h3>
        <ol className="steps">
          <li><strong>Before</strong><span>What is the key? Is it unique on the side where you look something up?</span></li>
          <li><strong>During</strong><span>how=&quot;left&quot; and validate=&quot;m:1&quot; for looking something up.</span></li>
          <li><strong>After</strong><span>Is the number of rows as expected? Is the total still the same? How many gaps are there?</span></li>
        </ol>
      </Topic>
    </Doc>
  );
}
