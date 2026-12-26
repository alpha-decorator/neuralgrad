import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Values", description: "Your first Python program: printing, numbers, variables, text and types, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="python" at={0} lead="You run a small tea stall, and every evening you do the sums in a notebook. Let’s teach a computer to do them for you.">
      <Topic of={0} id="first">
        <p>Suppose you hand your notebook to a helper who does exactly what is written, one line after another, and never guesses. That helper is a computer, and the notebook is a <strong>program</strong>. Python is the language you write it in. It is also the language of nearly all machine learning, so nothing you learn here is wasted.</p>
        <p>The box below is a real editor with real Python in it. Read the three lines, make your guess, and the program will run.</p>
        <Code {...code.first} />
        <h3>Reading the program</h3>
        <p>Python read the first line, did it, and went on to the next. <code>print</code> is an instruction that shows something. What it should show goes in the brackets.</p>
        <p>Text needs quotes around it, so that Python knows it is text and not an instruction. A sum needs none.</p>
        <h3>Statements, expressions and arguments</h3>
        <p>A program is a series of <strong>statements</strong>, and the <strong>interpreter</strong>, the program that runs Python, carries them out from top to bottom. A part of a statement that has a value, such as <code>15 + 15</code>, is an <strong>expression</strong>. Python always works out the expression first, and then gives the value to <code>print</code>. A value that you hand to an instruction in this way is called an <strong>argument</strong>. You can pass several, with commas in between:</p>
        <Shown {...shown.runs} />
        <p><code>print</code> puts a space between the arguments and starts a new line at the end. So you can mix text and results without joining them yourself.</p>
        <h3>Experiment</h3>
        <p>Put your own name in the first line and press <strong>Run</strong>. You can’t break anything here. If it goes wrong, Python says so, and <strong>Start over</strong> brings back the original.</p>
      </Topic>

      <Topic of={0} id="numbers">
        <p>It is closing time. You sold 42 cups at 15 rupees, and spent 210 rupees on milk and tea. In the notebook this takes a few minutes. Here it takes a few lines.</p>
        <p>Everything after a <code>#</code> is a <strong>comment</strong>, a note for people. Python skips it.</p>
        <Code {...code.numbers} />
        <h3>Arithmetic operators</h3>
        <table className="facts">
          <thead><tr><th>You write</th><th>It means</th><th>Example</th></tr></thead>
          <tbody>
            <tr><th><code>+</code> and <code>-</code></th><td>Add, subtract</td><td><code>630 - 210</code> is 420</td></tr>
            <tr><th><code>*</code> and <code>/</code></th><td>Multiply, divide</td><td><code>7 / 2</code> is 3.5</td></tr>
            <tr><th><code>//</code></th><td>Divide, and keep only the whole part</td><td><code>7 // 2</code> is 3</td></tr>
            <tr><th><code>%</code></th><td>What is left after that</td><td><code>7 % 2</code> is 1</td></tr>
            <tr><th><code>**</code></th><td>To the power of</td><td><code>5 ** 2</code> is 25</td></tr>
          </tbody>
        </table>
        <h3>Integers and floats</h3>
        <p>A whole number such as 42 is an <strong>int</strong>, short for integer. A number with a decimal point, such as 15.0, is a <strong>float</strong>. You will see both words often, because models are made almost entirely of floats.</p>
        <h3>Order of operations</h3>
        <p>The same order as in school: powers, then multiplying and dividing, then adding and subtracting. Brackets come before everything. Try <code>print(2 + 3 * 10)</code> and <code>print((2 + 3) * 10)</code> in the editor.</p>
        <h3>Floating-point precision</h3>
        <p>A computer stores a float with a fixed number of binary digits. One third can’t be written exactly in decimal, and in the same way, 0.1 can’t be written exactly in binary. The tiny error usually stays invisible, but not always:</p>
        <Shown {...shown.exact} />
        <p>This is how nearly every programming language works, not a fault of Python. Two rules follow. Don’t ask whether two floats are exactly equal; round them first, or check that the difference is small. And for money, many programs count in the smallest coin, with an int.</p>
      </Topic>

      <Topic of={0} id="names">
        <p>Tomorrow you won’t sell 42 cups. If 42 is written in five places, you have to find and change all five. In the notebook you would write “cups” at the top and refer to it. Python lets you do the same.</p>
        <p>A name for a value is called a <strong>variable</strong>. The <code>=</code> sign doesn’t mean “is equal to”. It means “give this name to that value”.</p>
        <Code {...code.names} />
        <h3>Tracing the program</h3>
        <p>Press <strong>Step by step</strong>, and watch the names below the code. <code>takings</code> appears once, with 630 in it, and stays that way. Python remembers the result, not how you got it. To get a new result, that line has to run again.</p>
        <h3>Naming conventions</h3>
        <dl className="points">
          <div><dt>Say what it is</dt><dd><code>cost_of_milk</code> tells you more than <code>x</code>. Your future self will be grateful.</dd></div>
          <div><dt>Join words with _</dt><dd>A name can’t contain spaces, and can’t start with a number.</dd></div>
          <div><dt>Capitals matter</dt><dd><code>Cups</code> and <code>cups</code> are two different names.</dd></div>
          <div><dt>Leave Python’s own words alone</dt><dd>Don’t call something <code>print</code> or <code>sum</code>, or you lose the original.</dd></div>
        </dl>
        <h3>How assignment works</h3>
        <p>The line is called an <strong>assignment</strong>, and it always happens in the same order. First Python works out the right side completely. Only then does it attach the name on the left to the result. That is why a name can stand on both sides:</p>
        <Shown {...shown.assign} />
        <p>In mathematics, <code>cups = cups + 8</code> would be nonsense. In Python it means: take the old value, add 8, and let <code>cups</code> be the name of the result. You will use this in every loop.</p>
        <h3>Exercise</h3>
        <p>Whole parts, remainders and names, all in one small job. If it goes wrong, press Run tests anyway. You will be told what happened.</p>
        <Code {...code.coins} />
      </Topic>

      <Topic of={0} id="text">
        <p>The stall needs a sign: what is on sale, and how it went today. That is text, and text in Python is called a <strong>string</strong>: a string of characters. It goes between quotes, and it doesn’t matter whether they are double or single, as long as both ends match.</p>
        <Code {...code.text} />
        <h3>Working with strings</h3>
        <dl className="points">
          <div><dt>Join it</dt><dd><code>+</code> puts one string after another. Spaces aren’t added for you.</dd></div>
          <div><dt>Ask it to do something</dt><dd><code>drink.upper()</code> is a <strong>method</strong>, a function that belongs to a value. You call it with a dot. Others are <code>.lower()</code>, <code>.replace()</code> and <code>.strip()</code>.</dd></div>
          <div><dt>Fill in the blanks</dt><dd>With an <code>f</code> before the quote, everything in curly brackets is replaced by its value. This is an <strong>f-string</strong>.</dd></div>
          <div><dt>Round while you’re there</dt><dd><code>{`f"{12.3456:.2f}"`}</code> gives 12.35. The .2f means two decimals.</dd></div>
        </dl>
        <h3>Indexing and immutability</h3>
        <p>Each character has a position, counted from 0, and square brackets give you the one you ask for. You can read a character in this way, but not replace it: strings are <strong>immutable</strong>. Every method that seems to change a string gives you a new one:</p>
        <Shown {...shown.chars} />
        <p>The last line still shows Masala tea. To keep the new version, give it a name: <code>{"drink = drink.replace(\"Masala\", \"Ginger\")"}</code>. Forgetting this is a classic mistake, because no error appears.</p>
        <h3>Experiment</h3>
        <p>Add a line that prints the name three times: <code>print(drink * 3)</code>. Then change it so that there is a space in between.</p>
      </Topic>

      <Topic of={0} id="types">
        <p>A customer fills in an order form: 42 cups, and later 8 more. You add the two and get 428. Nobody made a mistake with the sum. The form handed you text, and you treated it as numbers.</p>
        <Code {...code.types} />
        <h3>The four basic types</h3>
        <table className="facts">
          <thead><tr><th>Type</th><th>What it holds</th><th>Turn something into it</th></tr></thead>
          <tbody>
            <tr><th><code>int</code></th><td>Whole numbers: 42</td><td><code>int("42")</code></td></tr>
            <tr><th><code>float</code></th><td>Decimal numbers: 15.5</td><td><code>float("15.5")</code></td></tr>
            <tr><th><code>str</code></th><td>Text: "Masala tea"</td><td><code>str(42)</code></td></tr>
            <tr><th><code>bool</code></th><td>Yes or no: True, False</td><td><code>bool(0)</code> is False</td></tr>
          </tbody>
        </table>
        <Note is="In machine learning">
          <p>Data almost always arrives as text, from a file or a web page. Turning it into the right types is the first job of every project, and forgetting to is one of the most common mistakes. If a sum looks strange, ask <code>type()</code> first.</p>
        </Note>
        <h3>Operations depend on the type</h3>
        <p>The same sign does different work for different types. For numbers, <code>+</code> adds. For strings it joins, which is called <strong>concatenation</strong>. Converting has its own rules too:</p>
        <Shown {...shown.ops} />
        <p><code>int</code> doesn’t round. It cuts the decimals off. And converting never changes the original: <code>int(cups)</code> gives you a new value, while <code>cups</code> itself stays text until you write <code>cups = int(cups)</code>.</p>
        <h3>Exercise</h3>
        <p>This one takes several steps, and you have to find the order yourself. Give each step its own line and its own name.</p>
        <Code {...code.receipt} />
      </Topic>

      <Topic of={0} id="check">
        <p>Write four small programs. Each one has test cases: press <strong>Run tests</strong>, and your code is tried with several inputs, not only with the one you see. So use the names, never the numbers behind them.</p>
        <p>The first one needs the difference between a number and text.</p>
        <Code {...code.splitTask} />
        <p>And three more, for a day at the stall:</p>
        <Code {...code.dayTask} />
        <Code {...code.signTask} />
        <Code {...code.typedTask} />
      </Topic>
    </Doc>
  );
}
