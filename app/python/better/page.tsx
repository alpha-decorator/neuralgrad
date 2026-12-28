import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Better Python", description: "Unpacking, *args and **kwargs, nested comprehensions, lambda functions, any and all: shorter Python that stays readable." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={0} lead="The tea stall has done well. There are three stands now: Ravi runs the one at the Station, Asha the Market, and Meera the Park. And each of them has a copy of your old program.">
      <Topic of={0} id="unpacking">
        <p>One evening, the owner lays three printouts on the table. Three copies of the same program, and three different totals for the same day. “I want one program for all of us,” the owner says. “And one day, I want it to tell me a number for tomorrow. How much milk should I buy?”</p>
        <p>That is the plan for this level. First the three programs become one, and at the end it learns to answer the question about tomorrow. Today you only tidy up, line by line. The first lines look like this:</p>
        <p><code>stand = record[0]</code>, then <code>helper = record[1]</code>, then <code>cups = record[2:]</code>. Three lines, and the reader has to count positions. Python can take the whole record apart at once.</p>
        <Code {...deep.dpStar} />
        <h3>Unpacking</h3>
        <p>On the left of the equals sign stand several names, and on the right a collection. Python gives the first value to the first name, and so on. You have used this before: <code>for day, cups in pairs</code> unpacks one pair in each round.</p>
        <h3>The star</h3>
        <dl className="points">
          <div><dt><code>first, *rest = values</code></dt><dd>first gets one value. rest gets a list of all the others.</dd></div>
          <div><dt><code>*rest, last = values</code></dt><dd>Now the last value has a name of its own.</dd></div>
          <div><dt><code>first, *middle, last = values</code></dt><dd>Both ends have a name, and middle gets what is between them.</dd></div>
          <div><dt>Nothing left</dt><dd>The name with the star gets an empty list. That isn’t an error.</dd></div>
        </dl>
        <p>Only one name in the line may have a star. With two of them, Python couldn’t know where the first one ends.</p>
        <h3>Swapping and merging</h3>
        <p>The right side is worked out completely before any name changes. So two names can trade their values without a helper variable. And inside square brackets, a star does the opposite: it spreads a list out.</p>
        <Shown {...shown.swap} />
        <p>The last line of the output is an error message. Three values don’t fit into two names, and without a star, Python refuses to guess which one to drop.</p>
        <Note is="In machine learning">
          <p>You will write <code>batch, channels, height, width = images.shape</code>. It takes the size of a block of pictures apart, and it checks at the same time that there really are four numbers.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtEnds} />
      </Topic>

      <Topic of={0} id="arguments">
        <p>Ravi’s copy has a function <code>total(a, b)</code>, because the Station once had two shifts. Then came a third shift, and Ravi wrote <code>total3(a, b, c)</code>. Asha has a <code>total4</code>. The sum is the same in all of them. Only the number of inputs differs.</p>
        <Code {...deep.dpArgs} />
        <h3>Extra positional arguments</h3>
        <p>In a definition, <code>*cups</code> means: collect all the values that are given here. In <strong>Step by step</strong>, you can see that <code>cups</code> is a tuple inside the function. It can also be empty, as in <code>total()</code>.</p>
        <p>By habit, people call this parameter <code>*args</code>, short for arguments. Only the star has a meaning for Python. If there is a better name, such as cups, use it.</p>
        <h3>Extra keyword arguments</h3>
        <p>Two stars collect the arguments that are given by name. Inside the function, they are a dictionary. The usual name is <code>**kwargs</code>, for keyword arguments.</p>
        <Shown {...shown.kwargs} />
        <h3>The star in a call</h3>
        <p>The last line of the example has the two stars in a call, and not in a definition. There they work the other way round: they spread a dictionary over the parameters. One star does the same with a list:</p>
        <Shown {...shown.spread} />
        <p><code>total(*week[0])</code> means <code>total(40, 36, 26)</code>. In the next line, the star hands the two days over to <code>zip</code> one by one, and <code>zip</code> goes through them side by side: first both numbers of the Station, then those of the Market, then those of the Park. The table has been turned around.</p>
        <p>In the last line, two stars spread a dictionary inside a new one. If a name occurs twice, the later value wins.</p>
        <table className="facts">
          <thead><tr><th>Sign</th><th>In a definition</th><th>In a call</th></tr></thead>
          <tbody>
            <tr><th><code>*</code></th><td>Collects values into a tuple</td><td>Spreads a list over the positions</td></tr>
            <tr><th><code>**</code></th><td>Collects names and values into a dictionary</td><td>Spreads a dictionary over the names</td></tr>
          </tbody>
        </table>
        <p>If a function has several kinds of parameters, their order is fixed: first the ordinary ones, then <code>*args</code>, then those with a name of their own, such as <code>price=15</code>, and <code>**kwargs</code> at the end.</p>
        <Note is="Common mistake">
          <p>If you forget the star in the call, <code>total([40, 36])</code> hands over one single value, the whole list. Then <code>sum</code> tries to add a list to the number 0, and stops with <code>{"unsupported operand type(s) for +: 'int' and 'list'"}</code>.</p>
        </Note>
        <Note is="In machine learning">
          <p>Settings of a model are often kept in a dictionary, such as <code>{"config = {\"lr\": 0.01, \"epochs\": 10}"}</code>, and handed over with <code>train(model, **config)</code>. So an experiment can be saved, and repeated with the same settings.</p>
        </Note>
        <h3>Exercise</h3>
        <p>You need one new method for this. <code>join</code> puts several texts together, and the text before the dot stands between them. <code>{"\", \".join([\"tea\", \"sugar=2\"])"}</code> gives <code>tea, sugar=2</code>.</p>
        <Code {...deep.dtLabel} />
      </Topic>

      <Topic of={0} id="nested">
        <p>The numbers of a week arrive as a list of days, and each day is a list with one number for each stand. For the best result of the week, you need all the numbers in one plain list. In the old program, this takes four lines and two loops.</p>
        <Code {...deep.dpNested} />
        <h3>Reading order</h3>
        <p>A comprehension with two loops looks strange at first, because the value stands at the front. Read it in this order:</p>
        <ol className="steps">
          <li><strong>The first for</strong><p><code>for day in week</code> is the outer loop.</p></li>
          <li><strong>The second for</strong><p><code>for cups in day</code> runs inside it.</p></li>
          <li><strong>The front</strong><p><code>cups</code> is what goes into the new list.</p></li>
        </ol>
        <p>If you wrote the loops below each other, they would stand in the same order. Here is the long form, for comparison:</p>
        <Shown {...shown.loops} />
        <h3>A list in a list</h3>
        <p>The last line of the example does something else. There, a whole comprehension stands at the front, in brackets of its own. For each day, it builds a new list. So the result still has rows, and nothing was flattened.</p>
        <h3>A value that nobody needs</h3>
        <p>Sometimes a loop should only repeat something, and its value isn’t used. By agreement, such a value is called <code>_</code>, a single underscore. <code>[0 for _ in range(3)]</code> gives <code>[0, 0, 0]</code>. For Python, <code>_</code> is a name like any other. It tells the reader: this one doesn’t matter.</p>
        <Note is="Good practice">
          <p>Two loops and one condition are the limit for one line. If you have to read a comprehension twice, write the loops below each other. Nobody gets a prize for the shortest program.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtBusy} />
      </Topic>

      <Topic of={0} id="lambda">
        <p>“Which was our best day?” asks the owner. You have a list of pairs, a name and a number. But what is the largest pair? Python would compare the names first, and then the best day is always a Wednesday. You have to say what “best” means.</p>
        <Code {...deep.dpLambda} />
        <h3>A function as a value</h3>
        <p><code>max</code> has a parameter <code>key</code>, and it expects a function. <code>max</code> calls this function for every item, compares the results, and gives you the item that won. You hand over the function itself, without brackets. With brackets, you would call it, and hand over its result.</p>
        <h3>Anatomy of a lambda</h3>
        <dl className="points">
          <div><dt><code>lambda</code></dt><dd>Here comes a small function without a name.</dd></div>
          <div><dt><code>day</code></dt><dd>Its parameter. Several are separated by commas.</dd></div>
          <div><dt><code>:</code></dt><dd>Between the input and the result.</dd></div>
          <div><dt><code>day[1]</code></dt><dd>What it gives back. There is no <code>return</code>, because a lambda has only this one expression.</dd></div>
        </dl>
        <p>A lambda can do nothing that <code>def</code> can’t. It is useful where a tiny function is needed once, in the middle of a line. If a function already exists, you need no lambda at all:</p>
        <Shown {...shown.lambdas} />
        <p>For each name of a drink, <code>menu.get</code> gives its price. So the names are sorted by price. Notice that there are no brackets after <code>get</code>.</p>
        <h3>Sorting by two things</h3>
        <p>Tuesday and Friday have the same number of cups. Which one comes first? A key may also give back a tuple. Python compares the first values, and looks at the second ones only if the first are equal:</p>
        <Shown {...shown.twoKeys} />
        <p>In both lines, the days with 102 cups stand in the order of the alphabet. The minus in the second line puts the largest number first, because −102 is smaller than −97.</p>
        <Note is="Common mistake">
          <p><code>key=day[1]</code> doesn’t work: there is no <code>day</code> yet. The lambda is what gives each item this name, one after the other.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtRanking} />
      </Topic>

      <Topic of={0} id="short">
        <p>Half of Meera’s program consists of small questions. Is the stand open? Did anybody sell more than 35 cups? Has every stand reported? Each one takes a loop, a helper variable and an <code>if</code>. All three have a short form.</p>
        <Code {...deep.dpShort} />
        <h3>Conditional expressions</h3>
        <p><code>{"\"open\" if c > 0 else \"closed\""}</code> is a value, and not an instruction. Read it from the middle: if the condition is true, take the left side, and otherwise the right one. Because it is a value, it can stand where an ordinary <code>if</code> isn’t allowed: in a comprehension, in an f-string, or behind <code>return</code>.</p>
        <h3>any and all</h3>
        <p>Both go through a collection of yes and no, and answer with one word. <code>any</code> needs one True, and <code>all</code> needs every one. They stop as soon as the answer is certain.</p>
        <p>In their brackets stands a comprehension without square brackets. It is called a <strong>generator expression</strong>: it makes one value at a time, and never builds the list. You will write such things yourself in the seventh lesson.</p>
        <h3>Two kinds of if in a comprehension</h3>
        <Shown {...shown.empty} />
        <dl className="points">
          <div><dt><code>if</code> at the end</dt><dd>It filters. Values that don’t fit are left out, so the list gets shorter.</dd></div>
          <div><dt><code>if … else</code> at the front</dt><dd>It chooses. Every value stays, but it may be replaced.</dd></div>
        </dl>
        <p>The first line of the output surprises many people. For an empty list, <code>all</code> says True. There is no value that breaks the rule. If an empty list should count as “no”, check for it yourself.</p>
        <p>The second line uses that True counts as 1, and False as 0. So the sum of a condition is the number of times it was true.</p>
      </Topic>

      <Topic of={0} id="check">
        <p>Two pieces of the old programs are left. The first belongs to the new coffee machine at the Station.</p>
        <Code {...deep.dtSettings} />
        <p>The second turns the table of the week around, so that each stand gets a row of its own.</p>
        <Code {...deep.dtColumns} />
      </Topic>
    </Doc>
  );
}
