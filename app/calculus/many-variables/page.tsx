import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { SameHeights, TwoSlices } from "@/components/calculus/many-variables";
import { CutOpen, Landscape } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";
import { MapWithNumbers } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Calculus: Functions of many variables", description: "A tea machine with two dials. Draw a map of all its settings, and measure the slope of each dial." };

export default function Page() {
  return (
    <Doc book="calculus" at={0} lead="The new stand has more guests than hands, so the owner buys a tea machine. It has two dials: one for the heat and one for the brewing time. The first cups are terrible. Somewhere between all the possible settings there is a good one. You have to find it, and you find it in the same way in which most models learn.">
      <Topic of={0} id="inputs">
        <p>On the first morning, Dev tries a setting and counts how many of 100 guests complain. Then he turns the heat a little and counts again. In Basic math, one number went into a function, and one came out. Here, two numbers go in. How do you write that down?</p>
        <h3>Two numbers in, one number out</h3>
        <P>{"Call the heat dial $x$, from 0 to 8, and the time dial $y$, from 0 to 6. After many cups, you find a rule for the number of complaints:"}</P>
        <Eq of={"C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4"} where={[["$C$","The complaints among 100 guests. This is the number that comes out."],["$x$","The position of the heat dial, the first input."],["$y$","The position of the time dial, the second input."],["$4$","Some people complain about every tea, so it never becomes 0."]]} />
        <P>{"This is a **function of two variables**. The order matters: the first number is always the heat, and the second one the time. The rule is made up, but it behaves like a real one: too weak is bad, and too strong is bad."}</P>
        <h3>Working it out</h3>
        <p>Dev set the heat to 2 and the time to 1:</p>
        <Steps of={[["Put both numbers in","$C(2, 1) = (2 - 5)^2 + 2 \\cdot (1 - 3)^2 + 4$"],["Work out the brackets","$(-3)^2 + 2 \\cdot (-2)^2 + 4$"],["Add","$9 + 8 + 4 = 21$ complaints"]]} />
        <h3>Many inputs</h3>
        <P>{"A machine with 10 dials would need a function with 10 inputs. Then you write them as a vector, $w = (w_1, w_2, \\ldots, w_{10})$, and the function as $f(w)$. Nothing else changes: a list goes in, and one number comes out."}</P>
        <Note is="Common mistake"><P>{"Putting the numbers in the wrong places. $C(2, 1)$ is 21, but $C(1, 2)$ is $16 + 2 + 4 = 22$. Say to yourself which dial is which."}</P></Note>
        <Note is="In machine learning"><P>{"A model has dials too. They are called **weights** or **parameters**, and a large network has billions of them. The function that measures its errors is called the **loss**. Training means turning all the dials until the loss is small."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["many-variables/inputs"]} />
        <Terms of="many-variables/inputs" />
      </Topic>

      <Topic of={0} id="surface">
        <p>A function with one input has a curve as its picture. With two inputs, you need a floor for the two dials, and a height above each place for the complaints. So the picture is a landscape, with a valley where the tea is good. But a landscape is hard to draw on paper. How do people who make hiking maps do it?</p>
        <h3>Surface</h3>
        <P>{"Lay the two dials out as a map: heat to the right, time upward. Above each point $(x, y)$, put a point at the height $C(x, y)$. All of these together form the **surface**, or **graph**, of the function. Bad settings lie high, and good ones lie low."}</P>
        <SameHeights />
        <h3>Contour lines</h3>
        <P>{"All places with the same height form a **contour line**, also called a **level curve**:"}</P>
        <Eq of={"C(x, y) = c"} where={[["$c$","The fixed height, for example 13 complaints."],["all pairs $(x, y)$ that make this true","The contour line for $c$."]]} />
        <P>{"A map with several contour lines is a **contour map**. You know it from hiking maps and from weather maps with their lines of equal pressure."}</P>
        <Landscape />
        <h3>Reading a contour map</h3>
        <Points of={[["Lines close together","The height changes fast. The slope is steep."],["Lines far apart","The ground is nearly flat."],["Closed rings","They lie around a lowest or a highest place. The numbers on the rings tell you which one."],["No crossing","Two lines with different heights never meet, because one place has only one height."]]} />
        <p>Look at the rings of the tea machine. They are longer from left to right than from bottom to top. If you go up from the center, you cross the next line sooner. So the taste reacts more strongly to the time than to the heat.</p>
        <Note is="Common mistake"><p>Reading the lines as paths or as the height itself. A contour line is flat: if you walk along it, the number of complaints doesn’t change.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["many-variables/surface"]} />
        <Terms of="many-variables/surface" />
      </Topic>

      <Topic of={0} id="partial">
        <P>{"Ten guests are waiting, and you stand at the setting $(2, 1)$ with its 21 complaints. In Basic math, the derivative told you what happens if you change **the** input a little. But now there are two. The question “what is the slope here?” has no single answer. So ask about one dial at a time."}</P>
        <h3>Hold one dial, turn the other</h3>
        <P>{"Leave the time at 1. Then only the heat can change, and the function has one input again: $C(x, 1) = (x - 5)^2 + 8 + 4$. This curve is a **slice** through the landscape. Its slope is an ordinary derivative, $2(x - 5)$. At $x = 2$ it is $-6$: with a bit more heat, the complaints fall by about 6 for each step of the dial."}</P>
        <CutOpen />
        <TwoSlices />
        <h3>Partial derivative</h3>
        <P>{"The slope of such a slice is a **partial derivative**. It has its own sign, the round ∂:"}</P>
        <Eq of={["\\frac{\\partial C}{\\partial x} = 2(x - 5)","\\frac{\\partial C}{\\partial y} = 4(y - 3)"]} where={[["$\\partial$","A round d, read “partial”. It says that there are more inputs, and that all the others are held still."],["$\\frac{\\partial C}{\\partial x}$","How $C$ changes with $x$, while $y$ keeps its value."],["$\\frac{\\partial C}{\\partial y}$","How $C$ changes with $y$, while $x$ keeps its value."]]} />
        <h3>With limits</h3>
        <P>{"The definition is the one that you know, with a small step $h$ in only one input:"}</P>
        <Eq of={"\\frac{\\partial f}{\\partial x} = \\lim_{h \\to 0} \\frac{f(x + h, y) - f(x, y)}{h}"} where={[["$h$","A small step of the first input."],["$y$","The same number in both places, because it is held still."],["$\\lim$","The value that the fraction approaches as $h$ goes to 0."]]} />
        <h3>At the setting (2, 1)</h3>
        <P>{"$\\frac{\\partial C}{\\partial x} = 2 \\cdot (2 - 5) = -6$ and $\\frac{\\partial C}{\\partial y} = 4 \\cdot (1 - 3) = -8$. Both are negative, so more heat helps, and more time helps too. The time helps a little more."}</P>
        <Note is="Common mistake"><p>Reading −6 as the number of complaints. The complaints are 21. The partial derivative says how fast this number changes, and in which direction.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["many-variables/partial"]} />
        <Terms of="many-variables/partial" />
      </Topic>

      <Topic of={0} id="rules">
        <P>{"The two parts of $C$ were kept apart: one with $x$ and one with $y$. Often the inputs are mixed. For a pot, the amount of sugar and the number of cups are multiplied. What do you do with $y$ in $x^2 y$ if you only want to know about $x$?"}</P>
        <h3>Treat the others as numbers</h3>
        <P>{"One idea is enough: the inputs that you hold still are numbers, like 5. All rules from Basic math stay the same. Take $f(x, y) = x^2 y + 3x + y^3$:"}</P>
        <Facts head={["Part","By $x$","By $y$"]} rows={[["$x^2 y$","$2x \\cdot y$, because $y$ is a factor like 5","$x^2$, because $x^2$ is a factor like 5"],["$3x$","$3$","$0$, because it contains no $y$"],["$y^3$","$0$, because it contains no $x$","$3y^2$"]]} />
        <Eq of={["\\frac{\\partial f}{\\partial x} = 2xy + 3","\\frac{\\partial f}{\\partial y} = x^2 + 3y^2"]} where={[["first line","$y$ was held still."],["second line","$x$ was held still."]]} />
        <P>{"At $(1, 2)$: $2 \\cdot 1 \\cdot 2 + 3 = 7$ and $1 + 3 \\cdot 4 = 13$."}</P>
        <h3>Factor or summand?</h3>
        <P>{"This is the point at which most mistakes happen. If the other input stands alone in a sum, it disappears, as $y^3$ does. If it is multiplied, it stays, as in $2xy$. Compare: $5$ becomes 0, but $5x^2$ becomes $5 \\cdot 2x$."}</P>
        <h3>Other ways to write it</h3>
        <P>{"People also write $f_x$ for $\\frac{\\partial f}{\\partial x}$, and $f_y$ for $\\frac{\\partial f}{\\partial y}$. Both mean the same."}</P>
        <h3>Checking with a small step</h3>
        <P>{"You can test any slope with a calculator. Move one input by 0.01, and divide the change by 0.01. For $f$ at $(1, 2)$: $f(1.01, 2) = 13.0702$ and $f(1, 2) = 13$. The change is 0.0702, and divided by 0.01 this is 7.02. That is close to 7, so the rule was used correctly."}</P>
        <Note is="Common mistake"><P>{"Changing both inputs at once. In $\\frac{\\partial f}{\\partial x}$ of $x^2 y$, some write $2x \\cdot 1$. The $y$ isn’t turned, so it stays $y$."}</P></Note>
        <Note is="Good practice"><p>Before you begin, underline the input that you turn. Everything that isn’t underlined is a number.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["many-variables/rules"]} />
        <Terms of="many-variables/rules" />
      </Topic>

      <Topic of={0} id="check">
        <p>Several inputs, one output, and one slope for each dial. Before you calculate, ask which input is turned and which ones are held still.</p>
        <Sums of={exercises["many-variables/check"]} figs={{ "ca-c1-read": <MapWithNumbers /> }} />
      </Topic>
    </Doc>
  );
}
