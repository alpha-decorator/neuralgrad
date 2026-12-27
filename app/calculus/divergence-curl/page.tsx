import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { DrawField, FlowBox, Wheel } from "@/components/calculus/divergence-curl";
import { BoxFlow } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Divergence and curl", description: "Tea leaves drift apart, come together and turn. Read from the arrows what the water does." };

export default function Page() {
  return (
    <Doc book="calculusDeep" at={1} lead="This part is optional too. Gita looks into the big glass pot. A few leaves float on the tea. Some drift apart, some come together, and some turn around themselves while they swim. The water isn’t the same everywhere: at each place, it moves in its own direction. How do you describe something that is an arrow at every point?">
      <Topic of={1} id="field">
        <p>Gita takes a photo of the leaves, and a second later another one. For each leaf, she draws an arrow from the first place to the second. Now the picture of the pot is full of arrows. If there were a leaf at every point, you would have an arrow at every point.</p>
        <h3>A function that gives arrows</h3>
        <P>{"A **vector field** gives a vector for each point:"}</P>
        <Eq of={"F(x, y) = (P(x, y), \\; Q(x, y))"} where={[["$(x, y)$","A place in the pot, in centimeters from the middle."],["$P$","How fast the water moves to the right there."],["$Q$","How fast it moves upward in the picture."],["$F$","Both together, the velocity as an arrow."]]} />
        <P>{"After Gita has stirred, the field is $F(x, y) = (-y, x)$. At the place $(3, 1)$, you get $(-1, 3)$: a bit to the left and much more upward. At $(0, 3)$ it is $(-3, 0)$, straight to the left."}</P>
        <DrawField />
        <h3>Fields that you already know</h3>
        <p>The gradient is a vector field. At each place of the map, it is the arrow that points uphill. The wind on a weather map is one as well, and so is the current of a river.</p>
        <Note is="Common mistake"><P>{"Reading $F(2, 1) = (-1, 2)$ as a place. $(2, 1)$ is where the arrow **starts**. $(-1, 2)$ says where it points and how long it is."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["divergence-curl/field"]} />
        <Terms of="divergence-curl/field" />
      </Topic>

      <Topic of={1} id="divergence">
        <p>Someone pours fresh tea into the pot, below the surface. It comes up, and on the surface the leaves move away from that place. On the other side, the tea sinks, and the leaves come together. Gita sees only the surface. Can she tell from the arrows where the tea comes up?</p>
        <h3>Count what goes in and out</h3>
        <p>Put a small box on the picture. Count how much water flows out through its sides, and take away what flows in. If more goes out than in, there must be a source inside.</p>
        <FlowBox />
        <h3>Divergence</h3>
        <P>{"For a tiny box, the difference between out and in, for each unit of area, is the **divergence**:"}</P>
        <Eq of={"\\operatorname{div} F = \\nabla \\cdot F = \\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y}"} where={[["$\\frac{\\partial P}{\\partial x}$","Does the flow to the right become faster as you go right? Then more goes out on the right than comes in on the left."],["$\\frac{\\partial Q}{\\partial y}$","The same for upward."],["$\\nabla \\cdot F$","Written like a dot product, slopes times parts."],["the result","One number for each place, and not an arrow."]]} />
        <Facts head={["Divergence","What it means"]} rows={[["Positive","A **source**: more flows out than in"],["Negative","A **sink**: more flows in than out"],["0","As much flows in as out"]]} />
        <h3>By hand</h3>
        <P>{"Take $F(x, y) = (\\frac{x^2}{4}, \\frac{y}{2})$. The formula gives $\\operatorname{div} F = \\frac{x}{2} + \\frac{1}{2}$. At $(1, 0)$, this is 1. Test it with a box with sides of 1 around $(1, 0)$:"}</P>
        <Steps of={[["Right side, $x = 1.5$","$\\frac{1.5^2}{4} = 0.5625$ flows out"],["Left side, $x = 0.5$","$\\frac{0.5^2}{4} = 0.0625$ flows in"],["Top and bottom","At $y = 0.5$, 0.25 flows out upward. At $y = -0.5$, 0.25 flows out downward"],["Out minus in","$0.5625 - 0.0625 + 0.25 + 0.25 = 1$"]]} />
        <BoxFlow />
        <P>{"With three parts, $F = (P, Q, R)$, you add a third slope, $\\frac{\\partial R}{\\partial z}$."}</P>
        <Note is="Common mistake"><P>{"Looking at the length of the arrows. A strong and even current has long arrows and the divergence 0. Only the **change** along the way counts."}</P></Note>
        <Note is="In machine learning"><p>Some models that create pictures move random points along a learned field until they form a picture. Where the divergence is positive, the points spread out, so each place becomes less likely. With it, the model can calculate how likely a picture is.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["divergence-curl/divergence"]} />
        <Terms of="divergence-curl/divergence" />
      </Topic>

      <Topic of={1} id="curl">
        <p>Gita pours the tea out through a straight channel. All the arrows point to the right, nothing goes around in a circle. Still, a leaf near the edge turns while it swims. How can a straight current turn something?</p>
        <h3>The paddle wheel</h3>
        <p>In the channel, the water is fast in the middle and slow at the edges. Put a tiny wheel with paddles into it, between the middle and the upper edge. The water below pushes it more strongly than the water above, so it turns.</p>
        <Wheel />
        <h3>Curl</h3>
        <P>{"How strongly the field turns a tiny wheel is the **curl**. In a flat picture, it is one number:"}</P>
        <Eq of={"\\operatorname{curl} F = \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y}"} where={[["$\\frac{\\partial Q}{\\partial x}$","Is the upward flow stronger on the right side? That turns the wheel to the left, against the clock."],["$\\frac{\\partial P}{\\partial y}$","Is the flow to the right stronger at the top? That turns it with the clock, so it has a minus."],["positive","Against the clock. Negative: with the clock. 0: no turning."],["the wheel itself","It turns with half of this number."]]} />
        <Steps of={[["The channel","$F = (1 - \\frac{y^2}{4}, 0)$ gives $0 - (-\\frac{y}{2}) = \\frac{y}{2}$. Above the middle it is positive, and below it is negative."],["The stirred pot","$F = (-y, x)$ gives $1 - (-1) = 2$, everywhere."],["An even current","$F = (3, 0)$ gives 0. The leaf swims, but it doesn’t turn."]]} />
        <h3>In three dimensions</h3>
        <p>In space, a wheel can turn around any axis. So there the curl is a vector. It points along the axis, and its length says how strong the turning is:</p>
        <Eq of={"\\nabla \\times F = \\begin{pmatrix} \\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z} \\\\[4pt] \\frac{\\partial P}{\\partial z} - \\frac{\\partial R}{\\partial x} \\\\[4pt] \\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} \\end{pmatrix}"} where={[["$P$, $Q$, $R$","The three parts of $F$."],["$\\nabla \\times F$","Written like a cross product, another way to multiply two vectors in space."],["last number","The turning in the flat picture, as above."]]} />
        <P>{"For $F = (0, 0, xy)$, only $R$ counts. You get $(x, -y, 0)$."}</P>
        <Note is="Common mistake"><p>Looking for circles. A straight current can have a curl, as in the channel. Ask whether a small wheel would turn, and not whether the arrows go around.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["divergence-curl/curl"]} />
        <Terms of="divergence-curl/curl" />
      </Topic>

      <Topic of={1} id="slopes">
        <p>The gradient gives an arrow field for each landscape. Gita asks the other way round: does each field belong to a landscape? Is there a hill with these arrows as its slopes, for the stirred pot as well?</p>
        <h3>A gradient never turns</h3>
        <P>{"Take any landscape $f$. Its field is $(f_x, f_y)$. Work out the curl:"}</P>
        <Eq of={"\\operatorname{curl}(\\nabla f) = f_{yx} - f_{xy} = 0"} where={[["$f_{yx}$","$Q = f_y$, taken by $x$."],["$f_{xy}$","$P = f_x$, taken by $y$."],["$0$","The order doesn’t matter, as you know from the Hessian."]]} />
        <p>So if the curl isn’t 0, there is no landscape. The stirred pot has the curl 2. If its arrows were slopes, you could walk around in a circle, go uphill all the time, and arrive at the same place. Outside of drawings, no hill can do that.</p>
        <h3>Find the landscape</h3>
        <P>{"If the curl is 0 everywhere in the plane, there is a landscape. Such a field is called **conservative**, and $f$ is its **potential**. Take $F = (2x + y, \\; x + 2y)$:"}</P>
        <Steps of={[["Test","$\\frac{\\partial Q}{\\partial x} - \\frac{\\partial P}{\\partial y} = 1 - 1 = 0$, so there is one"],["From $P$","Which $f$ has the slope $2x + y$ by $x$? $x^2 + xy$, plus something with $y$ only"],["From $Q$","The slope by $y$ is $x$ so far. $2y$ is missing, so add $y^2$"],["Result","$f = x^2 + xy + y^2$"]]} />
        <P>{"You can add any number to $f$, because it has no slope."}</P>
        <h3>Laplacian</h3>
        <P>{"What if you take the divergence of a gradient? You get the sum of the bends, the **Laplacian**:"}</P>
        <Eq of={"\\Delta f = \\operatorname{div}(\\nabla f) = f_{xx} + f_{yy}"} where={[["$\\Delta f$","The same sign as for a change, but here it means this sum."],["$f_{xx} + f_{yy}$","The numbers on the diagonal of the Hessian, its trace."]]} />
        <P>{"For the tea machine, $\\Delta C = 2 + 4 = 6$ everywhere. A positive number says that the place lies lower than its surroundings, on average."}</P>
        <Note is="In machine learning"><P>{"With small steps, gradient descent follows a gradient field, so it can’t run in circles. But in some models, two networks play against each other, as in a GAN. The simplest example of such a game: one player makes $xy$ smaller with $x$, and the other one makes it larger with $y$. Their steps follow the field $(-y, x)$. It is the stirred pot: both keep circling around the goal."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["divergence-curl/slopes"]} />
        <Terms of="divergence-curl/slopes" />
      </Topic>

      <Topic of={1} id="check">
        <p>Divergence asks whether something comes out. Curl asks whether something turns. One adds two slopes, and the other one subtracts them.</p>
        <Sums of={exercises["divergence-curl/check"]} />
      </Topic>
    </Doc>
  );
}
