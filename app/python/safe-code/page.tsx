import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { deep } from "@/lib/python-deep-code";
import { listed, shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Safe code", description: "Raising errors, your own exceptions, type hints and tests: Python programs that other people can rely on." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={5} lead="On Monday, Ravi, Asha and Meera get the new program. You won’t be there when they type something wrong. The program has to speak for you.">
      <Topic of={5} id="raise">
        <p>Suppose somebody sells 30 cups, although only 10 are left. The program calculates 10 − 30, and stores −20. Nothing happens. Three days later, the order for milk is wrong, and nobody knows why. The mistake was made on Monday, and it was noticed on Thursday.</p>
        <p>A good program stops on Monday.</p>
        <Code {...deep.dpRaise} />
        <h3>What raise does</h3>
        <ol className="steps">
          <li><strong>Stop</strong><p>The function ends at once. No further line runs.</p></li>
          <li><strong>Travel</strong><p>The error goes to the line that called the function, then to the one that called that, and so on.</p></li>
          <li><strong>Arrive</strong><p>The first <code>except</code> that fits catches it. If there is none, the program ends with a traceback.</p></li>
        </ol>
        <h3>A good message</h3>
        <p>“Invalid input” helps nobody. Name the value you got, and say what you expected: <em>cups must be above 0, not −3</em>. The person who reads it is in a hurry, and can’t see your code.</p>
        <h3>raise or return None?</h3>
        <p>In earlier exercises, some functions returned None or False if something wasn’t possible. That is right for something ordinary, such as a search without a result. If the caller has made a mistake, raise an error. A None is often overlooked, and an error is not.</p>
        <h3>Your own errors</h3>
        <p>A <code>ValueError</code> can mean many things. If the caller should react to one certain problem, give it a class of its own. You know how: errors are classes, and yours inherits from <code>Exception</code>.</p>
        <Code {...deep.dpOwn} />
        <p>Inside the class stands only a docstring. Everything else comes from the parent. With <code>except SoldOut</code>, you catch this one problem, and a typing mistake elsewhere is still reported.</p>
        <h3>Passing an error on</h3>
        <p>Sometimes a function wants to notice an error, but leave the decision to its caller. <code>raise</code> alone, inside <code>except</code>, sends the same error on. And <code>finally</code> runs in any case:</p>
        <Shown {...shown.whole} />
        <Note is="Common mistake">
          <p><code>except:</code> without a kind of error, followed by <code>pass</code>, makes every problem invisible, even a misspelled name. Catch only what you expect.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtStock} />
      </Topic>

      <Topic of={5} id="hints">
        <p>Dev wants to use your function <code>average</code>. Does it want a list, or a dictionary? Is the result a number or a text? Dev has to read the whole function to find out. A short note in the first line would answer both questions.</p>
        <Code {...deep.dpHints} />
        <h3>How to read hints</h3>
        <dl className="points">
          <div><dt><code>digits: int</code></dt><dd>This parameter should be a whole number. A default stands after the type, as in <code>digits: int = 1</code>.</dd></div>
          <div><dt><code>cups: list[int]</code></dt><dd>A list whose items are whole numbers.</dd></div>
          <div><dt><code>dict[str, int]</code></dt><dd>A dictionary: the keys are texts, and the values whole numbers.</dd></div>
          <div><dt><code>-&gt; float</code></dt><dd>What the function gives back. A function that only prints has <code>-&gt; None</code>.</dd></div>
        </dl>
        <p>You can use your own classes as well: <code>def best(stands: list[Stand]) -&gt; Stand</code>. If two types are possible, write a vertical line between them:</p>
        <Shown {...shown.optional} />
        <p><code>int | None</code> is a useful warning. It says: this function may give you nothing, so check it.</p>
        <h3>Who reads them?</h3>
        <p>While the program runs, nobody. Python stores the hints in <code>__annotations__</code>, as the last line of the example shows, and doesn’t look at them again. But your editor reads them, and suggests the right methods. And a <strong>type checker</strong>, such as mypy, goes through the whole program without running it, and finds contradictions.</p>
        <h3>Docstrings</h3>
        <p>A hint says of which type a value is. What it means belongs in the docstring: the mean of the cups, rounded. Together they are enough to use a function without reading its lines.</p>
        <Note is="In machine learning">
          <p>In PyTorch, almost everything has the same type, a tensor. What matters there is the shape. That is why you will see comments such as <code># (batch, features)</code> behind the lines.</p>
        </Note>
      </Topic>

      <Topic of={5} id="tests">
        <p>A guest pays 20 rupees for two teas that cost 30. The function for the change says −10. It is a small thing, and you repair it. But how do you know that the repair didn’t break the ordinary case? You try it by hand. And after the next repair, once more?</p>
        <Code {...deep.dpTests} />
        <h3>A test is a function</h3>
        <p>You know <code>assert</code>: it stops if a condition is false. A test calls your code with a case whose answer you know, and compares. If everything is right, it says nothing. By agreement, its name begins with <code>test_</code> and says what it checks. The loop at the end goes through a list of the three functions, without brackets, and calls each one. <code>test.__name__</code> is the name of the function as a text.</p>
        <h3>Which cases?</h3>
        <dl className="points">
          <div><dt>The ordinary case</dt><dd>One or two normal inputs.</dd></div>
          <div><dt>The limits</dt><dd>Zero, one, empty, exactly enough. Most mistakes live here.</dd></div>
          <div><dt>What should fail</dt><dd>Check that an error really comes.</dd></div>
          <div><dt>Every mistake you found</dt><dd>Write a test for it before you repair it. It will never come back unnoticed.</dd></div>
        </dl>
        <p>For the third kind, you need a <code>try</code> of your own. If the error comes, the test is content:</p>
        <Shown {...shown.raises} />
        <p>If no error comes, the program reaches <code>assert False</code>. That always stops, and the text after the comma is its message.</p>
        <h3>pytest</h3>
        <p>In real projects, you don’t write the loop that runs the tests. The tool <strong>pytest</strong> finds all files whose names begin with <code>test_</code>, runs every test function in them, and shows exactly which comparison failed. These lines belong in a terminal, not in a Python file. The first one installs the tool, which is explained in the lesson about modules, and the second one runs all the tests:</p>
        <Shown {...listed.pytest} />
        <p>On this site, by the way, the same thing happens to your solutions. The examples below each task are tests.</p>
      </Topic>

      <Topic of={5} id="check">
        <p>First two functions that other people will use. Give them clear messages.</p>
        <Code {...deep.dtLines} />
        <Code {...deep.dtError} />
        <p>And now the other side. You are the one who tests.</p>
        <Code {...deep.dtTypo} />
      </Topic>
    </Doc>
  );
}
