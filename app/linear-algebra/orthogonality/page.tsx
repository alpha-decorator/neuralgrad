import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { BalanceErrors, ShortCable } from "@/components/algebra/orthogonality";
import { NearestInSpace, TwoShadows } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Orthogonality", description: "The shortest cable meets the line at a right angle. The best forecast does the same." };

export default function Page() {
  return (
    <Doc book="algebra" at={4} lead="The new stand needs electricity, and later the owner needs a forecast. The two problems look as if they had nothing in common. One is about a cable, the other about sales that don’t lie on a line. Both have the same answer: go to the nearest point, and you arrive at a right angle.">
      <Topic of={4} id="projection">
        <P>{"The city’s power line starts at the Station, at $(0, 0)$, and runs straight along the direction $(2, 1)$. The new stand is at $(3, 4)$, not far from it. Cable is expensive. From which point of the line do you lead it to the stand, so that it is as short as possible?"}</P>
        <ShortCable />
        <h3>Projection onto a line</h3>
        <P>{"The nearest point on the line is the **projection** of the stand onto the line. Think of light that shines straight at the line: the projection is the shadow. The rest, from the shadow to the stand, is the **error**."}</P>
        <P>{"You don’t have to slide. The shadow is some multiple of the direction, $c \\cdot a$, and the error must be perpendicular to $a$. Write this as a dot product, and solve it for $c$:"}</P>
        <Eq of={["(b - c\\,a) \\cdot a = 0","b \\cdot a - c\\,(a \\cdot a) = 0","c = \\frac{a \\cdot b}{a \\cdot a}","p = c\\,a"]} where={[["$a$","The direction of the line, here $(2, 1)$."],["$b$","The point that is projected, here $(3, 4)$."],["$b - c\\,a$","The error, from the shadow to the point."],["$c$","How many times $a$ you go along the line."],["$p$","The projection, the shadow. It is a vector on the line."]]} />
        <P>{"Multiply out, bring $c\\,(a \\cdot a)$ to the other side, and divide by $a \\cdot a$. That is a number, so you may divide by it."}</P>
        <h3>By hand</h3>
        <Steps of={[["Top","$a \\cdot b = 2 \\cdot 3 + 1 \\cdot 4 = 10$"],["Bottom","$a \\cdot a = 4 + 1 = 5$"],["Number","$c = \\frac{10}{5} = 2$"],["Shadow","$p = 2 \\cdot (2, 1) = (4, 2)$"],["Error","$(3, 4) - (4, 2) = (-1, 2)$"],["Check","$(-1, 2) \\cdot (2, 1) = -2 + 2 = 0$"]]} />
        <p>If you project the shadow again, nothing happens. It is already on the line.</p>
        <Note is="Common mistake"><P>{"Giving $c$ or $a$ as the answer. $c$ is a number that says how far to go, $a$ is only the direction, and the projection $p = c\\,a$ is the place where you arrive."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["orthogonality/projection"]} />
        <Terms of="orthogonality/projection" />
      </Topic>

      <Topic of={4} id="orthonormal">
        <P>{"The formula for the shadow has a division, by $a \\cdot a$. If the direction $a$ has the length 1, this is a division by 1, and you can leave it out. So it pays to choose good directions before you begin to calculate."}</P>
        <h3>Orthogonal and orthonormal</h3>
        <P>{"Vectors are **orthogonal** if they are perpendicular to each other, so each dot product between two of them is 0. They are **orthonormal** if each one also has the length 1. The second part of the word comes from “norm”."}</P>
        <Eq of={"q_1 = \\begin{pmatrix} 0.6 \\\\ 0.8 \\end{pmatrix} \\qquad q_2 = \\begin{pmatrix} -0.8 \\\\ 0.6 \\end{pmatrix}"} where={[["$q_1 \\cdot q_1 = 0.36 + 0.64 = 1$","The length is 1, and the same holds for $q_2$."],["$q_1 \\cdot q_2 = -0.48 + 0.48 = 0$","The two are perpendicular."]]} />
        <P>{"To make a vector as long as 1, divide it by its length. $(3, 4)$ has the length 5, so $\\frac{1}{5}(3, 4) = (0.6, 0.8)$."}</P>
        <h3>Coordinates without a system</h3>
        <p>In the lesson on vector spaces, you had to solve a system of equations to find the address of a point in new streets. If the streets are orthonormal, each coordinate is only a dot product:</p>
        <Eq of={"b = (q_1 \\cdot b)\\,q_1 + (q_2 \\cdot b)\\,q_2"} where={[["$q_1 \\cdot b$","How far $b$ goes along $q_1$."],["$q_2 \\cdot b$","How far $b$ goes along $q_2$."]]} />
        <P>{"Take $b = (2, 11)$. Then $q_1 \\cdot b = 1.2 + 8.8 = 10$ and $q_2 \\cdot b = -1.6 + 6.6 = 5$. So the address of $(2, 11)$ in these streets is $(10, 5)$. Check it: $10 \\cdot (0.6, 0.8) + 5 \\cdot (-0.8, 0.6) = (2, 11)$."}</P>
        <p>Each street can be asked on its own, because neither of them contains a part of the other. This is the reason why perpendicular directions are so convenient. With crooked streets, the shadows overlap, and their sum misses the point.</p>
        <TwoShadows />
        <h3>More dimensions</h3>
        <p>The idea stays the same with any number of components. To project a point onto a flat sheet that is spanned by orthonormal vectors, add its shadows on each of them.</p>
        <Note is="Common mistake"><P>{"Using the short formula with vectors that aren’t orthonormal. With $(3, 4)$ in place of $(0.6, 0.8)$, the first coordinate would be $3 \\cdot 2 + 4 \\cdot 11 = 50$, and not 10."}</P></Note>
        <Note is="In machine learning"><p>The method PCA finds new axes for a table of data. These axes are orthonormal, so the new coordinates of each row are plain dot products.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["orthogonality/orthonormal"]} />
        <Terms of="orthogonality/orthonormal" />
      </Topic>

      <Topic of={4} id="least-squares">
        <P>{"The owner has kept a small list since the opening. In week 0, the stand sold 2 crates of cups, in week 1 only 1 crate, and in week 2 it sold 6. “Give me a line for my forecast,” says the owner. But no line goes through $(0, 2)$, $(1, 1)$ and $(2, 6)$."}</P>
        <h3>A system without a solution</h3>
        <P>{"A line has a start $w_0$ and a slope $w_1$. Each week is one equation, $w_0 + w_1 x = y$:"}</P>
        <Eq of={"A w = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 1 & 2 \\end{pmatrix} \\begin{pmatrix} w_0 \\\\ w_1 \\end{pmatrix} \\quad b = \\begin{pmatrix} 2 \\\\ 1 \\\\ 6 \\end{pmatrix}"} where={[["$A$","The matrix of the data. The column of ones belongs to the start, and the second column holds the weeks."],["$w$","The two unknowns, the start $w_0$ and the slope $w_1$."],["$b$","The sales, one for each week."]]} />
        <P>{"Three equations, two unknowns, no solution. In the language of the columns, $b$ isn’t in the column space of $A$. So you look for the point of the column space that is **nearest** to $b$. This is the cable again: the error must be perpendicular, now to both columns."}</P>
        <NearestInSpace />
        <BalanceErrors />
        <h3>The normal equations</h3>
        <P>{"“The error is perpendicular to every column” can be written in one line. The rows of $A^T$ are the columns of $A$:"}</P>
        <Eq of={["A^T (b - A w) = 0","A^T b - A^T A \\, w = 0","A^T A \\, w = A^T b"]} where={[["$b - A w$","The errors, one for each week."],["$A^T$","The transpose, so each of its rows is a column of $A$."],["$w$","The weights of the best line."]]} />
        <p>For the sales, multiply in pairs and add:</p>
        <Eq of={"\\begin{pmatrix} 3 & 3 \\\\ 3 & 5 \\end{pmatrix} \\begin{pmatrix} w_0 \\\\ w_1 \\end{pmatrix} = \\begin{pmatrix} 9 \\\\ 13 \\end{pmatrix}"} where={[["$3$, $3$, $5$","The dot products of the columns with each other."],["$9$, $13$","The dot products of the columns with $b$."]]} />
        <P>{"Take row 1 from row 2: $2 w_1 = 4$, so $w_1 = 2$ and $w_0 = 1$. The best line is $y = 1 + 2x$, and the forecast for week 3 is 7 crates."}</P>
        <P>{"This method is called **least squares**, because it makes the sum of the squared errors as small as possible."}</P>
        <Note is="Common mistake"><P>{"Looking for the right angle in the chart. The errors there are measured straight up and down, and not at a right angle to the line. The right angle is between the list of errors and the columns of $A$."}</P></Note>
        <Note is="In machine learning"><P>{"This **is** linear regression, and $w = (A^T A)^{-1} A^T b$ is its direct formula. It works only if the columns of $A$ are independent. Otherwise there is no inverse. In NumPy, `np.linalg.lstsq(A, b)` takes the matrix and the values and returns four things. The weights are the first, so write `np.linalg.lstsq(A, b)[0]`."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["orthogonality/least-squares"]} />
        <Terms of="orthogonality/least-squares" />
      </Topic>

      <Topic of={4} id="rotations">
        <p>The painter comes back with a question. “I turned a sign and tilted another one. The turned one still looks right, but the tilted one looks wrong. Why?” Put the two orthonormal vectors next to each other as columns, and the answer appears.</p>
        <h3>Orthogonal matrix</h3>
        <P>{"A square matrix with orthonormal columns is called an **orthogonal matrix**. Multiply its transpose by it. Every entry is a dot product of two columns:"}</P>
        <Eq of={["Q^T Q = \\begin{pmatrix} 0.6 & 0.8 \\\\ -0.8 & 0.6 \\end{pmatrix} \\begin{pmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{pmatrix}","= \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix} = I"]} where={[["$Q$","The orthogonal matrix, with the columns $q_1$ and $q_2$."],["ones on the diagonal","Each column has the length 1."],["zeros elsewhere","Two different columns are perpendicular."]]} />
        <h3>The inverse for free</h3>
        <P>{"Since $Q^T Q = I$, the transpose undoes the matrix: $Q^{-1} = Q^T$. You need neither a determinant nor a division. Swap rows and columns, and you have the way back."}</P>
        <h3>What it keeps</h3>
        <Points of={[["Lengths","$\\lVert Qx \\rVert = \\lVert x \\rVert$. The turned sign is as large as before."],["Dot products and angles","$(Qx) \\cdot (Qy) = x \\cdot y$. A right angle stays a right angle."],["Areas","The determinant is $1$ or $-1$."]]} />
        <h3>Rotations and reflections</h3>
        <p>An orthogonal matrix is either a rotation, with determinant 1, or a reflection in some line, perhaps with a turn, with determinant −1.</p>
        <Facts head={["Matrix","Determinant","Movement"]} rows={[["$\\begin{pmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{pmatrix}$","1","a turn by about 53 degrees"],["$\\begin{pmatrix} 0.6 & 0.8 \\\\ 0.8 & -0.6 \\end{pmatrix}$","−1","a reflection"],["$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$","1","not orthogonal: the shear tilts, and right angles are lost"]]} />
        <p>So that is the painter’s answer. The turn kept every length and every angle, and the shear didn’t.</p>
        <Note is="Common mistake"><P>{"The name misleads. The columns of an “orthogonal matrix” must be perpendicular **and** have the length 1. $\\begin{pmatrix} 2 & 0 \\\\ 0 & 2 \\end{pmatrix}$ has perpendicular columns, but it doubles every length, so it isn’t an orthogonal matrix."}</P></Note>
        <Note is="In machine learning"><p>Rounding errors grow when matrices stretch numbers. Orthogonal matrices never do, so the best methods for least squares, for eigenvalues and for the SVD are built from them.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["orthogonality/rotations"]} />
        <Terms of="orthogonality/rotations" />
      </Topic>

      <Topic of={4} id="check">
        <p>One idea has carried you through the whole lesson. The nearest point is where the error stands at a right angle. With this sentence and a dot product, you can place a cable, find an address, and fit a line.</p>
        <Sums of={exercises["orthogonality/check"]} />
      </Topic>
    </Doc>
  );
}
