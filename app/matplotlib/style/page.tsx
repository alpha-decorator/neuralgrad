import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pltx } from "@/lib/matplotlib-deep-code";
import { shown } from "@/lib/matplotlib-deep-shown";

export const metadata: Metadata = { title: "Matplotlib: Your own style", description: "Annotations, tick locators and formatters, dates, direct labels and rcParams in Matplotlib, with every parameter." };

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={3} lead="You know the answer now, and the charts are right. But on Friday, five busy people will look at your page for ten seconds. They won’t search for anything. The chart has to point at it.">
      <Topic of={3} id="point">
        <p>The most important place of the chart is the peak at half past seven. You could explain it in a text below. But then the reader has to look back and forth, and to find the place by themselves. Write the words into the chart, with an arrow.</p>
        <Code {...pltx.mxPoint} />
        <h3>Two places</h3>
        <dl className="points">
          <div><dt><code>xy</code></dt><dd>Where the arrow points, in the units of the data. Work it out, as here with <code>idxmax</code> and <code>max</code>. Then it still fits if the data changes.</dd></div>
          <div><dt><code>xytext</code></dt><dd>Where the words stand. Choose an empty place close by.</dd></div>
        </dl>
        <h3>arrowprops</h3>
        <p>A dictionary describes the arrow. <code>&quot;arrowstyle&quot;</code> is its shape: <code>&quot;-&gt;&quot;</code> has a thin tip, <code>&quot;-|&gt;&quot;</code> a filled one, and <code>&quot;-&quot;</code> is only a line. <code>&quot;color&quot;</code> colors it. Without <code>arrowprops</code>, you get the words but no arrow.</p>
        <Note is="Good practice">
          <p>Write what the reader should learn, and not what they can see. “7:30, after the train” explains something. “Maximum” doesn’t. And one arrow is stronger than five.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxArrow} />
      </Topic>

      <Topic of={3} id="ticks">
        <p>The file counts the time in hours with decimals, because one can calculate with that. For people, 6.25 is no time of day. The data can stay as it is. You only change what is written on the axis.</p>
        <Code {...pltx.mxClock} />
        <h3>Where, and how</h3>
        <dl className="points">
          <div><dt>Locator</dt><dd>Decides <em>where</em> the marks go. <code>MultipleLocator(1.5)</code> takes all the multiples of 1.5.</dd></div>
          <div><dt>Formatter</dt><dd>Decides <em>how</em> they are written. It can be a function of your own. Matplotlib calls it for each mark, with the value and the number of the mark, and writes what comes back.</dd></div>
        </dl>
        <p>A locator can tell you its marks for a range. It adds one at each end, which lies outside the chart:</p>
        <Shown {...shown.marks} />
        <h3>From 7.5 to 7:30</h3>
        <p>Take 7.75. <code>int(7.75)</code> cuts off the decimals and gives 7, the hours. <code>7.75 % 1</code> is the rest, 0.75 of an hour. Times 60, that is 45 minutes. So: 7:45. The <code>:02d</code> fills up with a zero, or else five past eight would look wrong:</p>
        <Shown {...shown.digits} />
        <h3>set_xticks or a locator?</h3>
        <p>For a finished chart, <code>ax.set_xticks([5, 7, 9])</code> is enough. A locator is a rule. It also works when the data changes, or when somebody zooms in.</p>
        <Note is="Common mistake">
          <p>Writing the times into the table as text, such as “7:30”, before drawing. Then Matplotlib takes them for names, and puts them side by side at equal distances, whether five minutes or two hours lie between them.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxHours} />
      </Topic>

      <Topic of={3} id="dates">
        <p>In the chart of the 28 days, the axis said 0, 5, 10, 15. But the pattern in it is a week. If the marks stand on Mondays, everybody sees that the line falls just before each mark. For this, the axis has to know real dates.</p>
        <Code {...pltx.mxDates} />
        <h3>Real dates</h3>
        <p><code>parse_dates</code> turns the text into dates while reading. When Matplotlib gets dates, it uses a date axis by itself. Then there are locators that know the calendar: <code>WeekdayLocator</code>, <code>MonthLocator</code>, <code>HourLocator</code>. <code>mdates.MO</code> stands for Monday.</p>
        <h3>The signs for dates</h3>
        <table className="facts">
          <thead><tr><th>Sign</th><th>Stands for</th><th>Example</th></tr></thead>
          <tbody>
            <tr><td><code>%d</code></td><td>Day, two digits</td><td>05</td></tr>
            <tr><td><code>%b</code>, <code>%B</code></td><td>Month, short and long</td><td>Oct, October</td></tr>
            <tr><td><code>%m</code></td><td>Month as a number</td><td>10</td></tr>
            <tr><td><code>%a</code>, <code>%A</code></td><td>Weekday, short and long</td><td>Mon, Monday</td></tr>
            <tr><td><code>%Y</code></td><td>Year</td><td>2026</td></tr>
            <tr><td><code>%H</code>, <code>%M</code></td><td>Hour, minute</td><td>07, 30</td></tr>
          </tbody>
        </table>
        <Shown {...shown.codes} />
        <Note is="Good practice">
          <p>If long dates run into each other, there are too many of them. Take fewer marks before you turn the text: a label that lies on its side is hard to read. If you do have to turn it, <code>fig.autofmt_xdate()</code> does it for all of them.</p>
        </Note>
      </Topic>

      <Topic of={3} id="direct">
        <p>A legend makes the reader work. They look at a line, remember its color, look for this color in the legend, read the name, and go back. With three lines, they do that three times. Write each name where its line ends, and nobody has to search.</p>
        <Code {...pltx.mxDirect} />
        <h3>What has changed</h3>
        <ol className="steps">
          <li><strong>One color for the point, gray for the rest</strong><span>The story is about the Station. The other two are there for comparison.</span></li>
          <li><strong>Names at the end of the lines</strong><span>minutes[-1] is the height of the last point. The text stands a little to the right of it, in the same color.</span></li>
          <li><strong>Room for the names</strong><span>set_xlim lets the axis go on to 9.2, although the data ends at 8.5.</span></li>
          <li><strong>No frame at the top and on the right</strong><span>These two lines say nothing. ax.spines finds all four sides by their names.</span></li>
        </ol>
        <h3>What can go?</h3>
        <p>Go through the chart and ask for each line: what would the reader miss without it? Edward Tufte called the part that shows data the <em>data ink</em>, and advised to remove most of the rest. Don’t overdo it: without any scale, a chart is only a drawing.</p>
        <Note is="Common mistake">
          <p>If two lines end close together, their names lie on top of each other. Move one of them up or down a little by hand, or keep the legend.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxEnds} />
      </Topic>

      <Topic of={3} id="theme">
        <p>Several charts will stand on your page. If each has another frame, another grid and another thickness of lines, it looks as if several people had made it. You could repeat the same settings for each chart. Or you write them down once.</p>
        <Code {...pltx.mxTheme} />
        <h3>rcParams</h3>
        <p>Whenever you don’t say something, Matplotlib looks it up in a large dictionary, <code>plt.rcParams</code>. There stands, for example, that a line is 1.5 points wide, and that letters have 10 points. <code>rc_context</code> changes some of the entries for as long as the block lasts:</p>
        <Shown {...shown.rc} />
        <h3>Useful entries</h3>
        <table className="facts">
          <thead><tr><th>Entry</th><th>What it sets</th></tr></thead>
          <tbody>
            <tr><td><code>font.size</code></td><td>The size of all letters. Titles are a little larger by themselves.</td></tr>
            <tr><td><code>figure.figsize</code>, <code>savefig.dpi</code></td><td>The size of figures, and the dpi of saved ones.</td></tr>
            <tr><td><code>axes.spines.top</code></td><td>Whether the upper side of the frame is drawn. The same with right, left and bottom.</td></tr>
            <tr><td><code>axes.grid</code>, <code>grid.alpha</code></td><td>Whether there is a grid, and how solid it is.</td></tr>
            <tr><td><code>lines.linewidth</code></td><td>The width of lines.</td></tr>
          </tbody>
        </table>
        <h3>Three ways to use them</h3>
        <dl className="points">
          <div><dt><code>with plt.rc_context(house):</code></dt><dd>For one block. After it, everything is as before.</dd></div>
          <div><dt><code>plt.rcParams.update(house)</code></dt><dd>For the rest of the program.</dd></div>
          <div><dt><code>plt.style.use(&quot;ggplot&quot;)</code></dt><dd>A finished style for the rest of the program. It can also be a file of your own.</dd></div>
        </dl>
        <Note is="Common mistake">
          <p>A chart gets its frame and its grid at the moment when it is made. So <code>plt.subplots()</code> must stand inside the block. If it stands before it, the frame stays as it was.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxHouse} />
      </Topic>

      <Topic of={3} id="check">
        <p>Every customer is a gray dot, the rush is a colored band, and the title says the result in one sentence. If the reader has only two seconds, the title is enough. If they have more, they can check it with the dots.</p>
        <p>The band is made by <code>ax.axvspan</code>. It takes two places on the x axis, and shades everything between them, from the bottom of the chart to the top. An alpha of 0.2 keeps it pale, so the dots stay visible.</p>
        <Code {...pltx.mxWindow} />
        <h3>A title that says something</h3>
        <p>“Waiting time by time of day” says what was drawn. “Long waits happen between 7:30 and 8” says what was found. For yourself, the first is enough. For others, write the second. And let the program work out its numbers: then the title can’t contradict the data.</p>
      </Topic>
    </Doc>
  );
}
