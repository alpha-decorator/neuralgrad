import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Collections", description: "Lists, slices, dictionaries, tuples and sets in Python, with code you run on the page." };

const Row = ({ of }: { of: number[] }) => (
  <table className="cells" aria-label="A list and the position of each item">
    <tbody>
      <tr>{of.map((v) => <td key={v}>{v}</td>)}</tr>
      <tr>{of.map((v, i) => <th key={v}>{i}</th>)}</tr>
      <tr>{of.map((v, i) => <th key={v}>{i - of.length}</th>)}</tr>
    </tbody>
  </table>
);

export default function Page() {
  return (
    <Doc book="python" at={1} lead="One evening fits in one variable. A week, a menu or a crowd of customers needs something bigger.">
      <Topic of={1} id="lists">
        <p>Your stall has been open for five days, and you want to keep the takings of each. You could write <code>monday = 630</code>, <code>tuesday = 540</code> and so on. After a year you would have 365 names, and no way to add them up without typing them all.</p>
        <p>A <strong>list</strong> keeps many values under one name, in order. It goes in square brackets, with commas in between.</p>
        <Code {...code.lists} />
        <h3>Indexing</h3>
        <p>The number in brackets is the item’s position, called its <strong>index</strong>. It starts at 0. Think of it as how far you have to walk from the start: the first item is no steps away. Counting from the end uses negative numbers.</p>
        <Row of={[630, 540, 720, 480, 810]} />
        <Note is="Common mistake">
          <p>Change one line to <code>print(takings[5])</code> and run it. There are five days, but the last position is 4, so Python stops with an IndexError. Everyone meets this one.</p>
        </Note>
        <h3>Nested lists</h3>
        <p>A list can hold values of any type, even other lists. This is the simplest way to store a table: one inner list for each row. The first index chooses the row, and the second one the column:</p>
        <Shown {...shown.nested} />
        <p>Read <code>week[1][0]</code> from left to right: take row 1, then item 0 of that row. A grid of numbers stored like this is a <strong>matrix</strong>. NumPy uses the same idea, only much faster.</p>
      </Topic>

      <Topic of={1} id="changing">
        <p>Saturday comes, and it is your best day yet. You also notice that you wrote Tuesday down wrong. A list isn’t carved in stone. You can add to it and change it.</p>
        <Code {...code.changing} />
        <h3>Common list operations</h3>
        <dl className="points">
          <div><dt>How many, how much?</dt><dd><code>len()</code>, <code>sum()</code>, <code>max()</code> and <code>min()</code>.</dd></div>
          <div><dt>What is normal?</dt><dd><code>sum(takings) / len(takings)</code> is the average, or <strong>mean</strong>.</dd></div>
          <div><dt>Is it in there?</dt><dd><code>810 in takings</code> gives True.</dd></div>
          <div><dt>Take one out</dt><dd><code>takings.pop()</code> removes the last item, and gives it to you.</dd></div>
        </dl>
        <h3>Changing in place or copying</h3>
        <p>A list can be changed in place, so it is called <strong>mutable</strong>. Methods such as <code>append</code> and <code>sort</code> do that, and give back None. Functions such as <code>sorted</code> leave the list alone and return a new one:</p>
        <Shown {...shown.mutate} />
        <p>So <code>takings = takings.sort()</code> is a trap. The list gets sorted, and then your name points to None. Write either <code>takings.sort()</code> or <code>takings = sorted(takings)</code>.</p>
        <h3>Shared references</h3>
        <p>Here is something that surprises almost everybody. Before Tuesday’s correction, you want to keep a backup. Look closely at what happens.</p>
        <Code {...code.shared} />
        <h3>Names refer to objects</h3>
        <p>A variable is a name tag, not a box. <code>backup = monday</code> hangs a second tag on the same list. Python does this because lists can be huge, and copying millions of values each time would be slow. NumPy and PyTorch do the same, so it is worth remembering.</p>
      </Topic>

      <Topic of={1} id="slices">
        <p>You want to compare the start of the week with the end. For that you don’t need one item, but a piece of the list. This is called a <strong>slice</strong>, and you ask for it with a colon.</p>
        <Code {...code.slices} />
        <h3>Slice notation</h3>
        <dl className="points">
          <div><dt><code>[1:3]</code></dt><dd>From position 1, up to but not including 3.</dd></div>
          <div><dt><code>[:3]</code></dt><dd>The first three.</dd></div>
          <div><dt><code>[3:]</code></dt><dd>Everything from position 3 on.</dd></div>
          <div><dt><code>[-2:]</code></dt><dd>The last two.</dd></div>
        </dl>
        <p>Leaving the end out seems odd at first, but it makes things fit. <code>[:3]</code> and <code>[3:]</code> split a list into two pieces with nothing lost and nothing doubled.</p>
        <Note is="In machine learning">
          <p>Before training a model, you put part of the data aside to test it on later. In code, that is two slices: <code>train = data[:80]</code> and <code>test = data[80:]</code>. Shuffle the data first if its order means something.</p>
        </Note>
        <h3>Start, stop and step</h3>
        <p>A slice has up to three parts, <code>[start:stop:step]</code>. The number of items is stop minus start, as long as the step is 1. A step of 2 takes every second item, and a step of −1 goes backward:</p>
        <Shown {...shown.step} />
        <p>Look at the last line. A single index that is too large stops the program, but a slice simply ends where the list ends. That is convenient, and it can also hide a mistake, so check the length if it matters.</p>
        <h3>Exercise</h3>
        <p>Is it worth opening at the weekend? Your week can answer that.</p>
        <Code {...code.weekend} />
      </Topic>

      <Topic of={1} id="dictionaries">
        <p>Now the menu. With a list, you would have to remember that position 1 is coffee. When a customer asks for coffee, you want to look it up under “coffee”.</p>
        <p>A <strong>dictionary</strong> does exactly that. It stores pairs: a <strong>key</strong> to look up, and the <strong>value</strong> you find there. It goes in curly brackets, with a colon between the two.</p>
        <Code {...code.menu} />
        <h3>Adding, changing and missing keys</h3>
        <p>Adding and changing look the same. If the key is new, it is added. If it exists, its value is replaced. So a key never appears twice.</p>
        <p>Asking for a missing key with <code>menu["juice"]</code> stops the program with a KeyError. <code>menu.get("juice", 0)</code> gives you 0 instead.</p>
        <Note is="In machine learning">
          <p>Remember the mangoes, each with its softness and color? In Python, one mango could be <code>{`{"softness": 7, "color": 8, "ripe": True}`}</code>. The keys are the features and the label. A list of such dictionaries is a dataset.</p>
        </Note>
        <h3>Hashing and nested dictionaries</h3>
        <p>To find a value in a list, Python has to look at one item after another. A dictionary works out from the key itself where the value is stored. This is called <strong>hashing</strong>, and it takes about the same time for ten keys as for ten million. In return, a key must be something that can’t change, such as a string, a number or a tuple. A value can be anything, even another dictionary:</p>
        <Shown {...shown.hash} />
        <p>First <code>{"menu[\"coffee\"]"}</code> gives the inner dictionary, and then <code>{"[\"price\"]"}</code> looks inside it. Data from the web nearly always has this shape.</p>
      </Topic>

      <Topic of={1} id="tuples">
        <p>Two small needs are left. The place of your stall on the map is two numbers that belong together and should never change by accident. And you wonder how many <em>different</em> people came today, because some came twice.</p>
        <Code {...code.sets} />
        <h3>Tuples and sets</h3>
        <dl className="points">
          <div><dt>A tuple is fixed</dt><dd>It goes in round brackets and can’t be changed. You can take it apart in one line: <code>name, north, east = stall</code>. This is called <strong>unpacking</strong>.</dd></div>
          <div><dt>A set has no repeats</dt><dd>It has no order either, so there is no first item. It is very quick at answering “is this in there?”.</dd></div>
        </dl>
        <h3>Choosing a collection</h3>
        <table className="facts">
          <thead><tr><th>Collection</th><th>Looks like</th><th>Use it when</th></tr></thead>
          <tbody>
            <tr><th>List</th><td><code>[630, 540]</code></td><td>The order matters, and it may change</td></tr>
            <tr><th>Dictionary</th><td><code>{`{"tea": 15}`}</code></td><td>You look things up by name</td></tr>
            <tr><th>Tuple</th><td><code>(12.97, 77.59)</code></td><td>A few values belong together and stay the same</td></tr>
            <tr><th>Set</th><td><code>{`{"Asha", "Ravi"}`}</code></td><td>You only care what is in it, once each</td></tr>
          </tbody>
        </table>
        <p>Later, you will ask a model for its shape and get something like <code>(32, 10)</code>. That is a tuple.</p>
        <h3>Set operations</h3>
        <p>Sets can do something no other collection can: compare two groups in one step. <code>&</code> gives what is in both, <code>-</code> what is only in the first, and <code>|</code> everything together:</p>
        <Shown {...shown.sets2} />
        <p>Ravi came on both days, and three different people came in all. In machine learning, the same line finds a serious mistake: if <code>train & test</code> isn’t empty, the model has already seen some of its exam questions.</p>
        <h3>Exercise</h3>
        <p>Here a dictionary holds lists. Take it apart slowly, and print the pieces while you work.</p>
        <Code {...code.share} />
      </Topic>

      <Topic of={1} id="check">
        <p>Before you choose a collection, ask how you will look things up. By position, or in order? Then use a list. By a name? Then use a dictionary. Here it is a name.</p>
        <Code {...code.phoneTask} />
        <p>Three more jobs for the stall:</p>
        <Code {...code.averageTask} />
        <Code {...code.menuTask} />
        <Code {...code.bestTask} />
      </Topic>
    </Doc>
  );
}
