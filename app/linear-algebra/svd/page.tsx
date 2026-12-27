import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { CircleEllipse, KeepLayers, MainDirection } from "@/components/algebra/svd";
import { TurnStretchTurn } from "@/components/diagrams/algebra";
import { exercises } from "@/lib/algebra-exercises";

export const metadata: Metadata = { title: "Linear algebra: Singular value decomposition", description: "Take any table apart, from its strongest pattern to its weakest." };

export default function Page() {
  return (
    <Doc book="algebra" at={6} lead="It is the last evening of the first season. On the owner’s table lies one large sheet: every customer, every drink, hundreds of ratings. “There must be something simple in it,” says the owner. “A few tastes, not hundreds of numbers.” There is a tool that takes any table apart, from its strongest pattern to its weakest.">
      <Topic of={6} id="layers">
        <p>Begin with a tiny table. The rows are two stands, the columns are tea and coffee, and the numbers are cups:</p>
        <Facts head={["Stand","Tea","Coffee"]} rows={[["Station","36","2"],["New stand","23","36"]]} />
        <P>{"There is no clear pattern. In the lesson on vector spaces, you saw a table that was all one pattern: every row was the same mix in another size. This one isn’t. But perhaps it is a **sum** of two such tables."}</P>
        <h3>A rank-1 layer</h3>
        <p>A table with one pattern can be written with one column and one row. The column holds the sizes, the row holds the mix:</p>
        <Eq of={"u v^T = \\begin{pmatrix} 3 \\\\ 4 \\end{pmatrix} \\begin{pmatrix} 8 & 6 \\end{pmatrix} = \\begin{pmatrix} 24 & 18 \\\\ 32 & 24 \\end{pmatrix}"} where={[["$u$","A column vector, one size for each stand."],["$v^T$","A row vector, the common mix of the drinks."],["$u v^T$","The table with the product of size $i$ and mix $j$ in row $i$ and column $j$."]]} />
        <P>{"This is called an **outer product**. Its rank is 1, because all rows are multiples of $(8, 6)$. It is also cheap: for 1,000 customers and 200 drinks, you store 1,200 numbers and not 200,000."}</P>
        <h3>Adding layers</h3>
        <p>Now put a second layer on top:</p>
        <Eq of={["\\begin{pmatrix} 36 & 2 \\\\ 23 & 36 \\end{pmatrix}","= \\begin{pmatrix} 24 & 18 \\\\ 32 & 24 \\end{pmatrix} + \\begin{pmatrix} 12 & -16 \\\\ -9 & 12 \\end{pmatrix}"]} where={[["first layer","The strongest pattern. Both stands sell tea and coffee as 4 to 3."],["second layer","The correction. It adds tea and takes coffee away at the Station, and does the opposite at the new stand."]]} />
        <p>Both parts have rank 1, and together they give the table exactly. Look at the sizes, too. The numbers of the first layer are larger, so if you may keep only one layer, keep that one.</p>
        <h3>Why these two?</h3>
        <P>{"A table can be split into layers in endless ways. These two are special. Their mixes, $(4, 3)$ and $(3, -4)$, are perpendicular, and so are their sizes, $(3, 4)$ and $(4, -3)$. So neither layer repeats anything of the other. And no other single layer comes closer to the table than the first one. How do you find it?"}</P>
        <Note is="Common mistake"><P>{"Mixing up the two products. $v^T u$, a row times a column, is a dot product and gives one number. $u v^T$, a column times a row, gives a whole table."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["svd/layers"]} />
        <Terms of="svd/layers" />
      </Topic>

      <Topic of={6} id="circle">
        <P>{"To find the layers, look at a matrix as a movement again. Take $A = \\begin{pmatrix} 2 & -1 \\\\ 2 & 2 \\end{pmatrix}$, and send a whole circle of arrows through it, each of length 1. What comes out isn’t a circle. It is stretched in one direction more than in the other: an ellipse."}</P>
        <CircleEllipse />
        <h3>Three simple steps</h3>
        <P>{"You found the hidden structure of the matrix. Call the directions of the two results $u_1$ and $u_2$, each of length 1. Then $Av_1 = 3u_1$ and $Av_2 = 2u_2$. So the matrix does three things: it turns the pair onto the axes, stretches along the axes, and turns again:"}</P>
        <Eq of={["A = U \\Sigma V^T","\\Sigma = \\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}"]} where={[["$V^T$","Acts first. It turns the arrows $v_1$, $v_2$ onto the axes. $V$ has them as columns."],["$\\Sigma$","Read “sigma”. It stretches along the axes, by 3 and by 2."],["$U$","Turns the axes to the directions of the results. $V$ and $U$ are orthogonal matrices, so each one is a turn or a reflection."]]} />
        <TurnStretchTurn />
        <P>{"This is the **singular value decomposition**, or SVD. The stretches are the **singular values**, written $\\sigma_1, \\sigma_2, \\ldots$, from large to small. They are never negative. The arrows in $V$ and $U$ are the singular vectors."}</P>
        <h3>Finding them by calculation</h3>
        <P>{"The matrix $A^T A$ is always symmetric. Its eigenvectors are $v_1$ and $v_2$, and its eigenvalues are the **squares** of the singular values."}</P>
        <P>{"Why squares? For an eigenvector $v$ of length 1, $\\lVert Av \\rVert^2 = (Av) \\cdot (Av) = v \\cdot (A^T A v) = v \\cdot (\\lambda v) = \\lambda$. So the eigenvalue is the squared length of $Av$. By hand:"}</P>
        <Steps of={[["Multiply","$A^T A = \\begin{pmatrix} 8 & 2 \\\\ 2 & 5 \\end{pmatrix}$, with the trace 13 and the determinant 36."],["Eigenvalues","9 and 4, because $9 + 4 = 13$ and $9 \\cdot 4 = 36$."],["Take the roots","$\\sigma_1 = 3$ and $\\sigma_2 = 2$."],["First direction","$(2, 1)$ is an eigenvector for 9, and $A \\cdot (2, 1) = (3, 6)$."],["Second direction","$(-1, 2)$ belongs to 4, and $A \\cdot (-1, 2) = (-4, 2)$."],["Length 1","Divide each by its length: $v_1 = \\frac{1}{\\sqrt{5}}(2, 1)$ and $v_2 = \\frac{1}{\\sqrt{5}}(-1, 2)$."],["The results","$Av_1 = \\frac{1}{\\sqrt{5}}(3, 6) = 3 \\cdot \\frac{1}{\\sqrt{5}}(1, 2)$, so $u_1 = \\frac{1}{\\sqrt{5}}(1, 2)$. In the same way, $u_2 = \\frac{1}{\\sqrt{5}}(-2, 1)$."],["Check","$(3, 6) \\cdot (-4, 2) = 0$, so the results are perpendicular."]]} />
        <h3>For every matrix</h3>
        <P>{"Eigenvectors exist only for square matrices, and not even for all of them. The SVD exists for **every** matrix, also for a table with 1,000 rows and 200 columns. The number of singular values above 0 is the rank."}</P>
        <Note is="Common mistake"><P>{"Taking singular values for eigenvalues. $\\begin{pmatrix} 3 & 0 \\\\ 0 & -2 \\end{pmatrix}$ has the eigenvalues 3 and −2, but the singular values 3 and 2. A singular value is a length, and a length isn’t negative."}</P></Note>
        <Note is="Good practice"><P>{"In NumPy, `U, S, Vh = np.linalg.svd(A)` takes the matrix and returns three things. `S` is only the list of the singular values, and `Vh` is already $V^T$, so don’t transpose it again. For a table that isn’t square, add `full_matrices=False`. Then `U` and `Vh` have only the columns and rows that are needed."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["svd/circle"]} />
        <Terms of="svd/circle" />
      </Topic>

      <Topic of={6} id="keeping">
        <p>The new stand wants a small picture on its phone page, drawn with dots. The picture is a table: 1 for a dot, 0 for nothing. Many of its rows look alike, so there should be a short way to write it down. The SVD gives you the layers, already sorted.</p>
        <h3>The sum of layers</h3>
        <p>Written out, the three matrices are a sum. Each singular value has its own layer:</p>
        <Eq of={"A = \\sigma_1 u_1 v_1^T + \\sigma_2 u_2 v_2^T + \\ldots"} where={[["$\\sigma_i$","The singular value, the strength of layer $i$."],["$u_i$, $v_i$","The sizes and the mix of layer $i$, both of length 1."]]} />
        <P>{"The small table from the beginning has $\\sigma_1 = 50$ and $\\sigma_2 = 25$. If you stop after the first $k$ layers, you get the best table of rank $k$: no other one of this rank is closer to $A$."}</P>
        <p>Two numbers go with each choice: how much of the table is kept, in percent, and how many numbers you have to store. Both are explained below.</p>
        <KeepLayers />
        <h3>How much is kept</h3>
        <P>{"The strength of a table is measured with all its squares. The root of their sum is called the **Frobenius norm**. The squares of the singular values add up to the same sum, so each layer has a share:"}</P>
        <Eq of={"\\text{share of the first } k = \\frac{\\sigma_1^2 + \\ldots + \\sigma_k^2}{\\sigma_1^2 + \\sigma_2^2 + \\ldots}"} where={[["top","The squares of the layers that you keep."],["bottom","The squares of all layers."]]} />
        <P>{"For the small table: $\\frac{2500}{2500 + 625} = 0.8$. The first layer keeps 80%."}</P>
        <h3>What you store</h3>
        <P>{"A table with $m$ rows and $n$ columns has $m \\cdot n$ numbers. One layer needs $m + n + 1$: its sizes, its mix and its strength. So $k$ layers need $k(m + n + 1)$. For a table with few patterns, this is a large saving."}</P>
        <Note is="Common mistake"><p>Thinking that rows or columns are deleted. The table keeps its shape. What you leave out are layers, and they reach over the whole table.</p></Note>
        <Note is="In machine learning"><P>{"This is how pictures are compressed and noise is removed: noise is spread over many weak layers. The fact that the first $k$ layers are the best is usually named after Eckart and Young, 1936. Schmidt had proved it earlier."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["svd/keeping"]} />
        <Terms of="svd/keeping" />
      </Topic>

      <Topic of={6} id="data">
        <P>{"Back to the large sheet. Four customers rated masala chai and coffee: $(5, 4)$, $(4, 5)$, $(1, 2)$ and $(2, 1)$. Draw them as points. They form a narrow cloud that runs from the lower left to the upper right. Perhaps one number for each customer is enough, if you choose the right direction."}</P>
        <h3>Center first</h3>
        <p>Both columns have the mean 3. Take it away from every rating, so that the cloud lies around the origin:</p>
        <Eq of={"X = \\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\\\ -2 & -1 \\\\ -1 & -2 \\end{pmatrix}"} where={[["$X$","The centered table, one row for each customer."],["each number","How far above or below the mean the rating is."]]} />
        <MainDirection />
        <h3>Principal directions</h3>
        <P>{"The direction with the most spread is the first **principal direction** of the data. The second one is perpendicular to it. You know how to calculate them, because they are the $v_1$ and $v_2$ of the SVD of $X$:"}</P>
        <Steps of={[["Multiply","$X^T X = \\begin{pmatrix} 10 & 8 \\\\ 8 & 10 \\end{pmatrix}$"],["Eigenvalues","18 and 2, with the directions $(1, 1)$ and $(1, -1)$."],["Share","$\\frac{18}{20} = 0.9$, so 90% of the spread lies along $(1, 1)$."]]} />
        <p>In words: the first direction says how much somebody likes drinks at all. The second says whether they prefer chai or coffee. The table shows only two columns, but its main story needs one.</p>
        <h3>A new coordinate</h3>
        <P>{"Divide $(1, 1)$ by its length, and each customer gets one new number, a dot product:"}</P>
        <Eq of={"z = x \\cdot v_1 = \\frac{2 + 1}{\\sqrt{2}} \\approx 2.12"} where={[["$x$","The centered row of the customer, here $(2, 1)$."],["$v_1$","The direction of length 1, $\\frac{1}{\\sqrt{2}}(1, 1)$."],["$z$","The new number, the position along the main direction."]]} />
        <P>{"This method is called **principal component analysis**, or **PCA**. The section on machine learning teaches it in full."}</P>
        <Note is="Common mistake"><p>Forgetting to center. Without it, the first direction mostly points from the origin to the mean of the cloud, and says little about how the customers differ.</p></Note>
        <Note is="In machine learning"><p>With 200 columns, the first few directions often hold most of the spread. But they depend on the units: a column in grams spreads 1,000 times as much as in kilograms. So columns are often scaled before a PCA.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["svd/data"]} />
        <Terms of="svd/data" />
      </Topic>

      <Topic of={6} id="check">
        <p>The owner looks at the large sheet again, now as a few strong layers. The season began with two tins and one wish, and it ends with the tastes of hundreds of people. You solved systems, moved signs, measured similarity, fitted a line and found directions that stay. Each time it was a matrix, read in another way.</p>
        <Sums of={exercises["svd/check"]} />
      </Topic>
    </Doc>
  );
}
