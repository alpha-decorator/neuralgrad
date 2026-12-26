import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { plt } from "@/lib/matplotlib-code";
import { shown } from "@/lib/matplotlib-shown";

export const metadata: Metadata = { title: "Matplotlib: Making it clear", description: "Legends, color, honest axes, several charts in one figure and saving a chart with Matplotlib, explained for beginners." };

export default function Page() {
  return (
    <Doc book="matplotlib" at={2} lead="The meeting is tomorrow. You know what the charts say, because you made them. The others will see each one for perhaps ten seconds. Everything in this lesson is about those ten seconds.">
      <Topic of={2} id="legend">
        <p>Your chart with two lines had a weakness. One was blue and one was orange, and nothing said which was the hot tea. Give each line a name.</p>
        <Code {...plt.mpNamed} />
        <h3>label and legend</h3>
        <p>Two steps belong together. <code>label=&quot;Hot tea&quot;</code> gives the line a name, but doesn’t show it. <code>ax.legend()</code> collects all the names into a small box. Matplotlib looks for a free corner by itself. With <code>loc=&quot;upper left&quot;</code>, you choose it.</p>
        <h3>Even better: at the line itself</h3>
        <p>With a legend, the eye jumps back and forth. If there is space, write the name at the end of the line. <code>ax.text(x, y, text)</code> puts words at any point of the chart:</p>
        <Shown {...shown.direct} />
        <Note is="Common mistake">
          <p>The labels are there, but the chart shows no names: then <code>ax.legend()</code> is missing, or it stands before the plots. It must come after them.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpLegend} />
      </Topic>

      <Topic of={2} id="color">
        <p>If everything in a chart is colorful, nothing stands out. Do the opposite. Make all of it gray, and give a color only to what you are talking about.</p>
        <Code {...plt.mpGray} />
        <h3>Naming colors</h3>
        <p>The simplest way is a name, such as <code>&quot;gray&quot;</code>. The names with <code>tab:</code>, like <code>&quot;tab:blue&quot;</code> and <code>&quot;tab:orange&quot;</code>, are the ones that Matplotlib uses itself. They go well together. You can also write a code such as <code>&quot;#ff7f0e&quot;</code>, which you may know from web pages. A list of colors gives each bar its own.</p>
        <h3>What color can say</h3>
        <dl className="points">
          <div><dt>Which one</dt><dd>One color for each group, and always the same one in every chart.</dd></div>
          <div><dt>How much</dt><dd>One color from light to dark, for small to large values.</dd></div>
          <div><dt>Look here</dt><dd>One strong color among gray ones.</dd></div>
        </dl>
        <Note is="Good practice">
          <p>About one man in twelve and one woman in two hundred has difficulty telling some colors apart, most often red and green. Blue and orange are a safe pair. And never let color be the only difference: add a name, a marker or another line style.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpHighlight} />
      </Topic>

      <Topic of={2} id="honest">
        <p>At the meeting, someone else shows a chart too. In it, the Market sells several times as much as the Station. You know the numbers, 2029 and 1954, and something is wrong. Find it.</p>
        <Code {...plt.mpCut} />
        <h3>How a correct chart can mislead</h3>
        <p>Every number in it was right. But the axis began at 1930, so only the tops of the bars were visible. For bars, the eye compares lengths, and the lengths were wrong:</p>
        <Shown {...shown.cut} />
        <h3>The rule</h3>
        <dl className="points">
          <div><dt>Bars</dt><dd>Always begin at 0. The length is the message.</dd></div>
          <div><dt>Lines</dt><dd>May begin elsewhere, because you look at the direction and not at the height. But the axis must be easy to read.</dd></div>
        </dl>
        <p><code>ax.set_ylim(low, high)</code> sets the ends of the y axis. Use it to give two charts the same scale, and not to make a difference look larger.</p>
        <Note is="Common mistake">
          <p>Some charts have two different y axes, one on each side. By stretching one of them, you can make any two lines meet or part as you like. Draw two charts instead, one below the other.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpZero} />
      </Topic>

      <Topic of={2} id="several">
        <p>At the beginning, you looked at Anscombe’s groups one at a time, and had to remember each. Side by side, they need no memory at all.</p>
        <Code {...plt.mpGrid} />
        <h3>A grid of charts</h3>
        <p><code>plt.subplots(2, 2)</code> makes one figure with two rows of two charts. You no longer get a single <code>ax</code>, but an array of them. You choose one by row and column, as in NumPy, or go through all of them with <code>axes.flat</code>:</p>
        <Shown {...shown.grid} />
        <h3>The same scale</h3>
        <p><code>sharex=True</code> and <code>sharey=True</code> give all the charts the same axes. Without this, every chart would choose its own, and equal heights would mean different numbers.</p>
        <Note is="In machine learning">
          <p>Such grids of small charts are used all the time: one for each feature, one for each model, or one for each picture that a network got wrong.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpSide} />
      </Topic>

      <Topic of={2} id="saving">
        <p>For the meeting, the chart has to go into a presentation. A picture on the screen is not enough. You need a file.</p>
        <Code {...plt.mpSave} />
        <h3>Formats</h3>
        <table className="facts">
          <tbody>
            <tr><th><code>.png</code></th><td>Made of pixels. Good for screens, documents and messages.</td></tr>
            <tr><th><code>.svg</code> and <code>.pdf</code></th><td>Made of lines and shapes. Sharp at every size, so good for print.</td></tr>
          </tbody>
        </table>
        <p><code>dpi</code> sets how fine a PNG is. 100 is enough for a quick look, and 200 or more for a presentation. The size of the figure itself is set at the beginning, in inches: <code>plt.subplots(figsize=(8, 4))</code>.</p>
        <Note is="Good practice">
          <p>Save first, and show afterward. In many environments, <code>plt.show()</code> closes the figure, and what you save after it is an empty page.</p>
        </Note>
      </Topic>

      <Topic of={2} id="check">
        <p>One last touch: write the message where the eye already is.</p>
        <Code {...plt.mpBest} />
        <h3>Before you show a chart</h3>
        <dl className="steps">
          <div><dt>The question</dt><dd>Does the form of the chart fit it?</dd></div>
          <div><dt>The words</dt><dd>Is there a title that says what to see, and a label with a unit on each axis?</dd></div>
          <div><dt>The colors</dt><dd>Does each one mean something?</dd></div>
          <div><dt>The axes</dt><dd>Do the bars begin at 0?</dd></div>
          <div><dt>The test</dt><dd>Show it to somebody for ten seconds, and ask what they saw.</dd></div>
        </dl>
        <p>The owner saw three charts the next morning: the total was rising, the heat explained the hot tea, and there were two groups of waiting customers instead of one. No stand was closed. And there is a new question on the table: who are the customers who wait nine minutes?</p>
      </Topic>
    </Doc>
  );
}
