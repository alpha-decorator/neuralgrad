import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Steps, Terms } from "@/components/Text";
import { TakeShadow } from "@/components/algebra/gram-schmidt";
import { ThirdArrow } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Gram-Schmidt process", description: "The streets on an old map are crooked. Straighten them without losing a single place." };

export default function Page() {
  return (
    <Doc book="algebraDeep" at={1} lead="This lesson is optional, too. On the old map, the two main streets run at an odd angle, and every address is a small calculation. Gita wants streets that cover the same ground, but meet at right angles. There is a method for this. It needs only one tool that you know: the shadow.">
      <Topic of={1} id="two">
        <P>{"The first street runs along $a_1 = (3, 4)$ and the second along $a_2 = (10, 5)$. Together they reach every place, so they are a basis. But you know from the lesson on orthogonality that a basis is much easier to use if it is orthonormal. How do you get one without starting from nothing?"}</P>
        <TakeShadow />
        <h3>The process for two vectors</h3>
        <p>Keep the direction of the first vector. From the second, take away its shadow on the first. What is left is perpendicular to the first one. Then scale to length 1.</p>
        <Eq of={["q_1 = \\frac{a_1}{\\lVert a_1 \\rVert}","r = a_2 - (q_1 \\cdot a_2)\\, q_1","q_2 = \\frac{r}{\\lVert r \\rVert}"]} where={[["$a_1$, $a_2$","The vectors you begin with."],["$q_1$","The first new vector, with length 1."],["$q_1 \\cdot a_2$","How long the shadow of $a_2$ on $q_1$ is. A number."],["$r$","What is left of $a_2$ without its shadow."],["$q_2$","The second new vector."]]} />
        <h3>By hand</h3>
        <Steps of={[["First vector","$\\lVert a_1 \\rVert = 5$, so $q_1 = (0.6, 0.8)$."],["Length of the shadow","$q_1 \\cdot a_2 = 6 + 4 = 10$"],["Take it away","$(10, 5) - 10 \\cdot (0.6, 0.8) = (4, -3)$"],["Scale","The length is 5, so $q_2 = (0.8, -0.6)$."],["Check","$q_1 \\cdot q_2 = 0.48 - 0.48 = 0$"]]} />
        <h3>The same span</h3>
        <p>You subtracted only a multiple of the first vector. So the new vectors reach exactly the same places as the old ones. You changed the streets, and not the town.</p>
        <Note is="Common mistake"><P>{"Subtracting the number instead of the vector. $q_1 \\cdot a_2 = 10$ is only the length of the shadow. The shadow itself is $10 \\cdot q_1 = (6, 8)$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gram-schmidt/two"]} />
        <Terms of="gram-schmidt/two" />
      </Topic>

      <Topic of={1} id="three">
        <p>The old map also shows a cable car that goes up from the ground. Now there are three directions in space. The idea stays the same: go through them one by one, and take away everything that you already have.</p>
        <h3>The process</h3>
        <P>{"Each new vector loses its shadows on **all** the finished ones:"}</P>
        <Eq of={["r_k = a_k - \\sum_{i=1}^{k-1} (q_i \\cdot a_k)\\, q_i","q_k = \\frac{r_k}{\\lVert r_k \\rVert}"]} where={[["$a_k$","The vector whose turn it is."],["$q_i$","The vectors that are already finished."],["$r_k$","What is left."],["$k$","The counter. For $k = 1$ there is nothing to take away."]]} />
        <P>{"This is the **Gram-Schmidt process**."}</P>
        <h3>An example in space</h3>
        <P>{"Begin with $a_1 = (1, 2, 2)$, $a_2 = (3, 3, 0)$ and $a_3 = (5, 1, 1)$."}</P>
        <Steps of={[["First","The length is 3, so $q_1 = \\frac{1}{3}(1, 2, 2)$."],["Shadow of the second","$q_1 \\cdot a_2 = \\frac{3 + 6 + 0}{3} = 3$"],["What is left of it","$(3, 3, 0) - (1, 2, 2) = (2, 1, -2)$, with length 3"],["Second","$q_2 = \\frac{1}{3}(2, 1, -2)$"],["Shadows of the third","$q_1 \\cdot a_3 = 3$ and $q_2 \\cdot a_3 = 3$"],["Take both away","$(5, 1, 1) - (1, 2, 2) - (2, 1, -2) = (2, -2, 1)$"],["Third","$q_3 = \\frac{1}{3}(2, -2, 1)$"]]} />
        <ThirdArrow />
        <P>{"Test one pair: $(1, 2, 2) \\cdot (2, -2, 1) = 2 - 4 + 2 = 0$."}</P>
        <h3>The order</h3>
        <p>If you begin with another vector, you get another orthonormal basis. Both are right. The first vector keeps its direction, and the others follow.</p>
        <h3>Two names, and an older idea</h3>
        <p>Erhard Schmidt described the process in 1907 and said openly that Jørgen Gram had used it in 1883. A related method is older still. So the name honors two people, and neither of them was the first.</p>
        <Note is="Common mistake"><P>{"Taking away only the shadow on the last vector. The third one must become perpendicular to the first **and** to the second."}</P></Note>
        <Note is="Good practice"><P>{"Computers round, and with many vectors the right angles slowly get lost. The **modified** process helps: after each subtraction, it works with what is left, and not with the original vector."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gram-schmidt/three"]} />
        <Terms of="gram-schmidt/three" />
      </Topic>

      <Topic of={1} id="qr">
        <p>Along the way, you worked out some numbers and threw them away: the lengths and the shadows. Keep them, and you can go back from the new streets to the old ones. That is worth a matrix.</p>
        <h3>A = QR</h3>
        <P>{"The old vectors, written in the new ones, are $a_1 = 5 q_1$ and $a_2 = 10 q_1 + 5 q_2$. As matrices:"}</P>
        <Eq of={["\\begin{pmatrix} 3 & 10 \\\\ 4 & 5 \\end{pmatrix}","= \\begin{pmatrix} 0.6 & 0.8 \\\\ 0.8 & -0.6 \\end{pmatrix} \\begin{pmatrix} 5 & 10 \\\\ 0 & 5 \\end{pmatrix}","A = Q R"]} where={[["$A$","The old vectors as columns."],["$Q$","The new, orthonormal vectors as columns."],["$R$","The numbers you worked out. The lengths are on the diagonal, the shadows above it."]]} />
        <P>{"Below the diagonal of $R$, there are only zeros, because $a_1$ needs no part of $q_2$. Such a matrix is called **upper triangular**. This is the **QR decomposition**."}</P>
        <h3>Solving with it</h3>
        <P>{"To solve $Ax = b$, write $QRx = b$. The transpose of $Q$ undoes $Q$:"}</P>
        <Eq of={"R x = Q^T b"} where={[["$Q^T b$","Two dot products, one for each new vector."],["$R$","Triangular, so back substitution is enough."]]} />
        <P>{"Take $b = (16, 13)$. Then $Q^T b = (9.6 + 10.4, \\; 12.8 - 7.8) = (20, 5)$. The last row says $5 x_2 = 5$, so $x_2 = 1$. The first says $5 x_1 + 10 = 20$, so $x_1 = 2$. Check: $2 \\cdot (3, 4) + 1 \\cdot (10, 5) = (16, 13)$."}</P>
        <h3>Least squares</h3>
        <P>{"The same line works if $A$ has more rows than columns and there is no exact solution. $Rx = Q^T b$ then gives the least squares solution. It is more exact than the normal equations, because $A^T A$ makes rounding errors larger."}</P>
        <Note is="Good practice"><P>{"`Q, R = np.linalg.qr(A)` takes a matrix and returns both parts. Some columns of $Q$ may have the opposite sign to yours, together with the row of $R$ that belongs to them. That isn’t a mistake: the product is the same. NumPy also uses another method inside, not Gram-Schmidt."}</P></Note>
        <Note is="In machine learning"><p>Programs for regression use decompositions like this one, and don’t work out an inverse. Methods that look for several main directions one after the other also use the idea: after each step, they remove what they have already found.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["gram-schmidt/qr"]} />
        <Terms of="gram-schmidt/qr" />
      </Topic>

      <Topic of={1} id="check">
        <p>Take the shadow away, and scale. That is the whole process. If nothing is left, the vector wasn’t new. If you keep the numbers, you have the QR decomposition.</p>
        <Sums of={exercises["gram-schmidt/check"]} />
      </Topic>
    </Doc>
  );
}
