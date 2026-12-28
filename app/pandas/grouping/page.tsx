import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { ThreeWays } from "@/components/diagrams/pandas";
import { pdx } from "@/lib/pandas-deep-code";
import { shown } from "@/lib/pandas-deep-shown";

export const metadata: Metadata = { title: "Pandas: Advanced grouping", description: "Named aggregation, transform, rank, cumcount, filter and apply in Pandas, with formulas, a diagram and code you run on the page." };

export default function Page() {
  return (
    <Doc book="pandasDeep" at={4} lead="The Harbor, in the week from 14 September: 244.85 rupees. Is something wrong with its orders? To find out, you need to know what is normal, for each stand and for each customer.">
      <Topic of={4} id="named">
        <p>Begin with an overview of the four stands: how many orders, how many different customers, a typical amount, and the fees. These are four questions about four different columns. In the first case, you used <code>agg</code> for a report with clear names. It can answer all four at once.</p>
        <Code {...pdx.pxNamed} />
        <h3>How to read agg</h3>
        <p>Each line is one new column. On the left of the = stands its name, which you choose. On the right stands a pair: the column to look at, and the summary to use.</p>
        <table className="facts">
          <thead><tr><th>Summary</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><th><code>&quot;count&quot;</code></th><td>How many values, without gaps</td></tr>
            <tr><th><code>&quot;nunique&quot;</code></th><td>How many different values</td></tr>
            <tr><th><code>&quot;sum&quot;</code>, <code>&quot;mean&quot;</code>, <code>&quot;median&quot;</code></th><td>The total, the average and the middle</td></tr>
            <tr><th><code>&quot;min&quot;</code>, <code>&quot;max&quot;</code></th><td>The smallest and the largest</td></tr>
            <tr><th><code>&quot;first&quot;</code>, <code>&quot;last&quot;</code></th><td>The value in the first and in the last row of the group</td></tr>
          </tbody>
        </table>
        <p>The Harbor had 119 orders from 49 different customers, and a typical amount of 255 rupees. It is a little smaller than the others, but nothing is unusual.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxSummary} />
      </Topic>

      <Topic of={4} id="transform">
        <p>Is one order at the Harbor unusually large? 900 rupees may be much for one stand, and little for another. So each order has to be compared with its own stand. For that, every row needs the total of its group.</p>
        <Code {...pdx.pxShare} />
        <h3>One value for each row</h3>
        <ThreeWays />
        <p>The table has three rows. <code>agg</code> made two out of them, one for each stand. <code>transform</code> gives back three values. The total of the Park, 40, stands beside both rows of the Park. Now you can divide: 10 / 40 = 0.25. The last picture, <code>filter</code>, gets a topic of its own soon.</p>
        <h3>How unusual is it?</h3>
        <p>A share depends on how many orders there are. A better measure asks how far a value lies from the mean of its group, counted in standard deviations:</p>
        <Eq of={String.raw`z = \frac{x - \bar{x}_g}{s_g}`} where={[["$z$", "How unusual the value is. 0 is exactly the mean. Values above 2 or below −2 are rare."], ["$x$", "The value of this row."], ["$\\bar{x}_g$", "The mean of its own group."], ["$s_g$", "The standard deviation of its own group, with n − 1."]]} />
        <p>The standard deviation says how far the values typically lie from their mean. Take the distance of each value from the mean, and square it. Add up the squares, divide by n − 1, where n is the number of values, and take the square root. This is what <code>&quot;std&quot;</code> does in Pandas.</p>
        <p>By hand: the Park sold 10 and 30 cups. The mean is 20, so both distances are 10. The standard deviation is √((10² + 10²) / (2 − 1)) ≈ 14.1. So 30 cups have z = (30 − 20) / 14.1 ≈ 0.71. At the Station, with 30 and 70 cups, the same 30 cups have z ≈ −0.71.</p>
        <Note is="In machine learning">
          <p>“How does this compare with its own group?” is one of the most useful features that there are: an amount compared with what this customer usually pays, or a temperature compared with what is usual in this month.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxInside} />
      </Topic>

      <Topic of={4} id="order">
        <p>In the week in question, the largest order at the Harbor was 1,040 rupees, with z ≈ 2.7. That is a large order, but the Station and the Market have orders with a z above 3.3. So the Harbor isn’t special. Perhaps the customers explain it. Are there people who order many times on the same day? For this question, you have to number the orders of each customer.</p>
        <Code {...pdx.pxOrder} />
        <p>So the answer is yes: C02 ordered three times on the first day. But this is common. In the four weeks, it happened 87 times that a customer ordered more than once on the same day, and all four stands took part in it.</p>
        <h3>cumcount, head and rank</h3>
        <p><code>cumcount</code> numbers the rows of each group, from 0, in the order in which they stand. So sort first. With <code>head(2)</code>, you keep the first two rows of each group. After sorting by size, these are the best two:</p>
        <Shown {...shown.head} />
        <p><code>rank</code> gives places, and doesn’t need a sorted table. The interesting question is what happens with equal values. Here are the four usual answers for 30, 50, 50 and 20, with the largest first:</p>
        <Shown {...shown.ties} />
        <dl className="points">
          <div><dt><code>&quot;min&quot;</code></dt><dd>Both are first, and the next one is third, as in sports.</dd></div>
          <div><dt><code>&quot;dense&quot;</code></dt><dd>Both are first, and the next one is second. No place is left out.</dd></div>
          <div><dt><code>&quot;first&quot;</code></dt><dd>The one that comes first in the table wins, so every place is given once.</dd></div>
          <div><dt><code>&quot;average&quot;</code></dt><dd>They share the places 1 and 2, so each gets 1.5. This is the default.</dd></div>
        </dl>
        <Note is="Common mistake">
          <p>“The second highest salary” has a different answer for each of these methods. If someone asks you this at an interview, ask back what should happen if two people earn the same.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxSecond} />
      </Topic>

      <Topic of={4} id="filter">
        <p>Customers with one or two orders tell you little about habits. You would like to look only at those who come often. That is a question about the whole group: how many rows does it have? But the answer should be the rows themselves.</p>
        <Code {...pdx.pxFilter} />
        <h3>Three ways, side by side</h3>
        <Shown {...shown.three} />
        <p>The Park sold 40 cups in total and the Harbor 5. The condition is “more than 20”. So <code>filter</code> keeps both rows of the Park, although one of its rows has only 10.</p>
        <h3>lambda, a function on one line</h3>
        <p>In your program, <code>filter</code> got a function with a name, <code>regular</code>. In the small example, the function is written on the spot, with <strong>lambda</strong>. After the word stands the input, after the colon the result, and there is no <code>return</code>. So <code>lambda group: group[&quot;cups&quot;].sum() &gt; 20</code> does the same as this:</p>
        <Shown {...shown.lambda} />
        <p>Use a lambda for a single short expression, and <code>def</code> for everything longer.</p>
        <h3>A mask or filter?</h3>
        <p>A mask, <code>table[table[&quot;cups&quot;] &gt; 20]</code>, asks each row. <code>filter</code> asks each group. For large tables, combine transform and a mask: <code>table[groups[&quot;cups&quot;].transform(&quot;sum&quot;) &gt; 20]</code>. It gives the same rows, and it is much faster, because no function of your own is called.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxRegular} />
      </Topic>

      <Topic of={4} id="apply">
        <p>Is the Harbor cheaper than the other stands? Some orders cost 15 rupees a cup, and others 20. The price per cup of a stand needs two columns at once, so none of the ready-made summaries fits. Write your own.</p>
        <Code {...pdx.pxApply} />
        <p>The double brackets choose the two columns that your function needs, so it gets a small table with <code>amount</code> and <code>cups</code>. The Harbor takes 16.87 rupees for a cup. The Station takes a little less, and the other two a little more. Its prices are ordinary, too.</p>
        <h3>The weighted mean</h3>
        <p>Why not take the mean of all the prices? Because an order of 60 cups would count as much as one of 4. The price per cup is a <strong>weighted mean</strong>, in which the cups are the weights:</p>
        <Eq of={String.raw`\bar{p} = \frac{\sum_i w_i \, p_i}{\sum_i w_i}`} where={[["$\\bar{p}$", "The weighted mean of the prices."], ["$p_i$", "The price in row i."], ["$w_i$", "Its weight: how many cups were sold at this price."], ["$\\sum_i$", "Add this up for all the rows."]]} />
        <p>By hand: 30 cups for 15 rupees and 10 cups for 19. That is (30 · 15 + 10 · 19) / (30 + 10) = 640 / 40 = 16 rupees. The ordinary mean of 15 and 19 is 17, which is too high, because most cups were sold at the lower price.</p>
        <Note is="Good practice">
          <p><code>apply</code> can do everything, and it is slow, because it calls your function once for each group. With a hundred thousand customers, you will feel it. First ask whether you can get there with sums and a division, as in the task below the program.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pdx.pxWeighted} />
      </Topic>

      <Topic of={4} id="check">
        <p>The orders of the Harbor are ordinary. Its customers are ordinary, and so are its prices. Then the mistake may not be in the orders at all. Look at the one column that you haven’t questioned yet.</p>
        <Code {...pdx.pxClosed} />
        <h3>The same number twice</h3>
        <p>The fee of the Harbor in the third week is 244.85. That is the missing amount, to the cent. So work it out:</p>
        <ol className="steps">
          <li><strong>What the customers paid</strong><span>10,080 rupees</span></li>
          <li><strong>What should arrive</strong><span>10,080 − 244.85 = 9,835.15</span></li>
          <li><strong>What the bank received</strong><span>9,590.30, which is 10,080 − 2 · 244.85</span></li>
        </ol>
        <p>The company that handles the payments took its fee twice. Your data was right, and theirs was wrong. The owner writes one short letter, with four numbers in it, and gets the money back.</p>
        <h3>From 295,305 to 201,210.50</h3>
        <table className="facts">
          <thead><tr><th>Reason</th><th>Rupees</th><th>Found with</th></tr></thead>
          <tbody>
            <tr><th>Customers listed twice</th><td>37,005.00</td><td><code>validate</code></td></tr>
            <tr><th>Orders listed twice</th><td>37,305.00</td><td><code>drop_duplicates</code></td></tr>
            <tr><th>Canceled orders</th><td>14,170.00</td><td>A mask</td></tr>
            <tr><th>The fee</th><td>5,369.65</td><td><code>merge_asof</code>, with the right clock</td></tr>
            <tr><th>The fee of the Harbor, once more</th><td>244.85</td><td><code>pivot_table</code> and a subtraction</td></tr>
            <tr><th>Together</th><td>94,094.50</td><td></td></tr>
          </tbody>
        </table>
        <p>If you had stopped at the 94,094.50, you could only have complained. If you had called the last 244.85 a rounding error, nobody would ever have noticed it.</p>
        <h3>Exercise</h3>
        <Code {...pdx.pxTopShare} />
      </Topic>
    </Doc>
  );
}
