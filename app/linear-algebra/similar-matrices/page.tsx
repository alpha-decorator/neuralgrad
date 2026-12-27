import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Terms } from "@/components/Text";
import { ManyMatrices } from "@/components/algebra/similar-matrices";
import { OtherWay, TwoMaps } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Equivalent and similar matrices", description: "Two maps of one town. Find out what belongs to the town and what only to the map." };

export default function Page() {
  return (
    <Doc book="algebraDeep" at={2} lead="The last optional lesson begins with two maps on one table: the old one that Gita found and a new one. Both show the same town, but their streets run in different directions. So every place has two addresses, and every trip has two descriptions. What belongs to the town, and what belongs only to the map?">
      <Topic of={2} id="basis">
        <P>{"On the new map, streets run to the east and to the north, as usual. On the old one, the first street runs along $(2, 1)$ and the second along $(-1, 2)$, written in blocks of the new map. The old notebook says: “The fountain is at $(3, 2)$.” Where is that on the new map?"}</P>
        <h3>From the old address to the new map</h3>
        <p>You know this from the lesson on vector spaces. Take 3 times the first street and 2 times the second:</p>
        <Eq of={"P \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 2 & -1 \\\\ 1 & 2 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} = \\begin{pmatrix} 4 \\\\ 7 \\end{pmatrix}"} where={[["$P$","The **change-of-basis matrix**. Its columns are the old map’s streets, written in usual coordinates."],["$(3, 2)$","The address on the old map."],["$(4, 7)$","The usual coordinates of the same place."]]} />
        <p>The fountain hasn’t moved. Two lists of numbers name one place.</p>
        <h3>And back</h3>
        <P>{"For the other direction, undo $P$:"}</P>
        <Eq of={["x_{\\text{old}} = P^{-1} x","P^{-1} = \\frac{1}{5} \\begin{pmatrix} 2 & 1 \\\\ -1 & 2 \\end{pmatrix}"]} where={[["$x$","The usual coordinates, for example $(4, 7)$."],["$P^{-1}$","The inverse. The determinant of $P$ is 5."],["$x_{\\text{old}}$","The address on the old map."]]} />
        <P>{"Check it: $\\frac{1}{5}(8 + 7, \\; -4 + 14) = (3, 2)$."}</P>
        <h3>Which one is which?</h3>
        <Facts head={["Matrix","Takes","Gives"]} rows={[["$P$","an address on the old map","usual coordinates"],["$P^{-1}$","usual coordinates","an address on the old map"]]} />
        <P>{"This feels the wrong way round, because $P$ is built from the streets of the old map. Remember it by a test: $P \\cdot (1, 0)$ is the first column, so “one step along the first old street” becomes its usual coordinates."}</P>
        <p>If the streets are orthonormal, the inverse is the transpose, and each new coordinate is a dot product.</p>
        <Note is="Common mistake"><P>{"Using $P$ to find the old address. $P \\cdot (4, 7) = (1, 18)$ would be far away from the fountain. If the numbers get larger where they should get smaller, check the direction."}</P></Note>
        <Note is="In machine learning"><p>PCA is a change of basis. The new streets are the principal directions, and in the new addresses, the columns of the data no longer vary together.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["similar-matrices/basis"]} />
        <Terms of="similar-matrices/basis" />
      </Topic>

      <Topic of={2} id="movement">
        <P>{"Along the first street of the old map, $(2, 1)$, stands a long mirror wall. Every place has a mirror image on the other side of it. In usual coordinates, this reflection is the matrix $A = \\begin{pmatrix} 0.6 & 0.8 \\\\ 0.8 & -0.6 \\end{pmatrix}$. Can you see a mirror in these numbers? Hardly. How would the old map describe it?"}</P>
        <h3>Ask the streets</h3>
        <P>{"The first street lies on the mirror, so $(1, 0)$ on the old map stays where it is. The second street is perpendicular to the mirror, so $(0, 1)$ becomes $(0, -1)$. The matrix on the old map is $\\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}$. It is the same movement, and now you see it at once."}</P>
        <h3>The formula</h3>
        <p>You can also calculate it. Translate the address, move, and translate back:</p>
        <Eq of={"B = P^{-1} A P"} where={[["$P$","Acts first. From the old address to usual coordinates."],["$A$","The movement in usual coordinates."],["$P^{-1}$","Back to an address on the old map."],["$B$","The same movement, written for the old map."]]} />
        <OtherWay />
        <P>{"For the mirror, $A P = \\begin{pmatrix} 2 & 1 \\\\ 1 & -2 \\end{pmatrix}$, because $(2, 1)$ stays and $(-1, 2)$ becomes $(1, -2)$. Then:"}</P>
        <Eq of={["B = \\frac{1}{5} \\begin{pmatrix} 2 & 1 \\\\ -1 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & 1 \\\\ 1 & -2 \\end{pmatrix}","= \\begin{pmatrix} 1 & 0 \\\\ 0 & -1 \\end{pmatrix}"]} />
        <ManyMatrices />
        <h3>Diagonalization again</h3>
        <P>{"The best map for a movement has its eigenvectors as streets. Then $P^{-1} A P = D$ is diagonal. This is the same statement as $A = P D P^{-1}$, seen from the other side."}</P>
        <Note is="Common mistake"><P>{"Swapping $P$ and $P^{-1}$. For the mirror, $P A P^{-1}$ gives $\\begin{pmatrix} -0.28 & 0.96 \\\\ 0.96 & 0.28 \\end{pmatrix}$, a reflection in another line. Read from right to left, and ask what each matrix takes in."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["similar-matrices/movement"]} />
        <Terms of="similar-matrices/movement" />
      </Topic>

      <Topic of={2} id="stays">
        <p>Two people describe a movement with different matrices. How could you tell that they mean the same one? You need numbers that belong to the movement and not to the map.</p>
        <h3>Similar matrices</h3>
        <P>{"Two square matrices $A$ and $B$ are **similar** if there is an invertible $P$ with"}</P>
        <Eq of={"B = P^{-1} A P"} where={[["$A$, $B$","Two descriptions of the same movement."],["$P$","The change of basis between them."]]} />
        <h3>What similar matrices share</h3>
        <Facts head={["Shared","Why"]} rows={[["Determinant","The movement changes areas by the same factor on every map."],["Eigenvalues","The stretch of an arrow doesn’t depend on its address."],["Trace","It is the sum of the eigenvalues."],["Rank","The movement keeps the same number of directions."]]} />
        <P>{"For $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ and $D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}$, the trace is 7 and the determinant 10 in both."}</P>
        <h3>What changes</h3>
        <P>{"The **eigenvectors** change their numbers. The arrow itself stays in its place, but it gets the address $P^{-1} v$. On the best map, the eigenvector $(1, 1)$ of $A$ is the first street, so it is called $(1, 0)$ there."}</P>
        <h3>A test that works in one direction</h3>
        <p>If the determinants or the traces differ, the matrices are not similar. But if they agree, that proves nothing yet:</p>
        <Eq of={"\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} \\qquad \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}"} />
        <P>{"Both have the trace 2, the determinant 1 and the eigenvalue 1, twice. But the first one moves nothing, on any map: $P^{-1} I P = I$. The second one is a shear. They aren’t similar. If all eigenvalues of a matrix are **different**, though, they settle the question: two such matrices with the same eigenvalues are always similar."}</P>
        <Note is="Common mistake"><p>Thinking that another basis changes the movement. Only the description changes, as a temperature stays the same whether you give it in Celsius or in Fahrenheit.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["similar-matrices/stays"]} />
        <Terms of="similar-matrices/stays" />
      </Topic>

      <Topic of={2} id="equivalent">
        <p>Until now, the start and the end of a movement were on the same map. But a matrix may lead from one world into another, such as from 3 spices to 2 tastes. Then the inputs and the outputs have their own maps, and you may choose both of them freely.</p>
        <h3>Two changes at once</h3>
        <P>{"Two matrices of the same shape are **equivalent** if"}</P>
        <Eq of={"B = T^{-1} A S"} where={[["$S$","The change of basis for the **inputs**."],["$T$","The change of basis for the **outputs**."],["$A$, $B$","Matrices of the same shape, which don’t have to be square."]]} />
        <TwoMaps />
        <h3>What is left</h3>
        <P>{"With so much freedom, almost everything can be changed. Only the shape and the **rank** stay. Every matrix of rank $r$ is equivalent to the simplest one, with $r$ ones on its diagonal and zeros elsewhere:"}</P>
        <Eq of={"\\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 4 \\end{pmatrix} \\sim \\begin{pmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\end{pmatrix}"} where={[["$\\sim$","Here, “is equivalent to”."],["both","Two rows, three columns and the rank 2."]]} />
        <h3>Compared</h3>
        <Facts head={["Similar","Equivalent"]} rows={[["$P^{-1} A P$, one new map","$T^{-1} A S$, two new maps"],["only for square matrices","for every shape"],["keeps rank, determinant, trace and eigenvalues","keeps only the rank"]]} />
        <P>{"Similar matrices are always equivalent, because you may choose $S = T = P$. The other way round is false: $\\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$ and $\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$ have the same rank, but different eigenvalues."}</P>
        <P>{"You have met both ideas before. Diagonalization uses one new basis, and not every matrix allows it. The SVD uses two, $V$ for the inputs and $U$ for the outputs, and it always works."}</P>
        <Note is="Good practice"><p>Look at the exact meaning when you read “equivalent”. Many books use “row equivalent” for something narrower: matrices that you can turn into each other with row operations.</p></Note>
        <Note is="In machine learning"><P>{"In a network without bends, $W_2 W_1 = (W_2 M^{-1})(M W_1)$ for every invertible $M$. The numbers in the middle can be written on any map, and the result is the same. So single hidden numbers there have no fixed meaning."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["similar-matrices/equivalent"]} />
        <Terms of="similar-matrices/equivalent" />
      </Topic>

      <Topic of={2} id="check">
        <p>The two maps lie side by side, and you can read both. Addresses change, and so do matrices. The places, the stretches and the rank belong to the town itself.</p>
        <Sums of={exercises["similar-matrices/check"]} />
      </Topic>
    </Doc>
  );
}
