import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { RowColumn, TwoArrows } from "@/components/math/matrices";
import { ShapeRule } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";

export const metadata: Metadata = { title: "Basic math: Matrices and determinants", description: "All stands in one table, and one calculation that answers whether the fourth one pays." };

export default function Page() {
  return (
    <Doc book="math" at={7} lead="Tomorrow the owner has to sign for the new spot. On the table are lists with cups, lists with prices and lists with costs, for each stand. “Can I see everything in one place?” You can. And at the end, one calculation answers the question from the first lesson: does the fourth stand pay?">
      <Topic of={7} id="table">
        <p>You have a vector for each stand: its cups of tea, masala chai and coffee on an ordinary day. Write the vectors below each other, and you get one table:</p>
        <Facts head={["Stand","tea, masala chai, coffee"]} rows={[["Station","60, 20, 10"],["Market","40, 30, 20"],["Park","50, 10, 30"],["New stand (your plan)","40, 30, 8"]]} />
        <h3>Matrix</h3>
        <P>{"Without the names, this is a **matrix**: numbers in rows and columns."}</P>
        <Eq of={"C = \\begin{pmatrix} 60 & 20 & 10 \\\\ 40 & 30 & 20 \\\\ 50 & 10 & 30 \\\\ 40 & 30 & 8 \\end{pmatrix}"} where={[["$C$","The matrix of the cups. Matrices get capital letters."],["a row","One stand."],["a column","One drink."]]} />
        <P>{"Its **shape** is $4 \\times 3$, read “4 by 3”: first the rows, then the columns. $C_{2,3}$ is the entry in row 2 and column 3, so 20 cups of coffee at the Market."}</P>
        <h3>Adding and scaling</h3>
        <P>{"Both work entry by entry, as with vectors. If $C$ is one day, then $7C$ is a week of such days, and the first entry becomes $7 \\cdot 60 = 420$. You can add two matrices only if they have the same shape."}</P>
        <P>{"$\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} + \\begin{pmatrix} 5 & 0 \\\\ 1 & 2 \\end{pmatrix} = \\begin{pmatrix} 6 & 2 \\\\ 4 & 6 \\end{pmatrix}$"}</P>
        <h3>Transpose</h3>
        <P>{"The owner would rather see the drinks in the rows and the stands in the columns. The **transpose** does this: each row becomes a column."}</P>
        <Eq of={["A = \\begin{pmatrix} 1 & 7 \\\\ 3 & 5 \\\\ 2 & 4 \\end{pmatrix}", "A^T = \\begin{pmatrix} 1 & 3 & 2 \\\\ 7 & 5 & 4 \\end{pmatrix}"]} where={[["$A^T$","Read “A transposed”. A $3 \\times 2$ matrix becomes a $2 \\times 3$ matrix, and the entry in row 3, column 1 moves to row 1, column 3."]]} />
        <Note is="Common mistake"><P>{"$3 \\times 4$ and $4 \\times 3$ are different shapes. Always say the rows first. In NumPy, `C.shape` gives them in the same order: `(4, 3)`."}</P></Note>
        <Note is="In machine learning"><P>{"A table of data is a matrix, usually called $X$. Each row is one example, and each column is one feature."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["matrices/table"]} />
        <Terms of="matrices/table" />
      </Topic>

      <Topic of={7} id="product">
        <p>How much money does each stand take? You know how to do it for one stand. The Station sells 60, 20 and 10 cups, at 15, 20 and 25 rupees. Multiply in pairs, then add:</p>
        <P>{"$60 \\cdot 15 + 20 \\cdot 20 + 10 \\cdot 25 = 900 + 400 + 250 = 1550$"}</P>
        <h3>Multiply in pairs, then add</h3>
        <P>{"It is the bill from the lesson on sums, $\\sum p_i q_i$. For two vectors, this is called the **dot product**. It needs two lists of the same length, because each number of cups needs its price."}</P>
        <h3>Matrix times matrix</h3>
        <p>Now do it for all the stands at once. And add a second column, so that you get the costs of the ingredients too: 5 rupees for tea, 10 for masala chai and 10 for coffee.</p>
        <RowColumn />
        <Eq of={"(AB)_{ij} = \\sum_{k} A_{ik} \\, B_{kj}"} where={[["$(AB)_{ij}$","The entry of the product in row $i$ and column $j$."],["$A_{ik}$","The numbers along row $i$ of the left matrix."],["$B_{kj}$","The numbers down column $j$ of the right matrix."],["$k$","The counter that goes through the pairs."]]} />
        <p>A small one by hand:</p>
        <P>{"$\\begin{pmatrix} 1 & 2 \\\\ 0 & 3 \\end{pmatrix} \\begin{pmatrix} 4 & 1 \\\\ 5 & 2 \\end{pmatrix} = \\begin{pmatrix} 1 \\cdot 4 + 2 \\cdot 5 & 1 \\cdot 1 + 2 \\cdot 2 \\\\ 0 \\cdot 4 + 3 \\cdot 5 & 0 \\cdot 1 + 3 \\cdot 2 \\end{pmatrix} = \\begin{pmatrix} 14 & 5 \\\\ 15 & 6 \\end{pmatrix}$"}</P>
        <h3>The shape rule</h3>
        <P>{"Write the shapes next to each other: $(4 \\times 3)(3 \\times 2)$. The two **inner** numbers must be equal: 3 drinks on the left, 3 drinks on the right. The two **outer** numbers are the shape of the result: $4 \\times 2$."}</P>
        <ShapeRule />
        <h3>The order matters</h3>
        <P>{"With numbers, $2 \\cdot 3 = 3 \\cdot 2$. With matrices, $AB$ and $BA$ are usually different. Prices times cups would be $(3 \\times 2)(4 \\times 3)$. The inner numbers 2 and 4 don’t match, so this product doesn’t even exist."}</P>
        <Note is="Common mistake"><P>{"Multiplying the numbers in the same places is another operation. In NumPy, `A * B` does that, and `A @ B` is the matrix product."}</P></Note>
        <Note is="In machine learning"><P>{"A layer of a neural network is a matrix product: inputs times weights, $XW$. When a network doesn’t run, the first thing to look at is the shapes."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["matrices/product"]} />
        <Terms of="matrices/product" />
      </Topic>

      <Topic of={7} id="determinant">
        <p>The owner finds two receipts from a rival. The names of the drinks can be read, but the prices are smeared. “3 teas and 1 coffee, 70 rupees.” “1 tea and 1 coffee, 40 rupees.” Can the two prices be found? As a matrix product, the question is:</p>
        <P>{"$\\begin{pmatrix} 3 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} \\text{tea} \\\\ \\text{coffee} \\end{pmatrix} = \\begin{pmatrix} 70 \\\\ 40 \\end{pmatrix}$"}</P>
        <p>It depends on the matrix. Sometimes two receipts tell you two things, and sometimes they tell you the same thing twice.</p>
        <h3>The columns as arrows</h3>
        <P>{"Draw the two columns as arrows, $(3, 1)$ and $(1, 1)$. This is the question of the two streets again: how often must you go along each one to arrive at $(70, 40)$? With two directions, you can get anywhere. With only one, you can’t. The area between the arrows shows which case you have."}</P>
        <TwoArrows />
        <h3>The formula</h3>
        <Eq of={"\\det \\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix} = ad - bc"} where={[["$a, d$","The main diagonal, from top left to bottom right."],["$b, c$","The other diagonal."],["$\\det$","The **determinant**, one number for a matrix with as many rows as columns."]]} />
        <P>{"For the receipts: $3 \\cdot 1 - 1 \\cdot 1 = 2$."}</P>
        <h3>What the number says</h3>
        <P>{"A matrix can be seen as a machine that moves points. The point $(1, 0)$ goes to the first column, and $(0, 1)$ goes to the second. So a square with sides of 1 becomes your parallelogram."}</P>
        <Facts head={["Determinant","Meaning"]} rows={[["2","Every area becomes twice as large."],["1","Areas keep their size."],["0","Everything is pressed flat. It can’t be undone."],["negative","The picture is also turned over, as in a mirror."]]} />
        <P>{"If the second receipt said “6 teas and 2 coffees, 140 rupees”, the matrix would be $\\begin{pmatrix} 3 & 1 \\\\ 6 & 2 \\end{pmatrix}$, with the determinant $3 \\cdot 2 - 1 \\cdot 6 = 0$. It is only the first receipt, doubled."}</P>
        <Note is="Common mistake"><P>{"$\\det(A + B)$ isn’t $\\det A + \\det B$. That is “everything is additive” for the last time. And $\\det(2A)$ is $4 \\det A$ for a $2 \\times 2$ matrix, because both sides of the area double."}</P></Note>
        <Note is="In machine learning"><p>If two columns of your data say the same, such as a length in meters and in feet, a determinant becomes 0, and the direct formula for linear regression fails.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["matrices/determinant"]} />
        <Terms of="matrices/determinant" />
      </Topic>

      <Topic of={7} id="inverse">
        <p>The determinant of the receipts is 2, and not 0. So the prices can be found. The matrix turned prices into totals. Now you need the matrix that turns totals back into prices.</p>
        <h3>Identity matrix</h3>
        <P>{"First, the matrix that does nothing. The **identity matrix** has ones on its main diagonal and zeros elsewhere. It is what the 1 is for numbers: $I \\cdot A = A$."}</P>
        <Eq of={"I = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}"} />
        <h3>Inverse matrix</h3>
        <P>{"The **inverse** $A^{-1}$ undoes $A$: together they give $I$. For numbers, $\\frac{1}{2}$ undoes 2. For a $2 \\times 2$ matrix, there is a recipe:"}</P>
        <Eq of={"\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}^{-1} = \\frac{1}{ad - bc} \\begin{pmatrix} d & -b \\\\ -c & a \\end{pmatrix}"} where={[["$ad - bc$","The determinant. If it is 0, there is no inverse, because you can’t divide by 0."],["$d$ and $a$","They change places."],["$-b, -c$","They stay in place and change their signs."]]} />
        <h3>Solving the receipts</h3>
        <Steps of={[["Determinant","$3 \\cdot 1 - 1 \\cdot 1 = 2$"],["Inverse","$\\frac{1}{2} \\begin{pmatrix} 1 & -1 \\\\ -1 & 3 \\end{pmatrix}$"],["Tea","$\\frac{1}{2}(1 \\cdot 70 - 1 \\cdot 40) = 15$"],["Coffee","$\\frac{1}{2}(-1 \\cdot 70 + 3 \\cdot 40) = 25$"],["Check","$3 \\cdot 15 + 25 = 70$ and $15 + 25 = 40$"]]} />
        <p>The rival asks the same prices as the owner.</p>
        <h3>Checking an inverse</h3>
        <P>{"Multiply the matrix by its inverse. If you don’t get $I$, there is a mistake:"}</P>
        <P>{"$\\begin{pmatrix} 3 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} 0.5 & -0.5 \\\\ -0.5 & 1.5 \\end{pmatrix} = \\begin{pmatrix} 1 & 0 \\\\ 0 & 1 \\end{pmatrix}$"}</P>
        <Note is="Common mistake"><P>{"The inverse isn’t one divided by each entry. Try it with the receipts, and the product isn’t $I$."}</P></Note>
        <Note is="In machine learning"><P>{"Linear regression has a direct solution that contains an inverse: $w = (X^T X)^{-1} X^T y$. In practice, programs solve the equations without working out the inverse, for example with `np.linalg.solve`. That is faster and more exact."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["matrices/inverse"]} />
        <Terms of="matrices/inverse" />
      </Topic>

      <Topic of={7} id="check">
        <p>The table is complete. According to your plan, the new stand takes 1,400 rupees on an ordinary day. The ingredients cost 580 and the rent 300. So 520 rupees are left. The owner looks at the numbers for a long time, asks what happens on a rainy day, and signs.</p>
        <p>You began with one function. Now you can read a formula, a sum, a slope, an area, a vector and a matrix. The plan is only as good as its estimates, and the first weeks will show how good they were. How to learn from such numbers is what the rest of this course is about.</p>
        <Sums of={exercises["matrices/check"]} />
      </Topic>
    </Doc>
  );
}
