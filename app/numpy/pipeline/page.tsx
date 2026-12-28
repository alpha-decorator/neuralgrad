import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Follow } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: One program from start to end", description: "Build a complete analysis in NumPy: clean, detect, fit a path, cut out windows and interpret the result, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={5} lead="You have looked at the night from many sides: its stars, its glow, its noise, and sixteen points that aren’t chance. Now put everything into one program, and find out what it is.">
      <Topic of={5} id="clean">
        <p>So far, you wrote short programs for one question each. A real analysis is a chain of steps, and each works with the result of the one before. This is called a <strong>pipeline</strong>. Yours will have five steps, and each one is a function:</p>
        <ol className="steps">
          <li><strong>clean</strong><span>Remove what is always there.</span></li>
          <li><strong>find</strong><span>Which pictures contain something, and where?</span></li>
          <li><strong>path</strong><span>Where was it in all the others?</span></li>
          <li><strong>collect</strong><span>Cut a small window around it out of every picture.</span></li>
          <li><strong>read</strong><span>What is left, and what does it mean?</span></li>
        </ol>
        <p>The first step brings together what you know from the first three lessons:</p>
        <Code {...nd.ndClean} />
        <h3>Line by line</h3>
        <dl className="points">
          <div><dt><code>np.median(film, axis=0)</code></dt><dd>The sky with its stars, one value for each point. It has the shape (24, 32), and fits the pile by broadcasting.</dd></div>
          <div><dt><code>film - …</code></dt><dd>np.median returns decimals, so the result holds decimals too. Nothing can wrap around as in uint8.</dd></div>
          <div><dt><code>keepdims=True</code></dt><dd>The glow, one value for each picture, with the shape (40, 1, 1).</dd></div>
          <div><dt><code>{`"""…"""`}</code></dt><dd>A text in three quotes, directly below <code>def</code>, says what the function does. You know it as the docstring.</dd></div>
        </dl>
        <Note is="Good practice">
          <p>After every step, check two things: the shape, and a number that you know in advance. Here, every picture must have a median of 0. If the check fails, you know which step to look at.</p>
        </Note>
      </Topic>

      <Topic of={5} id="find">
        <p>The second step is the search from the lesson about finding, now as a function. It has a parameter for the limit, and its default of 60 comes from the simulation: noise reaches it about once in 5000 pictures.</p>
        <p>From here on, the finished functions lie in a second file, <code>night.py</code>. Open its tab. The line <code>from night import clean</code> fetches one of them, as you know it from libraries. Any Python file beside your program can be imported like this.</p>
        <Code {...nd.ndSeek} />
        <h3>Line by line</h3>
        <dl className="points">
          <div><dt><code>quiet.reshape(len(quiet), -1)</code></dt><dd>Each picture becomes one long row of 768 values, so that argmax can look at a whole picture.</dd></div>
          <div><dt><code>np.nonzero(…)[0]</code></dt><dd>The numbers of the pictures whose highest value is above the limit. nonzero returns one list for each dimension, and here there is only one.</dd></div>
          <div><dt><code>flat[numbers].argmax(axis=1)</code></dt><dd>Only for these pictures: the position of the highest value.</dd></div>
          <div><dt><code>quiet.shape[1:]</code></dt><dd>The shape without the first size, (24, 32). unravel_index needs it to turn a position into a row and a column.</dd></div>
          <div><dt><code>np.stack([rows, columns], axis=1)</code></dt><dd>Two flat rows become a table with two columns.</dd></div>
        </dl>
        <h3>What a low limit does</h3>
        <p>With a limit of 30, every picture seems to contain something. But you know from the simulation that the highest point of pure noise lies near 38. A lower limit doesn’t find more. It only lets the noise in.</p>
      </Topic>

      <Topic of={5} id="path">
        <p>In 24 of the 40 pictures, nothing was above the limit. Perhaps it is too faint there, or not there at all. You can’t find it by searching. But if it moves along a line at a steady speed, you can work out where it must be, and look exactly there.</p>
        <Code {...nd.ndPath} />
        <h3>Line by line</h3>
        <dl className="points">
          <div><dt><code>A</code></dt><dd>One row for each picture that was found: its number, and a 1 for the start. You know this matrix from least squares.</dd></div>
          <div><dt><code>np.linalg.lstsq(A, places)[0]</code></dt><dd>places has two columns, the rows and the columns of the picture. So you get two lines at once, in a table of the shape (2, 2).</dd></div>
          <div><dt><code>every @ line</code></dt><dd>The same kind of matrix for all 40 numbers, times the solution. That is slope · number + start, for all pictures at the same time.</dd></div>
          <div><dt><code>.round().astype(int)</code></dt><dd>Points have whole numbers. Round first, because astype(int) alone cuts the decimals off.</dd></div>
        </dl>
        <h3>The line by hand</h3>
        <Eq of={[String.raw`\text{row} = 0.36 \, i + 3.88`, String.raw`\text{column} = 0.56 \, i + 4.74`]} where={[["$i$", "The number of the picture."], ["$0.36, 0.56$", "The two slopes: how far it moves from one picture to the next, downward and to the right."], ["$3.88, 4.74$", "The two starts: where it was in picture 0."]]} />
        <p>These are the four numbers in <code>line</code>, rounded. In picture 10, nothing was found. The line says row 0.36 · 10 + 3.88 = 7.48 and column 0.56 · 10 + 4.74 = 10.34. So look at row 7, column 10.</p>
        <h3>Is the line good enough?</h3>
        <p>The largest difference between the line and a found place is 2 points. A single bright pixel of noise beside the middle can shift a found place that much. The line uses all sixteen of them, so it is better than any single one.</p>
        <Note is="Common mistake">
          <p>If one of the sixteen places were noise, somewhere at the edge, it would pull the line toward itself, because its large error is squared. This is why the limit had to be strict. For a line, a few safe points are better than many doubtful ones.</p>
        </Note>
      </Topic>

      <Topic of={5} id="collect">
        <p>If you average the forty pictures as they are, the stars get clearer, because they stand still. The thing that you are looking for moves, so the average wipes it out. Turn this around: cut a small window around it out of each picture. In the windows, it stands still.</p>
        <Follow />
        <Code {...nd.ndCollect} />
        <h3>Many windows with one index</h3>
        <p>The line <code>quiet[n, rows, columns]</code> looks difficult, but it only combines two things that you know. Lists of positions are read together, and lists of different shapes are first stretched by broadcasting. For one picture, it looks like this:</p>
        <Shown {...shown.cut} />
        <p>The rows stand in a column, (2, 1), and the columns lie flat, (3,). Stretched, they form a grid of 2 by 3, so every row meets every column. In <code>collect</code>, a third part is added, n, the number of the picture:</p>
        <table className="facts">
          <thead><tr><th>Part</th><th>Shape</th><th>Meaning</th></tr></thead>
          <tbody>
            <tr><th><code>n</code></th><td>(40, 1, 1)</td><td>Which picture</td></tr>
            <tr><th><code>rows</code></th><td>(40, 9, 1)</td><td>The nine rows of each window</td></tr>
            <tr><th><code>columns</code></th><td>(40, 1, 9)</td><td>The nine columns of each window</td></tr>
            <tr><th>together</th><td>(40, 9, 9)</td><td>One value for each point of each window</td></tr>
          </tbody>
        </table>
        <p>The star in <code>path(*find(quiet), len(film))</code> takes the two results of <code>find</code> apart, and hands them over as two separate arguments.</p>
        <p>Astronomers use this method to find faint moons and small bodies far out in the solar system, which no single picture shows. It is called <strong>shift and add</strong>.</p>
        <h3>Exercise</h3>
        <p>Our path stays away from the edge of the picture. A function for every case has to handle the edge too.</p>
        <Code {...nd.ndCutout} />
      </Topic>

      <Topic of={5} id="read">
        <p>Look at the strip that you drew. Whatever it is, it isn’t always there. In some pictures it is bright, in others there is nothing at all, and hardly anything in between. Something that only reflects sunlight usually gets brighter and darker little by little. This looks more like a lamp that is switched on and off.</p>
        <p>On and off are two states, and so is a <strong>bit</strong>: 1 and 0. There are 40 pictures, and 40 is 5 times 8. Computers store text in groups of 8 bits, one group for each letter. Perhaps this is a coincidence. There is a way to find out: treat the light as bits, turn them into letters, and see whether the result makes sense.</p>
        <h3>From bits to letters</h3>
        <p>In a group of 8, each place counts twice as much as the one after it: 128, 64, 32, 16, 8, 4, 2, 1. By hand: 01001110 has a 1 at the places 64, 8, 4 and 2, and these add up to 78. The table <strong>ASCII</strong> says that 78 is the letter N. In the program, <code>np.packbits</code> does the adding, <code>bytes</code> packs the numbers into the form in which computers store text, and <code>.decode</code> looks them up in the table:</p>
        <Shown {...shown.bits} />
        <h3>Exercise</h3>
        <p>Write the last step of the pipeline. Its tests use other rows of light, and not those of the film.</p>
        <Code {...nd.ndRead} />
        <h3>The whole program</h3>
        <p>Your function is in <code>night.py</code> now, beside the other four. Run the five steps, one after the other.</p>
        <Code {...nd.ndSay} />
        <h3>What you have done</h3>
        <p>Nobody could see it in any single picture. You removed what is always there, found the pictures that stand out, and showed by simulation that chance is no good explanation for them. You fitted a line through them, followed it into the pictures where nothing could be seen, and read what was left.</p>
        <Note is="In machine learning">
          <p>Clean, detect, fit, check, use: a machine learning project has the same parts. The model in the middle is usually larger than a line. The questions around it stay the same: what is noise, what is the limit based on, and how do I know that it isn’t luck?</p>
        </Note>
      </Topic>
    </Doc>
  );
}
