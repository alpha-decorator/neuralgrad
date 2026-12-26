import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Functions", description: "Writing your own Python functions: inputs, defaults, return, scope and imports, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="python" at={3} lead="You have worked out the profit for Monday, Tuesday and Wednesday, and typed the same lines three times. It is time to give them a name.">
      <Topic of={3} id="why">
        <p>Then the price of milk goes up. You change the sum for Monday, change it for Tuesday, and forget Wednesday. From then on your program is wrong, and nothing tells you.</p>
        <p>A <strong>function</strong> is a piece of program with a name. You write it once. When the price of milk changes, there is one place to change.</p>
        <Code {...code.profit} />
        <h3>Anatomy of a function</h3>
        <dl className="points">
          <div><dt><code>def profit(cups):</code></dt><dd>def means “define”. The name comes next, then the input in brackets.</dd></div>
          <div><dt>The indented lines</dt><dd>The recipe. They wait until somebody calls the function.</dd></div>
          <div><dt><code>return</code></dt><dd>The answer that goes back to whoever asked. The function ends here.</dd></div>
          <div><dt><code>profit(42)</code></dt><dd>The call. Inside the function, cups is now 42.</dd></div>
        </dl>
        <h3>Flow of control</h3>
        <p>In <strong>Step by step</strong>, Python runs past the definition at first, without going in. At the call it jumps up into the function, and at <code>return</code> it comes back with an answer.</p>
        <p>Does it look familiar? Input, steps, output: a function is an algorithm with a name. And a trained model is a function too. Features go in, and a prediction comes back.</p>
        <h3>Parameters, arguments and docstrings</h3>
        <p>The name in the brackets of the definition is a <strong>parameter</strong>. The value you pass in the call is an <strong>argument</strong>. A text directly below the <code>def</code> line is a <strong>docstring</strong>. It explains the function to the next reader, and tools can show it:</p>
        <Shown {...shown.terms} />
        <p>A good function does one thing, and its name says which. If you need the word “and” to describe it, it probably wants to be two functions.</p>
      </Topic>

      <Topic of={3} id="inputs">
        <p>Some customers have coffee instead, and some leave a tip. The function needs more inputs, but most of the time it is still tea at 15 rupees and no tip. You don’t want to say so every time.</p>
        <Code {...code.inputs} />
        <h3>Passing arguments</h3>
        <dl className="points">
          <div><dt>By position</dt><dd><code>bill(2, 25)</code> fills the inputs in order: cups, then price.</dd></div>
          <div><dt>By name</dt><dd><code>bill(2, tip=5)</code> skips price and goes straight to tip.</dd></div>
          <div><dt>Not at all</dt><dd>An input with a <strong>default</strong> can be left out. cups has none, so you must always give it.</dd></div>
        </dl>
        <Note is="In machine learning">
          <p>ML libraries have functions with twenty inputs, and sensible defaults for nearly all of them. You name the two you care about, as in <code>train(model, lr=0.01, epochs=10)</code>, and leave the rest alone.</p>
        </Note>
        <h3>Mutable defaults</h3>
        <p>A default is made once, when Python reads the <code>def</code> line, and not afresh on each call. For numbers and text, you never notice. For a list, all the calls share the same one:</p>
        <Shown {...shown.trap} />
        <p>The second call should give only coffee, but the tea is still there. The usual way around it is <code>orders=None</code>, and then, inside the function, <code>if orders is None: orders = []</code>. Remember the rule: never use a list or a dictionary as a default.</p>
      </Topic>

      <Topic of={3} id="return">
        <p>Two helpers work at your stall. Ask the first for today’s takings, and they shout the number across the street. Ask the second, and they hand you a note. You heard both. But only one gave you something you can put in the till.</p>
        <Code {...code.returns} />
        <h3>Returning and printing</h3>
        <p><code>show(10)</code> printed 150 and returned nothing, so <code>a</code> is <code>None</code>. You can’t add it up, compare it or save it. <code>takings(10)</code> printed nothing, and <code>b</code> is a number you can go on working with.</p>
        <Note is="Good practice">
          <p>Let your functions return, and print outside them. The same function can then be used on the screen, in a file, in a chart or inside another function. If a result is mysteriously None, look for a forgotten <code>return</code>.</p>
        </Note>
        <h3>Returning several values</h3>
        <p>A function returns one value, but that value can be a tuple. So in practice you can hand back several results, and unpack them where you call it:</p>
        <Shown {...shown.many} />
        <p><code>return</code> also ends the function at once, wherever it stands. That makes it useful for special cases: deal with an empty list in the first two lines, return, and the rest of the function can rely on having data.</p>
        <h3>Exercise</h3>
        <p>A function with a default, a calculation and a return. The tests call it in several ways.</p>
        <Code {...code.discount} />
      </Topic>

      <Topic of={3} id="scope">
        <p>As your program grows, you will use simple names such as <code>total</code> again and again. What if a function uses a name that already exists outside it? Does it destroy your numbers?</p>
        <Code {...code.scope} />
        <h3>Local scope</h3>
        <p>In <strong>Step by step</strong>, there are two totals for a moment: one outside, and one marked <em>in add_tip</em>. The inner one disappears when the function returns. This is called <strong>scope</strong>: the part of a program where a name is known.</p>
        <h3>Why scope helps</h3>
        <p>You can use somebody else’s function without knowing the names inside it, and they can’t break yours. Everything it needs goes in through the brackets, and everything it gives comes back through <code>return</code>.</p>
        <h3>Name lookup</h3>
        <p>When a function uses a name, Python looks inside the function first. Those names are <strong>local</strong>. If it isn’t there, Python looks in the program around it, where the names are <strong>global</strong>, and at last among its own words, such as <code>print</code>. So a function can read a name from outside:</p>
        <Shown {...shown.legb} />
        <p>The same call gave two different answers. That is hard to follow in a long program, because the brackets don’t show what the function depends on. If a function needs a value, make it a parameter.</p>
      </Topic>

      <Topic of={3} id="import">
        <p>You could write your own function for a square root. But somebody did, decades ago, and it has been tested ever since. Python comes with a large shelf of such code. Each box on the shelf is called a <strong>module</strong>, and <code>import</code> takes it down.</p>
        <Code {...code.imports} />
        <h3>Import styles</h3>
        <dl className="points">
          <div><dt><code>import math</code></dt><dd>Then you write math.sqrt, so everyone can see where it comes from.</dd></div>
          <div><dt><code>from statistics import mean</code></dt><dd>Takes one thing out of the box, and you write just mean.</dd></div>
        </dl>
        <Note is="In machine learning">
          <p>Training a model involves a lot of chance. If you set the seed first, you and a colleague get the same result from the same code. That makes an experiment repeatable. It is also how every reader of this site sees the same points.</p>
          <p>NumPy, Pandas and PyTorch are used in the same way. They aren’t part of Python itself, but once they are installed, one <code>import</code> is all it takes.</p>
        </Note>
        <h3>Aliases and packages</h3>
        <p><code>as</code> gives a module a nickname. You will see <code>import numpy as np</code> and <code>import pandas as pd</code> in almost every ML program. It works with any module:</p>
        <Shown {...shown.alias} />
        <p>Modules that come with Python, such as <code>math</code> and <code>statistics</code>, form the <strong>standard library</strong>. Everything else is a <strong>package</strong> that you install once, usually with <code>pip install numpy</code> in a terminal. After that, importing it looks exactly the same.</p>
        <h3>Exercise</h3>
        <p>You will meet this function again under the name <strong>min-max scaling</strong>. Think about the case where all the numbers are the same.</p>
        <Code {...code.scale} />
      </Topic>

      <Topic of={3} id="check">
        <p><code>print</code> shows a value to a person. <code>return</code> hands it to the rest of the program. Somebody mixed them up here.</p>
        <Code {...code.tipTask} />
        <p>Now write three functions. Each one is tested with several inputs, including awkward ones.</p>
        <Code {...code.changeTask} />
        <Code {...code.meanTask} />
        <Code {...code.dearTask} />
      </Topic>
    </Doc>
  );
}
