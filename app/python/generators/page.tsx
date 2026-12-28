import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Paused, Wrapped } from "@/components/diagrams/python";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Generators and decorators", description: "Iterators, yield, batches, closures, decorators and context managers, step by step, with programs that show when each line runs." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={6} lead="A whole season has been written down, order by order. The file has grown so long that the old laptop at the Station can’t load it any more.">
      <Topic of={6} id="iterators">
        <p>Your program reads all orders into a list, and then goes through the list. But at any moment, it looks at only one order. Why must all the others be in memory at the same time? To find another way, look at what a <code>for</code> loop really does.</p>
        <Code {...deep.dpIter} />
        <h3>What for does behind the scenes</h3>
        <ol className="steps">
          <li><strong>iter</strong><p>The loop asks the collection for an <strong>iterator</strong>, a kind of bookmark.</p></li>
          <li><strong>next</strong><p>It fetches one value from it, runs the indented lines, and fetches the next one.</p></li>
          <li><strong>The end</strong><p>When there is nothing left, <code>next</code> raises <code>StopIteration</code>, and the loop ends quietly.</p></li>
        </ol>
        <p>Written by hand, the loop <code>for c in cups: print(c)</code> looks like this:</p>
        <Shown {...shown.byHand} />
        <h3>Iterable and iterator</h3>
        <p>A list is <strong>iterable</strong>: you can go through it as often as you like. Each time, <code>iter</code> makes a new bookmark at the beginning. The <strong>iterator</strong> is the bookmark. It moves only forward, and it is used up at the end.</p>
        <p>The important point: a <code>for</code> loop needs only somebody who hands out the next value. There doesn’t have to be a list behind it.</p>
      </Topic>

      <Topic of={6} id="generators">
        <p>So you need something that makes the next value only when somebody asks for it. Think of a cook who makes tea for one guest at a time, instead of filling a hundred cups in the morning. An ordinary function can’t do that: after <code>return</code>, it is over, and all its values are forgotten.</p>
        <Code {...deep.dpYield} />
        <h3>yield</h3>
        <p><code>yield</code> hands out a value, as <code>return</code> does. But the function isn’t over. It <em>pauses</em> at this line, and keeps all its names. At the next <code>next</code>, it goes on with the line below.</p>
        <Paused />
        <p>A function with <code>yield</code> in it is a <strong>generator function</strong>. Calling it runs no line at all. You get a <strong>generator</strong>, which is ready to start. That is why “made” appears before “begin”. And “end” never appears here, because nobody asked for a third value.</p>
        <h3>Used up</h3>
        <p>Usually, you don’t write <code>next</code> yourself. You go through a generator with <code>for</code>, or hand it to <code>sum</code> or <code>list</code>. But it works only once:</p>
        <Shown {...shown.once} />
        <Note is="Common mistake">
          <p>The second sum is 0, and there is no error. If you need the values twice, store them with <code>list(…)</code>, or make a new generator.</p>
        </Note>
        <h3>__iter__: a class that starts anew</h3>
        <p>A list can be gone through again and again, because each loop asks it for a new iterator. Your own class can do the same. Python asks for the iterator by calling the special method <code>__iter__</code>. If there is a <code>yield</code> in it, every loop gets a new generator:</p>
        <Shown {...shown.anew} />
        <h3>Exercise</h3>
        <Code {...deep.dtRunning} />
      </Topic>

      <Topic of={6} id="batches">
        <p>The season is too long to be read as a whole. One order at a time is slow, though, because each step costs a little time of its own. The usual answer lies in the middle: take small groups. A model learns in the same way. It looks at 32 examples, improves a little, and takes the next 32.</p>
        <Code {...deep.dpBatches} />
        <h3>Batches</h3>
        <p>The loop jumps from start to start: 0, 2, 4. At each of them, a slice cuts out one group, called a <strong>batch</strong>. Only one of them exists at a time.</p>
        <h3>A chain of generators</h3>
        <p>A generator can take its values from another one. Watch the order of the output in this example. The first number goes all the way through before the second one is even read:</p>
        <Shown {...shown.pipe} />
        <p>Such a chain is a <strong>pipeline</strong>. Each step does one small job, and at no time is there more than one value on the way. With a file of a billion lines, it works in the same way.</p>
        <h3>yield from</h3>
        <p>If a generator should hand on everything from another collection, <code>yield from</code> saves the inner loop:</p>
        <Shown {...shown.from} />
        <Note is="In machine learning">
          <p>The texts and pictures from which a large model learns are far too many for the memory of one computer. They are read, cleaned and cut into batches by a chain of this kind.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtWindows} />
      </Topic>

      <Topic of={6} id="closures">
        <p>A generator remembers its names while it is paused. There is a second way for a function to remember something. The three stands add different tips to a bill: 10 percent here, 50 percent there on the day of the festival. You would like a function for each of them, without writing it several times.</p>
        <Code {...deep.dpClosure} />
        <h3>A function inside a function</h3>
        <p><code>add_tip</code> defines a function and returns it, without calling it. The inner function uses <code>percent</code>, a name of the outer one. So Python keeps this name alive, as long as the inner function exists. The two together are called a <strong>closure</strong>.</p>
        <p>In <strong>Step by step</strong>, follow the call <code>small(200)</code>. It jumps into <code>bill</code>, although <code>add_tip</code> ended long ago.</p>
        <h3>nonlocal</h3>
        <p>The inner function can read the outer names. If it wants to give one of them a new value, it has to say so. Otherwise Python treats it as a new local name, as in every function. Here, <code>count + 1</code> would then ask for a local count that has no value yet, and stop with an UnboundLocalError.</p>
        <Shown {...shown.counter} />
        <p>Each call of <code>counter</code> has its own <code>count</code>. The Station is at 2, and the Park at 1.</p>
        <h3>Closure or object?</h3>
        <p>Does this remind you of <code>__call__</code>? Both are functions with a memory. If there is one thing to remember and one thing to do, a closure is shorter. As soon as you want to look at the settings or change them, write a class.</p>
      </Topic>

      <Topic of={6} id="decorators">
        <p>The program is slow in the evening, and you want to know which function takes so long. You could write a stopwatch into each of them, at the top and at the bottom. That would be the same four lines in twenty functions, and you would have to remove them again afterward. Could you put something <em>around</em> a function instead, without touching it?</p>
        <Code {...deep.dpDecorator} />
        <h3>What the @ means</h3>
        <p><code>loud</code> is a function that takes a function and returns another one, the <strong>wrapper</strong>. The line <code>@loud</code> above <code>def bill</code> is short for this:</p>
        <p><code>bill = loud(bill)</code></p>
        <p>From then on, the name <code>bill</code> belongs to the wrapper. The original function still exists, but only the wrapper knows it. It is a closure, and <code>function</code> is the name it remembers.</p>
        <Wrapped />
        <h3>The three parts of a wrapper</h3>
        <dl className="points">
          <div><dt><code>*args, **kwargs</code></dt><dd>Accept everything, and hand it on unchanged. So the decorator fits any function.</dd></div>
          <div><dt><code>result = function(…)</code></dt><dd>Call the original. You can do something before and after it.</dd></div>
          <div><dt><code>return result</code></dt><dd>Hand the result back. If it is missing, every decorated function gives None.</dd></div>
        </dl>
        <h3>The stopwatch</h3>
        <p>A wrapper has a name of its own, and hides that of the original. <code>wraps</code>, a decorator from Python itself, copies the name and the docstring. Here is the complete stopwatch:</p>
        <Shown {...shown.timed} />
        <p>In the last line, <code>__name__</code> is the name of the function, and <code>__doc__</code> its docstring. Without <code>wraps</code>, they would be “wrapper” and None. The seconds are 0.0, because adding three numbers takes far less than a tenth of a second.</p>
        <h3>Decorators with arguments</h3>
        <p>Sometimes you see brackets behind the name, as in <code>@repeat(3)</code>. Then there is one more layer. <code>repeat(3)</code> is called first, and returns the actual decorator:</p>
        <Shown {...shown.layers} />
        <Note is="In machine learning">
          <p>Above functions that only use a model, you will see <code>@torch.no_grad()</code>. It tells PyTorch that no gradients are needed here, which saves time and memory.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtFloor} />
      </Topic>

      <Topic of={6} id="context">
        <p>In the evening, somebody unlocks the till, counts the money, and locks it again. One day, the phone rings during the counting, and the till stays open all night. Some things always come in pairs: open and close, start and stop. You want the second one to happen, whatever comes between them.</p>
        <Code {...deep.dpContext} />
        <h3>The two methods behind with</h3>
        <p>You know <code>with open(…) as file</code>. The file is closed at the end, even after an error. Every object with these two methods can do the same:</p>
        <dl className="points">
          <div><dt><code>__enter__</code></dt><dd>Runs at the start. What it returns gets the name after <code>as</code>.</dd></div>
          <div><dt><code>__exit__</code></dt><dd>Runs at the end, in any case. If there was an error, it receives the kind, the error and the place. Otherwise, all three are None.</dd></div>
        </dl>
        <p>An error goes on after <code>__exit__</code>, unless this method returns True. That is rarely a good idea, because it hides the problem.</p>
        <h3>With a generator</h3>
        <p>There is a short form that uses two things from this lesson. A generator pauses at <code>yield</code>, and during this pause, the block runs. The decorator <code>contextmanager</code> does the rest:</p>
        <Shown {...shown.manager} />
        <p>The <code>try</code> and <code>finally</code> are needed here. Without them, an error in the block would end the generator, and the till would stay unlocked.</p>
      </Topic>

      <Topic of={6} id="check">
        <p>The first task is short, but it needs all of the last step: an object with a start and an end, and an error that stops only sometimes.</p>
        <Code {...deep.dtIgnore} />
        <p>The second joins two tools. Think about which one hands out values, and which one goes around a function.</p>
        <Code {...deep.dtFirst} />
      </Topic>
    </Doc>
  );
}
