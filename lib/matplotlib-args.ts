import type { Args } from "./args.ts";

/** The functions that each Matplotlib topic introduces, with their parameters. */
export const args: Args = {
  "first-plot/line": [
    ["plt.subplots(figsize=None)", "Makes a figure with an empty chart, and gives you both.", ["figsize", "Width and height in inches, such as `(8, 4)`. Without it: 6.4 by 4.8."]],
    ["ax.plot(x, y)", "Draws a line through points.", ["x", "How far to the right each point is. If you leave it out, Matplotlib counts 0, 1, 2."], ["y", "How high each point is."]],
    ["plt.show()", "Shows the finished figure."],
  ],
  "first-plot/labels": [["ax.set_title(label) · ax.set_xlabel(label) · ax.set_ylabel(label)", "Write the three texts. They take the same parameters.", ["label", "The text."], ["fontsize", "The size of the letters, such as `14`."]]],
  "first-plot/several": [
    ["ax.plot(x, y, marker=None, linestyle=\"-\", linewidth=1.5, color=None)", "Draws a line, and says how it looks.", ["marker", "The sign at each point: `\"o\"` a dot, `\"s\"` a square, `\"^\"` a triangle, `\"x\"` a cross. Without it: none."], ["linestyle", "`\"-\"` solid, `\"--\"` dashed, `\":\"` dotted, or `\"\"` for no line."], ["linewidth", "How thick the line is."], ["color", "Its color. Without it, each new line gets the next color of a fixed list."]],
    ["line.get_marker() · line.get_linestyle()", "Tell you what a line was drawn with. You need them only for checking."],
  ],
  "basic/scatter": [
    ["ax.scatter(x, y, s=None, c=None, color=None, marker=None, alpha=None)", "Draws one dot for each row.", ["x, y", "Where each dot goes."], ["s", "The size of the dots. One number, or a list with one for each dot."], ["c", "A list with one number for each dot. Then the color shows a third column."], ["color", "One color for all the dots."], ["marker", "The shape, as in `plot`."], ["alpha", "How solid the dots are, from 0 (invisible) to 1. With `0.3`, crowded places look darker."]],
    ["column.corr(other, method=\"pearson\")", "The correlation of two columns.", ["other", "The second column."], ["method", "`\"pearson\"` measures how close the dots are to a straight line. `\"spearman\"` compares only the order, so it also accepts a curve that keeps rising."]],
  ],
  "basic/bars": [
    ["ax.bar(x, height, width=0.8, bottom=None, color=None)", "Draws standing bars.", ["x", "A name or a place for each bar."], ["height", "How high each bar is."], ["width", "How wide the bars are. With 1, they touch."], ["bottom", "Where each bar begins. It is needed to stack bars, and otherwise 0."], ["color", "One color for all, or a list with one for each."]],
    ["ax.barh(y, width, height=0.8, color=None)", "Draws lying bars. Width and height change places.", ["y", "A name for each bar."], ["width", "How long each bar is. This is your number."], ["height", "How thick the bars are."], ["color", "As in `bar`."]],
  ],
  "basic/spread": [["ax.hist(x, bins=None, range=None, density=False)", "Counts values in ranges, and draws the counts. It also gives them back, together with the borders and the bars.", ["x", "The values of one column. They aren’t counted yet."], ["bins", "How many ranges, or a list with their borders. Without it: 10."], ["range", "The lowest and the highest value to include. Without it: everything."], ["density", "`True` draws shares instead of counts, so that all the bars together have an area of 1. This lets you compare groups of different size."]]],
  "basic/box": [["ax.boxplot(x, tick_labels=None, whis=None, showfliers=None)", "Draws a box for each group.", ["x", "A list of groups. Each group is a list or a column."], ["tick_labels", "The names below the boxes."], ["whis", "How far the whiskers may reach, counted in box heights. Usually 1.5."], ["showfliers", "`False` hides the outliers. Be careful: the reader won’t know that they exist."]]],
  "basic/correlation": [
    ["table.corr(method=\"pearson\")", "The correlation of every column with every other, as a table."],
    ["ax.imshow(X, cmap=None, vmin=None, vmax=None)", "Draws a grid of numbers as colors.", ["X", "The grid."], ["cmap", "The colormap: which number gets which color. `\"coolwarm\"` goes from blue over pale to red, and `\"Blues\"` from pale to dark."], ["vmin", "The number that gets the first color. Without it: the smallest one in the grid."], ["vmax", "The number that gets the last color. Without it: the largest one."]],
    ["ax.set_xticks(ticks, labels=None) · ax.set_yticks(ticks, labels=None)", "Set the marks on an axis.", ["ticks", "Where the marks go. In a grid, these are 0, 1, 2 and so on."], ["labels", "What to write there. Without it: the numbers."]],
    ["fig.colorbar(mappable, ax=None, label=\"\")", "Adds a scale that shows which color means which number.", ["mappable", "What `ax.imshow` gave back."], ["ax", "The chart it belongs to, if there are several."], ["label", "The name of the scale."]],
  ],
  "basic/pie": [["ax.pie(x, labels=None, autopct=None, startangle=0)", "Draws a pie chart.", ["x", "The amounts. Matplotlib works out the shares."], ["labels", "A name for each slice."], ["autopct", "How to write the percentage. `\"%.0f%%\"` means: a number without decimals, and then a percent sign."], ["startangle", "Where the first slice begins, in degrees. 90 is at the top."]]],
  "basic/check": [
    ["ax.axhline(y=0, color=None, linestyle=\"-\", label=None)", "Draws a level line across the whole chart, for example a goal.", ["y", "Its height."], ["color", "Its color."], ["linestyle", "`\"--\"` makes it dashed."], ["label", "Its name in the legend."]],
    ["ax.plot(x, y, label=None)", "The same `plot` as before.", ["label", "The name of the line. `ax.legend()` shows it."]],
    ["ax.legend()", "Shows the names of all lines in a small box."],
  ],
  "clear/legend": [
    ["ax.legend(loc=\"best\", title=None, ncols=1)", "Shows the names given with `label`.", ["loc", "The place, such as `\"upper left\"`. `\"best\"` looks for a free corner."], ["title", "A heading for the box."], ["ncols", "In how many columns the names stand."]],
    ["ax.text(x, y, s, ha=\"left\", va=\"baseline\", fontsize=None)", "Writes words into the chart.", ["x, y", "The place, in the units of your data."], ["s", "The text."], ["ha", "“Horizontal alignment”: which side of the text is at x: `\"left\"`, `\"center\"` or `\"right\"`."], ["va", "“Vertical alignment”: which part of it is at y: `\"top\"`, `\"center\"`, `\"bottom\"`, or `\"baseline\"`, the line on which the letters stand."], ["fontsize", "The size of the letters."]],
    ["ax.get_legend() · legend.get_texts() · text.get_position()", "Read what is in a chart. You need them only for checking."],
  ],
  "clear/color": [["ax.bar(x, height, color=None, edgecolor=None, alpha=None)", "The parameters for color work in nearly every chart.", ["color", "A name, a code, or a list with one color for each bar."], ["edgecolor", "The color of the outline."], ["alpha", "How solid the color is, from 0 (invisible) to 1."]]],
  "clear/honest": [
    ["ax.set_ylim(bottom=None, top=None)", "Sets the ends of the y axis. `ax.set_xlim` does the same for the x axis.", ["bottom", "The lower end. `ax.set_ylim(bottom=0)` leaves the upper end as it was."], ["top", "The upper end."]],
    ["ax.grid(visible=None, axis=\"both\")", "Draws thin lines behind the data.", ["visible", "`True` shows them, and `False` hides them."], ["axis", "`\"y\"` draws only the level lines, which is often enough."]],
  ],
  "clear/several": [
    ["plt.subplots(nrows=1, ncols=1, sharex=False, sharey=False, figsize=None)", "Makes a figure with a grid of charts.", ["nrows, ncols", "How many rows and columns of charts."], ["sharex, sharey", "`True` gives all of them the same x axis or the same y axis."], ["figsize", "The size of the whole figure, and not of one chart."]],
    ["plt.figure(figsize=None)", "Makes an empty figure without a chart."],
    ["fig.subplots(nrows=1, ncols=1, sharex=False, sharey=False)", "Puts a grid of charts into a figure that you already have. The parameters mean the same as above.", ["sharey", "`True` gives all of them the same y axis."]],
  ],
  "clear/saving": [
    ["fig.savefig(fname, dpi=\"figure\", bbox_inches=None, transparent=None)", "Saves the figure as a file.", ["fname", "The name of the file. Its ending decides the format."], ["dpi", "Dots per inch. A figure of 6 by 4 inches at 200 dpi has 1200 by 800 pixels."], ["bbox_inches", "`\"tight\"` cuts off empty margins, and keeps labels from being cut."], ["transparent", "`True` leaves out the white background."]],
    ["Path(file).exists()", "True, if there is a file with this name."],
  ],
  "clear/check": [["ax.margins(x=None, y=None)", "Sets the empty space between the data and the frame.", ["x, y", "How much, as a share of the data. `0.15` adds 15 percent on each side, which makes room for words."]]],
  "practice/moderate": [
    ["ax.bar(x, height, bottom=None) · ax.hist(x, bins=None) · ax.scatter(x, y)", "Three things that these charts have in common.", ["label", "The name for the legend. Give one in each call."], ["alpha", "How solid the color is. With `0.5`, two histograms on top of each other stay visible."], ["bottom", "Only for bars: where they begin. Give the first amounts here, and the second bars stand on top of them."]],
    ["ax.bar_label(container, fmt=\"%g\", padding=0)", "Writes the value at each bar.", ["container", "What `ax.bar` gave back."], ["fmt", "How to write the number. `\"%.1f\"` gives one decimal."], ["padding", "The distance between the bar and the number."]],
    ["ax.axvline(x=0, color=None, linestyle=\"-\", label=None)", "Draws an upright line, for example on the day of a change.", ["x", "Its place."], ["color, linestyle, label", "As in `ax.plot`."]],
  ],
  "practice/hard": [
    ["np.polyfit(x, y, deg)", "Finds the line or curve that fits the points best. It makes the sum of the squared distances as small as possible.", ["x, y", "The points."], ["deg", "The degree: 1 for a straight line, 2 for a curve with one bend. With 1, you get the slope and the start, in this order."]],
    ["ax.fill_between(x, y1, y2=0, alpha=None)", "Fills the area between two lines.", ["y1, y2", "The heights of the two lines."], ["alpha", "How solid the color is. Take a low value, so that the line stays visible."]],
    ["ax.set_yscale(value)", "Changes how the axis counts.", ["value", "`\"log\"` makes each step ten times larger than the one before, so that 10 and 9,000,000 fit into one chart. `\"linear\"` is the usual scale."]],
  ],
  "practice/really-hard": [
    ["abs(number)", "The number without its sign, so −3 becomes 3."],
    ["ax.scatter(x, y, s=None, marker=None, color=None)", "You know it already. Here, three details matter.", ["s", "The size. The usual one is 36."], ["marker", "`\"X\"` is a thick cross."], ["color", "One color for all the points."]],
    ["ax.imshow(X, cmap=None, alpha=None)", "Draws a grid as colors.", ["alpha", "A lower value makes the colors paler, so that you can read numbers on top."]],
  ],
  "advanced/predicted": [["np.polyfit(x, y, deg)", "Finds the straight line or curve that fits best.", ["x, y", "The known days: their temperatures, and their cups."], ["deg", "The degree. 1 is a straight line, and you get back its slope and its start."]]],
  "advanced/confusion": [
    ["np.trace(a)", "Adds up the diagonal of a grid. Here, that is every right answer."],
    ["ax.imshow(X, cmap=None, alpha=None)", "Draws the matrix as colors.", ["cmap", "The colormap. `\"Blues\"` goes from pale to dark, so many cases look dark."], ["alpha", "How solid the colors are. A lower value keeps the numbers readable."]],
    ["ax.text(x, y, s, ha=\"left\", va=\"baseline\")", "Writes the count into a cell.", ["x, y", "The place. x is the column and y the row, so the order is the reverse of `matrix[row, column]`."], ["s", "The text."], ["ha, va", "With `\"center\"` for both, the number stands in the middle of its cell."]],
  ],
  "advanced/roc": [
    ["np.argsort(a)", "The positions that sort the scores, from the smallest. The minus in `-score` turns this around, so the highest comes first."],
    ["a.cumsum()", "A running total. After each customer, it says how many have been found so far."],
    ["rng.normal(size=None)", "Makes up the scores: random values around 0.", ["size", "How many."]],
  ],
  "advanced/importance": [["pd.Series(data)", "Makes a column with names.", ["data", "A dictionary: the names, and a number for each."]], ["column.sort_values(ascending=True)", "Sorts by the numbers. `barh` begins at the bottom, so the largest ends up at the top.", ["ascending", "`False` turns the order around."]]],
  "advanced/loss": [["np.log(x)", "The natural logarithm of each value.", ["x", "A number or an array. It must be larger than 0."]], ["np.round(a, decimals=0)", "Rounds every value.", ["decimals", "How many decimals to keep."]]],
  "advanced/boundary": [
    ["np.repeat(a, repeats)", "Repeats each value.", ["repeats", "How many times. `np.repeat([0, 1], 2)` gives 0, 0, 1, 1."]],
    ["np.meshgrid(x, y)", "Makes two grids: one holds the x of every place, and the other the y.", ["x, y", "The values along the bottom, and up the side."]],
    ["a.ravel()", "Puts all the values into one row."],
    ["ax.contourf(X, Y, Z, levels=None, colors=None, alpha=None)", "Fills areas according to a value.", ["X, Y", "The two grids of places."], ["Z", "The value at each place. Here: the answer of the model."], ["levels", "How many steps to divide the values into, or a list of borders."], ["colors", "A color for each area. Use `cmap` instead for many of them."], ["alpha", "How solid the areas are. Pale ones keep the points visible."]],
  ],
  "advanced/pictures": [["table.to_numpy()", "The values of a table as a NumPy array."], ["ax.axis(arg)", "Changes both axes at once.", ["arg", "`\"off\"` hides them, and `\"equal\"` makes one step equally long on both."]]],
};
