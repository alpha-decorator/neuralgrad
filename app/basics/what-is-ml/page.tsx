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
        <p>An algorithm is a list of clear steps that turns something you have into something you want. A recipe is one. So is the way you learned to add long numbers on paper.</p>
        <p>What you start with is the <strong>input</strong>, what you end with is the <strong>output</strong>. Each step has to be exact, because a computer never guesses what you meant.</p>
        <Recipe />
      </Topic>

      <Topic of={0} id="strengths">
        <p>When people can write down every step, a traditional algorithm is hard to beat. It is fast, it gives the same answer every time, and you can check why it did what it did.</p>
        <SortDemo />
        <p>Finding a route, working out a salary, searching a list of a million names: all solved this way, and there is no reason to change them.</p>
      </Topic>

      <Topic of={0} id="limits">
        <p>Now try something a five-year-old can do: recognize a handwritten 7. You know one when you see it. Writing down how you know is another matter.</p>
        <Digit />
        <p>You could add a rule for the tilted 7, another for the crossed 7 and an exception for the 9. Then someone with different handwriting arrives. The list of rules never ends.</p>
        <h3>Three signs that rules won’t be enough</h3>
        <dl className="points">
          <div><dt>You can’t explain it</dt><dd>You recognize faces, voices and handwriting without knowing the steps yourself.</dd></div>
          <div><dt>There are too many cases</dt><dd>Every photo of a cat is different. No list of rules covers them all.</dd></div>
          <div><dt>It keeps changing</dt><dd>Spammers read the rules too. A filter written last year is already out of date.</dd></div>
        </dl>
      </Topic>

      <Topic of={0} id="learning">
        <p>A machine learning algorithm doesn’t contain the rule. It contains a way to <strong>find</strong> the rule: make a guess, measure the mistakes, adjust, repeat.</p>
        <p>Try both approaches on forty mangoes. First write a rule by hand, then let the examples find one.</p>
        <div className="panel small"><Mango /></div>
        <h3>The five words you need</h3>
        <Words />
      </Topic>

      <Topic of={0} id="history">
        <p>It took twelve hundred years, one unfinished machine and a very long winter.</p>
        <Story chapters={mlStory} />
      </Topic>

      <Topic of={0} id="difference">
        <p>Both run on the same computer. What changes is what you put in and what you get out.</p>
        <div className="panel small"><Swap /></div>
        <p>Ordinary code is exact and easy to check, but only covers what its author understood. A model needs plenty of good examples and improves by training again. It is usually right, never guaranteed.</p>
        <h3>Which one would you use?</h3>
        <Sorter bins={["Write a rule", "Learn from examples"]} items={[
          { text: "Add 18% tax to a bill.", bin: 0, why: "The rule is known and exact. Learning it from examples would only add mistakes." },
          { text: "Recognize your friend’s face in a photo.", bin: 1, why: "You can do it, but you can’t write down how. Examples can show what words can’t." },
          { text: "Lock an account after five wrong passwords.", bin: 0, why: "It’s a simple decision that somebody made. Write it down." },
          { text: "Turn messy handwriting into text.", bin: 1, why: "Everyone writes differently, so there are far too many cases for rules." },
        ]} />
      </Topic>

      <Topic of={0} id="benefits">
        <dl className="points">
          <div><dt>Solves problems we can’t write rules for</dt><dd>Speech, images, translation.</dd></div>
          <div><dt>Adapts</dt><dd>When the world changes, train it on new examples instead of rewriting the code.</dd></div>
          <div><dt>Finds patterns people miss</dt><dd>It can weigh hundreds of clues at once.</dd></div>
          <div><dt>Works at any scale</dt><dd>One model can check millions of payments a day.</dd></div>
        </dl>
        <h3>And what to be careful about</h3>
        <dl className="points">
          <div><dt>It copies its examples</dt><dd>If past decisions were unfair, the model learns to be unfair too.</dd></div>
          <div><dt>It is sometimes wrong</dt><dd>Someone has to decide how many mistakes are acceptable, and who checks them.</dd></div>
        </dl>
      </Topic>
    </Doc>
  );
}
