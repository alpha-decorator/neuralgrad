/** The terms of each statistics topic, for the list at its end. The key is lesson/topic. */
export const terms: Record<string, [term: string, meaning: string][] | undefined> = {
  "data-types/describe": [
    ["Descriptive statistics", "Numbers, tables and pictures that sum up the data you have."],
    ["Inferential statistics", "Conclusions from the data about something larger, with a statement of how sure they are."],
    ["Observation, case", "One row of the table: one day, one guest."],
    ["Variable", "One column: something that was noted for each case. In ML, often called a feature."],
    ["$n$", "The number of observations."],
    ["Population and sample", "Everything you want to speak about, and the part of it that you have."],
  ],
  "data-types/kinds": [
    ["Numeric", "Numbers whose differences mean an amount. Also called quantitative."],
    ["Discrete and continuous", "Counted in whole steps, and measured with any value in between."],
    ["Ordinal", "Categories with an order, but without a fixed distance."],
    ["Categorical", "Names without an order. Also called nominal."],
  ],
  "data-types/frequency": [
    ["Frequency", "How often a value appears, $f$."],
    ["Relative frequency", "The frequency divided by $n$: a share from 0 to 1."],
    ["Cumulative relative frequency", "The running total of the shares, from the lowest value up."],
    ["Distribution", "Which values appear, and how often."],
  ],
  "data-types/histogram": [
    ["Bin", "One of the equal steps into which the scale is divided."],
    ["Histogram", "A picture with a bar for each bin. Its height is the number of values inside."],
    ["Peak", "A hill in the picture: values that appear often."],
  ],
  "center/mean": [
    ["Mean", "The sum of all values divided by their number, $\\bar{x}$. Also called the average."],
    ["Deviation", "A value minus the mean, $x_i - \\bar{x}$."],
    ["Weighted mean", "A mean in which some values count more than others."],
    ["$\\mu$", "The Greek letter “mu”, for the mean of a whole population."],
  ],
  "center/median": [
    ["Median", "The middle of the sorted values. With an even $n$, the mean of the two in the middle."],
    ["Robust", "Hardly changed by a few extreme values."],
  ],
  "center/mode": [
    ["Mode", "The value that appears most often. There can be several."],
  ],
  "center/shape": [
    ["Symmetric", "The left and the right side mirror each other."],
    ["Skewed to the right", "A long tail toward the large values. Also called positively skewed."],
    ["Skewed to the left", "A long tail toward the small values."],
    ["Bimodal", "With two peaks. Often two groups are hidden in one column."],
  ],
  "position/quartiles": [
    ["Quartiles", "$Q_1$, $Q_2$ and $Q_3$: three cuts that divide the sorted data into quarters."],
    ["Interpolation", "Finding a value between two others by going a part of the way."],
  ],
  "position/percentiles": [
    ["Percentile", "The $p$-th percentile is the value that about $p$ percent of the data don’t exceed."],
    ["Quantile", "The same with a share: the quantile 0.9 is the 90th percentile."],
    ["Percentile rank", "The other way round: the percentage of the data at or below a value."],
  ],
  "position/box": [
    ["Five-number summary", "Lowest value, $Q_1$, median, $Q_3$, highest value."],
    ["Box plot", "A picture of these five numbers. The box holds the middle half."],
    ["Whiskers", "The lines on both sides of the box."],
  ],
  "spread/range": [
    ["Range", "The highest value minus the lowest one."],
    ["IQR", "Interquartile range, $Q_3 - Q_1$: the length of the middle half."],
  ],
  "spread/variance": [
    ["Variance", "The mean of the squared deviations, $\\sigma^2$."],
    ["Sum of squares", "The squared deviations, added up."],
    ["Mean absolute deviation", "The mean of the distances from the mean, without squares."],
  ],
  "spread/deviation": [
    ["Standard deviation", "The square root of the variance, $\\sigma$."],
    ["68–95–99.7 rule", "In a bell shape, about these percentages lie within 1, 2 and 3 standard deviations."],
  ],
  "spread/sample": [
    ["Sample variance", "$s^2$, the sum of squares divided by $n - 1$."],
    ["Bessel’s correction", "The name for dividing by $n - 1$."],
    ["`ddof`", "“Delta degrees of freedom”: what NumPy and Pandas take away from $n$."],
  ],
  "spread/z-scores": [
    ["z-score", "How many standard deviations a value lies above or below the mean."],
    ["Standardization", "Turning a whole column into z-scores. Then its mean is 0 and its standard deviation 1."],
  ],
  "spread/outliers": [
    ["Outlier", "A value unusually far from the others."],
    ["Fences", "$Q_1 - 1.5 \\cdot \\text{IQR}$ and $Q_3 + 1.5 \\cdot \\text{IQR}$, the usual limits."],
  ],
  "two-categories/table": [
    ["Contingency table", "A table that counts each combination of two categories. Also called a two-way table."],
    ["Joint frequency", "The count in one cell."],
    ["Marginal total", "The sum of a row or of a column, written at the edge."],
  ],
  "two-categories/shares": [
    ["Joint share", "A cell divided by the total of all."],
    ["Conditional share", "A cell divided by the total of its row, or of its column."],
    ["Association", "The shares differ from group to group. Without any difference, the two are independent."],
    ["Expected count", "What a cell would hold if the two had nothing to do with each other."],
  ],
  "two-categories/third": [
    ["Simpson’s paradox", "A comparison that turns around when the groups are taken together."],
    ["Confounder", "A third thing that is connected with both of the two that you compare."],
  ],
  "two-numbers/scatter": [
    ["Scatterplot", "A picture with one dot for each case, placed by two of its numbers."],
    ["Positive, negative relation", "Both grow together, or one falls while the other grows."],
  ],
  "two-numbers/covariance": [
    ["Covariance", "The mean of the products of the deviations of two columns."],
  ],
  "two-numbers/correlation": [
    ["Correlation, $r$", "The covariance divided by both standard deviations. Also called Pearson’s r."],
  ],
  "two-numbers/limits": [
    ["Linear relation", "One that follows a straight line."],
    ["Rank", "The place of a value in the sorted list: 1 for the smallest."],
    ["Rank correlation", "Pearson’s r of the ranks. Also called Spearman’s correlation."],
  ],
  "two-numbers/causation": [
    ["Common cause", "Something that drives both columns, a confounder."],
    ["Reverse direction", "The second thing drives the first, and not the other way round."],
    ["Experiment", "You change one thing yourself, by chance and not by choice, and watch the other."],
  ],
  "number-and-category/groups": [
    ["Pooled standard deviation", "The common spread inside two groups, $s_p$."],
    ["Cohen’s d", "The difference between two means, counted in pooled standard deviations."],
    ["Effect size", "A number that says how large a difference is, without a unit."],
  ],
  "number-and-category/point-biserial": [
    ["Binary", "With exactly two values, such as rain and no rain."],
    ["Point-biserial correlation", "The correlation of a number with a binary category, $r_{pb}$."],
  ],
  "number-and-category/pearson": [
    ["Coding", "Writing a category as numbers, here 0 and 1."],
  ],
  "number-and-category/several": [
    ["Variance between the groups", "What is left if each value is replaced by the mean of its group."],
    ["Variance within the groups", "What remains around the group means."],
    ["Eta squared, $\\eta^2$", "The share of the total variance that lies between the groups."],
  ],
};
