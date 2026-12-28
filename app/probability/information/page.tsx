import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Terms } from "@/components/Text";
import { Teach, TwoDrinks } from "@/components/probability/information";
import { FiveCodes, Halving, LampCode } from "@/components/diagrams/probability";
import { exercises } from "@/lib/probability-exercises";

export const metadata: Metadata = { title: "Probability: Information", description: "The festival is so loud that orders are sent with a lamp. How few flashes are enough, and what does that have to do with the loss of a classifier?" };

export default function Page() {
  return (
    <Doc book="probability" at={7} lead="The festival has begun, and the drums are so loud that nobody hears Esha any more. So Esha sends the orders to the kitchen with a lamp: a short flash is a 0, a long one is a 1. Four drinks are on the menu. Each flash takes time, and the line at the gate is getting longer.">
      <Topic of={7} id="surprise">
        <P>{"Dev’s first idea: two flashes for each drink, 00, 01, 10 and 11. Four messages, two flashes, that works. But half of all guests order tea. When the lamp says “tea”, the kitchen isn’t surprised at all. Why should such a message be as long as “lassi”, which only one guest in eight orders?"}</P>
        <h3>Bits</h3>
        <P>{"Start with messages that are equally likely. Each yes-or-no answer halves what is still possible:"}</P>
        <Halving />
        <P>{"With 8 equal messages, you need 3 answers. Each message has the probability $\\frac{1}{8}$, and $\\log_2 8 = 3$. The unit is called **bit**."}</P>
        <h3>Information of an event</h3>
        <P>{"The same formula works for messages that aren’t equally likely. It measures how much you learn when you hear that an event has happened:"}</P>
        <Eq of={"I(x) = \\log_2 \\frac{1}{p(x)} = -\\log_2 p(x)"} where={[["$I(x)$","The information of the message x in bits, also called its **surprise**."],["$p(x)$","Its probability."]]} />
        <Facts head={["Drink","Probability","Information"]} rows={[["Tea","$\\frac{1}{2}$","1 bit"],["Chai","$\\frac{1}{4}$","2 bits"],["Coffee","$\\frac{1}{8}$","3 bits"],["Lassi","$\\frac{1}{8}$","3 bits"]]} />
        <P>{"The less probable, the more information. A message that was certain has 0 bits: it tells you nothing new."}</P>
        <h3>Why a logarithm?</h3>
        <P>{"Two guests order independently: lassi and chai. The probability of this pair is $\\frac{1}{8} \\cdot \\frac{1}{4} = \\frac{1}{32}$. Its information is 5 bits, and that is $3 + 2$. Probabilities multiply, and information adds up. Only a logarithm can do this."}</P>
        <P>{"With ln instead of the logarithm with the base 2, the unit is the **nat**. Libraries for machine learning use nats, because ln is easier to differentiate. 1 nat is about 1.44 bits."}</P>
        <Note is="Common mistake"><P>{"Confusing information with importance. “The house is on fire” and “a guest wants lassi” can have the same number of bits. The formula knows only the probability, and not the meaning."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["information/surprise"]} />
        <Terms of="information/surprise" />
      </Topic>

      <Topic of={7} id="entropy">
        <P>{"Now build the code after the surprise: 1 flash for tea, 2 for chai, 3 for coffee and for lassi. But you have to be careful. If tea were 1 and coffee 111, the kitchen couldn’t tell three teas from one coffee. No code word may be the beginning of another one:"}</P>
        <LampCode />
        <P>{"Read “0 110 0 10” without the gaps: 0110010. Tea, coffee, tea, chai. There is only one way to read it."}</P>
        <h3>Entropy</h3>
        <P>{"How many flashes does an order need on average? It is an expected value: each length, weighted with its probability."}</P>
        <Eq of={"H(P) = -\\sum_{x} p(x) \\log_2 p(x)"} where={[["$H(P)$","The **entropy** of the distribution P in bits."],["$p(x)$","How often x comes. It is the weight."],["$-\\log_2 p(x)$","The information of x."]]} />
        <P>{"$\\frac{1}{2} \\cdot 1 + \\frac{1}{4} \\cdot 2 + \\frac{1}{8} \\cdot 3 + \\frac{1}{8} \\cdot 3 = 1.75$ bits. Dev’s code with two flashes for everything costs 2. In 400 orders, you save 100 flashes."}</P>
        <P>{"Can somebody find an even better code? No. Claude Shannon proved in 1948 that no code can be shorter on average than the entropy. In this example, the code reaches the limit exactly, because all probabilities are halves of halves. Otherwise, it stays a little above."}</P>
        <h3>Uncertainty</h3>
        <P>{"Entropy also has a second meaning: it says how unsure you are before the message comes. Try it with two drinks:"}</P>
        <TwoDrinks />
        <P>{"With n equally likely results, the entropy has its largest value, $\\log_2 n$. It is smallest, 0, if one result is certain."}</P>
        <Note is="In machine learning"><P>{"A decision tree asks the question that lowers the entropy of the labels the most. This decrease is called information gain."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["information/entropy"]} />
        <Terms of="information/entropy" />
      </Topic>

      <Topic of={7} id="cross">
        <P>{"The sun goes down, and it gets cold. Now half of the guests order coffee, and tea has become rare. Esha still sends with the old code, in which coffee has three flashes. The lamp is flashing without a break."}</P>
        <h3>Two distributions</h3>
        <P>{"There are two of them now. P is reality: how often each drink is ordered. Q is the belief on which the code was built. The code gives short words to what Q thinks is frequent:"}</P>
        <Facts head={["Drink","Reality P","Belief Q","Flashes","P · flashes"]} rows={[["Tea","$\\frac{1}{8}$","$\\frac{1}{2}$","1","0.125"],["Chai","$\\frac{1}{4}$","$\\frac{1}{4}$","2","0.5"],["Coffee","$\\frac{1}{2}$","$\\frac{1}{8}$","3","1.5"],["Lassi","$\\frac{1}{8}$","$\\frac{1}{8}$","3","0.375"]]} />
        <P>{"Together, that is 2.5 flashes per order. With a code for the new orders, it would be 1.75 again."}</P>
        <h3>Cross-entropy</h3>
        <Eq of={"H(P, Q) = -\\sum_{x} p(x) \\log_2 q(x)"} where={[["$p(x)$","Reality: how often x is sent. It gives the weights."],["$q(x)$","The belief: it decides how long the word for x is."]]} />
        <P>{"If P and Q are the same, the cross-entropy is the entropy. Otherwise, it is larger. If something happens that the model has called impossible, so $q(x) = 0$, the price is infinite."}</P>
        <h3>The loss of a classifier</h3>
        <P>{"A picture shows a cat. The model says: cat 0.7, dog 0.2, bird 0.1. The truth is a distribution too, but one without doubt: cat 1, dog 0, bird 0. So only one term is left:"}</P>
        <Eq of={["H(P, Q) = -(1 \\cdot \\ln 0.7 + 0 \\cdot \\ln 0.2 + 0 \\cdot \\ln 0.1)","= -\\ln 0.7 \\approx 0.36"]} where={[["$1, 0, 0$","The truth. Such a row is called **one-hot**."],["$\\ln$","Libraries use nats instead of bits."]]} />
        <P>{"This is the negative log-likelihood of the last lesson. Two quite different ideas, “make the data least surprising” and “send the truth with as few flashes as possible”, lead to the same loss."}</P>
        <Note is="Common mistake"><P>{"Swapping P and Q. The truth stands outside of the logarithm, and the model inside. $H(P, Q)$ and $H(Q, P)$ are different numbers."}</P></Note>
        <Note is="In machine learning"><P>{"A language model is trained with the same loss: $-\\ln$ of the probability that it gave to the next word. Averaged over a long text, it says how many nats the model needs per word."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["information/cross"]} />
        <Terms of="information/cross" />
      </Topic>

      <Topic of={7} id="kl">
        <P>{"2.5 flashes instead of 1.75. The owner wants to know who is to blame. A part of the price can’t be avoided: even the best code needs 1.75. Only the rest was wasted."}</P>
        <h3>KL divergence</h3>
        <P>{"The waste has a name of its own. It is called the **Kullback–Leibler divergence**, after the two mathematicians who described it in 1951:"}</P>
        <Eq of={["D_{\\text{KL}}(P \\,\\|\\, Q) = H(P, Q) - H(P)","= \\sum_{x} p(x) \\log_2 \\frac{p(x)}{q(x)}"]} where={[["$H(P, Q)$","The price with the code of Q: 2.5 bits."],["$H(P)$","The price that can’t be avoided: 1.75 bits."],["$\\log_2 \\frac{p(x)}{q(x)}$","How many bits the word for x is too long. For some x, it is negative, but never for the whole sum."]]} />
        <P>{"Here, the waste is 0.75 bits per order. Now play the model, and reduce the waste to nothing:"}</P>
        <Teach />
        <h3>What it can and can’t do</h3>
        <Points of={[["Never negative","No belief is better than the truth. The divergence is 0 only if P and Q are the same."],["Not a distance","$D_{\\text{KL}}(P \\,\\|\\, Q)$ and $D_{\\text{KL}}(Q \\,\\|\\, P)$ are usually different. It matters who is the truth."],["Infinite is possible","That happens if Q calls something impossible that P really does."]]} />
        <P>{"An example for the second point: $P = (0.5, 0.5)$ and $Q = (0.9, 0.1)$. One direction gives $0.5 \\log_2 \\frac{0.5}{0.9} + 0.5 \\log_2 \\frac{0.5}{0.1} \\approx 0.74$ bits, the other one $0.9 \\log_2 \\frac{0.9}{0.5} + 0.1 \\log_2 \\frac{0.1}{0.5} \\approx 0.53$ bits."}</P>
        <h3>Why training uses cross-entropy</h3>
        <P>{"The entropy of reality doesn’t depend on the model. So the cross-entropy and the KL divergence differ only by a constant, and both are smallest for the same model. Training with the cross-entropy means: reduce the waste."}</P>
        <Note is="In machine learning"><P>{"The KL divergence appears wherever two distributions are compared. A small model learns from a large one by imitating its probabilities, and a drift alarm compares the data of today with the data of the training."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["information/kl"]} />
        <Terms of="information/kl" />
      </Topic>

      <Topic of={7} id="check">
        <P>{"Esha has a new code for the evening, and the line gets shorter. While the last guests order, you can measure the surprise in other places. Write the probabilities as powers of ½ wherever that is possible."}</P>
        <Sums of={exercises["information/check"]} figs={{ "pb-c8-code": <FiveCodes /> }} />
      </Topic>
    </Doc>
  );
}
