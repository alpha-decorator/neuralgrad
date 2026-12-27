/** The terms of each math topic, for the list at its end. The key is lesson/topic. */
export const terms: Record<string, [term: string, meaning: string][] | undefined> = {
  "functions/what": [
    ["Function", "A rule that gives exactly one output for each input."],
    ["Input and output", "What you put in, $x$, and what comes out, $f(x)$."],
    ["Graph", "All the points $(x, f(x))$ in one picture."],
    ["Composition", "One function after another, as in $g(f(x))$. The inner one goes first."],
  ],
  "functions/types": [
    ["Linear function", "$f(x) = mx + b$. Its graph is a straight line."],
    ["Slope", "How much the output changes when the input grows by 1."],
    ["Intercept", "The output at $x = 0$."],
    ["Polynomial", "Powers of $x$, multiplied by numbers and added."],
    ["Step function", "A function that stays flat and then jumps."],
  ],
  "functions/powers": [
    ["Exponential function", "$f(n) = a \\cdot b^n$. Each step multiplies by the same factor."],
    ["Base", "The number that is multiplied again and again."],
    ["Exponent", "How many times the base appears as a factor."],
    ["$e$", "About 2.718, the base of growth that happens at every moment."],
  ],
  "functions/logs": [
    ["Logarithm", "The exponent that you need: $\\log_b y = x$ means $b^x = y$."],
    ["Natural logarithm", "$\\ln$, the logarithm with base $e$."],
    ["Log scale", "A scale on which equal distances mean equal factors."],
  ],
  "sets-and-sums/sets": [
    ["Set", "A collection of different things, written in braces."],
    ["Element", "One thing in a set: $3 \\in S$."],
    ["Subset", "A set whose elements are all in another set: $A \\subseteq B$."],
    ["Difference", "$A \\setminus B$, what is in $A$ but not in $B$."],
    ["Empty set", "$\\emptyset$, the set without elements."],
  ],
  "sets-and-sums/overlap": [
    ["Union", "$A \\cup B$, everything that is in at least one of the two."],
    ["Intersection", "$A \\cap B$, everything that is in both."],
    ["Disjoint", "Two sets without a common element."],
    ["Jaccard similarity", "The size of the intersection divided by the size of the union."],
  ],
  "sets-and-sums/sigma": [
    ["Index", "The counter, often $i$. It also numbers the values, as in $x_i$."],
    ["Limits", "The first and the last value of the index. Both are included."],
    ["Term", "One of the values that are added."],
  ],
  "sets-and-sums/mean": [
    ["Mean", "The sum of the values divided by their number."],
    ["Mean squared error", "The mean of the squared differences between true and predicted values."],
    ["Weighted sum", "$\\sum w_i x_i$, a sum in which each value has its own factor."],
  ],
  "coordinates/points": [
    ["Origin", "The point $(0, 0)$, where the axes cross."],
    ["Axis", "A number line that measures one direction."],
    ["Coordinates", "The numbers that give the position of a point, in a fixed order."],
    ["Quadrant", "One of the four parts into which the axes cut the plane."],
  ],
  "coordinates/distance": [
    ["Theorem of Pythagoras", "In a right triangle, the squares of the two short sides add up to the square of the long one."],
    ["Euclidean distance", "The length of the straight line between two points."],
  ],
  "coordinates/circle": [
    ["Unit circle", "The circle with radius 1 around the origin."],
    ["Cosine", "The way across, for a point on the unit circle."],
    ["Sine", "The way up, for a point on the unit circle."],
    ["Tangent", "The way up divided by the way across, which is a slope."],
    ["Hypotenuse", "The longest side of a right triangle, opposite the right angle."],
  ],
  "coordinates/waves": [
    ["Radian", "A unit for angles: the way along the unit circle. Once around is $2\\pi$."],
    ["Amplitude", "How far a wave goes up and down from its middle."],
    ["Frequency", "How many waves fit into a certain time."],
    ["Period", "How long one wave takes."],
  ],
  "counting/rule": [
    ["Multiplication rule", "The options of choices one after another are multiplied."],
    ["Tree diagram", "A picture in which each choice splits into branches. Each path is one result."],
  ],
  "counting/order": [
    ["Permutation", "A choice in which the order matters."],
    ["Factorial", "$n! = n \\cdot (n - 1) \\cdot \\ldots \\cdot 1$, the number of orders of $n$ things. $0! = 1$."],
  ],
  "counting/groups": [
    ["Combination", "A choice in which the order doesn’t matter."],
    ["$\\binom{n}{k}$", "“n choose k”, the number of groups of $k$ out of $n$."],
  ],
  "derivatives/rate": [
    ["Average rate of change", "The change of the output divided by the change of the input, between two points."],
    ["Derivative", "The slope of a function at one point."],
    ["Limit", "The value that a result approaches."],
    ["Tangent line", "The straight line that has the same slope as the curve at one point."],
  ],
  "derivatives/function": [
    ["$f'(x)$ and $\\frac{dy}{dx}$", "Two ways to write the derivative."],
    ["Sign of the slope", "Positive where the function climbs, negative where it falls."],
  ],
  "derivatives/rules": [
    ["Power rule", "$x^n$ becomes $n x^{n-1}$."],
    ["Sum rule", "The derivative of a sum is the sum of the derivatives."],
    ["Product rule", "$(uv)' = u'v + uv'$."],
  ],
  "derivatives/lowest": [
    ["Maximum and minimum", "The highest and the lowest point of a curve, at least among its neighbors."],
    ["Gradient descent", "Going down step by step, against the slope."],
    ["Learning rate", "The number that sets the size of each step."],
  ],
  "integrals/pieces": [
    ["Integral", "What the sum of height times width approaches when the pieces become very thin."],
    ["Limits of integration", "$a$ and $b$, where the adding starts and ends."],
    ["Riemann sum", "The sum of finitely many rectangles, before the limit."],
  ],
  "integrals/area": [
    ["Signed area", "Area that counts as negative below the axis."],
    ["Trapezoidal rule", "Adding up trapezoids between known points of a curve."],
    ["Density", "A curve whose area over a range is the probability of that range."],
  ],
  "integrals/undo": [
    ["Antiderivative", "A function $F$ whose derivative is $f$."],
    ["Fundamental theorem of calculus", "$\\int_a^b f(x) \\, dx = F(b) - F(a)$."],
  ],
  "vectors/arrow": [
    ["Vector", "A quantity with a size and a direction, written as a list of numbers."],
    ["Component", "One of the numbers of a vector."],
    ["Norm", "The length of a vector, $|v|$."],
  ],
  "vectors/add": [
    ["Vector addition", "Adding component by component. As arrows: one walk after the other."],
    ["Difference", "$u - v$, the way from the tip of $v$ to the tip of $u$."],
  ],
  "vectors/scale": [
    ["Scalar", "A plain number that multiplies a vector."],
    ["Zero vector", "The vector with only zeros. It has no direction."],
    ["Linear combination", "A sum of scaled vectors, $s \\cdot a + t \\cdot b$."],
    ["Unit vector", "A vector of length 1."],
  ],
  "vectors/rows": [
    ["$\\mathbb{R}^n$", "The set of all vectors with $n$ real numbers."],
    ["Centroid", "The mean of several vectors."],
  ],
  "matrices/table": [
    ["Matrix", "Numbers in rows and columns."],
    ["Shape", "The number of rows and columns, as in $4 \\times 3$. Rows come first."],
    ["Entry", "One number of a matrix. $C_{2,3}$ is in row 2 and column 3."],
    ["Transpose", "$A^T$, the matrix with rows and columns exchanged."],
  ],
  "matrices/product": [
    ["Dot product", "Two lists, multiplied in pairs and added."],
    ["Matrix product", "Each entry is the dot product of a row on the left and a column on the right."],
    ["Shape rule", "$(m \\times n)(n \\times p)$ gives $m \\times p$. The inner numbers must match."],
  ],
  "matrices/determinant": [
    ["Determinant", "$ad - bc$ for a $2 \\times 2$ matrix: the factor by which it changes areas."],
    ["Main diagonal", "The entries from top left to bottom right."],
    ["Singular matrix", "A square matrix with the determinant 0. It can’t be undone."],
  ],
  "matrices/inverse": [
    ["Identity matrix", "$I$, with ones on the main diagonal and zeros elsewhere. It changes nothing."],
    ["Inverse matrix", "$A^{-1}$, the matrix that undoes $A$."],
  ],
};
