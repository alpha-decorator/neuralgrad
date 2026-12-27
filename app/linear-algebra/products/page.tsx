import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Terms } from "@/components/Text";
import { SmallestPot, TurnArrow } from "@/components/algebra/products";
import { SignSides } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Inner products and norms", description: "Which customers have the same taste? One number for each pair can tell you." };

export default function Page() {
  return (
    <Doc book="algebra" at={3} lead="The sign works, and people come. Esha asks every regular customer two questions: how much do you like spice, and how much do you like it sweet? The answers go from −5, “not at all”, to 5, “very much”, and 0 means “I don’t mind”. A new customer sits down. Which of the regulars has the most similar taste? Then you could suggest what that person drinks.">
      <Topic of={3} id="dot">
        <P>{"The new customer answers 3 for spice and 4 for sweet. That is a vector, $(3, 4)$. Three regulars are in the notebook: Asha with $(4, 3)$, Ben with $(-4, 3)$ and Chen with $(-3, -2)$. You could look at the pairs one by one. A single number for each regular would be better: large if the tastes agree, negative if they clash."}</P>
        <h3>Multiply in pairs, then add</h3>
        <p>You know this number. In the lesson on matrices, it gave the bill. Now both lists are tastes:</p>
        <Eq of={"u \\cdot v = u_1 v_1 + u_2 v_2"} where={[["$u$, $v$","The two vectors, with the same number of components."],["$u_1 v_1$","The product of the first components. It is positive if both like spice, or if both dislike it."],["$u_2 v_2$","The same for the second components."]]} />
        <Facts head={["Regular","Dot product with $(3, 4)$"]} rows={[["Asha, $(4, 3)$","$3 \\cdot 4 + 4 \\cdot 3 = 24$"],["Ben, $(-4, 3)$","$3 \\cdot (-4) + 4 \\cdot 3 = 0$"],["Chen, $(-3, -2)$","$3 \\cdot (-3) + 4 \\cdot (-2) = -17$"]]} />
        <h3>What the sign says</h3>
        <Points of={[["Positive","The arrows point roughly the same way. The tastes agree."],["Zero","The arrows stand at a right angle: they are **perpendicular**. One taste says nothing about the other."],["Negative","The arrows point roughly against each other. The tastes clash."]]} />
        <p>With Ben, the agreement in one question and the clash in the other cancel exactly.</p>
        <SignSides />
        <h3>Rules</h3>
        <P>{"The dot product works almost like multiplying numbers. The order doesn’t matter: $u \\cdot v = v \\cdot u$. A factor can be pulled out: $(2u) \\cdot v = 2\\,(u \\cdot v)$. And you can multiply out: $u \\cdot (v + w) = u \\cdot v + u \\cdot w$."}</P>
        <P>{"For longer lists, go on adding: $(1, 2, 2) \\cdot (2, 1, -2) = 2 + 2 - 4 = 0$. These two arrows in space are perpendicular, and you know it without a drawing."}</P>
        <h3>Inner product</h3>
        <P>{"The dot product is the usual **inner product**. That is the general name for a rule that turns two vectors into one number in this way. If spice should count double, you could use $2 u_1 v_1 + u_2 v_2$. In this course, the plain dot product is meant."}</P>
        <Note is="Common mistake"><P>{"Leaving the answer as a list, such as $(12, 12)$. The last step is to add. A dot product is **one number**, and not an arrow between the two arrows."}</P></Note>
        <Note is="Good practice"><P>{"In NumPy, `u @ v` is the dot product of two arrays with one axis. `u * v` only multiplies the pairs and doesn’t add them."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["products/dot"]} />
        <Terms of="products/dot" />
      </Topic>

      <Topic of={3} id="length">
        <p>Asha says 4 and 3. Another regular, Dina, says 2 and 1. Both like spice a bit more than sweet, but Asha feels it more strongly. How strong is a taste? And how far apart are two of them?</p>
        <h3>Length from the dot product</h3>
        <P>{"Take a vector times itself: $(4, 3) \\cdot (4, 3) = 16 + 9 = 25$. This is what stands under the root in the theorem of Pythagoras. So the length, or **norm**, is"}</P>
        <Eq of={"\\lVert v \\rVert = \\sqrt{v \\cdot v} = \\sqrt{v_1^2 + v_2^2 + \\ldots}"} where={[["$\\lVert v \\rVert$","The length of $v$. In Basic math it was written $|v|$, and both are common."],["$v \\cdot v$","The dot product of $v$ with itself, the sum of all squares."]]} />
        <P>{"For Asha, it is $\\sqrt{25} = 5$. For three numbers, nothing changes: $(1, 2, 2)$ has the length $\\sqrt{1 + 4 + 4} = 3$. A length is never negative, and only the zero vector has the length 0."}</P>
        <h3>Distance</h3>
        <P>{"The way from one taste to another is the difference of the vectors. The **distance** is the length of this way:"}</P>
        <Eq of={"d(u, v) = \\lVert u - v \\rVert"} where={[["$u - v$","The difference, component by component."],["$d(u, v)$","The distance between the tips of the two arrows."]]} />
        <P>{"How far is the new customer, $(3, 4)$, from the regulars?"}</P>
        <Facts head={["Regular","Difference","Distance"]} rows={[["Asha, $(4, 3)$","$(-1, 1)$","$\\sqrt{2} \\approx 1.41$"],["Ben, $(-4, 3)$","$(7, 1)$","$\\sqrt{50} \\approx 7.07$"],["Chen, $(-3, -2)$","$(6, 6)$","$\\sqrt{72} \\approx 8.49$"]]} />
        <p>Asha is the closest. With two questions, you can see this on paper. With 50 questions you can’t, but the same two lines of calculation still work.</p>
        <Note is="Common mistake"><P>{"Working out the length of the **sum** instead of the difference. $\\lVert u + v \\rVert$ tells you how far you get if you walk both arrows, and not how far apart they are."}</P></Note>
        <Note is="In machine learning"><P>{"The method **k-nearest neighbors** does what you did here. For a new example, it finds the most similar known ones by distance, and lets them vote."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["products/length"]} />
        <Terms of="products/length" />
      </Topic>

      <Topic of={3} id="angle">
        <P>{"Two more regulars: Elio with $(2, 1)$ and Fay with $(10, 0)$. Fay didn’t keep to the scale. A customer comes with $(1, 2)$. The dot product is $4$ with Elio and $10$ with Fay. So is Fay more similar? Fay doesn’t care about sweet at all. The large number comes only from a long arrow."}</P>
        <p>Let light shine straight down on the axis. The part of the axis below the arrow is its shadow.</p>
        <TurnArrow />
        <h3>The second face of the dot product</h3>
        <P>{"You saw it on the axis. With $a = (4, 0)$, the dot product is $4 \\cdot v_1 + 0 \\cdot v_2$, and $v_1$ is the shadow of $v$. If you turn both arrows together, their lengths and the angle stay, and so does the dot product. So it is always the length of one arrow times the shadow of the other. The shadow is the length times the cosine:"}</P>
        <Eq of={"u \\cdot v = \\lVert u \\rVert \\, \\lVert v \\rVert \\cos\\theta"} where={[["$\\lVert u \\rVert$, $\\lVert v \\rVert$","The lengths of the two arrows."],["$\\theta$","The angle between them, from 0 to 180 degrees."],["$\\cos\\theta$","1 for the same direction, 0 for a right angle, −1 for opposite directions."]]} />
        <p>Multiplying in pairs is easy to calculate. This second form tells you what the number means.</p>
        <h3>Cosine similarity</h3>
        <p>Divide by both lengths, and only the direction is left:</p>
        <Eq of={"\\cos\\theta = \\frac{u \\cdot v}{\\lVert u \\rVert \\, \\lVert v \\rVert}"} where={[["top","The dot product."],["bottom","Both lengths, multiplied."]]} />
        <P>{"This number is called the **cosine similarity**. It always lies between −1 and 1. For the customer with $(1, 2)$:"}</P>
        <Facts head={["Regular","Dot product","Cosine similarity"]} rows={[["Elio, $(2, 1)$","4","$\\frac{4}{\\sqrt{5}\\,\\sqrt{5}} = 0.80$"],["Fay, $(10, 0)$","10","$\\frac{10}{\\sqrt{5} \\cdot 10} \\approx 0.45$"]]} />
        <P>{"Now Elio is ahead, as it should be. If you need the angle itself, ask backward: which angle has the cosine 0.8? This is the **inverse cosine**, written $\\arccos$, and $\\cos^{-1}$ on a calculator: $\\arccos 0.8 \\approx 36.9$ degrees. In Python, `math.acos(0.8)` returns the angle in radians, and `math.degrees(…)` turns it into degrees."}</P>
        <Note is="Common mistake"><p>Dividing by only one of the lengths, or taking the cosine for the angle. A cosine of 0.8 isn’t 0.8 degrees.</p></Note>
        <Note is="In machine learning"><P>{"Words and pictures become long vectors, called **embeddings**, and programs compare them with the cosine similarity. The **attention** in a language model also begins with dot products: which earlier words matter for this one?"}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["products/angle"]} />
        <Terms of="products/angle" />
      </Topic>

      <Topic of={3} id="norms">
        <P>{"One spoon of chili is as hot as two spoons of ginger. A customer wants a heat of 5, so any pot with $x + 2y = 5$ will do, where $x$ is ginger and $y$ is chili. The owner wants to use as little as possible. But what does “little” mean? There is more than one way to measure a vector."}</P>
        <h3>Two ways to measure</h3>
        <p>A bird flies straight. A cart has to follow the streets, across and then up. Both ways of measuring are norms:</p>
        <Eq of={["\\lVert v \\rVert_2 = \\sqrt{v_1^2 + v_2^2}","\\lVert v \\rVert_1 = |v_1| + |v_2|"]} where={[["$\\lVert v \\rVert_2$","The **L2 norm**, the straight way. It is the length you know."],["$\\lVert v \\rVert_1$","The **L1 norm**, the way along the streets."],["$|v_1|$","The size of $v_1$ without its sign."]]} />
        <P>{"For $(3, -4)$, the L2 norm is $\\sqrt{9 + 16} = 5$, and the L1 norm is $3 + 4 = 7$. A third one, the **max norm**, takes only the largest size, here 4."}</P>
        <SmallestPot />
        <h3>What each norm prefers</h3>
        <Points of={[["L2","It squares, so one large number costs a lot. It prefers many small numbers."],["L1","It counts each step the same. It is often smallest where some numbers are exactly 0."],["Max","It looks only at the largest number."]]} />
        <Note is="Common mistake"><P>{"Keeping the signs in the L1 norm. For $(3, -4)$, it isn’t $3 - 4 = -1$. A length can’t be negative, so use the sizes: $3 + 4$."}</P></Note>
        <Note is="In machine learning"><P>{"To keep weights small, a penalty is added to the loss. **Ridge** uses the squared L2 norm and keeps all weights small. **Lasso** uses the L1 norm, and it can set weights exactly to 0, as the diamond showed you. In NumPy, `np.linalg.norm(v)` is the L2 norm of a vector, The second parameter, `ord`, chooses the norm: `np.linalg.norm(v, 1)` is the L1 norm. Without it, you get L2."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["products/norms"]} />
        <Terms of="products/norms" />
      </Topic>

      <Topic of={3} id="check">
        <p>You now have three tools for one question. The dot product says whether two arrows agree, the distance says how far apart they are, and the cosine compares only their directions. Choose the tool before you calculate.</p>
        <Sums of={exercises["products/check"]} />
      </Topic>
    </Doc>
  );
}
