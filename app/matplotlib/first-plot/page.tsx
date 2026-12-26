import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { plt } from "@/lib/matplotlib-code";
import { shown } from "@/lib/matplotlib-shown";

export const metadata: Metadata = { title: "Matplotlib: First plot", description: "Why data should be drawn, and how to draw a line with a title and labels in Matplotlib, explained from zero with charts on the page." };

export default function Page() {
  return (
    <Doc book="matplotlib" at={0} lead="In 1973, the statistician Francis Anscombe published four small tables. To anybody who calculates, they are nearly the same. He made them to convince people of one thing. You will see in a minute what it was.">
      <Topic of={0} id="why">
        <p>Each of the four tables has eleven rows with two numbers, x and y. You are good at summarizing tables by now. So begin with what you know, and compare the groups.</p>
        <Code {...plt.mpSame} />
        <h3>The same numbers</h3>
        <p>The means agree, and so do the standard deviations. You could go on: even the straight line that fits best is the same for all four. A report with these numbers would say “no difference”.</p>
        <h3>Now look at them</h3>
        <p>The next program draws the first group. Each dot is one row: x says how far to the right it is, and y how high. Don’t worry about the commands yet. The next topic explains them.</p>
        <Code {...plt.mpFour} />
        <h3>What Anscombe wanted to show</h3>
        <dl className="points">
          <div><dt>A</dt><dd>A loose cloud that rises. The summary describes it well.</dd></div>
          <div><dt>B</dt><dd>A smooth curve. A straight line is the wrong idea.</dd></div>
          <div><dt>C</dt><dd>A perfect line, and one point that doesn’t belong.</dd></div>
          <div><dt>D</dt><dd>No connection at all, except for one single point far away.</dd></div>
        </dl>
        <p>A summary throws away nearly everything. A chart keeps it, and your eye finds in a second what would take you an hour in a table.</p>
        <Note is="In machine learning">
          <p>Draw your data before you train on it. If you gave these four tables to a linear model, it would learn the same line four times, and be right only once.</p>
        </Note>
      </Topic>

      <Topic of={0} id="line">
        <p>Back to the tea business. It is the end of July. The owner has noticed that less hot tea is sold every week, and thinks about closing a stand. There is a meeting tomorrow. You have the numbers of 30 days, but nobody at a meeting reads 30 rows. Draw them.</p>
        <p>The numbers are made up, as in the Pandas lessons. The library isn’t: <strong>Matplotlib</strong> was started by John Hunter, a neurobiologist who needed to look at recordings of the brain. Today it is the most widely used library for charts in Python.</p>
        <Code {...plt.mpFirst} />
        <h3>What each line does</h3>
        <dl className="steps">
          <div><dt><code>import matplotlib.pyplot as plt</code></dt><dd>Loads the part of the library that makes charts, under its usual short name.</dd></div>
          <div><dt><code>fig, ax = plt.subplots()</code></dt><dd>Makes a sheet of paper, <code>fig</code>, with one empty chart on it, <code>ax</code>.</dd></div>
          <div><dt><code>ax.plot(x, y)</code></dt><dd>Draws into this chart. The first list says how far to the right each point is, and the second how high. Then the points are joined.</dd></div>
          <div><dt><code>plt.show()</code></dt><dd>Shows the finished sheet. Everything you want to see must come before it.</dd></div>
        </dl>
        <h3>Figure and axes</h3>
        <p>The two names confuse many beginners, so take a moment. The <strong>figure</strong> is the whole picture. The <strong>axes</strong> is one chart in it, with its data, its scales and its labels. A figure can hold several charts, as you will see later. Nearly every command begins with <code>ax.</code>, because it changes one chart.</p>
        <Shown {...shown.parts} />
        <Note is="Common mistake">
          <p>Both lists need the same length, since each point takes one value from each. If they differ, Matplotlib stops and says that “x and y must have same first dimension”.</p>
        </Note>
        <h3>Exercise</h3>
        <p>In these exercises, you write a function that gets an empty chart, <code>ax</code>, and draws into it. The chart to make is shown as your goal. Your drawing is compared by its content: its points, its bars and its words. Colors and sizes are up to you, unless the question names them.</p>
        <Code {...plt.mpLine} />
      </Topic>

      <Topic of={0} id="labels">
        <p>You know that the line shows cups of hot tea in July. But you know it from the code. Someone who sees only the picture finds a blue line and some numbers. A chart without words is a riddle.</p>
        <Code {...plt.mpTitle} />
        <h3>Three texts for every chart</h3>
        <table className="facts">
          <tbody>
            <tr><th><code>ax.set_title(...)</code></th><td>What is there to see?</td></tr>
            <tr><th><code>ax.set_xlabel(...)</code></th><td>What do the numbers along the bottom mean?</td></tr>
            <tr><th><code>ax.set_ylabel(...)</code></th><td>What do the numbers up the side mean, and in which unit?</td></tr>
          </tbody>
        </table>
        <h3>A title that says something</h3>
        <p>“Hot tea by day” only repeats the labels. “33 cups a day less by the end of July” tells the reader what to look for. If you can’t find such a sentence, ask yourself why you are showing the chart.</p>
        <Note is="Common mistake">
          <p>Look at the y axis of your chart. It doesn’t begin at 0, so the fall looks steeper than it is. For a line this is allowed, but the reader should notice it. You will learn more about this in the third lesson.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpLabels} />
      </Topic>

      <Topic of={0} id="several">
        <p>The owner sees the falling line and says: “People don’t want our tea any more.” But the table has a second column, iced tea. Before anybody closes a stand, both should be in the picture.</p>
        <Code {...plt.mpBoth} />
        <h3>One chart, several calls</h3>
        <p>Each call of <code>ax.plot</code> adds one more line to the same chart, and Matplotlib gives it a new color. The y axis grows by itself, so that everything fits.</p>
        <h3>What the third line says</h3>
        <p>Hot tea fell, but iced tea rose by more. Together, the stands sell more than at the start of the month. The chart that worried the owner was correct, and still it told only half of the story.</p>
        <h3>Markers and line styles</h3>
        <p>Lines can differ in more than their color. <code>marker=&quot;o&quot;</code> puts a dot at each value, and <code>linestyle=&quot;--&quot;</code> makes the line dashed. Dots are useful when you have few values, because they show what was measured and what is only the line between.</p>
        <Shown {...shown.extras} />
        <Note is="Good practice">
          <p>Four lines are about the limit for one chart. With more, nobody can follow them. Then draw several small charts instead.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpTwo} />
      </Topic>

      <Topic of={0} id="check">
        <p>One line, in a different style. This time, there is nothing to fill in. Write it from the beginning.</p>
        <Code {...plt.mpDots} />
      </Topic>
    </Doc>
  );
}
