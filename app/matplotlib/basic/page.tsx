import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { plt } from "@/lib/matplotlib-code";
import { shown } from "@/lib/matplotlib-shown";

export const metadata: Metadata = { title: "Matplotlib: Basic charts", description: "Scatter plots, bar charts, histograms, box plots, heatmaps and pie charts in Matplotlib, and how to choose the right one, explained for beginners." };

export default function Page() {
  return (
    <Doc book="matplotlib" at={1} lead="The owner is relieved, and curious. “So why do they buy less hot tea? Which stand is the weakest? And why does everybody complain about waiting?” You know the line. Here are the other basic charts, each with the question that it answers.">
      <Topic of={1} id="scatter">
        <p>You have an idea: it became hotter during July. If that is the reason, then hot days should be days with little hot tea, no matter when they were. The date is not important now. You want to compare two measurements of the same day.</p>
        <Code {...plt.mpHeatTea} />
        <h3>Reading a scatter plot</h3>
        <p><code>ax.scatter(x, y)</code> draws one dot for each row, and doesn’t join them. Look at the whole cloud:</p>
        <dl className="points">
          <div><dt>It rises</dt><dd>When one value is large, the other tends to be large too.</dd></div>
          <div><dt>It falls</dt><dd>When one is large, the other tends to be small.</dd></div>
          <div><dt>It has no direction</dt><dd>The two have nothing to do with each other, as far as this chart can tell.</dd></div>
        </dl>
        <h3>The cloud as one number</h3>
        <p>The <strong>correlation</strong> measures the same thing. It is close to 1 for a narrow cloud that rises, close to −1 for one that falls, and near 0 without a direction. After Anscombe, you know that you should look at the dots as well.</p>
        <Shown {...shown.corr} />
        <h3>The formula of the correlation</h3>
        <Eq of={"r = \\frac{\\sum (x_i - \\bar{x})(y_i - \\bar{y})}{\\sqrt{\\sum (x_i - \\bar{x})^2 \\cdot \\sum (y_i - \\bar{y})^2}}"} where={[["$x_i, y_i$", "The two values of one row, such as the heat and the cups of one day."], ["$\\bar{x}, \\bar{y}$", "The means of the two columns."]]} />
        <p>Look at the top first. If a day is above the mean in both, or below it in both, the product is positive. If it is above in one and below in the other, the product is negative. The sum shows which kind wins. The part below the line only brings the result into the range from −1 to 1.</p>
        <p>An example with x = 1, 2, 3 and y = 1, 3, 2. Both means are 2. The products are (−1)·(−1) = 1, 0·1 = 0 and 1·0 = 0, so the top is 1. The squares add up to 2 for x and 2 for y, so the bottom is √(2·2) = 2. The correlation is 1/2 = 0.5.</p>
        <Note is="In machine learning">
          <p>If you see a direction in the cloud, a model can use it to predict. A line through these dots is exactly what linear regression looks for: tell it tomorrow’s temperature, and it estimates the cups.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpScatter} />
      </Topic>

      <Topic of={1} id="bars">
        <p>Next question: how do the stands compare? “Station”, “Market” and “Park” are names. There is no path from one to the next, so a line between them would mean nothing. What you want to compare is three amounts.</p>
        <Code {...plt.mpStands} />
        <h3>Bar charts</h3>
        <p><code>ax.bar(names, heights)</code> draws one bar for each name. Your eye compares their lengths, and it does this very well, as long as all the bars begin at 0. Matplotlib takes care of that.</p>
        <h3>Standing or lying</h3>
        <p>Use <code>ax.barh</code> when the names are long, or when there are many. Lying bars leave room for the words. Keep in mind that barh begins at the bottom, so the first name is the lowest.</p>
        <Note is="Good practice">
          <p>Put the bars in order of size, unless the names have an order of their own, such as the days of the week. Then the chart already answers who is first and who is last.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpBar} />
      </Topic>

      <Topic of={1} id="spread">
        <p>Now the complaints. Somebody stopped the time for 120 customers. The mean is 5.5 minutes, and the owner finds that acceptable. But how many people really wait about 5.5 minutes? For this, you have to see how the values are spread.</p>
        <Code {...plt.mpWaits} />
        <h3>How a histogram works</h3>
        <p>It divides the scale into ranges of equal width, the <strong>bins</strong>. Then it counts how many values fall into each, and draws a bar of this height. Here it is with six values:</p>
        <Shown {...shown.bins} />
        <p>The four bins run from 2 to 4, from 4 to 6, from 6 to 8, and from 8 to 10. Three values are in the first, one in the second, none in the third, and two in the last.</p>
        <h3>The number of bins matters</h3>
        <p>With 3 bins, the picture was too coarse. With 20, you see two separate groups: most people wait about 3 minutes, and many about 9. Almost nobody waits 5.5 minutes. The mean describes a customer who doesn’t exist. Both the owner and the customers were right, each about a different group.</p>
        <Note is="Common mistake">
          <p>A histogram looks like a bar chart, but it answers another question. Bars compare amounts that you already have. A histogram counts values of one column. Its bars touch each other, because the scale has no gaps.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpHist} />
      </Topic>

      <Topic of={1} id="box">
        <p>A histogram shows one group well. But the owner wants to compare three stands: on which can they rely, and where do the days differ a lot? That needs all 24 days of each stand, side by side, and still in a small space.</p>
        <Code {...plt.mlBox} />
        <h3>Reading a box plot</h3>
        <dl className="points">
          <div><dt>The line in the box</dt><dd>The median. Half of the days were below it, and half above.</dd></div>
          <div><dt>The box</dt><dd>The middle half of the days. A flat box means that the days are much alike.</dd></div>
          <div><dt>The whiskers</dt><dd>The lines reach to the lowest and highest usual values.</dd></div>
          <div><dt>Single dots</dt><dd>Outliers: values unusually far from the box.</dd></div>
        </dl>
        <h3>Where the whiskers end</h3>
        <Eq of={["\\text{IQR} = Q_3 - Q_1", "\\text{lowest usual value} = Q_1 - 1.5 \\cdot \\text{IQR}", "\\text{highest usual value} = Q_3 + 1.5 \\cdot \\text{IQR}"]} where={[["$Q_1$", "The first quartile, the lower edge of the box. A quarter of the values lie below it."], ["$Q_3$", "The third quartile, the upper edge. A quarter of the values lie above it."], ["$\\text{IQR}$", "The height of the box."]]} />
        <p>If the box goes from 40 to 60, its height is 20, and 1.5 times this is 30. So everything from 10 to 90 is usual, and a day with 95 cups becomes a single dot. The 1.5 is a custom, and not a law of nature. An outlier is a value to look at, not a value to delete.</p>
        <h3>What the boxes say</h3>
        <p>The Station sells the most tea, and the Park the least. The boxes don’t overlap, so the stand says a lot about the number of cups. For a model, it is a useful feature. With coffee, the order is another one: there, the Market is ahead.</p>
        <Note is="Good practice">
          <p>A box hides the shape inside it. The waiting times from the last topic, with their two groups, would look like one ordinary box. With few values, draw the points themselves. For the shape, use a histogram.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpBoxes} />
      </Topic>

      <Topic of={1} id="correlation">
        <p>One question about July is still open: what goes together with what? The July table has four columns, so there are six pairs to compare. That would be six scatter plots. With 20 columns, there would be 190. A heatmap shows all the pairs at once, as colors.</p>
        <Code {...plt.mlCorr} />
        <h3>How to read it</h3>
        <p>Each cell belongs to two columns: one at its left, and one below it. Red means that both rise together, and blue that one falls when the other rises. A pale cell means that there is hardly any connection. The two halves mirror each other, because “hot with iced” is the same pair as “iced with hot”.</p>
        <h3>What it says about July</h3>
        <p>Hot tea and temperature are deep blue: −0.96. But look at <code>day</code> and <code>temperature</code>. They go together too, since it became hotter over the month. So the two columns tell a model nearly the same thing.</p>
        <Note is="Common mistake">
          <p>Correlation isn’t a cause. Iced tea and hot tea are strongly connected, and yet neither changes the other. The heat drives both.</p>
        </Note>
        <Note is="Good practice">
          <p>Always fix the scale with <code>vmin=-1</code> and <code>vmax=1</code>. Otherwise, the colors stretch to fit the values, and a weak connection can look like a strong one.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpCorr} />
      </Topic>

      <Topic of={1} id="pie">
        <p>You will meet one more chart everywhere, in newspapers and in presentations: the pie chart. It shows how a whole is divided. Here, the whole is all the cups of June.</p>
        <Code {...plt.mpPie} />
        <h3>When a pie works</h3>
        <p>It works with two or three parts that differ clearly, and only if they add up to a whole. Then the reader sees at once: “about a quarter”.</p>
        <h3>When it doesn’t</h3>
        <p>People compare angles badly. Which stand is larger, the Station or the Market? In the pie, you have to read the numbers. In the bars, you can see it, although the difference is small. With five parts or more, a pie is of no use at all.</p>
        <Note is="Good practice">
          <p>If you hesitate between a pie and bars, take the bars. You will hardly ever see a pie chart in a paper on machine learning.</p>
        </Note>
      </Topic>

      <Topic of={1} id="which">
        <p>You now know seven kinds of charts, with the line from the first lesson. They cover most of what you will ever need. The choice doesn’t depend on taste. It depends on the question.</p>
        <h3>From the question to the chart</h3>
        <table className="facts">
          <thead><tr><th>Chart</th><th>The question it answers</th></tr></thead>
          <tbody>
            <tr><th>Line</th><td>How does it change over time?<br /><code>ax.plot</code></td></tr>
            <tr><th>Scatter plot</th><td>Do two measurements go together?<br /><code>ax.scatter</code></td></tr>
            <tr><th>Bars</th><td>How do several amounts compare?<br /><code>ax.bar</code> or <code>ax.barh</code></td></tr>
            <tr><th>Histogram</th><td>How are the values of one column spread?<br /><code>ax.hist</code></td></tr>
            <tr><th>Box plot</th><td>How do whole groups differ?<br /><code>ax.boxplot</code></td></tr>
            <tr><th>Heatmap</th><td>Where in a grid are the large values?<br /><code>ax.imshow</code></td></tr>
            <tr><th>Pie</th><td>How is a whole divided into two or three parts?<br /><code>ax.pie</code></td></tr>
          </tbody>
        </table>
        <h3>When no chart is needed</h3>
        <p>If the answer is a single number, write the number. “We sold 155 cups yesterday” needs no picture.</p>
        <h3>Exercise</h3>
        <p>The question is “which stand sells the most?”. So the order of the bars should answer it.</p>
        <Code {...plt.mpOrder} />
      </Topic>

      <Topic of={1} id="check">
        <p>The owner has set a goal for each day, and asks how often it was reached. A line and a second, level one answer that at a glance.</p>
        <Code {...plt.mpGoal} />
      </Topic>
    </Doc>
  );
}
