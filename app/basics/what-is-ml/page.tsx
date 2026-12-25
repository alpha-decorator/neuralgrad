import type { Metadata } from "next";
import { Digit } from "@/components/Digit";
import { Doc, Topic } from "@/components/Doc";
import { Mango } from "@/components/Mango";
import { Recipe } from "@/components/Recipe";
import { Sorter } from "@/components/Sorter";
import { Story } from "@/components/Story";
import { SortDemo } from "@/components/SortDemo";
import { Swap } from "@/components/Swap";
import { Words } from "@/components/Words";
import { mlStory } from "@/lib/history";

export const metadata: Metadata = { title: "What machine learning is", description: "What an algorithm is, where traditional ones fail, and how machine learning works, with a short illustrated history." };

export default function Page() {
  return (
    <Doc at={0} lead="Computers follow instructions. Machine learning is what we do when nobody knows how to write the instructions.">
      <Topic of={0} id="algorithm">
        <p>Suppose you teach a friend to make tea over the phone. “Put the bag in,” you say, and they know which cup you mean. A computer wouldn’t. It does exactly what you tell it, in exactly the order you say it.</p>
        <p>A list of steps that is clear enough for a computer is called an <strong>algorithm</strong>. Every algorithm has three parts:</p>
        <dl className="points">
          <div><dt>Input</dt><dd>What you start with: water, a tea bag, a cup.</dd></div>
          <div><dt>Steps</dt><dd>What to do, in order, with nothing left to guess.</dd></div>
          <div><dt>Output</dt><dd>What you end up with: a cup of tea.</dd></div>
        </dl>
        <Recipe />
        <h3>The order matters as much as the steps</h3>
        <p>Try it once in the wrong order. Every step is still a sensible one, and there is still no tea. Many bugs in real programs are like this. The computer did what it was told, but it was told the wrong thing.</p>
        <h3>You already use algorithms every day</h3>
        <table className="facts">
          <thead><tr><th>Algorithm</th><th>Input</th><th>Output</th></tr></thead>
          <tbody>
            <tr><th>Adding on paper</th><td>Two long numbers</td><td>Their sum</td></tr>
            <tr><th>A map app</th><td>Where you are and where you’re going</td><td>A route</td></tr>
            <tr><th>A cash register</th><td>The price of each item</td><td>The total</td></tr>
          </tbody>
        </table>
      </Topic>

      <Topic of={0} id="strengths">
        <p>Tea needs five steps. The same idea also runs banks, maps and airports, with thousands of steps instead of five. They work because somebody could sit down and write every step out.</p>
        <p>Here is a real algorithm that has been used for decades. Its job is to put things in order. It only ever looks at two neighbors at a time, and that turns out to be enough. Go one step at a time first, then let it run.</p>
        <SortDemo />
        <h3>What you just saw</h3>
        <p>The computer has no idea what a tall bar is, and it never sees the whole picture. It follows one small rule until there is nothing left to swap. It doesn’t get bored, lose count or take a shortcut.</p>
        <h3>Why this way of working is so good</h3>
        <dl className="points">
          <div><dt>Always the same answer</dt><dd>The same list gives the same result today, tomorrow and on any computer.</dd></div>
          <div><dt>You can check it</dt><dd>If something looks wrong, you can read the steps and find the reason.</dd></div>
          <div><dt>It needs no examples</dt><dd>It works on the very first list, because the rule is already complete.</dd></div>
        </dl>
        <p>Finding a route, working out a salary, searching a million names: all of these are solved this way, and there is no reason to change them.</p>
      </Topic>

      <Topic of={0} id="limits">
        <p>After all that success, it is tempting to think there is a recipe for everything. So let’s write one for something a five-year-old can do: recognize a handwritten 7.</p>
        <p>You know a 7 when you see it. But <em>how</em> do you know? Here is a fair first try, with three rules. Go through the five samples and see where they break.</p>
        <Digit />
        <h3>What went wrong</h3>
        <p>The rules weren’t careless. Each one is true of a neat 7. But the tilted 7 has no flat top, the crossed 7 has a line through its middle, and that 9 happens to pass all three.</p>
        <p>You could add a rule for each of them. Then someone with different handwriting arrives, you patch the rules again, and the patch breaks a 7 that used to work. The list never ends.</p>
        <h3>Three signs that rules won’t be enough</h3>
        <dl className="points">
          <div><dt>You can’t explain it</dt><dd>You recognize faces, voices and handwriting without knowing the steps yourself.</dd></div>
          <div><dt>There are too many cases</dt><dd>Every photo of a cat is different. No list of rules covers them all.</dd></div>
          <div><dt>It keeps changing</dt><dd>Spammers read the rules too. A filter written last year is already out of date.</dd></div>
        </dl>
      </Topic>

      <Topic of={0} id="learning">
        <p>The rules for the 7 failed because <em>we</em> had to write them. A child never gets such a list. Somebody points and says “that’s a 7”, many times, until the child just knows. What if a computer could learn like that?</p>
        <p>That is the idea of machine learning. The algorithm doesn’t contain the rule. It contains a way to <strong>find</strong> the rule:</p>
        <ol className="steps">
          <li><strong>Guess</strong><span>Start with any rule, even a bad one.</span></li>
          <li><strong>Measure</strong><span>Try it on examples and count the mistakes.</span></li>
          <li><strong>Adjust</strong><span>Change the rule a little, so it makes fewer.</span></li>
          <li><strong>Repeat</strong><span>Do it again, hundreds of times.</span></li>
        </ol>
        <h3>Which mangoes are ripe?</h3>
        <p>Suppose you have forty mangoes, and you know how soft and how yellow each one is. First write the rule yourself with the slider, and get as many right as you can. Then let the computer learn from the same forty.</p>
        <div className="panel small"><Mango /></div>
        <h3>What you just saw</h3>
        <p>Your slider could only use softness. The line it learned leans to one side, because it weighs softness <em>and</em> color together. Nobody told it to. That was simply the way to make fewer mistakes.</p>
        <p>Then a new variety arrived, and the old rule failed. Nobody rewrote the code. It got new examples and learned again.</p>
        <h3>The five words you need</h3>
        <p>These five words come up in every lesson from here on. Tap each one to see what it means in a small table of mangoes.</p>
        <Words />
      </Topic>

      <Topic of={0} id="history">
        <p>One question has been hiding behind this whole lesson: can a machine ever do more than it is told? People have argued about it for almost two hundred years. This is how the argument went, one chapter at a time.</p>
        <Story chapters={mlStory} />
        <h3>Why it took so long</h3>
        <p>People were already teaching machines in the 1950s. It took another sixty years for three things to come together:</p>
        <dl className="points">
          <div><dt>A method</dt><dd>Sending mistakes backward, so that networks with many layers could learn.</dd></div>
          <div><dt>Examples</dt><dd>Millions of labeled pictures, which only the internet could supply.</dd></div>
          <div><dt>Speed</dt><dd>Chips built for video games, which turned out to be perfect for this kind of math.</dd></div>
        </dl>
      </Topic>

      <Topic of={0} id="difference">
        <p>Think back to the 7 and the mangoes. For the 7, you started with the rules. For the mangoes, you started with examples, and the rule came out at the end. It was the same computer both times. Two things just changed places.</p>
        <div className="panel small"><Swap /></div>
        <h3>Side by side</h3>
        <table className="facts">
          <thead><tr><th></th><th>Traditional</th><th>Machine learning</th></tr></thead>
          <tbody>
            <tr><th>You provide</th><td>The rules</td><td>Examples with their answers</td></tr>
            <tr><th>You get</th><td>Answers</td><td>A rule, called a model, that gives answers</td></tr>
            <tr><th>If it’s wrong</th><td>You find the faulty step and fix it</td><td>You give it better examples and train it again</td></tr>
            <tr><th>Can you explain it?</th><td>Yes, line by line</td><td>Often only partly</td></tr>
            <tr><th>How sure is it?</th><td>Exact, if the rules are right</td><td>Usually right, never guaranteed</td></tr>
          </tbody>
        </table>
        <h3>Which one would you use?</h3>
        <p>Neither is better. They suit different problems. For each job below, ask yourself: could I write down every step?</p>
        <Sorter bins={["Write a rule", "Learn from examples"]} items={[
          { text: "Add 18% tax to a bill.", bin: 0, why: "The rule is known and exact. Learning it from examples would only add mistakes." },
          { text: "Recognize your friend’s face in a photo.", bin: 1, why: "You can do it, but you can’t write down how. Examples can show what words can’t." },
          { text: "Lock an account after five wrong passwords.", bin: 0, why: "It’s a simple decision that somebody made. Write it down." },
          { text: "Turn messy handwriting into text.", bin: 1, why: "Everyone writes differently, so there are far too many cases for rules." },
        ]} />
      </Topic>

      <Topic of={0} id="benefits">
        <p>By now, learning from examples may sound like the answer to everything. It isn’t. Think of a model as a very fast student. It learns whatever you show it, and that includes your mistakes.</p>
        <h3>What it does well</h3>
        <dl className="points">
          <div><dt>Solves problems we can’t write rules for</dt><dd>Understanding speech, reading images, translating between languages.</dd></div>
          <div><dt>Adapts</dt><dd>When the world changes, you train it on new examples instead of rewriting the code.</dd></div>
          <div><dt>Finds patterns people miss</dt><dd>It can weigh hundreds of clues at once, for millions of cases a day.</dd></div>
        </dl>
        <h3>Where to be careful</h3>
        <dl className="points">
          <div><dt>It copies its examples</dt><dd>If past decisions were unfair, the model learns to be unfair too.</dd></div>
          <div><dt>It is sometimes wrong</dt><dd>Someone has to decide how many mistakes are acceptable, and who checks them.</dd></div>
          <div><dt>It needs good data</dt><dd>With too few examples, or messy ones, it learns the wrong lesson.</dd></div>
        </dl>
        <h3>It has really happened</h3>
        <p>Amazon once built a tool to rate job applications. It learned from ten years of past applications, and most of those came from men. So it learned to mark down résumés that included the word “women’s”. Amazon dropped the tool, and Reuters reported the story in 2018. Nobody had written that rule. It was in the examples.</p>
        <h3>Three questions to ask first</h3>
        <ol className="steps">
          <li><strong>Can I write the rule?</strong><span>If you can, do that. It’s simpler and exact.</span></li>
          <li><strong>Do I have good examples?</strong><span>Enough of them, with correct answers.</span></li>
          <li><strong>What if it’s wrong?</strong><span>Know who gets hurt, and who will notice.</span></li>
        </ol>
      </Topic>
    </Doc>
  );
}
