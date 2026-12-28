import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Special methods", description: "__repr__, __eq__, __add__, __len__, __getitem__ and __call__: how your own objects work with print, ==, +, len, [ ] and ( )." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={3} lead="The till now writes a slip for each order. You print one to see whether it works, and Python answers with something nobody can read.">
      <Topic of={3} id="repr">
        <p>What you see is something like <code>&lt;__main__.Slip object at 0x7f3a1c04&gt;</code>. That is the class, and the place in memory where the object lies. Python doesn’t know which of its values matter to you, so it shows none of them.</p>
        <p>You can tell it. Python asks every object for its text by calling a method with a fixed name. If your class has this method, yours is used.</p>
        <Code {...deep.dpRepr} />
        <h3>Special methods</h3>
        <p>You know one already: <code>__init__</code>. Methods with two underscores on each side are called <strong>special methods</strong>. You write them, and Python calls them, whenever it meets a certain sign or function. Programmers also say “dunder methods”, short for double underscore.</p>
        <h3>Two texts for two readers</h3>
        <dl className="points">
          <div><dt><code>__str__</code></dt><dd>For guests. Friendly and short. <code>print</code>, <code>str</code> and f-strings use it.</dd></div>
          <div><dt><code>__repr__</code></dt><dd>For you, while you look for a mistake. Exact, and best written so that you could copy it into a program.</dd></div>
        </dl>
        <Shown {...shown.texts} />
        <p>In an f-string, <code>!r</code> after a value asks for the exact text. In the program above, it puts the quotes around the item. A list or a dictionary always shows its contents with <code>__repr__</code>.</p>
        <Note is="Good practice">
          <p>If you write only one of the two, write <code>__repr__</code>. When <code>__str__</code> is missing, Python uses it for <code>print</code> as well, and every error message becomes easier to read.</p>
        </Note>
        <Note is="Common mistake">
          <p>Both methods must <em>return</em> a text, and not print it. If <code>__str__</code> prints, it gives back None, and Python stops with <code>__str__ returned non-string (type NoneType)</code>.</p>
        </Note>
      </Topic>

      <Topic of={3} id="compare">
        <p>Two guests at one table order the same, and the kitchen wants to join the slips. But are they the same? You compare two slips with the same content, and Python says False. Unless you explain it, two objects are equal only if they are one and the same object.</p>
        <Code {...deep.dpCompare} />
        <h3>Signs are method calls</h3>
        <p>Every sign has a method behind it. The object on the left becomes <code>self</code>, and the one on the right becomes <code>other</code>.</p>
        <table className="facts">
          <thead><tr><th>You write</th><th>Python calls</th><th>It returns</th></tr></thead>
          <tbody>
            <tr><th><code>a == b</code></th><td><code>a.__eq__(b)</code></td><td>True or False</td></tr>
            <tr><th><code>a &lt; b</code></th><td><code>a.__lt__(b)</code></td><td>True or False</td></tr>
            <tr><th><code>a + b</code></th><td><code>a.__add__(b)</code></td><td>A new object</td></tr>
            <tr><th><code>a * b</code></th><td><code>a.__mul__(b)</code></td><td>A new object</td></tr>
          </tbody>
        </table>
        <p>Now you also know why <code>3 + 4</code> is 7 and <code>{"\"3\" + \"4\""}</code> is 34. The classes <code>int</code> and <code>str</code> have different methods for the same sign.</p>
        <h3>Other types</h3>
        <p>What if somebody compares a slip with a text? A text has no cups, so your method would stop with an AttributeError. Check the type first. <code>NotImplemented</code> means: I can’t answer this. Python then tries the other side, and in the end it decides for False.</p>
        <Shown {...shown.other} />
        <p>The last line is a side effect that you should know. A class with its own <code>__eq__</code> can’t be used in a set or as a key any more. Python would need a second method, <code>__hash__</code>, that fits it. The next lesson has an easier way.</p>
        <Note is="Common mistake">
          <p><code>__add__</code> must not change <code>self</code>. After <code>c = a + b</code>, nobody expects a to be different. Build a new object, and return it.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtVector} />
      </Topic>

      <Topic of={3} id="container">
        <p>A season is an object with a list of days inside. To get the number of days, you have to write <code>len(season.days)</code>, and everybody who uses your class must know that there is a list inside, and what it is called. A season should answer such questions itself.</p>
        <Code {...deep.dpContainer} />
        <h3>What Python can do with them</h3>
        <dl className="points">
          <div><dt><code>len(season)</code></dt><dd>Calls <code>__len__</code>.</dd></div>
          <div><dt><code>season[i]</code></dt><dd>Calls <code>__getitem__</code> with what stands in the brackets.</dd></div>
          <div><dt><code>for cups in season</code></dt><dd>Asks for position 0, 1, 2 and so on, until the list inside reports an IndexError.</dd></div>
          <div><dt><code>sum</code>, <code>max</code>, <code>list</code>, <code>in</code></dt><dd>All of them go through the values in the same way, so they work as well.</dd></div>
        </dl>
        <p>Two short methods, and a whole family of functions understands your object. Slices work too, because the list inside knows what to do with them:</p>
        <Shown {...shown.truth} />
        <p>The last line uses a detail: an object whose length is 0 counts as false in an <code>if</code>, like an empty list.</p>
        <Note is="In machine learning">
          <p>PyTorch asks a dataset for exactly these two methods: <code>__len__</code>, how many examples there are, and <code>__getitem__</code>, one example by its number. In the last lesson, you will write such a dataset.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtPairs} />
      </Topic>

      <Topic of={3} id="call">
        <p>Ravi has watched the weather: the hotter the day, the fewer cups of hot tea. About 4 fewer for each degree. You want a function that makes a guess from the heat. But the numbers 240 and 4 will change when you know more. A function would forget them after each call. An object remembers.</p>
        <Code {...deep.dpCall} />
        <h3>Callable objects</h3>
        <p>Brackets are a sign like any other, and their method is <code>__call__</code>. So <code>forecast(30)</code> looks like a function call, but there are settings behind it. You can read them, and you can change them.</p>
        <Shown {...shown.callables} />
        <p>Wherever Python expects a function, such an object is welcome. <code>map</code> calls it for every value in the list.</p>
        <h3>A model is such an object</h3>
        <p>Look at the program again. It has two numbers that decide how it answers. Somebody has to find good values for them. And once they are found, you only call it. What you have written is a small <strong>model</strong>, and its two numbers are its <strong>parameters</strong>. In PyTorch, too, you write <code>model(x)</code>.</p>
        <h3>Exercise</h3>
        <Code {...deep.dtPoly} />
      </Topic>

      <Topic of={3} id="check">
        <p>In both exercises, look at the last line of the program first. Which signs and functions are used there? Each of them needs one special method.</p>
        <Code {...deep.dtBasket} />
        <Code {...deep.dtGrid} />
      </Topic>
    </Doc>
  );
}
