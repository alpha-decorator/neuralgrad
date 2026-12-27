import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { SameHeight } from "@/components/algebra/null-space";
import { MovedLine } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Null space and nullity", description: "An old notebook lists heights, but not places. Find out what got lost." };

export default function Page() {
  return (
    <Doc book="algebraDeep" at={0} lead="This part is optional, and nothing later needs it. It is for you if you want to see what lies behind the last lessons. In the storeroom of the new stand, Gita finds an old map and a notebook full of numbers. The notebook lists the height of many places in the town, but not where they are. How much of the town is lost in such a list?">
      <Topic of={0} id="vanish">
        <P>{"The old town lies on an even slope. From the Station, the ground rises by 1 meter for each block to the east and by 1 meter for each block to the north. The notebook has two columns: the height in meters, and the same height in steps of half a meter. So a place $(x, y)$ is written down as $(x + y, \\; 2x + 2y)$."}</P>
        <Eq of={"A \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 1 & 1 \\\\ 2 & 2 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix}"} where={[["$x$, $y$","The blocks to the east and to the north. West and south are negative."],["$A$","The matrix that turns a place into its line in the notebook."]]} />
        <SameHeight />
        <h3>Null space</h3>
        <P>{"All vectors that a matrix sends to the zero vector form its **null space**, also called its **kernel**:"}</P>
        <Eq of={"A x = 0"} where={[["$A$","The matrix."],["$x$","A vector of the null space. All of them together are the null space."],["$0$","The zero vector."]]} />
        <P>{"Here, $x + y = 0$, so the null space is the line of all multiples of $(1, -1)$: one block to the east, one to the south. These are the movements that can’t be seen in the output."}</P>
        <P>{"A null space always contains the zero vector, because $A \\cdot 0 = 0$. If nothing else is in it, no two inputs share an output. For a square matrix, that means it has an inverse."}</P>
        <h3>Two different spaces</h3>
        <Facts head={["Space","Question","Here"]} rows={[["Null space","Which **inputs** become 0?","the line along $(1, -1)$"],["Column space","Which **outputs** are possible?","the line along $(1, 2)$"]]} />
        <p>One of them lives among the inputs, the other among the outputs.</p>
        <Note is="Common mistake"><p>Calling a null space “empty” if it holds only the zero vector. It isn’t empty: it holds exactly one vector.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["null-space/vanish"]} />
        <Terms of="null-space/vanish" />
      </Topic>

      <Topic of={0} id="rank-nullity">
        <p>Gita wonders how much was lost. The town has two directions. One of them, uphill, is still in the notebook. The other one, along the level, has disappeared. One was kept and one was lost, and together that makes two. This is no accident.</p>
        <h3>Finding the null space</h3>
        <P>{"Take a matrix with three unknowns, $A = \\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\end{pmatrix}$. Eliminate as before, with 0 on the right side:"}</P>
        <Eq of={"\\begin{pmatrix} 1 & 1 & 1 \\\\ 1 & 2 & 3 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 1 & 1 \\\\ 0 & 1 & 2 \\end{pmatrix}"} />
        <Steps of={[["Count the pivots","There are two, for $x$ and $y$. So $z$ is free."],["Choose the free one","$z = 1$"],["Second row","$y + 2 = 0$, so $y = -2$."],["First row","$x - 2 + 1 = 0$, so $x = 1$."],["Null space","All multiples of $(1, -2, 1)$, a line in space."]]} />
        <h3>Nullity</h3>
        <P>{"The **nullity** is the dimension of the null space. It is the number of free variables, because each of them gives one direction that you may choose."}</P>
        <p>Each column has either a pivot or a free variable. So the two numbers add up to the number of columns:</p>
        <Eq of={"\\text{rank}(A) + \\text{nullity}(A) = n"} where={[["rank","The number of pivots, the directions that are kept."],["nullity","The number of free variables, the directions that are lost."],["$n$","The number of **columns**, the dimension of the inputs."]]} />
        <P>{"This is the **rank-nullity theorem**. For the matrix above, $2 + 1 = 3$."}</P>
        <h3>Two free variables</h3>
        <P>{"Now $B = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 4 & 2 \\end{pmatrix}$. The second row is twice the first, so only $x + 2y + z = 0$ is left. One pivot, two free variables: $1 + 2 = 3$. Set $y = 1$, $z = 0$ and get $(-2, 1, 0)$. Set $y = 0$, $z = 1$ and get $(-1, 0, 1)$. All combinations of these two form a flat sheet, and the matrix sends every point of it to 0."}</P>
        <P>{"Use the theorem as a check. If you find a rank of 2 and two independent null vectors for a matrix with three columns, something is wrong, because $2 + 2$ isn’t 3."}</P>
        <Note is="Common mistake"><P>{"Using the number of rows. A $2 \\times 3$ matrix takes 3 numbers in, so rank and nullity add up to 3."}</P></Note>
        <Note is="In machine learning"><p>A linear model with 1,000 weights and 100 examples has a table with 1,000 columns. Its rank is at most 100, so the nullity is at least 900. There are 900 directions in which the weights can change without changing any prediction on these examples.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["null-space/rank-nullity"]} />
        <Terms of="null-space/rank-nullity" />
      </Topic>

      <Topic of={0} id="all-solutions">
        <P>{"One line of the notebook says $(4, 8)$. Gita wants to go there. But where is it? One place is easy to find: 4 blocks to the east, $(4, 0)$. From there, you can walk along the level as far as you like, and the notebook line stays the same."}</P>
        <h3>One solution plus the null space</h3>
        <Eq of={"x = p + n"} where={[["$p$","One solution, any one you can find, so $A p = b$."],["$n$","Any vector of the null space, so $A n = 0$."],["$x$","A solution as well, because $A(p + n) = b + 0 = b$."]]} />
        <P>{"In this way, you get **all** solutions. Here:"}</P>
        <Eq of={"x = \\begin{pmatrix} 4 \\\\ 0 \\end{pmatrix} + t \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}"} where={[["$t$","Any number. $t = 0$ gives $(4, 0)$, and $t = -1$ gives $(3, 1)$."]]} />
        <h3>The picture</h3>
        <P>{"You saw it in the town. The null space is a line through the origin. The solutions for the height 4 are the same line, moved to $(4, 0)$. For another height, it is moved to another place. If $b$ isn’t in the column space, such as $(4, 9)$, there is no solution at all."}</P>
        <P>{"So the null space decides **how many** solutions there are, and the column space decides **whether** there is one."}</P>
        <h3>The smallest solution</h3>
        <P>{"If there are many solutions, which one should a program return? A common choice is the one with the smallest L2 norm, the point of the line that is nearest to the origin. You know how to find it: it is perpendicular to the null space. For $x + y = 4$, it is $(2, 2)$, because $(2, 2) \\cdot (1, -1) = 0$."}</P>
        <MovedLine />
        <Note is="Good practice"><P>{"`np.linalg.solve(A, b)` refuses a square matrix with a null space larger than 0. `np.linalg.lstsq(A, b)` accepts it and returns the solution with the smallest L2 norm. So a single answer doesn’t prove that it was the only one."}</P></Note>
        <Note is="In machine learning"><P>{"Suppose that a table has a length in meters and the same length in centimeters. The second column is 100 times the first, so $(100, -1)$ is in the null space. The weights can slide along this direction and predict the same. Their single values then have no meaning of their own."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["null-space/all-solutions"]} />
        <Terms of="null-space/all-solutions" />
      </Topic>

      <Topic of={0} id="check">
        <p>What a matrix sends to zero is what you can’t see in its output. Count the pivots, count the free variables, and check that they add up to the number of columns.</p>
        <Sums of={exercises["null-space/check"]} />
      </Topic>
    </Doc>
  );
}
