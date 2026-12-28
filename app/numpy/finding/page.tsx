import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { PairsOrBlock } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: Finding and counting", description: "argmax, unravel_index, integer indexing, argsort, unique, bincount and histogram in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={2} lead="The film has 30,720 numbers. Nobody can read them all. In this lesson, the array answers your questions: where is it, how bright is it, how many are there? At the end, you search the whole night.">
      <Topic of={2} id="where">
        <p>Here is a small piece of sky with a star in it. You can see at once where it is. For the computer, you have to ask, and its first answer looks strange.</p>
        <Code {...nd.ndSpot} />
        <h3>Position in the long row</h3>
        <p>Without an axis, <code>argmax</code> looks at the array as one long row: first row 0, then row 1, and so on. So it answers with one number. To get back to the grid, divide by the number of columns:</p>
        <Eq of={[String.raw`\text{row} = \lfloor p / c \rfloor`, String.raw`\text{column} = p - \text{row} \cdot c`]} where={[["$p$", "The position in the long row, here 6."], ["$c$", "How many columns a row has, here 4."], ["$\\lfloor \\; \\rfloor$", "Round down. In Python, it is //."]]} />
        <p>By hand: 6 / 4 = 1.5, rounded down 1. And 6 − 1 · 4 = 2. So it is row 1, column 2. <code>np.unravel_index</code> does the same, for any number of dimensions.</p>
        <h3>All the places at once</h3>
        <p>Often you want every place where something is true. There are two functions, and they differ only in how they give the answer:</p>
        <Shown {...shown.places} />
        <p><code>np.argwhere</code> gives one row for each place, which is good for reading. <code>np.nonzero</code> gives one list of rows and one list of columns, and you can use these as an index at once.</p>
        <Note is="Common mistake">
          <p>If the largest value occurs twice, <code>argmax</code> returns only the first place. If you need all of them, ask <code>np.argwhere(a == a.max())</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndBrightest} />
      </Topic>

      <Topic of={2} id="pairs">
        <p>You have a list of rows and a list of columns, and you want to read the light at exactly these places. A slice can’t do it, because the places lie all over the picture.</p>
        <Code {...nd.ndPick} />
        <h3>Lists are read in pairs</h3>
        <p>NumPy takes the first row with the first column, the second row with the second column, and so on. This is called <strong>integer array indexing</strong>. Two lists need the same length, and the result has this length too.</p>
        <h3>Pairs, or a block?</h3>
        <p>Many people expect that <code>a[[0, 2], [1, 3]]</code> cuts out a block: two rows and two columns. It doesn’t. For the block, use <code>np.ix_</code>:</p>
        <Shown {...shown.block} />
        <PairsOrBlock />
        <Note is="In machine learning">
          <p>This index is a part of every classifier. The model gives a table with one probability for each class. To see how sure it was of the right answer, you pick one value from each row, in the column of the right class.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndChosen} />
      </Topic>

      <Topic of={2} id="sorting">
        <p>Four stars have names, and in a second array stands their light. If you sort the light, you lose the names. You need the order itself, so that you can use it for both.</p>
        <Code {...nd.ndOrder} />
        <h3>argsort gives an order</h3>
        <p>Read <code>[3 0 2 1]</code> as an instruction: first take position 3, then 0, then 2, then 1. <code>light[order]</code> is sorted, and <code>names[order]</code> follows in the same order. In Pandas, the rows of a table stay together by themselves. In NumPy, it is your job.</p>
        <h3>Sorting each row</h3>
        <p>For a grid, <code>argsort</code> works along the last axis, so every row gets its own order. To use these orders on another grid, there is <code>np.take_along_axis</code>:</p>
        <Shown {...shown.along} />
        <p>In the first row, position 1 has the smallest light, then 2, then 0. So the names come as B, C, A.</p>
        <h3>Only the largest few</h3>
        <p>To find the three largest of a million values, you don’t need to sort a million values. <code>np.partition</code> sorts only half: the three largest end up at the end, in any order.</p>
        <Shown {...shown.part} />
        <Note is="Good practice">
          <p>Write <code>kind=&quot;stable&quot;</code> if equal values can occur. Then they keep their old order, and your result doesn’t depend on the method that NumPy chooses.</p>
        </Note>
        <Note is="Common mistake">
          <p>To begin with the largest value, you sorted <code>-light</code>. With uint8, this goes wrong, because there are no negative numbers: 200 becomes 56, 10 becomes 246, and 0 stays 0. So a black point would come out as the brightest. Convert first: <code>-light.astype(int)</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndNames} />
      </Topic>

      <Topic of={2} id="counting">
        <p>Suppose somebody has gone through the points of a picture and written a number for each: 0 for empty sky, 1 for dust, 2 for a star. How many of each are there?</p>
        <Code {...nd.ndCount} />
        <h3>np.unique</h3>
        <p>Without further arguments, <code>unique</code> returns each value once, sorted. Its three other parameters add more answers. <code>return_inverse</code> is the most useful one for machine learning, because it turns names into numbers:</p>
        <Shown {...shown.names} />
        <p>“dust” is number 0 and “star” is number 1, in the order of the alphabet. The second line says which one each element was, and <code>values[number]</code> gives the names back.</p>
        <h3>np.bincount</h3>
        <p>If your groups are already numbers from 0 up, <code>bincount</code> is faster, and it can do one thing more. With <code>weights</code>, it adds up a value for each element instead of counting. So a mean for each group takes two calls:</p>
        <Shown {...shown.groups} />
        <Eq of={String.raw`\bar{x}_g = \frac{\sum_{i \in g} x_i}{n_g}`} where={[["$\\bar{x}_g$", "The mean of group g."], ["$\\sum_{i \\in g} x_i$", "The sum of all the values that belong to group g. For group 0, it is 50 + 70 = 120."], ["$n_g$", "How many values the group has, here 2. So the mean is 60."]]} />
        <p>It is the <code>groupby</code> of Pandas, built from two sums.</p>
        <h3>Exercise</h3>
        <Code {...nd.ndCommon} />
        <Code {...nd.ndGroups} />
      </Topic>

      <Topic of={2} id="bins">
        <p>Counting works for kinds. Light is measured, and two stars hardly ever have exactly the same value. <code>unique</code> would answer that everything occurs once. So you cut the range into pieces, called <strong>bins</strong>, and count what falls into each.</p>
        <Code {...nd.ndHist} />
        <h3>Edges and bins</h3>
        <p>Three bins have four edges, so <code>edges</code> is always one longer than <code>counts</code>. If you give a number instead of a list, such as <code>bins=10</code>, NumPy cuts the range from the smallest to the largest value into ten equal pieces. It is the function behind every histogram in Matplotlib.</p>
        <h3>histogram, or digitize?</h3>
        <dl className="points">
          <div><dt><code>np.histogram</code></dt><dd>“How many are in each bin?” One answer for each bin.</dd></div>
          <div><dt><code>np.digitize</code></dt><dd>“In which bin is each one?” One answer for each value.</dd></div>
        </dl>
        <h3>Cutting off extremes</h3>
        <p>Sometimes a few wild values make every picture and every mean useless. <code>np.clip</code> pulls them to a limit, and <code>np.percentile</code> helps you to choose this limit from the data:</p>
        <Shown {...shown.clip} />
        <h3>Exercise</h3>
        <Code {...nd.ndClasses} />
      </Topic>

      <Topic of={2} id="check">
        <p>Now search the film. The idea: whatever is always there isn’t interesting. For each point of the sky, take the median of the 40 pictures. That is the sky with its stars. Subtract it from every picture, then remove the glow, as in the first lesson. What is left should be nothing but noise.</p>
        <p>Then ask each picture for its brightest point. Before you run the program, think: if there is only noise, where will the brightest points be? And what would you see if there is more?</p>
        <Code {...nd.ndTrack} />
        <h3>How the program searches</h3>
        <ol className="steps">
          <li><strong>Flatten</strong><span><code>quiet.reshape(40, -1)</code> makes one long row of 768 values from each picture.</span></li>
          <li><strong>Ask each row</strong><span><code>max(axis=1)</code> gives the highest value of each picture, and <code>argmax(axis=1)</code> its position. Both are arrays of 40 numbers.</span></li>
          <li><strong>Translate</strong><span><code>np.unravel_index</code> also takes many positions at once. It returns 40 rows and 40 columns.</span></li>
          <li><strong>Print</strong><span>The numbers behind the colon keep the table straight. <code>{"{i:2}"}</code> takes up at least two places, and <code>{"{highest[i]:5.1f}"}</code> five, with one decimal.</span></li>
        </ol>
        <h3>Read the table</h3>
        <p>In most pictures, the brightest point jumps around, and its value stays below 60. In the marked ones, it is much brighter. Now read only the marked lines, from top to bottom, and look at the rows and the columns. Do they jump around as well?</p>
        <h3>Why the median, and not the mean?</h3>
        <p>If something bright passes over a point in one or two of the 40 pictures, the mean of this point rises a little, and you would subtract a part of what you are looking for. The median doesn’t notice two values out of 40. It keeps what is there most of the time.</p>
        <Note is="Good practice">
          <p>The program uses 60, because this limit looked right to us. That isn’t a reason yet. A limit that was chosen after looking at the data can fool you. The next lesson finds out whether 60 is a good one.</p>
        </Note>
      </Topic>
    </Doc>
  );
}
