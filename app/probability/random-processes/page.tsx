import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Points, Terms } from "@/components/Text";
import { Forget } from "@/components/probability/deep";
import { FestivalChain, ManyWalks, WeatherChain } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability, Deep dive: Random processes", description: "Does a rainy day bring another one, and where does it end if chance takes one step after another? Markov chains and random walks." };

export default function Page() {
  return (
    <Doc book="probabilityDeep" at={2} lead="This lesson is optional. The next festival is in two months, and Hari looks into the notebook of the season. Something is strange: the rainy days aren’t spread evenly. They come in groups. So the days aren’t independent, and all the formulas with independent tries fail here.">
      <Topic of={2} id="chain">
        <P>{"Hari counts pairs of days, and rounds the shares: after a rainy day, the next one is rainy with 0.6. After a dry day, only with 0.2. These two numbers are made up, but they fit a season with one third of rainy days."}</P>
        <h3>States and transitions</h3>
        <WeatherChain />
        <P>{"Each kind of day is a **state**. The chain is always in exactly one of them. From day to day, it jumps along an arrow, or stays."}</P>
        <h3>Markov property</h3>
        <P>{"The picture contains a strong assumption: tomorrow depends only on today. Whether it rained last week doesn’t matter, as soon as you know today’s weather. A process like this is called a **Markov chain**, after Andrey Markov:"}</P>
        <Eq of={"P(X_{t+1} \\mid X_t, X_{t-1}, \\ldots) = P(X_{t+1} \\mid X_t)"} where={[["$X_t$","The state on day t."],["$X_{t+1}$","The state on the next day."]]} />
        <h3>Transition matrix</h3>
        <P>{"Write the arrows into a matrix. As with the regulars who changed stands, in Linear algebra, a **column** is where you come from, and a **row** is where you go. So each column adds up to 1:"}</P>
        <Eq of={"T = \\begin{pmatrix} 0.6 & 0.2 \\\\ 0.4 & 0.8 \\end{pmatrix}"} where={[["First column","Today is rainy: 0.6 rainy again, 0.4 dry."],["Second column","Today is dry: 0.2 rainy, 0.8 dry again."]]} />
        <P>{"Many books write it the other way round, with rows that add up to 1. Then everything is transposed. Check this first when you read a formula."}</P>
        <h3>Several days ahead</h3>
        <P>{"Today is rainy, so $v_0 = (1, 0)$. Tomorrow is $T v_0$, and the day after is $T^2 v_0$:"}</P>
        <Eq of={["T v_0 = \\begin{pmatrix} 0.6 \\\\ 0.4 \\end{pmatrix}","T^2 v_0 = \\begin{pmatrix} 0.6 \\cdot 0.6 + 0.2 \\cdot 0.4 \\\\ 0.4 \\cdot 0.6 + 0.8 \\cdot 0.4 \\end{pmatrix} = \\begin{pmatrix} 0.44 \\\\ 0.56 \\end{pmatrix}"]} where={[["$v_0$","The distribution today: rainy with 1, dry with 0."],["$T^2 v_0$","The distribution in two days. Each entry is a law of total probability."]]} />
        <Note is="Common mistake"><P>{"Multiplying single probabilities along one path only. To rain in two days, it may be rainy or dry tomorrow. The matrix adds both ways for you."}</P></Note>
        <Note is="In machine learning"><P>{"Early language models were Markov chains: they chose the next word from the last one or two. Modern models look at thousands of words before it, but they still produce a text step by step in this way."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-processes/chain"]} />
        <Terms of="random-processes/chain" />
      </Topic>

      <Topic of={2} id="stationary">
        <P>{"The next festival is 60 days away. Does it matter for the forecast whether it rains today?"}</P>
        <Forget />
        <h3>Stationary distribution</h3>
        <P>{"Both forecasts end at the same mixture, and there they stay. It is called the **stationary distribution**, and it is the one that the matrix doesn’t change:"}</P>
        <Eq of={["T\\pi = \\pi","\\sum_{i} \\pi_i = 1"]} where={[["$\\pi$","The stationary distribution, a vector. Here, π isn’t the number 3.14."],["The second line","It is a distribution, so its entries add up to 1."]]} />
        <P>{"You know this equation. π is an eigenvector of T with the eigenvalue 1, the steady state of the regulars."}</P>
        <h3>The balance</h3>
        <P>{"For two states, there is a shortcut. In the long run, as many days change from rainy to dry as from dry to rainy:"}</P>
        <Eq of={"0.4 \\cdot \\pi_{\\text{rainy}} = 0.2 \\cdot \\pi_{\\text{dry}}"} where={[["$\\pi_{\\text{rainy}}$, $\\pi_{\\text{dry}}$","The shares of the days in the long run."]]} />
        <P>{"So there are twice as many dry days as rainy ones: $\\pi = \\left(\\frac{1}{3}, \\frac{2}{3}\\right)$. That is the season, with its 30 and 60 days."}</P>
        <h3>When does it work?</h3>
        <Points of={[["One world","From each state, you must be able to reach each other one. If there is a state without an exit, everything ends there."],["No fixed rhythm","If a chain jumps between two states with certainty, it never settles. The share of the time in each state is still one half."]]} />
        <P>{"How fast it settles depends on the second eigenvalue of T. Here it is 0.4, so the difference shrinks to 40% each day. The interactive showed you exactly this."}</P>
        <Note is="In machine learning"><P>{"PageRank, the first formula behind Google, is the stationary distribution of a surfer who clicks at random. And the methods called Markov chain Monte Carlo (MCMC) build a chain whose stationary distribution is the one from which you want to draw samples."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-processes/stationary"]} />
        <Terms of="random-processes/stationary" />
      </Topic>

      <Topic of={2} id="walk">
        <P>{"After the festival, the owner’s cash changes by chance: some days a little up, some days a little down. Does it come back to where it was? Take the smallest case. Each step is +1 or −1, each with one half."}</P>
        <h3>Random walk</h3>
        <Eq of={"S_n = X_1 + X_2 + \\ldots + X_n"} where={[["$S_n$","The place after n steps. The start is $S_0 = 0$."],["$X_i$","Step i: +1 or −1, independent of all others."]]} />
        <P>{"This is a **random walk**. It is a Markov chain too: the next place depends only on the present one. But it has infinitely many states, and it never settles."}</P>
        <h3>How far does it get?</h3>
        <P>{"One step has the expected value $0.5 - 0.5 = 0$ and the variance $E(X^2) - 0 = 1$. The steps are independent, so both add up:"}</P>
        <Eq of={["E(S_n) = 0","\\text{SD}(S_n) = \\sqrt{n}"]} where={[["$E(S_n)$","On average, the walk stays at the start."],["$\\text{SD}(S_n)$","The typical distance from it. It grows, but only with the root."]]} />
        <ManyWalks />
        <P>{"After 100 steps, a typical walk is about 10 steps away, and not 100. For twice the distance, it needs four times as many steps. By the central limit theorem, the places after many steps look like a bell."}</P>
        <P>{"Expected value 0 doesn’t mean that a walk is usually at 0. Look at the two thick lines. A walk can stay on one side for a very long time."}</P>
        <h3>A walk with a drift</h3>
        <P>{"If a step forward has the probability 0.6, one step has the expected value $0.6 - 0.4 = 0.2$. Then the walk moves away with $0.2n$, faster than the spread grows. In the long run, even a small advantage wins against chance. This is how a casino lives."}</P>
        <Note is="Common mistake"><P>{"Reading a trend into a random walk. Such a line has ups and downs that look like a plan. Two independent random walks can even have a strong correlation, only by chance."}</P></Note>
        <Note is="In machine learning"><P>{"A diffusion model for pictures takes a random walk: it adds a little noise in each step, until nothing is left of the picture. Then a network learns to go back, step by step."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["random-processes/walk"]} />
        <Terms of="random-processes/walk" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"Hari closes the notebook. For the next nine questions, draw the states as circles first, and write the arrows beside them. In all matrices, a column is the present and a row is the future."}</P>
        <Sums of={exercises["random-processes/check"]} figs={{ "pb-d3-diagram": <FestivalChain /> }} />
      </Topic>
    </Doc>
  );
}
