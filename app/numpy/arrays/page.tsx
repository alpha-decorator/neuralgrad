import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { np } from "@/lib/numpy-code";
import { shown } from "@/lib/numpy-shown";

export const metadata: Metadata = { title: "NumPy: Arrays", description: "What a NumPy array is, how to create one, and why it is fast, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpy" at={0} lead="A picture has been sent to you as numbers, and it was damaged on the way. In four lessons, you will repair it.">
      <Topic of={0} id="signal">
        <p>In July 1965, the space probe Mariner 4 flew past Mars and took the first close pictures of another planet. It couldn’t send a photograph. It sent numbers from 0 to 63, one for the shade of each point. One picture of 200 by 200 points took about eight hours to arrive.</p>
        <p>The engineers on Earth didn’t want to wait for the computer to draw it. They printed the numbers on strips of paper, pinned the strips to a wall, and colored them in by hand.</p>
        <p>You are going to do the same job, with better tools. The file <code>signal.csv</code> holds a picture that we made for these lessons, damaged in the ways that real transmissions are. We won’t tell you what it shows. Open its tab and look at the numbers first. Then run the program.</p>
        <Code {...np.npFirst} />
        <h3>What the program does</h3>
        <ol className="steps">
          <li><strong>Import</strong><span><code>import numpy as np</code> loads NumPy. Everyone uses the short name <code>np</code>.</span></li>
          <li><strong>Load</strong><span><code>np.loadtxt</code> reads the file into an <strong>array</strong>, a grid of numbers.</span></li>
          <li><strong>Draw</strong><span><code>show</code> belongs to this page. It paints 0 black and 255 white.</span></li>
        </ol>
        <h3>The shape of an array</h3>
        <p>In Python, you read a file line by line, split each line, and converted every value. Here one call does it all, and the result knows its own <strong>shape</strong>. The number of dimensions is called <code>ndim</code>:</p>
        <Shown {...shown.dims} />
        <p>Look at the brackets. One pair is one dimension, and two pairs are two. Printing the shape is the most useful habit you can have in NumPy, and later in PyTorch.</p>
        <Note is="In machine learning">
          <p>Everything a model sees is an array. A gray picture has the shape (rows, columns), a color picture has (rows, columns, 3), and a table has (examples, features).</p>
        </Note>
      </Topic>

      <Topic of={0} id="vectors">
        <p>The picture is far too dark. To make it brighter, each of its 1,728 numbers has to be multiplied. You know how to do that with a list and a loop. Watch what happens without the loop.</p>
        <Code {...np.npLists} />
        <h3>Vectorized operations</h3>
        <p>With an array, you write the operation once, and NumPy applies it to every value. Code like this is called <strong>vectorized</strong>. It is shorter, it reads like the formula, and there is no index to get wrong.</p>
        <h3>Why arrays are fast</h3>
        <p>A list can hold anything, so Python has to look at each item, find out what it is, and only then calculate. An array holds a single type, packed side by side in memory. NumPy checks the type once and hands the whole block to compiled code. Measure it yourself:</p>
        <Code {...np.npSpeed} />
        <p>The exact times depend on your device, and they change a little from run to run. The difference between the two stays large.</p>
        <Note is="Good practice">
          <p>When you are about to write a loop over an array, stop and look for an operation on the whole array. There nearly always is one.</p>
        </Note>
      </Topic>

      <Topic of={0} id="creating">
        <p>Before a camera is trusted, it takes a picture of something known, such as a strip of even shades. If the strip looks wrong, the camera is at fault. For such a test, you need arrays that you make yourself.</p>
        <Code {...np.npMake} />
        <h3>Ways to create an array</h3>
        <table className="facts">
          <thead><tr><th>You write</th><th>You get</th></tr></thead>
          <tbody>
            <tr><th><code>np.array(list)</code></th><td>An array from a list, or from a list of lists</td></tr>
            <tr><th><code>np.zeros(shape)</code></th><td>All zeros. <code>np.ones</code> gives ones</td></tr>
            <tr><th><code>np.full(shape, value)</code></th><td>The same value everywhere</td></tr>
            <tr><th><code>np.arange(start, stop, step)</code></th><td>A fixed step. The end is left out</td></tr>
            <tr><th><code>np.linspace(start, stop, count)</code></th><td>A fixed count. The end is included</td></tr>
          </tbody>
        </table>
        <Note is="Common mistake">
          <p>A shape with two sizes is a tuple, so it needs its own brackets: <code>np.zeros((2, 3))</code>. Without them, NumPy takes the 3 for a type, and stops with a TypeError.</p>
        </Note>
        <h3>Arrays from other arrays</h3>
        <p>Often you want an array of the same size as one you already have. The functions that end in <code>_like</code> copy its shape and type. And <code>arange</code> with <code>reshape</code> gives a small numbered grid, which is handy for trying things out:</p>
        <Shown {...shown.like} />
        <h3>Exercise</h3>
        <p>Make the test strip for our camera. It should start at the darkest shade and end at the brightest.</p>
        <Code {...np.npScale} />
      </Topic>

      <Topic of={0} id="types">
        <p>Mariner had to save every bit, so it used six of them for each number. Six bits have 64 combinations, which is why the shades run from 0 to 63. On your computer, too, a number takes up a fixed space. That has a consequence you should see once with your own eyes.</p>
        <Code {...np.npTypes} />
        <h3>One type for all values</h3>
        <p>All values of an array share one type, its <strong>dtype</strong>. If you mix whole numbers with decimals, everything becomes decimal. If you mix in text, everything becomes text:</p>
        <Shown {...shown.mixed} />
        <p>The <code>U</code> stands for Unicode, which is text. If a column of numbers has this type, a word is hiding in it somewhere.</p>
        <h3>Common types</h3>
        <table className="facts">
          <thead><tr><th>dtype</th><th>Holds</th><th>Typical use</th></tr></thead>
          <tbody>
            <tr><th><code>uint8</code></th><td>0 to 255, in one byte</td><td>Pictures</td></tr>
            <tr><th><code>int32</code>, <code>int64</code></th><td>Whole numbers</td><td>Counts and labels</td></tr>
            <tr><th><code>float32</code></th><td>Decimals, about 7 digits</td><td>The weights of neural networks</td></tr>
            <tr><th><code>float64</code></th><td>Decimals, about 16 digits</td><td>NumPy’s usual choice for decimals</td></tr>
            <tr><th><code>bool</code></th><td>True or False</td><td>Masks</td></tr>
          </tbody>
        </table>
        <p>For whole numbers, this page uses <code>int32</code>, because Python runs inside your browser. On your own computer you will usually see <code>int64</code>.</p>
        <h3>Converting between types</h3>
        <p><code>astype</code> returns a new array of another type. Going from decimals to whole numbers, it cuts the decimals off and doesn’t round:</p>
        <Shown {...shown.casts} />
        <Note is="Common mistake">
          <p>When a number grows past the limit of its type, it starts again from the other end. This is called <strong>overflow</strong>. NumPy doesn’t stop, because checking every value would cost time. So convert small types with <code>astype(float)</code> before you calculate.</p>
        </Note>
      </Topic>

      <Topic of={0} id="check">
        <p>Before you repair anything, find out exactly what you have received. Write the tools for that yourself.</p>
        <Code {...np.npDescribe} />
        <Code {...np.npBrighter} />
        <Code {...np.npFrame} />
        <p>Now the signal itself. A camera with 64 shades can only send 0 to 63. Check whether it did.</p>
        <Code {...np.npExtremes} />
      </Topic>
    </Doc>
  );
}
