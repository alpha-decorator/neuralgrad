import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Board, Flatten, Leap } from "@/components/calculus/jacobian-hessian";
import { DialPaths, LeaningBoard, Parabola } from "@/components/diagrams/calculus";
import { exercises } from "@/lib/calculus-exercises";

export const metadata: Metadata = { title: "Calculus: Jacobian and Hessian", description: "Gita builds a test machine with two meters. Collect all slopes in one matrix, and all bends in another one." };

export default function Page() {
  return (
    <Doc book="calculusDeep" at={0} lead="This part is optional, and nothing later needs it. It is for you if you want to see what lies behind the last lessons. The tea from the machine is good now, and everyone is happy. Only Gita isn’t, because nobody can tell her **why** it is good. She buys two meters, one for the strength and one for the bitterness, and builds a small test machine of her own.">
      <Topic of={0} id="first">
        <p>So far, the complaints were a single number. Now there are two results for each cup. The first dial of the test machine decides how many spoons of leaves go in. Gita turns it, and both meters move. She turns the second one, the minutes, and both move again. That makes four slopes. How do you keep them in order?</p>
        <h3>Several outputs</h3>
        <P>{"With $x$ spoons and $y$ minutes, the meters show"}</P>
        <Eq of={["S = x\\,y","B = x + y^2"]} where={[["$S$","The strength."],["$B$","The bitterness."],["$x$, $y$","Spoons and minutes, the two inputs."]]} />
        <P>{"Two numbers go in, and two come out. Such a function is written as $g(x, y) = (S, B)$."}</P>
        <h3>Jacobian matrix</h3>
        <P>{"Put all the partial derivatives into one table. It is called the **Jacobian matrix**:"}</P>
        <Eq of={"J = \\begin{pmatrix} \\frac{\\partial S}{\\partial x} & \\frac{\\partial S}{\\partial y} \\\\[4pt] \\frac{\\partial B}{\\partial x} & \\frac{\\partial B}{\\partial y} \\end{pmatrix} = \\begin{pmatrix} y & x \\\\ 1 & 2y \\end{pmatrix}"} where={[["a row","Everything about one output. It is the gradient of this output."],["a column","Everything that one input does."],["its size","As many rows as outputs, and as many columns as inputs."]]} />
        <P>{"At $(3, 2)$, the meters show $S = 6$ and $B = 7$, and the matrix is $J = \\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix}$. The second column says: 0.1 minutes more bring about 0.3 for the strength and 0.4 for the bitterness."}</P>
        <h3>Small steps</h3>
        <p>You know from Linear algebra what a matrix does to an arrow. The Jacobian turns a small step of the inputs into the change of the outputs:</p>
        <Eq of={"\\Delta g \\approx J \\, d"} where={[["$d$","A small step of the inputs, here $(0.1, 0.1)$."],["$J \\, d$","$\\begin{pmatrix} 2 & 3 \\\\ 1 & 4 \\end{pmatrix} \\begin{pmatrix} 0.1 \\\\ 0.1 \\end{pmatrix} = \\begin{pmatrix} 0.5 \\\\ 0.5 \\end{pmatrix}$."],["$\\Delta g$","The change of the two meters. Really, it is $(0.51, 0.51)$."]]} />
        <p>So close to one point, even a crooked function behaves like a matrix.</p>
        <h3>What the determinant tells you</h3>
        <P>{"A small square of settings becomes a small tilted shape on the other side. The determinant says how much larger its area is. Here, $\\det J = 2 \\cdot 4 - 3 \\cdot 1 = 5$, so it is about 5 times as large. If it is negative, the shape is also flipped, and the size of the number still counts."}</P>
        <Flatten />
        <p>If the determinant is 0, both dials push the meters along the same line, in the same direction or in opposite ones. Then you can’t choose the strength and the bitterness freely any more, at least not with small turns.</p>
        <Note is="Common mistake"><P>{"Swapping rows and columns. Outputs go down, inputs go to the right. For 3 outputs and 5 inputs, it is a $3 \\times 5$ matrix."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["jacobian-hessian/first"]} />
        <Terms of="jacobian-hessian/first" />
      </Topic>

      <Topic of={0} id="chain">
        <p>The guests don’t care about meters. They like a strength of 8 and a bitterness of 6, and everything else brings complaints. So the dials move the meters, and the meters move the complaints. There are four paths in all. In the lesson on the chain rule, you followed each path on its own. The matrix does it in one go.</p>
        <h3>Multiply the Jacobians</h3>
        <Eq of={"J_{f \\circ g} = J_f \\cdot J_g"} where={[["$g$","The first function, from the dials to the meters."],["$f$","The second one, from the meters to the complaints."],["$J_f$","Taken at the place where $g$ arrives."],["$f \\circ g$","First $g$, then $f$. Like with all matrices, the first one stands on the right."]]} />
        <h3>By hand</h3>
        <P>{"The complaints are $K = (S - 8)^2 + (B - 6)^2$. At $(3, 2)$, with $S = 6$ and $B = 7$:"}</P>
        <Steps of={[["Slopes of the second function","$J_f = (2(S - 8), \\; 2(B - 6)) = (-4, 2)$. One output means one row."],["First dial","$-4 \\cdot 2 + 2 \\cdot 1 = -6$"],["Second dial","$-4 \\cdot 3 + 2 \\cdot 4 = -4$"],["Together","The gradient for the dials is $(-6, -4)$."]]} />
        <P>{"Look at $-4 \\cdot 2 + 2 \\cdot 1$. These are the two paths from the first dial to the complaints, through the strength and through the bitterness. “Multiply along a path, add between paths” is nothing else than row times column."}</P>
        <DialPaths />
        <h3>From which side?</h3>
        <P>{"With three functions in a row, you have $J_3 \\cdot J_2 \\cdot J_1$. You may begin on the left or on the right, and the result is the same. But the work isn’t. If the last function gives one number, the loss, then $J_3$ is a single row. Row times matrix gives a row again, and that is cheap. If you begin on the right, you multiply whole matrices."}</P>
        <Note is="In machine learning"><P>{"Backpropagation begins on the left, at the loss. So it never has to build a full product of matrices. For a linear layer $Wx + b$, the Jacobian by the input $x$ is $W$ itself, and for ReLU it is a diagonal matrix with zeros and ones."}</P></Note>
        <Note is="Common mistake"><P>{"Multiplying in the order in which things happen. $g$ comes first, but $J_g$ stands on the right."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["jacobian-hessian/chain"]} />
        <Terms of="jacobian-hessian/chain" />
      </Topic>

      <Topic of={0} id="plane">
        <P>{"Gita wants to try a new setting without brewing a cup. She knows the complaints at $(2, 2)$, and both slopes there. That should be enough for a forecast. But how far can you trust it?"}</P>
        <h3>The flat board</h3>
        <P>{"Take the tea machine with the dials for heat and time again, with $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$. For a function with one input, you had the tangent line. With two inputs, it is a flat board that touches the landscape at one point, the **tangent plane**:"}</P>
        <Eq of={["T(x, y) = f(a, b)","+ f_x \\cdot (x - a) + f_y \\cdot (y - b)"]} where={[["$(a, b)$","The point where the board touches."],["$f(a, b)$","The height there."],["$f_x$, $f_y$","The two slopes at $(a, b)$. They are fixed numbers."],["$x - a$","How far you go from there along $x$."],["$y - b$","How far you go along $y$."]]} />
        <P>{"At $(2, 2)$, $C$ is 15 and the slopes are −6 and −4. So $T = 15 - 6(x - 2) - 4(y - 2)$. For $(2.1, 2.2)$ it says $15 - 0.6 - 0.8 = 13.6$. The real number is 13.69."}</P>
        <LeaningBoard />
        <Board />
        <h3>Linear approximation</h3>
        <P>{"Using the board instead of the function is called a **linear approximation**. It is very good close to the point, and useless far away from it. If you go half as far, the error becomes about a quarter."}</P>
        <Note is="Common mistake"><P>{"Putting $x$ in the place of $x - a$. The board counts from the point where it touches, and not from 0."}</P></Note>
        <Note is="In machine learning"><p>A step of gradient descent trusts this board. The learning rate decides how far. If it is too large, you leave the region in which the board is right, and the loss may go up.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["jacobian-hessian/plane"]} />
        <Terms of="jacobian-hessian/plane" />
      </Topic>

      <Topic of={0} id="second">
        <p>The board said 13.6, and really it was 13.69. The board is 0.09 too low, because the ground bends and the board doesn’t. The bend is in the second derivatives. You used them to tell a minimum from a saddle point. Now give them a table of their own.</p>
        <h3>Hessian matrix</h3>
        <Eq of={"H = \\begin{pmatrix} f_{xx} & f_{xy} \\\\ f_{yx} & f_{yy} \\end{pmatrix}"} where={[["$f_{xx}$, $f_{yy}$","How the slices along $x$ and along $y$ bend."],["$f_{xy}$","How the slope by $x$ changes if you turn $y$."],["$f_{yx}$","The other order. For all functions in this course, it is the same number."]]} />
        <P>{"So the Hessian is symmetric. For $n$ inputs, it is an $n \\times n$ matrix. It is also the Jacobian of the gradient: the gradient has several outputs, and you take all of their slopes."}</P>
        <P>{"For $f = x^2 y + y^3$, you have $f_x = 2xy$ and $f_y = x^2 + 3y^2$. So $H = \\begin{pmatrix} 2y & 2x \\\\ 2x & 6y \\end{pmatrix}$, and at $(1, 2)$ it is $\\begin{pmatrix} 4 & 2 \\\\ 2 & 12 \\end{pmatrix}$."}</P>
        <h3>A better forecast</h3>
        <P>{"Add the bend to the board. This is the **quadratic approximation**:"}</P>
        <Eq of={"f(p + d) \\approx f(p) + \\nabla f \\cdot d + \\tfrac{1}{2}\\, d^T H d"} where={[["$p$","The point where you know everything."],["$d$","The step from there."],["$\\nabla f \\cdot d$","The change that the board predicts."],["$d^T H d$","The bend in the direction of the step. With two inputs, it is $f_{xx} d_1^2 + 2 f_{xy} d_1 d_2 + f_{yy} d_2^2$."]]} />
        <Steps of={[["Known at $(2, 2)$","$C = 15$, $\\nabla C = (-6, -4)$ and $H = \\begin{pmatrix} 2 & 0 \\\\ 0 & 4 \\end{pmatrix}$"],["Board","With $d = (0.1, 0.2)$: $-0.6 - 0.8 = -1.4$"],["Bend","$\\frac{1}{2}(2 \\cdot 0.01 + 4 \\cdot 0.04) = 0.09$"],["Together","$15 - 1.4 + 0.09 = 13.69$, exactly the real number"]]} />
        <P>{"It is exact here because $C$ contains nothing higher than squares."}</P>
        <h3>The shape of the ground</h3>
        <P>{"$D = f_{xx} f_{yy} - (f_{xy})^2$ from Critical points is the determinant of $H$. With more than two inputs, one number isn’t enough. Then you look at the eigenvalues of $H$. Each one says how strongly the ground bends along its eigenvector:"}</P>
        <Facts head={["At a critical point, the eigenvalues are","The place is a"]} rows={[["all positive","Local minimum. $H$ is positive definite, the bowl from Linear algebra"],["all negative","Local maximum"],["some positive, some negative","Saddle point"],["some 0, and the others with one sign","Not decided by this test"]]} />
        <Note is="In machine learning"><P>{"The largest eigenvalue sets the limit for the learning rate. If it is 50, the rate has to stay below $\\frac{2}{50} = 0.04$. The smallest one tells you how slow the flattest direction will be."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["jacobian-hessian/second"]} />
        <Terms of="jacobian-hessian/second" />
      </Topic>

      <Topic of={0} id="newton">
        <p>Gradient descent needed many steps in the narrow valley, because it knows only the slope. Now you also know the bend. Can you work out where the ground becomes flat, and go there at once?</p>
        <h3>One leap</h3>
        <P>{"With one input, the slope is $f'$, and it changes by $f''$ for each step. To bring it to 0, you have to go $-\\frac{f'}{f''}$. With several inputs, the Hessian takes the place of $f''$, and its inverse the place of the division:"}</P>
        <Eq of={"d = -H^{-1} \\, \\nabla f"} where={[["$\\nabla f$","The slopes at your place."],["$H^{-1}$","The inverse of the Hessian."],["$d$","The step. There is no learning rate, because the bend already says how far to go."]]} />
        <P>{"In practice, you don’t calculate the inverse. You solve the system $H d = -\\nabla f$."}</P>
        <Parabola />
        <h3>The tea machine in one step</h3>
        <P>{"At $(2, 2)$: $H = \\begin{pmatrix} 2 & 0 \\\\ 0 & 4 \\end{pmatrix}$ and $\\nabla C = (-6, -4)$. So $d = (\\frac{6}{2}, \\frac{4}{4}) = (3, 1)$, and you land on $(5, 3)$. That is the best setting, after a single step."}</P>
        <p>For other functions, the bend changes on the way, and you need a few steps. Test it on the old hotel machine:</p>
        <Leap />
        <h3>Why it isn’t used everywhere</h3>
        <Points of={[["It looks for flat, not for low","Newton’s method goes to a place where the slope is 0. That can be a saddle point or the top of a hill."],["The table is huge","With a million weights, the Hessian has a million times a million numbers. That is about 4 terabytes for a small network, and with a billion weights, it is a million times as much."],["It can jump far away","If the bend is close to 0, you divide by nearly nothing, and the step becomes enormous."]]} />
        <Note is="Good practice"><p>For small problems with a convex loss, such as logistic regression with a few columns, methods of this kind are fast and need no learning rate. For large networks, people almost always use gradients only.</p></Note>
        <Note is="Common mistake"><P>{"Thinking of it as a faster gradient descent. Gradient descent goes downhill. Newton’s method goes to the place where the ground **should** be flat, judging by the slope and the bend here."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["jacobian-hessian/newton"]} />
        <Terms of="jacobian-hessian/newton" />
      </Topic>

      <Topic of={0} id="check">
        <p>First derivatives for the direction, second derivatives for the bend. Before you calculate, write down the size of the matrix.</p>
        <Sums of={exercises["jacobian-hessian/check"]} />
      </Topic>
    </Doc>
  );
}
