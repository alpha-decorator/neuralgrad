import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Terms } from "@/components/Text";
import { Addresses, Reach } from "@/components/algebra/spaces";
import { Sheet } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Vector spaces", description: "A small shelf and too many tins. Find out which ones add something new." };

export default function Page() {
  return (
    <Doc book="algebra" at={1} lead="The first pot sold out before noon. Now the merchant comes every week with more tins, and the shelf of the new stand is small. “Do we need this one?” the owner asks each time. To answer, you have to know which tastes your tins can already make, and which ones they never will.">
      <Topic of={1} id="span">
        <P>{"You have the red tin, $(2, 1)$, and the blue one, $(1, 1)$. Some wishes are easy to fulfill. Others are not. A pot with 1 gram of ginger and 4 grams of cardamom, for example, is out of reach: even the blue tin alone brings as much ginger as cardamom. Which places can you reach with two arrows, and which not?"}</P>
        <Reach />
        <h3>Span</h3>
        <P>{"The **span** of some vectors is the set of all places that you can reach with them. You may scale each vector by any number, also by a fraction, by 0 or by a negative number, and then add."}</P>
        <Eq of={"\\text{span}(a, b) = \\{\\, s a + t b \\,\\}"} where={[["$a$, $b$","The vectors, such as two tins or two streets."],["$s$, $t$","Any numbers at all."],["$\\{ \\ldots \\}$","The set of all the results."]]} />
        <p>A pot can’t hold a negative spoon. But the cart can drive backward along a street, a price can fall, and a weight in a model can be negative. So mathematics allows all numbers, and you decide whether the answer makes sense.</p>
        <h3>What a span can look like</h3>
        <Facts head={["Vectors in the plane","Span"]} rows={[["$(0, 0)$ alone","Only the origin"],["$(2, 1)$","A line through the origin"],["$(2, 1)$ and $(4, 2)$","The same line"],["$(2, 1)$ and $(-1, 2)$","The whole plane"]]} />
        <P>{"A span always contains the origin, because you may take 0 of everything. Lines, planes and larger flat sets through the origin are called **subspaces**. The world they live in, such as the plane $\\mathbb{R}^2$ or all lists with 5 numbers, $\\mathbb{R}^5$, is a **vector space**: a place where you can scale and add without ever leaving it."}</P>
        <h3>Is a place in the span?</h3>
        <P>{"This is the question from the last lesson. The place $(8, 5)$ is in the span if the system $s a + t b = (8, 5)$ has **a** solution. One solution is enough, and infinitely many are fine too."}</P>
        <Note is="Common mistake"><p>Thinking that the span is only the space between two arrows. The arrows may be stretched and turned around, so the span goes on without end in every direction that they allow.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spaces/span"]} />
        <Terms of="spaces/span" />
      </Topic>

      <Topic of={1} id="independence">
        <P>{"The merchant opens a yellow tin. “Very special,” the merchant says. One spoon holds 3 grams of ginger and 2 grams of cardamom. Before you buy, look at your shelf: one red spoon and one blue spoon give $(2, 1) + (1, 1) = (3, 2)$. You already own the yellow tin."}</P>
        <h3>Dependent and independent</h3>
        <P>{"Vectors are **linearly dependent** if at least one of them can be made from the others. That one adds no new place to the span. If none can be made from the others, they are **linearly independent**. Then each one opens a new direction."}</P>
        <P>{"For **two** vectors, the test is easy: they are dependent if one is a multiple of the other. $(2, 1)$ and $(4, 2)$ are, and $(2, 1)$ and $(-1, 2)$ are not."}</P>
        <h3>Three vectors need more care</h3>
        <p>Now each tin holds three spices. Look at these three:</p>
        <P>{"$(1, 0, 1), \\quad (0, 1, 1), \\quad (1, 1, 2)$"}</P>
        <p>None is a multiple of another one. Still, they are dependent, because the third is the sum of the first two. With three arrows, it isn’t enough to compare them in pairs. In space, picture two arrows that span a flat sheet. The third one is new only if it sticks out of the sheet.</p>
        <Sheet />
        <h3>The exact test</h3>
        <p>Asking for each vector “can the others make it?” takes long. One question covers all of them: can you walk along the vectors and come back to the origin, without all amounts being 0?</p>
        <Eq of={"c_1 v_1 + c_2 v_2 + c_3 v_3 = 0"} where={[["$v_1, v_2, v_3$","The vectors."],["$c_1, c_2, c_3$","The amounts that you look for."],["$0$","The zero vector, the origin."]]} />
        <P>{"If only $c_1 = c_2 = c_3 = 0$ works, the vectors are independent. Here $1 \\cdot v_1 + 1 \\cdot v_2 - 1 \\cdot v_3 = 0$ works as well, so they are dependent. It is a round trip."}</P>
        <Note is="Common mistake"><P>{"“In a dependent set, every vector can be made from the others.” Only at least one can. Take $(1, 1)$, $(2, 2)$ and $(0, 1)$. The second is twice the first, but nothing makes $(0, 1)$ from the other two."}</P></Note>
        <Note is="In machine learning"><P>{"A table with one column for the price in rupees and one for the price in dollars has dependent columns. The second tells the model nothing new. If two columns are nearly dependent, the weights of a linear regression react strongly to tiny errors in the data. This is called **multicollinearity**."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spaces/independence"]} />
        <Terms of="spaces/independence" />
      </Topic>

      <Topic of={1} id="basis">
        <p>The shelf should hold as few tins as possible, but nothing that can be mixed now should be lost. So you need enough tins, and none too many. A set like that has a name. And it gives you something extra: an address for every place.</p>
        <h3>Basis</h3>
        <P>{"A **basis** of a space is a set of vectors that"}</P>
        <Points of={[["Spans the space","They are enough: every place can be reached."],["Is independent","None is too many: every place can be reached in only one way."]]} />
        <p>Why only one way? If there were two, you could go there one way and back the other. That would be a round trip, and independent vectors have none.</p>
        <P>{"For the plane, the usual basis is $(1, 0)$ and $(0, 1)$, one step to the right and one step up. It is called the **standard basis**. But $(2, 1)$ and $(-1, 2)$ are a basis too, and so are endless other pairs."}</P>
        <h3>Dimension</h3>
        <P>{"All bases of a space have the same number of vectors. This number is the **dimension**. The plane has dimension 2, a line has 1, and $\\mathbb{R}^5$ has 5. So three arrows in the plane are always dependent, and one is never enough."}</P>
        <h3>Coordinates in a basis</h3>
        <P>{"Think of the two streets again. They run along $a = (2, 1)$ and $b = (-1, 2)$. You want to go to the point $(4, 7)$. How often do you take each street?"}</P>
        <Eq of={"\\begin{pmatrix} 4 \\\\ 7 \\end{pmatrix} = 3 \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + 2 \\begin{pmatrix} -1 \\\\ 2 \\end{pmatrix}"} where={[["$3$ and $2$","The **coordinates** of the point in the basis $a$, $b$."],["$4$ and $7$","The coordinates of the same point in the standard basis."]]} />
        <P>{"You find them by solving $2x - y = 4$ and $x + 2y = 7$. The place hasn’t moved. Only its address is written in other streets."}</P>
        <Addresses />
        <Note is="Common mistake"><P>{"Changing the order. The first coordinate belongs to the first basis vector. $(3, 2)$ leads to $(4, 7)$, and $(2, 3)$ leads to $2 \\cdot (2, 1) + 3 \\cdot (-1, 2) = (1, 8)$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spaces/basis"]} />
        <Terms of="spaces/basis" />
      </Topic>

      <Topic of={1} id="rank">
        <p>The owner puts a sales table in front of you: three stands, three drinks. “Nine numbers,” says the owner. “How much do they really tell me?”</p>
        <Facts head={["Stand","Tea, masala chai, coffee"]} rows={[["Station","60, 20, 10"],["Market","30, 10, 5"],["Park","90, 30, 15"]]} />
        <p>Look at the rows. The Market sells half of what the Station sells, and the Park one and a half times as much. It is one pattern, 6 : 2 : 1, in three sizes. The table has nine numbers, but only one direction.</p>
        <h3>Column space</h3>
        <P>{"Read a matrix by its columns. The span of the columns is the **column space**. It holds every $b$ that $Ax$ can produce. So $Ax = b$ has a solution exactly when $b$ is in the column space."}</P>
        <h3>Rank</h3>
        <P>{"The **rank** is the dimension of the column space: the number of independent columns. The rows always give the same number. For the table above, the rank is 1."}</P>
        <p>To find it, eliminate and count the pivots:</p>
        <Eq of={["\\begin{pmatrix} 1 & 2 & 3 \\\\ 2 & 4 & 6 \\\\ 1 & 0 & 1 \\end{pmatrix} \\to \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & 0 & 0 \\\\ 0 & -2 & -2 \\end{pmatrix}","\\to \\begin{pmatrix} 1 & 2 & 3 \\\\ 0 & -2 & -2 \\\\ 0 & 0 & 0 \\end{pmatrix}"]} where={[["first step","Row 2 minus twice row 1, and row 3 minus row 1."],["second step","Swap rows 2 and 3."]]} />
        <P>{"There are two pivots, 1 and −2, so the rank is 2. The pivots stand in columns 1 and 2, so the **original** columns $(1, 2, 1)$ and $(2, 4, 0)$ are a basis of the column space. Take them from the first matrix, because row operations change the columns. They don’t change which columns depend on which."}</P>
        <h3>Full rank</h3>
        <P>{"A matrix can’t have a larger rank than its number of rows or its number of columns. If it reaches the smaller of the two, it has **full rank**. A square matrix has full rank exactly when its determinant isn’t 0, and then $Ax = b$ has one solution for every $b$."}</P>
        <P>{"In NumPy, `np.linalg.matrix_rank(A)` returns the rank of the matrix `A`. It ignores tiny rounding errors."}</P>
        <Note is="Common mistake"><P>{"Counting the rows that aren’t zero **before** eliminating. The matrix above has three such rows, and its rank is 2. Repetitions show only afterward."}</P></Note>
        <Note is="In machine learning"><P>{"Large language models are often adapted to a new task with **LoRA**. The large weight matrix stays as it is, and only a change with a small rank is learned, written as a tall matrix times a wide one. That takes far fewer numbers."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spaces/rank"]} />
        <Terms of="spaces/rank" />
      </Topic>

      <Topic of={1} id="check">
        <p>Back to the shelf. If a new tin lies in the span of the others, leave it with the merchant. If it doesn’t, it opens a direction that you didn’t have. You can now say this without tasting.</p>
        <Sums of={exercises["spaces/check"]} />
      </Topic>
    </Doc>
  );
}
