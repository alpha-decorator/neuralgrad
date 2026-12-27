import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { FlatPlaces, Rope } from "@/components/calculus/critical-points";
import { ThreeGrounds } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Critical points", description: "A flat place can be the bottom of a valley, the top of a hill, or neither." };

export default function Page() {
  return (
    <Doc book="calculus" at={3} lead="You turn the dials until no slope is left. More heat, less heat, more time, less time: at first, nothing changes. Dev is happy and wants to lock the machine. But is a flat place always the best place? On a hike, the bottom of a valley is flat. So is the top of a mountain.">
      <Topic of={3} id="flat">
        <p>A hotel sells the owner an old machine. Its two dials have the 0 in the middle and go to both sides. Here, the complaints behave in a strange way:</p>
        <Eq of={"F(x, y) = x^3 - 3x + y^3 - 3y + 10"} where={[["$x$, $y$","The positions of the two dials, from −1.7 to 1.7."],["$F$","The complaints among 100 guests."],["$10$","The number of complaints if both dials are at 0."]]} />
        <h3>Where is it flat?</h3>
        <P>{"In Basic math, you looked for places with the slope 0. With two inputs, **every** slope has to be 0, so the gradient must be the zero vector. Such a place is called a **critical point**:"}</P>
        <Eq of={"\\nabla F = (0, 0)"} where={[["$\\nabla F$","Here it is $(3x^2 - 3, \\; 3y^2 - 3)$."],["$(0, 0)$","No slope for the first dial, and none for the second one."]]} />
        <FlatPlaces />
        <P>{"You can also calculate them. $3x^2 - 3 = 0$ means $x^2 = 1$, so $x = 1$ or $x = -1$. The same is true for $y$. Each $x$ can be combined with each $y$, so there are **four** critical points."}</P>
        <h3>Why only flat places matter</h3>
        <P>{"If the gradient isn’t 0, you can go down along $-\\nabla F$, so you aren’t at the lowest place. That means: if there is a lowest place somewhere inside the range of the dials, it is a critical point. You don’t have to test all settings any more, only a few."}</P>
        <Note is="Common mistake"><P>{"Setting only one slope to 0. At $(1, 0)$, the first slope is 0, but the second one is $-3$. The ground still falls if you turn the second dial."}</P></Note>
        <Note is="Good practice"><p>Don’t forget the edge. If a dial can’t be turned any further, the best setting may lie at its end, although the slope there isn’t 0.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["critical-points/flat"]} />
        <Terms of="critical-points/flat" />
      </Topic>

      <Topic of={3} id="kinds">
        <P>{"Four places are flat, and only one of them makes good tea. You can’t tell them apart by the gradient, because it is $(0, 0)$ at each one. You have to look at how the ground **bends** around them."}</P>
        <h3>Three kinds of flat places</h3>
        <Facts head={["Name","What it looks like","At the old machine"]} rows={[["**Local minimum**","The ground rises in all directions, like in a bowl","$(1, 1)$ with 6 complaints"],["**Local maximum**","The ground falls in all directions, like on a hill","$(-1, -1)$ with 14 complaints"],["**Saddle point**","It rises in some directions and falls in others, like a horse saddle or a mountain pass","$(1, -1)$ and $(-1, 1)$ with 10 complaints"]]} />
        <P>{"**Local** means: compared to the places nearby. A place that is lower than all others is a **global minimum**."}</P>
        <ThreeGrounds />
        <h3>Second partial derivatives</h3>
        <P>{"How the ground bends is shown by the slope of the slope. With one input, it is written $f''(x)$, read “f double prime”. For $f(x) = x^3$, $f'(x) = 3x^2$ and $f''(x) = 6x$. With two inputs, there are more ways to take the derivative twice:"}</P>
        <Eq of={"F_{xx} = 6x \\qquad F_{yy} = 6y \\qquad F_{xy} = 0"} where={[["$F_{xx}$","$F_x = 3x^2 - 3$, taken by $x$ once more. If it is positive, the slice along $x$ bends upward."],["$F_{yy}$","The same for $y$."],["$F_{xy}$","First by $x$, and then by $y$. It says whether one dial changes the slope of the other one."]]} />
        <h3>Second derivative test</h3>
        <p>At a critical point, work out one number:</p>
        <Eq of={"D = F_{xx} \\cdot F_{yy} - (F_{xy})^2"} where={[["$F_{xx} \\cdot F_{yy}$","Positive if both slices bend the same way."],["$(F_{xy})^2$","How strongly the two dials influence each other."]]} />
        <Facts head={["Kind of place","$D$","$F_{xx}$"]} rows={[["Local minimum","positive","positive"],["Local maximum","positive","negative"],["Saddle point","negative","any"],["Not decided: look at the places nearby","0","any"]]} />
        <Steps of={[["$(1, 1)$","$D = 6 \\cdot 6 - 0 = 36$, and $F_{xx} = 6 > 0$: a minimum"],["$(-1, -1)$","$D = (-6) \\cdot (-6) = 36$, and $F_{xx} = -6 < 0$: a maximum"],["$(1, -1)$","$D = 6 \\cdot (-6) = -36$: a saddle point"]]} />
        <h3>Why the mixed part matters</h3>
        <P>{"Take $f(x, y) = x^2 + 4xy + y^2$ at $(0, 0)$. Turn either dial alone, and it goes up. It looks like a minimum. But $D = 2 \\cdot 2 - 4^2 = -12$. If you go to $(1, -1)$, you get $1 - 4 + 1 = -2$, and that is lower. Only if you turn both dials at once, you find the way down."}</P>
        <Note is="Common mistake"><P>{"Checking only $F_{xx}$ and $F_{yy}$. Two positive numbers aren’t enough. The mixed part can still turn the bowl into a saddle."}</P></Note>
        <Note is="In machine learning"><p>A place is a minimum only if the ground rises in every direction. With millions of weights, that is a lot to ask. So among the flat places of a large network, most are usually saddle points. There is still a way down from them, but it can be hard to find.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["critical-points/kinds"]} />
        <Terms of="critical-points/kinds" />
      </Topic>

      <Topic of={3} id="convex">
        <P>{"With the first machine, there was one valley, and you couldn’t go wrong. The old machine has hills and saddles, and other landscapes have several valleys. It would be good to know this **before** you begin to walk. Is there a kind of landscape in which every way down ends at the lowest place?"}</P>
        <h3>The test with a rope</h3>
        <P>{"Take two points on a curve and stretch a rope between them. If the rope never lies below the curve, no matter which two points you choose, the curve is **convex**."}</P>
        <Rope />
        <h3>Written as a formula</h3>
        <Eq of={["f(t a + (1 - t) b)","\\le \\; t \\, f(a) + (1 - t) \\, f(b)"]} where={[["$a$, $b$","Any two places."],["$t$","A number from 0 to 1 that picks a place between them. With $t = 0.5$, it is the middle."],["left side","The height of the curve at that place."],["right side","The height of the rope at the same place."]]} />
        <P>{"For $x^2$ with $a = 1$, $b = 5$ and $t = 0.5$: the middle is 3. The curve has the height 9, and the rope has the height $0.5 \\cdot 1 + 0.5 \\cdot 25 = 13$. And $9 \\le 13$ is true. One such test proves nothing yet, because it has to hold for all $a$, $b$ and $t$."}</P>
        <h3>Testing with second derivatives</h3>
        <Facts head={["Inputs","Convex if, at every place"]} rows={[["One","$f''(x) \\ge 0$: the curve never bends downward"],["Two","$f_{xx} \\ge 0$, $f_{yy} \\ge 0$ and $D \\ge 0$"]]} />
        <P>{"For $x^2$, the second derivative is 2 everywhere, so it is convex. For the tea machine $C$, you have $C_{xx} = 2$, $C_{yy} = 4$ and $D = 8$, everywhere. So $C$ is convex too. $F$ isn’t, because $F_{xx} = 6x$ is negative on the left side."}</P>
        <h3>What you gain</h3>
        <P>{"In a convex landscape, **every local minimum is a global minimum**. Suppose there were a lower place somewhere else. A rope to it would go down right from the start. The curve must not be above the rope, so it would go down as well. Then you weren’t at a minimum."}</P>
        <Note is="Common mistake"><P>{"Thinking that convex means “has a lowest point”. $e^x$ is convex, but it only comes closer and closer to 0 and never reaches a lowest value."}</P></Note>
        <Note is="In machine learning"><p>The usual losses of linear and logistic regression are convex, so there are no false valleys. The loss of a neural network isn’t. There, you don’t know whether you have found the best place, only a good one.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["critical-points/convex"]} />
        <Terms of="critical-points/convex" />
      </Topic>

      <Topic of={3} id="check">
        <p>First find the places where every slope is 0. Then look at how the ground bends around them.</p>
        <Sums of={exercises["critical-points/check"]} />
      </Topic>
    </Doc>
  );
}
