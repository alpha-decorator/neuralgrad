import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { MilkBell, Overbook } from "@/components/probability/distributions";
import { TwoKnobs } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Common distributions", description: "Reserved tables, buses and milk: four patterns that return everywhere, with their formulas, their mean and their spread." };

export default function Page() {
  return (
    <Doc book="probability" at={4} lead="Ten days to go. Ten tables stand under the tent, and people call to reserve them. From other festivals, the owner knows that one group in five doesn’t show up. An empty table earns nothing. So the owner asks a dangerous question: “Can I accept more reservations than I have tables?”">
      <Topic of={4} id="bernoulli">
        <P>{"Begin with a single group. It comes, or it doesn’t. In the last lesson, you already wrote such things down with 1 and 0."}</P>
        <h3>Bernoulli distribution</h3>
        <P>{"A random variable with the values 1 and 0 has a **Bernoulli distribution**. It has a single parameter:"}</P>
        <Eq of={["P(X = 1) = p","P(X = 0) = 1 - p"]} where={[["$X$","1 if the group comes, 0 if not."],["$p$","The probability of the 1, here 0.8. It is the only **parameter**."]]} />
        <P>{"For one formula instead of two lines, there is a trick with exponents: $p^x (1 - p)^{1 - x}$. For $x = 1$, only p is left, and for $x = 0$, only $1 - p$. Keep it in mind. It returns when you train a model."}</P>
        <h3>Mean and variance</h3>
        <Eq of={["E(X) = p","\\text{Var}(X) = p(1 - p)"]} where={[["$E(X)$","$1 \\cdot p + 0 \\cdot (1 - p) = p$, here 0.8."],["$\\text{Var}(X)$","$E(X^2) - E(X)^2 = p - p^2$, here $0.8 \\cdot 0.2 = 0.16$."]]} />
        <P>{"The variance is largest at 0.5, where you know least. At 0 and at 1, there is no doubt left, and it is 0."}</P>
        <h3>Where it appears</h3>
        <P>{"A win or no win, a real or a fake note, sugar or no sugar: each yes-or-no question is a Bernoulli variable. The name comes from Jacob Bernoulli, whose book about such experiments appeared in 1713."}</P>
        <Note is="In machine learning"><P>{"A model for a yes-or-no question gives you the p of a Bernoulli distribution. “Spam: 0.93” means that X is 1 with 93%."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["distributions/bernoulli"]} />
        <Terms of="distributions/bernoulli" />
      </Topic>

      <Topic of={4} id="binomial">
        <P>{"Now all the groups. With 12 reservations and 80%, you expect 9.6 groups for 10 tables. That sounds safe. But averages have deceived the owner before."}</P>
        <h3>Count the ways</h3>
        <P>{"Take a small case first: 3 reservations. With what probability do exactly 2 groups come? One way is “yes, yes, no”, with $0.8 \\cdot 0.8 \\cdot 0.2 = 0.128$. But the group that stays away could also be the first or the second one. So there are 3 ways, all with the same probability: $3 \\cdot 0.128 = 0.384$."}</P>
        <h3>Binomial distribution</h3>
        <P>{"For n groups, you know the number of ways from Counting. It is $\\binom{n}{k}$, the number of choices of k out of n:"}</P>
        <Eq of={"P(X = k) = \\binom{n}{k} \\, p^k \\, (1 - p)^{n - k}"} where={[["$n$","The number of tries, here the reservations."],["$k$","The number of successes you ask about, from 0 to n."],["$\\binom{n}{k}$","In how many ways the k successes can be spread: $\\frac{n!}{k!(n-k)!}$."],["$p^k$","The k successes."],["$(1 - p)^{n - k}$","All the others."]]} />
        <P>{"With 10 reservations, exactly 8 groups come with $\\binom{10}{8} \\cdot 0.8^8 \\cdot 0.2^2 \\approx 45 \\cdot 0.168 \\cdot 0.04 \\approx 0.30$. That is the highest bar in the picture. For the risk, add the bars of all numbers above 10. Now look for the limit yourself:"}</P>
        <Overbook />
        <h3>When you may use it</h3>
        <Steps of={[["Fixed number","You know n in advance."],["Yes or no","Each try has only two results."],["Same p","The probability doesn’t change from try to try."],["Independent","One try tells you nothing about the others."]]} />
        <P>{"The last point is where it fails most often. If a storm comes, all groups stay at home together. Then the groups aren’t independent, and the formula is wrong."}</P>
        <h3>Mean and variance</h3>
        <P>{"The number of groups is a sum of n Bernoulli variables. With the rules of the last lesson, both numbers follow at once:"}</P>
        <Eq of={["E(X) = np","\\text{Var}(X) = np(1 - p)"]} where={[["$np$","For 11 reservations: $11 \\cdot 0.8 = 8.8$ groups."],["$np(1 - p)$","$8.8 \\cdot 0.2 = 1.76$, so $\\sigma \\approx 1.33$ groups."]]} />
        <Note is="Common mistake"><P>{"Forgetting the factor $\\binom{n}{k}$. $0.8^2 \\cdot 0.2$ is the probability of one particular order. “Exactly two” asks for all orders together."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["distributions/binomial"]} />
        <Terms of="distributions/binomial" />
      </Topic>

      <Topic of={4} id="uniform">
        <P>{"Buses bring guests from the town, one every 20 minutes. Nobody knows the timetable. If you go to the stop at a random moment, how long do you have to wait? Between 0 and 20 minutes, and no minute is preferred."}</P>
        <h3>Continuous uniform distribution</h3>
        <P>{"No preference means a flat density. Its height follows from the area 1:"}</P>
        <Eq of={"f(x) = \\frac{1}{b - a}, \\quad a \\le x \\le b"} where={[["$a$, $b$","The smallest and the largest value, here 0 and 20 minutes. They are the two **parameters**."],["$f(x)$","The height, here $\\frac{1}{20} = 0.05$ per minute."]]} />
        <P>{"A probability is a part of the width: $P(X \\le 5) = \\frac{5}{20} = 0.25$."}</P>
        <Eq of={["E(X) = \\frac{a + b}{2}","\\text{Var}(X) = \\frac{(b - a)^2}{12}"]} where={[["$E(X)$","The middle, here 10 minutes."],["$\\text{Var}(X)$","$\\frac{400}{12} \\approx 33.3$, so $\\sigma \\approx 5.8$ minutes."]]} />
        <P>{"The 12 looks strange, but it comes from an ordinary integral. For a and b equal to 0 and 1, $E(X^2) = \\int_0^1 x^2 \\, dx = \\frac{1}{3}$, and $\\frac{1}{3} - \\frac{1}{4} = \\frac{1}{12}$."}</P>
        <h3>Discrete uniform distribution</h3>
        <P>{"A single die is uniform too. It has six values, and each one has the probability $\\frac{1}{6}$. In general, n values have $\\frac{1}{n}$ each. The **sum** of two dice isn’t uniform any more, as Dev had to learn."}</P>
        <h3>Random numbers from a computer</h3>
        <P>{"Behind every simulation stands a uniform distribution. A computer produces numbers u that are spread evenly between 0 and 1. From them, it builds everything else:"}</P>
        <Points of={[["Another interval","$x = a + (b - a) \\cdot u$. With $u = 0.3$, a = 0 and b = 20, you get 6 minutes."],["An event with probability p","Count it as “yes” if u is smaller than p. That works because the stretch from 0 to p has exactly the length p."]]} />
        <Note is="In machine learning"><P>{"The weights of a neural network begin as random numbers, often from a uniform or a normal distribution. If all of them started with the same value, all neurons of a layer would learn the same."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["distributions/uniform"]} />
        <Terms of="distributions/uniform" />
      </Topic>

      <Topic of={4} id="normal">
        <P>{"On a dry, ordinary day, the fourth stand sold about 52 cups, sometimes a few more, sometimes a few less. Very few days were far away from this. Dev has to order milk for a test day, and asks once more: how much is enough?"}</P>
        <h3>Normal distribution</h3>
        <P>{"Many influences decide about the cups of a day: a bus is late, a school class passes, somebody treats a friend. Each of them is small, and they are nearly independent. Sums of such parts take on a typical shape, a bell. It has a formula:"}</P>
        <Eq of={"f(x) = \\frac{1}{\\sigma\\sqrt{2\\pi}} \\, e^{-\\frac{(x - \\mu)^2}{2\\sigma^2}}"} where={[["$\\mu$","The first **parameter**: the middle of the bell, here 52 cups."],["$\\sigma$","The second parameter: its width, here 5 cups."],["$(x - \\mu)^2$","The squared distance from the middle. With the minus in the exponent, the curve falls on both sides."],["$\\frac{1}{\\sigma\\sqrt{2\\pi}}$","The factor that makes the area 1."]]} />
        <TwoKnobs />
        <P>{"The short form is $X \\sim N(\\mu, \\sigma^2)$, read “X is normally distributed”. The second number is the variance. So here it is $N(52, 25)$."}</P>
        <MilkBell />
        <h3>One table for all bells</h3>
        <P>{"The integral of this curve has no simple formula, so people use a table or a computer. One table is enough for all bells, if you first measure the distance in σ. This is the z-score, which you know from Descriptive statistics:"}</P>
        <Eq of={["z = \\frac{x - \\mu}{\\sigma}","P(X \\le x) = \\Phi(z)"]} where={[["$z$","How many σ the value x lies above the mean."],["$\\Phi(z)$","The area to the left of z under the **standard normal distribution**, the bell with μ = 0 and σ = 1. Read “phi”."]]} />
        <Facts head={["z","0","0.5","1","1.5","1.6","2","2.5","3"]} rows={[["$\\Phi(z)$","0.500","0.691","0.841","0.933","0.945","0.977","0.994","0.999"]]} />
        <P>{"Milk for 60 cups: $z = \\frac{60 - 52}{5} = 1.6$, and $\\Phi(1.6) = 0.945$. It is enough on 94.5% of the dry days. For a negative z, use the symmetry: $\\Phi(-1) = 1 - \\Phi(1) = 0.159$."}</P>
        <P>{"The 68–95–99.7 rule is hidden in the same table: $\\Phi(1) - \\Phi(-1) = 0.683$."}</P>
        <h3>Why it appears so often</h3>
        <P>{"Remember the average of 16 dice in the last lesson. One die is flat, but the average already looked like a bell. The **central limit theorem** says that this is no accident. Sums and averages of many independent parts with the same distribution come closer and closer to a normal distribution, whatever a single part looks like. The only condition is that its variance is finite. Inferential statistics is built on this."}</P>
        <Note is="Common mistake"><P>{"Using the bell for everything. Incomes and waiting times have a long tail on one side. A normal distribution would call their largest values almost impossible. Look at the histogram first."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["distributions/normal"]} />
        <Terms of="distributions/normal" />
      </Topic>

      <Topic of={4} id="check">
        <P>{"Eleven reservations are written down, and the milk is ordered. Here are nine more stories. For each of them, first ask which pattern it follows. For the normal distribution, you need three entries of the table: $\\Phi(1) = 0.841$, $\\Phi(1.5) = 0.933$ and $\\Phi(2) = 0.977$."}</P>
        <Sums of={exercises["distributions/check"]} />
      </Topic>
    </Doc>
  );
}
