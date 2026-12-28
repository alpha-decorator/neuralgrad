import type { Args } from "./args.ts";

/** The functions that each topic of the NumPy Deep dive introduces, with their parameters. `a` is any array. */
export const args: Args = {
  "dimensions/film": [
    ["np.load(file, mmap_mode=None, allow_pickle=False)", "Reads an array from a .npy file, with its shape and its type.", ["file", "The name of the file."], ["mmap_mode", "`\"r\"` leaves a huge file on the disk, and reads only the parts that you use."], ["allow_pickle", "`True` also reads ordinary Python objects. Leave it at False for files from strangers, because such a file can run code."]],
    ["np.save(file, arr)", "Writes one array into a .npy file.", ["file", "The name of the file."], ["arr", "The array."]],
  ],
  "dimensions/axes": [["a.mean(axis=None) · a.max(axis=None) · a.sum(axis=None)", "You know these. The axis may also be a tuple.", ["axis", "One number, a negative number that counts from the end, or a tuple of several axes. All of them disappear."]]],
  "dimensions/moving": [
    ["np.expand_dims(a, axis)", "Adds a dimension of size 1, as None in the brackets does.", ["axis", "Where the new dimension stands in the result."]],
    ["np.moveaxis(a, source, destination)", "Takes one axis out, and puts it in another place. The others keep their order.", ["source", "Where the axis is now."], ["destination", "Where it should be in the result."]],
    ["np.swapaxes(a, axis1, axis2)", "Exchanges two axes.", ["axis1, axis2", "The two axes."]],
  ],
  "dimensions/rule": [
    ["np.broadcast_shapes(*args)", "Works out the shape of the result, without calculating anything. Shapes that don’t fit give an error.", ["*args", "Two or more shapes, each as a tuple. The star means that you may give as many as you like."]],
    ["np.median(a, axis=None, keepdims=False)", "You know it already. Here it leaves two axes out at once.", ["axis", "One axis, or a tuple of axes."], ["keepdims", "`True` keeps them with a size of 1, so that the result fits the original."]],
  ],
  "dimensions/check": [["np.linspace(start, stop, num=50)", "Evenly spaced numbers, with both ends included. You will need it for the weights.", ["num", "How many."]], ["a.std(axis=None)", "The standard deviation also takes a tuple of axes.", ["axis", "The axes that disappear."]]],
  "memory/bytes": [["np.arange(start, stop, step=1, dtype=None)", "Counts in fixed steps, as before.", ["dtype", "The type of the numbers, such as `np.int16`. Without it: ordinary whole numbers."]], ["a.nbytes · a.itemsize · a.strides", "Not functions, but attributes, so they have no brackets: the bytes of the whole array, the bytes of one value, and the jumps in bytes."]],
  "memory/place": [["np.add(x1, x2, out=None)", "The function behind the plus sign. Every operation has one: `np.subtract`, `np.multiply`, `np.divide`.", ["x1, x2", "The two inputs."], ["out", "An array for the result. Without it, NumPy makes a new one."]]],
  "memory/small": [
    ["np.iinfo(type)", "The limits of a type for whole numbers: `.min` and `.max`. For decimals, it is `np.finfo`.", ["type", "For example `np.uint8`."]],
    ["a.astype(dtype, copy=True)", "The values in another type.", ["dtype", "The new type."], ["copy", "`False` returns the same array if it already has this type."]],
  ],
  "memory/speed": [["np.allclose(a, b, rtol=0.00001, atol=0.00000001)", "True, if two arrays are equal except for tiny differences, as rounding leaves them.", ["a, b", "The two arrays."], ["rtol", "The allowed difference as a share of the value."], ["atol", "The allowed difference as a fixed number. It matters for values near 0."]], ["np.cumsum(a, axis=None)", "The running total: each value plus everything before it.", ["axis", "The direction in which to add up. Without it, the array is read as one long row."]]],
  "memory/windows": [["sliding_window_view(x, window_shape, axis=None)", "A view of every window, without copying. It has to be imported from `numpy.lib.stride_tricks`.", ["x", "The array."], ["window_shape", "The size of the window: a number, or a tuple with one size for each axis."], ["axis", "The axes along which the window slides. Without it: all of them."]]],
  "finding/where": [
    ["np.unravel_index(indices, shape)", "Turns a position in the long row into a row and a column.", ["indices", "One position, or an array of positions."], ["shape", "The shape of the grid."]],
    ["np.argwhere(a)", "The places of all the True values, one row for each.", ["a", "Usually a mask."]],
    ["np.nonzero(a)", "The same places as separate lists, one for each dimension. They can be used as an index at once.", ["a", "Usually a mask."]],
  ],
  "finding/pairs": [["np.ix_(*args)", "Turns lists of positions into an index for the whole block, where every row meets every column.", ["*args", "One list for each dimension."]]],
  "finding/sorting": [
    ["np.sort(a, axis=-1, kind=None)", "A sorted copy. `a.sort()` sorts the array itself.", ["axis", "The direction. −1 is the last axis, so each row is sorted."], ["kind", "The method. `\"stable\"` keeps equal values in their old order."]],
    ["np.take_along_axis(arr, indices, axis)", "Applies an order from argsort to a grid, row by row.", ["arr", "The grid."], ["indices", "The order, with the same number of dimensions."], ["axis", "The axis of the argsort."]],
    ["np.partition(a, kth)", "Only half sorted, and faster for large arrays: the value at position kth is in its right place, with smaller ones before it and larger ones after it.", ["kth", "The position. −3 puts the three largest at the end."]],
  ],
  "finding/counting": [
    ["np.unique(a, return_index=False, return_inverse=False, return_counts=False)", "Each value once, sorted.", ["return_index", "`True` also gives the first position of each value."], ["return_inverse", "`True` also gives, for each element, the number of its value. This turns names into numbers."], ["return_counts", "`True` also gives how often each value occurs."]],
    ["np.bincount(x, weights=None, minlength=0)", "Counts how often 0, 1, 2 and so on occur.", ["x", "Whole numbers from 0 up, in one dimension."], ["weights", "One number for each element. Then these are added up, instead of counting."], ["minlength", "The least number of results, so that groups at the end aren’t missing."]],
    ["np.maximum(x1, x2) · np.minimum(x1, x2)", "The larger or the smaller of two values, position by position. Don’t confuse it with `a.max()`, which gives the largest of all.", ["x1, x2", "Two arrays, or an array and a number."]],
  ],
  "finding/bins": [
    ["np.histogram(a, bins=10, range=None, density=None)", "Counts how many values fall into each bin. It returns the counts and the edges.", ["bins", "How many bins of equal width, or a list of the edges."], ["range", "The lowest and the highest edge, if bins is a number."], ["density", "`True` scales the result, so that the whole area is 1."]],
    ["np.digitize(x, bins, right=False)", "The number of the bin for each value.", ["x", "The values."], ["bins", "The limits, in ascending order."], ["right", "`True` counts a value that lies exactly on a limit as below it."]],
    ["np.clip(a, a_min, a_max)", "Pulls values that are too small or too large to the limit.", ["a_min, a_max", "The two limits."]],
    ["np.percentile(a, q, axis=None)", "The value below which q percent of the data lie. `np.quantile` is the same with q from 0 to 1.", ["q", "A percentage from 0 to 100, or a list of them."], ["axis", "The axis that disappears."]],
  ],
  "simulation/distributions": [
    ["rng.poisson(lam=1.0, size=None)", "Counts of things that arrive at random times.", ["lam", "The average count, written λ and said “lambda”."], ["size", "How many, or a shape."]],
    ["rng.binomial(n, p, size=None)", "The number of successes in n attempts.", ["n", "How many attempts."], ["p", "The probability of a success in each."], ["size", "How many, or a shape."]],
    ["rng.normal(loc=0.0, scale=1.0, size=None)", "Measuring errors: many small influences added up.", ["loc", "The mean, μ."], ["scale", "The standard deviation, σ."], ["size", "How many, or a shape."]],
    ["rng.uniform(low=0.0, high=1.0, size=None)", "Every value in a range is equally likely.", ["low, high", "The range. The upper end is not included."], ["size", "How many, or a shape."]],
    ["rng.exponential(scale=1.0, size=None)", "Waiting times until the next arrival.", ["scale", "The average waiting time."], ["size", "How many, or a shape."]],
  ],
  "simulation/sampling": [
    ["rng.choice(a, size=None, replace=True, p=None, axis=0)", "Draws from the data.", ["a", "An array. A number n means the positions 0 to n − 1."], ["size", "How many, or a shape."], ["replace", "`True` puts each value back, so it can come again. `False` doesn’t."], ["p", "The probability of each value. They have to add up to 1. Without it, all are equally likely."], ["axis", "What to draw from a grid: 0 draws whole rows."]],
    ["rng.permutation(x, axis=0)", "A shuffled copy. The rows of a grid stay together.", ["x", "An array, or a number n."], ["axis", "The axis whose order changes."]],
    ["rng.shuffle(x, axis=0)", "Shuffles the array itself, and returns None.", ["x", "The array."], ["axis", "The axis whose order changes."]],
    ["rng.permuted(x, axis=None)", "Shuffles each row for itself, with `axis=1`.", ["axis", "The axis along which each line is shuffled. Without it, all the values are mixed."]],
  ],
  "simulation/average": [["np.ceil(x) · np.floor(x)", "Rounds up, or rounds down. The result is still a decimal number, so add int().", ["x", "A number or an array."]]],
  "simulation/streams": [["rng.spawn(n_children)", "Makes several independent generators from one, for programs that run side by side.", ["n_children", "How many."]]],
  "linear-algebra/product": [["np.matmul(x1, x2)", "The function behind the @ sign.", ["x1, x2", "The two arrays."]]],
  "linear-algebra/einsum": [["np.einsum(subscripts, *operands, optimize=False)", "Multiplies and adds up as the letters say.", ["subscripts", "The letters: one group for each array, separated by commas, and after the arrow the axes that stay."], ["*operands", "The arrays, in the same order."], ["optimize", "`True` looks for a good order first. This pays off with three or more arrays."]]],
  "linear-algebra/solve": [
    ["np.linalg.solve(a, b)", "Finds x in a @ x = b.", ["a", "A square matrix, or a pile of them."], ["b", "The right side."]],
    ["np.linalg.inv(a) · np.linalg.det(a) · np.linalg.cond(a)", "The inverse, which undoes the matrix, the determinant, which is 0 for a singular matrix, and the condition number.", ["a", "A square matrix."]],
  ],
  "linear-algebra/lstsq": [["np.linalg.lstsq(a, b, rcond=None)", "The x with the smallest squared errors. It returns four things: the solution, the sum of the squared errors (empty if the line can go through every point), the rank, and the singular values.", ["a", "One row for each measurement, one column for each unknown."], ["b", "The measurements. With several columns, each gets a solution of its own."], ["rcond", "Below which share of the largest singular value a direction counts as 0. The default is a good choice."]]],
  "linear-algebra/eigen": [
    ["np.cov(m, rowvar=True, ddof=None)", "The covariance matrix.", ["m", "The data."], ["rowvar", "`True` takes each row for a variable. In our tables, the variables are the columns, so say False."], ["ddof", "Without it, NumPy divides by n − 1. With 0, it divides by n."]],
    ["np.linalg.eigh(a)", "The eigenvalues and eigenvectors of a symmetric matrix, in ascending order. The vectors are the columns.", ["a", "A symmetric matrix. For any other, the result is wrong, and there is no warning."]],
    ["np.linalg.eigvalsh(a)", "Only the eigenvalues.", ["a", "A symmetric matrix."]],
    ["np.linalg.eig(a)", "The same for any square matrix. The order isn’t fixed, and the results can be complex numbers.", ["a", "A square matrix."]],
  ],
  "linear-algebra/svd": [["np.linalg.svd(a, full_matrices=True, compute_uv=True)", "Takes a matrix apart. It returns U, the strengths s in descending order, and V, already transposed.", ["a", "Any matrix, or a pile of them."], ["full_matrices", "`False` leaves out the columns that you never need. This is almost always what you want."], ["compute_uv", "`False` returns only the strengths."]]],
  "linear-algebra/check": [
    ["np.linalg.norm(x, ord=None, axis=None, keepdims=False)", "The length of a vector.", ["ord", "Which length. Without it, the ordinary one, L2. 1 adds up the absolute values, L1."], ["axis", "1 gives one length for each row."], ["keepdims", "`True` keeps this axis with a size of 1."]],
    ["np.linalg.matrix_power(a, n)", "A square matrix multiplied by itself n times.", ["a", "The matrix."], ["n", "How often. 0 gives the identity matrix."]],
    ["np.eye(N, M=None, k=0, dtype=float)", "Ones on the diagonal, and zeros elsewhere: the identity matrix.", ["N, M", "Rows and columns. Without M, the matrix is square."], ["k", "Which diagonal. 1 is the one above the main diagonal."], ["dtype", "The type of the values."]],
  ],
  "pipeline/collect": [["np.pad(array, pad_width, mode=\"constant\", constant_values=0)", "Puts a border around an array. Without a border, a window at the edge would leave the picture.", ["pad_width", "How wide the border is. Pairs such as `((1, 0), (2, 2))` say it for the beginning and the end of each axis."], ["mode", "What fills it. `\"edge\"` repeats the outermost values."], ["constant_values", "The value for `\"constant\"`."]]],
  "pipeline/read": [
    ["np.packbits(a, axis=None, bitorder=\"big\")", "Turns every 8 bits into a number from 0 to 255. `np.unpackbits` goes back.", ["a", "Zeros and ones, or a mask."], ["axis", "The direction in which the bits are read."], ["bitorder", "`\"big\"`: the first bit counts 128. `\"little\"`: it counts 1."]],
    ["bytes(numbers)", "Makes a row of bytes from numbers between 0 and 255. It belongs to Python. An array must have the type uint8, as it comes from packbits."],
    ["data.decode(encoding=\"utf-8\")", "Turns bytes into text.", ["encoding", "The table that says which number is which letter. `\"ascii\"` has the English letters, digits and signs."]],
  ],
  "deep-practice/moderate": [
    ["a.any(axis=None) · a.all(axis=None)", "True, if at least one value is True, or if all of them are.", ["axis", "The axis that disappears. 1 gives one answer for each row."]],
    ["np.maximum.accumulate(a, axis=0)", "The largest value so far, at each position. Every such function has an `accumulate`.", ["axis", "The direction."]],
    ["np.diff(a, n=1, axis=-1)", "The differences between neighbors.", ["n", "How often to take differences."], ["axis", "The direction."]],
    ["np.tril(m, k=0) · np.triu(m, k=0)", "Keeps the lower or the upper triangle of a matrix. The rest becomes 0, or False.", ["k", "Which diagonal is the border. −1 lies below the main one."]],
    ["a.item()", "Turns an array with a single value into an ordinary number."],
  ],
  "deep-practice/hard": [
    ["a.var(axis=None, ddof=0)", "The variance, the square of the standard deviation.", ["axis", "The axis that disappears."], ["ddof", "0 divides by n, and 1 by n − 1."]],
    ["np.sin(x) · np.cos(x) · np.log(x)", "Sine and cosine of an angle in radians, and the natural logarithm.", ["x", "A number or an array."]],
    ["a.cumsum(axis=None)", "The running total, as a method.", ["axis", "The direction."]],
  ],
  "deep-practice/really-hard": [
    ["a.prod(axis=None)", "Multiplies the values, as sum adds them.", ["axis", "The axis that disappears."]],
    ["np.diag(v)", "Makes a matrix with these values on its diagonal. From a matrix, it takes the diagonal out.", ["v", "A row of values, or a matrix."]],
    ["np.sign(x)", "1 for positive numbers, −1 for negative ones, and 0 for 0.", ["x", "A number or an array."]],
  ],
};
