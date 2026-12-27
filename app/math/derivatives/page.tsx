import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { SlopeDiary, TwoMoments, Valley } from "@/components/math/derivatives";
import { FlatThree, ProductArea } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";
import { CartCurve, WallYard } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Basic math: Derivatives", description: "How fast is the milk cart right now, and which price earns the most?" };

export default function Page() {
  return (
    <Doc book="math" at={4} lead="The new stand has a place and a team. Every morning, a small electric cart brings the milk from the Station. “How fast is it going?” asks the owner. “And while you are calculating: which price is the best one?” These look like two different questions. Both ask how one thing changes when another one changes.">
      <Topic of={4} id="rate">
        <P>{"The cart starts slowly and becomes faster. After $t$ seconds, it is $s(t) = t^2$ meters away from the Station. After 3 seconds, it is 9 meters away. How fast is it at exactly that moment? For a speed, you need a distance and a time. But in one single moment, no time passes."}</P>
        <TwoMoments />
        <h3>Average rate of change</h3>
        <p>Between two moments, divide the change of the distance by the change of the time. This is the slope from the lesson on functions, through two points of a curve.</p>
        <Facts head={["From 3 seconds to","Average speed"]} rows={[["5","$\\frac{25 - 9}{2} = 8$"],["4","$\\frac{16 - 9}{1} = 7$"],["3.1","$\\frac{9.61 - 9}{0.1} = 6.1$"],["3.01","$\\frac{9.0601 - 9}{0.01} = 6.01$"]]} />
        <h3>Derivative at a point</h3>
        <P>{"The value that these numbers approach is the **derivative**. It is the slope of the curve at one point."}</P>
        <Eq of={"f'(x) = \\lim_{h \\to 0} \\frac{f(x + h) - f(x)}{h}"} where={[["$f'(x)$","The derivative of $f$ at $x$, read “f prime of x”."],["$h$","The small step to the second point."],["$\\lim_{h \\to 0}$","The **limit**, the value that the fraction approaches when $h$ comes closer and closer to 0."]]} />
        <P>{"By hand, for the moment 3: $\\frac{(3 + h)^2 - 3^2}{h} = \\frac{9 + 6h + h^2 - 9}{h} = 6 + h$. If $h$ becomes smaller and smaller, 6 is left."}</P>
        <h3>Tangent line</h3>
        <P>{"The straight line through P with this slope is called the **tangent line**. Near P, the curve and the line are almost the same. So for a small step, you can calculate with the line."}</P>
        <Note is="Common mistake"><P>{"$\\frac{9}{3} = 3$ meters per second is the average speed since the start. The cart was slower then. The derivative asks only about the moment itself."}</P></Note>
        <Note is="In machine learning"><p>A model has an error, and it has numbers that can be changed. The derivative says how the error reacts if one of them changes a little. All training is built on this.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["derivatives/rate"]} />
        <Terms of="derivatives/rate" />
      </Topic>

      <Topic of={4} id="function">
        <P>{"On another morning, the driver forgets the milk. The cart leaves the Station, turns around after a while, goes back a bit to meet a helper with the milk, and then drives on. Its distance from the Station is $d(t) = 10t^3 - 90t^2 + 240t$ meters after $t$ minutes. The curve is a diary of the trip. Can you read the speed from it?"}</P>
        <SlopeDiary />
        <h3>Height and slope</h3>
        <Facts head={["The curve","The derivative"]} rows={[["climbs","positive. The cart drives away."],["falls","negative. The cart comes back."],["is flat for a moment","zero. The cart stands still."],["is steep","far from zero. The cart is fast."]]} />
        <h3>A new function</h3>
        <P>{"At each moment there is one slope. One output for each input: so the derivative is itself a function. Here it is $d'(t) = 30t^2 - 180t + 240$, and in the next topic you will learn how to find it. At minute 1: $30 - 180 + 240 = 90$. The cart is 160 meters away and drives off at 90 meters a minute."}</P>
        <h3>Two ways to write it</h3>
        <P>{"$f'(x)$ and $\\frac{dy}{dx}$ mean the same. The second one reminds you of its origin: a small change of $y$, divided by a small change of $x$."}</P>
        <Note is="Common mistake"><p>A high point isn’t a large slope. At minute 2.5, the cart is about 194 meters away, but its slope is about −23. Look at how steep the curve is, and in which direction, and not at how high it is.</p></Note>
        <Note is="In machine learning"><p>ReLU has a slope of 0 for negative inputs and 1 for positive ones. The sigmoid has its steepest slope in the middle, only 0.25. Far from the middle it is nearly flat, and there a network learns very slowly.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["derivatives/function"]} />
        <Terms of="derivatives/function" />
      </Topic>

      <Topic of={4} id="rules">
        <P>{"Working with $h$ takes long. If you had to do it for each function, nobody would use derivatives. Try some powers, and you see a pattern: $x^2$ becomes $2x$, and $x^3$ becomes $3x^2$."}</P>
        <h3>Power rule</h3>
        <Eq of={"\\left(x^n\\right)' = n \\cdot x^{n-1}"} where={[["$n$","The exponent. It comes down as a factor, and the power goes down by 1."]]} />
        <P>{"So $x^4$ becomes $4x^3$. And $x$ itself is $x^1$, which becomes $1 \\cdot x^0 = 1$. You remember from the exponent rules that $x^0 = 1$. It fits: the line $f(x) = x$ has the slope 1 everywhere."}</P>
        <h3>The basic rules</h3>
        <Facts head={["Function","Derivative"]} rows={[["A constant, 7","0. A flat line has no slope."],["$x^n$","$n x^{n-1}$"],["A factor, $5 \\cdot f(x)$","$5 \\cdot f'(x)$. The factor stays."],["A sum, $f(x) + g(x)$","$f'(x) + g'(x)$. Part by part."],["$e^x$","$e^x$. It is its own slope."],["$\\ln x$","$\\frac{1}{x}$, for $x$ above 0"]]} />
        <p>Here everything is additive for once: the derivative of a sum is the sum of the derivatives.</p>
        <h3>Step by step</h3>
        <P>{"Take $f(x) = 3x^2 - 5x + 4$."}</P>
        <Steps of={[["$3x^2$","The 3 stays, and $x^2$ becomes $2x$: $6x$"],["$-5x$","The slope of this line: $-5$"],["$4$","A constant, so 0"],["Together","$f'(x) = 6x - 5$. At $x = 2$, the slope is 7."]]} />
        <P>{"You can check it on the trip of the cart: $10t^3 - 90t^2 + 240t$ becomes $30t^2 - 180t + 240$."}</P>
        <h3>Product rule</h3>
        <p>A product is different. Both parts change, and each change is multiplied by the other part:</p>
        <Eq of={"(u \\cdot v)' = u' \\cdot v + u \\cdot v'"} where={[["$u, v$","Two functions of $x$."],["$u', v'$","Their derivatives."]]} />
        <ProductArea />
        <P>{"Test it with $x^2 \\cdot (x + 1)$ at $x = 2$. The rule gives $2x(x + 1) + x^2 \\cdot 1 = 12 + 4 = 16$. Multiplied out, the function is $x^3 + x^2$, with the derivative $3x^2 + 2x = 12 + 4 = 16$. Multiplying only the two derivatives gives $2x \\cdot 1 = 4$, which is wrong."}</P>
        <Note is="Common mistake"><P>{"The power rule is for $x^2$, not for $2^x$. In an exponential, the variable is at the top. Of these functions, you need only $e^x$ for now."}</P></Note>
        <Note is="In machine learning"><p>Nobody works out the derivatives of a large network by hand. Libraries such as PyTorch do it, with these rules and the chain rule, which has its own lesson in Calculus.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["derivatives/rules"]} />
        <Terms of="derivatives/rules" />
      </Topic>

      <Topic of={4} id="lowest">
        <P>{"Now the price. For tea, the owner estimates that the new stand sells $100 - 4p$ cups a day at a price of $p$ rupees. A higher price means fewer cups. Each cup costs 5 rupees, so the profit before rent is $(p - 5)(100 - 4p)$, which is $P(p) = -4p^2 + 120p - 500$. At 5 rupees you earn nothing. At 25 rupees nobody comes. Where between them is the top?"}</P>
        <h3>Where the slope is zero</h3>
        <p>On the way up, the slope is positive. On the way down, it is negative. At the top, it is 0. So look for that point:</p>
        <Steps of={[["Derivative","$P'(p) = -8p + 120$"],["Set it to 0","$-8p + 120 = 0$, so $p = \\frac{120}{8} = 15$"],["Work out the height","$P(15) = -900 + 1800 - 500 = 400$ rupees"]]} />
        <p>So 15 rupees, the price of the other stands, is right here too. It brings 40 cups and 400 rupees, and after the rent 100 rupees are left.</p>
        <h3>Maximum or minimum?</h3>
        <P>{"A slope of 0 can be a **maximum**, the top of a hill, or a **minimum**, the bottom of a valley. Look at the slope on both sides. Plus, then minus: a maximum. Minus, then plus: a minimum. It can also be neither. $x^3$ is flat at 0 and climbs on both sides."}</P>
        <FlatThree />
        <h3>Walking downhill</h3>
        <P>{"Some functions are too complicated to solve. Then you walk. Suppose the cost of ordering $x$ liters of milk is $C(x) = 2(x - 6)^2 + 10$. Too much milk is poured away, and too little loses customers. Its slope is $C'(x) = 4(x - 6)$."}</P>
        <Eq of={"x_{\\text{new}} = x - \\eta \\cdot C'(x)"} where={[["$x$","Where you are now."],["$C'(x)$","The slope there. Its sign shows where it goes up."],["$\\eta$","The learning rate, the Greek letter eta, which sets the size of the step."],["the minus sign","You want to go down, so walk against the slope."]]} />
        <P>{"From $x = 1$ with $\\eta = 0.1$: the slope is $4 \\cdot (1 - 6) = -20$, so $x$ becomes $1 - 0.1 \\cdot (-20) = 3$."}</P>
        <Valley />
        <Note is="In machine learning"><P>{"This walk is **gradient descent**. The valley is the error of the model, and $x$ stands for its weights. Large models with billions of weights are trained with this idea."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["derivatives/lowest"]} />
        <Terms of="derivatives/lowest" />
      </Topic>

      <Topic of={4} id="check">
        <p>A derivative is the answer to one question: if I change this a little, what happens to that? Keep this question in mind, and the exercises become easier to read.</p>
        <Sums of={exercises["derivatives/check"]} figs={{ "dr-read": <CartCurve />, "dr-rope": <WallYard /> }} />
      </Topic>
    </Doc>
  );
}
