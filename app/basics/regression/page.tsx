import type { Metadata } from "next";
import { RegressionAlgos } from "@/components/Algos";
import { Cases } from "@/components/Cases";
import { Doc, Topic } from "@/components/Doc";
import { FitLine } from "@/components/FitLine";
import { Land } from "@/components/Land";
import { Sorter } from "@/components/Sorter";

export const metadata: Metadata = { title: "Regression", description: "What regression is, where it is used, and how four regression algorithms behave on the same data." };

export default function Page() {
  return (
    <Doc at={1} lead="Regression answers “how much?” and “how many?” The answer is always a number.">
      <Topic of={1} id="idea">
        <p>Suppose you own a plot of land and want to sell it. Ask too much and nobody calls. Ask too little and you lose money. What is a fair price?</p>
        <p>The sensible thing is to look at what other plots sold for. Watch ten sales come in, one after another. Then choose a size of your own.</p>
        <Land />
        <h3>What the line does for you</h3>
        <p>Each dot is one sale. Together the dots climb, because bigger plots usually cost more. The line sums up that climb. To price your own plot, find its size at the bottom, go up to the line, and read the price on the left. It works even for a size that nobody has sold yet.</p>
        <h3>A number or a category?</h3>
        <p>A price is a number, and predicting a number from past examples is called <strong>regression</strong>. The other common kind of question has a category as its answer, such as “will it sell this month, yes or no?”. That is <strong>classification</strong>, the next lesson. The difference matters when you judge a guess:</p>
        <dl className="points">
          <div><dt>With a number, being close counts</dt><dd>You say $180k and it sells for $185k. That was a good guess.</dd></div>
          <div><dt>With a category, it doesn’t</dt><dd>You say “cat” and it’s a dog. There is no “almost”.</dd></div>
        </dl>
      </Topic>

      <Topic of={1} id="cases">
        <p>Your question about land has the same shape as many others. You know a few things, and you want an amount. Once you notice the shape, you see it everywhere:</p>
        <table className="facts">
          <thead><tr><th>Who asks</th><th>What they know</th><th>What they want</th></tr></thead>
          <tbody>
            <tr><th>A courier</th><td>Distance, traffic</td><td>Minutes until it arrives</td></tr>
            <tr><th>A power company</th><td>Temperature, number of homes</td><td>Electricity needed</td></tr>
            <tr><th>A farmer</th><td>Rain, soil quality</td><td>Size of the harvest</td></tr>
            <tr><th>An ice cream shop</th><td>Temperature, price</td><td>Scoops sold</td></tr>
          </tbody>
        </table>
        <p>Pick one and turn its two inputs. Before you move a slider, guess which way the answer will go.</p>
        <Cases kind="number" />
        <h3>What to notice</h3>
        <p>The land had one input: its size. These have two, and they can work together. Heavy traffic barely matters on a one-mile trip and matters a lot on a fifteen-mile one. In the last lesson you met the word for such inputs: <strong>features</strong>. A real model may use hundreds.</p>
        <p className="fine">The formulas behind these are made up. A real model learns its own from thousands of examples.</p>
      </Topic>

      <Topic of={1} id="line">
        <p>Back to your plot. In the first step, a line simply appeared among the dots, and you trusted it with your price. Where did it come from? Nobody drew it. It was found the same way as the rule for the mangoes:</p>
        <ol className="steps">
          <li><strong>Guess</strong><span>Put a line anywhere, even a bad one.</span></li>
          <li><strong>Measure</strong><span>See how far it misses each dot.</span></li>
          <li><strong>Adjust</strong><span>Move both ends a little, to miss by less.</span></li>
          <li><strong>Repeat</strong><span>Stop when it can’t get any better.</span></li>
        </ol>
        <p>Try it yourself first. Drag the two ends and make the average miss as small as you can. Then let the algorithm have a go, and see who wins.</p>
        <FitLine />
        <h3>Why the misses never reach zero</h3>
        <p>The orange bars are the misses. Even the best line leaves some, because size isn’t the whole story. One plot has a view, another is next to a busy road. A line doesn’t have to touch every dot. It has to be useful for the next one.</p>
        <h3>Don’t ask it about things it hasn’t seen</h3>
        <p>This line has only seen plots between about 500 and 3,000 square feet. Ask it about one ten times larger, and it will answer just as confidently, with nothing to back it up. That mistake is called <strong>extrapolation</strong>, and people make it as easily as machines do.</p>
        <p className="fine">Land prices in this lesson are simulated.</p>
      </Topic>

      <Topic of={1} id="algorithms">
        <p>So far the dots have been kind to you. They almost formed a straight line. In another town, things are less tidy. Small plots are cheap, because you can’t build on them. Prices climb once there is room for a house, and then they level off. No straight line can follow that.</p>
        <p>Here are 26 plots from that town, and four algorithms that want the job. Interview them:</p>
        <ol className="steps">
          <li><strong>Choose one</strong><span>Look at the shape it draws.</span></li>
          <li><strong>Change its setting</strong><span>Watch the shape become simpler or wilder.</span></li>
          <li><strong>Compare the scores</strong><span>Look for the best one on new data.</span></li>
        </ol>
        <RegressionAlgos />
        <h3>Two scores, two different questions</h3>
        <dl className="points">
          <div><dt>On data it has seen</dt><dd>How well does it remember these 26 plots?</dd></div>
          <div><dt>On new data</dt><dd>How well does it do on 40 plots it has never seen? Yours will be like those.</dd></div>
        </dl>
        <p>Now choose nearest neighbors and ask only 1. Its score on old data is perfect, and its score on new data is worse than before. It is like a student who memorized last year’s exam and then meets new questions. That is called <strong>overfitting</strong>.</p>
        <p>The straight line has the opposite problem. It is too simple, so it misses badly on both. That is called <strong>underfitting</strong>. The model you want sits between the two.</p>
      </Topic>

      <Topic of={1} id="check">
        <p>You started with one plot of land. Now you know how a machine turns past examples into a number, and how to tell whether you can trust it.</p>
        <p>Here are four new questions. Ask the same thing each time: is the answer an amount, where being close counts?</p>
        <Sorter bins={["Regression", "Something else"]} items={[
          { text: "How many minutes until the bus arrives?", bin: 0, why: "Minutes are a number, and being off by one is better than being off by ten." },
          { text: "Is this photo a cat or a dog?", bin: 1, why: "The answer is a category, not an amount. That is classification." },
          { text: "How warm will it be tomorrow at noon?", bin: 0, why: "Temperature is a number that can take any value." },
          { text: "Which postcode is this letter for?", bin: 1, why: "A trick one. Postcodes look like numbers, but they are names. Being “close” to the right one doesn’t help." },
        ]} />
      </Topic>
    </Doc>
  );
}
