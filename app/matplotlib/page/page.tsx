import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { pltx } from "@/lib/matplotlib-deep-code";
import { shown } from "@/lib/matplotlib-deep-shown";

export const metadata: Metadata = { title: "Matplotlib: One page for the council", description: "Reusable chart functions, small multiples, a full page with subplot_mosaic, and export to PDF, SVG and PNG in Matplotlib." };

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={4} lead="Tomorrow is Friday. You have the violins, the dots and the map of the queue. Each is a program of its own. Now they have to become a single page that five people understand without you.">
      <Topic of={4} id="functions">
        <p>You will need the same chart several times: once alone, once on the page, and once more for the next month. If you copy its lines each time, you will correct a mistake in one place, and forget the others. So write each chart as a function. You have used such functions in all the exercises: <code>draw(ax, …)</code>.</p>
        <Code {...pltx.mxParts} />
        <h3>Rules for a chart function</h3>
        <ol className="steps">
          <li><strong>It gets the place</strong><span>ax is its first parameter. The function doesn’t know whether this is a whole page or a corner.</span></li>
          <li><strong>It gets the data</strong><span>It doesn’t read a file. So it also works for another month.</span></li>
          <li><strong>It calls neither subplots nor show</strong><span>Whoever builds the page does this, once.</span></li>
          <li><strong>Titles come from outside</strong><span>On one page the title is “October”, and on another one “Before”.</span></li>
        </ol>
        <h3>The file charts.py</h3>
        <p>Open its tab beside the program. <code>clock</code> writes the times, <code>dots</code> draws the customers and the band, <code>violins</code> takes a dictionary of groups, and <code>helpers</code> draws the formula 1 / (served − come) as a line, once for one helper and once for two. You have used every method in it before. In <code>clock</code>, the second parameter has a default, so that you can call it yourself with only a time.</p>
        <Note is="In machine learning">
          <p>Libraries work in the same way. Pandas has <code>table.plot(ax=ax)</code>, seaborn <code>sns.violinplot(…, ax=ax)</code>, and scikit-learn <code>ConfusionMatrixDisplay(…).plot(ax=ax)</code>. All of them draw into a place that you give them. So you can put them onto one page with your own charts.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxReuse} />
      </Topic>

      <Topic of={4} id="many">
        <p>“Perhaps it was one bad Monday”, somebody will say. So show each day of the week by itself. Seven colors in one chart would be a confetti rain. Draw seven small charts instead, all with the same axes.</p>
        <Code {...pltx.mxMany} />
        <h3>Small multiples</h3>
        <p>Because everything stays the same except the data, the eye sees at once what differs: five charts have an orange cloud on top, and two don’t. <code>sharex</code> and <code>sharey</code> make sure that a height means the same everywhere.</p>
        <h3>The gray background</h3>
        <p>Each chart shows all the customers in light gray, and those of its day in orange. So you can compare a day with the whole month without looking at the neighbor.</p>
        <h3>axes.flat</h3>
        <p><code>plt.subplots(2, 4)</code> gives an array with 2 rows and 4 columns. <code>axes.flat</code> goes through all of them, row by row, so that a single loop is enough:</p>
        <Shown {...shown.flat} />
        <Note is="Good practice">
          <p>Put the charts into an order that means something: days of the week, or groups from the largest to the smallest. And write labels only once for all: <code>fig.supylabel</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxSmall} />
      </Topic>

      <Topic of={4} id="page">
        <p>Now choose. You have made more than ten charts, and the page needs three. For each, ask: which question of the council does it answer? When do people wait? How long, really? What can we do about it?</p>
        <Code {...pltx.mxFront} />
        <h3>How the page works</h3>
        <ol className="steps">
          <li><strong>The title is the answer</strong><span>Whoever reads only this line knows the most important thing.</span></li>
          <li><strong>The main chart shows every measured customer</strong><span>It is wide and on top. No mean, no summary, so nobody can say that something was hidden.</span></li>
          <li><strong>The second gives the two numbers</strong><span>About 3 minutes, and about 12.</span></li>
          <li><strong>The third shows the way out</strong><span>With a second helper, the line stays flat. This is a model and not a measurement, so say this when somebody asks.</span></li>
        </ol>
        <p>Remember how the family measured: every third customer in the rush, and only a few at quiet times. In the main chart, the cloud in the rush therefore looks fuller than it was. Below the page, write one line about it: “592 customers, measured in October. In the rush, a larger share of them was measured.”</p>
        <h3>between</h3>
        <p><code>between(7.5, 8, inclusive=&quot;left&quot;)</code> is short for “at least 7.5, and less than 8”. Without <code>inclusive</code>, both ends belong to it:</p>
        <Shown {...shown.between} />
        <h3>Places inside a chart</h3>
        <p>In the task below the program, you write letters above the charts. Their data has different units, so x = 5 would be somewhere else in each. <code>transform=ax.transAxes</code> counts in shares of the chart: (0, 0) is the lower left corner, and (1, 1) the upper right one. With a y of 1.05, the letter stands just above the frame.</p>
        <Note is="Good practice">
          <p>Show the page to somebody who knows nothing about it, for ten seconds. Then take it away, and ask what it said. If they name something else than your title, change the page, and not the person.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...pltx.mxCouncil} />
      </Topic>

      <Topic of={4} id="export">
        <p>The secretary of the council prints the page, and the owner wants to send it to the newspaper and put it on the website. One file isn’t the best for all of these.</p>
        <Code {...pltx.mxExport} />
        <h3>Lines or pixels</h3>
        <table className="facts">
          <thead><tr><th>Ending</th><th>Stores</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><td><code>.pdf</code></td><td>Lines and letters</td><td>Print, papers, LaTeX</td></tr>
            <tr><td><code>.svg</code></td><td>Lines and letters</td><td>Websites, and changing it in a drawing program</td></tr>
            <tr><td><code>.png</code></td><td>Pixels</td><td>Chats, slides, and charts with very many dots</td></tr>
          </tbody>
        </table>
        <p>A PDF says “a line from here to there”. So it is sharp at any size. A PNG is a grid of colored pixels. If you enlarge it, you see the steps. An SVG is even a text that you can read. It begins with <code>&lt;?xml</code>, the name of the format in which its lines are written down. With 100,000 dots, a PDF gets slow, because it draws every single one. Then take a PNG with 300 dpi.</p>
        <h3>How many pixels do I need?</h3>
        <p>Pixels are inches times dpi, as in the first lesson. For a print that is 7 inches wide with 300 dpi: 7 · 300 = 2100 pixels. The array of a picture has its height first, and then its width. The last number, 4, stands for red, green, blue and how solid the color is.</p>
        <h3>For everybody</h3>
        <dl className="points">
          <div><dt>Not only colors</dt><dd>About 1 in 12 men can’t tell some reds from greens. Add names, shapes or different line styles.</dd></div>
          <div><dt>Black and white</dt><dd>The council prints in gray. Print it once like that yourself, and see whether the band is still visible.</dd></div>
          <div><dt>Alt text</dt><dd>On a website, describe the message of the chart in one or two sentences. A screen reader reads them out.</dd></div>
        </dl>
        <Note is="Common mistake">
          <p>Calling <code>plt.show()</code> first, and <code>plt.savefig</code> after it. In many programs, <code>show</code> closes the figure, and an empty page is saved. <code>fig.savefig</code> before <code>show</code> always works.</p>
        </Note>
      </Topic>

      <Topic of={4} id="check">
        <p>On Friday, the council looked at the page. The question was no longer “May the stand stay?”, but “Who pays for the second helper?” They agreed on a trial: for two weeks, a second person helps on workdays from 7:30 to 8. And somebody stops the time again.</p>
        <Code {...pltx.mxTrial} />
        <h3>What the trial showed</h3>
        <p>The two charts have the same axes and come from the same function. So a difference between them comes from the data, and not from the drawing. The cloud at 12 minutes is gone. In the band, people now wait 2.6 minutes on average instead of about 12.</p>
        <p>Compare the counts fairly. October has four weeks, and the trial only two. Half of 163 is about 82. So without a change, you would expect about 82 long waits in the trial, and there is none.</p>
        <h3>An honest last sentence</h3>
        <p>The first four weeks were in October, and the trial two weeks in November. Perhaps other things changed, too, such as the weather or the timetable. Two things speak for the helper: the change is very large, and it appears only in the half hour in which somebody helped. At other times, people wait about as long as before. Still, this trial can’t prove it. For that, one would have a helper on some days and not on others, chosen by chance, and compare them. Such a comparison is called an <strong>A/B test</strong>, or a randomized experiment.</p>
        <h3>What you can do now</h3>
        <dl className="points">
          <div><dt>Doubt a chart</dt><dd>Look at its axis, at the number of people, and at what a mean hides.</dd></div>
          <div><dt>Show spread</dt><dd>Dots for a few values, violins and bands for many, and cells for thousands.</dd></div>
          <div><dt>Show a function of two numbers</dt><dd>Contour lines, a colormap that fits, and a path over it.</dd></div>
          <div><dt>Build a page</dt><dd>Functions that draw into any place, one style, and one message.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
