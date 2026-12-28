import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Terms } from "@/components/Text";
import { TwoBeliefs } from "@/components/probability/deep";
import { BetweenTwo } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability, Deep dive: Bayesian estimation", description: "Three people taste a new tea, and all three like it. Does everybody like it? How to combine what you knew with what you see." };

export default function Page() {
  return (
    <Doc book="probabilityDeep" at={1} lead="This lesson is optional. Dev has mixed another tea, this time with pepper. Three people taste it, and all three like it. Maximum likelihood says: p = 1, everybody on Earth likes it. Nobody at the stand believes that. But how do you calculate with something that you “don’t believe”?">
      <Topic of={1} id="prior">
        <P>{"In the lesson about estimation, p was a fixed number that nobody knew. Now treat it like the fake note. You have a suspicion before the test, and the test changes it."}</P>
        <h3>Three candidates</h3>
        <P>{"Suppose there are only three kinds of teas: 0.2, 0.5 and 0.8 is the chance that a guest likes them. From many earlier tries, Dev knows how frequent they are. Good teas are rare:"}</P>
        <Facts head={["p","Prior","Likelihood $p^3$","Product","Posterior"]} rows={[["0.2","0.5","0.008","0.004","0.03"],["0.5","0.3","0.125","0.0375","0.26"],["0.8","0.2","0.512","0.1024","0.71"]]} />
        <P>{"Multiply each prior by its likelihood. The three products together are 0.1439. Divide by this number, so that the new beliefs add up to 1."}</P>
        <h3>Bayes’ theorem for parameters</h3>
        <Eq of={"P(p \\mid \\text{data}) = \\frac{P(\\text{data} \\mid p) \\cdot P(p)}{P(\\text{data})}"} where={[["$P(p)$","The **prior**: what you believe about p before the data."],["$P(\\text{data} \\mid p)$","The **likelihood**, as before."],["$P(\\text{data})$","The **evidence**: the sum of all products, 0.1439. It makes the total 1."],["$P(p \\mid \\text{data})$","The **posterior**: the belief after the data."]]} />
        <P>{"Three good answers have raised the chance of a really good tea from 20% to 71%. But 26% are still left for an ordinary one. This is what the people at the stand felt, now in numbers."}</P>
        <h3>What will the next guest say?</h3>
        <P>{"With the posterior, you can also predict. Weigh each p with its belief: $0.2 \\cdot 0.03 + 0.5 \\cdot 0.26 + 0.8 \\cdot 0.71 \\approx 0.70$. That is much more careful than the 1 of maximum likelihood."}</P>
        <Note is="Common mistake"><P>{"Choosing the prior after looking at the data. Then the same data counts twice."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["bayesian/prior"]} />
        <Terms of="bayesian/prior" />
      </Topic>

      <Topic of={1} id="beta">
        <P>{"Why only three candidates? p could be any number between 0 and 1. Then the prior isn’t a table but a density. You need a family of curves on this interval, and there is one that fits perfectly."}</P>
        <h3>Beta distribution</h3>
        <Eq of={"f(p) \\propto p^{\\alpha - 1} (1 - p)^{\\beta - 1}"} where={[["$\\alpha$, $\\beta$","The two **parameters**, both above 0. Large α pulls the curve to the right, large β to the left."],["$\\propto$","“Proportional to”. A constant factor is left out. It makes the area 1."]]} />
        <P>{"**Beta(1, 1)** is flat: every p is equally plausible. **Beta(2, 8)** says: probably few people like it. The mean is:"}</P>
        <Eq of={"E(p) = \\frac{\\alpha}{\\alpha + \\beta}"} where={[["$\\alpha + \\beta$","The larger this sum, the narrower the curve, so the surer you are."]]} />
        <h3>Data is added</h3>
        <P>{"Now multiply this prior by the likelihood $p^k(1 - p)^{n - k}$. The exponents add up, and the result is a Beta distribution again:"}</P>
        <Eq of={"\\text{Beta}(\\alpha, \\beta) \\;\\to\\; \\text{Beta}(\\alpha + k, \\; \\beta + n - k)"} where={[["$k$","The number of guests who like the tea."],["$n - k$","The number of those who don’t."]]} />
        <P>{"So α and β are counts. It is as if you had already asked a few imagined guests. With Beta(1, 1) and three likes of three, you get Beta(4, 1), with the mean 0.8. A prior that stays in its family is called **conjugate**."}</P>
        <TwoBeliefs />
        <P>{"People can start with different beliefs and still agree in the end. With one exception: whoever gives something the prior 0 can’t be convinced by any data."}</P>
        <Note is="In machine learning"><P>{"Online tests use this. Each version of a page has its own Beta distribution, and versions that might still be the best one are shown more often. This is called Thompson sampling."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["bayesian/beta"]} />
        <Terms of="bayesian/beta" />
      </Topic>

      <Topic of={1} id="map">
        <P>{"The posterior is a whole curve. But the menu has space for one number only. Which one do you take? The mean is one possibility. The other one is the highest point."}</P>
        <h3>Maximum a posteriori</h3>
        <P>{"The **MAP estimate** is the parameter with the largest posterior. It looks like maximum likelihood, with one more factor:"}</P>
        <Eq of={"\\hat{\\theta}_{\\text{MAP}} = \\underset{\\theta}{\\text{arg max}} \\; P(\\text{data} \\mid \\theta) \\cdot P(\\theta)"} where={[["$\\theta$","The parameter, read “theta”. Here it is p."],["$\\text{arg max}$","The place of the largest value, and not the value itself."],["$P(\\theta)$","The prior. If it is flat, only the likelihood is left, and MAP is the same as MLE."]]} />
        <P>{"For a Beta distribution with α and β above 1, the top is at $\\frac{\\alpha - 1}{\\alpha + \\beta - 2}$. Suppose the prior is Beta(4, 4), and 9 of 10 guests like a tea. The posterior is Beta(13, 5), and its top is at $\\frac{12}{16} = 0.75$. Maximum likelihood says 0.9."}</P>
        <BetweenTwo />
        <h3>Smoothing</h3>
        <P>{"With the prior Beta(2, 2), the MAP estimate is $\\frac{k + 1}{n + 2}$. It adds one imagined yes and one imagined no. This is known as **add-one smoothing** or Laplace smoothing, and it keeps a model from calling something impossible only because it hasn’t seen it yet."}</P>
        <h3>Regularization</h3>
        <P>{"Take the negative logarithm of likelihood times prior. The product becomes a sum, and the maximum a minimum:"}</P>
        <Eq of={"\\text{loss} = -\\ln P(\\text{data} \\mid \\theta) - \\ln P(\\theta)"} where={[["The first term","The usual loss, the negative log-likelihood."],["The second term","A penalty for parameters that the prior finds implausible."]]} />
        <P>{"Suppose that the weights w of a model are normally distributed around 0. Then $-\\ln P(w)$ is $\\frac{w^2}{2\\sigma^2}$ plus a constant. So the penalty is a number λ times $w^2$. That is L2 regularization. The narrower the prior, the stronger the penalty."}</P>
        <Note is="In machine learning"><P>{"Whoever uses L2 regularization says: “I believe that most weights are small, and the data has to convince me of the opposite.” L1 regularization belongs to another prior, the Laplace distribution, with a sharp peak at 0."}</P></Note>
        <Note is="Common mistake"><P>{"Treating MAP as the whole answer. It is a single point and doesn’t say how wide the posterior is. With three guests, that is the more important information."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["bayesian/map"]} />
        <Terms of="bayesian/map" />
      </Topic>

      <Topic of={1} id="check">
        <P>{"The pepper tea goes on the menu, for now only on Fridays. In the next questions, somebody always knows something already, and then sees something new. Write both down before you calculate."}</P>
        <Sums of={exercises["bayesian/check"]} />
      </Topic>
    </Doc>
  );
}
