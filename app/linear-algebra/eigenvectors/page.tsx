import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { StillArrows, Weeks } from "@/components/algebra/eigenvectors";
import { OwnParts, StandFlow } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Eigenvalues and eigenvectors", description: "Customers move between two stands every week. Find out where it ends, and why." };

export default function Page() {
  return (
    <Doc book="algebra" at={5} lead="The owner looks worried. The new stand is a success, but some of its customers used to go to the Station. Every week, a few more change over. “If this goes on,” the owner says, “will nobody be left at the Station?” Three hundred regulars, two stands, and one matrix that is used again and again. The answer is hidden in the arrows that this matrix doesn’t turn.">
      <Topic of={5} id="weeks">
        <p>You count for a few weeks and find a pattern. Of the people at the Station, 90% come back the next week, and 10% go to the new stand. Of the people at the new stand, 80% come back, and 20% return to the Station.</p>
        <h3>The matrix of a week</h3>
        <p>Write the numbers of customers as a vector: first the Station, then the new stand. Each column of the matrix says where the people of one stand go:</p>
        <Eq of={"x_{\\text{next}} = \\begin{pmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{pmatrix}\\, x"} where={[["first column","Of the Station’s people, 0.9 stay and 0.1 leave."],["second column","Of the new stand’s people, 0.2 go to the Station and 0.8 stay."],["$x$","The customers of this week, for example $(300, 0)$."]]} />
        <StandFlow />
        <P>{"Each column adds up to 1, because nobody gets lost. Begin with everybody at the Station. After one week: $0.9 \\cdot 300 = 270$ and $0.1 \\cdot 300 = 30$. After two weeks: $0.9 \\cdot 270 + 0.2 \\cdot 30 = 249$ and $0.1 \\cdot 270 + 0.8 \\cdot 30 = 51$."}</P>
        <Weeks />
        <h3>A direction that stays</h3>
        <p>Test the end point:</p>
        <Eq of={"\\begin{pmatrix} 0.9 & 0.2 \\\\ 0.1 & 0.8 \\end{pmatrix} \\begin{pmatrix} 200 \\\\ 100 \\end{pmatrix} = \\begin{pmatrix} 200 \\\\ 100 \\end{pmatrix}"} />
        <P>{"The same number of people leaves each stand as arrives there: 20 in each direction. So the Station keeps two thirds of the regulars, and the owner can relax. This stable mixture is called the **steady state**."}</P>
        <p>But why does every start end there? You could go on multiplying. Or you could look for the arrows that the matrix leaves on their line.</p>
        <Note is="Common mistake"><p>Thinking that nobody moves any more. In the steady state, people still change stands every week. Only the totals stay the same.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["eigenvectors/weeks"]} />
        <Terms of="eigenvectors/weeks" />
      </Topic>

      <Topic of={5} id="directions">
        <p>Most arrows change their direction when a matrix moves them. The end point of the customers didn’t. Is that an exception, or do other matrices have such arrows too? Here is a fixed matrix. Search for its special arrows.</p>
        <StillArrows />
        <h3>Eigenvector and eigenvalue</h3>
        <P>{"An arrow that stays on its line is an **eigenvector** of the matrix. The factor by which it is stretched is its **eigenvalue**. The German word “eigen” means “own”: these directions belong to the matrix."}</P>
        <Eq of={"A v = \\lambda v"} where={[["$A$","A square matrix. It is given first, and it doesn’t change."],["$v$","An eigenvector. It isn’t the zero vector."],["$\\lambda$","The eigenvalue, a number, read “lambda”."]]} />
        <P>{"This isn’t true for every $v$. It holds only for a few special directions, and finding them is the task."}</P>
        <P>{"Test $(1, -1)$: $A v = (3 - 1, \\; 0 - 2) = (2, -2) = 2 \\cdot (1, -1)$. So its eigenvalue is 2."}</P>
        <h3>What the eigenvalue says</h3>
        <Facts head={["Eigenvalue","What happens to the arrow"]} rows={[["3","It becomes 3 times as long."],["1","It stays as it is, like the steady state."],["0.5","It becomes half as long."],["0","It is pressed to the origin."],["−2","It turns around and becomes twice as long. It is still on its line, so it counts."]]} />
        <h3>A whole line</h3>
        <P>{"If $v$ is an eigenvector, then so are $2v$, $-v$ and every other multiple except 0. So people speak of **an** eigenvector for a direction, and write down any arrow on the line."}</P>
        <p>Not every matrix has such arrows. A quarter turn sends each arrow to another line, so it has none in the plane.</p>
        <Note is="Common mistake"><P>{"Allowing $v = 0$. The zero vector would fit every $\\lambda$ and says nothing, so it is excluded. An eigen**value** of 0 is allowed."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["eigenvectors/directions"]} />
        <Terms of="eigenvectors/directions" />
      </Topic>

      <Topic of={5} id="finding">
        <P>{"Turning an arrow by hand works in the plane. For an exact answer, or for a larger matrix, you need a calculation. Take $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. You look for two things at once, the direction and the factor. The trick is to find the factor first."}</P>
        <h3>From the definition to an equation</h3>
        <P>{"Bring everything to one side. You can’t subtract a number from a matrix, so write $\\lambda v$ as $\\lambda I v$, where $I$ is the identity matrix, which changes nothing:"}</P>
        <Eq of={["A v = \\lambda I v","(A - \\lambda I)\\, v = 0"]} where={[["$I$","The identity matrix. $\\lambda I$ has $\\lambda$ on the diagonal and zeros elsewhere."],["$A - \\lambda I$","The matrix $A$ with $\\lambda$ taken away on its diagonal."],["$0$","The zero vector."]]} />
        <p>So the new matrix must send an arrow that isn’t 0 to the origin. Only a matrix that presses the plane flat does that, and its determinant is 0:</p>
        <Eq of={"\\det(A - \\lambda I) = 0"} where={[["$\\det$","The determinant, $ad - bc$ for a $2 \\times 2$ matrix."]]} />
        <h3>The eigenvalues</h3>
        <p>For our matrix:</p>
        <Eq of={["\\det \\begin{pmatrix} 4-\\lambda & 1 \\\\ 2 & 3-\\lambda \\end{pmatrix} = 0","(4 - \\lambda)(3 - \\lambda) - 2 = 0","\\lambda^2 - 7\\lambda + 10 = 0"]} />
        <P>{"Multiplied out, $(4 - \\lambda)(3 - \\lambda) = 12 - 7\\lambda + \\lambda^2$, and then 2 is taken away. The 7 is $4 + 3$, the sum of the diagonal, called the **trace**. The 10 is the determinant. You look for two numbers with the sum 7 and the product 10. They are 5 and 2, because $(\\lambda - 5)(\\lambda - 2) = \\lambda^2 - 7\\lambda + 10$. A product is 0 only if one of its factors is 0, so $\\lambda = 5$ or $\\lambda = 2$."}</P>
        <p>If you can’t guess them, there is a formula:</p>
        <Eq of={"\\lambda = \\frac{t \\pm \\sqrt{t^2 - 4d}}{2}"} where={[["$t$","The trace, here 7."],["$d$","The determinant, here 10."],["$\\pm$","Once with plus and once with minus."]]} />
        <P>{"Here, $\\sqrt{49 - 40} = 3$, so $\\lambda = \\frac{7 + 3}{2} = 5$ and $\\frac{7 - 3}{2} = 2$. If there is a negative number under the root, no arrow in the plane stays on its line."}</P>
        <h3>The eigenvectors</h3>
        <p>Put each eigenvalue in, and find an arrow that is sent to 0:</p>
        <Steps of={[["For 5","$A - 5I = \\begin{pmatrix} -1 & 1 \\\\ 2 & -2 \\end{pmatrix}$, so $-x + y = 0$. Take $(1, 1)$."],["For 2","$A - 2I = \\begin{pmatrix} 2 & 1 \\\\ 2 & 1 \\end{pmatrix}$, so $2x + y = 0$. Take $(1, -2)$."],["Check the first","$A \\cdot (1, 1) = (5, 5)$"],["Check the second","$A \\cdot (1, -2) = (2, -4)$"]]} />
        <p>Both rows always say the same. If they don’t, the eigenvalue is wrong.</p>
        <Note is="Common mistake"><P>{"Reading the eigenvalues off the diagonal, here 4 and 3. That works only if all numbers below or above the diagonal are 0. But the **sum** of the diagonal is always right, so use it as a check."}</P></Note>
        <Note is="Good practice"><P>{"In NumPy, `np.linalg.eig(A)` takes a square matrix and returns two things: the eigenvalues, in no fixed order, and a matrix with the eigenvectors in its **columns**. They have the length 1, so $(1, 1)$ appears as 0.707 and 0.707, perhaps with minus signs."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["eigenvectors/finding"]} />
        <Terms of="eigenvectors/finding" />
      </Topic>

      <Topic of={5} id="diagonalization">
        <P>{"You know the two special directions of $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$: along $(1, 1)$ it stretches by 5, and along $(1, -2)$ by 2. What about all the other arrows? They are mixtures of these two. So use the eigenvectors as streets, and the matrix becomes easy."}</P>
        <h3>One arrow in two parts</h3>
        <P>{"Take $(3, 0)$. In the streets $(1, 1)$ and $(1, -2)$, it is $2 \\cdot (1, 1) + 1 \\cdot (1, -2)$. The matrix stretches each part by its own factor:"}</P>
        <Eq of={["A \\begin{pmatrix} 3 \\\\ 0 \\end{pmatrix} = 5 \\cdot 2 \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} + 2 \\cdot 1 \\begin{pmatrix} 1 \\\\ -2 \\end{pmatrix}","= \\begin{pmatrix} 12 \\\\ 6 \\end{pmatrix}"]} where={[["$5$ and $2$","The eigenvalues."],["$2$ and $1$","The coordinates of $(3, 0)$ in the eigenvectors."]]} />
        <OwnParts />
        <P>{"Three times in a row? Then the factors are $5^3$ and $2^3$: $125 \\cdot 2 \\cdot (1, 1) + 8 \\cdot (1, -2) = (258, 234)$. You never had to multiply matrices."}</P>
        <h3>A = PDP⁻¹</h3>
        <p>The same idea as one line of matrices:</p>
        <Eq of={["A = P D P^{-1}","P = \\begin{pmatrix} 1 & 1 \\\\ 1 & -2 \\end{pmatrix} \\qquad D = \\begin{pmatrix} 5 & 0 \\\\ 0 & 2 \\end{pmatrix}"]} where={[["$P^{-1}$","Acts first. It finds the coordinates in the eigenvectors."],["$D$","A **diagonal matrix** with the eigenvalues. It stretches each coordinate on its own."],["$P$","The eigenvectors as columns. It leads back to the usual coordinates."]]} />
        <P>{"Writing a matrix like this is called **diagonalization**. For powers, only the middle changes, because each $P^{-1}P$ in between cancels:"}</P>
        <Eq of={"A^n = P D^n P^{-1}"} where={[["$n$","How often the matrix is used."],["$D^n$","Each number on the diagonal to the power of $n$."]]} />
        <h3>Why every start ends the same</h3>
        <P>{"Now the customers. Their matrix has the eigenvalue 1 along $(2, 1)$ and 0.7 along $(1, -1)$. The start is $(300, 0) = 100 \\cdot (2, 1) + 100 \\cdot (1, -1)$. After $n$ weeks:"}</P>
        <Eq of={"x_n = 100 \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + 100 \\cdot 0.7^n \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}"} where={[["first part","Stretched by 1, so it stays forever."],["second part","Shrinks every week, because $0.7^n$ goes to 0."]]} />
        <P>{"After ten weeks, $0.7^{10} \\approx 0.028$, so about $(203, 97)$ is left. In the end, the eigenvalue that is largest without its sign wins, as long as the start has at least a small part along its eigenvector. Computers use this to find it: multiply again and again, and the arrow turns toward the strongest eigenvector. This is called **power iteration**."}</P>
        <Note is="Common mistake"><P>{"Different orders in $P$ and $D$. If $(1, 1)$ is the first column of $P$, then its eigenvalue 5 must be the first number in $D$."}</P></Note>
        <Note is="Good practice"><P>{"Before you diagonalize, count the directions. A $2 \\times 2$ matrix needs two independent eigenvectors. The shear $\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ has only one direction, so it can’t be diagonalized, although it has an inverse."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["eigenvectors/diagonalization"]} />
        <Terms of="eigenvectors/diagonalization" />
      </Topic>

      <Topic of={5} id="symmetric">
        <P>{"Eigenvectors can lie at any angle to each other. In $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$, they are crooked: $(1, 1) \\cdot (1, -2) = -1$, and not 0. You know from the last lesson how much easier life is with right angles. One kind of matrix always gives you those."}</P>
        <h3>Symmetric matrix</h3>
        <P>{"A matrix is **symmetric** if it equals its transpose, $S = S^T$. The number in row 1, column 2 is the same as in row 2, column 1, like a mirror along the diagonal. Tables that compare things with each other look like this: the distance from the Market to the Park is the distance from the Park to the Market."}</P>
        <h3>Real and perpendicular</h3>
        <p>Every symmetric matrix has two gifts for you:</p>
        <Points of={[["All its eigenvalues are real numbers","There is never a negative number under the root."],["Its eigenvectors can be chosen orthonormal","They stand at right angles, so they form the best possible streets."]]} />
        <P>{"Take $S = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$. The trace is 4 and the determinant 3, so the eigenvalues are 3 and 1. The eigenvectors are $(1, 1)$ and $(1, -1)$, and their dot product is 0."}</P>
        <h3>Why they are perpendicular</h3>
        <P>{"For a symmetric matrix, $(Sv) \\cdot w = v \\cdot (Sw)$, because the two numbers beside the diagonal are equal. Try it with $v = (1, 2)$ and $w = (3, 1)$: $(4, 5) \\cdot (3, 1) = 17$ and $(1, 2) \\cdot (7, 5) = 17$. Put in two eigenvectors with the eigenvalues 3 and 1. The left side is $3\\,(v \\cdot w)$, and the right side is $1\\,(v \\cdot w)$. Both are equal only if $v \\cdot w = 0$."}</P>
        <h3>The inverse becomes a transpose</h3>
        <P>{"With eigenvectors of length 1, $P$ is an orthogonal matrix. Then you don’t need $P^{-1}$:"}</P>
        <Eq of={"S = Q D Q^T"} where={[["$Q^T$","Turns the eigenvectors onto the axes."],["$D$","Stretches along the axes by the eigenvalues."],["$Q$","Turns back."]]} />
        <h3>Positive definite</h3>
        <P>{"If all eigenvalues of a symmetric matrix are above 0, it is called **positive definite**. Then $x \\cdot Sx$ is positive for every arrow $x$ except 0. As a landscape, this is a bowl with one lowest point. You will meet this bowl again when a model looks for its smallest loss."}</P>
        <Note is="Good practice"><P>{"For a symmetric matrix, use `np.linalg.eigh(S)`. It takes the matrix, is faster and more exact than `eig`, and returns the eigenvalues from small to large."}</P></Note>
        <Note is="In machine learning"><P>{"A **covariance matrix** says how the columns of a table vary together, and it is always symmetric. Its eigenvectors are the main directions of the data. The next lesson ends with them."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["eigenvectors/symmetric"]} />
        <Terms of="eigenvectors/symmetric" />
      </Topic>

      <Topic of={5} id="check">
        <p>The Station keeps its customers, and you know why. A matrix may look complicated, but in its own directions it only stretches. Check every result with the two quick tests: the eigenvalues add up to the trace, and their product is the determinant.</p>
        <Sums of={exercises["eigenvectors/check"]} />
      </Topic>
    </Doc>
  );
}
