import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Steps, Terms } from "@/components/Text";
import { AtLeastOne, LongRun } from "@/components/probability/events";
import { DiceGrid, SixOverlap } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Events", description: "The tea business gets the place at the gate of the town festival, and a dice game should bring guests. Which sum should win?" };

export default function Page() {
  return (
    <Doc book="probability" at={0} lead="The fourth stand has the best place of the whole town festival: right at the gate. The owner wants a game that makes people stop. Whoever buys a tea may roll two dice, and one particular sum wins a glass cup, which costs the owner 30 rupees. Which sum should it be? The festival is in four weeks, and nobody can try it out before.">
      <Topic of={0} id="sample-space">
        <P>{"Dev says: “It doesn’t matter which sum we take. There are eleven of them, from 2 to 12, and each one comes in one of eleven games.” That sounds reasonable. Before you read on, make a decision: would you rather bet on a 2 or on a 7?"}</P>
        <P>{"A 2 needs a 1 on both dice. For a 7, there are several ways: 1 and 6, 2 and 5, 3 and 4. So the sums aren’t alike. To see how different they are, write down everything that can happen."}</P>
        <h3>Sample space</h3>
        <P>{"Imagine that one die is red and the other one blue. Then (3, 4) and (4, 3) are two different results, and each die has 6 sides. With the multiplication rule from Counting, there are $6 \\cdot 6 = 36$ of them:"}</P>
        <DiceGrid />
        <P>{"Each field is one **outcome**. All outcomes together are the **sample space**, written as the Greek letter $\\Omega$ (say “omega”). It is a set, as in Basic math:"}</P>
        <Eq of={"\\Omega = \\{(1, 1), (1, 2), \\ldots, (6, 6)\\}, \\quad |\\Omega| = 36"} where={[["$\\Omega$","The set of all outcomes."],["$|\\Omega|$","The number of its elements."]]} />
        <h3>Event</h3>
        <P>{"“The sum is 7” isn’t a single outcome. It is a group of them, a part of the sample space. Such a part is called an **event**:"}</P>
        <Eq of={"A = \\{(1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)\\}"} where={[["$A$","The event “the sum is 7”, with 6 outcomes."]]} />
        <P>{"The event “the sum is 2” has only one outcome, (1, 1). You can see Dev’s mistake in the grid: the 11 sums cover areas of very different size."}</P>
        <Note is="Common mistake"><P>{"Listing results that aren’t equally likely, and then counting them. The eleven sums are a correct list of what can happen, but not a good one for counting. Go down to the level where nothing is preferred: the single pairs."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["events/sample-space"]} />
        <Terms of="events/sample-space" />
      </Topic>

      <Topic of={0} id="chance">
        <P>{"The owner looks at the grid. “Fine, 7 has the most fields. But what do I get from that? I want to know how many cups I have to buy.”"}</P>
        <h3>Counting equally likely outcomes</h3>
        <P>{"The dice are fair, so none of the 36 outcomes is preferred. Then the probability of an event is its share of the sample space:"}</P>
        <Eq of={"P(A) = \\frac{|A|}{|\\Omega|}"} where={[["$P(A)$","The probability of the event A, a number from 0 to 1."],["$|A|$","The number of outcomes in A."],["$|\\Omega|$","The number of all outcomes. They must be equally likely."]]} />
        <P>{"For the sum 7, it is $\\frac{6}{36} = \\frac{1}{6} \\approx 0.167$, or 16.7%. For the sum 2, it is $\\frac{1}{36} \\approx 0.028$. So a 7 comes six times as often. An event that can’t happen has the probability 0, and one that always happens has 1."}</P>
        <h3>What a probability promises</h3>
        <P>{"One game is won or lost. What does 0.167 mean then? Play, and watch the share of the games that were won."}</P>
        <LongRun />
        <P>{"In a few games, almost anything can happen. In many games, the share of wins, the **relative frequency**, comes close to the probability. This is the **law of large numbers**. For 600 guests, the owner should expect about $600 \\cdot \\frac{1}{6} = 100$ winners, a few more or a few less."}</P>
        <h3>When you can’t count</h3>
        <P>{"Rain has no 36 equal fields. Here you go the other way: you take the relative frequency as an estimate. In the last season, it rained on 30 of 90 days. So the estimate for a rainy day is $\\frac{30}{90} \\approx 0.33$. It is only as good as the data behind it."}</P>
        <Note is="Common mistake"><P>{"Believing that a 7 is due after ten games without one. The dice have no memory. The share comes close to 16.7% because new games outweigh the old ones, and not because the dice make up for anything."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["events/chance"]} />
        <Terms of="events/chance" />
      </Topic>

      <Topic of={0} id="rules">
        <P>{"Dev has another idea for the poster: “A six on either die wins a sweet.” One die shows a six with 1 in 6. There are two dice. So is it 2 in 6?"}</P>
        <P>{"Test the idea with more dice. With six dice, it would be 6 in 6, a certain win. But six dice often show no six at all. Something is counted twice."}</P>
        <SixOverlap />
        <h3>Addition rule</h3>
        <P>{"The column has 6 fields and the row has 6 fields. But the field (6, 6) lies in both. If you add $6 + 6$, you count it twice, so you have to take it away once: 11 fields. You know this from sets, where it was $|A \\cup B|$. For probabilities, it is:"}</P>
        <Eq of={"P(A \\cup B) = P(A) + P(B) - P(A \\cap B)"} where={[["$A \\cup B$","“A or B”. Both together are allowed."],["$A \\cap B$","“A and B”, the overlap."]]} />
        <P>{"$\\frac{6}{36} + \\frac{6}{36} - \\frac{1}{36} = \\frac{11}{36} \\approx 0.31$, and not 0.33."}</P>
        <P>{"Some events have no overlap. The sum can’t be 7 and 11 at the same time. Such events are **mutually exclusive**, and then you only add: $P(7 \\text{ or } 11) = \\frac{6}{36} + \\frac{2}{36} = \\frac{8}{36}$."}</P>
        <h3>Complement</h3>
        <P>{"“No six at all” is everything outside the marked fields. An event and its opposite, its **complement**, together fill the whole sample space:"}</P>
        <Eq of={"P(A^c) = 1 - P(A)"} where={[["$A^c$","“Not A”, the complement of A."]]} />
        <P>{"No six: $5 \\cdot 5 = 25$ of 36 fields. So at least one six has $1 - \\frac{25}{36} = \\frac{11}{36}$, the same as before. This way is shorter, and it also works for many tries, where the overlaps get out of hand."}</P>
        <h3>At least one</h3>
        <P>{"Several guests play for the 7, one after the other. Each one loses with $\\frac{5}{6}$. For two guests, there are $36 \\cdot 36$ equally likely outcomes, and in $30 \\cdot 30$ of them, both lose. That is $\\frac{5}{6} \\cdot \\frac{5}{6}$. For n guests, the factor stands there n times:"}</P>
        <Eq of={"P(\\text{at least one wins}) = 1 - \\left(\\frac{5}{6}\\right)^n"} where={[["$n$","The number of guests who play."],["$\\left(\\frac{5}{6}\\right)^n$","The probability that all of them lose."]]} />
        <AtLeastOne />
        <Note is="Good practice"><P>{"Read the question once more and look for the words “at least one”. They almost always mean: work out “none”, and take it away from 1."}</P></Note>
        <h3>The three axioms</h3>
        <P>{"Everything in this lesson follows from three rules. Andrey Kolmogorov wrote them down in 1933, and they hold for dice, for rain and for the probabilities that a neural network gives."}</P>
        <Steps of={[["Never negative","$P(A) \\ge 0$ for each event."],["The whole is 1","$P(\\Omega) = 1$: something always happens."],["Parts add up","If A and B exclude each other, $P(A \\cup B) = P(A) + P(B)$. The same holds for an endless row of events that exclude each other."]]} />
        <h3>Exercise</h3>
        <Sums of={exercises["events/rules"]} />
        <Terms of="events/rules" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"The owner chooses the 7: frequent enough to make people stop, and rare enough to pay for. Now show that you can judge such games yourself. Nine questions wait for you, the first ones short, the last ones with a small trap."}</P>
        <Sums of={exercises["events/check"]} />
      </Topic>
    </Doc>
  );
}
