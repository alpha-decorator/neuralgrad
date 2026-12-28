import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Closest, Cloud, Layers } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: Linear algebra", description: "Matrix products, einsum, solve, lstsq, eigh and svd in NumPy, each with its formula, all its parameters and code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={4} lead="The bright points are real, and they seem to lie on a line. To find this line, you need equations. NumPy has a whole box of tools for them, np.linalg. This lesson opens it, and says for each tool which question it answers.">
      <Topic of={4} id="product">
        <p>If you have read the lessons about linear algebra, you know the ideas, and here you learn how to use them in code. If you haven’t, you can still follow. Every formula is explained, with small numbers.</p>
        <p>You met the matrix product in the first level, as one layer of a network. A layer takes a whole pile of data at once. What does <code>@</code> do with three dimensions?</p>
        <Code {...nd.ndProduct} />
        <h3>What the product calculates</h3>
        <Eq of={String.raw`C_{ik} = \sum_j A_{ij} \, B_{jk}`} where={[["$C_{ik}$", "The number in row i and column k of the result."], ["$A_{ij}$", "Row i of the first matrix, value by value."], ["$B_{jk}$", "Column k of the second matrix, value by value."], ["$\\sum_j$", "Multiply them in pairs, and add up."]]} />
        <p>By hand: the row (1, 2) and the column (10, 1) give 1 · 10 + 2 · 1 = 12. So a row needs as many values as a column. These are the inner sizes, and they must be equal.</p>
        <h3>Flat vectors</h3>
        <p>A flat array has only one dimension. On the right, <code>@</code> treats it as a column, and on the left as a row. The extra dimension disappears afterward:</p>
        <Shown {...shown.flat} />
        <p>Look at the last two lines. <code>A @ v</code> combines v with the rows of A, and <code>v @ A</code> with its columns. Both work, so NumPy can’t warn you if you mix them up.</p>
        <h3>A pile of matrices</h3>
        <p>Only the last two dimensions are the matrix. Everything in front of them is a pile, and the product is worked out for each matrix in it. The piles follow the broadcasting rule, so one weight matrix can serve all forty pictures.</p>
        <Note is="Common mistake">
          <p><code>A * B</code> multiplies position by position, and <code>A @ B</code> is the matrix product. For two square matrices, both give a result of the same shape, and only one of them is what you want.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndLayer} />
      </Topic>

      <Topic of={4} id="einsum">
        <p>With three or four dimensions, you often have to transpose, multiply, and transpose back, only to get the axes into the right place. There is a notation in which you write down what you want, and NumPy finds the way.</p>
        <Code {...nd.ndLetters} />
        <h3>How to read it</h3>
        <ol className="steps">
          <li><strong>Name</strong><span>Each axis gets a letter. In <code>ij,jk</code>, the first array has the axes i and j, and the second j and k.</span></li>
          <li><strong>Match</strong><span>The same letter means the same position. Both arrays move along j together, and are multiplied there.</span></li>
          <li><strong>Keep</strong><span>The letters after the arrow stay. Every other letter is added up.</span></li>
        </ol>
        <p>Compare <code>ij,jk-&gt;ik</code> with the formula of the last topic. It is the same thing: the letters are the little indices, and the missing j is the sum.</p>
        <h3>Familiar operations</h3>
        <table className="facts">
          <thead><tr><th>Letters</th><th>Meaning</th><th>The other way to write it</th></tr></thead>
          <tbody>
            <tr><th><code>{`"i,i->"`}</code></th><td>Dot product</td><td><code>a @ b</code></td></tr>
            <tr><th><code>{`"i,j->ij"`}</code></th><td>Every value with every other</td><td><code>a[:, None] * b</code></td></tr>
            <tr><th><code>{`"ij->ji"`}</code></th><td>Transpose</td><td><code>A.T</code></td></tr>
            <tr><th><code>{`"ij->i"`}</code></th><td>Sum of each row</td><td><code>A.sum(axis=1)</code></td></tr>
            <tr><th><code>{`"bij,bjk->bik"`}</code></th><td>A product for each matrix in a pile</td><td><code>A @ B</code></td></tr>
          </tbody>
        </table>
        <Shown {...shown.pile} />
        <Note is="Good practice">
          <p>For an ordinary product, write <code>@</code>. Everyone reads it at once, and it is often faster. Use <code>einsum</code> when you would otherwise need a transpose or a None, and choose letters that mean something: b for batch, r for rows, c for columns.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndRowDots} />
      </Topic>

      <Topic of={4} id="solve">
        <p>A camera doesn’t show the light itself. It multiplies it by a <strong>gain</strong>, and adds an <strong>offset</strong>. To find both, you point it at two lamps whose light you know. A lamp of 10 shows 25, and a lamp of 30 shows 65. What are the gain and the offset?</p>
        <Code {...nd.ndLamps} />
        <h3>From a story to Ax = b</h3>
        <p>Write one equation for each lamp: 10 · gain + 1 · offset = 25, and 30 · gain + 1 · offset = 65. The known numbers in front of the unknowns are the matrix A. The unknowns are x, and the results are b.</p>
        <Eq of={String.raw`\begin{pmatrix} 10 & 1 \\ 30 & 1 \end{pmatrix} \begin{pmatrix} g \\ o \end{pmatrix} = \begin{pmatrix} 25 \\ 65 \end{pmatrix}`} where={[["$g$", "The gain, the first unknown. It belongs to the first column of A."], ["$o$", "The offset, the second unknown. Its column holds ones, because it is added as it is."]]} />
        <p>By hand: subtract the first equation from the second. 20 · g = 40, so g = 2. Then 10 · 2 + o = 25, so o = 5.</p>
        <h3>solve, not inv</h3>
        <p>In books, you will find x = A⁻¹b. A⁻¹ is the <strong>inverse</strong> of A, the matrix that undoes what A does, and NumPy has <code>np.linalg.inv</code> for it. For solving, use <code>solve</code> all the same. It does less work, and its rounding errors stay smaller.</p>
        <h3>When there is no solution</h3>
        <p>Suppose that both lamps had the same light. Then the second row says the same as the first, and nothing tells the gain from the offset. Such a matrix is called <strong>singular</strong>. On your own computer, NumPy stops with <code>LinAlgError: Singular matrix</code>. The version in this page can’t notice it, and answers with nan:</p>
        <Shown {...shown.twice} />
        <h3>Nearly singular</h3>
        <p>What if one lamp has 10 and the other 10.001? There is a solution, but the smallest measuring error changes it completely. The <strong>condition number</strong> tells you how bad it is. It says how many times larger a relative error can become:</p>
        <Shown {...shown.cond} />
        <p>50 is harmless. With 202,020, an error in the fifth digit of a measurement can spoil the first digit of the result. The remedy isn’t a better function, but better lamps, farther apart.</p>
        <h3>Exercise</h3>
        <Code {...nd.ndGain} />
      </Topic>

      <Topic of={4} id="lstsq">
        <p>Two lamps give two equations, and one exact answer. But you have sixteen places in the sky, and each is off by a point or so. No line goes through all of them. So you look for the line that comes closest.</p>
        <Code {...nd.ndFit} />
        <h3>What “closest” means</h3>
        <p>For each measurement, the error is the difference between the line and the measured place. Square all the errors, and add them up. The best line has the smallest sum. This is called <strong>least squares</strong>:</p>
        <Eq of={String.raw`\min_{x} \; \sum_i \left( A_i \, x - b_i \right)^2`} where={[["$x$", "The unknowns: the slope and the start."], ["$A_i$", "Row i of the matrix, here (t, 1)."], ["$b_i$", "The measured place at this time."], ["$\\min_x$", "Try every possible x, and take the one with the smallest sum. NumPy finds it directly, without trying."]]} />
        <Closest />
        <p>By hand, with the line 0.6 · t + 1.1: it says 1.1, 1.7, 2.3 and 2.9. The measured places are 1, 2, 2 and 3. The errors are 0.1, −0.3, 0.3 and −0.1, and their squares add up to 0.01 + 0.09 + 0.09 + 0.01 = 0.2. Every other line has a larger sum.</p>
        <h3>The column of ones</h3>
        <p>Each row of A holds t and a 1. Row times unknowns is t · slope + 1 · start, which is the line. Without the ones, the line would have to go through 0.</p>
        <h3>Four results</h3>
        <p><code>lstsq</code> returns the solution, the sum of the squared errors, the rank of A (how many of its columns say something new, here both), and its singular values, which a later topic explains. You nearly always need only the first, hence the <code>[0]</code>. And b may have several columns. Then each gets a line of its own, in one call:</p>
        <Shown {...shown.both} />
        <p>The first column of the result is the line for the first column of places, 0.6 · t + 1.1. The second is 2 · t + 5.</p>
        <Note is="In machine learning">
          <p>This is linear regression, complete, in one function. Each further feature is another column of A. The lessons about machine learning begin right here.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndLine} />
      </Topic>

      <Topic of={4} id="eigen">
        <p>A line needs a time, or an x, to start from. Sometimes you only have a cloud of points, for example all the points of a streak in a picture. In which direction does the streak run? None of the two coordinates comes first.</p>
        <Code {...nd.ndCloud} />
        <h3>The covariance matrix</h3>
        <p><code>np.cov</code> describes the cloud in four numbers. On the diagonal stands how much each coordinate varies. Beside it stands how much the two vary together:</p>
        <Eq of={String.raw`C_{jk} = \frac{1}{n - 1} \sum_i (x_{ij} - \bar{x}_j)(x_{ik} - \bar{x}_k)`} where={[["$x_{ij}$", "Coordinate j of point i."], ["$\\bar{x}_j$", "The mean of coordinate j, here 0."], ["$n$", "How many points there are, here 4."]]} />
        <p>By hand for the two coordinates together: 2 · 1 + 1 · 2 + (−2) · (−1) + (−1) · (−2) = 8, and 8 / 3 ≈ 2.67. It is positive, so when one coordinate is large, the other usually is too.</p>
        <h3>Eigenvectors as directions</h3>
        <p>An <strong>eigenvector</strong> of a matrix is a direction that the matrix only stretches, and the <strong>eigenvalue</strong> says by how much. For a covariance matrix, they have a clear meaning. The eigenvector with the largest eigenvalue is the direction in which the cloud is longest, and the eigenvalue is the variance along it.</p>
        <Eq of={String.raw`C \, v = \lambda \, v`} where={[["$C$", "The covariance matrix."], ["$v$", "An eigenvector: a direction."], ["$\\lambda$", "Its eigenvalue, said “lambda”: a single number. The matrix makes v this many times as long, and doesn’t turn it."]]} />
        <p>By hand, for the direction (1, 1): the first row of C gives 3.33 · 1 + 2.67 · 1 = 6, and the second gives 2.67 · 1 + 3.33 · 1 = 6. The result (6, 6) is 6 times (1, 1). For the direction across it, (1, −1), you get (0.67, −0.67), which is 0.67 times (1, −1). These are the two eigenvalues that the program printed.</p>
        <Cloud />
        <p><code>vectors[:, -1]</code> was (0.71, 0.71), or the same with two minus signs. It is the direction (1, 1), shortened to the length 1. Both mean the diagonal, because a direction has no beginning and no end. That is why you compared the ratio, and not the signs.</p>
        <h3>eigh, or eig?</h3>
        <dl className="points">
          <div><dt><code>np.linalg.eigh</code></dt><dd>For <strong>symmetric</strong> matrices, in which the number in row j and column k equals the one in row k and column j. Every covariance matrix is like this. It is fast, and the eigenvalues come sorted from small to large. The vectors are the columns, not the rows.</dd></div>
          <div><dt><code>np.linalg.eig</code></dt><dd>For any square matrix, in no fixed order. The results may be complex numbers, which Python prints with a <code>j</code>.</dd></div>
        </dl>
        <p>A matrix for which you need <code>eig</code>: every week, 10 percent of the customers of stand A go to B, and 20 percent go from B to A. The eigenvector with the eigenvalue 1 no longer changes. It says how the customers are divided in the end, two thirds and one third:</p>
        <Shown {...shown.steady} />
        <Note is="In machine learning">
          <p>Finding the main direction of a cloud is <strong>principal component analysis</strong>, PCA. With a thousand columns instead of two, it shows which few directions hold most of the information.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndSpread} />
      </Topic>

      <Topic of={4} id="svd">
        <p>You want to send the picture of your first signal to somebody. The line is slow, and 1728 numbers take too long. Could you send less, and still show nearly the same? You need to know which part of the picture matters most.</p>
        <Code {...nd.ndLayers} />
        <h3>A picture made of layers</h3>
        <p>The <strong>singular value decomposition</strong>, SVD, writes every matrix as a sum of simple layers. Each layer is one column times one row, with a number for its strength:</p>
        <Eq of={String.raw`A = s_1 u_1 v_1^T + s_2 u_2 v_2^T + \dots`} where={[["$A$", "The picture."], ["$u_1$", "The first column of U: how strong the layer is in each row of the picture."], ["$v_1^T$", "The first row of Vt: how strong it is in each column."], ["$s_1$", "The strength of the layer. The strengths come sorted, with the largest first."]]} />
        <Layers />
        <h3>The three results</h3>
        <Shown {...shown.parts} />
        <p><code>s</code> is only a flat row of strengths. <code>U * s</code> multiplies each column of U by its strength, by broadcasting, and <code>@ Vt</code> adds up the layers. Python works from left to right here, so <code>U * s @ Vt</code> needs no brackets. With all the layers, you get the original back.</p>
        <p>By hand: the first layer has the strength 3, the column (0.71, 0.71, 0) and the row (0.71, 0.71). So each number in its first two rows is 3 · 0.71 · 0.71 ≈ 1.5. The second layer has the strength 1. It adds 0.5 where row and column have the same number, and takes 0.5 away beside it. Together, that is 1.5 + 0.5 = 2 and 1.5 − 0.5 = 1, the original matrix.</p>
        <p><code>[:, :k]</code> and <code>[:k]</code> keep the first k. How much you save depends on k:</p>
        <Eq of={String.raw`N = k \, (r + c + 1)`} where={[["$N$", "The numbers that you have to send."], ["$k$", "How many layers you keep, here 8."], ["$r, c$", "The rows and columns of the picture, 36 and 48."]]} />
        <p>8 · 85 = 680 instead of 36 · 48 = 1728. With more than 20 layers, you would send more than the picture itself.</p>
        <Note is="Common mistake">
          <p>NumPy returns V already transposed. In many books it is called V, and then its columns count. Here the rows count: <code>Vt[:k]</code>, and not <code>Vt[:, :k]</code>.</p>
        </Note>
        <Note is="In machine learning">
          <p>The same idea makes it cheap to adapt large language models. Instead of changing a whole weight matrix, one trains a sum of a few layers beside it. The method is called LoRA, for low-rank adaptation.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndCompress} />
      </Topic>

      <Topic of={4} id="check">
        <h3>Which tool for which question?</h3>
        <table className="facts">
          <thead><tr><th>The question</th><th>The tool</th></tr></thead>
          <tbody>
            <tr><th>As many equations as unknowns: what is x?</th><td><code>np.linalg.solve</code></td></tr>
            <tr><th>More measurements than unknowns: what comes closest?</th><td><code>np.linalg.lstsq</code></td></tr>
            <tr><th>In which direction does a cloud of points run?</th><td><code>np.cov</code> and <code>np.linalg.eigh</code></td></tr>
            <tr><th>What are the most important parts of a matrix?</th><td><code>np.linalg.svd</code></td></tr>
            <tr><th>How long is a vector?</th><td><code>np.linalg.norm</code></td></tr>
            <tr><th>What happens after n equal steps?</th><td><code>np.linalg.matrix_power</code></td></tr>
          </tbody>
        </table>
        <p>The last two are new, and you need them now. The length of a vector is the root of the sum of its squares. For (3, 4), it is √(9 + 16) = 5. With <code>axis=1</code>, each row gets a length, and with <code>ord=1</code>, the absolute values are added instead:</p>
        <Shown {...shown.norm} />
        <p><code>np.linalg.matrix_power(M, n)</code> multiplies a square matrix by itself, n times. Take the stands from the topic about eigenvalues, with 200 customers at A and none at B. After one week, <code>M @ start</code> gives 0.9 · 200 = 180 at A and 0.1 · 200 = 20 at B. After the second week, A has 0.9 · 180 + 0.2 · 20 = 166. That is <code>M @ (M @ start)</code>, or M to the power of 2, times start.</p>
        <h3>Cosine similarity</h3>
        <p>The cosine similarity says how much two vectors point in the same direction, whatever their lengths: 1 for the same direction, 0 for a right angle, and −1 for opposite directions. It is their dot product after both have been divided by their lengths:</p>
        <Eq of={String.raw`\cos(a, b) = \frac{a}{|a|} \cdot \frac{b}{|b|}`} where={[["$a, b$", "The two vectors."], ["$|a|$", "The length of a, its norm."], ["$\\cdot$", "The dot product: multiply in pairs, and add up."]]} />
        <p>By hand, for (3, 4) and (1, 0): the lengths are 5 and 1. So the first becomes (0.6, 0.8), and the dot product is 0.6 · 1 + 0.8 · 0 = 0.6.</p>
        <h3>Exercise</h3>
        <Code {...nd.ndAlike} />
        <Code {...nd.ndWeeks} />
      </Topic>
    </Doc>
  );
}
