import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { Beeps } from "@/components/probability/conditional";
import { BottleTree, NoteTree, OrderTree, RainArea, SmallerWorld } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Conditional probability", description: "The forecast changes, two milk bottles are sour, and a machine beeps at a banknote. What does new information do to a probability?" };

export default function Page() {
  return (
    <Doc book="probability" at={1} lead="Three weeks to go. The landlord of the festival place wants 300 rupees rent, and the owner looks at last season’s page once more: 24 of 90 days didn’t bring in the rent. “That is about one in four. I can live with that.” Then Meera comes in with the first forecast: rain.">
      <Topic of={1} id="given">
        <P>{"Last season had 30 rainy days and 60 dry ones. On 21 of the rainy days, the takings didn’t cover the rent. On the dry days, that happened only 3 times. Is one in four still the right number, if you know that it will rain?"}</P>
        <SmallerWorld />
        <P>{"No. The dry days have nothing to do with a rainy festival, so leave them out. What remains is a smaller world of 30 days, and 21 of them didn’t pay: $\\frac{21}{30} = 0.7$. The information “rain” has turned 27% into 70%."}</P>
        <h3>Conditional probability</h3>
        <P>{"A probability under a condition is written with a vertical bar. Read it as “given” or “if”:"}</P>
        <Eq of={"P(A \\mid B) = \\frac{P(A \\cap B)}{P(B)}"} where={[["$P(A \\mid B)$","The probability of A if B has happened. Here: unpaid, given rain."],["$P(A \\cap B)$","The probability of both: $\\frac{21}{90}$."],["$P(B)$","The probability of the condition: $\\frac{30}{90}$. It must not be 0."]]} />
        <P>{"$\\frac{21/90}{30/90} = \\frac{21}{30} = 0.7$. Dividing by $P(B)$ makes the smaller world a whole again, so that its probabilities add up to 1."}</P>
        <h3>The order matters</h3>
        <P>{"Now turn it around. The owner finds an unpaid day in the notebook. How likely was it a rainy one? Now the unpaid days are the whole, and there are 24 of them:"}</P>
        <Facts head={["Question","The whole","Result"]} rows={[["Unpaid, given rain","30 rainy days","$\\frac{21}{30} = 0.70$"],["Rain, given unpaid","24 unpaid days","$\\frac{21}{24} = 0.875$"]]} />
        <Note is="Common mistake"><P>{"Mixing up $P(A \\mid B)$ and $P(B \\mid A)$. Most people with the flu have a headache. But only few people with a headache have the flu. Always ask first: which group is the whole?"}</P></Note>
        <Note is="In machine learning"><P>{"A language model does nothing but this. For every word that can come next, it works out the probability given all the words before it."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["conditional/given"]} />
        <Terms of="conditional/given" />
      </Topic>

      <Topic of={1} id="product">
        <P>{"Ten bottles of milk arrive for a test evening. Asha knows that two of them are sour, but nobody can see which. Dev opens two bottles. What is the probability that both are good?"}</P>
        <P>{"The first one is good with $\\frac{8}{10}$. And the second one? If the first was good, 9 bottles are left, and 7 of them are good. So it is $\\frac{7}{9}$. The first bottle has changed the world for the second."}</P>
        <BottleTree />
        <h3>Multiplication rule</h3>
        <P>{"Think of 90 such evenings. On $\\frac{8}{10}$ of them, so on 72, the first bottle is good. On $\\frac{7}{9}$ of **these**, so on 56, the second one is good too. A share of a share is a product:"}</P>
        <Eq of={"P(A \\cap B) = P(A) \\cdot P(B \\mid A)"} where={[["$P(A)$","The first step: a good bottle, $\\frac{8}{10}$."],["$P(B \\mid A)$","The second step, if the first has happened: $\\frac{7}{9}$."]]} />
        <P>{"$\\frac{8}{10} \\cdot \\frac{7}{9} = \\frac{56}{90} \\approx 0.62$. In a tree, this means: **multiply along the branches**. “Exactly one is good” has two ways, and different ways exclude each other. So **add the ways**: $\\frac{16}{90} + \\frac{16}{90} = \\frac{32}{90} \\approx 0.36$."}</P>
        <h3>Chain rule</h3>
        <P>{"With more steps, each new factor knows everything that happened before:"}</P>
        <Eq of={["P(A \\cap B \\cap C)","= P(A) \\cdot P(B \\mid A) \\cdot P(C \\mid A \\cap B)"]} where={[["$P(C \\mid A \\cap B)$","The third step, if the first two have happened."]]} />
        <P>{"Three good bottles: $\\frac{8}{10} \\cdot \\frac{7}{9} \\cdot \\frac{6}{8} = \\frac{336}{720} \\approx 0.47$."}</P>
        <Note is="Good practice"><P>{"Check your tree in two places. The branches that leave one point add up to 1, and so do all the ends."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["conditional/product"]} />
        <Terms of="conditional/product" />
      </Topic>

      <Topic of={1} id="independence">
        <P>{"Two guests roll the dice, one after the other. The first one wins. What is the chance of the second one now? Still $\\frac{1}{6}$. The dice don’t know what happened before. The bottles did, because one was missing. Here, nothing is missing."}</P>
        <h3>Independence</h3>
        <P>{"Two events are **independent** if one doesn’t change the probability of the other. Then the condition can be left out, and the multiplication rule becomes shorter:"}</P>
        <Eq of={["P(B \\mid A) = P(B)","P(A \\cap B) = P(A) \\cdot P(B)"]} where={[["The first line","Knowing A tells you nothing about B."],["The second line","It follows from the first one, and it is the usual test."]]} />
        <P>{"Both guests win with $\\frac{1}{6} \\cdot \\frac{1}{6} = \\frac{1}{36}$. In the last lesson, you already multiplied $\\frac{5}{6}$ again and again. That was allowed only because the games are independent."}</P>
        <h3>Test it with data</h3>
        <P>{"Are rain and an unpaid day independent? Compare the overlap with the product:"}</P>
        <Steps of={[["Overlap","Rainy and unpaid: $\\frac{21}{90} \\approx 0.233$."],["Product","$\\frac{30}{90} \\cdot \\frac{24}{90} \\approx 0.089$."],["Compare","The two are far apart, so they aren’t independent. Rain and trouble come together much more often than by chance."]]} />
        <h3>Independent or exclusive?</h3>
        <P>{"These two are often mixed up, and they are almost opposites. “The first die shows a 1” and “the first die shows a 6” exclude each other. If you know that it shows a 1, the 6 has become impossible: its chance falls from $\\frac{1}{6}$ to 0. So one tells you a lot about the other. Exclusive events are **never** independent, unless one of them is impossible anyway."}</P>
        <Facts head={["","Overlap","Knowing A"]} rows={[["Mutually exclusive","$P(A \\cap B) = 0$","rules B out"],["Independent","$P(A \\cap B) = P(A) \\cdot P(B)$","changes nothing about B"]]} />
        <Note is="Common mistake"><P>{"Multiplying because it is convenient. If two coolers hang on the same cable, both fail together when the cable breaks. Then 0.1 · 0.1 is far too small. Ask first whether one thing could influence both."}</P></Note>
        <Note is="In machine learning"><P>{"The classifier Naive Bayes assumes that the words of a mail are independent, as soon as you know whether it is spam. That isn’t true, which is why it is called naive. It often works well anyway."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["conditional/independence"]} />
        <Terms of="conditional/independence" />
      </Topic>

      <Topic of={1} id="total">
        <P>{"Three weeks before the festival, a forecast says little. The owner asks: “And if I don’t know the weather? What is the chance that I can’t pay the rent?” You know the answer for rain, 0.7, and for dry weather, 0.05. The rain itself has a chance of one third."}</P>
        <h3>Split into cases</h3>
        <P>{"It rains or it doesn’t. The two cases exclude each other, and there is no third one. So follow both ways and add them:"}</P>
        <RainArea />
        <Eq of={"P(A) = P(A \\mid B) \\cdot P(B) + P(A \\mid B^c) \\cdot P(B^c)"} where={[["$A$","The event you ask about: an unpaid day."],["$B$, $B^c$","The cases: rain, no rain."]]} />
        <P>{"$0.7 \\cdot \\frac{1}{3} + 0.05 \\cdot \\frac{2}{3} = 0.233 + 0.033 = 0.267$. That is exactly $\\frac{24}{90}$, the number that the owner started with. It was a weighted mean of the two cases all the time."}</P>
        <h3>Law of total probability</h3>
        <P>{"With more than two cases, the sum has more terms:"}</P>
        <Eq of={"P(A) = \\sum_{i} P(A \\mid B_i) \\cdot P(B_i)"} where={[["$B_i$","The cases. They exclude each other, and together they cover everything."],["$P(B_i)$","The weight of case i. All weights add up to 1."]]} />
        <P>{"For the day itself, Meera expects rain with 60%. Then the risk is $0.7 \\cdot 0.6 + 0.05 \\cdot 0.4 = 0.44$. Only the weights have changed."}</P>
        <Note is="Common mistake"><P>{"Taking the plain mean of 0.7 and 0.05. It would be right only if rain and dry days were equally frequent."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["conditional/total"]} />
        <Terms of="conditional/total" />
      </Topic>

      <Topic of={1} id="bayes">
        <P>{"At the last festival, people paid with fake notes. The owner buys a machine that tests them. It beeps for 90% of the fake notes, and by mistake also for 5% of the real ones. About 2% of the notes at such festivals are fake. On the first test evening, it beeps at the note of a friendly old guest. Dev whispers: “90%. Call the police.”"}</P>
        <Beeps />
        <h3>Count the notes</h3>
        <P>{"Percentages of percentages are hard to imagine. Whole notes aren’t. Take 1,000 of them:"}</P>
        <NoteTree />
        <P>{"Of 67 beeps, 18 are right: $\\frac{18}{67} \\approx 0.27$. So the old guest is probably honest. The machine isn’t bad. But there are so many real notes that even 5% of them are more than 90% of the few fake ones."}</P>
        <h3>Bayes’ theorem</h3>
        <P>{"The same calculation with letters. F is “fake” and B is “beep”:"}</P>
        <Eq of={"P(F \\mid B) = \\frac{P(B \\mid F) \\cdot P(F)}{P(B)}"} where={[["$P(F)$","The **prior**: the share of fakes before the test, 0.02."],["$P(B \\mid F)$","The **likelihood**: a beep if the note is fake, 0.9."],["$P(B)$","All beeps, right and wrong. You get them from the law of total probability."],["$P(F \\mid B)$","The **posterior**: fake, after a beep."]]} />
        <Steps of={[["Above the line","$0.9 \\cdot 0.02 = 0.018$."],["Below the line","$0.9 \\cdot 0.02 + 0.05 \\cdot 0.98 = 0.018 + 0.049 = 0.067$."],["Divide","$\\frac{0.018}{0.067} \\approx 0.27$."]]} />
        <P>{"Where does the formula come from? The chance of “fake and beep” can be written in two orders: $P(B) \\cdot P(F \\mid B)$ and $P(F) \\cdot P(B \\mid F)$. Both are the same number. Divide by $P(B)$, and there it is."}</P>
        <P>{"The beep wasn’t useless. It has raised the suspicion from 2% to 27%. A second, independent test would now start from 27%, and not from 2%. Yesterday’s posterior is today’s prior."}</P>
        <Note is="Common mistake"><P>{"Forgetting how rare the thing is. This is called the base rate fallacy, and doctors fall for it as well. If a disease is rare, most positive tests can come from healthy people."}</P></Note>
        <Note is="In machine learning"><P>{"You have met these numbers before. The likelihood 0.9 is the recall of the machine, and the posterior 0.27 its precision. This is why a model with a high recall can still have a poor precision if the class is rare."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["conditional/bayes"]} />
        <Terms of="conditional/bayes" />
      </Topic>

      <Topic of={1} id="check">
        <P>{"The old guest gets a tea on the house. Then the owner sorts the questions of the week. In each of them, something is already known. Find out what, before you calculate."}</P>
        <Sums of={exercises["conditional/check"]} figs={{ "pb-c2-tree": <OrderTree /> }} />
      </Topic>
    </Doc>
  );
}
