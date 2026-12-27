import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { np } from "@/lib/numpy-code";
import { shown } from "@/lib/numpy-shown";

export const metadata: Metadata = { title: "NumPy: Math without loops", description: "Array arithmetic, summaries, axis and broadcasting in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpy" at={2} lead="The holes are closed. The picture is still dark, and pale stripes run across it. Both faults can be described by a formula, and so both can be undone by one.">
      <Topic of={2} id="arithmetic">
        <p>So far, <code>signal * 4</code> made the picture visible. Why 4? It was a guess. The screen can show 255 shades, so it is better to work out the factor that uses them all.</p>
        <Code {...np.npBright} />
        <h3>Position by position</h3>
        <p>An operation between two arrays of the same shape combines the first value with the first, the second with the second, and so on. This is called <strong>elementwise</strong>. There is one important exception, <code>@</code>:</p>
        <Shown {...shown.pairs} />
        <p>The last line multiplies position by position and then adds everything up: 10 + 40 + 90 = 140. That is the <strong>dot product</strong>. Every prediction of a linear model is one: the features times their weights, added up.</p>
        <h3>Functions for whole arrays</h3>
        <p>NumPy has its own versions of the mathematical functions, and they work on every value. The functions in Python’s <code>math</code> module accept only one number at a time:</p>
        <Shown {...shown.ufunc} />
        <h3>Exercise</h3>
        <p>Dividing by the maximum helps only if the darkest value is already 0. Write the version that always works.</p>
        <Code {...np.npContrast} />
      </Topic>

      <Topic of={2} id="summaries">
        <p>The engineers want a report on the signal. They can’t read 1,728 numbers, and they don’t want to. Here are five shades from one line. The last one is a star.</p>
        <Code {...np.npSummary} />
        <h3>Mean, median and spread</h3>
        <dl className="points">
          <div><dt><code>mean()</code></dt><dd>The sum divided by the count. One extreme value pulls it away.</dd></div>
          <div><dt><code>np.median()</code></dt><dd>The value in the middle. Extreme values hardly move it.</dd></div>
          <div><dt><code>std()</code></dt><dd>The standard deviation: how far values typically lie from the mean.</dd></div>
          <div><dt><code>argmax()</code>, <code>argmin()</code></dt><dd>The position of the largest or smallest value.</dd></div>
        </dl>
        <h3>The formulas</h3>
        <Eq of={["\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i", "\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}"]} where={[["$x_i$", "One value. The small i counts through them."], ["$n$", "How many values there are."], ["$\\Sigma$", "“Add up for every i.”"], ["$\\bar{x}$", "The mean."], ["$\\sigma$", "The standard deviation."]]} />
        <p>Take the values 2, 4 and 6. Their mean is 4. The distances from it are −2, 0 and 2, and their squares are 4, 0 and 4. The average of the squares is 2.67, and its square root is 1.63. The squares have two effects: a minus sign can’t cancel a plus, and large distances count more.</p>
        <h3>Gaps in decimal data</h3>
        <p>In decimal data, a gap is usually marked with <code>nan</code>, “not a number”. It spreads: a sum with one nan in it is nan. The functions that start with <code>nan</code> leave the gaps out:</p>
        <Shown {...shown.gap} />
        <p>That it spreads is a good thing. A −1 would have been added to the sum without a word, and you would never have noticed.</p>
        <h3>Exercise</h3>
        <p>How good is a prediction? This summary answers that, and most regression models are trained with it.</p>
        <Code {...np.npError} />
      </Topic>

      <Topic of={2} id="axis">
        <p>The stripes run along the lines, so each line has its own fault. One mean for the whole picture doesn’t show that. You need one for each line.</p>
        <Code {...np.npAxis} />
        <h3>The axis disappears</h3>
        <p>Each dimension has a number, its <strong>axis</strong>. In a grid, 0 is the rows and 1 is the columns. The axis that you name is the one that is added up, and so it is gone afterward.</p>
        <table className="facts">
          <thead><tr><th>You write</th><th>From (36, 48) to</th><th>It answers</th></tr></thead>
          <tbody>
            <tr><th><code>mean()</code></th><td>A single number</td><td>How bright is the picture?</td></tr>
            <tr><th><code>mean(axis=1)</code></th><td><code>(36,)</code></td><td>How bright is each line?</td></tr>
            <tr><th><code>mean(axis=0)</code></th><td><code>(48,)</code></td><td>How bright is each column?</td></tr>
          </tbody>
        </table>
        <Note is="Common mistake">
          <p>Many people read <code>axis=0</code> as “for each row”, and get the columns. Don’t think of the direction. Look at the shape, and cross out the axis you name.</p>
        </Note>
        <h3>Exercise</h3>
        <p>First, measure every line. Then use the same idea on the output of a classifier.</p>
        <Code {...np.npRowMean} />
        <Code {...np.npBest} />
      </Topic>

      <Topic of={2} id="broadcasting">
        <p>The receiver drifts: it adds a different amount to every line. Fortunately, the left edge of the picture shows nothing but empty sky, which should be 0. Whatever stands there is the drift. So there are 36 numbers to subtract from a grid of 36 by 48. Do they fit?</p>
        <Code {...np.npDark} />
        <h3>The rule</h3>
        <p>NumPy compares the two shapes from the right. Two sizes fit if they are equal, or if one of them is 1. A size of 1 is stretched to match the other. This is <strong>broadcasting</strong>, and you have used it all along: in <code>signal * 4</code>, the 4 is stretched over the whole grid.</p>
        <table className="facts">
          <thead><tr><th>Shapes</th><th>Result</th><th>Why</th></tr></thead>
          <tbody>
            <tr><th><code>(36, 48)</code> and <code>(36, 1)</code></th><td><code>(36, 48)</code></td><td>The 1 is stretched to 48</td></tr>
            <tr><th><code>(36, 48)</code> and <code>(48,)</code></th><td><code>(36, 48)</code></td><td>A missing dimension on the left counts as 1</td></tr>
            <tr><th><code>(36, 48)</code> and <code>(36,)</code></th><td>An error</td><td>From the right, 48 meets 36</td></tr>
          </tbody>
        </table>
        <h3>When the shapes don’t fit</h3>
        <p>The last row of the table is the error you will meet most often. Subtracting the mean of each column works, and the same with the rows doesn’t:</p>
        <Shown {...shown.clash} />
        <h3>Keeping the dimension</h3>
        <p>The solution is to keep the axis that would have disappeared, with a size of 1. That is what <code>keepdims=True</code> does:</p>
        <Shown {...shown.keepdims} />
        <Note is="Common mistake">
          <p>The dangerous case gives no error. If the grid is square, a row of numbers fits in both directions, and NumPy takes the one you didn’t mean. Write <code>keepdims=True</code> whenever you want to combine a summary with its array.</p>
        </Note>
      </Topic>

      <Topic of={2} id="check">
        <p>In the last picture, a few lines were still wrong. There, the first number itself was lost, so you subtracted the wrong drift. A single measurement can fail. Four of them, with their median, hardly ever do.</p>
        <Code {...np.npDrift} />
      </Topic>
    </Doc>
  );
}
