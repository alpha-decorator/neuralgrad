import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { NamesAndObjects, PlanAndObjects } from "@/components/diagrams/python";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Classes and objects", description: "Classes from the beginning: objects, __init__, self, methods, references and class attributes, with programs you change and run." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={1} lead="The three programs are tidy now. But the numbers of a stand lie in one place, and the functions that use them in another. This lesson brings them together.">
      <Topic of={1} id="first">
        <p>So far, a stand was a dictionary. Asha corrects the number of the Station in the evening, in a hurry, and makes a typing mistake:</p>
        <Shown {...shown.typo} />
        <p>No error, no warning. The dictionary took the wrong key as a new one, and the old number is still there. A dictionary doesn’t know what a stand is. It holds whatever you put in.</p>
        <p>What you want is a type of your own. Python has numbers, texts and lists. Now it gets stands.</p>
        <Code {...deep.dpFirst} />
        <h3>Class and object</h3>
        <p>Think of a building plan. From one plan, you can build many houses. The plan isn’t a house, and nobody can live in it. A <strong>class</strong> is the plan. An <strong>object</strong> is a thing that was built from it.</p>
        <dl className="points">
          <div><dt><code>class Stand:</code></dt><dd>Defines the plan. By agreement, the name begins with a capital letter.</dd></div>
          <div><dt><code>pass</code></dt><dd>“Nothing here yet.” A block can’t be empty, so this word fills the place.</dd></div>
          <div><dt><code>Stand()</code></dt><dd>Builds a new object. The brackets do it, as in a function call.</dd></div>
          <div><dt><code>park.cups = 26</code></dt><dd>Stores a value in this one object. Such a value is called an <strong>attribute</strong>.</dd></div>
        </dl>
        <p>Use <strong>Step by step</strong> and watch the values. After line 4 there is one stand without any attributes, and they appear one after the other. The second stand doesn’t change the first one.</p>
        <h3>The type of an object</h3>
        <p>Your class is a real type, like <code>int</code> or <code>list</code>. In fact, you have used objects from the start: every list is an object of the class <code>list</code>, and <code>append</code> is one of its methods.</p>
        <Shown {...shown.kinds} />
        <p><code>type(station)</code> gives the class, and <code>.__name__</code> is the name of the class as a text. The last line shows an improvement. Reading an attribute that doesn’t exist is an <strong>AttributeError</strong>, and it names the class and the attribute. But giving a value to a misspelled one still works. The next step makes this mistake much less likely.</p>
        <p>If you print the object itself with <code>print(station)</code>, you see something like <code>&lt;__main__.Stand object at 0x7f3a1c04&gt;</code>. That isn’t an error. It is the class and a place in memory, because Python doesn’t know yet how a stand should be shown. You will teach it in the lesson about special methods.</p>
      </Topic>

      <Topic of={1} id="init">
        <p>A stand without a name or a price is of no use. At the moment, everybody who makes one has to remember all the lines below it. Forget one, and the program stops much later, somewhere else. It is better if a stand is complete from the first moment.</p>
        <Code {...deep.dpInit} />
        <h3>What happens at Stand(&quot;Park&quot;, 20)</h3>
        <ol className="steps">
          <li><strong>Build</strong><p>Python makes a new, empty object of the class Stand.</p></li>
          <li><strong>Fill in</strong><p>It calls <code>__init__</code>. The new object becomes <code>self</code>, “Park” becomes name, and 20 becomes price.</p></li>
          <li><strong>Hand over</strong><p>The finished object comes back, and gets the name park.</p></li>
        </ol>
        <p><code>__init__</code> has two underscores on each side. The name is short for initialize, which means: bring into its first state. Names of this form belong to Python. You write the method, and Python calls it.</p>
        <h3>self</h3>
        <p>Inside the class, nobody knows yet whether the stand will be called station or park. So the class needs a word for “the object that this is about”. That word is <code>self</code>. When Python builds the Station, self is the Station. When it builds the Park, self is the Park.</p>
        <p><code>self.name = name</code> looks odd, because the same word stands there twice. On the right is the parameter, which disappears when <code>__init__</code> ends. On the left is the attribute, which stays in the object. They could have different names, but this is the usual way to write it.</p>
        <h3>Missing values</h3>
        <p>Now nobody can forget the name. If it is missing, the program stops at the very line where the mistake is:</p>
        <Shown {...shown.missing} />
        <p>Another message is common here: <code>Stand() takes no arguments</code>. It usually means that <code>__init__</code> is misspelled. With one underscore on each side, <code>_init_</code> is an ordinary method, and Python never calls it.</p>
        <Note is="Common mistake">
          <p>Writing <code>name = name</code> without <code>self.</code> gives no error. It only sets a local name, which is gone a moment later. The AttributeError comes when somebody asks for the name.</p>
        </Note>
      </Topic>

      <Topic of={1} id="methods">
        <p>The takings of a stand are its cups times its price. Both numbers are in the object already. So why should a function outside have to ask for them? A stand can work out its own takings, and it can count its own cups.</p>
        <Code {...deep.dpMethods} />
        <h3>Methods</h3>
        <p>A function inside a class is a <strong>method</strong>. You have called many of them, such as <code>text.upper()</code>. Now you can see where they come from: somebody wrote a class with a <code>def upper(self)</code> in it.</p>
        <h3>Where self comes from</h3>
        <p><code>def sell(self, cups)</code> has two parameters, but <code>park.sell(3)</code> hands over only one value. The object before the dot is the other one. These two lines do exactly the same:</p>
        <table className="facts">
          <thead><tr><th>You write</th><th>Python does</th></tr></thead>
          <tbody>
            <tr><th><code>park.sell(3)</code></th><td><code>Stand.sell(park, 3)</code></td></tr>
            <tr><th><code>station.takings()</code></th><td><code>Stand.takings(station)</code></td></tr>
          </tbody>
        </table>
        <p>That is all there is to <code>self</code>. It is the first parameter, and it receives the object in front of the dot. If you forget it in the definition, Python complains about one argument too many, although your brackets were empty:</p>
        <Shown {...shown.noSelf} />
        <h3>Methods that use each other</h3>
        <p>Inside a method, you reach the other methods in the same way as the attributes, through <code>self</code>. This stand writes its own report:</p>
        <Shown {...shown.together} />
        <p>Without <code>self.</code>, Python would look for an ordinary function called <code>takings</code>, find none, and stop with a NameError. The brackets matter as well. <code>self.takings</code> without brackets is the method itself, and not its result.</p>
        <h3>One class, many objects</h3>
        <p>This is what lies in memory after the program at the top has run. Look at what stands there once, and what stands there twice:</p>
        <PlanAndObjects />
        <Note is="Good practice">
          <p>Change an attribute through a method, and not from everywhere in the program. Then there is one place to look if a number is wrong, and one place to add a check.</p>
        </Note>
        <h3>Exercise</h3>
        <p>The till of a stand. Write down first what it has to remember, and then what it can do.</p>
        <Code {...deep.dtTill} />
      </Topic>

      <Topic of={1} id="identity">
        <p>Meera calls her stand “the garden”. To be friendly, you give it a second name in the program: <code>garden = park</code>. In the evening Meera corrects the garden, and the Park has changed as well. Is that a mistake in Python?</p>
        <Code {...deep.dpSame} />
        <h3>Names are labels</h3>
        <p>A name isn’t a box with an object in it. It is a label that is tied to an object. <code>garden = park</code> ties a second label to the same object. You have seen this with lists, where <code>b = a</code> doesn’t copy anything either. It is true for every object.</p>
        <NamesAndObjects />
        <h3>is and ==</h3>
        <dl className="points">
          <div><dt><code>a is b</code></dt><dd>Are these two labels on one object? This is called <strong>identity</strong>.</dd></div>
          <div><dt><code>a == b</code></dt><dd>Do these two have the same value? This is <strong>equality</strong>. For your own classes, Python can’t know what that means, so it uses is, until you say otherwise.</dd></div>
        </dl>
        <p>In practice, you need <code>is</code> for only one thing: <code>x is None</code>. There is only a single None in Python, so asking for identity is right.</p>
        <h3>Objects as arguments</h3>
        <p>The same happens in a function call. The parameter is one more label for the same object. So a function can change an object that you hand over:</p>
        <Shown {...shown.passed} />
        <p>That is often what you want. If you need a real copy, build a new object with the same values.</p>
      </Topic>

      <Topic of={1} id="shared">
        <p>All the stands close at 18 o’clock. You could store this in each of them, but then a change means visiting every single one. Some values belong to all stands together. They can stand in the class itself.</p>
        <Code {...deep.dpShared} />
        <h3>Class attributes and instance attributes</h3>
        <dl className="points">
          <div><dt>In the class, without self</dt><dd>A <strong>class attribute</strong>. It exists once, and all objects can read it.</dd></div>
          <div><dt>In a method, with self</dt><dd>An <strong>instance attribute</strong>. Every object has its own.</dd></div>
        </dl>
        <h3>Reading and writing</h3>
        <p>If you read <code>park.closing</code>, Python looks in the object first, and then in the class. But if you write <code>park.closing = 21</code>, it always stores the value in the object. From then on, this value hides the one of the class. <code>vars</code> shows what an object really owns:</p>
        <Shown {...shown.attributes} />
        <h3>A shared list</h3>
        <p>For numbers and texts, this works well. For a list, it is a trap. <code>append</code> doesn’t store anything new in the object. It changes the one list that everybody shares:</p>
        <Shown {...shown.trap} />
        <Note is="Common mistake">
          <p>A list or a dictionary that belongs to each object must be made in <code>__init__</code>, with <code>self.helpers = []</code>. You know a relative of this trap: the list as a default value of a function.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtHelpers} />
      </Topic>

      <Topic of={1} id="check">
        <p>Three classes, each from an empty page. For each one, ask first: what does an object have to remember? That goes into <code>__init__</code>. Then: what can it do? Each answer is a method.</p>
        <Code {...deep.dtLine} />
        <Code {...deep.dtThermos} />
        <p>The last one is a real part of machine learning libraries. They report the mean loss of millions of examples without storing them.</p>
        <Code {...deep.dtMean} />
      </Topic>
    </Doc>
  );
}
