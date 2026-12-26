import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { code } from "@/lib/python-code";
import { shown } from "@/lib/python-shown";

export const metadata: Metadata = { title: "Python: Files", description: "Reading and writing files in Python, cleaning messy rows, and the csv module, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="python" at={5} lead="Until now you typed the numbers into the program. Real data waits in a file, and no model can learn from it before you have read it.">
      <Topic of={5} id="open">
        <p>Your helper has been keeping the week’s sales in a file called <code>week.csv</code>. Click its tab in the editor to look inside. The first line says what each column is, and then there is one line for each day. <strong>CSV</strong> stands for “comma-separated values”, and it is the most common way to share a table.</p>
        <Code {...code.open} />
        <h3>Opening a file</h3>
        <dl className="points">
          <div><dt><code>open("week.csv")</code></dt><dd>Finds the file by its name. If the name is wrong, you get a FileNotFoundError.</dd></div>
          <div><dt><code>as file</code></dt><dd>The name for the open file.</dd></div>
          <div><dt><code>with</code></dt><dd>Closes the file when the indented lines are done, even if something goes wrong.</dd></div>
          <div><dt><code>file.read()</code></dt><dd>Gives you everything, as one long text.</dd></div>
        </dl>
        <h3>Paths and encodings</h3>
        <p>A name such as <code>week.csv</code> is a <strong>relative path</strong>: Python looks in the folder in which the program runs. <code>data/week.csv</code> means a folder called data inside it. A file holds only bytes, and an <strong>encoding</strong> says which bytes stand for which letters. Nearly everything today uses UTF-8, and it is good practice to say so:</p>
        <Shown {...shown.path} />
        <p>If names with accents or Hindi letters come out as strange signs, the file was read with the wrong encoding. Look there first, before you suspect the data.</p>
        <Note is="Common mistake">
          <p>Change the name to <code>weak.csv</code> and run it. On your own computer this is the first error most people get, usually because the file is in another folder.</p>
        </Note>
      </Topic>

      <Topic of={5} id="lines">
        <p>One long text is no use when you want Tuesday. But an open file can be used in a <code>for</code> loop, and then it gives you one line at a time. It never loads more than it needs, so this also works for a file that is larger than your computer’s memory.</p>
        <Code {...code.lines} />
        <h3>strip and split</h3>
        <dl className="points">
          <div><dt><code>.strip()</code></dt><dd>Every line ends with an invisible character that says “new line”, written <code>\n</code>. strip takes it off, together with spaces at both ends.</dd></div>
          <div><dt><code>.split(",")</code></dt><dd>Cuts the text at every comma, and gives you a list of the pieces.</dd></div>
        </dl>
        <Note is="Common mistake">
          <p>Remove <code>.strip()</code> and run it again. The last piece on each line becomes <code>'15\n'</code>. This tiny character is behind many hours of confusion.</p>
        </Note>
        <h3>The file position</h3>
        <p>An open file has a position, like a finger on the page. Every read moves it forward. When it reaches the end, there is nothing left to read:</p>
        <Shown {...shown.cursor} />
        <p>The third read gives an empty string, not an error. So if your second loop over a file does nothing, this is why. Open the file again, or keep the lines in a list. <code>repr</code> shows a string with its quotes and its hidden characters.</p>
      </Topic>

      <Topic of={5} id="numbers">
        <p>You have the pieces, but they are text, and you remember what <code>"42" + "8"</code> does. Everything you need to finish the job, you already know: a loop, <code>int</code>, and a list to collect the results.</p>
        <Code {...code.convert} />
        <h3>The loading pattern</h3>
        <ol className="steps">
          <li><strong>Read</strong><span>One line at a time.</span></li>
          <li><strong>Split</strong><span>Into its columns.</span></li>
          <li><strong>Convert</strong><span>Text to the right type.</span></li>
          <li><strong>Collect</strong><span>Into a list you can use.</span></li>
        </ol>
        <p>This is called <strong>loading a dataset</strong>. The libraries you meet next do it in one line, but these are the four things that happen inside.</p>
        <h3>Unpacking a line</h3>
        <p><code>day, sold, price = ...</code> gives each of the three pieces a name. If a line has more or fewer pieces, Python stops with a ValueError, which is useful: it means the file isn’t what you thought.</p>
        <h3>Rows, columns and shape</h3>
        <p>A table can be kept in two ways. As rows, everything about one day stays together. As columns, all values of one kind stay together. Files come in rows, but most calculations need columns:</p>
        <Shown {...shown.rows} />
        <p>In machine learning, a row is an <strong>example</strong> and a column is a <strong>feature</strong>. When people say that a dataset has the shape (3, 3), they mean three rows and three columns.</p>
        <h3>Exercise</h3>
        <p>Reading a file and searching for the best: two things you know, now in one function.</p>
        <Code {...code.busiest} />
      </Topic>

      <Topic of={5} id="messy">
        <p>That file was suspiciously tidy. Here is the real one. On Thursday somebody forgot to fill in the number, and on Saturday they wrote a word. Every real dataset looks like this.</p>
        <Code {...code.messy} />
        <h3>Strategies for missing values</h3>
        <dl className="points">
          <div><dt>Skip the row</dt><dd>Simple, and fine when there are few. That is what this code does.</dd></div>
          <div><dt>Fill it in</dt><dd>With the average, for example. You keep the row, but you made that number up.</dd></div>
          <div><dt>Ask why</dt><dd>Saturday wasn’t forgotten. The stall was closed, so 0 cups may be the truth.</dd></div>
          <div><dt>Never: pretend</dt><dd>Turning gaps into 0 without a word would tell your model that Thursday was a disaster.</dd></div>
        </dl>
        <Note is="Good practice">
          <p>The program prints what it skipped. If you expect two bad rows and it reports two thousand, you have found a problem before the model did.</p>
        </Note>
        <h3>Imputation</h3>
        <p>Filling gaps is called <strong>imputation</strong>. Suppose one of four days is missing. Work out the mean of the days you know, and use it for the one you don’t:</p>
        <Shown {...shown.fill} />
        <p>The average stays the same, but the days now look more alike than they were. That is the price of a made-up value. Two habits keep it honest: write down which values you filled in, and work out the mean from the training data only.</p>
      </Topic>

      <Topic of={5} id="write">
        <p>Your helper would like a report. You could read it out from the screen, but a file can be kept, sent and opened by another program.</p>
        <Code {...code.write} />
        <h3>File modes</h3>
        <table className="facts">
          <thead><tr><th>You write</th><th>What it does</th><th>Careful</th></tr></thead>
          <tbody>
            <tr><th><code>"r"</code></th><td>Reads. This is the default.</td><td>The file must exist</td></tr>
            <tr><th><code>"w"</code></th><td>Writes a new file</td><td>Erases what was there, without asking</td></tr>
            <tr><th><code>"a"</code></th><td>Adds to the end</td><td>Run it twice, and it is added twice</td></tr>
          </tbody>
        </table>
        <h3>Line breaks</h3>
        <p><code>print</code> starts a new line for you, and <code>write</code> doesn’t. Take out one <code>\n</code>, run it, and look at the report again.</p>
        <p>Trained models are saved in the same spirit: a file full of numbers, written once and read again whenever somebody needs a prediction.</p>
        <p className="fine">The files here exist only on this page. They never leave your browser, and they are made afresh each time you run the code.</p>
        <h3>Saving structured data as JSON</h3>
        <p><code>write</code> only takes strings. To save a dictionary or a list, you need a format, and the most common one is <strong>JSON</strong>. It looks almost like Python, and every programming language can read it:</p>
        <Shown {...shown.json} />
        <p><code>dumps</code> turns the value into a string, and <code>loads</code> turns it back, with the right types: 42 is a number again. The settings of a training run are often kept like this, so that anyone can repeat it.</p>
      </Topic>

      <Topic of={5} id="csv">
        <p>One day an item is called “Tea, large”. It has a comma in it, and your <code>split</code> cuts it in two. Others had this problem long before you, and the answer is on Python’s shelf.</p>
        <Code {...code.csv} />
        <h3>Rows as dictionaries</h3>
        <p>Each row is now a dictionary, so you write <code>row["cups"]</code> and don’t have to remember which column comes second. The whole table is a list of those rows. The values are still text, so <code>int()</code> stays.</p>
        <Note is="In machine learning">
          <p>A list of rows, with named columns, is exactly what Pandas calls a <strong>DataFrame</strong>. When you get there, you will know what is inside.</p>
        </Note>
        <h3>Writing CSV files</h3>
        <p>How does the module know that the comma in “Tea, large” isn’t a border? CSV puts quotes around such a value. When you write a table with <code>csv.writer</code>, that happens by itself:</p>
        <Shown {...shown.writer} />
        <p><code>{"newline=\"\""}</code> leaves the line endings to the module. Without it, you may get an empty row after each line on Windows.</p>
        <h3>Exercise</h3>
        <p>Grouping rows and adding them up is one of the most common jobs in data work. Pandas has a method for it, called groupby. Here you write it by hand.</p>
        <Code {...code.perItem} />
      </Topic>

      <Topic of={5} id="check">
        <p>The letter you give to <code>open</code> decides what happens to the old contents. Here it was the wrong one.</p>
        <Code {...code.diaryTask} />
        <p>Three jobs with real files. They are tested with other files too.</p>
        <Code {...code.countTask} />
        <Code {...code.takingsTask} />
        <Code {...code.goodTask} />
      </Topic>
    </Doc>
  );
}
