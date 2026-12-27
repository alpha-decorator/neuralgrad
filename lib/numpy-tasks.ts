/** The exercises of the NumPy lessons. `cases` are the inputs of the eight test cases: four public, then four private.
    What they give is in numpy-wants.ts, worked out from the solutions by `npm run wants -- numpy`. Run it after changing a case, and read the result. */
import type { Snippet, Task } from "./python-code.ts";
import type { Slip } from "./python-slips.ts";
import { signal, stream } from "./signal.ts";
import { wants } from "./numpy-wants.ts";

type Raw = { file?: string; title: string; level?: Task["level"]; text: string; hint: string; def: string; body: string; cases: string[]; slips: Slip[]; /** Lines below the function. By default the first case is printed. */ post?: string; files?: Snippet["files"]; view?: boolean };
/** A( is short for np.array( in the cases. */
const long = (s: string) => s.replace(/\bA\(/g, "np.array(");
const LOAD = `signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)`;

const raw: Record<string, Raw> = {
  /* Arrays */
  npScale: { title: "A test pattern", text: "Before a camera is trusted, it photographs a strip of known shades. Write `strip(n)`. It returns an array of `n` evenly spaced shades from 0 to 63, with both ends included.", hint: "np.linspace(start, stop, count) includes both ends.",
    def: "def strip(n):", body: "    return np.linspace(0, 63, n)", cases: ["4", "2", "10", "7", "8", "1", "22", "64"], slips: [
      ["np.linspace(0, 63, n)", "np.linspace(0, 64, n)", "Your strip ends at 64. Six bits hold 64 different shades, but counting starts at 0, so the brightest is 63."],
      ["np.linspace(0, 63, n)", "np.arange(0, 63, 63 / n)", "arange stops before its end, so the shade 63 is missing. linspace includes both ends."],
      ["np.linspace(0, 63, n)", "np.arange(n)", "That counts 0, 1, 2 and so on. The shades should be spread evenly from 0 to 63."],
    ] },
  npDescribe: { title: "Describe the data", text: "The first thing to do with unknown data is to describe it. Write `describe(a)` for a two-dimensional array. It returns a tuple: the number of rows, the number of columns, and the number of values in all.", hint: "a.shape is a tuple with rows and columns, and a.size is the number of values.",
    def: "def describe(a):", body: "    rows, columns = a.shape\n    return rows, columns, a.size", cases: ["A([[1, 2, 3], [4, 5, 6]])", "np.zeros((36, 48))", "A([[7]])", "np.ones((5, 1))", "np.ones((1, 5))", "np.zeros((0, 3))", "np.zeros((200, 200))", "np.arange(12).reshape(4, 3)"], slips: [
      ["rows, columns, a.size", "columns, rows, a.size", "Rows and columns are swapped. NumPy always gives the rows first."],
      ["rows, columns, a.size", "rows, columns, len(a)", "len(a) counts only the first dimension, which is the rows. a.size counts every value."],
      ["rows, columns, a.size", "rows, columns, rows + columns", "A grid of 2 rows and 3 columns holds 2 times 3 values, not 2 plus 3."],
    ] },
  npBrighter: { title: "Brighter, without a loop", text: "Write `brighter(shades, by)`. `shades` is an ordinary Python list. Return a NumPy array in which every shade is larger by `by`.", hint: "First make an array with np.array(shades). Then add the number to the whole array.",
    def: "def brighter(shades, by):", body: "    return np.array(shades) + by", cases: ["[12, 15, 11], 10", "[0, 0, 0], 5", "[40, 20], -20", "[1.5, 2.5], 1", "[7], 0", "[], 10", "[[1, 2], [3, 4]], 100", "[63, 62, 61], 0.5"], slips: [
      ["np.array(shades) + by", "np.array(shades + [by])", "You attached the number to the list. Turn the list into an array first, and then add the number to the array."],
      ["np.array(shades) + by", "[s + by for s in shades]", "The numbers are right, but this is a Python list made with a loop. np.array(shades) + by gives an array, and needs no loop."],
      ["np.array(shades) + by", "np.array(shades) * by", "You multiplied. Making every shade larger by the same amount is an addition."],
    ] },
  npFrame: { title: "An empty picture", text: "Write `blank(rows, columns, shade)`. It returns an array with that many rows and columns in which every value is `shade`.", hint: "np.full takes the shape as one tuple, and then the value.",
    def: "def blank(rows, columns, shade):", body: "    return np.full((rows, columns), shade)", cases: ["2, 3, 63", "1, 4, 0", "3, 1, 7", "2, 2, 0.5", "4, 2, -1", "1, 1, 255", "3, 3, 1", "1, 2, 9"], slips: [
      ["np.full((rows, columns), shade)", "np.full((columns, rows), shade)", "Rows and columns are swapped. A shape names the rows first."],
      ["np.full((rows, columns), shade)", "np.zeros((rows, columns))", "The shape is right, but every value is 0. np.full fills an array with a value of your choice."],
      ["np.full((rows, columns), shade)", "np.full(rows * columns, shade)", "That is one long row. For a grid, give the shape as a tuple: (rows, columns)."],
    ] },
  npExtremes: { title: "The range of the signal", level: "Moderate", text: "Write `extremes(a)`. It returns the smallest value, the largest value and the difference between them, as a tuple. The program then uses it on the signal. Look closely at the first number it prints.", hint: "a.min() and a.max() search the whole array, whatever its shape.", files: { "signal.csv": signal },
    def: "def extremes(a):", body: "    low, high = a.min(), a.max()\n    return low, high, high - low", post: `${LOAD}\nprint(extremes(signal))`, cases: ["A([3, 9, 4])", "A([[5, 1], [8, 2]])", "A([7])", "A([-4, -9])", "A([0.5, 0.25])", "np.zeros((3, 3))", "A([[1, 2, 3], [-6, 0, 6]])", "A([63, 0, 63])"], slips: [
      ["high - low", "low - high", "The difference is upside down. Take the smallest away from the largest."],
      ["low, high = a.min(), a.max()", "low, high = a.ravel()[0], a.ravel()[-1]", "Those are the first and the last value. They are the extremes only if the data happens to be sorted."],
      ["low, high = a.min(), a.max()", "low, high = 0, a.max()", "You assumed that the smallest value is 0. Measure it. Real data often holds something you didn’t expect."],
    ] },

  /* Selecting */
  npColumn: { title: "One column", text: "Write `column(picture, c)`. It returns column `c` of a two-dimensional array, from top to bottom.", hint: "A colon alone means all of them. The rows come first, and then the column.",
    def: "def column(picture, c):", body: "    return picture[:, c]", cases: ["A([[1, 2, 3], [4, 5, 6]]), 1", "A([[1, 2, 3], [4, 5, 6]]), 0", "A([[1, 2, 3], [4, 5, 6]]), -1", "A([[7], [8], [9]]), 0", "A([[5, 6]]), 1", "np.arange(20).reshape(5, 4), 2", "np.arange(9).reshape(3, 3), 2", "np.zeros((4, 4)), 3"], slips: [
      ["picture[:, c]", "picture[c]", "That is a row, because the first position always means the row. picture[:][c] does the same: the first part is only the whole picture again. For a column, write picture[:, c]."],
      ["picture[:, c]", "picture[:, c:c + 1]", "A slice keeps the dimension, so you got a narrow grid. A single number gives the plain column."],
    ] },
  npMiddle: { title: "Remove the border", text: "The outer pixels of a picture are often unreliable. Write `inner(picture)`. It returns the picture without its first and last row, and without its first and last column.", hint: "1:-1 means from the second to the one before the last. You need it twice.",
    def: "def inner(picture):", body: "    return picture[1:-1, 1:-1]", cases: ["np.arange(12).reshape(3, 4)", "np.arange(16).reshape(4, 4)", "np.arange(9).reshape(3, 3)", "np.arange(25).reshape(5, 5)", "np.arange(20).reshape(4, 5)", "np.arange(18).reshape(3, 6)", "np.arange(30).reshape(6, 5)", "np.arange(15).reshape(5, 3)"], slips: [
      ["picture[1:-1, 1:-1]", "picture[1:-1]", "Only the rows were cut. The columns need the same slice, after a comma."],
      ["picture[1:-1, 1:-1]", "picture[1:, 1:]", "The first row and column are gone, but the last ones are still there. End both slices at -1."],
      ["picture[1:-1, 1:-1]", "picture[1:-1][1:-1]", "Two pairs of brackets cut the rows twice. Put both slices into one pair: [rows, columns]."],
    ] },
  npLost: { title: "How much is missing?", text: "Write `lost(picture)`. Lost values are −1. Return how many percent of all values were lost.", hint: "picture == -1 gives True and False. True counts as 1, so the mean is the share that was lost.",
    def: "def lost(picture):", body: "    return (picture == -1).mean() * 100", cases: ["A([[5, -1], [3, 4]])", "A([1, 2, 3])", "A([-1, -1])", "A([-1, 0, 0, 0, -1])", "A([[-1, 2, 3], [4, -1, 6]])", "A([0, -2, 1, -1])", "np.zeros((3, 3))", "np.full((2, 5), -1)"], slips: [
      ["(picture == -1).mean() * 100", "(picture == -1).sum()", "That is the number of lost values. The question asks for the percentage of all values."],
      ["(picture == -1).mean() * 100", "(picture == -1).mean()", "That is the share, between 0 and 1. For percent, multiply it by 100."],
      ["picture == -1", "picture < 0", "You counted every negative value. Only −1 marks a lost value."],
      ["picture == -1", "picture != -1", "That is the share that arrived. != means different from."],
    ] },
  npClip: { title: "Keep it in range", text: "After a correction, some shades are below 0 or above 255. Write `limit(picture)`. It returns a new array in which everything below 0 is 0, and everything above 255 is 255. The original must stay as it was.", hint: "Make a copy first. Then use two masks: result[result < 0] = 0, and the same for 255. np.clip does both in one step.",
    def: "def limit(picture):", body: "    result = picture.copy()\n    result[result < 0] = 0\n    result[result > 255] = 255\n    return result", cases: ["A([-5, 100, 300])", "A([[0, 255], [256, -1]])", "A([10, 20])", "A([-1, -2])", "A([1000])", "A([[-3, 7, 400]])", "(lambda a: (limit(a), a)[1])(A([-5, 300]))", "A([255, 254, 0, 1])"], slips: [
      ["picture.copy()", "picture", "The result is right, but the original changed too. result = picture is only a second name for the same array. Use .copy()."],
      ["    result[result < 0] = 0\n", "", "The large values are fine. Values below 0 are still there."],
      ["result[result > 255] = 255", "result = result[result <= 255]", "You removed the large values, so the array became shorter. Set them to 255 instead."],
      ["result[result > 255] = 255", "result[result > 255] = 0", "Values that are too bright became black. They should become 255, the brightest shade."],
    ] },
  npThin: { title: "A preview", text: "On a slow connection, a small preview comes first. Write `preview(picture)`. It returns every second row and every second column, starting with the first.", hint: "The third part of a slice is the step: ::2 takes every second item.",
    def: "def preview(picture):", body: "    return picture[::2, ::2]", cases: ["np.arange(16).reshape(4, 4)", "np.arange(15).reshape(3, 5)", "A([[1, 2], [3, 4]])", "A([[9]])", "np.arange(6).reshape(1, 6)", "np.arange(5).reshape(5, 1)", "np.arange(36).reshape(6, 6)", "np.arange(14).reshape(2, 7)"], slips: [
      ["picture[::2, ::2]", "picture[::2]", "The rows are thinned, and the columns are not. Add the same slice after a comma."],
      ["picture[::2, ::2]", "picture[1::2, 1::2]", "You started with the second row and column. Leave the start out, and the slice begins at 0."],
      ["picture[::2, ::2]", "picture[:2, :2]", "One colon means “up to 2”. For every second item, the 2 is the step, after two colons."],
    ] },
  npRepair: { title: "Fill the gaps", level: "Moderate", text: "Write `repair(row)` for one line of the signal. Every lost value, −1, is replaced by the mean of the values in that line that did arrive. All other values stay the same. If nothing arrived, return a line of zeros.", hint: "Make a mask: good = row != -1. If not good.any(), return zeros. Otherwise use np.where(good, row, row[good].mean()).",
    def: "def repair(row):", body: "    good = row != -1\n    if not good.any():\n        return np.zeros(len(row))\n    return np.where(good, row, row[good].mean())", cases: ["A([10, -1, 20])", "A([4, 4, 4])", "A([-1, 6])", "A([-1, -1, 9, 3])", "A([-1, -1])", "A([0, -1, 0])", "A([1, 2, -1, 6])", "A([5])"], slips: [
      ["row[good].mean()", "row.mean()", "The −1 values were counted in the mean and pulled it down. Take the mean of row[good] only."],
      ["row[good].mean()", "0", "The gaps are now 0, which means black. They should get the mean of the values that arrived."],
      ["np.where(good, row, row[good].mean())", "np.where(good, row[good].mean(), row)", "The last two parts are swapped. np.where takes the first where the mask is True, and the second elsewhere."],
      ["    if not good.any():\n        return np.zeros(len(row))\n", "", "It works, except for a line in which nothing arrived. The mean of nothing is nan. Deal with that case first."],
    ] },

  /* Math without loops */
  npContrast: { title: "Use the full range", text: "A dull picture uses only a few of the shades. Write `stretch(picture)`. It moves and scales the values so that the smallest becomes 0 and the largest becomes 255. The largest and the smallest are never equal here.", hint: "Take away the minimum, divide by the range, and multiply by 255.",
    def: "def stretch(picture):", body: "    low, high = picture.min(), picture.max()\n    return (picture - low) / (high - low) * 255", cases: ["A([10, 20, 30])", "A([0, 255])", "A([[1, 2], [3, 5]])", "A([-1, 1])", "A([100, 101])", "A([0, 63, 21])", "A([5, 0])", "A([[0.5], [1.5], [0.75]])"], slips: [
      ["(picture - low) / (high - low) * 255", "picture / high * 255", "The largest is right, but the smallest isn’t 0. Take the minimum away first, and divide by the range."],
      ["(picture - low) / (high - low) * 255", "picture - low / (high - low) * 255", "The brackets around picture - low are missing, so the division comes first."],
      ["(picture - low) / (high - low) * 255", "(picture - low) / (high - low)", "Your values run from 0 to 1. Multiply by 255 for the shades of a picture."],
      ["(picture - low) / (high - low) * 255", "(picture - low) / high * 255", "After the minimum is taken away, the largest value is high − low. Divide by that."],
    ] },
  npError: { title: "How far apart?", text: "Write `mse(predicted, actual)`, the **mean squared error**: take the differences, square them, and return their mean. It is the most common measure of how wrong a regression is.".replace(/\*\*/g, ""), hint: "Three operations on whole arrays: subtract, ** 2, and .mean().",
    def: "def mse(predicted, actual):", body: "    return ((predicted - actual) ** 2).mean()", cases: ["A([3, 5]), A([1, 5])", "A([2, 2]), A([2, 2])", "A([1.0, 2.0, 3.0]), A([2.0, 2.0, 5.0])", "A([0, 0]), A([3, 4])", "A([4, 1]), A([1, 4])", "A([10]), A([7])", "A([0.5, 0.5]), A([0, 1])", "A([-1, -2, -3]), A([1, 2, 3])"], slips: [
      ["((predicted - actual) ** 2).mean()", "(predicted - actual).mean() ** 2", "You squared the mean, so errors in opposite directions cancelled out. Square each difference first."],
      ["((predicted - actual) ** 2).mean()", "((predicted - actual) ** 2).sum()", "That is the sum of the squares. Its mean doesn’t grow just because there is more data."],
      ["((predicted - actual) ** 2).mean()", "np.abs(predicted - actual).mean()", "That is the mean absolute error, which is also useful. This question asks for the squares."],
      ["((predicted - actual) ** 2).mean()", "((predicted - actual) * 2).mean()", "* 2 doubles. ** 2 squares."],
    ] },
  npRowMean: { title: "The mean of each line", text: "Write `line_means(picture)`. It returns one number for each row: the mean of that row.", hint: "The axis you name is the one that disappears. The columns should disappear, so it is axis=1.",
    def: "def line_means(picture):", body: "    return picture.mean(axis=1)", cases: ["A([[1, 2, 3], [4, 5, 6]])", "A([[10, 20], [30, 50]])", "A([[7]])", "np.zeros((3, 2))", "A([[1], [2], [3]])", "np.arange(16).reshape(4, 4)", "A([[-1, 1], [0, 5]])", "A([[2, 4, 9]])"], slips: [
      ["picture.mean(axis=1)", "picture.mean(axis=0)", "That is the mean of each column. axis=0 removes the rows, and axis=1 removes the columns."],
      ["picture.mean(axis=1)", "picture.mean()", "Without an axis, you get one mean for the whole picture. Add axis=1."],
      ["picture.mean(axis=1)", "picture.sum(axis=1)", "The axis is right, but this is the sum. Use mean."],
      ["picture.mean(axis=1)", "picture.mean(axis=1, keepdims=True)", "The numbers are right. keepdims=True keeps them in a column, and here a plain row of numbers is asked for."],
    ] },
  npBest: { title: "Which class wins?", text: "A classifier gives a score to every class. Each row is one picture, and each column is one class. Write `winners(scores)`. It returns the position of the highest score in each row.", hint: "argmax gives the position of the largest value. It takes an axis as well.",
    def: "def winners(scores):", body: "    return scores.argmax(axis=1)", cases: ["A([[0.1, 0.7, 0.2], [0.9, 0.05, 0.05]])", "A([[1, 2], [4, 3], [5, 6]])", "A([[3, 3, 1]])", "A([[-5, -1, -3]])", "A([[8], [9]])", "np.eye(4)", "A([[0, 9, 0, 0], [0, 0, 0, 9]])", "A([[2, 1], [2, 1], [1, 2]])"], slips: [
      ["scores.argmax(axis=1)", "scores.max(axis=1)", "Those are the highest scores. The question asks where they are. argmax gives the position."],
      ["scores.argmax(axis=1)", "scores.argmax(axis=0)", "That compares the pictures with each other. The classes are the columns, so use axis=1."],
      ["scores.argmax(axis=1)", "scores.argmin(axis=1)", "argmin finds the lowest score. The class with the highest one wins."],
    ] },
  npDrift: { title: "Remove the drift", level: "Moderate", text: "The receiver drifts, so every line is too bright by a different amount. The first four columns show empty sky and should be 0. Write `steady(picture)`. For each line, it takes the median of the first four values and subtracts it from the whole line. When it works, the stripes disappear.", hint: "np.median(picture[:, :4], axis=1, keepdims=True) has one value for each line, in a column. Subtract it from the picture.", files: { "signal.csv": signal }, view: true,
    def: "def steady(picture):", body: "    drift = np.median(picture[:, :4], axis=1, keepdims=True)\n    return picture - drift", post: `${LOAD}\nsignal[signal == -1] = 0\nshow(steady(signal) * 5)`, cases: ["A([[2, 2, 2, 2, 9], [5, 5, 5, 5, 6]])", "A([[0, 0, 0, 0, 7, 8]])", "A([[1, 1, 1, 0, 4], [3, 3, 3, 3, 3]])", "A([[4, 4, 4, 4], [1, 1, 1, 1]])", "A([[9, 9, 0, 9, 30, 9], [2, 2, 2, 2, 2, 5]])", "A([[1, 2, 3, 4, 10]])", "np.arange(18).reshape(3, 6)", "np.arange(25).reshape(5, 5)"], slips: [
      ["np.median(picture[:, :4], axis=1, keepdims=True)", "np.median(picture[:, :4])", "You subtracted one number from the whole picture. The drift differs from line to line, so add axis=1 and keepdims=True."],
      ["np.median(picture[:, :4], axis=1, keepdims=True)", "np.median(picture, axis=1, keepdims=True)", "You used the whole line, planet and all. Only the first four columns are known to be empty sky."],
      ["np.median(picture[:, :4], axis=1, keepdims=True)", "np.mean(picture[:, :4], axis=1, keepdims=True)", "The mean is pulled away by a single lost value. The median isn’t, which is why it is asked for."],
      ["np.median(picture[:, :4], axis=1, keepdims=True)", "np.median(picture[:4], axis=0, keepdims=True)", "Those are the first four lines. The sky is in the first four columns: [:, :4], with axis=1."],
    ] },

  /* Reshaping */
  npFold: { title: "Fold it into lines", text: "Write `fold(stream, width)`. `stream` is one long row of values. Return it as a grid with `width` columns. NumPy should work out the number of rows.", hint: "In reshape, one size may be -1. NumPy works it out.",
    def: "def fold(stream, width):", body: "    return stream.reshape(-1, width)", cases: ["np.arange(6), 3", "np.arange(6), 2", "np.arange(4), 4", "np.arange(3), 1", "np.arange(12), 6", "A([5, 1, 4, 1]), 2", "np.arange(20), 5", "A([0.5, 1.5]), 1"], slips: [
      ["stream.reshape(-1, width)", "stream.reshape(width, -1)", "The width ended up as the number of rows. Rows come first, so the width goes second."],
      ["stream.reshape(-1, width)", "stream.reshape(-1, width).T", "The transpose swaps rows and columns, so the lines now run downward. Leave it out."],
      ["stream.reshape(-1, width)", "stream", "This is still one long row. Use reshape with -1 for the rows, and width for the columns."],
    ] },
  npUnroll: { title: "Ready for a model", text: "Many models expect one row of numbers for each picture. Write `flatten(batch)`. `batch` has the shape (pictures, rows, columns). Return an array with one row for each picture.", hint: "Keep the first size, len(batch), and let -1 stand for the rest.",
    def: "def flatten(batch):", body: "    return batch.reshape(len(batch), -1)", cases: ["np.arange(8).reshape(2, 2, 2)", "np.arange(6).reshape(1, 2, 3)", "np.arange(6).reshape(3, 1, 2)", "np.arange(12).reshape(2, 3, 2)", "np.arange(4).reshape(4, 1, 1)", "np.arange(12).reshape(3, 2, 2)", "np.ones((2, 1, 5))", "np.arange(16).reshape(2, 2, 4)"], slips: [
      ["batch.reshape(len(batch), -1)", "batch.reshape(-1)", "Now all the pictures are in one row, and nobody knows where one ends. Keep the first dimension."],
      ["batch.reshape(len(batch), -1)", "batch.reshape(-1, len(batch))", "The two sizes are swapped. There should be one row for each picture."],
      ["batch.reshape(len(batch), -1)", "batch[0]", "That is only the first picture. Reshape the whole batch."],
    ] },
  npPairs: { title: "Shuffle in pairs", level: "Moderate", text: "Write `shuffle(x, y, seed)`. `x` holds the examples and `y` their answers. Make a generator with the seed, and one random order from it with `rng.permutation`. Return a tuple: `x` and `y`, both in this order.", hint: "rng = np.random.default_rng(seed), then order = rng.permutation(len(x)). An array can be indexed with a list of positions: x[order].",
    def: "def shuffle(x, y, seed):", body: "    rng = np.random.default_rng(seed)\n    order = rng.permutation(len(x))\n    return x[order], y[order]", cases: ["A([10, 20, 30, 40]), A([1, 2, 3, 4]), 7", "A([10, 20, 30, 40]), A([1, 2, 3, 4]), 8", "A([[1, 1], [2, 2], [3, 3]]), A([0, 1, 0]), 3", "A([5]), A([1]), 1", "np.arange(8), np.arange(8) * 10, 42", "np.arange(12).reshape(6, 2), A([1, 0, 1, 0, 1, 0]), 5", "A([0.5, 1.5, 2.5, 3.5, 4.5]), A([5, 4, 3, 2, 1]), 11", "np.arange(10), np.arange(10), 2026"], slips: [
      ["x[order], y[order]", "x[order], y", "The examples have a new order, and the answers the old one. Now almost every example has the answer of another."],
      ["x[order], y[order]", "rng.permutation(x), rng.permutation(y)", "You shuffled twice, so each array got an order of its own. The pairs are lost. Make one order, and use it for both."],
      ["default_rng(seed)", "default_rng(0)", "You typed a seed into the function. Use the one that is given, or the caller can’t choose it."],
      ["rng.permutation(len(x))", "np.arange(len(x))", "That is the old order, 0, 1, 2 and so on. rng.permutation mixes it."],
    ] },
  npPlanes: { title: "Three planes, one picture", text: "Red, green and blue arrive as three separate grids. Write `color(red, green, blue)`. It returns one array of the shape (rows, columns, 3), in which every pixel holds its three values.", hint: "np.stack makes a new dimension. With axis=2, or axis=-1, it comes last.",
    def: "def color(red, green, blue):", body: "    return np.stack([red, green, blue], axis=2)", cases: ["A([[1, 2]]), A([[3, 4]]), A([[5, 6]])", "A([[255]]), A([[0]]), A([[0]])", "A([[1], [2]]), A([[3], [4]]), A([[5], [6]])", "np.zeros((2, 2)), np.ones((2, 2)), np.zeros((2, 2))", "A([[9, 8], [7, 6]]), A([[5, 4], [3, 2]]), A([[1, 0], [1, 0]])", "A([[1, 1, 1]]), A([[2, 2, 2]]), A([[3, 3, 3]])", "A([[0.5]]), A([[0.25]]), A([[1.0]])", "np.arange(6).reshape(3, 2), np.zeros((3, 2)), np.ones((3, 2))"], slips: [
      ["np.stack([red, green, blue], axis=2)", "np.stack([red, green, blue])", "The colors are the first dimension now: (3, rows, columns). Pictures need them last, so add axis=2."],
      ["np.stack([red, green, blue], axis=2)", "np.concatenate([red, green, blue], axis=1)", "concatenate puts the grids next to each other. stack makes a new dimension for them."],
      ["np.stack([red, green, blue], axis=2)", "np.stack([blue, green, red], axis=2)", "Red and blue are swapped. The order is red, green, blue."],
    ] },
  npMosaic: { title: "A contact sheet", level: "Moderate", text: "Write `sheet(a, b, c, d)` for four pictures of the same size. It returns one picture with `a` and `b` side by side on top, and `c` and `d` below them.", hint: "Join a and b along the columns, axis=1. Do the same with c and d. Then join the two rows along axis=0.",
    def: "def sheet(a, b, c, d):", body: "    top = np.concatenate([a, b], axis=1)\n    bottom = np.concatenate([c, d], axis=1)\n    return np.concatenate([top, bottom], axis=0)", cases: ["A([[1]]), A([[2]]), A([[3]]), A([[4]])", "A([[1, 1]]), A([[2, 2]]), A([[3, 3]]), A([[4, 4]])", "A([[1], [5]]), A([[2], [6]]), A([[3], [7]]), A([[4], [8]])", "np.zeros((2, 2)), np.ones((2, 2)), np.ones((2, 2)), np.zeros((2, 2))", "np.arange(4).reshape(2, 2), np.arange(4, 8).reshape(2, 2), np.arange(8, 12).reshape(2, 2), np.arange(12, 16).reshape(2, 2)", "A([[0, 1, 2]]), A([[3, 4, 5]]), A([[6, 7, 8]]), A([[9, 10, 11]])", "A([[-1]]), A([[0]]), A([[0]]), A([[-1]])", "np.full((1, 2), 0.5), np.zeros((1, 2)), np.zeros((1, 2)), np.full((1, 2), 0.5)"], slips: [
      ["[top, bottom], axis=0", "[top, bottom], axis=1", "All four are in one row. The two halves go below each other, which is axis=0."],
      ["np.concatenate([a, b], axis=1)", "np.concatenate([a, c], axis=1)", "Next to a, you put c. The top row is a and b."],
      ["np.concatenate([top, bottom], axis=0)", "np.stack([top, bottom])", "stack makes a new dimension, so you have two pictures now. concatenate joins them into one."],
    ] },
  npSecret: { title: "One more thing in the signal", level: "Moderate", text: "The blue plane holds more than a color. Somebody used the last bit of each number: it is 1 where a number is odd, and 0 where it is even. A shade of 200 or 201 looks the same, so nobody notices. Write `reveal(plane)`. It returns 255 where the number is odd, and 0 where it is even.", hint: "plane % 2 is 1 for odd numbers and 0 for even ones. Multiply it by 255.", files: { "stream.csv": stream }, view: true,
    def: "def reveal(plane):", body: "    return plane % 2 * 255", post: `stream = np.loadtxt("stream.csv", delimiter=",", dtype=int)\nblue = stream.reshape(3, 36, 48)[2]\nshow(blue)\nshow(reveal(blue))`, cases: ["A([200, 201, 0, 1])", "A([[2, 4], [6, 8]])", "A([[7, 7, 6]])", "A([255])", "A([0])", "np.arange(9).reshape(3, 3)", "A([[13], [12]])", "A([99, 100, 101])"], slips: [
      ["plane % 2 * 255", "plane % 2", "The message is there, but as 0 and 1, and both look black. Multiply by 255."],
      ["plane % 2 * 255", "plane // 2 * 255", "// is the whole part of the division. The remainder, %, tells odd from even."],
      ["plane % 2 * 255", "(1 - plane % 2) * 255", "Odd and even are swapped. Odd numbers should be white."],
      ["plane % 2 * 255", "plane % 2 == 1", "You have True and False. Turn them into shades by multiplying by 255."],
    ] },

  /* Practice: moderate */
  npUnit: { title: "Scale to 0 and 1", level: "Moderate", text: "Most models learn better when all inputs have a similar size. Write `rescale(a)`. The smallest value becomes 0, and the largest becomes 1. If all values are equal, return zeros.", hint: "Work out the range first. If it is 0, return np.zeros(a.shape), because you can’t divide by it.",
    def: "def rescale(a):", body: "    span = a.max() - a.min()\n    if span == 0:\n        return np.zeros(a.shape)\n    return (a - a.min()) / span", cases: ["A([10, 20, 30])", "A([5, 5, 5])", "A([[0, 4], [2, 1]])", "A([-2, 2])", "A([3])", "A([100, 0, 25])", "np.full((2, 2), 9)", "A([0.1, 0.2, 0.4])"], slips: [
      ["    if span == 0:\n        return np.zeros(a.shape)\n", "", "When all values are equal, you divide 0 by 0 and get nan. Check for a range of 0 first."],
      ["(a - a.min()) / span", "a / a.max()", "The largest is 1, but the smallest isn’t 0. Subtract the minimum, and divide by the range."],
      ["(a - a.min()) / span", "(a - a.mean()) / span", "You subtracted the mean, so the values lie on both sides of 0. Subtract the minimum."],
    ] },
  npClosest: { title: "The closest value", level: "Moderate", text: "Write `closest(a, target)` for a one-dimensional array. It returns the value of `a` that is nearest to `target`. If two are equally near, return the first.", hint: "np.abs(a - target) holds all the distances. argmin tells you where the smallest one is.",
    def: "def closest(a, target):", body: "    return a[np.abs(a - target).argmin()]", cases: ["A([10, 20, 30]), 22", "A([1, 5, 9]), 7", "A([4]), 100", "A([-3, 3]), -1", "A([0.2, 0.9, 0.5]), 0.6", "A([8, 6, 7]), 5", "A([9, 1, 9]), 9", "A([-10, -20]), 0"], slips: [
      ["a[np.abs(a - target).argmin()]", "np.abs(a - target).argmin()", "That is the position of the closest value. Use it as an index into a."],
      ["a[np.abs(a - target).argmin()]", "np.abs(a - target).min()", "That is the smallest distance. The question asks for the value itself."],
      ["np.abs(a - target)", "(a - target)", "Without abs, a value far below the target has the smallest difference of all. Distances are never negative."],
      ["argmin", "argmax", "argmax finds the value that is farthest away."],
    ] },
  npRises: { title: "Days that went up", level: "Moderate", text: "Write `rises(prices)`. It returns how many days had a higher price than the day before.", hint: "Compare prices[1:] with prices[:-1]. The two slices are the same data, shifted by one day.",
    def: "def rises(prices):", body: "    return (prices[1:] > prices[:-1]).sum()", cases: ["A([1, 3, 2, 5])", "A([1, 2, 3, 4])", "A([4, 3, 2])", "A([5, 5, 6])", "A([7])", "A([])", "A([1, 9, 1, 9, 1])", "A([2, 2, 2])"], slips: [
      ["prices[1:] > prices[:-1]", "prices[1:] >= prices[:-1]", "An unchanged price was counted as well. Higher means >, not >=."],
      ["prices[1:] > prices[:-1]", "prices[1:] < prices[:-1]", "You counted the days that went down."],
      ["prices[1:] > prices[:-1]", "prices[1:] > prices[0]", "You compared every day with the first one. Each day should be compared with the day before it."],
    ] },
  npAccuracy: { title: "Accuracy", level: "Moderate", text: "Write `accuracy(predicted, actual)`. Both are arrays of class numbers. Return the share of predictions that are right, between 0 and 1.", hint: "predicted == actual gives True where they agree. The mean of that is the share.",
    def: "def accuracy(predicted, actual):", body: "    return (predicted == actual).mean()", cases: ["A([1, 0, 2, 2]), A([1, 0, 1, 2])", "A([3, 3]), A([3, 3])", "A([0, 1]), A([1, 0])", "A([5]), A([5])", "A([1, 2, 3, 4, 5]), A([1, 0, 0, 0, 0])", "A([0, 0, 0]), A([0, 0, 1])", "A([9, 8, 7, 6]), A([9, 8, 0, 0])", "A(['cat', 'dog']), A(['cat', 'cat'])"], slips: [
      [".mean()", ".sum()", "That is the number of right answers. Accuracy is their share of all answers."],
      ["(predicted == actual).mean()", "(predicted != actual).mean()", "That is the error rate, the share of wrong answers."],
      ["(predicted == actual).mean()", "(predicted == actual).all()", "all asks whether every single one is right. You want the share."],
    ] },
  npChecker: { title: "Checkerboard", level: "Moderate", text: "Write `board(n)`. It returns an `n` by `n` array of 0 and 1 like a chessboard, with 0 in the top left corner.", hint: "Start with zeros. Then set two slices to 1: [::2, 1::2] and [1::2, ::2].",
    def: "def board(n):", body: "    b = np.zeros((n, n), dtype=int)\n    b[::2, 1::2] = 1\n    b[1::2, ::2] = 1\n    return b", cases: ["4", "2", "3", "1", "5", "6", "7", "8"], slips: [
      ["    b[1::2, ::2] = 1\n", "", "Only every second row has a pattern. The rows in between need one too, shifted by one place."],
      ["    b[::2, 1::2] = 1\n    b[1::2, ::2] = 1\n", "    b[::2, ::2] = 1\n    b[1::2, 1::2] = 1\n", "The pattern is right, but the colors are swapped. The top left corner should be 0."],
      ["    b[::2, 1::2] = 1\n    b[1::2, ::2] = 1\n", "    b[:, 1::2] = 1\n", "Those are stripes. In every second row, the pattern has to move by one place."],
    ] },
  npBorder: { title: "Add a frame", level: "Moderate", text: "Write `frame(picture)`. It returns the picture with a border of zeros around it, one pixel wide. Neural networks for images do this all the time, and call it padding.", hint: "Make zeros with two more rows and two more columns. Then put the picture into the slice [1:-1, 1:-1].",
    def: "def frame(picture):", body: "    rows, columns = picture.shape\n    big = np.zeros((rows + 2, columns + 2))\n    big[1:-1, 1:-1] = picture\n    return big", cases: ["A([[5]])", "A([[1, 2], [3, 4]])", "A([[7, 8, 9]])", "A([[1], [2]])", "np.ones((3, 3))", "A([[0.5, 1.5]])", "A([[-1, 0], [0, -1]])", "np.arange(6).reshape(2, 3)"], slips: [
      ["big[1:-1, 1:-1] = picture", "big[:-2, :-2] = picture", "The picture sits in the top left corner. Move it by one row and one column."],
      ["np.zeros((rows + 2, columns + 2))", "np.ones((rows + 2, columns + 2))", "The border is made of ones. It should be zeros."],
      ["    big = np.zeros((rows + 2, columns + 2))\n    big[1:-1, 1:-1] = picture", "    big = picture.astype(float)\n    big[0] = big[-1] = 0\n    big[:, 0] = big[:, -1] = 0", "You painted over the outer pixels. The frame goes around the picture, so the result is larger."],
    ] },
  npSortRows: { title: "Sort the table", level: "Moderate", text: "Write `sort_by(table, c)`. It returns the rows of the table, ordered by column `c` from small to large. Each row stays together.", hint: "table[:, c].argsort() gives the order of the rows. Use it as an index: table[order].",
    def: "def sort_by(table, c):", body: "    order = table[:, c].argsort(kind=\"stable\")\n    return table[order]", cases: ["A([[1, 9], [2, 3], [3, 5]]), 1", "A([[3, 1], [1, 2], [2, 3]]), 0", "A([[5, 5]]), 0", "A([[4, 1, 0], [3, 2, 9]]), 2", "A([[1, -1], [2, -5], [3, 0]]), 1", "A([[2, 7], [1, 7], [0, 6]]), 1", "A([[9], [8], [7]]), 0", "A([[1, 2], [3, 0]]), -1"], slips: [
      ["    order = table[:, c].argsort(kind=\"stable\")\n    return table[order]", "    return np.sort(table, axis=0)", "Every column was sorted on its own, so the rows were torn apart. Find the order from one column, and use it for whole rows."],
      ["table[order]", "order", "That is the order of the rows. Use it as an index to get the rows themselves."],
      ["table[order]", "table[order[::-1]]", "The rows run from large to small. Leave out the [::-1]."],
      ["table[:, c]", "table[c]", "table[c] is a row. The values to sort by are in a column: table[:, c]."],
    ] },
  npSplit: { title: "Training and test data", level: "Moderate", text: "Write `split(data, share)`. The first part of the rows is for training, and the rest for testing. `share` says how much goes into training, such as 0.8. Return the two parts as a tuple. If the share gives half a row, round down.", hint: "int(len(data) * share) is the row at which to cut. Then use two slices.",
    def: "def split(data, share):", body: "    cut = int(len(data) * share)\n    return data[:cut], data[cut:]", cases: ["np.arange(10), 0.8", "np.arange(4), 0.5", "np.arange(6).reshape(3, 2), 0.7", "np.arange(5), 0.5", "np.arange(3), 1", "np.arange(3), 0", "np.arange(8).reshape(4, 2), 0.25", "A([1.5]), 0.9"], slips: [
      ["data[:cut], data[cut:]", "data[:cut], data[cut + 1:]", "One row got lost between the two parts. [:cut] and [cut:] fit together exactly."],
      ["data[:cut], data[cut:]", "data[cut:], data[:cut]", "The two parts are swapped. Training comes first."],
      ["int(len(data) * share)", "int(data.size * share)", "size counts all the values. You are splitting rows, so use len(data)."],
    ] },

  /* Practice: hard */
  npStandard: { title: "Standardize the columns", level: "Hard", text: "Write `standardize(X)`. Rows are examples, and columns are features. For each column, subtract its mean and divide by its standard deviation. A column in which all values are equal becomes zeros.", hint: "Use mean(axis=0) and std(axis=0). Where the deviation is 0, use 1 instead: np.where(s == 0, 1, s).",
    def: "def standardize(X):", body: "    m, s = X.mean(axis=0), X.std(axis=0)\n    return (X - m) / np.where(s == 0, 1, s)", cases: ["A([[1, 10], [3, 30]])", "A([[1, 5], [2, 5], [3, 5]])", "A([[0, 0], [4, 2], [8, 4]])", "A([[7, 7]])", "A([[1], [2], [3], [4]])", "A([[-1, 100], [1, 300], [0, 200]])", "np.ones((3, 2))", "A([[2, 8, 1], [4, 8, 3]])"], slips: [
      ["np.where(s == 0, 1, s)", "s", "In a column with equal values, the deviation is 0, and 0 / 0 gives nan. Divide by 1 there."],
      ["X.mean(axis=0), X.std(axis=0)", "X.mean(), X.std()", "You used one mean for the whole table. Each feature has its own scale, so work along axis=0."],
      ["(X - m) / np.where(s == 0, 1, s)", "X - m", "The means are 0 now, but the columns still differ in spread. Divide by the standard deviation too."],
      ["X.mean(axis=0), X.std(axis=0)", "X.mean(axis=0), X.var(axis=0)", "You divided by the variance. The standard deviation is its square root."],
    ] },
  npOneHot: { title: "One-hot encoding", level: "Hard", text: "A model can’t do math with “class 2”. Write `one_hot(labels, k)`. It returns one row for each label and `k` columns. Each row is 0 everywhere, except for a 1 in the column of its label.", hint: "Make zeros of the shape (len(labels), k). Then set result[np.arange(len(labels)), labels] = 1. That picks one column in each row.",
    def: "def one_hot(labels, k):", body: "    result = np.zeros((len(labels), k), dtype=int)\n    result[np.arange(len(labels)), labels] = 1\n    return result", cases: ["A([0, 2, 1]), 3", "A([1, 1]), 2", "A([0]), 4", "A([3, 0]), 4", "A([2, 2, 2]), 3", "A([0, 1, 2, 3]), 5", "A([4]), 5", "A([1, 0, 1, 0]), 2"], slips: [
      ["result[np.arange(len(labels)), labels] = 1", "result[:, labels] = 1", "[:, labels] sets those columns in every row. Name one row for each label: np.arange(len(labels))."],
      ["result[np.arange(len(labels)), labels] = 1", "result[np.arange(len(labels)), labels] = labels", "You wrote the label itself into its column. It should be a 1."],
      ["result[np.arange(len(labels)), labels] = 1", "result[np.arange(len(labels)), labels - 1] = 1", "Every 1 is one column too far to the left. Labels already start at 0."],
    ] },
  npMoving: { title: "Moving average", level: "Hard", text: "Noisy measurements become readable when you average them over a window. Write `smooth(a, k)`. It returns the mean of every run of `k` neighboring values, from left to right. For 5 values and a window of 3, there are 3 results.", hint: "np.convolve(a, np.ones(k) / k, mode=\"valid\") slides a window over the data. Or use cumsum: the sum of a run is the difference of two running totals.",
    def: "def smooth(a, k):", body: "    return np.convolve(a, np.ones(k) / k, mode=\"valid\")", cases: ["A([1, 2, 3, 4, 5]), 3", "A([10, 20, 30]), 2", "A([4, 8]), 1", "A([6, 0, 6]), 3", "A([1, 1, 1, 1]), 2", "A([0, 10, 0, 10, 0]), 2", "A([5, -5, 5, -5]), 4", "A([1.5, 2.5, 6.5]), 2"], slips: [
      ["mode=\"valid\"", "mode=\"same\"", "At the edges, your window hangs over the end and counts zeros. mode=\"valid\" keeps only full windows."],
      ["np.ones(k) / k", "np.ones(k)", "Those are the sums of the windows. Divide by k for the means."],
      ["np.convolve(a, np.ones(k) / k, mode=\"valid\")", "a[:len(a) // k * k].reshape(-1, k).mean(axis=1)", "Your windows don’t overlap. The window should move by one place at a time."],
    ] },
  npImpute: { title: "Fill in what is missing", level: "Hard", text: "In real tables, a gap is `nan`, which means not a number. Write `impute(X)`. It returns a copy in which every nan is replaced by the mean of the other values in its column. Every column has at least one value.", hint: "np.nanmean(X, axis=0) ignores the gaps. Then np.where(np.isnan(X), means, X). Comparing with == doesn’t work, because nan is not equal to anything.",
    def: "def impute(X):", body: "    return np.where(np.isnan(X), np.nanmean(X, axis=0), X)", cases: ["A([[1, 10], [np.nan, 30], [3, 20]])", "A([[5.0, np.nan], [np.nan, 4.0]])", "A([[1.0, 2.0]])", "A([[np.nan], [2], [4]])", "A([[0, np.nan, 1], [2, 6, np.nan], [4, 8, 3]])", "A([[np.nan, 7], [np.nan, 8], [9, 9]])", "A([[1.5], [np.nan], [np.nan]])", "A([[-1, 0], [1, np.nan]])"], slips: [
      ["np.nanmean(X, axis=0)", "np.nanmean(X)", "You used the mean of the whole table. A gap in an age shouldn’t be filled with an income. Use axis=0."],
      ["np.nanmean(X, axis=0)", "0", "You filled the gaps with 0, which looks like a real measurement. Use the mean of the column."],
      ["np.nanmean(X, axis=0)", "np.mean(X, axis=0)", "The gaps are still there. Either you looked for them with ==, but nan isn’t equal to anything, not even to itself: use np.isnan. Or you filled them with np.mean, which is nan if the column has a gap: use np.nanmean."],
    ] },
  npConfusion: { title: "Confusion matrix", level: "Hard", text: "Accuracy hides which mistakes a model makes. Write `confusion(actual, predicted, k)`. It returns a `k` by `k` array of counts. The row is the real class, and the column is the predicted one.", hint: "np.add.at(m, (actual, predicted), 1) adds 1 for every pair, even if a pair comes several times. A loop over zip(actual, predicted) is fine too.",
    def: "def confusion(actual, predicted, k):", body: "    m = np.zeros((k, k), dtype=int)\n    np.add.at(m, (actual, predicted), 1)\n    return m", cases: ["A([0, 0, 1, 1]), A([0, 1, 1, 1]), 2", "A([0, 1, 2]), A([0, 1, 2]), 3", "A([2, 2, 0]), A([0, 0, 0]), 3", "A([1]), A([0]), 2", "A([0, 0, 0]), A([1, 1, 0]), 2", "A([1, 1, 1, 0]), A([0, 0, 1, 0]), 2", "A([3, 0]), A([1, 0]), 4", "A([0, 2, 1, 2]), A([1, 2, 1, 1]), 3"], slips: [
      ["np.add.at(m, (actual, predicted), 1)", "m[actual, predicted] += 1", "A pair that comes several times was counted only once. m[actual, predicted] += 1 reads all the old values first, so it adds 1 once. np.add.at adds each time."],
      ["np.add.at(m, (actual, predicted), 1)", "np.add.at(m, (predicted, actual), 1)", "Rows and columns are swapped. The real class is the row."],
    ] },
  npPool: { title: "Max pooling", level: "Hard", text: "Image networks shrink a picture by keeping only the strongest value of each small square. Write `pool(picture)`. It takes the maximum of every 2 by 2 block. The number of rows and columns is always even.", hint: "Reshape to (rows // 2, 2, columns // 2, 2). Then take the maximum over the two axes of size 2: max(axis=(1, 3)).",
    def: "def pool(picture):", body: "    r, c = picture.shape\n    return picture.reshape(r // 2, 2, c // 2, 2).max(axis=(1, 3))", cases: ["A([[1, 2], [3, 4]])", "A([[1, 9, 0, 0], [2, 3, 0, 5]])", "np.arange(16).reshape(4, 4)", "A([[-1, -2], [-3, -4]])", "A([[7, 0], [0, 0], [0, 0], [0, 8]])", "np.zeros((2, 4))", "np.arange(24)[::-1].reshape(4, 6)", "A([[0, 1, 2, 3, 4, 5], [5, 4, 3, 2, 1, 0]])"], slips: [
      [".max(axis=(1, 3))", ".mean(axis=(1, 3))", "You took the mean of each block. That exists too, and is called average pooling. Here the maximum is asked for."],
      ["picture.reshape(r // 2, 2, c // 2, 2).max(axis=(1, 3))", "picture[::2, ::2]", "You kept the top left value of each block, whether or not it is the largest."],
      ["picture.reshape(r // 2, 2, c // 2, 2).max(axis=(1, 3))", "picture.reshape(r // 2, c // 2, 4).max(axis=2)", "The shape is right, but reshape cut the rows into runs of four instead of blocks. Give each block its own two axes."],
    ] },
  npRotate: { title: "A quarter turn", level: "Hard", text: "The camera was mounted sideways. Write `turn(picture)`. It returns the picture turned by a quarter, clockwise: the first row becomes the last column.", hint: "Turn the order of the rows around first, picture[::-1], and then swap rows and columns with .T.",
    def: "def turn(picture):", body: "    return picture[::-1].T", cases: ["A([[1, 2], [3, 4]])", "A([[1, 2, 3], [4, 5, 6]])", "A([[1, 2, 3]])", "A([[1], [2]])", "np.arange(9).reshape(3, 3)", "A([[5]])", "np.arange(8).reshape(2, 4)", "np.arange(6).reshape(3, 2)"], slips: [
      ["picture[::-1].T", "picture.T", "The transpose mirrors the picture along its diagonal. For a turn, the order of the rows has to be reversed first."],
      ["picture[::-1].T", "picture.T[::-1]", "That is a quarter turn too, but to the left. Reverse before you transpose."],
      ["picture[::-1].T", "picture[::-1, ::-1]", "That is half a turn. Reverse the rows only, and then transpose."],
    ] },
  npTop: { title: "The k best", level: "Hard", text: "A search engine shows the ten best results, not only the first. Write `top(scores, k)`. It returns the positions of the `k` highest scores, the best first. Equal scores keep their order.", hint: "argsort sorts from small to large. Sort the negative scores instead: np.argsort(-scores, kind=\"stable\")[:k].",
    def: "def top(scores, k):", body: "    return np.argsort(-scores, kind=\"stable\")[:k]", cases: ["A([10, 50, 30]), 2", "A([1, 2, 3, 4]), 1", "A([5, 5, 1]), 2", "A([0.2, 0.9, 0.4, 0.7]), 3", "A([-1, -5]), 1", "A([3, 1]), 5", "A([7, 7, 7]), 3", "A([4, 8, 8, 2]), 3"], slips: [
      ["np.argsort(-scores, kind=\"stable\")[:k]", "np.argsort(scores, kind=\"stable\")[:k]", "Those are the lowest scores. argsort goes from small to large."],
      ["np.argsort(-scores, kind=\"stable\")[:k]", "-np.sort(-scores)[:k]", "Those are the scores themselves. The question asks for their positions."],
      ["np.argsort(-scores, kind=\"stable\")[:k]", "np.argsort(scores, kind=\"stable\")[::-1][:k]", "Nearly. Reversing the order also reverses equal scores. Sort the negative scores instead."],
    ] },

  /* Practice: really hard */
  npSoftmax: { title: "Softmax", level: "Really hard", text: "Write `softmax(scores)`. Each row holds the scores of one example. Turn them into probabilities: e to the power of each score, divided by the sum of its row. It must also work for a score of 1000, where e to that power is too large for the computer.", hint: "Subtract the largest score of each row first. That doesn’t change the result, and no power gets too large. You need keepdims=True twice.",
    def: "def softmax(scores):", body: "    e = np.exp(scores - scores.max(axis=1, keepdims=True))\n    return e / e.sum(axis=1, keepdims=True)", cases: ["A([[1, 1]])", "A([[0, 1, 2]])", "A([[2, 0], [0, 2]])", "A([[1000, 1000]])", "A([[5]])", "A([[-1, 0, 1], [3, 3, 3]])", "A([[1000, 0]])", "A([[-1000, -1000, -1000]])"], slips: [
      ["np.exp(scores - scores.max(axis=1, keepdims=True))", "np.exp(scores)", "Right for small scores. For 1000 the power is infinite, and infinite divided by infinite is nan. Subtract the largest score of the row first."],
      ["e / e.sum(axis=1, keepdims=True)", "e / e.sum()", "You divided by the sum of all rows. Every row is a separate example and has to add up to 1."],
      ["e / e.sum(axis=1, keepdims=True)", "e", "These aren’t probabilities yet. Divide each row by its sum."],
    ] },
  npDistance: { title: "All distances at once", level: "Really hard", text: "Write `distances(A, B)`. Each row of `A` and `B` is a point. Return an array with the straight-line distance from every point of `A`, one per row, to every point of `B`, one per column. Do it without a loop.", hint: "A[:, None, :] has the shape (a, 1, features), and B has (b, features). Their difference is (a, b, features). Square it, sum over the last axis, and take the root.",
    def: "def distances(A, B):", body: "    d = A[:, None, :] - B[None, :, :]\n    return np.sqrt((d ** 2).sum(axis=2))", cases: ["np.array([[0, 0]]), np.array([[3, 4]])", "np.array([[0, 0], [1, 1]]), np.array([[0, 0], [1, 1]])", "np.array([[1], [5]]), np.array([[2], [9], [5]])", "np.array([[0, 0, 0]]), np.array([[1, 2, 2]])", "np.array([[6, 8]]), np.array([[0, 0], [6, 0], [0, 8]])", "np.array([[-1, 0], [0, 5]]), np.array([[2, 4]])", "np.array([[2, 2]]), np.array([[2, 2]])", "np.array([[0.5, 0], [0, 0.5], [0, 0]]), np.array([[0, 0]])"], slips: [
      ["np.sqrt((d ** 2).sum(axis=2))", "(d ** 2).sum(axis=2)", "Those are the squared distances. Take the square root at the end."],
      ["np.sqrt((d ** 2).sum(axis=2))", "np.abs(d).sum(axis=2)", "That is the way along the streets of a grid. The straight line needs squares, a sum and a root."],
      ["return np.sqrt((d ** 2).sum(axis=2))", "return np.sqrt((d ** 2).sum(axis=2)).T", "Rows and columns are swapped. Each row should belong to a point of A."],
    ] },
  npKnn: { title: "Nearest neighbors, without a loop", level: "Really hard", text: "Write `predict(X, y, new, k)`. The rows of `X` are known examples, and `y` holds their classes, 0 or 1. For every row of `new`, find the `k` nearest examples, with `k` odd, and return the class that most of them have.", hint: "Work out all distances as in the last problem. argsort(axis=1)[:, :k] gives the nearest ones. y[nearest].mean(axis=1) > 0.5 is the majority.",
    def: "def predict(X, y, new, k):", body: "    d = ((new[:, None, :] - X[None, :, :]) ** 2).sum(axis=2)\n    nearest = d.argsort(axis=1, kind=\"stable\")[:, :k]\n    return (y[nearest].mean(axis=1) > 0.5).astype(int)", cases: ["A([[0], [1], [9]]), A([0, 0, 1]), A([[2], [8]]), 1", "A([[0, 0], [0, 1], [5, 5], [5, 6], [6, 5]]), A([0, 0, 1, 1, 1]), A([[1, 1], [6, 6]]), 3", "A([[1], [2], [3]]), A([1, 0, 1]), A([[2]]), 3", "A([[1], [2], [3]]), A([1, 0, 1]), A([[2]]), 1", "A([[0], [10]]), A([1, 0]), A([[4], [6], [0]]), 1", "A([[0], [1], [2], [3], [20]]), A([0, 0, 1, 1, 1]), A([[0], [3], [30]]), 3", "A([[3, 3]]), A([1]), A([[0, 0], [9, 9]]), 1", "A([[0, 9], [9, 0], [1, 8]]), A([0, 1, 0]), A([[2, 7], [8, 1]]), 1"], slips: [
      ["[:, :k]", "[:, -k:]", "Those are the examples that are farthest away. The nearest come first."],
      ["[:, :k]", "[:, :1]", "You asked only the nearest neighbor. Let k of them vote."],
      ["(y[nearest].mean(axis=1) > 0.5)", "(y[nearest].mean(axis=1) < 0.5)", "The votes are right, but you chose the losing side. More than half ones means class 1."],
      ["(y[nearest].mean(axis=1) > 0.5)", "(y.mean() * np.ones(len(new)) > 0.5)", "You used the majority of all examples. Only the nearest ones should vote: y[nearest]."],
    ] },
  npTrain: { title: "Train a model", level: "Really hard", text: "Write `train(X, y, steps, rate)`. It fits a linear model with several features by gradient descent. Start with weights of zero. In each step the prediction is `X @ w`, the gradient is `2 / n * X.T @ (X @ w - y)`, and the weights move by `rate` times the gradient, downhill. Return the weights.", hint: "w = np.zeros(X.shape[1]). Then repeat: work out the gradient, and w = w - rate * gradient.",
    def: "def train(X, y, steps, rate):", body: "    w = np.zeros(X.shape[1])\n    for _ in range(steps):\n        gradient = 2 / len(X) * X.T @ (X @ w - y)\n        w = w - rate * gradient\n    return w", cases: ["A([[1.0], [2.0]]), A([2.0, 4.0]), 100, 0.1", "A([[1.0, 0.0], [0.0, 1.0]]), A([3.0, 5.0]), 200, 0.1", "A([[1.0], [1.0]]), A([4.0, 6.0]), 1, 0.1", "A([[1.0], [2.0]]), A([2.0, 4.0]), 0, 0.1", "A([[1.0, 1.0], [1.0, 2.0], [1.0, 3.0]]), A([3.0, 5.0, 7.0]), 2000, 0.1", "A([[2.0], [1.0]]), A([1.0, 0.0]), 3, 0.05", "A([[1.0, 2.0]]), A([5.0]), 2, 0.01", "A([[1.0, 0.0], [1.0, 1.0]]), A([0.0, 1.0]), 5, 0.2"], slips: [
      ["w - rate * gradient", "w + rate * gradient", "The error grows, because you walk uphill. Subtract the gradient, and use prediction minus truth inside it, not the other way round."],
      ["w = w - rate * gradient", "w = -rate * gradient", "You threw the old weights away in every step. Move from where you are: w - rate * gradient."],
      ["2 / len(X) * X.T @ (X @ w - y)", "2 * X.T @ (X @ w - y)", "You used the sum over all examples. Divide by the number of examples, or more data means larger steps."],
    ] },
  npConvolve: { title: "The operation inside a CNN", level: "Really hard", text: "Write `convolve(picture, kernel)`. Lay the small kernel on the top left corner of the picture, multiply the numbers that lie on top of each other, and add them up. Then move it by one place, and so on. Return the grid of sums. The kernel never hangs over the edge.", hint: "The result has (rows − k + 1) by (columns − m + 1) values. For position r, c it is (picture[r:r + k, c:c + m] * kernel).sum().",
    def: "def convolve(picture, kernel):", body: "    k, m = kernel.shape\n    rows, columns = picture.shape[0] - k + 1, picture.shape[1] - m + 1\n    out = np.zeros((rows, columns))\n    for r in range(rows):\n        for c in range(columns):\n            out[r, c] = (picture[r:r + k, c:c + m] * kernel).sum()\n    return out", cases: ["A([[1, 2], [3, 4]]), A([[1, 0], [0, 1]])", "np.arange(9).reshape(3, 3), A([[1, 1], [1, 1]])", "A([[0, 0, 9, 9], [0, 0, 9, 9]]), A([[-1, 1]])", "A([[5, 6]]), A([[2]])", "np.arange(12).reshape(3, 4), A([[1], [-1]])", "np.arange(16).reshape(4, 4), A([[0, 1, 0], [1, -4, 1], [0, 1, 0]])", "A([[1, 2, 3]]), A([[1, 2]])", "np.eye(3), np.eye(3)"], slips: [
      ["picture.shape[0] - k + 1, picture.shape[1] - m + 1", "picture.shape[0] - k, picture.shape[1] - m", "The last position is missing. A kernel of size 2 fits onto 3 pixels in 2 places: 3 − 2 + 1."],
      ["* kernel).sum()", "* kernel[::-1, ::-1]).sum()", "You turned the kernel around. That is the convolution of the mathematicians. Neural networks, and this exercise, leave it as it is."],
      ["* kernel).sum()", "* kernel).max()", "Add the products up. The maximum belongs to pooling."],
    ] },
  npMeans: { title: "One round of k-means", level: "Really hard", text: "This is how clustering finds its groups. Write `move(points, centers)`. Assign every point to its nearest center. Then return the new centers: the mean of the points that belong to each. A center without points stays where it is.", hint: "Work out all distances and take argmin(axis=1) for the owner of each point. Then go through the centers: if (owner == i).any(), take points[owner == i].mean(axis=0).",
    def: "def move(points, centers):", body: "    d = ((points[:, None, :] - centers[None, :, :]) ** 2).sum(axis=2)\n    owner = d.argmin(axis=1)\n    new = centers.astype(float)\n    for i in range(len(centers)):\n        if (owner == i).any():\n            new[i] = points[owner == i].mean(axis=0)\n    return new", cases: ["A([[0], [2], [10], [12]]), A([[0], [10]])", "A([[1, 1], [1, 3], [8, 8]]), A([[0, 0], [9, 9]])", "A([[1], [2], [3]]), A([[2]])", "A([[1], [3]]), A([[0], [100]])", "A([[0, 0], [4, 0], [0, 4], [4, 4]]), A([[0, 2], [4, 2]])", "A([[5]]), A([[0], [6], [50]])", "A([[-2], [-4], [6]]), A([[-1], [1]])", "A([[1, 2], [3, 4]]), A([[1, 2], [3, 4]])"], slips: [
      ["        if (owner == i).any():\n            new[i] = points[owner == i].mean(axis=0)", "        new[i] = points[owner == i].mean(axis=0) if (owner == i).any() else 0", "A center without points jumped to 0. It should stay where it was."],
      ["points[owner == i].mean(axis=0)", "points[owner == i][0]", "You moved the center onto its first point. It should go to the middle of all its points."],
      ["points[owner == i].mean(axis=0)", "points.mean(axis=0)", "Every center moved to the middle of all the points. Use only the points that belong to it."],
      ["d.argmin(axis=1)", "d.argmax(axis=1)", "Every point went to the center that is farthest away."],
    ] },
  npLife: { title: "The Game of Life", level: "Really hard", text: "John Conway invented this famous game in 1970. Each cell of a grid is alive, 1, or dead, 0. A living cell survives with 2 or 3 living neighbors. A dead cell comes to life with exactly 3. All others are dead in the next round. Each cell has up to 8 neighbors, and outside the grid everything is dead. Write `step(grid)`, which returns the next round.", hint: "Add a border of zeros with np.pad(grid, 1). Then add up the eight shifted slices of it, such as p[:-2, :-2] and p[:-2, 1:-1]. No loop over the cells is needed.",
    def: "def step(grid):", body: "    p = np.pad(grid, 1)\n    n = (p[:-2, :-2] + p[:-2, 1:-1] + p[:-2, 2:]\n         + p[1:-1, :-2] + p[1:-1, 2:]\n         + p[2:, :-2] + p[2:, 1:-1] + p[2:, 2:])\n    return ((n == 3) | ((grid == 1) & (n == 2))).astype(int)", cases: ["A([[0, 1, 0], [0, 1, 0], [0, 1, 0]])", "A([[1, 1], [1, 1]])", "A([[1]])", "A([[1, 1], [1, 0]])", "A([[0, 1, 0, 0], [0, 0, 1, 0], [1, 1, 1, 0], [0, 0, 0, 0]])", "np.ones((3, 3), dtype=int)", "np.zeros((2, 3), dtype=int)", "A([[1, 1, 1, 1, 1]])"], slips: [
      ["(n == 3) | ((grid == 1) & (n == 2))", "(n == 3)", "Living cells with 2 neighbors died. They should survive."],
      ["(n == 3) | ((grid == 1) & (n == 2))", "(n == 3) | (n == 2)", "Dead cells with 2 neighbors came to life. Two is enough only for a cell that is already alive."],
      ["+ p[1:-1, :-2] + p[1:-1, 2:]", "+ p[1:-1, :-2] + p[1:-1, 1:-1] + p[1:-1, 2:]", "You counted the cell itself as its own neighbor. There are eight, not nine."],
      ["         + p[1:-1, :-2] + p[1:-1, 2:]\n", "", "The neighbors to the left and right are missing."],
    ] },
  npAttention: { title: "Attention", level: "Really hard", text: "This is the heart of every large language model. Write `attention(Q, K, V)`. First, the scores: `Q @ K.T`, divided by the square root of the number of columns of `K`. Then a softmax turns each row of scores into weights that add up to 1. The result is the weights times `V`.", hint: "Three lines: the scores, the softmax over axis=1 with keepdims=True, and weights @ V. Subtract the maximum of each row before np.exp.",
    def: "def attention(Q, K, V):", body: "    scores = Q @ K.T / np.sqrt(K.shape[1])\n    e = np.exp(scores - scores.max(axis=1, keepdims=True))\n    return e / e.sum(axis=1, keepdims=True) @ V", cases: ["A([[1, 0]]), A([[1, 0], [0, 1]]), A([[10], [20]])", "A([[0, 0]]), A([[1, 2], [3, 4]]), A([[2, 0], [4, 8]])", "A([[1], [2]]), A([[1], [0]]), A([[1], [3]])", "A([[5]]), A([[1]]), A([[7, 8, 9]])", "A([[100, 0], [0, 100]]), A([[100, 0], [0, 100]]), A([[1, 2], [3, 4]])", "A([[1, 1, 1, 1]]), A([[1, 0, 0, 0], [1, 1, 1, 1]]), A([[0], [1]])", "A([[1, 2], [2, 1], [0, 0]]), A([[1, 0], [0, 1]]), A([[1, 0], [0, 1]])", "A([[-1, 1]]), A([[2, 2], [2, 4], [4, 2]]), A([[3], [6], [9]])"], slips: [
      ["Q @ K.T / np.sqrt(K.shape[1])", "Q @ K.T", "The scores aren’t scaled. With many columns they grow large, and the softmax then looks at a single word. Divide by the square root."],
      ["Q @ K.T / np.sqrt(K.shape[1])", "Q @ K.T / K.shape[1]", "You divided by the number of columns itself. It should be its square root."],
      ["e / e.sum(axis=1, keepdims=True) @ V", "e @ V", "The weights don’t add up to 1 yet. Divide each row by its sum before you multiply by V."],
      ["np.exp(scores - scores.max(axis=1, keepdims=True))", "np.exp(scores)", "Right for small scores. Large ones give infinity, and then nan. Subtract the largest score of each row first."],
    ] },
};

export const tasks: Record<string, Snippet> = Object.fromEntries(Object.entries(raw).map(([id, t]) => {
  const name = t.def.match(/def (\w+)/)![1], calls = t.cases.map(long).map((a) => a.startsWith("(lambda") ? a : `${name}(${a})`);
  const head = `import numpy as np\n${t.view ? "from viewer import show\n" : ""}\n${t.def}\n`, tail = `\n\n${t.post ?? `print(${calls[0]})`}`;
  const task: Task = { title: t.title, level: t.level, text: t.text, hint: t.hint, solution: head + t.body + tail, slips: t.slips, tests: calls.map((call, i) => ({ call, want: wants[id]?.[i] ?? "None" })) };
  return [id, { id, file: t.file ?? `${name}.py`, code: `${head}    # your code here\n    pass${tail}`, files: t.files, task }];
}));
