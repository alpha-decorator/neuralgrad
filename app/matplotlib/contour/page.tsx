import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Cuts } from "@/components/diagrams/matplotlib";
import { pltx } from "@/lib/matplotlib-deep-code";
import { shown } from "@/lib/matplotlib-deep-shown";

export const metadata: Metadata = { title: "Matplotlib: Contour lines", description: "contour, contourf, clabel, colormaps and norms in Matplotlib, with a queue, a map of heights and the path of gradient descent." };

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={2} lead="Most people wait 3 minutes, and in the rush they wait 12. Are four times as many people coming? The owner has counted: about 0.65 people per minute at quiet times, and 0.92 in the rush. That isn’t even one and a half times as many. “Then why does the queue explode?” To see it, you need a chart for a value that depends on two others.">
      <Topic of={2} id="lines">
        <p>The wait depends on two numbers: how many people come per minute, and how many can be served per minute. There is a simple formula for it, from the mathematics of queues. Its result is one value for each pair of numbers, like the height at each place of a landscape. So draw it as a hiking map does, with lines of equal height.</p>
        <Code {...pltx.mxHeight} />
        <h3>The formula</h3>
        <Eq of={String.raw`w = \frac{1}{s - c}`} where={[["$w$", "The mean time from joining the queue to getting the tea, in minutes."], ["$s$", "How many people can be served per minute."], ["$c$", "How many people come per minute. It must be smaller than s."]]} />
        <p>By hand, for a helper who serves 1 person per minute: with 0.65 people coming, w = 1 / 0.35 = 2.9. With 0.92, w = 1 / 0.08 = 12.5. What counts is the difference, the part of the helper’s time that is <em>left over</em>. In the rush, almost nothing is left over, so every small delay stays in the queue for a long time.</p>
        <h3>What the formula can’t prove</h3>
        <p>This is a model, and it simplifies. It expects that people come one by one at random moments, that serving takes a random time, and that things go on like this for many hours. For the quiet times, this is roughly true, and 2.9 minutes is close to the 3.3 that were measured.</p>
        <p>For the rush, it isn’t. It lasts only half an hour. If people came one by one, the queue wouldn’t even have the time to grow to 12 minutes. But they don’t: a train brings many of them at once. The two errors pull in opposite directions. So it is partly luck that 12.5 is so close to the measured 12.</p>
        <p>Use the model for what it shows well: when almost no time is left over, a few more people make the queue much longer, and a little more help makes it much shorter. Whether a second helper really solves the problem, only a trial can show.</p>
        <h3>What contour does</h3>
        <Cuts />
        <p><code>contour</code> looks for all the places with the same value, and joins them with a line. In <code>levels</code> you say which values. Where the lines are close together, the value changes fast. In the chart of the queue, all the lines crowd toward the diagonal, where as many people come as can be served.</p>
        <h3>meshgrid</h3>
        <p><code>contour</code> needs a value for every place. <code>np.meshgrid</code> makes two tables out of two lists: one with the x of each place, and one with its y. Then a formula works for all places at once:</p>
        <Shown {...shown.grid} />
        <h3>Where there is no value</h3>
        <p>If more people come than can be served, the queue grows forever, and the formula would give nonsense. <code>np.where(Y - X &gt; 0.02, Y - X, np.nan)</code> goes through all the places. Where the difference is larger than 0.02, it keeps it, and everywhere else it writes nan, “not a number”. Matplotlib leaves these places empty. The limit is 0.02 and not 0, because right beside the diagonal the wait becomes endlessly large.</p>
        <Note is="Good practice">
          <p>If x and y are measured in the same unit, use <code>ax.set_aspect(&quot;equal&quot;)</code>. Or else a circle becomes an ellipse, and the reader misjudges in which direction it is steep.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxHills} />
      </Topic>

      <Topic of={2} id="levels">
        <p>From across the room, thin lines are hard to see, and nobody knows which one is the 5. Fill the space between the lines with color, and write the minutes on the lines.</p>
        <Code {...pltx.mxLevels} />
        <h3>Three calls</h3>
        <ol className="steps">
          <li><strong>contourf</strong><span>The f stands for filled. It colors the areas between the levels.</span></li>
          <li><strong>contour</strong><span>The same levels again, as thin black lines.</span></li>
          <li><strong>clabel</strong><span>It takes what contour gave back, and writes the numbers. In fmt, %g is the place of the number, without zeros that aren’t needed: 5, and not 5.0.</span></li>
        </ol>
        <h3>Choosing levels</h3>
        <p>You can write <code>levels=6</code>, and Matplotlib picks about six round values. For the council, choose them yourself: 2, 5 and 10 minutes are numbers that people talk about. The steps need not be equal. Here they grow, because the wait grows so fast.</p>
        <h3>LogNorm</h3>
        <p>A <strong>norm</strong> decides which color belongs to a value. It turns the value into a number from 0 to 1, and the colormap turns this into a color. Usually, the steps are equal. From 0.4 to 50, all the levels up to 5 would then get nearly the same pale orange. <code>LogNorm</code> counts in multiples instead:</p>
        <Eq of={String.raw`t = \frac{\log v - \log a}{\log b - \log a}`} where={[["$t$", "The place on the colormap, from 0 to 1."], ["$v$", "The value."], ["$a, b$", "The smallest and the largest value (vmin and vmax)."]]} />
        <p>The logarithm to base 10 says how many times you multiply by 10 to get a number: log 1 = 0, log 10 = 1, and log 100 = 2. By hand, from 1 to 100, for v = 10: t = (1 − 0) / (2 − 0) = 0.5. So 10 gets the middle color, because it is ten times 1, and 100 is ten times 10.</p>
        <Shown {...shown.lognorm} />
        <Note is="Common mistake">
          <p>What lies outside the levels gets no color at all. A white place then looks like “no data”, although the value is only too large. <code>extend=&quot;max&quot;</code> colors everything above the last level, too.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxNumbersOn} />
      </Topic>

      <Topic of={2} id="colors">
        <p>So far, you took orange because waiting is bad. Now the council wants to know, for each day and hour, whether the wait is above or below 5 minutes. This is a different kind of question, and it needs a different kind of colors.</p>
        <Code {...pltx.mxMaps} />
        <h3>From the table to the grid</h3>
        <p><code>time // 1</code> cuts off the decimals, so 7.8 belongs to the hour 7. <code>pivot_table</code> makes a grid with one row for each weekday and one column for each hour, and writes the mean wait into each cell. Then <code>- 5</code> takes 5 away from every cell. What remains is above 0 if the wait is longer than 5 minutes, and below 0 if it is shorter. In the last line, the first <code>sum</code> counts the True of each column, and the second one adds up the columns.</p>
        <h3>Three kinds of colormaps</h3>
        <table className="facts">
          <thead><tr><th>Kind</th><th>For</th><th>Examples</th></tr></thead>
          <tbody>
            <tr><td>Sequential</td><td>Amounts, from little to much</td><td><code>viridis</code>, <code>Blues</code>, <code>Oranges</code></td></tr>
            <tr><td>Diverging</td><td>More and less than a middle that means something</td><td><code>RdBu_r</code>, <code>coolwarm</code></td></tr>
            <tr><td>Qualitative</td><td>Names without an order</td><td><code>tab10</code></td></tr>
          </tbody>
        </table>
        <p>An <code>_r</code> at the end turns a colormap around. <code>RdBu</code> goes from red to blue. With <code>RdBu_r</code>, red stands for the high values.</p>
        <h3>Where is white?</h3>
        <p>The middle of a diverging colormap is white. It has to stand for the value in the middle, here for exactly 5 minutes. But the scale of this chart goes from −3 to 9, so 0 isn’t halfway between its ends. <code>TwoSlopeNorm</code> stretches both sides separately. For a value above the middle:</p>
        <Eq of={String.raw`t = \frac{1}{2} + \frac{1}{2} \cdot \frac{v - m}{b - m}`} where={[["$t$", "The place on the colormap. 0.5 is white."], ["$v$", "The value."], ["$m$", "The middle (vcenter)."], ["$b$", "The largest value (vmax)."]]} />
        <p>By hand, for v = 4.5 with m = 0 and b = 9: ½ + ½ · 0.5 = 0.75, halfway from white to dark red. Below the middle, it works in the same way, from 0 at vmin to 0.5: the value −1.5 lies halfway between −3 and 0, so it gets 0.25.</p>
        <Shown {...shown.slope} />
        <p>There is a price. Red now needs 9 minutes for its full color, and blue only 3. If the two sides must be compared, choose the same distance on both, as in the exercise below.</p>
        <Note is="Common mistake">
          <p>The old rainbow colormap <code>jet</code> has bright yellow stripes in the middle, and people see borders where there are none. In gray, its order is lost, and many people can’t tell its red from its green. <code>viridis</code> gets lighter evenly. That is why it is the default.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxMiddle} />
      </Topic>

      <Topic of={2} id="path">
        <p>Here is another landscape. A tea machine has two dials, one for heat and one for time, and the height is the number of complaints. Somewhere there is a lowest place. To find it, begin anywhere, feel in which direction it goes down, take a step, and repeat. This is called <strong>gradient descent</strong>, and machines learn with it. If you have read the lessons on Calculus, you know this machine. There, the drawing was finished. Now you make it yourself.</p>
        <Code {...pltx.mxPath} />
        <h3>What happens in each step</h3>
        <Eq of={[String.raw`C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4`, String.raw`x \leftarrow x - \eta \cdot 2(x - 5)`, String.raw`y \leftarrow y - \eta \cdot 4(y - 3)`]} where={[["$C$", "The number of complaints."], ["$x, y$", "The two dials."], ["$\\leftarrow$", "Becomes: the new value takes the place of the old one."], ["$\\eta$", "The Greek letter eta, the learning rate (rate in the program): how long the steps are."], ["$2(x-5)$", "The slope in the direction of x."], ["$4(y-3)$", "The slope in the direction of y."]]} />
        <p>A slope says how fast the complaints grow if you turn one dial up a little. Where it is negative, they fall. For a term such as (x − 5)², the slope is 2(x − 5): 0 at the best place, x = 5, and steeper the farther away you are. The minus in front of η makes the step go downhill.</p>
        <p>By hand, the first step from (1, 6) with a rate of 0.1: x = 1 − 0.1 · 2 · (1 − 5) = 1.8, and y = 6 − 0.1 · 4 · (6 − 3) = 4.8.</p>
        <h3>How to read the path</h3>
        <dl className="points">
          <div><dt>Each step begins at a right angle to the lines</dt><dd>The two slopes together, the gradient, point in the steepest direction uphill. The step goes the opposite way, straight across the contour line at which it begins. You only see the right angle if both axes have the same scale.</dd></div>
          <div><dt>The dots get closer</dt><dd>Near the bottom it is flat, so the steps become short.</dd></div>
          <div><dt>With 0.45, it jumps from side to side</dt><dd>y changes by −0.45 · 4 = −1.8 times its distance. It lands on the other side, at 0.8 times the distance, and comes closer only slowly.</dd></div>
        </dl>
        <h3>Columns of an array</h3>
        <p><code>path</code> has one row for each step, and two columns. <code>path[:, 0]</code> are all the x values, and <code>path[:, 1]</code> all the y values.</p>
        <Note is="In machine learning">
          <p>A network has millions of weights, and a map has only two directions. Pictures of a “loss landscape” show a slice through this space. They are useful to compare training methods, but the real landscape has far more ways out than such a slice shows.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxRoute} />
      </Topic>

      <Topic of={2} id="check">
        <p>The council has a rule for its markets: nobody should wait longer than 5 minutes. For the vote, only one line of your map matters, the border between good enough and too long.</p>
        <p>On this map, there are two ways to get from the rush into the good area. You can go to the left: fewer people come. Nobody wants that. Or you can go up: more people are served. With a second helper, s = 2, so the wait becomes 1 / (2 − 0.92) = 0.9 minutes.</p>
        <p>This treats two helpers like one who is twice as fast. In truth, a single cup doesn’t get ready faster because a second helper stands beside it. There is a formula for this case as well, and it gives 1.3 minutes. Both numbers come from the same simplified model, so don’t promise them to anybody. But they say clearly in which direction to go.</p>
        <h3>Exercise</h3>
        <Code {...pltx.mxLimit} />
      </Topic>
    </Doc>
  );
}
