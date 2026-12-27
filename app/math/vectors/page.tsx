import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { TwoStreets, TwoWalks } from "@/components/math/vectors";
import { SameArrow, TipToTip } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";

export const metadata: Metadata = { title: "Basic math: Vectors", description: "A trip across the map is a vector, and so is a whole day of sales." };

export default function Page() {
  return (
    <Doc book="math" at={6} lead="The milk cart starts at the Station, but where does it go? “Drive 500 meters” isn’t enough. The driver also has to know the direction. This lesson is about things that have a size and a direction. At its end, a whole day of sales will be one of them.">
      <Topic of={6} id="arrow">
        <P>{"You remember the map: the Station is at $(0, 0)$, the Market at $(8, 4)$, the Park at $(-2, 4)$, and the new stand at $(3, 4)$. One step is 100 meters. From the Station to the new stand, the driver goes 3 to the right and 4 up. That instruction works anywhere. You could follow it from the Market as well, and you would end somewhere else."}</P>
        <h3>Vector</h3>
        <P>{"An instruction of this kind is a **vector**. You can draw it as an arrow, or write it as a list of numbers, its **components**:"}</P>
        <Eq of={"v = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} = (3, 4)"} where={[["$v$","The vector."],["$3$","The first component, the way across."],["$4$","The second component, the way up."]]} />
        <P>{"A point says **where** something is. A vector says **how to get** from one place to another. If you move the arrow without turning it, it stays the same vector."}</P>
        <SameArrow />
        <h3>The vector between two points</h3>
        <P>{"Take the end minus the start, for each component. From the Market at $(8, 4)$ to the Park at $(-2, 4)$:"}</P>
        <P>{"$(-2 - 8, \\; 4 - 4) = (-10, 0)$"}</P>
        <p>That is 10 steps to the left, and none up or down.</p>
        <h3>Length of a vector</h3>
        <P>{"The length, also called the **norm**, is the distance formula from the lesson on coordinates:"}</P>
        <Eq of={"|v| = \\sqrt{v_1^2 + v_2^2}"} where={[["$|v|$","The length of $v$. Many books write $\\|v\\|$."],["$v_1, v_2$","The components."]]} />
        <P>{"For $(3, 4)$ it is $\\sqrt{9 + 16} = 5$, so 500 meters."}</P>
        <Note is="Common mistake"><P>{"“End minus start” is easy to turn around. Start minus end gives $(10, 0)$, an arrow of the same length that points the wrong way. Test your result: add it to the start, and you must arrive at the end."}</P></Note>
        <Note is="In machine learning"><p>Language models turn each word into a vector with hundreds of numbers, or more. Words with a similar meaning get arrows that point in similar directions.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["vectors/arrow"]} />
        <Terms of="vectors/arrow" />
      </Topic>

      <Topic of={6} id="add">
        <p>In the morning, the cart doesn’t go straight to the new stand. It first brings cups to one place, and then milk to another. Each part of the trip is a vector. Which single vector leads from the start to the end?</p>
        <TwoWalks />
        <h3>Adding by component</h3>
        <Eq of={"u + v = (u_1 + v_1, \\; u_2 + v_2)"} where={[["$u_1, v_1$","The first components. They are added to each other."],["$u_2, v_2$","The second components."]]} />
        <P>{"For example, $(3, 1) + (1, 2) = (4, 3)$. The order doesn’t matter: $(1, 2) + (3, 1)$ ends at the same place."}</P>
        <h3>Adding arrows</h3>
        <Steps of={[["Draw the first arrow","From the start."],["Put the second at its tip","Don’t turn it."],["Draw the sum","From the start of the first to the tip of the second."]]} />
        <h3>Subtracting</h3>
        <P>{"$u - v$ is subtracted component by component. Draw both arrows from the same start. Then $u - v$ is the arrow from the tip of $v$ to the tip of $u$. It is the way from one to the other, end minus start."}</P>
        <TipToTip />
        <Note is="Common mistake"><P>{"Lengths don’t add up. 3 steps to the right and 4 up are 7 steps of walking, but you end only 5 away. $|u + v|$ is usually less than $|u| + |v|$: “everything is additive” fails here too."}</P></Note>
        <Note is="Good practice"><P>{"In plain Python, `[1, 2] + [3, 4]` joins the lists to `[1, 2, 3, 4]`. For vectors, use NumPy arrays: `np.array([1, 2]) + np.array([3, 4])` gives `[4 6]`."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["vectors/add"]} />
        <Terms of="vectors/add" />
      </Topic>

      <Topic of={6} id="scale">
        <P>{"The road to the new stand is blocked. Only two kinds of streets are open. Along the first, the cart moves by $a = (2, 1)$ at a time. Along the second, it moves by $b = (-1, 2)$. It may drive each one as often as it wants, also half of it, and also backward. Which places can it reach?"}</P>
        <h3>Multiplying by a number</h3>
        <Eq of={"c \\cdot v = (c \\cdot v_1, \\; c \\cdot v_2)"} where={[["$c$","A plain number, called a **scalar**."],["$v_1, v_2$","The components. Each one is multiplied."]]} />
        <Facts head={["Scalar","What happens to $a = (2, 1)$"]} rows={[["3","$(6, 3)$: the same direction, 3 times as long"],["0.5","$(1, 0.5)$: the same direction, half as long"],["−1","$(-2, -1)$: the same length, the opposite direction"],["0","$(0, 0)$: the zero vector, no movement at all"]]} />
        <TwoStreets />
        <h3>Linear combination</h3>
        <P>{"A sum of scaled vectors, such as $1 \\cdot (2, 1) + 2 \\cdot (-1, 2) = (0, 5)$, is a **linear combination**. Which places can be reached this way is a large question of linear algebra."}</P>
        <h3>Unit vector</h3>
        <P>{"Sometimes only the direction matters. Divide a vector by its length, and it becomes a **unit vector**, with a length of 1:"}</P>
        <Eq of={"\\hat{v} = \\frac{v}{|v|}"} where={[["$\\hat{v}$","The unit vector in the direction of $v$, read “v hat”."],["$|v|$","The length of $v$. It must not be 0."]]} />
        <P>{"For $(3, 4)$ this is $(\\frac{3}{5}, \\frac{4}{5}) = (0.6, 0.8)$. These are the cosine and the sine of its angle."}</P>
        <Note is="Common mistake"><p>Multiplying by −1 doesn’t make a vector smaller. The arrow turns around and keeps its length.</p></Note>
        <Note is="In machine learning"><P>{"You know the step downhill: $w - \\eta \\cdot \\text{slope}$. With many weights, $w$ and the slope become vectors, and the rule stays the same: scale, then subtract."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["vectors/scale"]} />
        <Terms of="vectors/scale" />
      </Topic>

      <Topic of={6} id="rows">
        <P>{"Now the owner puts the map away and opens the sales book. On Monday, the Station sold 60 cups of tea, 20 of masala chai and 10 of coffee. Written as a list: $(60, 20, 10)$. That looks like a vector. Is it one?"}</P>
        <h3>A day as a vector</h3>
        <p>Yes. You can’t walk along it, but all the rules work, and each result means something:</p>
        <Facts head={["Calculation","Meaning"]} rows={[["$(60, 20, 10) + (40, 30, 20) = (100, 50, 30)$","The cups of two days together"],["$7 \\cdot (60, 20, 10) = (420, 140, 70)$","A week of days like Monday"],["$(60, 20, 10) - (40, 30, 20) = (20, -10, -10)$","How the first day differs from the second"]]} />
        <P>{"A vector with $n$ numbers is an element of $\\mathbb{R}^n$. With 2 or 3 numbers, you can draw it. With more, you calculate in the same way."}</P>
        <h3>The mean of vectors</h3>
        <P>{"Add the vectors, and scale the sum. For the two days, that is $\\frac{1}{2} \\cdot (100, 50, 30) = (50, 25, 15)$, a typical day."}</P>
        <Eq of={"\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i"} where={[["$x_i$","Now a whole vector, such as one day."],["$n$","How many vectors there are."],["$\\bar{x}$","The mean vector, also called the **centroid**."]]} />
        <h3>How different are two days?</h3>
        <P>{"The length of the difference is the distance between them. For $(20, -10, -10)$, it is $\\sqrt{400 + 100 + 100} \\approx 24.5$. If it is small, the days were alike."}</P>
        <Note is="Good practice"><p>Before you add vectors, check that each position means the same in both. If one list begins with tea and the other with coffee, the computer adds them all the same, and the result is nonsense.</p></Note>
        <Note is="In machine learning"><p>One row of a table is a vector. The method k-means finds groups in data with only two tools of this topic. It gives each row to the nearest center, and then it moves each center to the mean of its rows.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["vectors/rows"]} />
        <Terms of="vectors/rows" />
      </Topic>

      <Topic of={6} id="check">
        <p>A vector is an arrow, and it is a list. Use whichever helps more: the arrow to see what happens, and the list to calculate.</p>
        <Sums of={exercises["vectors/check"]} />
      </Topic>
    </Doc>
  );
}
