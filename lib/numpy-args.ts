import type { Args } from "./args.ts";

/** The functions that each NumPy topic introduces, with their parameters. `a` is any array. */
export const args: Args = {
  "arrays/signal": [
    ["np.loadtxt(file, dtype=float, delimiter=None, skiprows=0)", "Reads a text file full of numbers into an array.", ["file", "The name of the file."], ["dtype", "The type of the numbers, such as `int`."], ["delimiter", "The sign between two numbers. For a CSV file, it is `\",\"`. Without it, NumPy expects spaces."], ["skiprows", "How many lines to leave out at the top, for example a line with names."]],
    ["np.array(values)", "Makes an array from a list. A list of lists becomes a grid."],
    ["show(a)", "Draws an array as a picture. It belongs to this page, and not to NumPy."],
  ],
  "arrays/vectors": [["time.perf_counter()", "The time of a very exact clock, in seconds. Take it before and after, and subtract."], ["a.max() · a.min()", "The largest and the smallest value of the whole array."]],
  "arrays/creating": [
    ["np.zeros(shape, dtype=float) · np.ones(shape, dtype=None)", "Arrays full of zeros or ones.", ["shape", "The size: one number, or a tuple such as `(2, 3)` for 2 rows and 3 columns."], ["dtype", "The type of the values. Without it: decimals."]],
    ["np.full(shape, fill_value)", "The same value everywhere.", ["fill_value", "This value."]],
    ["np.arange(start, stop, step=1)", "Counts in fixed steps.", ["start", "The first value. 0, if you give only one number."], ["stop", "The end, which is not included."], ["step", "The distance between two values."]],
    ["np.linspace(start, stop, num=50)", "Divides a range evenly.", ["start, stop", "The first and the last value. Both are included."], ["num", "How many values you want."]],
    ["np.zeros_like(a)", "Zeros with the shape and the type of another array."],
    ["a.reshape(shape)", "The same numbers in another shape. The fourth lesson explains it."],
  ],
  "arrays/types": [
    ["np.array(values, dtype=None)", "Makes an array.", ["dtype", "The type you want. Without it, NumPy chooses one that fits all the values."]],
    ["a.astype(dtype)", "Gives a copy with another type."],
    ["a.round(decimals=0)", "Rounds every value.", ["decimals", "How many decimals to keep."]],
  ],
  "selecting/conditions": [["mask.sum()", "Counts the True values, because True counts as 1."], ["mask.mean()", "The share of True values, from 0 to 1."]],
  "selecting/replacing": [
    ["np.where(condition, x, y)", "Chooses between two values, position by position.", ["condition", "A mask."], ["x", "What to take where it is True."], ["y", "What to take where it is False."]],
    ["np.roll(a, shift, axis=None)", "Moves all the values along. What falls out at one end comes in at the other.", ["shift", "How many places. A negative number moves the other way."], ["axis", "0 moves the rows, and 1 the columns."]],
    ["mask.any()", "True, if at least one value is True."],
  ],
  "selecting/views": [["a.copy()", "An independent copy with memory of its own."], ["np.shares_memory(a, b)", "True, if a change in one array can show up in the other."]],
  "math/arithmetic": [["np.sqrt(x) · np.exp(x)", "The square root of each value, and e (about 2.718) to the power of each value.", ["x", "A number or an array."]]],
  "math/summaries": [
    ["a.mean() · np.median(a)", "The average, and the value in the middle."],
    ["a.std(ddof=0)", "The standard deviation.", ["ddof", "0 divides by the number of values n, and 1 by n − 1. Pandas uses 1, so the two libraries give slightly different results."]],
    ["a.argmax() · a.argmin()", "The position of the largest or the smallest value, and not the value itself."],
    ["np.nanmean(a)", "The average without the gaps."],
  ],
  "math/axis": [["a.sum(axis=None) · a.mean(axis=None) · a.max(axis=None) · a.min(axis=None) · a.std(axis=None) · a.argmax(axis=None) · a.argmin(axis=None)", "They all take the same parameter.", ["axis", "The dimension that disappears: 0 gives one result for each column, and 1 one for each row. Without it, you get a single number."]]],
  "math/broadcasting": [["a.mean(axis=None, keepdims=False)", "The same goes for `sum`, `max` and the other summaries.", ["keepdims", "`True` keeps the axis that was summarized, with a size of 1. Then the result fits the array it came from."]], ["a.sum(keepdims=False) · a.max(keepdims=False)", "Work in the same way.", ["keepdims", "As above."]]],
  "math/check": [["np.median(a, axis=None, keepdims=False)", "The median takes the same two parameters.", ["axis", "The dimension that disappears."], ["keepdims", "`True` keeps it, with a size of 1."]]],
  "reshaping/stream": [["a.reshape(shape)", "Cuts the same numbers into another shape.", ["shape", "The new sizes. One of them may be −1, and then NumPy works it out."]]],
  "reshaping/order": [["a.transpose(axes)", "Changes the order of the dimensions.", ["axes", "The old dimensions in their new order. Without them, the order is reversed, as with `.T`."]]],
  "reshaping/joining": [
    ["np.concatenate(arrays, axis=0)", "Joins arrays along a dimension that they already have.", ["arrays", "A list of arrays. Their other sizes must be equal."], ["axis", "The dimension that grows."]],
    ["np.stack(arrays, axis=0)", "Joins arrays along a new dimension.", ["arrays", "A list of arrays with the same shape."], ["axis", "Where the new dimension goes. 0 puts it first, and −1 last."]],
  ],
  "reshaping/batches": [["a.squeeze(axis=None)", "Removes dimensions of size 1.", ["axis", "Which one to remove. Without it: all of them."]]],
  "reshaping/random": [
    ["np.random.default_rng(seed=None)", "Makes a random generator.", ["seed", "The starting point. The same seed gives the same numbers."]],
    ["rng.permutation(x)", "A random order.", ["x", "A number n for the positions 0 to n − 1, or an array to shuffle."]],
    ["rng.integers(low, high, size=None)", "Random whole numbers.", ["low, high", "The range. The upper end is not included."], ["size", "How many, or a shape. Without it: a single number."]],
    ["rng.random(size=None)", "Random decimals from 0 up to 1.", ["size", "How many, or a shape."]],
    ["rng.normal(loc=0.0, scale=1.0, size=None)", "Random values around a center. Most lie close to it.", ["loc", "The center, which is the mean."], ["scale", "How far they spread, which is the standard deviation."], ["size", "How many, or a shape."]],
    ["np.intersect1d(a, b)", "The values that both arrays contain."],
    ["mask.all()", "True, if every value is True."],
  ],
  "practice/moderate": [
    ["np.abs(x)", "Each value without its sign, so −3 becomes 3."],
    ["a.argsort(axis=-1, kind=None)", "The positions that would sort the array.", ["axis", "The dimension to sort along. −1 is the last one."], ["kind", "The method. `\"stable\"` keeps equal values in their old order."]],
  ],
  "practice/hard": [
    ["np.isnan(x)", "A mask that is True at every gap."],
    ["np.nanmean(a, axis=None)", "The average without the gaps.", ["axis", "The dimension that disappears."]],
    ["np.convolve(a, v, mode=\"full\")", "Slides a small array along a longer one. At each place, it multiplies and adds up.", ["a, v", "The values, and the weights that slide over them."], ["mode", "`\"valid\"` keeps only the places where the weights fit completely. `\"same\"` keeps the length, and `\"full\"` also takes the ends."]],
    ["np.add.at(a, indices, b)", "Adds to certain positions. A position that is named twice is counted twice, and `a[indices] += b` would miss that.", ["indices", "The positions."], ["b", "What to add."]],
    ["np.argsort(a, axis=-1, kind=None)", "The same as `a.argsort()`. To begin with the largest, sort `-a`.", ["axis", "The dimension to sort along."], ["kind", "`\"stable\"` keeps equal values in their old order."]],
  ],
  "practice/really-hard": [["np.pad(array, pad_width, mode=\"constant\", constant_values=0)", "Puts a border around an array.", ["pad_width", "How wide the border is."], ["mode", "What fills it. `\"constant\"` uses one value, and `\"edge\"` repeats the outermost ones."], ["constant_values", "The value for `\"constant\"`."]]],
};
