import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Aligned, ColumnMinusRow, PileOfPictures } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: Many dimensions", description: "Arrays with three and four dimensions, several axes, and the broadcasting rule in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={0} lead="A new file has arrived. This time it isn’t one picture, but a whole night of them. Somebody added a note: “Forty pictures of the same piece of sky. We think that there is something in it. We can’t see it.”">
      <Topic of={0} id="film">
        <p>In the first level, you repaired one picture. Now there are forty, taken one after the other with the same camera, pointed at the same place. We made this night for these lessons, with the kinds of noise that real cameras have. As before, we won’t tell you what is in it.</p>
        <p>Begin as always: load the data, look at its shape and its type, and draw it.</p>
        <Code {...nd.ndFilm} />
        <h3>Three dimensions</h3>
        <p>A row of numbers has one dimension, and a picture has two. A pile of pictures has three. Each dimension is also called an <strong>axis</strong>, and the axes are counted from 0:</p>
        <PileOfPictures />
        <p>You read an index from the outside to the inside. <code>film[3]</code> is picture number 3. <code>film[3, 5]</code> is row 5 of this picture, and <code>film[3, 5, 8]</code> is a single point of it.</p>
        <h3>NumPy’s own file format</h3>
        <p>A CSV file is text. Everybody can read it, but it only knows rows and columns, so a third dimension would get lost. The format <code>.npy</code> stores the array as it is in memory, together with its shape and its type. It is smaller, and loads faster:</p>
        <Shown {...shown.save} />
        <Note is="Good practice">
          <p>Write down once what each axis means, as a comment beside the first line: <code># film: picture, row, column</code>. A shape shows the sizes, but not the meaning.</p>
        </Note>
      </Topic>

      <Topic of={0} id="axes">
        <p>The first picture is mostly noise. A few points are a little brighter, but the noise has bright points as well. How do you tell them apart? A star stays where it is. Noise is different in every picture. So put the pictures on top of each other, and take the mean of each point.</p>
        <Code {...nd.ndMean} />
        <p>Astronomers call this <strong>stacking</strong>, and phones do the same at night: they take many short pictures and average them. In a later lesson, you will see exactly how much it helps.</p>
        <h3>The axis that you name disappears</h3>
        <p>You know this rule from two dimensions, and it stays the same for any number of them. Here is a tiny pile: 2 pictures, each with 2 rows and 3 columns.</p>
        <Shown {...shown.sums} />
        <p>With <code>axis=0</code>, the two pictures were added, point by point: 0 + 6 = 6, then 1 + 7 = 8. What stays is one picture. With <code>axis=(1, 2)</code>, rows and columns disappear together, and what stays is one number for each picture: 0 + 1 + 2 + 3 + 4 + 5 = 15.</p>
        <table className="facts">
          <thead><tr><th>You want one value for each …</th><th>So these disappear</th><th>You write</th></tr></thead>
          <tbody>
            <tr><th>point of the sky</th><td>pictures</td><td><code>axis=0</code></td></tr>
            <tr><th>picture</th><td>rows and columns</td><td><code>axis=(1, 2)</code></td></tr>
            <tr><th>row of each picture</th><td>columns</td><td><code>axis=2</code></td></tr>
          </tbody>
        </table>
        <h3>Counting from the end</h3>
        <p>Negative numbers count from the end, as in a list. <code>axis=-1</code> is always the last axis, whatever comes before it. In an index, three dots, the <strong>ellipsis</strong>, stand for “all the axes that I don’t name”:</p>
        <Shown {...shown.dots} />
        <Note is="In machine learning">
          <p>In a network, the scores of a language model have the shape (texts, words, vocabulary). The best next word is always along the last axis, so people write <code>axis=-1</code>. The line still works if somebody later adds another axis in front.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndPeaks} />
      </Topic>

      <Topic of={0} id="moving">
        <p>Some pictures are brighter than others, because thin clouds passed by. You could give each picture one number for its glow, and subtract it. That is a row of 40 numbers and a pile of 40 pictures. Before they fit together, you need a tool that changes the shape without touching the numbers.</p>
        <Code {...nd.ndNone} />
        <h3>None adds a dimension</h3>
        <p>In square brackets, <code>None</code> means “a new dimension of size 1 here”. The numbers stay the same, and only the brackets around them change. Some people write <code>np.newaxis</code>, which is another name for None. <code>np.expand_dims(row, 0)</code> does it with a function.</p>
        <h3>Moving an axis</h3>
        <p>Other tools expect the axes in another order. Color pictures are the usual case. Files store them as (pictures, rows, columns, colors), and PyTorch wants (pictures, colors, rows, columns). <code>np.moveaxis</code> takes one axis out and puts it somewhere else:</p>
        <Shown {...shown.move} />
        <dl className="points">
          <div><dt><code>np.moveaxis(batch, -1, 1)</code></dt><dd>Takes the last axis and puts it at position 1. The others keep their order.</dd></div>
          <div><dt><code>np.swapaxes(batch, 1, 2)</code></dt><dd>Exchanges two axes. Here rows and columns change places, so each picture is transposed: what was a row is now a column.</dd></div>
          <div><dt><code>batch.transpose(0, 3, 1, 2)</code></dt><dd>Names all the old axes in their new order. It can do everything, but you have to name them all.</dd></div>
        </dl>
        <Note is="Common mistake">
          <p><code>reshape</code> can also turn (10, 24, 32, 3) into (10, 3, 24, 32). But it only cuts the same row of numbers in other places, and the colors get mixed. To change the order of axes, move them.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndChannels} />
      </Topic>

      <Topic of={0} id="rule">
        <p>Now remove the glow of the clouds. Each picture has one median, and it should be subtracted from all the 768 points of this picture. The two shapes are different, and still it takes a single minus sign.</p>
        <Code {...nd.ndRule} />
        <h3>The rule</h3>
        <p>Stretching a smaller array over a larger one is called <strong>broadcasting</strong>. NumPy decides in three steps:</p>
        <ol className="steps">
          <li><strong>Align</strong><span>Write the two shapes below each other, so that the last sizes stand in the same place.</span></li>
          <li><strong>Fill up</strong><span>If one shape is shorter, put 1s in front of it.</span></li>
          <li><strong>Compare</strong><span>In each column, the sizes must be equal, or one of them must be 1. The 1 is stretched.</span></li>
        </ol>
        <Aligned />
        <h3>Trying it out</h3>
        <p><code>np.broadcast_shapes</code> applies the rule to shapes alone, without any data. Three pairs that fit:</p>
        <Shown {...shown.fits} />
        <p>The second pair is one picture against the pile, for example the mean sky. The third is one number for each column. Neither needs a <code>None</code>, because the missing sizes are always filled up in front.</p>
        <p>And this pair doesn’t fit:</p>
        <Shown {...shown.clash} />
        <p>Read the last line of the message. It shows both shapes. Align them in your head: the 40 stands below the 32. You meant the pictures, so the 40 has to move to the front, with <code>glow[:, None, None]</code>. Or keep the axes from the beginning, with <code>keepdims=True</code>.</p>
        <Note is="Good practice">
          <p>Whenever you summarize something in order to subtract it or divide by it, write <code>keepdims=True</code>. Then the result always fits the array that it came from.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndGlow} />
      </Topic>

      <Topic of={0} id="traps">
        <p>An error message is good luck. It tells you what is wrong, and where. The worse case is a shape that you didn’t want, and that fits anyway.</p>
        <Code {...nd.ndTrap} />
        <h3>What happened</h3>
        <p>Align the shapes: (3, 1) and (3,). The short one is filled up in front and becomes (1, 3). Now each column holds a 1, so both arrays are stretched, and nine differences appear where you expected three:</p>
        <ColumnMinusRow />
        <h3>How it happens in practice</h3>
        <p>A model returns its predictions as a column, (n, 1), because it could have more than one output. The answers come from a file as a flat row, (n,). You subtract them, take the mean, and get one number. The number looks like the error of a normal model, it even falls during the training, and it is wrong.</p>
        <h3>assert</h3>
        <p>You met Python’s word for “this must be true here” when you tested your own functions: <code>assert</code>. After it comes a condition, and then, if you like, a message. If the condition is true, nothing happens. If not, the program stops at once:</p>
        <Shown {...shown.check} />
        <Note is="In machine learning">
          <p>This is one of the most common mistakes in the first networks that people write. PyTorch follows the same rule for shapes. Its function for the squared error, <code>mse_loss</code>, at least prints a warning. Your own minus sign doesn’t.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndLoss} />
      </Topic>

      <Topic of={0} id="check">
        <p>Two exercises with shapes. For each, first write three things on paper: the shape that you have, the shape that you want, and the shape of the helper between them. The code is then one or two lines.</p>
        <Code {...nd.ndFade} />
        <h3>Standardizing</h3>
        <p>The second exercise needs a formula that you will meet in nearly every project. It gives each color the mean 0 and the standard deviation 1:</p>
        <Eq of={String.raw`z = \frac{x - \mu}{\sigma}`} where={[["$x$", "The old value."], ["$\\mu$", "The mean of its color, said “mu”."], ["$\\sigma$", "The standard deviation of its color, said “sigma”."], ["$z$", "The new value: how many standard deviations x lies above the mean."]]} />
        <p>By hand, for the values 0 and 2: the mean is 1, and the standard deviation is 1. So 0 becomes (0 − 1) / 1 = −1, and 2 becomes (2 − 1) / 1 = 1. The only question is which axes disappear when you work out the mean.</p>
        <Code {...nd.ndStandard} />
      </Topic>
    </Doc>
  );
}
