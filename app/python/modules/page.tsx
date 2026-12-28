import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { deep } from "@/lib/python-deep-code";
import { listed, shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Modules and packages", description: "Your own modules, the main guard, packages with __init__.py, pip, virtual environments and requirements.txt." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={7} lead="The program for the business is one file with 800 lines. Dev searches for the price of coffee, and scrolls past the stamp cards, the slips and the season.">
      <Topic of={7} id="module">
        <p>In a kitchen, the knives are in one drawer, and the spices in another. Nobody would throw everything into one box and search in it each time. The prices of the business belong in one file, and the stands in another. Python makes this very cheap: every file is already a module.</p>
        <Code {...deep.dpModule} />
        <h3>What import does</h3>
        <ol className="steps">
          <li><strong>Find</strong><p>Python looks for <code>prices.py</code>, first in the folder of the file you started.</p></li>
          <li><strong>Run</strong><p>It runs the file from top to bottom, once. The functions and values in it are now defined.</p></li>
          <li><strong>Name</strong><p><code>import prices</code> gives you the whole module. <code>from prices import bill</code> gives you one thing out of it.</p></li>
        </ol>
        <p>The tabs above the editor are such files. You can read them, and your program imports from them.</p>
        <h3>Namespaces</h3>
        <p>Two modules may both have a function <code>bill</code>. As long as you write <code>prices.bill</code>, there is no confusion. A module is a <strong>namespace</strong>, a set of names that belong together. Avoid <code>from prices import *</code>. It brings in all the names at once, and nobody can see any more where they come from.</p>
        <Shown {...shown.names} />
        <p>Every module knows its own name. The third one in the output looks strange. You will meet it in the next step.</p>
        <Note is="Common mistake">
          <p>Don’t call your file <code>random.py</code> or <code>statistics.py</code>. Python looks in your folder first, so it would import your file in place of its own module, and other programs in this folder would break too.</p>
        </Note>
      </Topic>

      <Topic of={7} id="main">
        <p>Dev has written a module <code>report.py</code> with a useful function <code>total</code>. You import it, and suddenly a report appears on your screen that you never asked for.</p>
        <Code {...deep.dpLoud} />
        <h3>Import runs the file</h3>
        <p>An import doesn’t only fetch names. It runs the file, with everything in it. That happens once: Python remembers the finished module, and a second <code>import</code> gets the same one.</p>
        <p>But Dev has a good reason for the last line. When the file is started on its own, it should print the report. So the file has to know which of the two is happening.</p>
        <Code {...deep.dpMain} />
        <h3>The main guard</h3>
        <p>Python gives every file a variable <code>__name__</code>. If you start the file, it is <code>{"\"__main__\""}</code>. If somebody imports it, it is the name of the module. So this condition is true only for the file that was started:</p>
        <p><code>{"if __name__ == \"__main__\":"}</code></p>
        <p>You will find this line at the end of very many Python programs. Above it are the functions, for everybody. Below it stands what happens when you start the file.</p>
        <Note is="Good practice">
          <p>Put the lines below the guard into a function of their own, called <code>main</code>, and write only <code>main()</code> there. Then even the start of your program can be tested.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtModule} />
      </Topic>

      <Topic of={7} id="package">
        <p>The business grows, and with it the number of files. Prices, stands, slips, seasons, tests: soon there are thirty of them in one folder. Files can be put into folders, and Python can import from there.</p>
        <Code {...deep.dpPackage} />
        <h3>A folder of modules</h3>
        <p>A <strong>package</strong> is a folder with modules in it. In an import, a dot stands for each step into a folder. This is how the project looks:</p>
        <Shown {...listed.tree} />
        <h3>__init__.py</h3>
        <p>This file marks the folder as a package, and it runs when the package is imported for the first time. It is often empty. It can also bring the most important names to the front. If it contains <code>from shop.stands import Stand</code>, others can write <code>from shop import Stand</code>, and don’t have to know in which file the class is.</p>
        <h3>Who imports whom?</h3>
        <p>Let the imports go in one direction. Here, <code>main</code> uses <code>stands</code>, and <code>stands</code> uses <code>prices</code>. If prices also imported stands, each of the two would need the other one first, and Python would stop with an ImportError. That is called a circular import. The way out: move what both need into a third file.</p>
        <Note is="In machine learning">
          <p>Now you can read an import such as <code>from torch.utils.data import DataLoader</code>. In the package torch, there is a folder utils, in it a package data, and from there you take one class.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...deep.dtImports} />
      </Topic>

      <Topic of={7} id="install">
        <p>The program should also run on Meera’s laptop. You copy the folder, start it, and read: <code>ModuleNotFoundError: No module named &apos;numpy&apos;</code>. You installed it on your computer months ago, and forgot about it.</p>
        <p>The following lines go into a terminal. Here you only read them. Try them on your own computer when you need them.</p>
        <h3>pip</h3>
        <p>The packages of other people are collected on a public site, the Python Package Index, short PyPI. The tool <code>pip</code> fetches them from there. Written with <code>python -m</code> in front, it is certain to belong to the Python that you are using. On some computers, the command is called <code>python3</code>.</p>
        <h3>Virtual environments</h3>
        <p>One project needs an old version of a package, and another one the newest. Both can’t be installed in the same place. So each project gets its own: a <strong>virtual environment</strong>, a folder with a Python and its packages.</p>
        <Shown {...listed.create} />
        <p>This makes a folder named <code>.venv</code>. You do it once for each project. Then you switch it on, in every new terminal. The command depends on your system:</p>
        <Shown {...listed.activate} />
        <p>It has worked if <code>(.venv)</code> stands at the beginning of the line. On Windows, PowerShell may refuse with a message about running scripts. The same command works in the older Command Prompt, called cmd.</p>
        <p>From now on, everything you install goes into this folder. If something goes wrong, delete the folder and make a new one. Your own files are not in it.</p>
        <h3>requirements.txt</h3>
        <p>For the next computer, write down what is installed, with the exact versions. The second line does this:</p>
        <Shown {...listed.install} />
        <p>Meera makes an environment too, switches it on, and installs everything from the list:</p>
        <Shown {...listed.again} />
        <h3>Reading versions</h3>
        <p>A version such as 2.4.1 has three parts. By an agreement that many projects follow, the last one changes when mistakes are repaired, the middle one when something is added, and the first one when old programs may stop working. Versions are not decimal numbers, and not texts either:</p>
        <Shown {...shown.versions} />
        <p>As a text, 3.10 would come before 3.9, because 1 comes before 9. Part by part, it is right.</p>
        <Note is="Good practice">
          <p>Put your own files and <code>requirements.txt</code> under version control, but not the folder <code>.venv</code>. It is large, it fits only your computer, and it can be made again at any time.</p>
        </Note>
      </Topic>

      <Topic of={7} id="check">
        <p>In this last task, you read a file like the one that pip reads. It is a small version of what the tool does before it installs anything.</p>
        <Code {...deep.dtRequire} />
        <p>The program is in good order now. It knows its stands, it refuses wrong numbers, and it runs on every laptop of the business. One wish from the first evening is still open.</p>
      </Topic>
    </Doc>
  );
}
