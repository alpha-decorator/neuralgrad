/** The terms of each linear algebra topic, for the list at its end. The key is lesson/topic. */
export const terms: Record<string, [term: string, meaning: string][] | undefined> = {
  "systems/rows": [
    ["Unknown", "A number that you look for, such as $x$."],
    ["System of equations", "Several equations that must hold at the same time."],
    ["Linear equation", "Unknowns are only multiplied by numbers and added, as in $2x + y = 8$."],
    ["Solution", "Values that make every equation true."],
  ],
  "systems/columns": [
    ["$Ax = b$", "A whole system in one line: the matrix, the unknowns and the target."],
    ["Row picture", "Each row is a line, and the solution is where they cross."],
    ["Column picture", "Each column is an arrow, and the solution says how much of each one leads to $b$."],
  ],
  "systems/elimination": [
    ["Row operation", "Swap two rows, multiply a row by a number other than 0, or subtract a multiple of one row from another."],
    ["Augmented matrix", "The matrix with the right-hand sides behind a line."],
    ["Pivot", "The first number in a row that isn’t 0, after elimination."],
    ["Back substitution", "Finding the unknowns from the last row upward."],
  ],
  "systems/solutions": [
    ["Free variable", "An unknown that you may choose. The others follow from it."],
    ["No solution", "The conditions contradict each other, as in $0 = -2$."],
    ["Infinitely many solutions", "One condition repeats another, so too few are left."],
  ],
  "spaces/span": [
    ["Span", "All the places you can reach by scaling some vectors and adding them."],
    ["Vector space", "A set in which you can scale and add without leaving it, such as $\\mathbb{R}^2$."],
    ["Subspace", "A flat part of a vector space that contains the origin, such as a line through it."],
  ],
  "spaces/independence": [
    ["Linearly dependent", "At least one of the vectors can be made from the others."],
    ["Linearly independent", "None of the vectors can be made from the others."],
    ["Multicollinearity", "Columns of data that nearly depend on each other. It makes the weights of a linear model unstable."],
  ],
  "spaces/basis": [
    ["Basis", "Vectors that span a space and are independent."],
    ["Standard basis", "$(1, 0)$ and $(0, 1)$ in the plane: one step across, one step up."],
    ["Dimension", "The number of vectors in a basis."],
    ["Coordinates", "How much of each basis vector leads to a place."],
  ],
  "spaces/rank": [
    ["Column space", "The span of the columns: every $b$ that $Ax$ can produce."],
    ["Rank", "The number of independent columns, equal to the number of pivots."],
    ["Full rank", "The largest rank that the shape of a matrix allows."],
  ],
  "transformations/movement": [
    ["Linear transformation", "A movement of space that a matrix describes: $x$ goes in, and $Ax$ comes out."],
    ["Image", "The place where a point lands, $Ax$."],
    ["Columns", "The images of $(1, 0)$ and $(0, 1)$."],
  ],
  "transformations/kinds": [
    ["Rotation", "A turn around the origin."],
    ["Reflection", "A mirror image. Its determinant is negative."],
    ["Shear", "A movement that lets a picture lean, such as $(x + y, y)$."],
    ["Projection", "A movement that presses the plane onto a line. It can’t be undone."],
  ],
  "transformations/combining": [
    ["Composition", "One movement after another. Its matrix is the product."],
    ["Right to left", "In $RSx$, first $S$ acts, and then $R$."],
  ],
  "transformations/affine": [
    ["Linear", "$T(u + v) = T(u) + T(v)$ and $T(cu) = c\\,T(u)$. The origin stays."],
    ["Affine map", "A matrix and a shift, $Ax + b$."],
    ["Bias", "The shift $b$ in a layer of a network."],
    ["ReLU", "A function that turns negative numbers into 0 and keeps the others."],
  ],
  "products/dot": [
    ["Dot product", "$u \\cdot v$, multiplied in pairs and added. The result is one number."],
    ["Inner product", "The general name for products of this kind. The dot product is the usual one."],
    ["Perpendicular", "At a right angle. The dot product is 0."],
  ],
  "products/length": [
    ["Norm", "The length of a vector, $\\sqrt{v \\cdot v}$."],
    ["Distance", "The length of the difference, $\\lVert u - v \\rVert$."],
  ],
  "products/angle": [
    ["Cosine similarity", "$\\frac{u \\cdot v}{\\lVert u \\rVert \\lVert v \\rVert}$, from −1 to 1. It compares directions only."],
    ["Embedding", "A vector that stands for a word, a picture or a customer."],
  ],
  "products/norms": [
    ["L2 norm", "The straight length: square, add, take the root."],
    ["L1 norm", "The sum of the sizes of all components."],
    ["Max norm", "The largest size among the components."],
  ],
  "orthogonality/projection": [
    ["Projection", "The nearest point on a line or a flat sheet, like a shadow."],
    ["Error", "The way from the projection to the point. It is perpendicular to the line."],
  ],
  "orthogonality/orthonormal": [
    ["Orthogonal", "Perpendicular to each other. The dot product is 0."],
    ["Orthonormal", "Orthogonal, and each vector has the length 1."],
    ["Orthonormal basis", "A basis of such vectors. Each coordinate is a dot product."],
  ],
  "orthogonality/least-squares": [
    ["Least squares", "Choosing the weights that make the sum of the squared errors as small as possible."],
    ["Normal equations", "$A^T A w = A^T b$. Their solution is the best one."],
  ],
  "orthogonality/rotations": [
    ["Orthogonal matrix", "A square matrix with orthonormal columns, $Q^T Q = I$."],
    ["Transpose as inverse", "$Q^{-1} = Q^T$ for every orthogonal matrix."],
  ],
  "eigenvectors/weeks": [
    ["Steady state", "A mixture that the matrix leaves as it is."],
    ["Transition", "One step, in which the matrix is used once."],
  ],
  "eigenvectors/directions": [
    ["Eigenvector", "An arrow, not 0, that stays on its line: $Av = \\lambda v$."],
    ["Eigenvalue", "The factor $\\lambda$ by which an eigenvector is stretched. A negative one turns it around."],
  ],
  "eigenvectors/finding": [
    ["Characteristic equation", "$\\det(A - \\lambda I) = 0$. Its solutions are the eigenvalues."],
    ["Trace", "The sum of the main diagonal, equal to the sum of the eigenvalues."],
  ],
  "eigenvectors/diagonalization": [
    ["Diagonal matrix", "A matrix with numbers only on the main diagonal."],
    ["Diagonalization", "$A = PDP^{-1}$, with eigenvectors in $P$ and eigenvalues in $D$."],
    ["Power iteration", "Multiplying again and again to find the strongest eigenvector."],
  ],
  "eigenvectors/symmetric": [
    ["Symmetric matrix", "$S = S^T$, the same on both sides of the diagonal."],
    ["Positive definite", "Symmetric, with all eigenvalues above 0."],
    ["Covariance matrix", "A symmetric table that says how columns of data vary together."],
  ],
  "svd/layers": [
    ["Outer product", "$u v^T$, a column times a row. It gives a table of rank 1."],
    ["Layer", "One table of rank 1 in a sum."],
  ],
  "svd/circle": [
    ["Singular value decomposition", "$A = U \\Sigma V^T$: turn, stretch, turn."],
    ["Singular value", "$\\sigma$, a stretch. It is never negative, and its square is an eigenvalue of $A^T A$."],
    ["Singular vectors", "The perpendicular directions in $V$ before the movement, and in $U$ after it."],
  ],
  "svd/keeping": [
    ["Low-rank approximation", "The sum of the first $k$ layers, the closest table with rank $k$."],
    ["Frobenius norm", "The root of the sum of all squared numbers in a matrix."],
  ],
  "svd/data": [
    ["Centering", "Taking the mean of each column away."],
    ["Principal direction", "The direction in which the data spread the most."],
    ["PCA", "Principal component analysis: describing data with its principal directions."],
  ],
  "null-space/vanish": [
    ["Null space", "All vectors $x$ with $Ax = 0$."],
    ["Kernel", "Another name for the null space."],
  ],
  "null-space/rank-nullity": [
    ["Nullity", "The dimension of the null space, the number of free variables."],
    ["Rank-nullity theorem", "Rank plus nullity is the number of columns."],
  ],
  "null-space/all-solutions": [
    ["Particular solution", "One solution $p$ of $Ax = b$, whichever you find first."],
    ["Minimum-norm solution", "The solution that is nearest to the origin."],
  ],
  "gram-schmidt/two": [
    ["Orthogonalize", "To make vectors perpendicular without changing their span."],
    ["Rest", "What is left of a vector without its shadow."],
  ],
  "gram-schmidt/three": [
    ["Gram-Schmidt process", "Going through the vectors one by one, taking all earlier shadows away, and scaling to length 1."],
    ["Modified Gram-Schmidt", "The same with better protection against rounding errors."],
  ],
  "gram-schmidt/qr": [
    ["QR decomposition", "$A = QR$, with orthonormal columns in $Q$ and an upper triangular $R$."],
    ["Upper triangular", "Only zeros below the main diagonal."],
  ],
  "similar-matrices/basis": [
    ["Change of basis", "Translating the coordinates of the same vector from one basis to another."],
    ["Change-of-basis matrix", "$P$, with the new basis vectors as columns."],
  ],
  "similar-matrices/movement": [
    ["Conjugation", "The step from $A$ to $P^{-1} A P$."],
  ],
  "similar-matrices/stays": [
    ["Similar matrices", "$B = P^{-1} A P$: the same movement in two bases."],
    ["Invariant", "Something that stays the same in every basis, such as the trace."],
  ],
  "similar-matrices/equivalent": [
    ["Equivalent matrices", "$B = T^{-1} A S$: the same map between two spaces, with new bases for inputs and outputs."],
    ["Row equivalent", "A narrower idea: matrices that row operations turn into each other."],
  ],
};
