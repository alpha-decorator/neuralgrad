import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Steps, Terms } from "@/components/Text";
import { Averages } from "@/components/probability/expectation";
import { CostBoard, SameMean } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Expectation and variance", description: "Will the dice game ruin the owner? One number for the long run, one for the risk, and the reason why many games are calmer than one." };

export default function Page() {
  return (
    <Doc book="probability" at={3} lead="The owner has a sleepless night. 400 guests may play, and each win costs a glass cup for 30 rupees. In the worst case, all of them win: 12,000 rupees. In the best case, nobody does. “I don’t want the best or the worst case. I want to know what it will cost me.”">
      <Topic of={3} id="mean">
        <P>{"Start with one single game. Let K be its cost in rupees. K is 0 or 30. Before you calculate, guess: how much should the owner put aside for each guest?"}</P>
        <P>{"Think of 600 games. About 100 of them are won and cost 30 rupees each, so 3,000 rupees together. Divided by 600 games, that is 5 rupees per game."}</P>
        <h3>Expected value</h3>
        <P>{"You get the same number without the 600 games. Multiply each value by its probability, and add:"}</P>
        <Eq of={"E(X) = \\sum_{x} x \\cdot p(x)"} where={[["$E(X)$","The **expected value** of X, also written as $\\mu$."],["$x$","A possible value, here 0 or 30."],["$p(x)$","Its probability."]]} />
        <P>{"$E(K) = 0 \\cdot \\frac{5}{6} + 30 \\cdot \\frac{1}{6} = 5$ rupees. It is a weighted mean, and the weights are the probabilities."}</P>
        <CostBoard />
        <P>{"As with the mean of data, the expected value is the point of balance. The name can mislead: you never “expect” a game to cost 5 rupees. It costs 0 or 30."}</P>
        <h3>For a continuous variable</h3>
        <P>{"If X has a density, the sum becomes an integral. For the milk cart:"}</P>
        <Eq of={"E(T) = \\int_0^{30} t \\cdot \\frac{30 - t}{450} \\, dt = 10"} where={[["$t$","The value."],["$\\frac{30 - t}{450} \\, dt$","The probability of a tiny stretch around t."]]} />
        <P>{"On average, the cart is 10 minutes late, a third of the way into the triangle."}</P>
        <h3>A fair price</h3>
        <P>{"If the owner took 5 rupees for each game, nobody would win or lose in the long run. Such a game is called **fair**. Every lottery and every insurance takes more than that, and lives on the difference."}</P>
        <Note is="Common mistake"><P>{"Planning a single case with the expected value. It speaks about many repetitions. For one game, look at the possible values too."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["expectation/mean"]} />
        <Terms of="expectation/mean" />
      </Topic>

      <Topic of={3} id="linear">
        <P>{"Now Dev has wishes. The prize should be a better cup for 45 rupees. Each game also costs 1 rupee for the paper of the tickets. And there are 400 games, not one. Do you have to write new tables for all that?"}</P>
        <h3>Factor and constant</h3>
        <P>{"If every prize becomes 1.5 times as expensive, so does the average. If each game costs 1 rupee more, so does the average. So the new cost is $1.5 \\cdot K + 1$, and its expected value $1.5 \\cdot 5 + 1 = 8.5$ rupees:"}</P>
        <Eq of={"E(aX + b) = a \\cdot E(X) + b"} where={[["$a$","A factor, here 1.5."],["$b$","A constant, here 1."]]} />
        <h3>Sums</h3>
        <P>{"For 400 games, there is a cost for each one, and you add them up. The expected value goes through the sum:"}</P>
        <Eq of={"E(X + Y) = E(X) + E(Y)"} where={[["$X$, $Y$","Any two random variables. They **don’t** have to be independent."]]} />
        <P>{"With the old prize, 400 games cost $400 \\cdot 5 = 2000$ rupees on average. That is far from the 12,000 of the sleepless night. Nobody wants to write down a table with all the possible results of 400 games, and with this rule, nobody has to."}</P>
        <P>{"Together, the two rules are called the **linearity of expectation**. The word is the same as in Linear algebra, and so is the idea: factors and sums may be pulled out."}</P>
        <h3>Count with zeros and ones</h3>
        <P>{"Here is a trick that uses this rule. Let $I_k$ be 1 if guest k wins, and 0 if not. Then $E(I_k) = 1 \\cdot \\frac{1}{6} + 0 \\cdot \\frac{5}{6} = \\frac{1}{6}$: the expected value of such a variable is the probability itself. The number of winners is $I_1 + I_2 + \\ldots + I_{400}$, so on average $400 \\cdot \\frac{1}{6} \\approx 66.7$ cups."}</P>
        <Note is="Common mistake"><P>{"Doing the same with products or squares. $E(X^2)$ isn’t $E(X)^2$. For the cost of a game, $E(K^2) = 900 \\cdot \\frac{1}{6} = 150$, but $E(K)^2 = 25$. This difference will soon have a name. If X and Y are **independent**, $E(X \\cdot Y) = E(X) \\cdot E(Y)$ holds. In general, it doesn’t."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["expectation/linear"]} />
        <Terms of="expectation/linear" />
      </Topic>

      <Topic of={3} id="variance">
        <P>{"Dev has two more ideas. Instead of the dice, every guest could get a sweet for 5 rupees. Or there is one big lottery: with 1 in 100, a guest wins 500 rupees. In all three games, the owner pays 5 rupees on average. Which one would you choose?"}</P>
        <SameMean />
        <P>{"The average is the same, but the owner would sleep badly with the lottery. If three guests win in the first hour, 1,500 rupees are gone. What differs is how far the results lie from their average."}</P>
        <h3>Variance</h3>
        <P>{"In Descriptive statistics, the variance was the mean squared distance from the mean. Here it is the same, with probabilities as weights:"}</P>
        <Eq of={"\\text{Var}(X) = E\\big((X - \\mu)^2\\big) = \\sum_{x} (x - \\mu)^2 \\cdot p(x)"} where={[["$\\mu$","The expected value of X."],["$(x - \\mu)^2$","The squared distance of a value from it."]]} />
        <P>{"For the dice game with $\\mu = 5$:"}</P>
        <Steps of={[["Value 0","$(0 - 5)^2 \\cdot \\frac{5}{6} = 25 \\cdot \\frac{5}{6} \\approx 20.83$."],["Value 30","$(30 - 5)^2 \\cdot \\frac{1}{6} = 625 \\cdot \\frac{1}{6} \\approx 104.17$."],["Add","$\\text{Var}(K) = 125$, in squared rupees."],["Take the root","$\\sigma = \\sqrt{125} \\approx 11.2$ rupees, the **standard deviation**."]]} />
        <h3>The shorter way</h3>
        <P>{"If you multiply out the square, a formula remains that is faster by hand:"}</P>
        <Eq of={"\\text{Var}(X) = E(X^2) - E(X)^2"} where={[["$E(X^2)$","The mean of the squares: square first."],["$E(X)^2$","The square of the mean: square last."]]} />
        <P>{"$150 - 25 = 125$. For the lottery: $E(X^2) = \\frac{500^2}{100} = 2500$, so $2500 - 25 = 2475$ and $\\sigma \\approx 49.7$ rupees. For the sweet, every result is 5, so the variance is 0."}</P>
        <h3>Factor and constant</h3>
        <P>{"An extra cost of 1 rupee per game moves all values equally and changes no distance. A factor stretches all distances, and in the variance, it counts squared:"}</P>
        <Eq of={"\\text{Var}(aX + b) = a^2 \\cdot \\text{Var}(X)"} where={[["$a$","The factor. The standard deviation grows by $|a|$."],["$b$","The constant. It disappears."]]} />
        <Note is="Common mistake"><P>{"Reading only the average. Two plans with the same expected value can carry completely different risks. Always ask for the spread as well."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["expectation/variance"]} />
        <Terms of="expectation/variance" />
      </Topic>

      <Topic of={3} id="many">
        <P>{"One game of the lottery is a gamble. But an insurance company takes thousands of such gambles, and it is one of the calmest businesses there is. How can that be?"}</P>
        <Averages />
        <h3>The variance of a sum</h3>
        <P>{"If one game is expensive, the next one doesn’t have to be. Good and bad luck partly balance each other. For **independent** variables, the variances add up:"}</P>
        <Eq of={"\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y)"} where={[["$X$, $Y$","Independent random variables. Without independence, a further term is needed. You will meet it soon."]]} />
        <P>{"400 games have the variance $400 \\cdot 125 = 50000$, so $\\sigma = \\sqrt{50000} \\approx 224$ rupees. The expected cost is 2,000 rupees. As you know from the bell-shaped data, almost all evenings lie within 2σ: between about 1,550 and 2,450 rupees. The owner can put 2,500 rupees aside and sleep."}</P>
        <h3>The average of many</h3>
        <P>{"Now divide the sum by n. The factor counts squared, so the variance of the average is one n-th of the single variance:"}</P>
        <Eq of={["\\text{Var}(\\bar{X}) = \\frac{n \\cdot \\sigma^2}{n^2} = \\frac{\\sigma^2}{n}","\\text{SD}(\\bar{X}) = \\frac{\\sigma}{\\sqrt{n}}"]} where={[["$\\bar{X}$","The average of n independent values with the same distribution."],["$\\sigma$","The standard deviation of a single value."],["$n$","How many values you average."],["$\\text{SD}$","Short for standard deviation."]]} />
        <P>{"Per game, 400 games scatter only by $\\frac{11.2}{20} = 0.56$ rupees around the 5 rupees. This is the reason behind the law of large numbers: the spread of the average shrinks toward 0."}</P>
        <P>{"The root is bad news for everyone who wants to be exact. Twice as exact costs four times the data, and ten times as exact costs a hundred times."}</P>
        <Note is="Common mistake"><P>{"Adding standard deviations. $\\sigma$ of the sum of 400 games isn’t $400 \\cdot 11.2$. Add the variances, and take the root at the end."}</P></Note>
        <Note is="In machine learning"><P>{"This is why networks are trained with mini-batches. The slope from one example is right on average, but very noisy. The average of 64 examples has only an eighth of this noise, and 256 examples have only half of that again."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["expectation/many"]} />
        <Terms of="expectation/many" />
      </Topic>

      <Topic of={3} id="check">
        <P>{"The owner orders 80 cups: the 67 from the calculation, and a few for safety. Then other people come with bets, prices and plans. For each of them, there are two questions: what is it worth on average, and how much can it scatter?"}</P>
        <Sums of={exercises["expectation/check"]} />
      </Topic>
    </Doc>
  );
}
