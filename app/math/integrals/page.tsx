import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Terms } from "@/components/Text";
import { FillArea, Pieces } from "@/components/math/integrals";
import { AreaMinus, BusArea, Slanted } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";
import { SpeedLines } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Basic math: Integrals", description: "The cart shows only its speed. Find out how far it went." };

export default function Page() {
  return (
    <Doc book="math" at={5} lead="The counter for the meters is broken. The milk cart still shows its speed at every moment, but not how far it has gone. “Then we will never know,” says the owner. But we will. In the last lesson, you went from the distance to the speed. Now you go back.">
      <Topic of={5} id="pieces">
        <P>{"If the speed never changed, this would be easy. At 4 meters per second for 3 seconds, the cart goes $4 \\cdot 3 = 12$ meters. But the cart becomes faster all the time. So divide the trip into short pieces. In each piece, act as if the speed stayed the same."}</P>
        <h3>Height times width</h3>
        <P>{"Take the cart with the speed $v(t) = 2t$ meters per second, and its first 3 seconds. Read the speed at the start of each second:"}</P>
        <Facts head={["Second","Speed · time"]} rows={[["1st","$0 \\cdot 1 = 0$ meters"],["2nd","$2 \\cdot 1 = 2$ meters"],["3rd","$4 \\cdot 1 = 4$ meters"]]} />
        <P>{"That makes 6 meters. It is too little, because the cart became faster within each second. With the speeds at the end of each second, you get $2 + 4 + 6 = 12$ meters, which is too much. The truth lies between them. With pieces of half a second, it lies between 7.5 and 10.5. So take smaller pieces."}</P>
        <Pieces />
        <h3>Integral</h3>
        <P>{"The value that these sums approach is the **integral**."}</P>
        <Eq of={"\\int_a^b f(x) \\, dx \\;=\\; \\lim_{n \\to \\infty} \\sum_{i=1}^{n} f(x_i) \\, \\Delta x"} where={[["$\\int$","The integral sign, a long S for the Latin word “summa”."],["$a, b$","Where the adding starts and where it ends."],["$f(x)$","The height at each place, here the speed."],["$dx$","The very small width of a piece, here a moment."],["$\\Delta x$","The width of a piece while there are still $n$ of them. $\\Delta$ is the Greek letter delta."]]} />
        <p>Read it as “the integral of f of x from a to b”. Leibniz wrote this long S in 1675. Σ and ∫ are two forms of the letter S, and both mean: add up.</p>
        <Note is="Common mistake"><P>{"The width belongs to the sum. Speeds alone don’t make meters. Only $\\frac{\\text{meters}}{\\text{second}} \\cdot \\text{seconds}$ gives meters."}</P></Note>
        <Note is="In machine learning"><p>Many integrals have no neat solution. Then a computer does what you did here, and adds up small pieces, or it takes the mean of many random samples.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["integrals/pieces"]} />
        <Terms of="integrals/pieces" />
      </Topic>

      <Topic of={5} id="area">
        <p>Look at the picture again. Each piece is a rectangle: its height is the speed, and its width is the time. Together, they fill the space under the curve. So the way of the cart is an area. What happens if the cart drives backward?</p>
        <P>{"You know this trip from the last lesson: the driver forgot the milk. The speed is $v(t) = 30t^2 - 180t + 240$ meters per minute. Between the minutes 2 and 4, it is below zero."}</P>
        <FillArea />
        <h3>Signed area</h3>
        <P>{"Area above the axis counts as positive, and area below it as negative. So an integral can be 0, or less than 0. For the trip from minute 0 to minute 4: $200 - 40 = 160$ meters from the Station."}</P>
        <h3>Trapezoids</h3>
        <P>{"If you know only a few points of a curve, join them with straight lines. Each piece is then a **trapezoid**, and its area is the mean of its two heights, times its width:"}</P>
        <Eq of={"A = \\frac{h_1 + h_2}{2} \\cdot w"} where={[["$h_1, h_2$","The heights on the left and on the right."],["$w$","The width."]]} />
        <P>{"With heights of 4 and 6 and a width of 3, the area is $5 \\cdot 3 = 15$."}</P>
        <Slanted />
        <h3>Probability as an area</h3>
        <P>{"Suppose a bus comes at some time in the next half hour, and each moment is equally likely. Draw a flat line above 0 to 0.5 hours. The whole area must be 1, because the bus surely comes. So the height must be 2, as $2 \\cdot 0.5 = 1$. The chance that it comes in the first 0.1 hours is $2 \\cdot 0.1 = 0.2$. A height above 1 is no problem. Only areas are probabilities."}</P>
        <BusArea />
        <Note is="Common mistake"><P>{"“How far is it from the Station?” and “how many meters did it drive?” are different questions. The first is the integral, 160 after 4 minutes. For the second, count the way back as well: $200 + 40 = 240$."}</P></Note>
        <Note is="In machine learning"><p>The score AUC is the area under a curve that shows how well a model separates two classes. It is worked out with trapezoids. An AUC of 1 is perfect, and 0.5 is no better than a coin.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["integrals/area"]} />
        <Terms of="integrals/area" />
      </Topic>

      <Topic of={5} id="undo">
        <p>Adding up a hundred rectangles is work for a computer. But look at what you found. The derivative of the distance is the speed. The area under the speed is the distance. Each one undoes the other. Can you use this to get the exact result without any rectangles?</p>
        <h3>Antiderivative</h3>
        <P>{"You look for a function whose derivative is the one that you have. This is an **antiderivative**. For the speed $2t$, it is $t^2$, because the derivative of $t^2$ is $2t$. For powers, go the opposite way: raise the power by 1, then divide by the new power."}</P>
        <Eq of={"\\int x^n \\, dx = \\frac{x^{n+1}}{n + 1} + C"} where={[["$n$","The exponent, which can be any number except −1."],["$C$","Any constant. It disappears in the derivative, so it can’t be known."]]} />
        <Facts head={["Function","An antiderivative"]} rows={[["$x^2$","$\\frac{x^3}{3}$"],["$6x^2$","$2x^3$"],["$5$","$5x$"],["$e^x$","$e^x$"]]} />
        <p>You can check each one: take its derivative, and you must be back at the start.</p>
        <h3>Fundamental theorem of calculus</h3>
        <Eq of={"\\int_a^b f(x) \\, dx = F(b) - F(a)"} where={[["$F$","An antiderivative of $f$, so $F' = f$."],["$F(b)$","Its value at the end."],["$F(a)$","Its value at the start."]]} />
        <p>It is like the meters on the counter of a car: the number at the end minus the number at the start is the way between them.</p>
        <h3>Worked example</h3>
        <P>{"The speed is $2t$, and you want the first 3 seconds:"}</P>
        <P>{"$\\int_0^3 2t \\, dt = 3^2 - 0^2 = 9$"}</P>
        <P>{"That lies between 7.5 and 10.5, as the pieces said. From second 1 to second 4 it is $4^2 - 1^2 = 15$ meters. And in the interactive, the speed was $0.06t^2$. An antiderivative is $0.02t^3$, so 10 seconds give $0.02 \\cdot 1000 = 20$ meters."}</P>
        <AreaMinus />
        <P>{"The constant $C$ doesn’t matter here. It is in $F(b)$ and in $F(a)$, and the subtraction removes it."}</P>
        <Note is="Common mistake"><P>{"$\\int u \\cdot v \\, dx$ is not $\\int u \\, dx \\cdot \\int v \\, dx$. Test it from 0 to 1 with $u = v = x$: the integral of $x^2$ is $\\frac{1}{3}$, but $\\frac{1}{2} \\cdot \\frac{1}{2} = \\frac{1}{4}$. Sums may be split. Products may not."}</P></Note>
        <Note is="In machine learning"><P>{"You will read integrals more often than you solve them. In probability, $\\int x \\, p(x) \\, dx$ is a mean: each value $x$ times its weight $p(x) \\, dx$, all added up."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["integrals/undo"]} />
        <Terms of="integrals/undo" />
      </Topic>

      <Topic of={5} id="check">
        <p>An integral is a sum of heights times widths. Look for these two in every exercise, whether it is about a waiting time, a curve that judges a model, or a cart that must stop in time.</p>
        <Sums of={exercises["integrals/check"]} figs={{ "in-read": <SpeedLines /> }} />
      </Topic>
    </Doc>
  );
}
