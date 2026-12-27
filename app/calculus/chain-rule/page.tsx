import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { BackGraph, ThreeScales } from "@/components/calculus/chain-rule";
import { WheelPaths } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Chain rule", description: "The dial moves the heater, the heater warms the water, and the water changes the taste. Follow a change through the whole chain." };

export default function Page() {
  return (
    <Doc book="calculus" at={2} lead="The dial doesn’t touch the tea. It moves a heater, the heater warms the water, and the water changes the taste. So far, you jumped from the dial straight to the complaints. Now the machine is repaired, the heater is a new one, and nobody has counted the complaints again. You know every single link of the chain. Is that enough to know the whole?">
      <Topic of={2} id="one">
        <P>{"A technician tells you what the dial does to the water: $T = 60 + 5x$ degrees. An old notebook tells you what the water does to the taste: at $T$ degrees, $K = \\frac{(T - 85)^2}{25} + 4$ guests complain. You are at the dial position $x = 2$. What happens to the complaints if you turn it a little?"}</P>
        <h3>Follow the change</h3>
        <p>Send a small change along the chain:</p>
        <Steps of={[["Dial to water","$T = 60 + 5x$ has the slope 5. One step of the dial brings 5 degrees."],["Water to taste","$\\frac{dK}{dT} = \\frac{2(T - 85)}{25}$. At $x = 2$, the water has 70 degrees, and the slope is $\\frac{-30}{25} = -1.2$ complaints for each degree."],["Together","5 degrees, and −1.2 complaints for each of them: $5 \\cdot (-1.2) = -6$ complaints for each step of the dial. This is the speed for a small turn, because the slope changes on the way."]]} />
        <P>{"Each link passes the change on and makes it larger or smaller. So the slopes are **multiplied**."}</P>
        <ThreeScales />
        <h3>Chain rule</h3>
        <Eq of={"\\frac{dK}{dx} = \\frac{dK}{dT} \\cdot \\frac{dT}{dx}"} where={[["$\\frac{dT}{dx}$","How fast the water reacts to the dial."],["$\\frac{dK}{dT}$","How fast the complaints react to the water. Work it out at the temperature that belongs to your $x$."],["$\\frac{dK}{dx}$","How fast the complaints react to the dial."]]} />
        <P>{"It looks as if $dT$ were canceled, as in a fraction. That is a good way to remember the rule: what stands at the bottom of one link stands at the top of the next."}</P>
        <h3>Longer chains</h3>
        <p>With three links, you multiply three slopes, and with a hundred links, a hundred slopes. If one link has the slope 0, the whole product is 0, and nothing of the change arrives at the end.</p>
        <Note is="Common mistake"><P>{"Adding the slopes of the links: $5 + (-1.2) = 3.8$. Think of money: if one dollar is 80 rupees, and one rupee is 2 yen, then one dollar is $80 \\cdot 2$ yen, and not $80 + 2$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["chain-rule/one"]} />
        <Terms of="chain-rule/one" />
      </Topic>

      <Topic of={2} id="inside">
        <P>{"The technician isn’t always there to write the links down one by one. Often you find a formula in which they are hidden, such as $(3x + 1)^2$. Where does the chain begin, and where does it end?"}</P>
        <h3>Find the two functions</h3>
        <P>{"Imagine that you type the formula into a calculator, with a number for $x$. What you work out first is the **inner function**, and what you do last is the **outer function**. For $(3x + 1)^2$, you first get $3x + 1$, and then you square it."}</P>
        <Eq of={["h(x) = f(g(x))","h'(x) = f'(g(x)) \\cdot g'(x)"]} where={[["$g$","The inner function, here $g(x) = 3x + 1$."],["$f$","The outer function, here $f(u) = u^2$."],["$f'(g(x))$","The slope of the outer function, with the whole inner function still in it."],["$g'(x)$","The slope of the inner function."]]} />
        <h3>By hand</h3>
        <Steps of={[["Give the inside a name","$u = 3x + 1$, so $h = u^2$"],["Slope of the outside","$2u$, which is $2(3x + 1)$"],["Slope of the inside","$3$"],["Multiply","$h'(x) = 2(3x + 1) \\cdot 3 = 6(3x + 1)$"]]} />
        <P>{"Check it without the rule: $(3x + 1)^2 = 9x^2 + 6x + 1$, and its slope is $18x + 6 = 6(3x + 1)$. Both ways agree."}</P>
        <h3>Some common patterns</h3>
        <Facts head={["Function","Inside","Derivative"]} rows={[["$(3x + 1)^2$","$3x + 1$","$2(3x + 1) \\cdot 3$"],["$(x^2 + 1)^3$","$x^2 + 1$","$3(x^2 + 1)^2 \\cdot 2x$"],["$e^{-2x}$","$-2x$","$e^{-2x} \\cdot (-2)$"]]} />
        <P>{"You have already used the rule without knowing it. The slope of $(x - 5)^2$ is $2(x - 5)$, because the inside $x - 5$ has the slope 1."}</P>
        <Note is="Common mistake"><P>{"Forgetting the slope of the inside, and stopping at $2(3x + 1)$. Say it each time: slope of the outside, **times slope of the inside**."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["chain-rule/inside"]} />
        <Terms of="chain-rule/inside" />
      </Topic>

      <Topic of={2} id="paths">
        <P>{"The machine has a third, smaller wheel at the back. It opens the water valve. With more flow, the water spends less time at the heater, so it is less hot. It also runs through the tea faster, so the brewing time is shorter. One wheel moves **both** things that you know. How do the complaints react to it?"}</P>
        <h3>One cause, two ways</h3>
        <P>{"Call the position of the wheel $t$. It changes the heat and the time like this: $x = 8 - t$ and $y = 6 - 2t$. The complaints are $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$ as before."}</P>
        <P>{"A change of $t$ now travels on two paths, one through $x$ and one through $y$. On each path, you multiply. And because both changes arrive at the same place, you add them:"}</P>
        <Eq of={"\\frac{dC}{dt} = \\frac{\\partial C}{\\partial x} \\cdot \\frac{dx}{dt} + \\frac{\\partial C}{\\partial y} \\cdot \\frac{dy}{dt}"} where={[["first product","The path through the heat $x$."],["second product","The path through the time $y$."],["$\\frac{dC}{dt}$","The whole effect of the wheel."],["$\\partial$ and $d$","The round one where a function has several inputs, the straight one where it has only one."]]} />
        <h3>At t = 2</h3>
        <Steps of={[["Where are you?","$x = 8 - 2 = 6$ and $y = 6 - 4 = 2$"],["Path through $x$","$\\frac{\\partial C}{\\partial x} = 2 \\cdot (6 - 5) = 2$, times $-1$, is $-2$"],["Path through $y$","$\\frac{\\partial C}{\\partial y} = 4 \\cdot (2 - 3) = -4$, times $-2$, is $8$"],["Add the paths","$-2 + 8 = 6$"]]} />
        <WheelPaths />
        <p>Through the heat, more flow would help. Through the time, it does harm, and that path is stronger. All in all, opening the valve brings more complaints.</p>
        <P>{"You have seen this sum of products before. It is a dot product, the gradient times the speed of the two dials: $(2, -4) \\cdot (-1, -2) = 6$."}</P>
        <h3>The rule for any graph</h3>
        <Points of={[["Along a path","Multiply the slopes of all its links."],["Between paths","Add the results of all paths that lead from the start to the end."]]} />
        <Note is="Common mistake"><P>{"Following only one path. If a letter appears in two places, each place is a path of its own. In $x \\cdot x$, there are two paths with the slope $x$ each, and together they give $2x$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["chain-rule/paths"]} />
        <Terms of="chain-rule/paths" />
      </Topic>

      <Topic of={2} id="backward">
        <P>{"The owner wants a small model that predicts how many pots of tea are sold. It has a weight $w$ and a start $b$, and the prediction is $p = w \\cdot x + b$. In one example, the input is $x = 2$ and the true value is $7$. With $w = 1$ and $b = 1$, the model says $3$. That is far off. Which of the two numbers should change, and how much would it help?"}</P>
        <h3>Forward: work out the result</h3>
        <P>{"A **computational graph** shows each small calculation as one link:"}</P>
        <Facts head={["Step","Calculation","Value"]} rows={[["Prediction $p$","$w \\cdot x + b = 1 \\cdot 2 + 1$","3"],["Error $e$","$p - 7$","−4"],["Loss $L$","$e^2$","16"]]} />
        <P>{"This is the **forward pass**. It goes from the weights to the loss."}</P>
        <h3>Backward: pass the slopes on</h3>
        <p>Now start at the end. Ask at each link how the loss reacts, and use the answer for the link before it:</p>
        <BackGraph />
        <Eq of={["\\frac{\\partial L}{\\partial w} = \\frac{dL}{de} \\cdot \\frac{\\partial e}{\\partial p} \\cdot \\frac{\\partial p}{\\partial w}","= -8 \\cdot 1 \\cdot 2 = -16"]} where={[["$\\frac{dL}{de} = 2e$","The slope of the square, here $2 \\cdot (-4) = -8$."],["$\\frac{\\partial e}{\\partial p} = 1$","If the prediction grows by 1, the error does too."],["$\\frac{\\partial p}{\\partial w} = x$","Here 2. For $b$, this link has the slope 1, so $\\frac{\\partial L}{\\partial b} = -8$."]]} />
        <p>Both slopes are negative, so both numbers should grow. The weight has twice the effect, because it is multiplied by the input 2.</p>
        <h3>Why backward?</h3>
        <P>{"The first two links, $-8$ and $1$, are the same for $w$ and for $b$. If you come from the end, you work them out only once and share the result. In a network with a million weights, this makes the difference between one walk back and a million separate calculations. This way of using the chain rule is called **backpropagation**."}</P>
        <Note is="In machine learning"><P>{"PyTorch and other libraries record the graph during the forward pass. When you write `loss.backward()`, they walk back through it and give each weight its slope."}</P></Note>
        <Note is="Common mistake"><p>Thinking that backpropagation changes the weights. It only finds the slopes. What to do with them is the next question, and it has a lesson of its own.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["chain-rule/backward"]} />
        <Terms of="chain-rule/backward" />
      </Topic>

      <Topic of={2} id="check">
        <p>Multiply along a path, and add between paths. If a formula looks difficult, give the inside a name first.</p>
        <Sums of={exercises["chain-rule/check"]} />
      </Topic>
    </Doc>
  );
}
