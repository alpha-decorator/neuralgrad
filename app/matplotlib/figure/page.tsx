import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Anatomy, TwoScales } from "@/components/diagrams/matplotlib";
import { pltx } from "@/lib/matplotlib-deep-code";
import { shown } from "@/lib/matplotlib-deep-shown";

export const metadata: Metadata = { title: "Matplotlib: Anatomy of a figure", description: "Figures, axes and artists, inches and dpi, subplot_mosaic, insets and a second axis in Matplotlib, with every parameter." };

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={0} lead="On Monday, a chart in the newspaper says that the queue at the Station is out of control. On Friday, the town council will vote: may the stand stay? The owner puts the paper on your table. “You can draw. Is this true?”">
      <Topic of={0} id="paper">
        <p>The chart has two bars. In 2025, people waited 5.2 minutes, and in 2026, they wait 6.6. The second bar looks like a tower next to a brick. The newspaper has published its data, too: 16 people were asked in each year. Draw the chart again, exactly as it was printed.</p>
        <Code {...pltx.mxPaper} />
        <h3>What you have found</h3>
        <dl className="points">
          <div><dt>The means are right</dt><dd>5.2 and 6.6 minutes. Nobody has lied about a number.</dd></div>
          <div><dt>The picture isn’t</dt><dd>The axis begins at 5. A growth of 27 percent looks like eight times as much.</dd></div>
          <div><dt>Few people were asked</dt><dd>32 in two years. Whether that is enough is a question for the next lesson.</dd></div>
        </dl>
        <h3>What you will need</h3>
        <p>You don’t have to win against a bad chart with a louder one. The council needs a page that shows what is really going on. For this, you must be able to change every part of a chart, and to put several charts onto one page. This lesson is about that.</p>
      </Topic>

      <Topic of={0} id="parts">
        <p>When you call <code>ax.bar</code>, Matplotlib doesn’t paint pixels right away. It makes objects: two bars, two axes, some texts. They stay in the memory until <code>plt.show()</code> draws them all. Until then, you can take out any of them and change it. In this program, the dashed line at 3 has no meaning. It is only there so that you have a line to change.</p>
        <Code {...pltx.mxTree} />
        <h3>Figure, axes, artists</h3>
        <Anatomy />
        <p>In Matplotlib, everything that can be drawn is called an <strong>artist</strong>. The artists form a tree. At its root is the figure, in the figure are the axes, and in the axes are lines, bars and texts.</p>
        <p>The word <em>axes</em> is confusing at first. It means a whole chart, with its frame, its data and its title. An <em>axis</em> is only one of its two number lines.</p>
        <h3>Where to find the parts</h3>
        <table className="facts">
          <thead><tr><th>Where</th><th>What it holds</th><th>Made by</th></tr></thead>
          <tbody>
            <tr><td><code>fig.axes</code></td><td>All the charts of the figure</td><td><code>plt.subplots</code></td></tr>
            <tr><td><code>ax.lines</code></td><td>Lines</td><td><code>plot</code>, <code>axhline</code></td></tr>
            <tr><td><code>ax.patches</code></td><td>Bars and other areas with an edge</td><td><code>bar</code>, <code>hist</code></td></tr>
            <tr><td><code>ax.collections</code></td><td>Many dots or areas as one object</td><td><code>scatter</code>, <code>fill_between</code></td></tr>
            <tr><td><code>ax.texts</code></td><td>Words inside the chart</td><td><code>text</code>, <code>annotate</code></td></tr>
            <tr><td><code>ax.title</code>, <code>ax.xaxis</code>, <code>ax.spines</code></td><td>Title, axis, frame</td><td>Always there</td></tr>
          </tbody>
        </table>
        <p>Each of these is an ordinary Python object, or a list of them. So you can ask it questions:</p>
        <Shown {...shown.tree} />
        <h3>set and get</h3>
        <p>Almost every property has two methods. <code>set_color</code> changes the color, and <code>get_color</code> tells you what it is now. The same goes for <code>set_linewidth</code>, <code>set_alpha</code>, <code>set_visible</code> and many more. For a bar, <code>set_color</code> changes both the area and its edge. <code>set_facecolor</code> and <code>set_edgecolor</code> change only one of them.</p>
        <Note is="Good practice">
          <p>When you make a chart yourself, give the color right away, as in <code>ax.bar(…, color=&quot;gray&quot;)</code>. Changing parts afterward helps with charts that somebody else’s function has drawn. Pandas and scikit-learn, for example, hand you a finished <code>ax</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Make the background of a story gray, after it was drawn:</p>
        <Code {...pltx.mxLast} />
      </Topic>

      <Topic of={0} id="size">
        <p>The council gets the page on paper, and you see it on a screen. A screen counts in pixels, and paper has a size in inches. Matplotlib works with paper: you say how large the sheet is, and how many dots of color fit into an inch.</p>
        <Code {...pltx.mxSize} />
        <h3>From inches to pixels</h3>
        <Eq of={String.raw`\text{pixels} = \text{inches} \cdot \text{dpi}`} where={[["inches", "The width or the height, from figsize."], ["dpi", "Dots per inch. 100 is usual for a screen, and 300 for print."]]} />
        <p>By hand, for a width of 6 inches with 100 dots each: 6 · 100 = 600 pixels. An inch is 2.54 centimeters. So for a width in centimeters, divide by 2.54 first.</p>
        <h3>How large are the letters?</h3>
        <p>Letters and lines are measured in <strong>points</strong>, like in a word processor. There are 72 points in an inch.</p>
        <Eq of={String.raw`\text{pixels} = \frac{\text{points}}{72} \cdot \text{dpi}`} where={[["points", "The size of the letters (fontsize), or the width of a line."]]} />
        <p>A title of 12 points is 12 / 72, or one sixth of an inch. With 100 dots per inch, that is about 17 pixels. Here is the same for a sharper picture:</p>
        <Shown {...shown.inches} />
        <Note is="Common mistake">
          <p>The letters are too small, so people raise the dpi. This gives more pixels, but the letters stay equally large compared with the chart. To make them larger in the picture, choose a <em>smaller</em> figsize, or a larger fontsize.</p>
        </Note>
      </Topic>

      <Topic of={0} id="mosaic">
        <p>The owner has more than the newspaper’s 32 values. In October, the family sat at the Station for four weeks and stopped the time. The file <code>queue.csv</code> has one row for each customer they measured: the day, the time, and the minutes until the tea was ready.</p>
        <p>You already know grids such as 2 by 2, in which all charts are equally large. But a page for the council has one main message. The wait on each day should get the whole width, and the two small facts from the newspaper can stand below it, side by side.</p>
        <Code {...pltx.mxMosaic} />
        <h3>The plan is a picture</h3>
        <ol className="steps">
          <li><strong>Each row of the list is a row of the page</strong><span>So you see the page already in the code.</span></li>
          <li><strong>The same word twice is one large chart</strong><span>Its places must touch and form a rectangle.</span></li>
          <li><strong>A dot leaves a place empty</strong><span>It is a text, too: &quot;.&quot;</span></li>
        </ol>
        <p>You get a dictionary. The words are its keys, and the charts its values. So <code>axes[&quot;days&quot;]</code> says what it is, while <code>axes[0, 1]</code> makes the reader count.</p>
        <Shown {...shown.plan} />
        <p>In this plan, <code>side</code> goes over both rows at the right, <code>top</code> goes over two columns, and one place stays empty.</p>
        <h3>width_ratios and height_ratios</h3>
        <p>These lists say how the rows and columns share the space. <code>height_ratios=[2, 1]</code> cuts the height into three parts, and the upper row gets two of them.</p>
        <Note is="Good practice">
          <p>In long pages, the title of one chart can run into the one above it. <code>layout=&quot;constrained&quot;</code> in <code>subplots</code> or <code>subplot_mosaic</code> moves the charts until everything has room. The programs on this page do so by themselves. On your computer, write it.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxWide} />
      </Topic>

      <Topic of={0} id="inset">
        <p>The line over the 28 days has a rhythm: it falls every few days, and rises again. To see why, one has to look closely at a single week. But if you show only this week, nobody knows whether you picked it on purpose. Show both: the whole month, and one week inside it.</p>
        <Code {...pltx.mxInset} />
        <h3>Where does it stand?</h3>
        <p><code>inset_axes</code> takes four numbers: left, bottom, width and height. They aren’t minutes or days. They are shares of the large chart: 0 is its left or lower edge, and 1 the right or upper one.</p>
        <p>By hand: a chart that begins at 0.55 and is 0.42 wide ends at 0.55 + 0.42 = 0.97. So a small gap remains at the right edge. If the sum is more than 1, the small chart sticks out.</p>
        <h3>A full chart</h3>
        <p>What you get is an <code>ax</code> like any other, with <code>plot</code>, <code>set_title</code> and everything else. It belongs to the large chart, so it stands in <code>ax.child_axes</code> and not in <code>fig.axes</code>. That is why the program printed 1 and 1.</p>
        <Note is="Common mistake">
          <p>A small chart that covers a part of the line hides data. Look for a corner without data, or make room for it: the program sets the y axis up to 14, although no day is above 8.</p>
        </Note>
        <h3>Exercise</h3>
        <p>An inset can also be a magnifying glass. The end of this line is so flat that one can hardly see whether it still falls. Give the small chart only the last points. Then both of its axes fit themselves to these points, and the end becomes tall. Cutting out the part with <code>small.set_xlim</code> isn’t enough: the y axis would keep its full height, and the end would stay flat.</p>
        <Code {...pltx.mxZoom} />
      </Topic>

      <Topic of={0} id="second">
        <p>The owner thinks in rupees, and the helpers think in cups. It is the same line for both, because every cup costs 15 rupees. Only the numbers beside it differ. A second scale on the right side can show them.</p>
        <Code {...pltx.mxSecond} />
        <h3>There and back</h3>
        <p><code>secondary_yaxis</code> needs two functions, because Matplotlib has to go both ways. It asks how many rupees belong to a height, and at which height 500 rupees are.</p>
        <p><code>lambda c: c * 15</code> is a small function without a name, written on the spot. Before the colon stands what it takes, and after it what it gives back. It does the same as a <code>def</code> with <code>return c * 15</code>.</p>
        <Eq of={[String.raw`r = 15\,c`, String.raw`c = \frac{r}{15}`]} where={[["$c$", "Cups, on the left scale."], ["$r$", "Rupees, on the right scale."]]} />
        <p>By hand: 96 cups are 15 · 96 = 1440 rupees, and back, 1440 / 15 = 96 cups. If the second function doesn’t undo the first one, the marks stand in the wrong places.</p>
        <h3>twinx, and why to be careful</h3>
        <p>There is a second method, <code>ax.twinx()</code>. It lays a new chart over the first one, with its own scale on the right. The two scales have nothing to do with each other. So whoever draws the chart decides where the lines cross:</p>
        <TwoScales />
        <Shown {...shown.twin} />
        <p>Readers see a crossing and look for a reason, but there is none. So use a second scale if both show <em>the same thing</em> in two units. For two different things, draw two charts, one below the other, with the same x axis.</p>
        <Note is="Common mistake">
          <p>“The two lines go together, so one causes the other.” With two free scales, almost any two lines can be made to go together. If you want to know whether two things are related, draw a scatter plot of them.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxUnits} />
      </Topic>

      <Topic of={0} id="check">
        <p>The newspaper wrote about the minutes, and mentioned the 16 people only in small print. Give both a place on the page. The minutes are the main point, so they get more room. But the number of people must be there.</p>
        <Code {...pltx.mxRatio} />
        <h3>Before you go on</h3>
        <dl className="points">
          <div><dt>How large is a picture of 5 by 3 inches with 200 dpi?</dt><dd>1000 by 600 pixels.</dd></div>
          <div><dt>What is the difference between axes and axis?</dt><dd>Axes is a whole chart. An axis is one of its number lines.</dd></div>
          <div><dt>When is a second scale fine?</dt><dd>If it shows the same thing in another unit.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
