import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Bumps } from "@/components/diagrams/matplotlib";
import { pltx } from "@/lib/matplotlib-deep-code";
import { shown } from "@/lib/matplotlib-deep-shown";

export const metadata: Metadata = { title: "Matplotlib: Showing spread", description: "Strip plots, violin plots, error bars, bands and 2D histograms in Matplotlib, with kernel density and the standard error by hand." };

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={1} lead="The newspaper compares two means. You remember the four tables of Anscombe, which had the same means and looked completely different. So before you argue about 5.2 and 6.6 minutes, look at the people behind them.">
      <Topic of={1} id="dots">
        <p>There are 16 people in each year. That is few enough to draw every one of them. In the program, each person is a dot. The dots of a year get a small random step to the side, so that they don’t cover each other. The black line is the mean.</p>
        <Code {...pltx.mxDots} />
        <h3>The empty place</h3>
        <p>Look at where the black lines are. Nobody waited 6 minutes. There are people who waited 2 to 5 minutes, and people who waited more than 10. The mean stands between them, where there is no one.</p>
        <p>A bar chart of the two means can’t show this. It would look exactly the same if all 16 people had waited 6.6 minutes. That is why some scientific journals now ask for single dots if there are only a few values.</p>
        <h3>The small step to the side</h3>
        <p>It is called <strong>jitter</strong>. Only the height of a dot means something. The place from left to right is chance, and has to stay small, so that nobody takes it for a measurement. A chart like this is called a <strong>strip plot</strong>.</p>
        <Note is="Good practice">
          <p>Use a random generator with a seed, such as <code>default_rng(4)</code>. Or else the chart looks a little different each time, and people ask you what has changed.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Instead of chance, you can also spread the dots evenly:</p>
        <Code {...pltx.mxStrip} />
      </Topic>

      <Topic of={1} id="violin">
        <p>32 people aren’t many. The family’s table from October has 592. They measured every third customer when it was full, and only now and then one when it was quiet. Remember this, because it will matter at the end of the lesson. 592 dots are too many for a strip plot, so draw their shape.</p>
        <Code {...pltx.mxViolin} />
        <h3>Two groups from one table</h3>
        <p><code>dt.dayofweek</code> counts the days from Monday, which is 0. So Saturday is 5 and Sunday 6, and <code>&gt;= 5</code> finds the weekend. The sign <code>~</code> turns True and False around: <code>~weekend</code> are all the other days.</p>
        <h3>How to read a violin</h3>
        <dl className="points">
          <div><dt>Height</dt><dd>The value, here in minutes.</dd></div>
          <div><dt>Width</dt><dd>How many people waited about that long, compared with the other places of this violin.</dd></div>
          <div><dt>Lines</dt><dd>The smallest and the largest value, and the median in between.</dd></div>
        </dl>
        <p>The weekday violin has two humps: one at about 3 minutes, and one at about 12. The weekend has only the lower one. A box plot would hide this, because a box looks the same with one hump or two.</p>
        <h3>Where does the curve come from?</h3>
        <p>The method is called <strong>kernel density estimate</strong>. Put a small bump at each value, and add up all the bumps.</p>
        <Bumps />
        <Eq of={[String.raw`f(x) = \frac{1}{n h} \sum_{i=1}^{n} K\!\left(\frac{x - x_i}{h}\right)`, String.raw`K(u) = \frac{1}{\sqrt{2\pi}}\, e^{-u^2/2}`]} where={[["$f(x)$", "The height of the curve at the place x. In a violin, it is the width."], ["$x_i$", "One of the values."], ["$n$", "How many values there are."], ["$h$", "The bandwidth: how wide each bump is."], ["$K$", "The shape of a bump. Here it is the bell curve, also called normal distribution."], ["$u$", "How far x is from the value, counted in bandwidths."], ["$e, \\pi$", "Two fixed numbers, about 2.718 and 3.142."], ["$\\sum$", "Add this up for all the values."]]} />
        <h3>By hand</h3>
        <p>Take the four values from the picture, 2, 3, 3.6 and 8, with h = 1. How high is the curve at x = 3?</p>
        <ol className="steps">
          <li><strong>The bump at 2</strong><span>It is 1 away. K(1) = 0.399 · 2.718 to the power of −0.5 = 0.399 · 0.607 = 0.242.</span></li>
          <li><strong>The bump at 3</strong><span>We stand on its top. K(0) = 1 / √(2 · 3.142) = 0.399.</span></li>
          <li><strong>The bump at 3.6</strong><span>It is 0.6 away. K(−0.6) = 0.333.</span></li>
          <li><strong>The bump at 8</strong><span>It is 5 away, and adds almost nothing.</span></li>
          <li><strong>Together</strong><span>(0.242 + 0.399 + 0.333) / (4 · 1) = 0.244.</span></li>
        </ol>
        <p>The program below does the same. At 5.8, between the groups, the curve is almost at the ground:</p>
        <Shown {...shown.kde} />
        <h3>How wide should the bumps be?</h3>
        <p>With a large h, everything melts into one hill, and the two groups disappear. With a small one, the curve shows every accident of the data. <code>bw_method</code> sets the width as a share of the standard deviation. If you leave it out, Matplotlib uses a rule of thumb, Scott’s rule: the share is n to the power of −1/5. For the 480 people on weekdays, that is about 0.29.</p>
        <Note is="Common mistake">
          <p>A violin looks smooth and full even with six values, because the bumps fill the gaps. With fewer than about thirty values, show the dots. And always write how many people stand behind a violin.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxViolins} />
      </Topic>

      <Topic of={1} id="error">
        <p>Back to the newspaper. Let us suppose for a moment that its mean is what we want to know. It asked 16 people. With 16 others, the mean would have been a little different. By how much? This can be worked out from the data, and drawn as a bar around each mean.</p>
        <Code {...pltx.mxError} />
        <h3>The standard error</h3>
        <Eq of={String.raw`\text{SE} = \frac{s}{\sqrt{n}}`} where={[["SE", "The standard error of the mean: how far such a mean usually lies from the true one."], ["$s$", "The standard deviation of the sample, divided by n − 1."], ["$n$", "How many people were asked."]]} />
        <p>By hand, for 2026: s = 4.73 and n = 16, so SE = 4.73 / 4 = 1.18. Two standard errors to each side give a range from 6.6 − 2.4 = 4.2 to 6.6 + 2.4 = 9.0 minutes. About 95 of 100 such ranges contain the true mean. It is an approximation: for 16 people, the exact factor is 2.13, and not 2.</p>
        <Shown {...shown.se} />
        <p>Check the short example by hand. The mean of 2, 3, 12 and 11 is 7. The distances from it are −5, −4, 5 and 4, and their squares add up to 25 + 16 + 25 + 16 = 82. Divided by n − 1 = 3, that is 27.3, and the root of it is s = 5.23. Then SE = 5.23 / √4 = 2.61.</p>
        <h3>Is the difference real?</h3>
        <p>The two ranges overlap widely. But the overlap alone doesn’t answer the question, because two ranges can overlap a little although the difference is clear. So look at the difference itself. It has a standard error of its own:</p>
        <Eq of={String.raw`\text{SE}_{\text{diff}} = \sqrt{\text{SE}_1^2 + \text{SE}_2^2}`} where={[["$\\text{SE}_1, \\text{SE}_2$", "The standard errors of the two means."]]} />
        <p>√(0.96² + 1.18²) = 1.52. The difference between the years is 1.4 minutes, not even one standard error. A difference of this size appears often by pure chance. So these 32 values don’t show that the wait has become longer. They don’t show that it has stayed the same, either. They are too few to tell.</p>
        <h3>Three kinds of error bars</h3>
        <table className="facts">
          <thead><tr><th>Length</th><th>What it says</th></tr></thead>
          <tbody>
            <tr><td>One standard deviation, s</td><td>How different single people are. It doesn’t shrink if you ask more.</td></tr>
            <tr><td>One standard error, s / √n</td><td>How sure the mean is. It shrinks with more people.</td></tr>
            <tr><td>About two standard errors</td><td>A 95 percent confidence interval of the mean.</td></tr>
          </tbody>
        </table>
        <p>All three look the same in a chart. So always write below it which one you drew.</p>
        <Note is="In machine learning">
          <p>Train the same network five times with different seeds, and you get five different scores. A table that says “91.2 instead of 90.8” says little without the spread. Good papers write the mean and the standard error or standard deviation over several runs.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxBars} />
      </Topic>

      <Topic of={1} id="band">
        <p>Two humps on weekdays: there are two groups of people, and something separates them. The file also has the time at which each customer came. Put the customers into half hours. For each half hour, draw the median as a line, and the middle half of the people as a band around it.</p>
        <Code {...pltx.mxBand} />
        <h3>What the band shows</h3>
        <p>Its lower edge is the first quartile, and its upper edge the third. A quarter of the people waited less, a quarter waited longer, and half of them lie in the band. For most of the morning, the band is narrow and low. For the half hour from 7:30, everything jumps to about 12 minutes, and at 8:00, it is over.</p>
        <p>One detail can mislead. Each point stands at the beginning of its half hour, so the point at 7 holds everybody from 7:00 to 7:30. The line climbs between 7 and 7.5 only because it joins two points. It doesn’t say that the wait grows slowly during this time.</p>
        <h3>Quartiles by hand</h3>
        <p>Take five people, who waited 2, 3, 3, 4 and 13 minutes. In order, the quartile stands at the position</p>
        <Eq of={String.raw`1 + (n - 1)\,p`} where={[["$n$", "How many values there are."], ["$p$", "The share below it: 0.25 for the first quartile, 0.75 for the third."]]} />
        <p>1 + 4 · 0.25 = 2, so the second value, 3. For the third quartile, 1 + 4 · 0.75 = 4, so the fourth value, 4. If the position isn’t a whole number, you go this far between the two neighbors. With the four values 1, 2, 3 and 4, the first quartile stands at 1 + 3 · 0.25 = 1.75. That is three quarters of the way from the first value to the second: 1.75.</p>
        <Shown {...shown.quarters} />
        <p>The band goes from 3 to 4, and the single 13 doesn’t move it. The mean, 5, lies outside the band, pulled up by one person.</p>
        <h3>groupby(…).quantile</h3>
        <p>In Pandas, <code>quantile(0.25)</code> gives the first quartile of each group. <code>// 0.5 * 0.5</code> rounds a time down to its half hour: 7.8 // 0.5 is 15, because 15 full half hours fit into 7.8, and 15 · 0.5 = 7.5.</p>
        <Note is="In machine learning">
          <p>Papers show the training of a network over several seeds in this way: a line for the middle, and a band around it. Read below the chart what the band is. It may be quartiles, a standard deviation, or a standard error.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxBands} />
      </Topic>

      <Topic of={1} id="density">
        <p>The band has already put the customers into groups. The council may ask: “And what if you hide something with this?” So show all of them. With 592 dots, many lie on top of each other, and one can’t see whether a dark place has 5 or 50. Count instead: divide the chart into cells, and color each by the number of people in it.</p>
        <Code {...pltx.mxDensity} />
        <h3>A histogram in two directions</h3>
        <p><code>hist2d</code> cuts both axes into bins, and counts how many customers fall into each cell. Four customers show how it works. One came at 7.1 and waited 3 minutes, and two came after 7.5 and waited more than 10:</p>
        <Shown {...shown.cells} />
        <p>The first row is the hour from 7 to 8: one short wait, and two long ones. The second row is the hour from 8 to 9. NumPy returns the time as rows, and <code>hist2d</code> draws it from left to right.</p>
        <h3>What hist2d returns</h3>
        <p>Four things: the counts, the edges of the bins on both axes, and the picture. The color scale needs only the last one: <code>fig.colorbar(cells)</code>.</p>
        <h3>Hexagons</h3>
        <p><code>hexbin</code> does the same with hexagons. A hexagon is closer to a circle than a square is: all the places on its edge are about equally far from its center. And it shares a whole side with each of its six neighbors. So slanted patterns look less like stairs. <code>gridsize</code> says how many fit side by side.</p>
        <Note is="Common mistake">
          <p>The number of bins changes the picture. With too few, the rush melts into the hour around it. With too many, almost every cell holds one person or none. Try several before you trust a pattern.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxCells} />
      </Topic>

      <Topic of={1} id="check">
        <p>You ask the owner what happens at half past seven. “The train from the city, on workdays. Everybody gets off and wants tea.” So you split the customers into two groups: those who came between 7:30 and 8 on a workday, and all the others.</p>
        <Code {...pltx.mxSplit} />
        <h3>What is true</h3>
        <dl className="points">
          <div><dt>In the rush</dt><dd>12 minutes on average. That is long, and the newspaper is right to complain about it.</dd></div>
          <div><dt>At all other times</dt><dd>3.3 minutes. Only one of these 406 customers waited longer than 10, and this one came at 8:00, right after the rush.</dd></div>
          <div><dt>The mean of all</dt><dd>6.0 minutes. It lies between the two groups, and describes neither.</dd></div>
        </dl>
        <p>Now look at the newspaper’s data again. In 2025, four of its 16 people had waited longer than 10 minutes, and in 2026, six. The other waits are about the same in both years. So the means may differ only because a few more people from the rush were asked. The newspaper didn’t write down when they came, so nobody can check this. In statistics, data from several groups at once is called a <strong>mixture</strong>.</p>
        <h3>Who was measured?</h3>
        <p>The last line of the program says 0.31. <code>rush</code> holds True and False, which count as 1 and 0, so its mean is the share of True: 31 percent of the customers in the table came in the rush. But 31 percent of <em>all</em> customers didn’t. The family measured every third customer when it was full, and far fewer when it was quiet. So the rush has too much weight in the table.</p>
        <p>The numbers for each group by itself aren’t changed by this. Every number that mixes the groups is: the 6.0 minutes, and also the share in the next chart. Say so whenever you show one. Data in which some people had a better chance to be chosen than others is called a <strong>biased sample</strong>.</p>
        <h3>One more chart for the council</h3>
        <p>People will ask: “How many wait at most 5 minutes?” A cumulative curve answers this for every number of minutes, for the customers in the table. Its height at t is</p>
        <Eq of={String.raw`F(t) = \frac{\text{number of values} \le t}{n}`} where={[["$F(t)$", "The share of the measured customers who waited at most t minutes."], ["$\\le$", "At most: smaller or equal."], ["$n$", "All the measured customers."]]} />
        <p>For the values 2, 3, 4, 11 and 12, F(5) = 3 / 5 = 0.6. To draw it, sort the values. The first gets the height 1/5, the second 2/5, and so on:</p>
        <Shown {...shown.atmost} />
        <h3>Exercise</h3>
        <Code {...pltx.mxAtMost} />
      </Topic>
    </Doc>
  );
}
