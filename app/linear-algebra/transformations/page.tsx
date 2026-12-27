import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Terms } from "@/components/Text";
import { MoveSign, TwoCards } from "@/components/algebra/transformations";
import { FiveSigns, TurnColumns } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";
import { MovedSquare } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Linear algebra: Linear transformations", description: "One letter becomes every sign. Four numbers say where each point goes." };

export default function Page() {
  return (
    <Doc book="algebra" at={2} lead="The fourth stand gets its own sign: a large letter F. The painter needs it in many versions. One leans forward, one is wider, and one is mirrored for the inside of the window. Drawing each of them again would take days. One small matrix does each job at once, and you only have to know where two points go.">
      <Topic of={2} id="movement">
        <P>{"The F is drawn on paper with a grid. Each corner is a point, such as $(1, 0)$ or $(0, 1)$. To change the sign, you have to say for every point where it goes. There are endless points. How can four numbers be enough?"}</P>
        <h3>The third reading of Ax</h3>
        <P>{"You have read $Ax$ by rows and by columns. Now read it as a **movement**: the point $x$ goes in, and the point $Ax$ comes out. The matrix is the rule for the whole plane. Such a rule is called a **linear transformation**."}</P>
        <h3>Follow two points</h3>
        <P>{"Look at what a matrix does to $(1, 0)$ and to $(0, 1)$:"}</P>
        <Eq of={["\\begin{pmatrix} 2 & -1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 1 \\\\ 0 \\end{pmatrix} = \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}","\\begin{pmatrix} 2 & -1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 0 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}"]} where={[["$(1, 0)$","Lands on the **first column**, because 1 times the first column and 0 times the second is taken."],["$(0, 1)$","Lands on the **second column**."]]} />
        <P>{"This is the most useful sentence of the lesson: **the columns say where $(1, 0)$ and $(0, 1)$ land.**"}</P>
        <h3>All other points follow</h3>
        <P>{"The point $(3, 2)$ is 3 steps right and 2 steps up. After the movement, it is 3 of the new right steps and 2 of the new up steps:"}</P>
        <Eq of={["\\begin{pmatrix} 2 & -1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 2 \\end{pmatrix} = 3 \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + 2 \\begin{pmatrix} -1 \\\\ 1 \\end{pmatrix}","= \\begin{pmatrix} 4 \\\\ 5 \\end{pmatrix}"]} where={[["$3$ and $2$","The coordinates of the old point."],["$(2, 1)$ and $(-1, 1)$","The two columns, the new steps."]]} />
        <MoveSign />
        <h3>What never changes</h3>
        <P>{"A matrix can turn, stretch and tilt the plane. But straight lines stay straight, the grid lines stay parallel and evenly spaced, and the origin stays where it is, because $A \\cdot (0, 0) = (0, 0)$."}</P>
        <Note is="Common mistake"><P>{"Reading the landing places from the rows. For the matrix above, $(1, 0)$ lands on $(2, 1)$, the first column, and not on $(2, -1)$, the first row."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["transformations/movement"]} />
        <Terms of="transformations/movement" />
      </Topic>

      <Topic of={2} id="kinds">
        <P>{"The painter comes with a list of wishes: twice as wide, mirrored, leaning, turned by a quarter. You don’t need to look up the matrices. For each wish, ask where $(1, 0)$ goes and where $(0, 1)$ goes. Write these two places down as columns, and you are done."}</P>
        <h3>Five movements</h3>
        <Facts head={["Movement","Matrix","$(x, y)$ becomes"]} rows={[["Scaling","$\\begin{pmatrix} 2 & 0 \\\\ 0 & 1 \\end{pmatrix}$","$(2x, y)$: twice as wide"],["Reflection","$\\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$","$(-x, y)$: left and right swapped"],["Shear","$\\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$","$(x + y, y)$: leaning, and more so at the top"],["Quarter turn","$\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$","$(-y, x)$: turned to the left"],["Projection","$\\begin{pmatrix} 1 & 0 \\\\ 0 & 0 \\end{pmatrix}$","$(x, 0)$: pressed flat on the horizontal axis"]]} />
        <FiveSigns />
        <h3>Rotation</h3>
        <P>{"For a turn by any angle, look at the unit circle. After the turn, $(1, 0)$ stands at $(\\cos\\theta, \\sin\\theta)$. The other arrow is a quarter turn ahead of it, at $(-\\sin\\theta, \\cos\\theta)$. Write both as columns:"}</P>
        <Eq of={"R = \\begin{pmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{pmatrix}"} where={[["$R$","The **rotation** matrix. It turns every point around the origin, against the clock."],["$\\theta$","The angle of the turn."],["$\\cos\\theta$, $\\sin\\theta$","The way across and the way up after a turn by $\\theta$."]]} />
        <TurnColumns />
        <p>For 90 degrees, the cosine is 0 and the sine is 1. This gives the quarter turn from the table.</p>
        <h3>The determinant again</h3>
        <P>{"You know the determinant $ad - bc$ as an area. Now you can say what it does to the sign."}</P>
        <Facts head={["Matrix","Determinant","The sign"]} rows={[["Scaling","2","needs twice as much paint"],["Shear","1","leans, and its area stays the same"],["Quarter turn","1","keeps its area"],["Reflection","−1","keeps its area, but is turned over"],["Projection","0","becomes a flat line, and can’t be brought back"]]} />
        <p>The number gives the factor for areas, and a minus means that the picture is mirrored.</p>
        <h3>Between dimensions</h3>
        <P>{"A matrix doesn’t have to be square. A $2 \\times 3$ matrix takes points with 3 numbers to points with 2, as a camera takes a room to a photo. Its three columns say where the three unit steps land."}</P>
        <Note is="Common mistake"><P>{"Writing the landing places as rows. For the quarter turn this gives $\\begin{pmatrix} 0 & 1 \\\\ -1 & 0 \\end{pmatrix}$, and the sign turns to the right."}</P></Note>
        <Note is="In machine learning"><P>{"To get more training pictures, programs turn, tilt and mirror the ones they have. This is called **augmentation**, and it uses these matrices on the positions of the pixels."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["transformations/kinds"]} />
        <Terms of="transformations/kinds" />
      </Topic>

      <Topic of={2} id="combining">
        <P>{"One sign should lean **and** be turned. The painter has a card for each movement: “lean” and “quarter turn”. “I put them one after the other,” says the painter. “Does it matter which one goes first?”"}</P>
        <TwoCards />
        <h3>Two movements in one matrix</h3>
        <P>{"Lean with $S$, then turn with $R$. The point $x$ first becomes $Sx$, and then $R(Sx)$. The product of the two matrices does both at once:"}</P>
        <Eq of={"R(Sx) = (RS)\\,x"} where={[["$S$","The first movement. It stands next to $x$, so it acts first."],["$R$","The second movement."],["$RS$","The matrix product, one matrix for both."]]} />
        <P>{"So read a product of matrices **from right to left**. It is the same as with $g(f(x))$, where the inner function goes first."}</P>
        <h3>Both orders by hand</h3>
        <Eq of={["RS = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix} \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}","= \\begin{pmatrix} 0 & -1 \\\\ 1 & 1 \\end{pmatrix}","SR = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix} \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}","= \\begin{pmatrix} 1 & -1 \\\\ 1 & 0 \\end{pmatrix}"]} where={[["$RS$","Lean first, then turn. Its first column is $(0, 1)$, where the dot ended."],["$SR$","Turn first, then lean. Its first column is $(1, 1)$."]]} />
        <p>This is why the matrix product goes row by column: it is built so that the product means “one after the other”.</p>
        <h3>Going back</h3>
        <p>To undo both movements, undo the last one first. You take your shoes off before your socks. In symbols:</p>
        <Eq of={"(RS)^{-1} = S^{-1} R^{-1}"} where={[["$R^{-1}$","Undoes the turn. It acts first, because it stands on the right."],["$S^{-1}$","Undoes the leaning."]]} />
        <Note is="Common mistake"><P>{"Reading $RS$ from left to right, as in a sentence. The matrix next to the vector acts first."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["transformations/combining"]} />
        <Terms of="transformations/combining" />
      </Topic>

      <Topic of={2} id="affine">
        <P>{"Until now, one corner of the F has never moved: the one at the origin. But the sign has to hang 2 meters further to the right. Which matrix does that? Look for it, and you won’t find one. Every matrix leaves $(0, 0)$ in its place."}</P>
        <h3>What linear means</h3>
        <P>{"A transformation $T$ is **linear** if it respects adding and scaling:"}</P>
        <Eq of={["T(u + v) = T(u) + T(v)","T(c\\,u) = c\\,T(u)"]} where={[["$T$","The transformation."],["$u$, $v$","Any two vectors."],["$c$","Any number."]]} />
        <p>You may add first and then move, or move first and then add. In Basic math, “everything is additive” was a mistake. For matrices, it is finally true, and this is what makes them so easy to use. If you know where two basis vectors go, you know everything.</p>
        <h3>Affine maps</h3>
        <P>{"Moving the sign by $b = (2, 0)$ isn’t linear. Test it with the origin: a linear map must keep it, and here it goes to $(2, 0)$. A matrix followed by a shift is called an **affine map**:"}</P>
        <Eq of={"f(x) = A x + b"} where={[["$A$","The matrix, which turns, stretches and tilts."],["$x$","The point that goes in."],["$b$","The **shift**. It moves every point by the same amount."]]} />
        <P>{"For $A = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$, $b = (2, 0)$ and $x = (1, 3)$, first the turn: $Ax = (-3, 1)$. Then the shift: $(-1, 1)$."}</P>
        <h3>Two meanings of one word</h3>
        <P>{"In school, $f(x) = 2x + 1$ is called a linear function, because its graph is a line. In linear algebra, it is affine: $f(0) = 1$, so 0 doesn’t stay at 0. Both ways of speaking are common, and you have now met both."}</P>
        <h3>Why networks need a bend</h3>
        <P>{"A layer of a neural network works out $Wx + b$. Now leave out the shifts and put two layers after each other: $W_2(W_1 x) = (W_2 W_1)\\,x$. The product $W_2 W_1$ is only another matrix. Two layers can do no more than one, and neither can a hundred. With the shifts it is the same: $W_2(W_1 x + b_1) + b_2 = (W_2 W_1)\\,x + (W_2 b_1 + b_2)$. That is one matrix and one shift again."}</P>
        <P>{"So after each layer, the network applies a function that bends, such as **ReLU**, which turns negative numbers into 0. Without the bend, more layers would bring nothing new."}</P>
        <Note is="Common mistake"><p>“Straight lines stay straight, so it is linear.” Moving everything 2 to the right keeps lines straight as well. Also check that the origin stays.</p></Note>
        <Note is="In machine learning"><P>{"The matrix $W$ holds the **weights** and $b$ is the **bias**. Libraries often call such a layer “linear”, although it is affine, as in `nn.Linear` in PyTorch."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["transformations/affine"]} />
        <Terms of="transformations/affine" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"The painter is happy: every wish is a small matrix now. If you ever forget which number goes where, ask the two questions again. Where does $(1, 0)$ land? Where does $(0, 1)$ land?"}</P>
        <Sums of={exercises["transformations/check"]} figs={{ "la-read": <MovedSquare /> }} />
      </Topic>
    </Doc>
  );
}
