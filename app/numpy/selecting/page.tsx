import type { Metadata } from "next";
import { Aim } from "@/components/Aim";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { np } from "@/lib/numpy-code";
import { shown } from "@/lib/numpy-shown";

export const metadata: Metadata = { title: "NumPy: Selecting", description: "Indexing, slices, masks, np.where, views and copies in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpy" at={1} lead="The smallest number in the signal is −1, and no shade is −1. Something was lost on the way. To repair it, you first have to find it.">
      <Topic of={1} id="index">
        <p>When a receiver can’t read a number, it has to write something, so that the numbers after it don’t move. Ours writes −1. To look at single values and lines, you need their address. Here is a small part of a picture, with three rows and four columns.</p>
        <Code {...np.npPick} />
        <h3>Indexing a grid</h3>
        <dl className="points">
          <div><dt><code>part[1, 2]</code></dt><dd>Row 1, column 2: a single number.</dd></div>
          <div><dt><code>part[1]</code></dt><dd>The whole of row 1.</dd></div>
          <div><dt><code>part[:, 2]</code></dt><dd>Column 2, from every row.</dd></div>
          <div><dt><code>part[-1]</code></dt><dd>The last row. Counting from the end works as in Python.</dd></div>
        </dl>
        <p>With a list of lists, you wrote <code>part[1][2]</code>. An array takes both positions in one pair of brackets, and only this form can give you a column.</p>
        <h3>An index removes a dimension</h3>
        <p>A single number picks one row, and the dimension is gone. A slice keeps it, even if it holds only one row. The difference looks small, but it decides whether two arrays fit together later:</p>
        <Shown {...shown.keep} />
        <h3>Exercise</h3>
        <p>Columns are what you will need most. In a table, each one is a feature.</p>
        <Code {...np.npColumn} />
      </Topic>

      <Topic of={1} id="slices">
        <p>The signal is dark, but something is in the middle, and something small is at the upper right. Cut them out and look at them more closely.</p>
        <Code {...np.npCrop} />
        <h3>A slice for each dimension</h3>
        <p>Write a slice for the rows, a comma, and a slice for the columns. Each one follows the rules you know from lists: the start is included, the end isn’t, and what you leave out means “all the way”. Now test yourself. The grid below is called <code>a</code>. Type an index, and the cells it selects light up.</p>
        <Aim of="slices" />
        <h3>Selecting by a list of positions</h3>
        <p>You can also give a list of positions. They may come in any order, and more than once. This is called <strong>fancy indexing</strong>:</p>
        <Shown {...shown.fancy} />
        <Note is="In machine learning">
          <p>This is how data is shuffled. <code>order = rng.permutation(len(X))</code> makes a random order, and <code>X[order]</code> and <code>y[order]</code> put the examples and their answers into the same one.</p>
        </Note>
      </Topic>

      <Topic of={1} id="conditions">
        <p>The lost values lie anywhere, so no slice can describe them. But you can say what they have in common: they are equal to −1. In NumPy, you simply ask that question of the whole array.</p>
        <Code {...np.npMask} />
        <h3>Masks</h3>
        <p>A comparison returns an array of True and False with the same shape, called a <strong>mask</strong>. You can do three things with it: draw it, count with <code>mask.sum()</code>, and select with <code>signal[mask]</code>.</p>
        <h3>Combining conditions</h3>
        <p>For arrays, “and” is <code>&</code>, “or” is <code>|</code>, and “not” is <code>~</code>. Each condition needs its own brackets, because these signs are worked out before the comparisons:</p>
        <Shown {...shown.both} />
        <Note is="Common mistake">
          <p>Python’s own <code>and</code> doesn’t work here. It wants one answer, True or False, and an array has many. Python then says that “the truth value of an array with more than one element is ambiguous”.</p>
        </Note>
        <h3>Aim with a condition</h3>
        <p>The same grid, but this time a slice won’t help you. Describe the numbers instead.</p>
        <Aim of="masks" />
        <h3>Exercise</h3>
        <Code {...np.npLost} />
      </Topic>

      <Topic of={1} id="replacing">
        <p>There are 64 holes in the picture. What should be there? Nobody knows, but a good guess is close at hand: in most pictures, a point looks much like the one next to it.</p>
        <Code {...np.npWhere} />
        <h3>np.where</h3>
        <p><code>np.where(condition, a, b)</code> goes through all positions. Where the condition is true it takes the value of <code>a</code>, and elsewhere that of <code>b</code>. Both can be arrays or single numbers. It returns a new array, and the old one stays as it was.</p>
        <h3>Assigning to a selection</h3>
        <p>If you don’t need the old array any more, you can write into it. <code>signal[signal == -1] = 0</code> sets every lost value to 0, in one line. It works with slices too: <code>signal[0] = 0</code> clears the first row.</p>
        <Note is="Good practice">
          <p>A repaired value is a guess. Keep the mask of what was lost, so that you can tell measured values from guessed ones later.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Here is a second way to fill a gap: with the mean of its line.</p>
        <Code {...np.npRepair} />
      </Topic>

      <Topic of={1} id="views">
        <p>You cut out a part, and change it. Is the picture you cut it from still the same? With Python lists the answer was yes. Predict it for an array, and be careful.</p>
        <Code {...np.npView} />
        <h3>Views</h3>
        <p>A slice doesn’t copy anything. It is a <strong>view</strong>: a new description of the same memory. That is why cutting a region out of a huge picture takes no time at all. It also means that a change in one shows up in the other.</p>
        <h3>When you get a copy</h3>
        <p>A slice can be described by a start, an end and a step, so a view is enough. The values selected by a mask or a list of positions can lie anywhere, so NumPy has to copy them. You can always ask:</p>
        <Shown {...shown.share} />
        <Note is="Good practice">
          <p>If a function should leave its input alone, start it with <code>.copy()</code>. PyTorch works in the same way, but there the method is called <code>.clone()</code>.</p>
        </Note>
      </Topic>

      <Topic of={1} id="check">
        <p>Three tools for every picture: remove its border, make a small preview, and keep its values in range.</p>
        <Code {...np.npMiddle} />
        <Code {...np.npThin} />
        <Code {...np.npClip} />
      </Topic>
    </Doc>
  );
}
