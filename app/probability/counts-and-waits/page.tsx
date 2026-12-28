import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Points, Steps, Terms } from "@/components/Text";
import { NoMemory, ThreeRates } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability, Deep dive: More distributions", description: "How many guests come in a minute, and how long is the gap between two of them? The Poisson and the exponential distribution." };

export default function Page() {
  return (
    <Doc book="probabilityDeep" at={0} lead="This lesson is optional, and nothing later depends on it. It is the day after the festival. Gita sat at the gate and noted the second in which each guest came. The list is long, and it looks like pure chaos: three guests at once, and then nobody for a minute. But there is a pattern in it, and it has only one number.">
      <Topic of={0} id="poisson">
        <P>{"In the quiet hour, 3 guests came per minute on average. In some minutes, nobody came, in others seven. The landlord asks: how often does it happen that more come than you can serve? You need a distribution for the number of guests in a minute."}</P>
        <h3>From the binomial distribution</h3>
        <P>{"Divide the minute into 60 seconds. In each second, a guest comes with the small probability $\\frac{3}{60} = 0.05$, or nobody does. That is a binomial distribution with n = 60 and p = 0.05. But two guests may come in the same second. So take tenths of a second, then hundredths: n grows, p shrinks, and $np$ stays 3. In the end, both disappear from the formula, and only their product is left:"}</P>
        <Eq of={"P(X = k) = \\frac{\\lambda^k}{k!} \\, e^{-\\lambda}"} where={[["$k$","The number of events: 0, 1, 2, and so on, without a largest one."],["$\\lambda$","The **rate**, read “lambda”: the expected number of events in the time you look at. It is the only **parameter**, here 3."],["$k!$","k factorial, with $0! = 1$."],["$e$","Euler’s number, about 2.718. It appears because $\\left(1 - \\frac{\\lambda}{n}\\right)^n$ comes close to $e^{-\\lambda}$."]]} />
        <P>{"This is the **Poisson distribution**, named after Siméon Denis Poisson."}</P>
        <h3>By hand</h3>
        <Steps of={[["Nobody","$\\frac{3^0}{0!} e^{-3} = e^{-3} \\approx 0.050$."],["Exactly 3","$\\frac{27}{6} \\cdot 0.050 \\approx 0.224$."],["More than 3","$1 - (0.050 + 0.149 + 0.224 + 0.224) \\approx 0.353$."]]} />
        <P>{"So if you can serve three guests per minute, more come in every third minute, although 3 is the average."}</P>
        <ThreeRates />
        <h3>Mean and variance</h3>
        <Eq of={["E(X) = \\lambda","\\text{Var}(X) = \\lambda"]} where={[["The first line","The rate is the expected value."],["The second line","From $np(1 - p)$, with a p that becomes tiny. So $\\sigma = \\sqrt{\\lambda}$."]]} />
        <P>{"This gives you a quick test. If the variance of your counts is much larger than their mean, something disturbs the pattern: groups that come together, or a rate that changes."}</P>
        <P>{"The rate belongs to a certain length of time. For ten minutes, it is $10 \\cdot 3 = 30$."}</P>
        <Note is="Common mistake"><P>{"Using it when events attract each other. A school class of 25 isn’t 25 independent guests."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counts-and-waits/poisson"]} />
        <Terms of="counts-and-waits/poisson" />
      </Topic>

      <Topic of={0} id="exponential">
        <P>{"Now look at the gaps instead of the guests. After one guest has come, how long does it take until the next one? That is a time, so it is continuous."}</P>
        <h3>Waiting longer than t</h3>
        <P>{"You wait longer than t exactly if nobody comes in the time t. For this time, the Poisson rate is $\\lambda t$, and the probability of zero events is $e^{-\\lambda t}$. That is all you need:"}</P>
        <Eq of={["P(T > t) = e^{-\\lambda t}","F(t) = 1 - e^{-\\lambda t}","f(t) = \\lambda e^{-\\lambda t}"]} where={[["$T$","The waiting time until the next event."],["$\\lambda$","The rate, here 3 per minute. It is the only **parameter**."],["$F(t)$","The CDF: the next guest comes within t."],["$f(t)$","The density, the derivative of F."]]} />
        <P>{"This is the **exponential distribution**."}</P>
        <P>{"More than one minute: $e^{-3} \\approx 0.05$. Within 10 seconds, so $\\frac{1}{6}$ of a minute: $1 - e^{-0.5} \\approx 0.39$."}</P>
        <h3>Mean and spread</h3>
        <Eq of={["E(T) = \\frac{1}{\\lambda}","\\text{Var}(T) = \\frac{1}{\\lambda^2}"]} where={[["$E(T)$","With 3 guests per minute, a gap lasts $\\frac{1}{3}$ of a minute on average: 20 seconds."],["$\\text{Var}(T)$","So the standard deviation is as large as the mean."]]} />
        <P>{"The mean isn’t the middle here. Half of the gaps are shorter than $\\frac{\\ln 2}{\\lambda} \\approx 14$ seconds. A few long ones pull the mean up."}</P>
        <Note is="Common mistake"><P>{"Mixing up the rate and the mean. Some books and libraries use λ, the events per minute. Others use the mean wait 1/λ. NumPy calls the second one `scale`. Check which one is asked for."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counts-and-waits/exponential"]} />
        <Terms of="counts-and-waits/exponential" />
      </Topic>

      <Topic of={0} id="memory">
        <P>{"Half a minute has passed, and nobody has come. Dev puts the cup under the machine: “Now it must be any second.” Is Dev right? Guess before you read on: is the expected wait now shorter than 20 seconds, still 20 seconds, or longer?"}</P>
        <NoMemory />
        <h3>Memoryless</h3>
        <P>{"It is still 20 seconds. Work it out with a conditional probability:"}</P>
        <Eq of={"P(T > s + t \\mid T > s) = \\frac{e^{-\\lambda(s + t)}}{e^{-\\lambda s}} = e^{-\\lambda t}"} where={[["$s$","The time that you have already waited."],["$t$","The time that you still have to wait."]]} />
        <P>{"The s has disappeared. Whoever has waited doesn’t get anything for it. The guests don’t know about each other, so nobody can be “due”. Among the continuous distributions, only the exponential one has this property."}</P>
        <h3>Where it fits, and where it doesn’t</h3>
        <Points of={[["It fits","Independent guests, phone calls, radioactive atoms, requests to a server."],["It doesn’t fit","A light bulb that wears out, a bus with a timetable, a kettle on the fire. There, the time that has passed does say something."]]} />
        <Note is="Common mistake"><P>{"Seeing the memory where there is none. After a long quiet time, people feel that something must happen. It is the same mistake as with the seven that is “due” in the dice game."}</P></Note>
        <Note is="In machine learning"><P>{"Systems that repeat a failed request wait for a random time first. If all clients repeated it at the same moment, they would bring the server down together again."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counts-and-waits/memory"]} />
        <Terms of="counts-and-waits/memory" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"The chaos at the gate had one number, λ. Look for it in the next nine situations. And look at the unit: per minute, per hour, per page?"}</P>
        <Sums of={exercises["counts-and-waits/check"]} />
      </Topic>
    </Doc>
  );
}
