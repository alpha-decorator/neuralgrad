import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Decisions and loops", description: "Conditions, if and else, for loops and while loops in Python, step by step, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="python" at={2} lead="So far, every line ran once, whatever happened. A useful program looks at the situation first, and repeats itself so that you don’t have to.">
      <Topic of={2} id="truth">
        <p>Each evening you ask yourself the same thing: was it a good day? Before Python can act on the answer, it has to be able to ask the question. A question with a yes or no answer gives a <strong>bool</strong>: <code>True</code> or <code>False</code>.</p>
        <Code {...code.truth} />
        <h3>Comparison operators</h3>
        <table className="facts">
          <thead><tr><th>You write</th><th>It asks</th></tr></thead>
          <tbody>
            <tr><th><code>a == b</code></th><td>Are they equal? Two signs, because one sign gives a name.</td></tr>
            <tr><th><code>a != b</code></th><td>Are they different?</td></tr>
            <tr><th><code>a &gt; b</code>, <code>a &lt; b</code></th><td>Is it more? Is it less?</td></tr>
            <tr><th><code>a &gt;= b</code>, <code>a &lt;= b</code></th><td>Is it at least this? At most this?</td></tr>
          </tbody>
        </table>
        <h3>Logical operators</h3>
        <dl className="points">
          <div><dt><code>and</code></dt><dd>True only if both sides are true.</dd></div>
          <div><dt><code>or</code></dt><dd>True if at least one side is true.</dd></div>
          <div><dt><code>not</code></dt><dd>Turns the answer around.</dd></div>
        </dl>
        <h3>Short-circuit evaluation</h3>
        <p>With <code>and</code>, one false side is enough to decide. So Python looks at the left side first, and when that is false, it never looks at the right one. This is called <strong>short-circuit evaluation</strong>, and it lets you put a guard in front of a risky question:</p>
        <Shown {...shown.short} />
        <p>Dividing by 0 would be an error, but Python never gets that far. Turn the two sides around, and the program stops. <code>or</code> works the same way, and stops at the first side that is true. In a longer question, <code>not</code> comes first, then <code>and</code>, then <code>or</code>. When in doubt, use brackets.</p>
      </Topic>

      <Topic of={2} id="if">
        <p>Now let the program do something with the answer. On a great day it should say so. On a normal day, something else. Exactly one of these should happen, never two.</p>
        <Code {...code.branch} />
        <h3>How a branch is chosen</h3>
        <p>Python tries the questions from top to bottom. At the first one that is true, it runs the lines below it and skips the rest. <code>elif</code> is short for “else if”. <code>else</code> catches everything that is left.</p>
        <h3>Indentation</h3>
        <p>Those four spaces aren’t decoration. They tell Python which lines belong to the <code>if</code>. The colon at the end of the line announces them. In the editor, press Enter after a colon and the indent appears by itself.</p>
        <Note is="Common mistake">
          <p>Yes. Change <code>cups</code> to 75, and swap the two questions so that <code>cups &gt;= 30</code> comes first. Now a great day is called normal, because 75 is also at least 30. Put the strictest question first.</p>
        </Note>
        <h3>Truthy and falsy values</h3>
        <p>After <code>if</code> you can put any value, not only a comparison. Zero, an empty string, an empty list and None count as False. Everything else counts as True:</p>
        <Shown {...shown.truthy} />
        <p><code>if orders:</code> is the usual way to ask “is there anything in this list?”. Be careful with numbers: a day with 0 cups is a real value, and <code>if cups:</code> treats it like nothing at all. There, write what you mean: <code>if cups is not None:</code>.</p>
      </Topic>

      <Topic of={2} id="for">
        <p>You have a list of takings, and you want one line for each day. Writing <code>print</code> 365 times isn’t programming. It is the notebook again.</p>
        <p>A <strong>for loop</strong> takes the items one at a time. On each turn, it gives the next one the name you chose, and runs the indented lines.</p>
        <Code {...code.loop} />
        <h3>The loop variable</h3>
        <p>Use <strong>Step by step</strong> and keep an eye on <code>amount</code>. It is 630, then 540, then 720. The same line of code does three different things, because the name means something new on every turn.</p>
        <h3>range and zip</h3>
        <p>When you need numbers instead of items, <code>range</code> makes them. And when two lists belong together, <code>zip</code> gives you one item from each.</p>
        <Code {...code.range} />
        <h3>Counting with enumerate</h3>
        <p>Anything a for loop can walk through is called an <strong>iterable</strong>: a list, a string, a dictionary, a range, a file. Sometimes you need each item together with its position. <code>enumerate</code> gives you both:</p>
        <Shown {...shown.enum} />
        <p>Each turn gives a pair, and the two names before <code>in</code> unpack it, just as <code>zip</code> did above. Many beginners write <code>for i in range(len(days))</code> and then <code>days[i]</code>. It works, but <code>enumerate</code> says the same thing more clearly.</p>
      </Topic>

      <Topic of={2} id="gather">
        <p>Printing each day is nice, but what you want to know is the total. The loop must carry something with it from turn to turn, like a jar you drop coins into.</p>
        <Code {...code.gather} />
        <h3>The accumulator pattern</h3>
        <ol className="steps">
          <li><strong>Start empty</strong><span>A total of 0, or an empty list, before the loop.</span></li>
          <li><strong>Add a little</strong><span>On every turn, inside the loop.</span></li>
          <li><strong>Use it</strong><span>After the loop, when it is complete.</span></li>
        </ol>
        <p>You will write this more often than anything else. <code>total = total + amount</code> reads strangely if = means “equals”. It means: work out the right side, then give the result the old name. The short form is <code>total += amount</code>.</p>
        <h3>Looping over a dictionary</h3>
        <p><code>for item, price in menu.items():</code> gives you the key and the value together.</p>
        <p>Python also has <code>sum()</code>, so you didn’t have to write this one. But no ready-made function knows what a good day is for you. That part is yours.</p>
        <h3>Exercise</h3>
        <p>Python has max(), but writing it once yourself shows you how every search for “the best so far” works, in training too.</p>
        <Code {...code.highest} />
      </Topic>

      <Topic of={2} id="comprehensions">
        <p>Your notebook holds cups, and you need rupees. Or you want only the busy days. Each time, you would write an empty list, a loop and an <code>append</code>. Making a new list out of an old one is so common that Python has a form of its own for it.</p>
        <Code {...code.compact} />
        <h3>List comprehension syntax</h3>
        <p>A <strong>list comprehension</strong> fits the loop, the condition and the append into one line, between square brackets:</p>
        <dl className="points">
          <div><dt><code>c * 15</code></dt><dd>What goes into the new list. It comes first.</dd></div>
          <div><dt><code>for c in cups</code></dt><dd>Where the items come from, as in any for loop.</dd></div>
          <div><dt><code>if c &gt; 40</code></dt><dd>Which items to keep. Leave it out to keep them all.</dd></div>
        </dl>
        <p>The same on a list of takings:</p>
        <Shown {...shown.comp} />
        <p>Read it aloud: “amount, for each amount in takings, if it is above 600”. The old list stays as it was.</p>
        <h3>Dictionary comprehensions</h3>
        <p>With curly brackets, and a key and a value in front, you get a dictionary. Here, every price goes up by 5:</p>
        <Shown {...shown.compDict} />
        <Note is="Good practice">
          <p>Use a comprehension when it fits on one line and you can read it aloud. For anything longer, the ordinary loop is easier to understand.</p>
        </Note>
        <Note is="In machine learning">
          <p>You will meet this form in almost every project, because data is a long list that has to be changed item by item: <code>[len(text) for text in texts]</code> measures every text in a dataset.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Orders typed on a phone are rarely tidy. Clean the whole list in one line.</p>
        <Code {...code.compactTask} />
      </Topic>

      <Topic of={2} id="while">
        <p>With a <code>for</code> loop, you know what you are walking through. But how many cups can you make from a liter of milk? You keep pouring until there isn’t enough left. You don’t count first. You check each time.</p>
        <Code {...code.milk} />
        <Note is="Common mistake">
          <p>Delete the line <code>milk = milk - 150</code> and run it. The milk never runs out, so the test stays true forever. Press <strong>Stop</strong>, or wait ten seconds. This happens to everyone, and it does no harm.</p>
        </Note>
        <h3>break and continue</h3>
        <p>Two words change the course of any loop. <code>continue</code> ends this turn and goes on with the next. <code>break</code> ends the whole loop at once. Suppose 0 means “closed”, and −1 marks the end of the notes:</p>
        <Shown {...shown.leave} />
        <p>The 60 is never reached. Training uses the same trick, called <strong>early stopping</strong>: when a model no longer gets better, <code>break</code> saves the remaining hours.</p>
        <h3>A training loop</h3>
        <p>In Section 1, training went like this: guess, measure, adjust, repeat. Now you can read it as code. The program knows that 42 cups brought in 630 rupees, but not the price of a cup.</p>
        <Code {...code.learn} />
        <h3>The learning rate</h3>
        <p>That is a training loop. It uses nothing but a variable, a sum and a <code>for</code>. A large language model is trained by a loop of the same shape, with billions of numbers instead of one <code>price</code>.</p>
        <p>Change 0.01 to 0.001, and it learns too slowly. Change it to 0.05, and it jumps over the answer and gets worse with every step. That number is called the <strong>learning rate</strong>.</p>
        <h3>Exercise</h3>
        <p>This one is harder than it looks. Go through the list with your finger first, and notice what you have to remember.</p>
        <Code {...code.streak} />
      </Topic>

      <Topic of={2} id="check">
        <p>Which loop fits? If you know what you go through before you start, use <code>for</code>. If you only know when to stop, use <code>while</code>. Here you only know when to stop.</p>
        <Code {...code.saveTask} />
        <p>In the next three, you know what you go through:</p>
        <Code {...code.aboveTask} />
        <Code {...code.labelTask} />
        <Code {...code.billTask} />
      </Topic>
    </Doc>
  );
}
