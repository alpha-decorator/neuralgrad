import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { ArrowAim, LookAround } from "@/components/calculus/gradient";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Gradient", description: "You can turn both dials at once. One arrow shows the fastest way down." };

export default function Page() {
  return (
    <Doc book="calculus" at={1} lead="You can measure the slope of each dial now. But nobody says that you must turn them one after the other. You have two hands, so you can turn both at once, and there are countless ways to do it: a lot of heat and a little time, or the other way round. One of these ways brings the complaints down faster than all the others.">
      <Topic of={1} id="vector">
        <P>{"You stand at the setting $(2, 2)$. The heat has the slope −6, and the time the slope −4. Two numbers that belong to one place: you know what to do with them since the lesson on vectors. Put them into one list, and it becomes an arrow."}</P>
        <h3>Gradient</h3>
        <P>{"The vector of all partial derivatives is the **gradient**:"}</P>
        <Eq of={["\\nabla C = \\left( \\frac{\\partial C}{\\partial x}, \\; \\frac{\\partial C}{\\partial y} \\right)","\\nabla C = (2(x - 5), \\; 4(y - 3))"]} where={[["$\\nabla$","A triangle that stands on its tip. Read “nabla” or “gradient of”."],["first number","The slope if only $x$ is turned."],["second number","The slope if only $y$ is turned."]]} />
        <P>{"At $(2, 2)$: $\\nabla C = (2 \\cdot (-3), \\; 4 \\cdot (-1)) = (-6, -4)$. At another place, the gradient is another arrow. So there is a small arrow at every point of the map."}</P>
        <p>A function with 1,000 inputs has a gradient with 1,000 numbers, one for each input. It always has as many numbers as there are inputs.</p>
        <h3>Turning both dials</h3>
        <p>What happens if you turn the heat by 0.1 and the time by 0.2? Each dial brings its own change, and for small steps, the two add up:</p>
        <Eq of={"\\Delta C \\approx \\frac{\\partial C}{\\partial x} \\, \\Delta x + \\frac{\\partial C}{\\partial y} \\, \\Delta y = \\nabla C \\cdot d"} where={[["$\\Delta x$, $\\Delta y$","The small steps of the two dials. $\\Delta$ is read “delta” and means “change of”."],["$\\Delta C$","The change of the complaints."],["$\\nabla C \\cdot d$","The dot product of the gradient and the step $d = (\\Delta x, \\Delta y)$."]]} />
        <P>{"Here: $-6 \\cdot 0.1 + (-4) \\cdot 0.2 = -0.6 - 0.8 = -1.4$. So you expect about 1.4 complaints fewer."}</P>
        <h3>Is it true?</h3>
        <Steps of={[["Before","$C(2, 2) = 9 + 2 + 4 = 15$"],["After","$C(2.1, 2.2) = 8.41 + 1.28 + 4 = 13.69$"],["Real change","$13.69 - 15 = -1.31$, close to −1.4"]]} />
        <p>The gradient describes a flat board that touches the landscape at your place. For small steps, the board and the ground are almost the same. For large steps, the ground bends away.</p>
        <Note is="Common mistake"><p>Looking for the gradient as an arrow that climbs up the surface. It lies flat on the map, among the dials. It says how to turn them, and it has no part that points up.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient/vector"]} />
        <Terms of="gradient/vector" />
      </Topic>

      <Topic of={1} id="directional">
        <P>{"You are at $(3, 2)$ now. A guest suggests: “Turn both dials up equally.” Another one says: “More heat, less time.” Every suggestion is a direction on the map. For each one, you want a single number: how steep is it that way?"}</P>
        <LookAround />
        <h3>A direction has length 1</h3>
        <P>{"To compare directions fairly, every step has to be equally long. So a direction is given as a vector $u$ of length 1, a **unit vector**. For “both equally”, take $(1, 1)$ and divide it by its length:"}</P>
        <Eq of={"u = \\frac{1}{\\sqrt{2}} (1, 1) \\approx (0.71, 0.71)"} where={[["$u$","The direction, with $\\lVert u \\rVert = 1$."],["$\\sqrt{2}$","The length of $(1, 1)$."]]} />
        <h3>Directional derivative</h3>
        <P>{"The slope in the direction $u$ is the **directional derivative**. It is a dot product:"}</P>
        <Eq of={"D_u C = \\nabla C \\cdot u"} where={[["$D_u C$","How fast $C$ changes if you walk in the direction $u$."],["$\\nabla C$","The gradient at your place."],["$u$","A unit vector."]]} />
        <P>{"At $(3, 2)$, the gradient is $(-4, -4)$. For “both equally”: $\\frac{-4 - 4}{\\sqrt{2}} \\approx -5.66$. For “more heat, less time”, $u = (0.71, -0.71)$, and the result is 0. For a small step, that guest leads you along the contour line, and nothing gets better."}</P>
        <P>{"The two partial derivatives are only special cases. With $u = (1, 0)$ you get the slope of the heat, and with $u = (0, 1)$ the slope of the time."}</P>
        <Note is="Common mistake"><P>{"Forgetting to divide by the length. With $(1, 1)$, the dot product is −8. That isn’t the slope, but the change for a step that is 1.41 long."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient/directional"]} />
        <Terms of="gradient/directional" />
      </Topic>

      <Topic of={1} id="steepest">
        <p>You looked in all directions and found the steepest one by trying. With a million dials, nobody can look around. But the answer was hidden in the gradient all along.</p>
        <h3>Why the gradient is the steepest way</h3>
        <P>{"You know the second face of the dot product from Linear algebra. Use it, with $\\lVert u \\rVert = 1$:"}</P>
        <Eq of={"D_u C = \\nabla C \\cdot u = \\lVert \\nabla C \\rVert \\cos\\theta"} where={[["$\\lVert \\nabla C \\rVert$","The length of the gradient."],["$\\theta$","The angle between the gradient and your direction $u$."]]} />
        <p>The length is fixed at your place. Only the cosine can change, and it lies between −1 and 1:</p>
        <Facts head={["Your direction","$\\cos\\theta$","Slope"]} rows={[["With the gradient","1","$\\lVert \\nabla C \\rVert$, **steepest ascent**: the fastest way up"],["At a right angle to it","0","0, along the contour line"],["Against the gradient","−1","$-\\lVert \\nabla C \\rVert$, **steepest descent**: the fastest way down"]]} />
        <p>So the gradient answers two questions at once. Its direction is the steepest way up, and its length says how steep it is there. And it always stands at a right angle to the contour line.</p>
        <p>To bring something down, a price, an error or the complaints, go the opposite way:</p>
        <Eq of={"-\\nabla C"} where={[["$-\\nabla C$","The gradient with both signs changed. It points downhill."]]} />
        <h3>Does it point to the goal?</h3>
        <p>The downhill arrow knows only the ground under your feet. Does it at least point toward the lowest place?</p>
        <ArrowAim />
        <p>Only from a few places does it aim at the bottom. If the valley is longer in one direction than in the other, the steepest way leads first to the middle of the valley, and then along it. So you can’t follow one arrow for a long time. You take a small step, and then you look again.</p>
        <Note is="Common mistake"><P>{"Going in the direction of $\\nabla C$ to make $C$ small. The gradient points **up**. The minus sign turns it around."}</P></Note>
        <Note is="In machine learning"><P>{"The dials are the weights, and $C$ is the loss. The gradient of the loss says, for every single weight, whether it should grow or shrink, and how much that would matter. All training of neural networks starts from this arrow."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gradient/steepest"]} />
        <Terms of="gradient/steepest" />
      </Topic>

      <Topic of={1} id="check">
        <p>The gradient is a list of slopes, and it is an arrow that points uphill. Use the list to calculate, and the arrow to see what happens.</p>
        <Sums of={exercises["gradient/check"]} />
      </Topic>
    </Doc>
  );
}
