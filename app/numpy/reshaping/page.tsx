import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { np } from "@/lib/numpy-code";
import { shown } from "@/lib/numpy-shown";

export const metadata: Metadata = { title: "NumPy: Reshaping", description: "reshape, transpose, stack, concatenate and batches in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpy" at={3} lead="A second signal has arrived. This time the camera took the picture three times, through a red, a green and a blue filter. But all the numbers came in one single row.">
      <Topic of={3} id="stream">
        <p>A radio sends one number after another. It knows nothing about lines or colors. The receiver knows only what was agreed before the launch: first all of red, then all of green, then all of blue, each with 36 lines of 48 numbers. The rest is up to you.</p>
        <Code {...np.npStream} />
        <h3>What reshape does</h3>
        <p><code>reshape</code> doesn’t move a single number. It reads them in order and starts a new line where you tell it to. So the sizes must multiply to the same total:</p>
        <Shown {...shown.order} />
        <h3>Let NumPy count</h3>
        <p>One of the sizes may be −1, and NumPy works it out. <code>stream.reshape(3, -1)</code> gives three rows, each as long as necessary. If the numbers don’t divide evenly, you get an error, which is a useful check on your data.</p>
        <h3>Exercise</h3>
        <Code {...np.npFold} />
      </Topic>

      <Topic of={3} id="order">
        <p>You now have an array of the shape (3, 36, 48): color, row, column. Screens want it the other way round. For each point, the three colors belong together: (36, 48, 3). There are two ways to get this shape, and one of them ruins the picture.</p>
        <Code {...np.npColor} />
        <h3>reshape cuts, transpose turns</h3>
        <p>For a grid, the transpose <code>.T</code> swaps rows and columns. Compare it with a reshape to the same shape. The first keeps every row together as a column. The second only breaks the lines elsewhere:</p>
        <Shown {...shown.turn} />
        <h3>Reading transpose(1, 2, 0)</h3>
        <p>The numbers name the old dimensions in their new order. Old dimension 1, the rows, comes first. Then 2, the columns. And 0, the color, comes last. Nothing gets lost, and each number keeps its neighbors of the same color, row and column.</p>
        <Note is="In machine learning">
          <p>You will need this line again. Most picture files put the color last, and PyTorch wants it first. If a network learns nothing from your pictures, draw one just before it goes in. A scrambled picture has the right shape too, and no error will tell you.</p>
        </Note>
      </Topic>

      <Topic of={3} id="joining">
        <p>Our three planes came in one piece. Often they don’t: each arrives as its own array, or a long recording comes in several parts. There are two ways to put them together, and they answer different questions.</p>
        <Code {...np.npStack} />
        <h3>Longer, or deeper</h3>
        <table className="facts">
          <thead><tr><th>Function</th><th>What happens</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><th><code>np.concatenate</code></th><td>An existing dimension gets longer</td><td>More of the same: further rows of a table</td></tr>
            <tr><th><code>np.stack</code></th><td>A new dimension is added</td><td>Separate things: pictures in a batch, colors of a pixel</td></tr>
          </tbody>
        </table>
        <h3>Choosing the axis</h3>
        <p>With <code>concatenate</code>, the axis is the one that grows. For two grids, 0 puts them below each other, and 1 puts them side by side:</p>
        <Shown {...shown.sides} />
        <h3>Exercise</h3>
        <p>Build a color picture from three separate planes, and then a contact sheet from four pictures.</p>
        <Code {...np.npPlanes} />
        <Code {...np.npMosaic} />
      </Topic>

      <Topic of={3} id="batches">
        <p>Mariner sent 21 pictures and a part of another. Nobody processes such pictures one by one, and neither does a neural network. It takes a whole pile of them at once, called a <strong>batch</strong>.</p>
        <Code {...np.npBatch} />
        <h3>The first dimension counts examples</h3>
        <p>This is a convention that nearly every library follows. <code>batch[0]</code> is the first picture, and <code>len(batch)</code> is how many there are. A simple network has no use for rows and columns, so each picture is flattened into one row of numbers.</p>
        <h3>The matrix product</h3>
        <p><code>flat @ weights</code> is one layer of a network. The shapes are (10, 1728) and (1728, 5). The inner sizes have to be equal, and they disappear. What stays is (10, 5): five results for each of the ten pictures, from about 86,000 multiplications in one line.</p>
        <h3>Adding and removing a dimension</h3>
        <p>If you have only one picture, a model still expects a batch. Indexing with <code>None</code> adds a dimension of size 1, and <code>squeeze</code> removes it:</p>
        <Shown {...shown.one} />
        <h3>Exercise</h3>
        <Code {...np.npUnroll} />
      </Topic>

      <Topic of={3} id="check">
        <p>The picture is complete. But look at the blue plane once more. Every number in it is a shade, and also either odd or even. In empty sky, all of them should be 0. Some of them are 1.</p>
        <p>Nobody can see such a difference on a screen. An array operation can.</p>
        <Code {...np.npSecret} />
        <Note is="In machine learning">
          <p>Hiding data like this is called <strong>steganography</strong>. It also shows something about models: they can use patterns that no person sees. If all pictures of one class carry the same faint trace, a network will learn the trace, and not the class.</p>
        </Note>
      </Topic>
    </Doc>
  );
}
