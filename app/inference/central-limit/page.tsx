import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Points, Steps, Terms } from "@/components/Text";
import { Draws, Shape } from "@/components/inference/central-limit";
import { ThreeHills, ThreeLevels } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Central limit theorem", description: "Draw again, and you get another mean. How far it strays, why its distribution is a bell, and when it isn’t." };

export default function Page() {
  return (
    <Doc book="inference" at={1} lead="This time, Esha does it right. She draws 100 households from the list and asks how many bottles a week they would buy. The mean is 2.2 bottles. Nila writes it down and stops. “And if you had drawn 100 other names?” Esha hesitates. “Then it would be another number.” – “How different?”">
      <Topic of={1} id="repeat">
        <P>{"In real life, Esha draws once. She can’t know what the other samples would have said. But in our made-up town, we can draw as often as we like. The households buy between 0 and 8 bottles. Most buy 0 or 1, a few buy many, and the mean of the whole town is μ = 2."}</P>
        <Draws />
        <h3>Sampling distribution</h3>
        <P>{"The sample is drawn by chance, so its mean is a **random variable**. Like every random variable, it has a distribution. This one is called the **sampling distribution** of the mean: all the means that you could have got, and how likely each of them is."}</P>
        <P>{"Esha’s 2.2 is one single draw from it. She sees only this one value. But if you know the shape of the whole hill, you know how far a single value may lie from the middle."}</P>
        <h3>Three different distributions</h3>
        <P>{"Many people mix up these three. So look at them on the same scale:"}</P>
        <ThreeLevels />
        <Points of={[["The population","One value for each household. You don’t know it."],["The sample","One value for each household **that was drawn**. A larger sample doesn’t become a bell. It looks more and more like the population."],["The sampling distribution","One value for each **sample**. It is narrow, and it gets narrower with n."]]} />
        <Note is="Common mistake"><P>{"Expecting that a large sample is normally distributed. If you ask 10,000 households, you see the town: many with 0 or 1, and a long tail. Only the **means** gather in a bell."}</P></Note>
        <Note is="In machine learning"><P>{"Train the same model several times, each time on other random data, and you get other scores. These scores have a sampling distribution too. One single run shows one point of it."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["central-limit/repeat"]} />
        <Terms of="central-limit/repeat" />
      </Topic>

      <Topic of={1} id="standard-error">
        <P>{"You have seen that the means lie close together. Nila wants a number for it: how far does the mean of 100 households typically lie from the truth?"}</P>
        <h3>Standard error</h3>
        <P>{"You have worked it out already, in Expectation and variance: variances of independent variables add up, and a mean divides the sum by n."}</P>
        <Eq of={["\\text{Var}(\\bar{x}) = \\frac{n \\, \\sigma^2}{n^2} = \\frac{\\sigma^2}{n}","\\text{SE} = \\frac{\\sigma}{\\sqrt{n}}"]} where={[["$\\text{SE}$","The **standard error**: the standard deviation of the mean over all samples."],["$\\sigma$","The standard deviation of single values, here 2 bottles."],["$n$","The size of the sample."]]} />
        <Steps of={[["One household","$\\sigma = 2$. A single household is typically 2 bottles away from the mean."],["100 households","$\\text{SE} = \\frac{2}{\\sqrt{100}} = 0.2$. The mean of 100 is typically only 0.2 bottles away."],["400 households","$\\text{SE} = \\frac{2}{20} = 0.1$. Four times the work, and the error is half as large."]]} />
        <P>{"Usually, σ is unknown. Then use s from the sample: $\\text{SE} \\approx \\frac{s}{\\sqrt{n}}$."}</P>
        <h3>The standard error of a share</h3>
        <P>{"Yes and no are a Bernoulli variable, with 1 for yes and 0 for no. Its standard deviation is $\\sqrt{p(1 - p)}$. So nothing new is needed:"}</P>
        <Eq of={"\\text{SE} = \\sqrt{\\frac{p \\, (1 - p)}{n}}"} where={[["$p$","The share in the population. If you don’t know it, use $\\hat{p}$."],["$n$","The number of people asked."]]} />
        <P>{"With p = 0.3 and 100 people: $\\sqrt{\\frac{0.3 \\cdot 0.7}{100}} = \\sqrt{0.0021} \\approx 0.046$, so 4.6 percentage points."}</P>
        <h3>The size of the town doesn’t matter</h3>
        <P>{"Look at the formula once more. The 20,000 adults don’t appear in it. A sample of 100 is as exact for a town as for a whole country, as long as it is a small part of both. For the soup, the size of the spoon counts, and not the size of the pot."}</P>
        <Note is="Common mistake"><P>{"Mixing up standard deviation and standard error. The standard deviation says how different **households** are. It stays at 2, no matter how many you ask. The standard error says how uncertain the **mean** is, and it shrinks."}</P></Note>
        <Note is="In machine learning"><P>{"Accuracy is a share, so it has a standard error too. A model with 90% on 400 test examples: $\\sqrt{\\frac{0.9 \\cdot 0.1}{400}} = 0.015$. A rival with 91% isn’t even one standard error away."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["central-limit/standard-error"]} />
        <Terms of="central-limit/standard-error" />
      </Topic>

      <Topic of={1} id="clt">
        <P>{"The town isn’t a bell. It has a tall bar at 0 and at 1, and a long tail. Even so, the means piled up to a hill with two almost equal sides. Now you can watch how that happens. The bars are the exact distribution, and the curve is a bell with the same middle and the same σ:"}</P>
        <Shape />
        <h3>Central limit theorem</h3>
        <P>{"In Common distributions, you read the name of this law. Here is what it says exactly. If the values are independent, come from the same distribution and have a finite variance, then for large n:"}</P>
        <Eq of={"\\bar{x} \\;\\approx\\; N\\!\\left(\\mu, \\, \\frac{\\sigma^2}{n}\\right)"} where={[["$N(…)$","A normal distribution with this mean and this **variance**."],["$\\mu$","The mean of the population."],["$\\frac{\\sigma^2}{n}$","The variance of the mean. Its root is the standard error."]]} />
        <P>{"Nothing is said about the shape of the population, and that is the wonder of it. Extreme samples are rare, because most of their values have to be extreme in the same direction. Values near the middle can arise in very many ways. You counted this with the dice: 7 has six ways, and 12 has one."}</P>
        <h3>Use it</h3>
        <P>{"How often would the mean of 100 households be above 2.4, although the truth is 2?"}</P>
        <Steps of={[["Standard error","$\\frac{2}{\\sqrt{100}} = 0.2$."],["Distance in standard errors","$z = \\frac{2.4 - 2}{0.2} = 2$."],["Read the bell","95% lie within 2 standard errors, so about 2.5% lie above. The exact area of the bell is 2.3%."]]} />
        <h3>When the bell comes, and when it doesn’t</h3>
        <Points of={[["How large must n be?","The more lopsided the population, the larger. 30 is a well-known rule of thumb, but only a rule of thumb: here, 14 looked good already, and with rare events, 300 may be too few."],["Shares","The bell is a good picture if you expect at least 10 yes and 10 no answers: $np \\ge 10$ and $n(1 - p) \\ge 10$."],["Not independent","100 answers from one family aren’t 100 answers. The theorem then promises too much."],["Heavy tails","Damages by floods, or the followers of accounts: one giant value can decide the whole mean. There, the bell comes very late, or never."]]} />
        <Note is="In machine learning"><P>{"Training with mini-batches uses this law at every step. The gradient of a batch is a mean over its examples, so it scatters around the true gradient, with a spread of $\\frac{\\sigma}{\\sqrt{n}}$. Four times the batch halves the noise."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["central-limit/clt"]} />
        <Terms of="central-limit/clt" />
      </Topic>

      <Topic of={1} id="check">
        <P>{"Nine exercises. In each one, decide first: is it about one single value, or about a mean of many?"}</P>
        <Sums of={exercises["central-limit/check"]} figs={{ "is-c2-which": <ThreeHills /> }} />
      </Topic>
    </Doc>
  );
}
