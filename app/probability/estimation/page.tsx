import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { BestP, FitBell } from "@/components/probability/estimation";
import { LossCurve, OneHill, SameTop } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Estimation", description: "Ten people taste a new tea, and seven like it. Which probability explains that best, and why does every loss function begin here?" };

export default function Page() {
  return (
    <Doc book="probability" at={6} lead="The evening before the festival. Dev has mixed a new blend with cardamom and wants to sell it tomorrow. Nobody knows how people will like it. So ten passers-by get a cup, and seven of them like it. “So it’s 70%,” Dev says. Gita has come to help, and asks: “Why not 65? Or 80? With those, seven of ten could happen too.”">
      <Topic of={6} id="likelihood">
        <P>{"Until now, p was given, and you asked what will happen. Tonight it is the other way round. The result lies on the table: like, like, no, like, like, like, no, like, no, like. The p behind it is unknown."}</P>
        <h3>One result, many explanations</h3>
        <P>{"Suppose p were 0.5. Then this row of answers would have the probability $0.5^7 \\cdot 0.5^3 \\approx 0.00098$. With p = 0.65, it would be $0.65^7 \\cdot 0.35^3 \\approx 0.0021$, more than twice as much. So 0.65 explains the answers better than 0.5. Search for the p that explains them best:"}</P>
        <BestP />
        <h3>Likelihood</h3>
        <P>{"The function that you have explored is called the **likelihood**:"}</P>
        <Eq of={"L(p) = p^{k} (1 - p)^{n - k}"} where={[["$L(p)$","The probability of exactly the data that you saw, if p were the truth."],["$n$","The number of tasters, 10."],["$k$","How many liked it, 7."],["$p$","The **parameter**. It is unknown, and it is what moves."]]} />
        <P>{"The formula looks like the binomial one, but its role has changed. There, p was fixed, and k ran over all possible results. Here, the result is fixed, and p runs."}</P>
        <h3>Likelihood isn’t probability</h3>
        <P>{"In everyday language, both words mean the same. Here they don’t:"}</P>
        <Facts head={["","Probability","Likelihood"]} rows={[["Fixed","the parameter","the data"],["Moves","the data","the parameter"],["Sum or area","always 1","anything"]]} />
        <P>{"The area under your curve is about 0.0008, and not 1. So L(0.7) isn’t “the probability that p is 0.7”. The likelihood only compares: how well does each p fit what happened?"}</P>
        <P>{"Did you miss the factor $\\binom{10}{7} = 120$? It is the same for every p. It makes the curve 120 times as high and leaves the top where it is. So it is usually left out."}</P>
        <Note is="Common mistake"><P>{"Saying “p is probably 0.7”. For a sentence like that, you would need a belief about p from before. This is the subject of Bayesian estimation, in Deep dive."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["estimation/likelihood"]} />
        <Terms of="estimation/likelihood" />
      </Topic>

      <Topic of={6} id="log">
        <P>{"Dragging a point is fine for one tea. For a formula, you need the place where the curve is flat. You know that from Calculus: set the derivative to 0. But a product of powers is unpleasant to differentiate."}</P>
        <h3>Take the logarithm</h3>
        <P>{"The logarithm turns products into sums and powers into factors. It also never changes who is larger: if one likelihood is above another one, so is its logarithm. So the top stays in its place:"}</P>
        <SameTop />
        <Eq of={"\\ell(p) = \\ln L(p) = k \\ln p + (n - k) \\ln(1 - p)"} where={[["$\\ell(p)$","The **log-likelihood**, with ln as the logarithm."]]} />
        <h3>Set the slope to 0</h3>
        <Steps of={[["Differentiate","$\\ell'(p) = \\frac{k}{p} - \\frac{n - k}{1 - p}$. The minus comes from the chain rule of Calculus, for the $1 - p$ inside."],["Set it to 0","$\\frac{k}{p} = \\frac{n - k}{1 - p}$."],["Multiply crosswise","$k(1 - p) = (n - k)p$, so $k - kp = np - kp$."],["Solve","$k = np$, and therefore $\\hat{p} = \\frac{k}{n}$."]]} />
        <Eq of={"\\hat{p} = \\frac{k}{n} = \\frac{7}{10} = 0.7"} where={[["$\\hat{p}$","The estimate, read “p hat”. The hat marks everything that was estimated from data."]]} />
        <P>{"This way of choosing a parameter is called **maximum likelihood estimation**, MLE for short. Dev was right with the 70%. But now you know why: no other p makes these answers less surprising."}</P>
        <h3>How sure is it?</h3>
        <P>{"The estimate is a single number, and it hides how little you know. $\\hat{p}$ is an average of ten zeros and ones. So its standard deviation is $\\sqrt{\\frac{p(1 - p)}{n}} \\approx \\sqrt{\\frac{0.7 \\cdot 0.3}{10}} \\approx 0.14$. With 1,000 tasters, it would be 0.014. How to state this honestly is a subject of Inferential statistics."}</P>
        <Note is="Common mistake"><P>{"Trusting an MLE from very little data. If all of three tasters like the tea, the estimate is $\\frac{3}{3} = 1$: nobody on Earth could dislike it."}</P></Note>
        <Note is="Good practice"><P>{"Computers use the log-likelihood for one more reason. The product of 1,000 probabilities can be so close to 0 that it is rounded to 0. A sum of 1,000 logarithms is an ordinary number."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["estimation/log"]} />
        <Terms of="estimation/log" />
      </Topic>

      <Topic of={6} id="bell">
        <P>{"How many cups will be sold tomorrow? You know the numbers of five similar evenings: 46, 50, 52, 54 and 58 cups. Suppose that they come from a normal distribution. Which one? Now there are two parameters, and you have to find both."}</P>
        <FitBell />
        <h3>The likelihood of measured values</h3>
        <P>{"Single values of a continuous variable have the probability 0. So you use the density instead, one factor for each evening. The orange lines were these factors:"}</P>
        <Eq of={"L(\\mu, \\sigma) = \\prod_{i=1}^{n} f(x_i)"} where={[["$\\prod$","The product sign, a capital pi. It is like Σ, but it multiplies."],["$f(x_i)$","The density of the bell at the value of evening i."]]} />
        <P>{"After the logarithm, only one part contains μ:"}</P>
        <Eq of={"\\ell(\\mu, \\sigma) = -n \\ln\\!\\big(\\sigma\\sqrt{2\\pi}\\big) - \\frac{1}{2\\sigma^2} \\sum_{i=1}^{n} (x_i - \\mu)^2"} where={[["The first term","It punishes wide bells."],["The second term","It punishes values far from the middle, measured in σ."]]} />
        <P>{"To make this as large as possible, the sum of the squared distances has to be as small as possible. The derivatives give:"}</P>
        <Eq of={["\\hat{\\mu} = \\frac{1}{n} \\sum_{i=1}^{n} x_i","\\hat{\\sigma}^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\hat{\\mu})^2"]} where={[["$\\hat{\\mu}$","The mean of the data, here 52."],["$\\hat{\\sigma}^2$","The mean squared distance, here $\\frac{36 + 4 + 0 + 4 + 36}{5} = 16$."]]} />
        <P>{"So the formulas of Descriptive statistics weren’t invented by chance. They are the answers of maximum likelihood, if you suppose a bell."}</P>
        <P>{"Maximum likelihood divides by n, and not by n − 1. This estimate is a little too small on average, because the distances are measured from the mean of the very same data. For large n, it makes hardly any difference."}</P>
        <h3>Least squares</h3>
        <P>{"Suppose you also know the temperature $x_i$ of each evening, and $y_i$ is its number of cups. Now the middle of the bell may follow a line: $\\mu_i = w x_i + b$, with the slope w and the intercept b. Everything else stays the same, and the best line is the one with the smallest $\\sum (y_i - w x_i - b)^2$. That is linear regression with squared errors."}</P>
        <Note is="In machine learning"><P>{"The squared error is the right loss if the errors follow a normal distribution with the same width everywhere. If there are a few extreme errors, this belief is wrong, and other losses do better."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["estimation/bell"]} />
        <Terms of="estimation/bell" />
      </Topic>

      <Topic of={6} id="loss">
        <P>{"A tea has one p for everybody. A model for the loyalty card is finer: it gives each guest their own probability of coming back. For one guest it says 0.9, and this guest came back. For another one it says 0.8, and this one didn’t. Is the model good?"}</P>
        <h3>The likelihood of a model</h3>
        <P>{"Ask the same question as before: how probable were the true results, if the model is right? For a guest who came back, the factor is the probability that the model gave. For one who didn’t, it is the rest to 1:"}</P>
        <Facts head={["Guest","Model says","What happened","Factor"]} rows={[["1","0.9","came back","0.9"],["2","0.8","stayed away","0.2"],["3","0.3","stayed away","0.7"]]} />
        <P>{"The likelihood is $0.9 \\cdot 0.2 \\cdot 0.7 = 0.126$. Training means: change the parameters of the model, so that this number grows."}</P>
        <h3>Negative log-likelihood</h3>
        <P>{"Three small changes turn this into a loss function. Take the logarithm, so that it becomes a sum. Put a minus in front, so that smaller is better. And divide by n, so that the size of the dataset doesn’t matter:"}</P>
        <Eq of={"\\text{NLL} = -\\frac{1}{n} \\sum_{i=1}^{n} \\ln P(y_i)"} where={[["$P(y_i)$","The probability that the model gave to what really happened with guest i."],["$n$","The number of guests."]]} />
        <P>{"$-\\frac{\\ln 0.9 + \\ln 0.2 + \\ln 0.7}{3} \\approx \\frac{0.105 + 1.609 + 0.357}{3} \\approx 0.69$. Guest 2 alone causes more than three quarters of it."}</P>
        <LossCurve />
        <h3>One formula for yes and no</h3>
        <P>{"With the trick from the Bernoulli distribution, $\\hat{p}^y (1 - \\hat{p})^{1 - y}$, you need no table of cases. After the logarithm, it is the loss that you will meet in every library:"}</P>
        <Eq of={"-\\big(y \\ln \\hat{p} + (1 - y) \\ln(1 - \\hat{p})\\big)"} where={[["$y$","The truth: 1 for yes, 0 for no. One of the two terms always disappears."],["$\\hat{p}$","The probability of a yes, from the model."]]} />
        <P>{"It is called **log loss** or **binary cross-entropy**. Where the second name comes from, you will see in the next lesson."}</P>
        <Note is="Common mistake"><P>{"Judging a model only by right and wrong. A wrong answer with 0.51 and a wrong answer with 0.99 are both wrong. But the second model was sure of it, and the loss makes it pay for that."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["estimation/loss"]} />
        <Terms of="estimation/loss" />
      </Topic>

      <Topic of={6} id="check">
        <P>{"Dev’s tea goes on the menu. Gita takes out a pencil: “If you can estimate one number, you can estimate them all.” For each question, look for the parameter, write down the likelihood, and only then calculate."}</P>
        <Sums of={exercises["estimation/check"]} figs={{ "pb-c7-curve": <OneHill /> }} />
      </Topic>
    </Doc>
  );
}
