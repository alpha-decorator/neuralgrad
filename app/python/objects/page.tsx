import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Delegation } from "@/components/diagrams/python";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Building with objects", description: "Composition, properties, data classes, class methods and static methods, and when a class is the right choice at all." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={4} lead="You have stands, slips and seasons, and each of them works on its own. Today they become one program for the whole business.">
      <Topic of={4} id="inside">
        <p>The owner has a simple question: how much did we take in today? The answer is spread over three objects. You could write the sum at the end of the program. But tomorrow the owner will ask for the best stand, and next week for the price of milk. The business itself should be an object.</p>
        <Code {...deep.dpInside} />
        <h3>Composition</h3>
        <p>An attribute can hold anything: a number, a list, or another object. A <code>Business</code> has a dictionary, and in the dictionary there are stands. Building a large object out of smaller ones is called <strong>composition</strong>.</p>
        <p>Read a line such as <code>{"shop.stands[\"Park\"].sell(3)"}</code> from left to right. In the shop, take the stands. Among them, take the Park. Tell it to sell 3 cups.</p>
        <h3>Delegation</h3>
        <p>Look at what <code>takings</code> of the business doesn’t do. It never mentions a price. It asks each stand, and adds up the answers. Handing a job on to the object that knows how to do it is called <strong>delegation</strong>.</p>
        <Delegation />
        <p>That pays off soon. If the Park becomes a <code>FestivalStand</code> with a price of 25, the business doesn’t change at all. It still asks the same question.</p>
        <h3>Exercise</h3>
        <Code {...deep.dtBusiness} />
      </Topic>

      <Topic of={4} id="choose">
        <p>After so many lessons about classes, everything looks like a class. Dev, who helps you with the program, has written a class <code>BillCalculator</code>. It has an <code>__init__</code> without content, and one method. It works, but a function of two lines would do the same.</p>
        <Code {...deep.dpChoose} />
        <p>The card is asked eleven times with <code>for _ in range(11)</code>. The underscore says that the number of the round isn’t needed.</p>
        <h3>Function, dictionary or class?</h3>
        <table className="facts">
          <thead><tr><th>Use</th><th>If</th><th>For example</th></tr></thead>
          <tbody>
            <tr><th>A function</th><td>The result depends only on the inputs</td><td>The price of 3 cups</td></tr>
            <tr><th>A dictionary</th><td>You look things up, and the keys come from the data</td><td>A menu with prices</td></tr>
            <tr><th>A class</th><td>Values belong together, and something is done with them again and again</td><td>A stamp card, a stand, a model</td></tr>
          </tbody>
        </table>
        <h3>Is a, or has a?</h3>
        <p>If you have decided for a class, a second question follows: should it inherit, or contain? Say the sentence aloud. “A coffee stand is a stand.” That sounds right, so inherit. “A business is a stand.” No. A business <em>has</em> stands. If you inherit anyway, Python doesn’t object:</p>
        <Shown {...shown.isHas} />
        <p>Now the business has a name, which was the reason for inheriting. But the program also believes that it is a stand. Soon somebody adds it to its own list of stands.</p>
        <Note is="Good practice">
          <p>If in doubt, contain. An object inside another one can be exchanged later. A parent class is hard to get rid of, because every child depends on it.</p>
        </Note>
      </Topic>

      <Topic of={4} id="properties">
        <p>Two small things have been bothering you. You always write <code>park.takings()</code> with brackets, although it feels like a value. And yesterday, somebody typed −5 cups, and no part of the program noticed. The same tool solves both.</p>
        <Code {...deep.dpProperty} />
        <h3>Reading: @property</h3>
        <p>The line <code>@property</code> above a method means: run it as soon as somebody reads the name. So <code>takings</code> can’t become outdated, because it isn’t stored anywhere. And nobody can overwrite it by accident:</p>
        <Shown {...shown.readOnly} />
        <h3>Writing: a setter</h3>
        <p>If you want to allow writing, add a second method that receives the new value. It can check the value before it is stored.</p>
        <Code {...deep.dpSetter} />
        <h3>Why there is an underscore</h3>
        <p>The number has to be stored somewhere, and not under the name <code>cups</code>. If the setter wrote <code>self.cups = value</code>, it would call itself, again and again. So the real place is called <code>_cups</code>.</p>
        <p>An underscore at the front is an agreement among programmers: this is internal, please use the official way. Python doesn’t forbid the access.</p>
        <p>Notice that <code>__init__</code> also writes <code>self.cups = cups</code>. That goes through the setter as well, so a new stand can’t begin with −5 cups.</p>
        <Note is="Good practice">
          <p>Begin with an ordinary attribute. If you need a check later, turn it into a property. Everybody who uses your class can go on writing <code>park.cups = 26</code>.</p>
        </Note>
      </Topic>

      <Topic of={4} id="dataclass">
        <p>A slip, a recipe, a day of the season: many of your classes only hold a few values together. And each time you type the same lines. Every name stands there three times in <code>__init__</code> alone, and then <code>__repr__</code> and <code>__eq__</code> follow. Python can write them for you.</p>
        <Code {...deep.dpData} />
        <h3>Fields</h3>
        <p>Below <code>@dataclass</code>, you list the <strong>fields</strong>: a name, a colon, a type, and a default if you like. Fields without a default come first, as in a function. The types are for the reader. Python doesn’t check them, as you will see in the next lesson. The type of a list names its items in square brackets: <code>list[int]</code> is a list of whole numbers.</p>
        <h3>Lists as defaults</h3>
        <p>You remember the list that all stands shared. In a data class, <code>cups: list[int] = []</code> would be the same trap, and Python refuses it with an error. You say instead how to <em>make</em> a new list for each object:</p>
        <Shown {...shown.fresh} />
        <p><code>default_factory</code> receives a function, here <code>list</code> itself, without brackets. It is called once for each new object.</p>
        <h3>Order and protection</h3>
        <p>With settings in brackets, the decorator does more. <code>order=True</code> writes the comparisons, and <code>frozen=True</code> forbids every change. Then the objects can also stand in a set:</p>
        <Shown {...shown.frozen} />
        <Note is="In machine learning">
          <p>The settings of an experiment, such as the learning rate and the number of epochs, are often a data class. All of them stand in one place, with names, types and defaults.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtRecipe} />
      </Topic>

      <Topic of={4} id="classmethod">
        <p>In the evening, each stand sends a line of text, such as <code>Park,26</code>. Before you can make a stand from it, the line has to be cut apart, and the number converted. These two steps are needed wherever a line arrives. They have to do with stands, but there is no stand yet whose method they could be.</p>
        <Code {...deep.dpClassmethod} />
        <h3>Three kinds of methods</h3>
        <table className="facts">
          <thead><tr><th>Kind</th><th>First parameter</th><th>Use it to</th></tr></thead>
          <tbody>
            <tr><th>Ordinary method</th><td><code>self</code>, the object</td><td>Work with one object</td></tr>
            <tr><th><code>@classmethod</code></th><td><code>cls</code>, the class</td><td>Build an object in another way</td></tr>
            <tr><th><code>@staticmethod</code></th><td>None</td><td>Keep a helper function near the class</td></tr>
          </tbody>
        </table>
        <h3>Why cls, and not Stand?</h3>
        <p>In <code>from_line</code>, you could also write <code>return Stand(…)</code>. But then a coffee stand that is read from a line would be an ordinary stand. <code>cls</code> is the class that was really called:</p>
        <Shown {...shown.heirs} />
        <p>You have used class methods without knowing it, such as <code>dict.fromkeys</code> in Python itself. Names that begin with <code>from_</code> are the usual choice.</p>
        <h3>Exercise</h3>
        <Code {...deep.dtHeat} />
      </Topic>

      <Topic of={4} id="check">
        <p>The owner’s last wish for today: the program should know what is on the shelf, and write the shopping list. You need two classes, a property and an error. Decide first which of the two knows what.</p>
        <Code {...deep.dtShelf} />
      </Topic>
    </Doc>
  );
}
