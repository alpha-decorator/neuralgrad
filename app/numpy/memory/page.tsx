import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Strides, Windows } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: Memory and speed", description: "Strides, views and copies, in-place operations, number types and fast code in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={1} lead="Before you search the night for something faint, you have to trust your tools. Three things can spoil the search without a word: a changed original, a number that wraps around, and a program that takes hours.">
      <Topic of={1} id="bytes">
        <p>You think of a picture as a grid. The memory of a computer has no grid. It is one long row of places, each with a number, like the houses in a very long street. Each place holds one <strong>byte</strong>. So how does NumPy store rows and columns in it?</p>
        <Code {...nd.ndBytes} />
        <h3>One row of bytes</h3>
        <p>NumPy writes row after row, without a gap. Beside the numbers, it keeps a short note: the type, the shape, and the <strong>strides</strong>. A stride says how many bytes to jump for the next value along an axis.</p>
        <Strides />
        <h3>Finding a value</h3>
        <p>With the strides, NumPy works out where any value lies, counted in bytes from the beginning of the array. This is its <strong>address</strong>, and NumPy never has to search:</p>
        <Eq of={String.raw`\text{address} = r \cdot s_0 + c \cdot s_1`} where={[["$r, c$", "The row and the column that you want."], ["$s_0$", "The first stride: the bytes from one row to the next, here 6."], ["$s_1$", "The second stride: the bytes from one column to the next, here 2."]]} />
        <p>By hand, for row 1 and column 2: 1 · 6 + 2 · 2 = 10. The value 5 lies 10 bytes after the beginning. It is the sixth number, and five numbers of 2 bytes stand before it.</p>
        <h3>A transpose moves nothing</h3>
        <p>You printed the strides of <code>a.T</code>, and they were swapped: (2, 6). That is the whole transpose. Not a single number has moved. NumPy only reads the same memory with other jumps. This is why a transpose takes no time, even for a huge array.</p>
        <Note is="In machine learning">
          <p>PyTorch stores its tensors in the same way, and they have a <code>stride()</code> too. If you ever read the error “view size is not compatible with input tensor’s size and stride”, you will know what it is about.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndOffset} />
      </Topic>

      <Topic of={1} id="views">
        <p>In the first level, you learned that a slice is a view: a window onto the same numbers. Now you can say why. If the wanted numbers lie at regular distances, new strides are enough, and there is nothing to copy.</p>
        <Code {...nd.ndLook} />
        <h3>A slice is a new set of jumps</h3>
        <p>Take every second column. The numbers stay where they are. Only the jump to the next column becomes twice as long, 4 bytes instead of 2:</p>
        <Shown {...shown.jump} />
        <h3>Which operation does what</h3>
        <table className="facts">
          <thead><tr><th>You write</th><th>You get</th><th>Why</th></tr></thead>
          <tbody>
            <tr><th><code>a[2:5]</code>, <code>a[:, ::2]</code>, <code>a[1]</code></th><td>A view</td><td>Regular jumps</td></tr>
            <tr><th><code>a.T</code>, <code>a[:, None]</code></th><td>A view</td><td>The same numbers, read in another way</td></tr>
            <tr><th><code>a.reshape(…)</code></th><td>Usually a view</td><td>A copy only where new strides can’t describe the result, for example after a transpose</td></tr>
            <tr><th><code>a[a &gt; 5]</code>, <code>a[[0, 2]]</code></th><td>A copy</td><td>The positions follow no rule</td></tr>
            <tr><th><code>a + 1</code>, <code>a.astype(int)</code>, <code>a.copy()</code></th><td>A copy</td><td>New numbers need a new place</td></tr>
          </tbody>
        </table>
        <Note is="Good practice">
          <p>You don’t have to know the table by heart. <code>np.shares_memory(a, b)</code> answers the question. If a function changes an array that it was given, and the caller still needs the old one, begin with <code>.copy()</code>.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndTidy} />
      </Topic>

      <Topic of={1} id="place">
        <p>Suppose you write a small function that makes a picture brighter, to see more. You draw the result, and it looks good. An hour later, all your measurements are too high by 10. Nobody touched the original. Or did somebody?</p>
        <Code {...nd.ndPlace} />
        <h3>+= and +</h3>
        <dl className="points">
          <div><dt><code>a = a + 1</code></dt><dd>Works out new numbers, stores them in a new array, and then gives this array the name <code>a</code>. The old one stays as it was.</dd></div>
          <div><dt><code>a += 1</code></dt><dd>Writes the new numbers over the old ones, in the same memory. Every name and every view of this memory sees the change.</dd></div>
        </dl>
        <p>The second way is called <strong>in place</strong>. The same goes for <code>a[…] = …</code>, for <code>*=</code> and <code>-=</code>, and for methods such as <code>a.sort()</code>.</p>
        <h3>Why anybody wants this</h3>
        <p>Memory. For <code>total = total + picture</code>, NumPy makes a new array in each round, and throws the old one away. If the array takes a gigabyte, it needs a second gigabyte for a moment. Behind every operation is a function, for plus it is <code>np.add</code>, and all of them take an array for the result, <code>out</code>:</p>
        <Shown {...shown.out} />
        <h3>In place keeps the type</h3>
        <p>The memory is already there, so its type can’t change. Decimals don’t fit into an array of whole numbers, and NumPy refuses. The last line of the message names both types:</p>
        <Shown {...shown.cast} />
        <h3>Exercise</h3>
        <p>This time, the function is supposed to change the array of the caller. A function that does this should return nothing, so that nobody expects a new array.</p>
        <Code {...nd.ndCap} />
      </Topic>

      <Topic of={1} id="small">
        <p>If something changes in the sky, the simplest way to find it is to subtract one picture from the next. What stays the same becomes 0. The film is stored as uint8, because the camera delivers whole numbers from 0 to 255. Try the subtraction with two points first.</p>
        <Code {...nd.ndWrap} />
        <h3>The limits of a type</h3>
        <p>In the first level, 315 became 59, because it was too large. The same happens at the lower end. A type for whole numbers is like a round counter: below the smallest value, it goes on with the largest. <code>np.iinfo</code> tells you the limits:</p>
        <Shown {...shown.limits} />
        <p>As uint8, the film takes 30,720 bytes. As float64, it takes eight times as many. For a small film, this doesn’t matter. For a million pictures, it decides whether they fit into the memory.</p>
        <h3>Decimals have limits too</h3>
        <p>float32 takes 4 bytes and keeps about 7 digits. If you add 1 to a number with 8 digits, it may get lost:</p>
        <Shown {...shown.precise} />
        <table className="facts">
          <thead><tr><th>Type</th><th>Bytes</th><th>Holds</th><th>Use it for</th></tr></thead>
          <tbody>
            <tr><th>uint8</th><td>1</td><td>0 to 255</td><td>Storing pictures, not calculating</td></tr>
            <tr><th>int64</th><td>8</td><td>Whole numbers with up to 18 digits</td><td>Counting, positions</td></tr>
            <tr><th>float32</th><td>4</td><td>About 7 digits</td><td>Neural networks</td></tr>
            <tr><th>float64</th><td>8</td><td>About 16 digits</td><td>Everything else, and NumPy’s default</td></tr>
          </tbody>
        </table>
        <Note is="In machine learning">
          <p>Networks use float32, and often types with only 2 bytes. The weights are never exact anyway, and half the memory means that a model of twice the size fits into the same graphics card, the chip on which networks are trained.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndDiff} />
      </Topic>

      <Topic of={1} id="speed">
        <p>You want to know the sum of every 1000 neighbors in a long row of measurements. The first idea is a loop that adds up 1000 numbers, moves on by one, and adds up 1000 numbers again. 999 of them are the same as before.</p>
        <Code {...nd.ndFast} />
        <h3>Do the work once</h3>
        <p>The second way needs no loop. <code>np.cumsum</code> gives the running total: after each value, the sum of everything so far. The sum of a piece is then the total at its end minus the total before its beginning:</p>
        <Eq of={String.raw`a_i + \dots + a_{j-1} = T_j - T_i`} where={[["$a_i$", "The value at position i, the first of the piece."], ["$T_j$", "The total of all the values before position j."], ["$T_i$", "The total of all the values before position i."]]} />
        <Shown {...shown.running} />
        <p>By hand: 1 + 4 + 1 = 6, and 9 − 3 = 6. The 0 at the beginning is the total before the first value. Without it, the first piece would have nothing to subtract.</p>
        <h3>Four rules for fast code</h3>
        <ol className="steps">
          <li><strong>Measure</strong><span>Put <code>time.perf_counter()</code> around the parts. Usually one of them takes nearly all the time. Improve only this one.</span></li>
          <li><strong>Let NumPy loop</strong><span>A loop over single values in Python is often a hundred times slower than an operation on the whole array.</span></li>
          <li><strong>Don’t repeat work</strong><span>Whatever stays the same in each round belongs before the loop.</span></li>
          <li><strong>Compare</strong><span>Keep the slow version, and check that both give the same result. Decimals are rounded a little differently on each way, so <code>==</code> is too strict for them. <code>np.allclose(slow, fast)</code> allows a tiny difference.</span></li>
        </ol>
        <Note is="Good practice">
          <p>A loop over 40 pictures, with NumPy inside, is perfectly fine. Only a loop over every single point is slow. First write the program so that it is clear, and then make it fast where you need it.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndRunning} />
      </Topic>

      <Topic of={1} id="windows">
        <p>A speck of dust on the camera is one bright point, all alone. A star is a little wider, because its light spreads. To tell them apart, you have to look at a point together with its neighbors. This is a question about <strong>windows</strong>.</p>
        <Code {...nd.ndWindow} />
        <h3>All the windows at once</h3>
        <Windows />
        <p><code>sliding_window_view</code> lies in a part of NumPy that isn’t loaded under the name np, so the program fetches it with a line of its own. It doesn’t copy anything. It uses the strides once more: the next window begins one value later, and so does the next value inside a window. The 9 stands in memory only once, although you see it three times.</p>
        <p>The number of windows follows from the place that they need:</p>
        <Eq of={String.raw`m = n - k + 1`} where={[["$m$", "How many windows there are, here 6 − 3 + 1 = 4."], ["$n$", "How many values the row has, here 6."], ["$k$", "How wide the window is, here 3."]]} />
        <h3>Windows on a picture</h3>
        <p>On a picture, the window is a small square, and it slides down and to the right. The result has four dimensions. The first two say where the window is, and the last two are the points inside it:</p>
        <Shown {...shown.grid} />
        <p>24 − 3 + 1 = 22 places down, and 32 − 3 + 1 = 30 places to the right. If you take the median over the last two axes, each window becomes one number.</p>
        <Note is="Common mistake">
          <p>The windows share their memory, so you can only read them. If you need to change one, copy it first. And before you use this function on large data, remember that a calculation over all windows still does all the work, window by window.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndMedian} />
      </Topic>

      <Topic of={1} id="check">
        <p>To make a picture smaller, you can turn each block of 2 by 2 points into one: their mean. With what you know about memory, you can do it without a loop. The trick is to split each axis into two: which block, and where in the block.</p>
        <Shown {...shown.blocks} />
        <p>Read the shape (2, 2, 2, 2) as: 2 rows of blocks, 2 rows in each block, 2 columns of blocks, 2 columns in each block. The axes 1 and 3 are the inside of a block, and they disappear. Check the first number: (0 + 1 + 4 + 5) / 4 = 2.5.</p>
        <Code {...nd.ndHalf} />
        <Note is="In machine learning">
          <p>This is average pooling. Networks for pictures use it to make the picture smaller from layer to layer.</p>
        </Note>
      </Topic>
    </Doc>
  );
}
