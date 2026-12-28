import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Lookup } from "@/components/diagrams/python";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Inheritance", description: "Parent and child classes, overriding, super(), method lookup, polymorphism and base classes, explained with a tea business." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={2} lead="The Station gets a coffee machine, and the Park has special prices for the town festival. They are still stands, but no longer quite the same.">
      <Topic of={2} id="child">
        <p>Your first idea is to copy the class <code>Stand</code>, call the copy <code>CoffeeStand</code>, and add a method. It works. But you remember the table with three copies of one program, and you know how that ended. If you find a mistake in <code>sell</code>, there are two places to repair.</p>
        <p>What you would like to say is: a coffee stand is a stand, and it can also grind beans.</p>
        <Code {...deep.dpChild} />
        <h3>Inheritance</h3>
        <p>The brackets behind the name of the class say which class it is built on. <code>Stand</code> is the <strong>parent class</strong>, and <code>CoffeeStand</code> the <strong>child class</strong>. The child has all the methods of the parent. You write only what is new.</p>
        <p>The parent knows nothing about its children. An ordinary <code>Stand</code> can’t grind beans. If you repair <code>sell</code> in the parent, the repair arrives in every child.</p>
        <h3>A child is also a parent</h3>
        <p>A class can be built on a child, too. An object then belongs to its own class and to all the classes above it:</p>
        <Shown {...shown.chainOf} />
        <p>The relation goes only one way. Every milk bar is a stand, but not every stand is a milk bar.</p>
      </Topic>

      <Topic of={2} id="override">
        <p>The town festival begins, and for these days a cup of tea in the Park costs 25 rupees. At the other stands, it stays at 15. Everything else stays as it was: the cups are counted in the same way, and the takings are still cups times price.</p>
        <Code {...deep.dpOverride} />
        <h3>Overriding a method</h3>
        <p>If the child has a method with the same name, it replaces the one of the parent, but only for objects of the child. This is called <strong>overriding</strong>.</p>
        <h3>Why takings changes as well</h3>
        <p>The interesting line is in the parent: <code>self.cups * self.price()</code>. It was written before anybody thought of a festival. In <strong>Step by step</strong>, follow the second call. <code>self</code> is the Park, and the Park is a FestivalStand. So <code>self.price()</code> leads to the method of the child.</p>
        <p>This is the real strength of inheritance. The parent describes how the work is done, and each child fills in a detail. If the parent had the number 15 in this line instead, the child couldn’t change anything.</p>
        <Note is="Common mistake">
          <p>A typing mistake in the name, such as <code>prize</code>, gives no error. The child then has a new method that nobody calls, and the parent’s price stays in use. If your change seems to have no effect, compare the names letter by letter.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtMenuItem} />
      </Topic>

      <Topic of={2} id="super">
        <p>A coffee stand has to know how many beans are left, so it needs an <code>__init__</code> of its own. But that overrides the parent’s <code>__init__</code>, like any other method. Who sets the name and the cups now? Nobody does:</p>
        <Shown {...shown.forgot} />
        <p>Copying the lines of the parent would help, until the parent changes. There is a better way: let the parent do its part first.</p>
        <Code {...deep.dpSuper} />
        <h3>super()</h3>
        <p><code>super()</code> stands for the same object, but Python begins to look for the method in the parent. So <code>super().__init__(name)</code> means: run the parent’s <code>__init__</code> on this object. You don’t write self in the brackets, because it is handed over as always.</p>
        <h3>Replace or extend</h3>
        <dl className="points">
          <div><dt>Replace</dt><dd>The child’s method doesn’t call the parent. The old behavior is gone, as with the festival price.</dd></div>
          <div><dt>Extend</dt><dd>The child calls <code>super().sell(cups)</code>, and then does something more. The old behavior is still there.</dd></div>
        </dl>
        <Note is="In machine learning">
          <p>Every model in PyTorch begins like this: <code>class Forecast(nn.Module):</code>, and as the first line of its <code>__init__</code>, <code>super().__init__()</code>. If it is missing, PyTorch stops with an error as soon as you add a layer. Now you know why this line has to be there.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtLog} />
      </Topic>

      <Topic of={2} id="lookup">
        <p>On the festival evening, you go from stand to stand and collect the takings. You don’t want to ask each one what kind of stand it is. You ask for the price, and each one answers in its own way.</p>
        <Code {...deep.dpLookup} />
        <h3>Method resolution order</h3>
        <p>When you write <code>station.sell</code>, Python searches in a fixed order, and stops at the first match:</p>
        <ol className="steps">
          <li><strong>The object</strong><p>Does it have an attribute with this name?</p></li>
          <li><strong>Its class</strong><p>Is the name defined there?</p></li>
          <li><strong>The parents</strong><p>One after the other, up to <code>object</code>, from which every class inherits.</p></li>
        </ol>
        <p>As an example, take the coffee stand that counts its beans. It has a <code>sell</code> of its own, and <code>takings</code> stands only in its parent:</p>
        <Lookup />
        <h3>Polymorphism</h3>
        <p>The loop in the program has one line for all kinds of stands. The same call, <code>stand.price()</code>, does three different things. This is called <strong>polymorphism</strong>, Greek for “many shapes”. If a new kind of stand appears next year, the loop doesn’t change.</p>
        <h3>Duck typing</h3>
        <p>Python doesn’t even ask for a common parent. It only matters that the object can do what you ask for:</p>
        <Shown {...shown.duck} />
        <p>There is a saying behind the name: if it walks like a duck and quacks like a duck, treat it as a duck.</p>
        <Note is="Good practice">
          <p>If you find yourself writing <code>if isinstance(stand, FestivalStand): …</code> and one more <code>elif</code> for each kind, the difference belongs in the classes. Give each of them a method with the same name.</p>
        </Note>
      </Topic>

      <Topic of={2} id="base">
        <p>The menu grows: tea, coffee, soon juice. Every drink needs a price, and the bill is always worked out in the same way. But what is the price of a drink in general? There is none. The parent knows that a price is needed, and only the children know how much it is.</p>
        <Code {...deep.dpBase} />
        <h3>Base classes</h3>
        <p>A <strong>base class</strong> is a class that is made to be inherited from. It contains what all children share, and it says what they have to add. <code>raise NotImplementedError</code> is the message to whoever forgets: this method is your job.</p>
        <h3>Abstract classes</h3>
        <p>In the program, the mistake shows up only when somebody asks for the bill. Python can also refuse earlier, when the object is built. For this, the parent inherits from <code>ABC</code>, and the missing method is marked:</p>
        <Shown {...shown.abstract} />
        <p>The line with <code>@</code> is a <strong>decorator</strong>. It gives the method below it an additional property. You will write decorators yourself later in this level. ABC is short for abstract base class.</p>
        <Note is="In machine learning">
          <p>Libraries are full of base classes. Models in scikit-learn that make predictions all have <code>fit</code> and <code>predict</code>, and layers in PyTorch all have <code>forward</code>. That is why you can exchange one model for another by changing a single line.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtModels} />
      </Topic>

      <Topic of={2} id="check">
        <p>The Park sells iced tea in summer, and the program for it doesn’t work. The error message tells you what is missing. The reason is one line that isn’t there.</p>
        <Code {...deep.dtForgot} />
        <p>Before you go on, look at the question that decides whether to inherit at all. A coffee stand <em>is a</em> stand, so inheritance fits. A business <em>has</em> stands, but it isn’t one. You will come back to this difference soon.</p>
      </Topic>
    </Doc>
  );
}
