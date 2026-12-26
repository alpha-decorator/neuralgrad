import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Errors", description: "How to read Python error messages, find silent mistakes, and use try and except, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="python" at={4} lead="By now you have seen red text more than once. It isn’t a telling-off. It is the most helpful thing Python says.">
      <Topic of={4} id="reading">
        <p>It is late, you are tired, and you type <code>cots</code> instead of <code>cost</code>. Your helper, who never guesses, stops and tells you exactly where they got stuck. Run it, and read what they say.</p>
        <Code {...code.reading} />
        <h3>Reading a traceback</h3>
        <ol className="steps">
          <li><strong>The last line</strong><span>What went wrong: a NameError, and the name it doesn’t know.</span></li>
          <li><strong>The line above</strong><span>The code itself, with marks under the exact spot.</span></li>
          <li><strong>The line number</strong><span>Where to look. The editor marks it for you.</span></li>
        </ol>
        <p>The whole message is called a <strong>traceback</strong>, because it traces the way back to the mistake. If one function called another, you see every call on the way, and the last one is where it stopped.</p>
        <h3>Tracebacks across functions</h3>
        <p>Real programs are full of functions that call each other. Then the traceback shows the whole chain, oldest call first. Here the mistake appears in <code>price</code>, but look at how Python got there:</p>
        <Shown {...shown.stack} />
        <p>Read upward. <code>price</code> stopped, because it has no juice. <code>bill</code> had called it, and line 7 had called <code>bill</code>. The place where the program stops isn’t always the place to repair: nothing is wrong with <code>price</code>. The unusual order came in on line 7.</p>
        <Note is="Good practice">
          <p>Correct the name and run it again. Working programmers do this all day long. The difference between them and a beginner isn’t fewer errors. It is that they read them.</p>
        </Note>
      </Topic>

      <Topic of={4} id="common">
        <p>A handful of errors make up nearly all the ones you will meet. Once you know their names, half the work is done before you have looked at your code.</p>
        <table className="facts">
          <thead><tr><th>Error</th><th>What it says</th><th>What it often is</th></tr></thead>
          <tbody>
            <tr><th>SyntaxError</th><td>I can’t read this</td><td>A missing colon, bracket or quote</td></tr>
            <tr><th>IndentationError</th><td>These spaces don’t fit</td><td>A line that isn’t under its if or for</td></tr>
            <tr><th>NameError</th><td>I don’t know that name</td><td>A typing mistake, or missing quotes</td></tr>
            <tr><th>TypeError</th><td>These don’t go together</td><td>Text plus a number, or a forgotten return</td></tr>
            <tr><th>ValueError</th><td>Right kind, wrong content</td><td><code>int("closed")</code></td></tr>
            <tr><th>IndexError, KeyError</th><td>There is nothing there</td><td>One position too far, or a misspelled key</td></tr>
          </tbody>
        </table>
        <p>Here is a TypeError. Python could guess whether you want to add or to join, but it refuses to. Repair it with an f-string, or with <code>str(cups)</code>.</p>
        <Code {...code.mixing} />
        <h3>Raising exceptions</h3>
        <p>An error isn’t always an accident. When your function gets a value that makes no sense, stopping is better than calculating nonsense. <code>raise</code> does that, with a message in your own words:</p>
        <Shown {...shown.raise} />
        <p>Without the check, the bill would be −30, and you would find out weeks later. Libraries do the same. When NumPy complains about shapes that don’t match, somebody wrote a <code>raise</code> to protect you.</p>
        <h3>Several errors at once</h3>
        <p>Python stops at the first error, so a program with three mistakes shows you one. Don’t try to find them all at once. Repair, run, read, repeat.</p>
        <Code {...code.repair} />
      </Topic>

      <Topic of={4} id="silent">
        <p>An error message is the friendly case. The dangerous mistake is the one that gives you a number. It looks fine, you write it in the books, and it is wrong.</p>
        <Code {...code.silent} />
        <h3>Unit tests</h3>
        <p>If you test a function by hand, you test it once. Write the test down, and it runs every time. This is called a <strong>unit test</strong>: a small input for which you know the answer, compared with what the function gives:</p>
        <Shown {...shown.tests} />
        <p>The exercises on this page work in exactly this way. Good tests include the awkward cases: one item, equal items, zeros, negative numbers, an empty list. Those are where mistakes like to hide.</p>
        <h3>Debugging techniques</h3>
        <dl className="points">
          <div><dt>Use a tiny example</dt><dd>For 40, 50 and 60 you know the answer without a computer. For ten thousand rows, you don’t.</dd></div>
          <div><dt>Look inside</dt><dd>Put a print in the loop, or go through it step by step. Find the first moment when a value isn’t what you expected.</dd></div>
          <div><dt>Ask if it can be true</dt><dd>An average of 20 is lower than every day in the list. That alone gives it away.</dd></div>
          <div><dt>Let the program check itself</dt><dd><code>assert total == 150</code> does nothing if it is true, and stops the program if it isn’t.</dd></div>
        </dl>
        <p>Now repair it, so that it says 50.0. In machine learning, almost every serious mistake is of this kind. The model trains, a score appears, and only somebody who asks “can that be true?” finds the bug.</p>
        <h3>Exercise</h3>
        <p>Find a mistake that gives no message. Try a tiny list that you can work out in your head.</p>
        <Code {...code.openDays} />
      </Topic>

      <Topic of={4} id="try">
        <p>Sometimes your code is right and the world isn’t. You left an entry in the notebook empty, and one empty entry shouldn’t throw away the whole evening’s work. You want Python to try, and to have a plan for when it fails.</p>
        <Code {...code.caught} />
        <h3>How try and except work</h3>
        <p>Python runs the lines under <code>try</code>. If a ValueError happens there, it jumps to <code>except</code> instead of stopping. If nothing goes wrong, <code>except</code> is skipped.</p>
        <h3>Handling errors responsibly</h3>
        <dl className="points">
          <div><dt>Name the error</dt><dd>A bare <code>except:</code> catches everything, even your typing mistakes, and hides them from you.</dd></div>
          <div><dt>Say what you skipped</dt><dd>If it happens once, fine. If it happens to half your data, you want to know.</dd></div>
        </dl>
        <h3>else and finally</h3>
        <p><code>try</code> can have two more parts. <code>else</code> runs only if there was no error, and <code>finally</code> runs in every case. Keep the <code>try</code> part short, with only the line that may fail, and put the rest in <code>else</code>:</p>
        <Shown {...shown.final} />
        <p><code>as error</code> gives the error a name, so that you can show its message. An error is a value like any other, with a type and a text.</p>
        <h3>Exercise</h3>
        <p>Some bad entries raise an error, and one kind doesn’t. Your function has to deal with both.</p>
        <Code {...code.tally} />
      </Topic>

      <Topic of={4} id="check">
        <p>Some mistakes stop the program. Others give a wrong answer with a straight face. This function has one of each.</p>
        <Code {...code.costTask} />
        <p>Three more programs from somebody who was in a hurry. Repair them.</p>
        <Code {...code.brokenTask} />
        <Code {...code.safeTask} />
        <Code {...code.offTask} />
      </Topic>
    </Doc>
  );
}
