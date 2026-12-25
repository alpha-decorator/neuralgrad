import type { Metadata } from "next";
import { ClassificationAlgos } from "@/components/Algos";
import { Cases } from "@/components/Cases";
import { Doc, Topic } from "@/components/Doc";
import { Emails } from "@/components/Emails";
import { Groups, Vote } from "@/components/Groups";
import { Sorter } from "@/components/Sorter";

export const metadata: Metadata = { title: "Classification", description: "What classification is, where it is used, and how four classification algorithms behave on the same data." };

export default function Page() {
  return (
    <Doc at={2} lead="Classification answers “which one?” The answer is a category from a list you already know.">
      <Topic of={2} id="idea">
        <p>Suppose you run a shop. You want to send each customer an offer they would like, but you have 54 customers and no idea who wants what. So you make a map with one dot for each customer. It shows how often they come and how much they spend.</p>
        <p>Look at the map before you read on. Then follow the shop as new customers walk in.</p>
        <Groups />
        <h3>Two jobs that are easy to mix up</h3>
        <table className="facts">
          <thead><tr><th></th><th>Clustering</th><th>Classification</th></tr></thead>
          <tbody>
            <tr><th>You start with</th><td>Customers and no groups</td><td>Groups that already have names</td></tr>
            <tr><th>You ask</th><td>What groups are there?</td><td>Which group does this one belong to?</td></tr>
            <tr><th>In your shop</th><td>Finding the three clumps</td><td>Placing the next customer</td></tr>
          </tbody>
        </table>
        <h3>How many categories?</h3>
        <p>With two categories, such as spam or not spam, it is called <strong>binary</strong> classification. With more, such as your three groups, it is <strong>multiclass</strong>. Either way, the list of answers is fixed before you start.</p>
      </Topic>

      <Topic of={2} id="cases">
        <p>Your shop sorts customers. Your inbox, your bank and a factory do the same with other things. Each has a fixed list of answers and must choose one:</p>
        <table className="facts">
          <thead><tr><th>Who asks</th><th>What they know</th><th>The possible answers</th></tr></thead>
          <tbody>
            <tr><th>Your inbox</th><td>Links, pushy words</td><td>Spam or inbox</td></tr>
            <tr><th>Your bank</th><td>Amount, distance from home</td><td>Fraud or normal</td></tr>
            <tr><th>A bird app</th><td>Pitch, notes a second</td><td>Owl, pigeon or sparrow</td></tr>
            <tr><th>A factory</th><td>Width, scratches</td><td>Good or faulty</td></tr>
          </tbody>
        </table>
        <p>The model doesn’t only name an answer. It gives every category a score, and the highest one wins. Move one slider slowly and look for the point where the answer flips.</p>
        <Cases kind="category" />
        <h3>What happens at the flip</h3>
        <p>At first only the scores move, and the answer stays the same. Then one small step changes everything. The place where that happens is called the <strong>decision boundary</strong>.</p>
        <p>Close to it, the model is unsure. A score of 51% and a score of 99% both say “spam”, but you shouldn’t trust them equally.</p>
        <p className="fine">The formulas behind these are made up. A real model learns its own from thousands of examples.</p>
      </Topic>

      <Topic of={2} id="decide">
        <p>Back in the shop, a customer walks in who doesn’t quite fit. They are somewhere between two of your groups. You could argue about it all day, or you could ask a simple question: who are they most like?</p>
        <p>That question is already an algorithm:</p>
        <ol className="steps">
          <li><strong>Measure</strong><span>How far is the new customer from everyone else?</span></li>
          <li><strong>Pick</strong><span>Take the few who are closest.</span></li>
          <li><strong>Vote</strong><span>The group with the most votes wins.</span></li>
        </ol>
        <p>Drag the new customer into the gap between two groups and watch the vote split. Then change how many neighbors you ask.</p>
        <Vote />
        <h3>How many should you ask?</h3>
        <dl className="points">
          <div><dt>Only one</dt><dd>Risky. That neighbor might be the odd one out.</dd></div>
          <div><dt>A handful</dt><dd>One strange customer can no longer decide alone.</dd></div>
          <div><dt>Too many</dt><dd>Customers from far away start to vote, and the biggest group tends to win.</dd></div>
        </dl>
        <p>This algorithm is called <strong>k-nearest neighbors</strong>, where k is the number you ask. You met it in the last lesson, where the neighbors gave an average instead of a vote.</p>
      </Topic>

      <Topic of={2} id="mistakes">
        <p>If you put a customer in the wrong group, they get a dull offer. Nobody minds much. Other mistakes cost more, and it matters which way you are wrong.</p>
        <p>Open your inbox. A model has scored ten emails from 0 to 100, and a high score means it looks like spam. It is up to you where to cut. Try to block all the spam without losing a real email.</p>
        <div className="panel small"><Emails /></div>
        <h3>The two mistakes have names</h3>
        <dl className="points">
          <div><dt>False positive</dt><dd>A false alarm. A real email was blocked.</dd></div>
          <div><dt>False negative</dt><dd>A miss. Spam got through.</dd></div>
        </dl>
        <p>Move the cut one way and you get fewer of the first kind and more of the second. Move it back and the opposite happens. No setting fixes both, so you have to know which one hurts more.</p>
        <table className="facts">
          <thead><tr><th></th><th>Worse mistake</th><th>Because</th></tr></thead>
          <tbody>
            <tr><th>Spam filter</th><td>False alarm</td><td>A lost job offer hurts more than one more advert</td></tr>
            <tr><th>Smoke detector</th><td>Miss</td><td>Burnt toast is annoying, a missed fire is deadly</td></tr>
            <tr><th>First test for an illness</th><td>Usually a miss</td><td>A false alarm can be checked, but a missed patient goes home</td></tr>
          </tbody>
        </table>
        <p>The machine gives the score. A person decides where to cut.</p>
      </Topic>

      <Topic of={2} id="algorithms">
        <p>Asking the neighbors was one way to draw a border between groups. There are others, and each one draws in its own style. Here are four of them on the same 70 points.</p>
        <p>The shading shows how the model would label every spot on the map. Orange points ended up on the wrong side.</p>
        <ol className="steps">
          <li><strong>Choose one</strong><span>Is its border straight, stepped or curved?</span></li>
          <li><strong>Change its setting</strong><span>See how the border follows the points.</span></li>
          <li><strong>Compare the scores</strong><span>New data counts more than old.</span></li>
        </ol>
        <ClassificationAlgos />
        <h3>The same trap again</h3>
        <p>Choose SVM and push its freedom to the maximum. It gets every known point right, then does worse on new ones. You saw this with land prices: it is <strong>overfitting</strong>. Compare it with setting 3 or 4.</p>
        <h3>So which one should you choose?</h3>
        <dl className="points">
          <div><dt>Start simple</dt><dd>Try a straight border first. Sometimes it is all you need.</dd></div>
          <div><dt>Compare on new data</dt><dd>A more complex model has to earn its place there.</dd></div>
          <div><dt>Think about who asks why</dt><dd>If you must explain a decision, a small tree is easier to defend.</dd></div>
        </dl>
        <p className="fine">These points are simulated.</p>
      </Topic>

      <Topic of={2} id="check">
        <p>You have now met both kinds of prediction. Your plot of land needed a number. Your shop needed a category. Most first projects in machine learning are one of these two.</p>
        <p>Before anyone chooses an algorithm, they have to answer this: regression or classification?</p>
        <Sorter bins={["Regression", "Classification"]} items={[
          { text: "Will this customer cancel next month?", bin: 1, why: "Yes or no: two categories." },
          { text: "How much will this customer spend next month?", bin: 0, why: "An amount of money is a number." },
          { text: "Which of these five birds is singing?", bin: 1, why: "Five known categories, so multiclass classification." },
          { text: "How many people will visit the museum on Friday?", bin: 0, why: "“How many” asks for a number." },
          { text: "Is this review positive, neutral or negative?", bin: 1, why: "Three categories, even though they have an order." },
        ]} />
      </Topic>
    </Doc>
  );
}
