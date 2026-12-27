import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { FogWalk, LineSteps, Narrow, RateMap } from "@/components/calculus/gradient-descent";
import { FourRates, TwoStarts } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Gradient descent", description: "A walk down in the fog: feel the slope, take a small step, and repeat. This is how models learn." };

export default function Page() {
  return (
    <Doc book="calculus" at={4} lead="With two dials, you could solve the equations on paper. The next machine has a hundred dials, and nobody has a formula for it. You can only try a setting, taste the tea, and feel which way it gets better. It is like a walk down a mountain in thick fog. This one idea trains almost every neural network.">
      <Topic of={4} id="idea">
        <p>You stand on a slope, the fog is thick, and you want to go down to the valley. You can’t see it. But you can feel the ground under your feet. What do you do?</p>
        <h3>Feel, step, repeat</h3>
        <Steps of={[["Feel","Find out in which direction the ground falls most steeply."],["Step","Go a small distance that way."],["Repeat","Feel again, because the ground is different now. Stop when it is almost flat."]]} />
        <P>{"This is **gradient descent**: down along the gradient."}</P>
        <FogWalk />
        <h3>The three words</h3>
        <Points of={[["Gradient","The arrow of all slopes at your place. It points uphill, so you go against it."],["Descent","Each step should bring you lower."],["Iteration","One round of feeling and stepping. Training a model means many thousands of them."]]} />
        <p>You never see the whole landscape. You know only the slopes at one place, and that is enough to improve. This is why the method works with two dials and with two billion.</p>
        <Note is="Common mistake"><p>Going on in the first direction until the bottom. The steepest way changes with every step. An old arrow may lead you up the other side.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient-descent/idea"]} />
        <Terms of="gradient-descent/idea" />
      </Topic>

      <Topic of={4} id="math">
        <p>The picture has to become a calculation, because a computer can’t feel the ground. You have everything that you need: a place, a gradient, and a minus sign.</p>
        <h3>Update rule</h3>
        <Eq of={"w_{\\text{new}} = w - \\eta \\, \\nabla L(w)"} where={[["$w$","The vector of all weights, your present place. For the tea machine, these are the two dials."],["$L$","The loss, the function that should become small."],["$\\nabla L(w)$","Its gradient at your place."],["$\\eta$","“eta”, the **learning rate**. It is a small positive number that sets the size of the step."],["the minus","Downhill, against the gradient."]]} />
        <h3>Two steps for the tea machine</h3>
        <P>{"$C = (x - 5)^2 + 2(y - 3)^2 + 4$ has the gradient $(2(x - 5), 4(y - 3))$. Start at $(1, 1)$ with $\\eta = 0.1$:"}</P>
        <Facts head={["Place","Gradient","Complaints"]} rows={[["$(1, 1)$","$(-8, -8)$","28"],["$(1.8, 1.8)$","$(-6.4, -4.8)$","17.12"],["$(2.44, 2.28)$","$(-5.12, -2.88)$","11.59"]]} />
        <P>{"The first step in detail: $1 - 0.1 \\cdot (-8) = 1.8$, for each dial. Both are worked out from the **same** gradient, and then both are turned together."}</P>
        <h3>Fitting a line</h3>
        <P>{"Now the same for a model. A stand sold 1, 3 and 5 pots of tea in the hours 0, 1 and 2 after opening. The model is a line, $\\hat{y} = w x + b$. Its loss is the **mean squared error**:"}</P>
        <Eq of={"L(w, b) = \\frac{1}{n} \\sum_{i=1}^{n} (w x_i + b - y_i)^2"} where={[["$n$","The number of examples, here 3."],["$x_i$, $y_i$","The hour and the pots of example $i$."],["$w x_i + b - y_i$","Its error $e_i$, prediction minus true value."]]} />
        <P>{"With the chain rule, you get both slopes. The outside brings the 2, and the inside brings $x_i$ for $w$ and 1 for $b$:"}</P>
        <Eq of={["\\frac{\\partial L}{\\partial w} = \\frac{2}{n} \\sum_{i=1}^{n} e_i \\, x_i","\\frac{\\partial L}{\\partial b} = \\frac{2}{n} \\sum_{i=1}^{n} e_i"]} where={[["$e_i$","The error of example $i$."],["$x_i$","Its input. For $b$, this factor is 1."]]} />
        <Steps of={[["Start with $w = 0$, $b = 0$","The model always says 0. The errors are $-1$, $-3$ and $-5$."],["Loss","$\\frac{1 + 9 + 25}{3} \\approx 11.67$"],["Slope for $w$","$\\frac{2}{3}(-1 \\cdot 0 - 3 \\cdot 1 - 5 \\cdot 2) = -\\frac{26}{3} \\approx -8.67$"],["Slope for $b$","$\\frac{2}{3}(-1 - 3 - 5) = -6$"],["Step with $\\eta = 0.1$","$w = 0.87$ and $b = 0.6$"],["New loss","about 3.21"]]} />
        <p>One step, and more than two thirds of the loss is gone. Now let it go on:</p>
        <LineSteps />
        <h3>Why not solve it directly?</h3>
        <p>For a line, the normal equations from Linear algebra give the best answer at once. But they only work for models of this kind. Gradient descent needs nothing but slopes, so it works for almost any model.</p>
        <Note is="Common mistake"><P>{"Changing $w$ first and then using the new $w$ for the slope of $b$. All slopes belong to the same place. Work out all of them, and then update everything together."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient-descent/math"]} />
        <Terms of="gradient-descent/math" />
      </Topic>

      <Topic of={4} id="rate">
        <p>The gradient gives the direction. How far you go is your decision, and the calculation can’t tell you. In Basic math, you chose the learning rate for a valley with one input. Now there are two dials, and they don’t react equally strongly.</p>
        <RateMap />
        <h3>Too small, right, too large</h3>
        <Facts head={["Learning rate","What you see","What to do"]} rows={[["Too small","The loss falls, but very slowly","Try a rate 3 or 10 times as large"],["Right","The loss falls fast at first, and then more and more slowly","Keep it"],["A bit too large","You jump from one side of the valley to the other","Take a smaller one"],["Much too large","The loss grows from step to step. The method **diverges**","Take a much smaller one"]]} />
        <FourRates />
        <h3>Where the limit comes from</h3>
        <P>{"For the time dial, the slope is $4(y - 3)$. Put it into the rule, and look at the distance to the best setting:"}</P>
        <Eq of={"y_{\\text{new}} - 3 = (1 - 4\\eta)(y - 3)"} where={[["$y - 3$","How far you are from the best time."],["$1 - 4\\eta$","In each step, the distance is multiplied by this number."]]} />
        <P>{"With $\\eta = 0.1$, the factor is 0.6, and the distance shrinks. With $\\eta = 0.5$, it is −1: you jump from one side to the other forever. With $\\eta = 0.6$, it is −1.4, and each jump is larger than the last one. For the heat dial, the factor is $1 - 2\\eta$, which would still be fine at 0.6. So the **steepest** direction sets the limit for all."}</P>
        <Note is="Good practice"><p>Draw the loss after each step. This curve tells you more than any single number. If it goes up, the learning rate is the first thing to check.</p></Note>
        <Note is="In machine learning"><P>{"The learning rate isn’t learned. You choose it, so it is called a **hyperparameter**. People often try 0.1, 0.01, 0.001 and so on, and many let it become smaller during the training."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient-descent/rate"]} />
        <Terms of="gradient-descent/rate" />
      </Topic>

      <Topic of={4} id="drawbacks">
        <p>One day the tea machine gets a new, very sensitive time dial. A tiny turn changes everything. Dev starts gradient descent as always, and the point runs back and forth between the two sides of the valley. It hardly moves toward the goal. The idea is still good, but it has its weak sides.</p>
        <h3>A narrow valley</h3>
        <Narrow />
        <P>{"If one direction is steep and another one is flat, one learning rate has to fit both. The steep direction allows only small steps, and with them, you need many steps along the flat one. The path becomes a **zigzag**. Often this comes from the data: one column has values up to 1, and another one up to 100,000. If you bring all columns to a similar scale first, the valley becomes round."}</P>
        <h3>Other weak sides</h3>
        <Points of={[["Local minima and saddle points","If the loss isn’t convex, you may end up in a valley that isn’t the lowest one. Near a saddle point, the slopes are almost 0, so you become very slow. The start decides where you arrive."],["One rate for all weights","Some weights need large steps and others small ones. Plain gradient descent treats them all alike."],["No memory","Each step looks only at the present slope. It doesn’t notice that it has been going back and forth."],["All the data for one step","The loss is a mean over all examples. With ten million of them, one single step takes very long."]]} />
        <TwoStarts />
        <h3>Batches</h3>
        <p>The last problem has a simple answer: estimate the gradient from a few examples.</p>
        <Facts head={["Name","Examples for one step","What you get"]} rows={[["**Batch gradient descent**","all $n$","The exact gradient, but slow steps"],["**Stochastic gradient descent**, SGD","1, chosen at random","Fast steps that wobble a lot"],["**Mini-batch gradient descent**","a few, often 32 to 512","A good estimate and fast steps. This is what people mostly use"]]} />
        <Eq of={"w_{\\text{new}} = w - \\eta \\cdot \\frac{1}{m} \\sum_{i \\in B} \\nabla L_i(w)"} where={[["$B$","The mini-batch, a few examples chosen at random."],["$i \\in B$","Only the examples in the batch."],["$m$","How many they are, the **batch size**."],["$L_i$","The loss of example $i$ alone."]]} />
        <P>{"With 1,000 examples and a batch size of 50, there are 20 steps until every example has been used once. This is called an **epoch**."}</P>
        <h3>Better optimizers</h3>
        <P>{"A method that changes the weights to make the loss smaller is called an **optimizer**. In practice, plain gradient descent is often replaced by one of its improved relatives: **Momentum**, **NAG**, **Adagrad**, **RMSprop** and **Adam**. All of them are built on the rule from this lesson. You will meet them in the deep learning lessons."}</P>
        <Note is="Common mistake"><p>Blaming the method when the columns weren’t scaled. Before you try another learning rate, look at the sizes of your columns.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient-descent/drawbacks"]} />
        <Terms of="gradient-descent/drawbacks" />
      </Topic>

      <Topic of={4} id="check">
        <p>Slope, minus, small step, repeat. If something goes wrong, look at the learning rate and at the shape of the valley.</p>
        <Sums of={exercises["gradient-descent/check"]} />
      </Topic>
    </Doc>
  );
}
