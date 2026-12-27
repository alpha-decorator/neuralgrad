import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { TurnLine, TwoPictures } from "@/components/algebra/systems";
import { Crossing, ThreeCases } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Systems of equations", description: "Two tins of spices and one wish for the pot. Find out how much to take from each." };

export default function Page() {
  return (
    <Doc book="algebra" at={0} lead="The fourth stand is open. The other three sell the same tea as everybody else, but this one should have a taste that people come back for. The owner tastes, writes down a wish, and gives you two tins of spices. You know what you want in the pot. How much do you take from each tin? (The business is made up, as before.)">
      <Topic of={0} id="rows">
        <p>A merchant sells two ready-made mixes. One spoon from the red tin holds 2 grams of ginger and 1 gram of cardamom. One spoon from the blue tin holds 1 gram of each. The owner wants 8 grams of ginger and 5 grams of cardamom in the pot. The tins can’t be separated into their spices again, so you can only choose the number of spoons.</p>
        <h3>System of linear equations</h3>
        <P>{"Call the spoons from the red tin $x$, and the spoons from the blue tin $y$. Every spice gives one condition:"}</P>
        <Eq of={["2x + y = 8","x + y = 5"]} where={[["$x$","The spoons from the red tin. You don’t know this number yet, so it is called an **unknown**."],["$y$","The spoons from the blue tin, the other unknown."],["$8$ and $5$","The grams of ginger and of cardamom that should be in the pot."]]} />
        <P>{"Several conditions that must hold **at the same time** are a **system of equations**. It is linear, because the unknowns are only multiplied by numbers and added. There is no $x^2$ and no $x \\cdot y$. A **solution** is a pair $(x, y)$ that makes every equation true."}</P>
        <h3>One line for each row</h3>
        <P>{"Take the second equation, $x + y = 5$. Many pairs fit: $(5, 0)$, $(4, 1)$, $(3, 2)$, $(0, 5)$. Draw them as points, and they lie on a straight line. The first equation gives another line, through $(4, 0)$ and $(0, 8)$."}</P>
        <P>{"A point on one line gets one spice right. You need a point that is on both lines, so look for the place where they **cross**. That is $(3, 2)$: 3 red spoons and 2 blue ones."}</P>
        <Crossing />
        <h3>Checking a solution</h3>
        <P>{"Put the numbers back into every equation. Ginger: $2 \\cdot 3 + 2 = 8$. Cardamom: $3 + 2 = 5$. Both are true, so the pot is right. This check takes a few seconds, and it finds almost every mistake."}</P>
        <Note is="Common mistake"><P>{"Checking only one equation. The pair $(4, 0)$ gives exactly 8 grams of ginger, but only 4 grams of cardamom. A solution has to satisfy all the rows."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["systems/rows"]} />
        <Terms of="systems/rows" />
      </Topic>

      <Topic of={0} id="columns">
        <p>You read the two equations from left to right, one spice after the other. Dev, who works at the new stand, looks at the same problem in another way. “I don’t think about ginger first,” says Dev. “I think about tins. What does one spoon from each tin put into the pot?”</p>
        <h3>Two arrows and a target</h3>
        <P>{"One red spoon adds 2 grams of ginger and 1 gram of cardamom. That is a vector, $(2, 1)$. One blue spoon adds $(1, 1)$. The pot should become $(8, 5)$. So the question is: how many times do you take each arrow, one after the other, until you arrive at $(8, 5)$?"}</P>
        <Eq of={"x \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix} + y \\begin{pmatrix} 1 \\\\ 1 \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 5 \\end{pmatrix}"} where={[["$x$, $y$","How many times each arrow is used, the same unknowns as before."],["$(2, 1)$ and $(1, 1)$","The content of one red and of one blue spoon."],["$(8, 5)$","The target, the content of the finished pot."]]} />
        <TwoPictures />
        <h3>The system as a matrix</h3>
        <p>The arrows stand next to each other as the columns of a matrix. Then the whole system is one short line:</p>
        <Eq of={["\\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix} \\begin{pmatrix} x \\\\ y \\end{pmatrix} = \\begin{pmatrix} 8 \\\\ 5 \\end{pmatrix}","A x = b"]} where={[["$A$","The matrix of the system, with one row for each condition and one column for each unknown."],["$x$","The vector of all unknowns, here (red spoons, blue spoons). Until now, $x$ was only the red spoons. In $Ax = b$, it is the whole list."],["$b$","The vector of the right-hand sides, the target."]]} />
        <h3>Three ways to read Ax = b</h3>
        <Points of={[["Rows","Each row is a condition. You look for the point where all of them hold."],["Columns","Each column is an arrow. You look for the amounts that lead to $b$."],["Movement","$A$ takes the vector $x$ and moves it to another place. You look for the $x$ that lands on $b$."]]} />
        <p>You will meet these three words again in every lesson. The movement gets a lesson of its own.</p>
        <Note is="Common mistake"><P>{"Mixing up the two directions. The first **row**, $(2, 1)$, is about ginger in both tins. The first **column**, also $(2, 1)$ here, is about everything in the red tin. In this example, they happen to contain the same numbers. Usually they don’t."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["systems/columns"]} />
        <Terms of="systems/columns" />
      </Topic>

      <Topic of={0} id="elimination">
        <p>Drawing works for two tins with friendly numbers. The merchant now shows you a third tin and a third spice, black pepper. Three unknowns would need a drawing in space, and ten unknowns can’t be drawn at all. You need a method that works without a picture.</p>
        <h3>Three moves that are allowed</h3>
        <P>{"An equation with only one unknown is easy. So change the system until it has one, but without changing its solution. Three **row operations** are safe:"}</P>
        <Points of={[["Swap","Exchange two equations. The order of the conditions doesn’t matter."],["Scale","Multiply both sides of an equation by a number that isn’t 0."],["Subtract","Take a multiple of one equation away from another, on both sides."]]} />
        <P>{"Begin with a swap, so that the simpler equation, $x + y = 5$, comes first."}</P>
        <TurnLine />
        <h3>Elimination by hand</h3>
        <P>{"The letters only take up space, so write the numbers alone. The **augmented matrix** has the right-hand sides behind a line:"}</P>
        <Eq of={["\\left(\\begin{array}{cc|c} 1 & 1 & 5 \\\\ 2 & 1 & 8 \\end{array}\\right) \\to \\left(\\begin{array}{cc|c} 1 & 1 & 5 \\\\ 0 & -1 & -2 \\end{array}\\right)","R_2 \\leftarrow R_2 - 2R_1"]} where={[["$R_1$, $R_2$","The first and the second row."],["$\\leftarrow$","“is replaced by”. The new second row is the old one minus twice the first."]]} />
        <P>{"The last row says $-y = -2$, so $y = 2$. Put this into the first row: $x + 2 = 5$, so $x = 3$. Going upward like this is called **back substitution**."}</P>
        <h3>Three unknowns</h3>
        <P>{"Three tins and three spices, with spoons $x$, $y$ and $z$. Clear the first column below its first number. Then clear the second column below its second number:"}</P>
        <Eq of={["\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 12 \\\\ 2 & 3 & 1 & 23 \\\\ 1 & 2 & 3 & 26 \\end{array}\\right)","\\to \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 12 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 1 & 2 & 14 \\end{array}\\right)","\\to \\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 12 \\\\ 0 & 1 & -1 & -1 \\\\ 0 & 0 & 3 & 15 \\end{array}\\right)"]} where={[["first step","Row 2 minus 2 times row 1, and row 3 minus row 1."],["second step","Row 3 minus row 2. Careful: $2 - (-1) = 3$."]]} />
        <Steps of={[["Last row","$3z = 15$, so $z = 5$."],["Second row","$y - 5 = -1$, so $y = 4$."],["First row","$x + 4 + 5 = 12$, so $x = 3$."],["Check","$2 \\cdot 3 + 3 \\cdot 4 + 5 = 23$ and $3 + 2 \\cdot 4 + 3 \\cdot 5 = 26$."]]} />
        <P>{"The first number of each row that isn’t 0 is its **pivot**, here 1, 1 and 3. If a pivot place holds a 0, swap that row with a lower one."}</P>
        <Note is="Common mistake"><P>{"Forgetting the right-hand side. If you take twice the first row away, that includes the number behind the line: $8 - 2 \\cdot 5 = -2$."}</P></Note>
        <Note is="Good practice"><P>{"In NumPy, write `np.linalg.solve(A, b)`. `A` is the matrix with one row for each equation, and `b` holds the right-hand sides. It eliminates for you, and for the two tins it returns `[3. 2.]`. If there isn’t exactly one solution, it stops with the error “Singular matrix”."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["systems/elimination"]} />
        <Terms of="systems/elimination" />
      </Topic>

      <Topic of={0} id="solutions">
        <p>The blue tin is sold out. The merchant offers a green one instead. One green spoon holds 4 grams of ginger and 2 grams of cardamom. You begin again: 8 grams of ginger, 5 grams of cardamom. This time, nothing works.</p>
        <h3>No solution</h3>
        <P>{"The equations are $2x + 4y = 8$ and $x + 2y = 5$. Write the shorter one first, and eliminate:"}</P>
        <Eq of={"\\left(\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 2 & 4 & 8 \\end{array}\\right) \\to \\left(\\begin{array}{cc|c} 1 & 2 & 5 \\\\ 0 & 0 & -2 \\end{array}\\right)"} where={[["last row","$0x + 0y = -2$. Zero spoons of everything should give −2."]]} />
        <P>{"No $x$ and no $y$ can make 0 equal to −2, so there is **no solution**. The columns explain why: a green spoon, $(4, 2)$, is two red spoons, $2 \\cdot (2, 1)$. Both arrows point the same way. From them, you only get pots with twice as much ginger as cardamom, and $(8, 5)$ isn’t one of them."}</P>
        <h3>Infinitely many solutions</h3>
        <P>{"Now the owner changes the wish to 8 grams of ginger and **4** grams of cardamom. Eliminate again:"}</P>
        <Eq of={"\\left(\\begin{array}{cc|c} 1 & 2 & 4 \\\\ 2 & 4 & 8 \\end{array}\\right) \\to \\left(\\begin{array}{cc|c} 1 & 2 & 4 \\\\ 0 & 0 & 0 \\end{array}\\right)"} where={[["last row","$0 = 0$. That is always true, so this row asks for nothing."]]} />
        <P>{"One condition is left, $x + 2y = 4$. You may choose $y$ freely, and $x$ follows: $(4, 0)$, $(2, 1)$ and $(0, 2)$ all work, and so does every point between them. An unknown that you may choose is a **free variable**."}</P>
        <h3>Reading the last row</h3>
        <Facts head={["Last row","Lines","Solutions"]} rows={[["$0 \\; {-1} \\; | \\; {-2}$","They cross.","One"],["$0 \\; 0 \\; | \\; {-2}$","They are parallel.","None"],["$0 \\; 0 \\; | \\; 0$","They are the same line.","Infinitely many"]]} />
        <ThreeCases />
        <p>There is nothing in between. Two straight lines can’t meet exactly twice.</p>
        <Note is="Common mistake"><P>{"Reading $0 = 0$ as “no solution” or as $x = 0$. It only says that this row was a repetition. The row that means “impossible” has zeros on the left and another number on the right."}</P></Note>
        <Note is="In machine learning"><p>A model often has a few unknowns and thousands of rows of data, and each row is an equation. Three lines usually don’t meet in one point, and a thousand lines almost never do. So there is no exact solution, and you look for the best compromise. That is the subject of lesson 5.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["systems/solutions"]} />
        <Terms of="systems/solutions" />
      </Topic>

      <Topic of={0} id="check">
        <p>You can now find a recipe from a wish, and you can tell when a wish can’t be fulfilled. Before you calculate, ask what the rows and the columns mean. After it, put your numbers back into every equation.</p>
        <Sums of={exercises["systems/check"]} />
      </Topic>
    </Doc>
  );
}
