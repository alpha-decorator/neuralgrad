/** The exercises of the Matplotlib lessons. The harness describes each chart in words and compares the descriptions. Run `npm run wants -- matplotlib` after a change: it also draws the goals into public/charts. */
import { build, type Lab } from "./lab.ts";
import { wants } from "./matplotlib-wants.ts";

const args = (...a: string[]) => a.map((x) => x.split(";"));
const add = (rows: string[][], ...more: string[]) => rows.map((r, i) => [...r, ...more[i].split(";")]);
/* Inputs that several exercises share. */
const lines = args("[1, 2, 3, 4, 5];[42, 51, 36, 60, 55]", "[1, 2, 3];[10, 20, 15]", "[5, 6, 7, 8];[9, 7, 8, 3]", "[1, 2];[100, 50]", "[10, 20, 30, 40];[1, 4, 9, 16]", "[2, 4, 8];[5, 5, 6]", "[1, 3, 5, 7];[0, 12, 4, 30]", "[3, 4, 5];[33, 22, 11]");
const pairs = args("[1, 2, 3, 4];[112, 104, 98, 90];[14, 29, 45, 61]", "[1, 2, 3];[5, 6, 7];[7, 6, 5]", "[1, 2];[10, 30];[20, 25]", "[4, 5, 6];[1, 1, 2];[3, 2, 3]", "[1, 2, 3];[80, 70, 75];[8, 9, 12]", "[10, 11];[0, 5];[5, 1]", "[1, 2, 3, 4];[4, 3, 2, 1];[1, 2, 3, 5]", "[7, 8, 9];[50, 40, 45];[41, 42, 43]");
const bars = args("[\"Station\", \"Market\", \"Park\"];[1954, 2029, 1286]", "[\"Tea\", \"Coffee\"];[300, 180]", "[\"Mon\", \"Tue\", \"Wed\"];[42, 51, 36]", "[\"A\", \"B\", \"C\", \"D\"];[4, 1, 3, 2]", "[\"Cat\", \"Dog\"];[7, 9]", "[\"North\", \"South\", \"East\"];[0, 12, 5]", "[\"x\", \"y\", \"z\"];[10, 30, 20]", "[\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"];[15, 48, 40, 33]");
const dots = args("[25, 27, 30, 33, 36];[118, 110, 100, 88, 80]", "[1, 2, 3];[2, 4, 7]", "[10, 20, 30, 40];[8, 6, 5, 1]", "[0, 1];[5, 9]", "[3, 1, 2];[30, 12, 19]", "[50, 60, 70, 80];[1, 3, 2, 5]", "[5, 6, 7, 9];[10, 13, 13, 19]", "[1.5, 2.5, 4];[3, 2, 0]");

export const raw: Record<string, Lab> = {
  /* First plot */
  mpLine: { title: "Your first line", text: "Write `draw(ax, days, cups)`. It draws a line into `ax`, with the days along the bottom and the cups upward.", hint: "ax.plot takes the x values first, and the y values second.",
    def: "def draw(ax, days, cups):", start: "    ax.plot(___, ___)", body: "    ax.plot(days, cups)", cases: lines, slips: [
      ["ax.plot(days, cups)", "ax.plot(cups, days)", "The chart lies on its side. What goes along the bottom, the days, comes first."],
      ["ax.plot(days, cups)", "ax.plot(cups)", "Without the days, Matplotlib counts 0, 1, 2 along the bottom. Give it both lists."],
      ["ax.plot(days, cups)", "ax.scatter(days, cups)", "Those are single dots. For a connected line, use plot."],
    ] },
  mpLabels: { title: "Say what it shows", text: "Write `draw(ax, days, cups, title)`. It draws the line, and writes the given title above it. The label of the x axis is `Day`, and the label of the y axis is `Cups`.", hint: "Three methods: ax.set_title(title), ax.set_xlabel(\"Day\") and ax.set_ylabel(\"Cups\").",
    def: "def draw(ax, days, cups, title):", body: "    ax.plot(days, cups)\n    ax.set_title(title)\n    ax.set_xlabel(\"Day\")\n    ax.set_ylabel(\"Cups\")", cases: add(lines, "\"A good week\"", "\"Three days\"", "\"Sales fell\"", "\"Two days\"", "\"Growth\"", "\"Almost flat\"", "\"Up and down\"", "\"Every day less\""), slips: [
      ["ax.set_xlabel(\"Day\")\n    ax.set_ylabel(\"Cups\")", "ax.set_xlabel(\"Cups\")\n    ax.set_ylabel(\"Day\")", "The two labels are swapped. x is the axis along the bottom, and it shows the days."],
      ["set_title(title)", "set_title(\"title\")", "The chart now says “title”. Without the quotes, you get the text that is stored in the variable."],
      ["    ax.set_ylabel(\"Cups\")", "    pass", "The y axis has no label, so nobody knows what the numbers count."],
    ] },
  mpDots: { title: "Show the measured points", text: "Write `draw(ax, days, cups)`. It draws a dashed line, with a round dot at every value.", hint: "ax.plot has options for both: marker=\"o\" and linestyle=\"--\".",
    def: "def draw(ax, days, cups):", body: "    ax.plot(days, cups, marker=\"o\", linestyle=\"--\")", cases: lines, slips: [
      ["marker=\"o\", ", "", "The line is dashed, but it has no dots. Add marker=\"o\"."],
      [", linestyle=\"--\"", "", "The dots are there. The line should be dashed: linestyle=\"--\"."],
      ["linestyle=\"--\"", "linestyle=\":\"", "That line is dotted. Two minus signs, \"--\", make it dashed."],
    ] },
  mpTwo: { title: "Two lines, and their sum", text: "Write `draw(ax, days, hot, iced)`. It draws three lines into the same chart: first `hot`, then `iced`, and then the sum of the two for each day.", hint: "Call ax.plot three times. For the sum, go through both lists together: [h + i for h, i in zip(hot, iced)].",
    def: "def draw(ax, days, hot, iced):", body: "    ax.plot(days, hot)\n    ax.plot(days, iced)\n    ax.plot(days, [h + i for h, i in zip(hot, iced)])", cases: pairs, slips: [
      ["    ax.plot(days, [h + i for h, i in zip(hot, iced)])", "    pass", "The line for the sum is missing."],
      ["[h + i for h, i in zip(hot, iced)]", "[h - i for h, i in zip(hot, iced)]", "The third line shows the difference. The question asks for the sum."],
      ["    ax.plot(days, hot)\n    ax.plot(days, iced)", "    ax.plot(days, iced)\n    ax.plot(days, hot)", "All the lines are there, but iced came first. The order decides the colors, so draw hot first."],
    ] },

  /* Choosing a chart */
  mpScatter: { title: "Two measurements", text: "Write `draw(ax, heat, cups)`. It draws one dot for each day, with the temperature along the bottom. Label the axes `Temperature` and `Cups`.", hint: "ax.scatter(x, y) takes the same two lists as plot.",
    def: "def draw(ax, heat, cups):", body: "    ax.scatter(heat, cups)\n    ax.set_xlabel(\"Temperature\")\n    ax.set_ylabel(\"Cups\")", cases: dots, slips: [
      ["ax.scatter(heat, cups)", "ax.plot(heat, cups)", "A line connects the days in the order of the list. That order means nothing here, so draw only the dots."],
      ["ax.scatter(heat, cups)", "ax.scatter(cups, heat)", "The two lists are swapped. The temperature goes along the bottom, so it comes first."],
      ["    ax.set_xlabel(\"Temperature\")\n", "", "The label of the x axis is missing."],
    ] },
  mpBar: { title: "Compare amounts", text: "Write `draw(ax, names, cups)`. It draws a bar for each name. The label of the y axis is `Cups`.", hint: "ax.bar(names, heights)",
    def: "def draw(ax, names, cups):", body: "    ax.bar(names, cups)\n    ax.set_ylabel(\"Cups\")", cases: bars, slips: [
      ["ax.bar(names, cups)", "ax.barh(names, cups)", "Those bars lie on their side. bar makes them stand, and barh, with an h for “horizontal”, lets them lie."],
      ["ax.bar(names, cups)", "ax.plot(names, cups)", "A line suggests a path from one name to the next. Between a station and a market there is nothing. Use bars."],
      ["ax.set_ylabel", "ax.set_xlabel", "You labeled the axis along the bottom. The cups are counted upward, on the y axis."],
    ] },
  mpHist: { title: "How are the values spread?", text: "Write `draw(ax, minutes, n)`. It draws a histogram of the waiting times with `n` bins. The label of the x axis is `Minutes`, and that of the y axis is `Customers`.", hint: "ax.hist(minutes, bins=n) counts the values and draws the bars.",
    def: "def draw(ax, minutes, n):", body: "    ax.hist(minutes, bins=n)\n    ax.set_xlabel(\"Minutes\")\n    ax.set_ylabel(\"Customers\")", cases: args("[2, 3, 3, 4, 3, 9, 10, 9, 8];4", "[1, 2, 3, 4];2", "[5, 5, 6, 7, 9];4", "[0, 10, 20, 30, 40];5", "[1, 1, 1, 8];7", "[2.5, 3.5, 3, 6.5];2", "[10, 12, 11, 15, 20, 11];5", "[4, 8, 6, 2, 8];3"), slips: [
      [", bins=n", "", "You didn’t say how many bins, so Matplotlib made 10. Pass bins=n."],
      ["ax.hist(minutes, bins=n)", "ax.bar(range(len(minutes)), minutes)", "That is one bar for each customer. A histogram counts how many customers fall into each range of minutes."],
      ["ax.set_xlabel(\"Minutes\")\n    ax.set_ylabel(\"Customers\")", "ax.set_xlabel(\"Customers\")\n    ax.set_ylabel(\"Minutes\")", "The labels are swapped. Along the bottom are the minutes, and the height counts the customers."],
    ] },
  mpOrder: { title: "Bars in order", level: "Moderate", text: "Bars are easiest to read from the largest to the smallest. Write `draw(ax, names, cups)`, which draws them in this order. No two values are equal.", hint: "Join and sort the lists: rows = sorted(zip(cups, names), reverse=True). Then take the names and the numbers out again.",
    def: "def draw(ax, names, cups):", body: "    rows = sorted(zip(cups, names), reverse=True)\n    ax.bar([n for c, n in rows], [c for c, n in rows])", cases: bars, slips: [
      [", reverse=True", "", "The smallest bar comes first. Use reverse=True."],
      ["sorted(zip(cups, names), reverse=True)", "list(zip(cups, names))", "The bars are in the order in which they arrived. Sort them first."],
      ["[n for c, n in rows], [c for c, n in rows]", "names, sorted(cups, reverse=True)", "Only the numbers were sorted, and the names stayed where they were. So the bars now carry wrong names. Sort the pairs."],
    ] },

  /* Making it clear */
  mpLegend: { title: "Name the lines", text: "Write `draw(ax, days, hot, iced)`. It draws both lines, with the labels `Hot tea` and `Iced tea`, and a legend that shows them.", hint: "Give each plot its own label=\"...\". The legend appears only after ax.legend().",
    def: "def draw(ax, days, hot, iced):", body: "    ax.plot(days, hot, label=\"Hot tea\")\n    ax.plot(days, iced, label=\"Iced tea\")\n    ax.legend()", cases: pairs, slips: [
      ["    ax.legend()", "    pass", "The lines have labels, but nobody can see them. ax.legend() makes them visible."],
      ["label=\"Hot tea\"", "label=\"Iced tea\"", "Both lines have the same name."],
      ["ax.plot(days, hot, label", "ax.plot(days, iced, label", "Both lines show the iced tea."],
    ] },
  mpHighlight: { title: "Point to the best", level: "Moderate", colors: true, text: "Write `draw(ax, names, cups)`. All bars are `lightgray`, except the highest one, which is `tab:orange`. Only one bar has the highest value.", hint: "ax.bar takes a list of colors, one for each bar: color=[\"tab:orange\" if c == max(cups) else \"lightgray\" for c in cups].",
    def: "def draw(ax, names, cups):", body: "    colors = [\"tab:orange\" if c == max(cups) else \"lightgray\" for c in cups]\n    ax.bar(names, cups, color=colors)", cases: bars, slips: [
      ["max(cups)", "min(cups)", "You marked the lowest bar."],
      ["\"tab:orange\" if c == max(cups) else \"lightgray\"", "\"lightgray\" if c == max(cups) else \"tab:orange\"", "The colors are the wrong way round. The loud color belongs to the one bar that matters."],
      [", color=colors", "", "You made the list of colors, but didn’t use it. Pass color=colors to ax.bar."],
    ] },
  mpZero: { title: "An honest axis", text: "Write `draw(ax, days, cups, top)`. It draws a line, with a y axis that runs from 0 to `top`, and a grid in the background.", hint: "ax.set_ylim(low, high) sets the ends of the axis, and ax.grid(True) draws the grid.",
    def: "def draw(ax, days, cups, top):", body: "    ax.plot(days, cups)\n    ax.set_ylim(0, top)\n    ax.grid(True)", cases: add(lines, "70", "25", "12", "120", "20", "10", "40", "50"), slips: [
      ["set_ylim(0, top)", "set_ylim(min(cups), top)", "The axis begins at the smallest value, so small changes look huge. Begin at 0."],
      ["set_ylim(0, top)", "set_xlim(0, top)", "You changed the x axis. For the height, use set_ylim."],
      ["    ax.grid(True)", "    pass", "The grid is missing."],
    ] },
  mpSide: { title: "Two charts side by side", level: "Moderate", text: "This function gets an empty figure. Write `draw(fig, days, hot, iced)`. It makes two charts next to each other, with the same y axis: `hot` on the left and `iced` on the right, as lines. Their titles are `Hot tea` and `Iced tea`.", hint: "left, right = fig.subplots(1, 2, sharey=True): one row, two columns.",
    def: "def draw(fig, days, hot, iced):", body: "    left, right = fig.subplots(1, 2, sharey=True)\n    left.plot(days, hot)\n    left.set_title(\"Hot tea\")\n    right.plot(days, iced)\n    right.set_title(\"Iced tea\")", cases: pairs, slips: [
      ["left.plot(days, hot)", "left.plot(days, iced)", "The left chart should show the hot tea."],
      ["    right.plot(days, iced)", "    left.plot(days, iced)", "Both lines are in the left chart, and the right one is empty."],
      ["    right.set_title(\"Iced tea\")", "    left.set_title(\"Iced tea\")", "The second title replaced the first. Each chart has its own set_title."],
    ] },
  mpBest: { title: "Write the message into the chart", level: "Moderate", text: "Write `draw(ax, days, cups)`. It draws the line, and writes the text `Best day` at its highest point. If several days are equal, take the first.", hint: "i = cups.index(max(cups)) is the position of the best day. Then ax.text(days[i], cups[i], \"Best day\").",
    def: "def draw(ax, days, cups):", body: "    ax.plot(days, cups)\n    i = cups.index(max(cups))\n    ax.text(days[i], cups[i], \"Best day\")\n    ax.margins(y=0.15)", cases: lines, slips: [
      ["ax.text(days[i], cups[i]", "ax.text(i, cups[i]", "i is a position in the list, and not a day. The place on the x axis is days[i]."],
      ["max(cups)", "min(cups)", "You marked the worst day."],
      ["ax.text(days[i], cups[i]", "ax.text(cups[i], days[i]", "The place is given as x and then y: first the day, and then the cups."],
    ] },

  /* Charts for machine learning */
  mpBoxes: { title: "Compare whole groups", text: "Write `draw(ax, groups)`. `groups` is a dictionary of names and lists of numbers. Draw a box plot with one box for each list, and the names below. The label of the y axis is `Cups`.", hint: "ax.boxplot(list(groups.values()), tick_labels=list(groups))",
    def: "def draw(ax, groups):", body: "    ax.boxplot(list(groups.values()), tick_labels=list(groups))\n    ax.set_ylabel(\"Cups\")", cases: args("{\"Station\": [40, 42, 38, 45, 41, 60], \"Park\": [26, 24, 29, 25, 27, 26]}", "{\"A\": [1, 2, 3, 4, 5], \"B\": [2, 2, 2, 9]}", "{\"only\": [5, 6, 7, 8]}", "{\"x\": [10, 20, 30], \"y\": [15, 25, 35], \"z\": [0, 1, 2]}", "{\"Mon\": [3, 8, 4, 6], \"Tue\": [7, 7, 8, 1]}", "{\"old\": [1, 1, 2, 3, 20], \"new\": [2, 3, 3, 4, 5]}", "{\"p\": [4, 4], \"q\": [6, 8]}", "{\"Tea\": [33, 40, 38, 36], \"Lassi\": [12, 15, 11, 30], \"Chai\": [18, 16, 17, 20]}"), slips: [
      [", tick_labels=list(groups)", "", "The boxes are called 1, 2, 3. Pass the names: tick_labels=list(groups)."],
      ["ax.boxplot(list(groups.values()), tick_labels=list(groups))", "ax.bar(list(groups), [sum(v) / len(v) for v in groups.values()])", "Bars show only the means. A box plot shows how each group is spread."],
      ["    ax.set_ylabel(\"Cups\")", "    pass", "The label of the y axis is missing."],
    ] },
  mpCorr: { title: "Which columns go together?", level: "Moderate", text: "Write `draw(ax, table)`. All columns of the table hold numbers. Show the correlation of every column with every other as a heatmap, with colors that run from −1 to 1. Write the names of the columns on both axes.", hint: "c = table.corr(). Then ax.imshow(c, vmin=-1, vmax=1, cmap=\"coolwarm\"), and set_xticks and set_yticks with range(len(c)) and c.columns.",
    def: "def draw(ax, table):", body: "    c = table.corr()\n    ax.imshow(c, vmin=-1, vmax=1, cmap=\"coolwarm\")\n    ax.set_xticks(range(len(c)), c.columns)\n    ax.set_yticks(range(len(c)), c.columns)", cases: args("heat,hot,iced|25,118,8|27,104,20|30,107,40|33,88,55", "a,b|1,2|2,3|3,1", "x,y|1,10|2,20|3,30", "u,v,w|1,3,2|2,2,5|3,1,1|4,0,4", "size,price|40,90|60,130|75,120|90,200", "p,q|5,1|3,2|4,4|1,5", "sun,rain,cups|8,0,50|2,9,20|5,3,45", "m,n|1,1|2,4|3,9|4,16"), slips: [
      ["vmin=-1, vmax=1, ", "", "Without limits, the colors run from the smallest to the largest value in this table. Then the same color means something else in every chart. Set vmin=-1 and vmax=1."],
      ["c = table.corr()", "c = table", "You drew the table itself. table.corr() gives the correlations."],
      ["    ax.set_yticks(range(len(c)), c.columns)", "    pass", "The names on the y axis are missing."],
    ] },
  mpAgainst: { title: "How close were the predictions?", text: "Write `draw(ax, actual, predicted)`. Draw a dot for each example, with the actual value along the bottom and the prediction upward. Then draw a dashed line from the point (low, low) to (high, high), where low and high are the smallest and largest actual values. Label the axes `Actual` and `Predicted`.", hint: "ends = [min(actual), max(actual)], and then ax.plot(ends, ends, linestyle=\"--\").",
    def: "def draw(ax, actual, predicted):", body: "    ax.scatter(actual, predicted)\n    ends = [min(actual), max(actual)]\n    ax.plot(ends, ends, linestyle=\"--\", color=\"gray\")\n    ax.set_xlabel(\"Actual\")\n    ax.set_ylabel(\"Predicted\")", cases: args("[80, 88, 95, 104, 112];[84, 86, 99, 101, 109]", "[1, 2, 3];[2, 2, 2]", "[10, 20];[12, 17]", "[5, 1, 3];[4, 2, 3.5]", "[100, 50, 75];[90, 60, 80]", "[0, 4, 8];[1, 3, 9]", "[7, 9, 8, 6];[7, 8, 9, 5]", "[2.5, 4.5];[3, 4]"), slips: [
      ["ax.scatter(actual, predicted)", "ax.scatter(predicted, actual)", "The axes are swapped: the actual values go along the bottom."],
      ["ax.plot(ends, ends", "ax.plot(ends, [min(predicted), max(predicted)]", "The line should show where a perfect model would be. There, both values are equal: from (low, low) to (high, high)."],
      ["linestyle=\"--\", ", "", "The line should be dashed."],
    ] },
  mpMixups: { title: "From answers to a matrix", level: "Moderate", text: "Write `draw(ax, true, predicted, names)`. The first two are lists of names, one for each example. Count how often each true name got each answer, and show the counts as a heatmap: the row is the true name, and the column the answer, both in the order of `names`. Write the names on both axes.", hint: "One cell is a count over pairs: sum(t == a and p == b for t, p in zip(true, predicted)). Build a list of rows with a in names, and in each row b in names.",
    def: "def draw(ax, true, predicted, names):", body: "    pairs = list(zip(true, predicted))\n    counts = [[pairs.count((a, b)) for b in names] for a in names]\n    ax.imshow(counts, cmap=\"Blues\")\n    ax.set_xticks(range(len(names)), names)\n    ax.set_yticks(range(len(names)), names)", cases: args("[\"tea\", \"tea\", \"tea\", \"milk\", \"milk\", \"juice\"];[\"tea\", \"tea\", \"milk\", \"milk\", \"milk\", \"tea\"];[\"tea\", \"milk\", \"juice\"]", "[\"a\", \"b\", \"b\"];[\"a\", \"a\", \"b\"];[\"a\", \"b\"]", "[\"no\", \"no\", \"no\", \"yes\"];[\"no\", \"no\", \"yes\", \"no\"];[\"no\", \"yes\"]", "[\"x\"];[\"y\"];[\"x\", \"y\"]", "[\"cat\", \"dog\", \"dog\", \"dog\"];[\"dog\", \"dog\", \"dog\", \"cat\"];[\"dog\", \"cat\"]", "[\"p\", \"q\", \"r\", \"p\"];[\"q\", \"q\", \"p\", \"p\"];[\"p\", \"q\", \"r\"]", "[\"m\", \"m\", \"n\"];[\"n\", \"n\", \"n\"];[\"m\", \"n\"]", "[\"u\", \"v\", \"u\", \"v\", \"u\"];[\"u\", \"u\", \"v\", \"v\", \"v\"];[\"u\", \"v\"]"), slips: [
      ["pairs.count((a, b))", "pairs.count((b, a))", "Rows and columns are swapped. The true name decides the row."],
      ["list(zip(true, predicted))", "list(zip(true, true))", "You compared the true names with themselves, so every answer looks right."],
      ["    ax.set_yticks(range(len(names)), names)", "    pass", "The names on the y axis are missing."],
    ] },
  mpPrecision: { title: "Precision and recall", level: "Hard", text: "Each example has a score, and a label of 1 or 0. Write `draw(ax, scores, labels)`. Go through the examples from the highest score to the lowest. After each one, work out two shares. Recall: how many of all the 1s have been found so far? Precision: how many of the examples taken so far are 1s? Draw a line with recall along the bottom and precision upward, and label the axes `Recall` and `Precision`. No two scores are equal.", hint: "order = [l for s, l in sorted(zip(scores, labels), reverse=True)]. After n examples, found = sum(order[:n]). Recall is found / sum(labels), and precision is found / n.",
    def: "def draw(ax, scores, labels):", body: "    order = [l for s, l in sorted(zip(scores, labels), reverse=True)]\n    recall, precision = [], []\n    for n in range(1, len(order) + 1):\n        found = sum(order[:n])\n        recall.append(found / sum(labels))\n        precision.append(found / n)\n    ax.plot(recall, precision)\n    ax.set_xlabel(\"Recall\")\n    ax.set_ylabel(\"Precision\")", cases: args("[0.9, 0.8, 0.7, 0.6, 0.4, 0.2];[1, 1, 0, 1, 0, 0]", "[0.9, 0.1];[1, 0]", "[0.2, 0.7];[1, 0]", "[0.5, 0.6, 0.7];[0, 1, 0]", "[0.1, 0.2, 0.3, 0.4];[0, 0, 1, 1]", "[0.9, 0.5, 0.7, 0.3];[0, 1, 1, 0]", "[3, 1, 2];[1, 1, 0]", "[0.4, 0.8, 0.6, 0.2, 0.1];[1, 0, 1, 0, 1]"), slips: [
      [", reverse=True", "", "You started with the lowest score. The model’s surest examples come first."],
      ["found / n)", "found / len(order))", "Precision looks only at the examples taken so far. Divide by n."],
      ["ax.plot(recall, precision)", "ax.plot(precision, recall)", "The axes are swapped: recall goes along the bottom."],
    ] },
  mpImportant: { title: "The features that matter", level: "Moderate", text: "Write `draw(ax, names, values, n)`. `values` says how important each feature is. Draw lying bars for the `n` most important ones, with the most important at the top. No two values are equal. The label of the x axis is `Importance`.", hint: "rows = sorted(zip(values, names))[-n:] keeps the n largest, with the largest at the end. barh draws the end at the top.",
    def: "def draw(ax, names, values, n):", body: "    rows = sorted(zip(values, names))[-n:]\n    ax.barh([name for v, name in rows], [v for v, name in rows])\n    ax.set_xlabel(\"Importance\")", cases: args("[\"temperature\", \"weekday\", \"rain\", \"price\", \"month\"];[0.55, 0.2, 0.12, 0.05, 0.08];3", "[\"a\", \"b\", \"c\"];[1, 3, 2];2", "[\"x\", \"y\"];[5, 4];1", "[\"p\", \"q\", \"r\"];[0.1, 0.2, 0.7];3", "[\"age\", \"size\", \"noise\", \"rooms\"];[8, 30, 2, 12];2", "[\"u\", \"v\", \"w\"];[9, 1, 5];2", "[\"k\", \"l\", \"m\", \"n\"];[4, 3, 2, 1];4", "[\"sun\", \"wind\"];[0.3, 0.6];1"), slips: [
      ["sorted(zip(values, names))[-n:]", "sorted(zip(values, names))[:n]", "Those are the least important ones. The largest are at the end: [-n:]."],
      ["sorted(zip(values, names))[-n:]", "sorted(zip(values, names), reverse=True)[:n]", "The right features, but the most important is at the bottom, because barh starts there."],
      ["sorted(zip(values, names))[-n:]", "sorted(zip(values, names))", "You drew all the features. Keep only n of them."],
    ] },

  /* Charts for deep learning */
  mpCurves: { title: "Loss and accuracy", level: "Moderate", text: "Write `draw(fig, loss, valid_loss, accuracy, valid_accuracy)`. Make two charts side by side. The left one has the title `Loss` and shows the first two lists, and the right one has the title `Accuracy` and shows the other two. In each chart, the lines are called `Training` and `Validation`, with a legend, and the epochs are 1, 2, 3 and so on.", hint: "left, right = fig.subplots(1, 2). The epochs are range(1, len(loss) + 1).",
    def: "def draw(fig, loss, valid_loss, accuracy, valid_accuracy):", body: "    left, right = fig.subplots(1, 2)\n    epochs = range(1, len(loss) + 1)\n    for ax, title, train, valid in [(left, \"Loss\", loss, valid_loss), (right, \"Accuracy\", accuracy, valid_accuracy)]:\n        ax.plot(epochs, train, label=\"Training\")\n        ax.plot(epochs, valid, label=\"Validation\")\n        ax.set_title(title)\n        ax.legend()", cases: args("[2, 1.2, 0.7, 0.4, 0.2];[2.1, 1.4, 1, 0.9, 1.1];[0.3, 0.6, 0.8, 0.9, 0.97];[0.3, 0.5, 0.7, 0.75, 0.73]", "[1, 0.5];[1.1, 0.8];[0.5, 0.8];[0.4, 0.7]", "[3, 2, 1];[3, 2.5, 2.4];[0.1, 0.4, 0.6];[0.1, 0.3, 0.35]", "[0.9, 0.9];[1, 1];[0.5, 0.5];[0.5, 0.4]", "[4, 2, 1, 0.5];[4, 3, 2, 2];[0, 0.5, 0.7, 0.8];[0, 0.4, 0.5, 0.5]", "[1, 2];[2, 3];[0.6, 0.4];[0.5, 0.3]", "[0.8, 0.6, 0.5];[0.7, 0.6, 0.6];[0.7, 0.75, 0.8];[0.72, 0.75, 0.74]", "[5, 1];[5, 6];[0.2, 0.9];[0.2, 0.3]"), slips: [
      ["range(1, len(loss) + 1)", "range(len(loss))", "Your epochs start at 0. The first epoch is 1."],
      ["        ax.legend()", "    ax.legend()", "Only the right chart has a legend. The line stands after the loop, so it runs once. Move it into the loop."],
      ["ax.plot(epochs, valid, label=\"Validation\")", "ax.plot(epochs, train, label=\"Validation\")", "The line called Validation shows the training data again."],
    ] },
  mpBoundary: { title: "Where the answer changes", level: "Hard", text: "A single neuron answers 1 if `w1 * x + w2 * y + b` is above 0, and 0 otherwise. Write `draw(ax, zeros, ones, w1, w2, b)`. `zeros` and `ones` are lists of points [x, y]. Draw the zeros and then the ones, each with one scatter, and the labels `0` and `1`. Then draw the border as a line from x = 0 to x = 10, and show the legend. w2 is never 0.", hint: "On the border, the sum is exactly 0. Solve that for y: y = -(w1 * x + b) / w2. Two points are enough, at x = 0 and x = 10.",
    def: "def draw(ax, zeros, ones, w1, w2, b):", body: "    ax.scatter([p[0] for p in zeros], [p[1] for p in zeros], label=\"0\")\n    ax.scatter([p[0] for p in ones], [p[1] for p in ones], label=\"1\")\n    ends = [0, 10]\n    ax.plot(ends, [-(w1 * x + b) / w2 for x in ends], color=\"gray\")\n    ax.legend()", cases: args("[[1, 2], [2, 4], [3, 1]];[[7, 8], [8, 5], [9, 9]];1;1;-10", "[[0, 1]];[[5, 5]];1;2;-6", "[[2, 2], [3, 3]];[[2, 8]];0;1;-5", "[[1, 1]];[[9, 1]];2;-1;-8", "[[4, 0], [6, 1]];[[4, 9]];-1;1;-2", "[[1, 9]];[[9, 9], [8, 7]];1;4;-20", "[[3, 2]];[[5, 7]];0.5;0.5;-4", "[[7, 1], [9, 3]];[[1, 6]];-2;2;3"), slips: [
      ["-(w1 * x + b) / w2", "(w1 * x + b) / w2", "The sign is wrong. When you bring w1 * x + b to the other side, it becomes negative."],
      ["-(w1 * x + b) / w2", "-(w1 * x) / w2", "You left out b, so the border passes through 0. b moves it to its place."],
      ["-(w1 * x + b) / w2", "-(w2 * x + b) / w1 if w1 else 0", "The two weights are swapped. Divide by the weight that belongs to y, which is w2."],
    ] },
  mpPictures: { title: "A row of pictures", level: "Moderate", text: "Write `draw(fig, pictures, true, answers)`. Show the pictures in one row, each in a chart of its own, without axes. The title of each is the answer of the network. If the answer was wrong, the title also says what was right, as in `1 (7)`. There are always at least two pictures.", hint: "axes = fig.subplots(1, len(pictures)). In the loop: ax.imshow(picture, cmap=\"gray_r\"), ax.axis(\"off\"), and the title: a if a == t else f\"{a} ({t})\".",
    def: "def draw(fig, pictures, true, answers):", body: "    axes = fig.subplots(1, len(pictures))\n    for ax, picture, t, a in zip(axes, pictures, true, answers):\n        ax.imshow(picture, cmap=\"gray_r\")\n        ax.axis(\"off\")\n        ax.set_title(a if a == t else f\"{a} ({t})\")", cases: args("[[[0, 1, 0], [0, 1, 0], [0, 1, 0]], [[1, 1, 1], [0, 0, 1], [0, 0, 1]], [[1, 1, 1], [1, 0, 1], [1, 1, 1]]];[1, 7, 0];[1, 1, 0]", "[[[0, 1]], [[1, 0]]];[3, 4];[3, 4]", "[[[1, 0], [0, 1]], [[0, 1], [1, 0]]];[8, 9];[9, 8]", "[[[1, 2]], [[2, 3]], [[3, 1]]];[5, 6, 7];[5, 5, 7]", "[[[0, 9]], [[9, 0]]];[0, 0];[0, 6]", "[[[1], [0]], [[0], [1]]];[2, 1];[7, 1]", "[[[4, 5], [6, 7]], [[7, 6], [5, 4]]];[1, 2];[1, 2]", "[[[1, 0]], [[0, 1]], [[1, 3]], [[2, 0]]];[1, 2, 3, 4];[1, 2, 8, 9]"), slips: [
      ["        ax.axis(\"off\")\n", "", "The axes are still there. A picture needs no scale: ax.axis(\"off\")."],
      ["f\"{a} ({t})\"", "f\"{t} ({a})\"", "The order is wrong. First comes the answer of the network, and then the truth in brackets."],
      ["a if a == t else f\"{a} ({t})\"", "a", "A wrong answer looks like a right one. If it is wrong, add the truth in brackets."],
    ] },
  mpAttention: { title: "Scores become attention", level: "Hard", numpy: true, text: "Write `draw(ax, words, scores)`. `scores` is a square grid with a row and a column for each word. Turn every row into shares that add up to 1, with softmax: take e to the power of each value, and divide by the sum of the row. Show the result as a heatmap, with the words on both axes.", hint: "e = np.exp(np.array(scores, dtype=float)), and then e / e.sum(axis=1, keepdims=True).",
    def: "def draw(ax, words, scores):", body: "    e = np.exp(np.array(scores, dtype=float))\n    ax.imshow(e / e.sum(axis=1, keepdims=True), cmap=\"Blues\")\n    ax.set_xticks(range(len(words)), words)\n    ax.set_yticks(range(len(words)), words)", cases: args("[\"the\", \"tea\", \"is\", \"hot\"];[[2, 1, 0, 0], [1, 2, 0, 2], [0, 2, 1, 1], [0, 3, 1, 1]]", "[\"a\", \"b\"];[[1, 0], [0, 1]]", "[\"x\", \"y\"];[[2, 0], [3, 1]]", "[\"it\", \"ran\", \"home\"];[[1, 2, 3], [0, 1, 0], [2, 0, 1]]", "[\"I\", \"read\"];[[0, 4], [1, 1]]", "[\"up\", \"down\"];[[-1, 1], [3, 0]]", "[\"p\", \"q\", \"r\"];[[0, 0, 1], [5, 0, 0], [1, 2, 0]]", "[\"no\", \"yes\"];[[0.5, 1.5], [2, -1]]"), slips: [
      ["e.sum(axis=1, keepdims=True)", "e.sum(axis=0, keepdims=True)", "Your columns add up to 1. Each word shares out its own attention, so the rows must."],
      ["e.sum(axis=1, keepdims=True)", "e.sum()", "You divided by the sum of the whole grid. Every row needs its own sum."],
      ["np.exp(np.array(scores, dtype=float))", "np.array(scores, dtype=float) + 5", "Softmax begins with e to the power of each value: np.exp."],
    ] },

  /* Practice: moderate */
  mpMean: { title: "Above or below average?", level: "Moderate", text: "Write `draw(ax, days, cups)`. It draws the line, and a level dashed line at the mean of the cups.", hint: "ax.axhline(y) draws a level line across the whole chart. The mean is sum(cups) / len(cups).",
    def: "def draw(ax, days, cups):", body: "    ax.plot(days, cups)\n    ax.axhline(sum(cups) / len(cups), linestyle=\"--\", color=\"gray\")", cases: lines, slips: [
      ["ax.axhline(sum", "ax.axvline(sum", "axvline draws an upright line. For a level one, use axhline, with an h for “horizontal”."],
      ["sum(cups) / len(cups)", "max(cups)", "The line is at the highest value. It should be at the mean."],
      ["sum(cups) / len(cups)", "sum(days) / len(days)", "That is the mean of the days."],
    ] },
  mpGoal: { title: "Did we reach the goal?", level: "Moderate", text: "Write `draw(ax, days, cups, goal)`. It draws the line with the label `Sold`, a level dashed line at `goal` with the label `Goal`, and a legend.", hint: "axhline takes a label as well: ax.axhline(goal, linestyle=\"--\", label=\"Goal\").",
    def: "def draw(ax, days, cups, goal):", body: "    ax.plot(days, cups, label=\"Sold\")\n    ax.axhline(goal, linestyle=\"--\", color=\"gray\", label=\"Goal\")\n    ax.legend()", cases: add(lines, "50", "18", "8", "75", "10", "5.5", "20", "25"), slips: [
      ["    ax.legend()", "    pass", "The legend is missing. The labels alone aren’t visible."],
      [", label=\"Goal\"", "", "The level line has no name in the legend."],
      ["axhline(goal, ", "plot(goal, goal, ", "That is a single point. axhline draws a line across the whole chart."],
    ] },
  mpStack: { title: "Parts of a whole", level: "Moderate", text: "Write `draw(ax, names, hot, iced)`. It draws stacked bars: `hot` at the bottom and `iced` on top of it, with the labels `Hot` and `Iced` and a legend.", hint: "The second ax.bar needs to know where to start: bottom=hot.",
    def: "def draw(ax, names, hot, iced):", body: "    ax.bar(names, hot, label=\"Hot\")\n    ax.bar(names, iced, bottom=hot, label=\"Iced\")\n    ax.legend()", cases: args("[\"Week 1\", \"Week 2\", \"Week 3\"];[800, 600, 450];[190, 120, 60]", "[\"A\", \"B\"];[3, 5];[2, 1]", "[\"Mon\", \"Tue\"];[40, 35];[10, 20]", "[\"x\", \"y\", \"z\"];[1, 2, 3];[3, 2, 1]", "[\"Park\", \"Market\"];[12, 30];[12, 6]", "[\"P\", \"Q\", \"R\"];[5, 5, 5];[1, 2, 3]", "[\"Jan\", \"Jul\"];[90, 40];[5, 70]", "[\"n\", \"s\", \"e\", \"w\"];[4, 3, 2, 1];[1, 1, 1, 2]"), slips: [
      ["bottom=hot, ", "", "Both bars start at 0, so one hides the other. Tell the second where to start: bottom=hot."],
      ["ax.bar(names, hot, label=\"Hot\")\n    ax.bar(names, iced, bottom=hot, label=\"Iced\")", "ax.bar(names, iced, label=\"Iced\")\n    ax.bar(names, hot, bottom=iced, label=\"Hot\")", "The bars are stacked, but iced is at the bottom."],
      ["bottom=hot", "bottom=iced", "The second bar should start where the first one ends, at the height of hot."],
    ] },
  mpLying: { title: "Long names", level: "Moderate", text: "Long names overlap under standing bars. Write `draw(ax, names, values)`, which draws lying bars, with the first name at the top. The label of the x axis is `Cups`.", hint: "ax.barh begins at the bottom. ax.invert_yaxis() is one way, but here give it both lists in reverse: names[::-1].",
    def: "def draw(ax, names, values):", body: "    ax.barh(names[::-1], values[::-1])\n    ax.set_xlabel(\"Cups\")", cases: args("[\"Masala chai\", \"Coffee with milk\", \"Iced lemon tea\"];[48, 40, 33]", "[\"Old town\", \"New harbor\"];[5, 8]", "[\"a\", \"b\", \"c\"];[1, 2, 3]", "[\"One\", \"Two\", \"Three\", \"Four\"];[9, 7, 5, 3]", "[\"Tea\", \"Lassi\"];[0, 4]", "[\"North gate\", \"South gate\", \"East gate\"];[12, 10, 11]", "[\"p\", \"q\"];[2, 1]", "[\"Red\", \"Green\", \"Blue\"];[30, 10, 20]"), slips: [
      ["names[::-1], values[::-1]", "names, values", "The first name is at the bottom, because barh starts there. Turn both lists around."],
      ["names[::-1], values[::-1]", "names[::-1], values", "You turned only the names around, so each bar now has the wrong name."],
      ["ax.barh(names[::-1], values[::-1])", "ax.bar(names, values)", "Those bars are standing. For lying ones, use barh."],
    ] },
  mpNumbers: { title: "Numbers on the bars", level: "Moderate", text: "Write `draw(ax, names, cups)`. It draws standing bars, and writes the number of cups at the top end of each one.", hint: "ax.bar returns the bars. Hand them to ax.bar_label(bars). Or use ax.text(name, c, str(c)) in a loop.",
    def: "def draw(ax, names, cups):", body: "    bars = ax.bar(names, cups)\n    ax.bar_label(bars)", cases: bars, slips: [
      ["    ax.bar_label(bars)", "    pass", "The numbers are missing."],
      ["    ax.bar_label(bars)", "    for name, c in zip(names, cups):\n        ax.text(name, 0, str(c))", "The numbers stand at the bottom of the bars. The height of each text should be the height of its bar."],
      ["    ax.bar_label(bars)", "    for name, c in zip(names, cups):\n        ax.text(name, c, name)", "You wrote the names again. Write the number of cups."],
    ] },
  mpChange: { title: "Before and after", level: "Moderate", text: "Something changed on a certain day. Write `draw(ax, days, cups, day)`. It draws the line, an upright dashed line at `day`, and the text `New price` where that line meets the height `max(cups)`.", hint: "ax.axvline(day, linestyle=\"--\") and ax.text(day, max(cups), \"New price\").",
    def: "def draw(ax, days, cups, day):", body: "    ax.plot(days, cups)\n    ax.axvline(day, linestyle=\"--\", color=\"gray\")\n    ax.text(day, max(cups), \"New price\")\n    ax.margins(y=0.15)", cases: add(lines, "3", "2", "7", "1.5", "25", "4", "5", "4"), slips: [
      ["ax.axvline(", "ax.axhline(", "That line is level. An upright one is axvline, with a v for “vertical”."],
      ["ax.text(day, max(cups)", "ax.text(max(cups), day", "In ax.text, x comes first: the day."],
      ["ax.text(day, max(cups)", "ax.text(day, 0", "The text stands at 0. It should be at the height max(cups)."],
    ] },
  mpKinds: { title: "One color for each kind", level: "Moderate", text: "The table has the columns `kind`, `size` and `price`. Write `draw(ax, table)`. For each kind, in alphabetical order, draw its dots with one call of scatter, and use the kind as the label. Then show the legend.", hint: "for kind, group in table.groupby(\"kind\"): gives you the name and the rows of each kind.",
    def: "def draw(ax, table):", body: "    for kind, group in table.groupby(\"kind\"):\n        ax.scatter(group[\"size\"], group[\"price\"], label=kind)\n    ax.legend()", cases: args("kind,size,price|flat,40,90|house,120,240|flat,60,130|house,150,310", "kind,size,price|a,1,2|b,2,1", "kind,size,price|x,5,5|x,6,7|x,7,8", "kind,size,price|b,1,1|a,2,2|b,3,3", "kind,size,price|cat,4,20|dog,20,30|cat,5,25", "kind,size,price|c,1,3|b,2,2|a,3,1", "kind,size,price|flat,30,70|flat,35,72", "kind,size,price|new,10,9|old,10,4|new,20,17|old,20,9"), slips: [
      ["    ax.legend()", "    pass", "The legend is missing, so nobody knows which color is which."],
      [", label=kind", "", "The dots have no names. Pass label=kind."],
      ["group[\"size\"], group[\"price\"]", "group[\"price\"], group[\"size\"]", "The axes are swapped: size goes along the bottom."],
    ] },
  mpTotals: { title: "From a table to a chart", level: "Moderate", text: "Write `draw(ax, table)`. The table has the columns `stand` and `cups`, with several rows for each stand. Draw a bar with the total of each stand, in alphabetical order.", hint: "totals = table.groupby(\"stand\")[\"cups\"].sum(). The names are totals.index, and the heights are totals.values.",
    def: "def draw(ax, table):", body: "    totals = table.groupby(\"stand\")[\"cups\"].sum()\n    ax.bar(totals.index, totals.values)", cases: args("stand,cups|Station,40|Market,36|Park,26|Station,45|Market,30", "stand,cups|B,2|A,1|B,3", "stand,cups|Park,10|Park,20", "stand,cups|X,5|Y,5|Z,5|X,1", "stand,cups|North,0|South,7|North,8", "stand,cups|c,1|b,2|a,3|c,4", "stand,cups|Market,100|Station,60|Market,50", "stand,cups|P,3|Q,9|P,3|Q,1|R,2"), slips: [
      [".sum()", ".mean()", "Those are the means. The question asks for the totals."],
      [".sum()", ".count()", "count only counts the rows."],
      ["ax.bar(totals.index, totals.values)", "ax.bar(range(len(totals)), totals.values)", "The bars are right, but they are called 0, 1, 2. The names are in totals.index."],
    ] },
  mpTwice: { title: "Two groups in one histogram", level: "Moderate", text: "Write `draw(ax, before, after)`. Both are lists of waiting times. Draw a histogram of each into the same chart, both with the bins 0 to 2, 2 to 4, and so on up to 12. Use the labels `Before` and `After`, and a legend.", hint: "bins can also be a list of borders: bins=range(0, 13, 2). With alpha=0.5, the bars become half transparent, so you can see both.",
    def: "def draw(ax, before, after):", body: "    borders = range(0, 13, 2)\n    ax.hist(before, bins=borders, alpha=0.5, label=\"Before\")\n    ax.hist(after, bins=borders, alpha=0.5, label=\"After\")\n    ax.legend()", cases: args("[3, 9, 10, 8, 3, 9, 7, 5];[3, 4, 5, 3, 2, 5, 7, 4]", "[1, 3, 11];[1, 1, 5]", "[5, 7];[3, 5]", "[9, 9, 9];[1, 3, 5, 7]", "[0.5, 2.5, 4.5];[6.5, 8.5]", "[11];[1]", "[3, 3, 5, 5];[3, 5, 5, 7]", "[7, 1, 7, 9, 3];[1, 1, 3, 5, 1]"), slips: [
      ["ax.hist(before, bins=borders", "ax.hist(before, bins=6", "With a number, each histogram chooses its own borders, from its lowest to its highest value. Then the bars can’t be compared. Give both the same borders."],
      ["range(0, 13, 2)", "range(0, 12, 2)", "The last bin is missing. range stops before its end, so use 13 to include 12."],
      ["    ax.legend()", "    pass", "The legend is missing, so nobody knows which bars are which."],
    ] },

  /* Practice: hard */
  mpGrouped: { title: "Bars side by side", level: "Hard", text: "Write `draw(ax, names, before, after)`. For each name, it draws two bars side by side, each 0.4 wide: `before` centered at position i − 0.2, and `after` at i + 0.2. Label them `Before` and `After`, write the names under the pairs, and show the legend.", hint: "Work with positions: [i - 0.2 for i in range(len(names))]. Then ax.set_xticks(range(len(names)), names) writes the names.",
    def: "def draw(ax, names, before, after):", body: "    places = range(len(names))\n    ax.bar([i - 0.2 for i in places], before, width=0.4, label=\"Before\")\n    ax.bar([i + 0.2 for i in places], after, width=0.4, label=\"After\")\n    ax.set_xticks(places, names)\n    ax.legend()", cases: args("[\"Station\", \"Market\", \"Park\"];[970, 956, 624];[984, 1073, 662]", "[\"A\", \"B\"];[1, 2];[2, 1]", "[\"x\", \"y\", \"z\"];[5, 6, 7];[6, 6, 6]", "[\"Mon\", \"Tue\"];[10, 0];[12, 4]", "[\"p\", \"q\", \"r\", \"s\"];[1, 2, 3, 4];[4, 3, 2, 1]", "[\"Tea\", \"Lassi\"];[30, 12];[28, 25]", "[\"n\", \"m\"];[8, 9];[9, 11]", "[\"u\", \"v\", \"w\"];[3, 1, 2];[2, 2, 5]"), slips: [
      ["i - 0.2 for i", "i for i", "The first bars are in the middle, and the second ones cover a part of them. Move them to i - 0.2."],
      ["    ax.set_xticks(places, names)\n", "", "The names under the bars are missing. ax.set_xticks takes the positions and the names."],
      ["after, width=0.4", "after, width=0.8", "The second bars are too wide and cover the first ones. Two bars of 0.4 share the space."],
    ] },
  mpPanels: { title: "One small chart for each", level: "Hard", text: "Five lines in one chart are a tangle. Write `draw(fig, days, series)`. `series` is a dictionary of names and lists. Make one row with a small line chart for each entry, all with the same y axis, and with the name as the title. There are always at least two entries.", hint: "axes = fig.subplots(1, len(series), sharey=True). Then go through zip(axes, series.items()).",
    def: "def draw(fig, days, series):", body: "    axes = fig.subplots(1, len(series), sharey=True)\n    for ax, (name, values) in zip(axes, series.items()):\n        ax.plot(days, values)\n        ax.set_title(name)", cases: args("[1, 2, 3];{\"Station\": [40, 42, 39], \"Market\": [36, 30, 45], \"Park\": [26, 25, 28]}", "[1, 2];{\"A\": [1, 2], \"B\": [2, 1]}", "[1, 2, 3];{\"x\": [0, 1, 0], \"y\": [5, 5, 6]}", "[4, 5];{\"p\": [1, 1], \"q\": [2, 2], \"r\": [3, 3]}", "[1, 2, 3, 4];{\"Hot\": [9, 8, 7, 6], \"Iced\": [1, 3, 5, 8]}", "[10, 20];{\"one\": [100, 50], \"two\": [50, 100], \"three\": [75, 75], \"four\": [0, 10]}", "[1, 2, 3];{\"up\": [1, 2, 3], \"down\": [3, 2, 1]}", "[7, 8];{\"m\": [4, 6], \"n\": [6, 4], \"o\": [5, 5]}"), slips: [
      ["        ax.set_title(name)", "        pass", "The charts have no titles, so nobody knows which is which."],
      ["        ax.set_title(name)", "        fig.suptitle(name)", "That is the title of the whole figure, and each new one replaced the last. Each chart has its own set_title."],
      ["ax.plot(days, values)", "axes[0].plot(days, values)", "All the lines are in the first chart. Use the ax of this round."],
    ] },
  mpHeat: { title: "A grid in color", level: "Hard", text: "Write `draw(ax, grid, rows, columns)`. `grid` is a list of rows of numbers. Show it as colored cells, with the names of the rows at the left and the names of the columns below.", hint: "ax.imshow(grid) draws the cells. ax.set_xticks(range(len(columns)), columns) writes the names, and set_yticks does the same for the rows.",
    def: "def draw(ax, grid, rows, columns):", body: "    ax.imshow(grid)\n    ax.set_xticks(range(len(columns)), columns)\n    ax.set_yticks(range(len(rows)), rows)", cases: args("[[9030, 9920, 6230, 5915], [5545, 6085, 6340, 5945], [9080, 9260, 9405, 9130]];[\"Market\", \"Park\", \"Station\"];[\"23\", \"24\", \"25\", \"26\"]", "[[1, 2], [3, 4]];[\"a\", \"b\"];[\"c\", \"d\"]", "[[5, 0, 5]];[\"only\"];[\"x\", \"y\", \"z\"]", "[[1], [2], [3]];[\"p\", \"q\", \"r\"];[\"n\"]", "[[0, 1], [1, 0]];[\"no\", \"yes\"];[\"no\", \"yes\"]", "[[3, 6, 9], [2, 4, 6]];[\"three\", \"two\"];[\"1\", \"2\", \"3\"]", "[[10, 20], [20, 10], [15, 15]];[\"Mon\", \"Tue\", \"Wed\"];[\"am\", \"pm\"]", "[[7, 1], [1, 7]];[\"up\", \"down\"];[\"left\", \"right\"]"), slips: [
      ["    ax.set_yticks(range(len(rows)), rows)", "    pass", "The names of the rows are missing. They belong on the y axis."],
      ["ax.set_xticks(range(len(columns)), columns)\n    ax.set_yticks(range(len(rows)), rows)", "ax.set_xticks(range(len(rows)), rows)\n    ax.set_yticks(range(len(columns)), columns)", "The names are swapped. Columns stand side by side, so their names belong on the x axis."],
      ["ax.imshow(grid)", "ax.imshow(grid[::-1])", "The rows are upside down. imshow already puts the first row at the top."],
    ] },
  mpTrend: { title: "Dots and a trend", level: "Hard", text: "Write `draw(ax, days, cups, n)`. It draws a dot for each day, and a line with the label `Trend`: for each day, the mean of this day and the days before it, `n` days in all, or fewer at the start. Show the legend.", hint: "Without Pandas: [sum(part) / len(part) for part in ...], where part is cups[max(0, i - n + 1):i + 1] for each position i.",
    def: "def draw(ax, days, cups, n):", body: "    ax.scatter(days, cups, color=\"gray\")\n    parts = [cups[max(0, i - n + 1):i + 1] for i in range(len(cups))]\n    ax.plot(days, [sum(p) / len(p) for p in parts], label=\"Trend\")\n    ax.legend()", cases: add(lines, "3", "2", "3", "2", "2", "2", "4", "2"), slips: [
      ["max(0, i - n + 1)", "max(0, i - n)", "Your window is one day too long. From i - n + 1 to i are exactly n days."],
      ["sum(p) / len(p)", "sum(p) / n", "At the start, there are fewer than n days, so you divided by too much. Divide by len(p)."],
      ["cups[max(0, i - n + 1):i + 1]", "cups[:i + 1]", "That is the mean of all the days so far. Only the last n should count."],
    ] },
  mpShares: { title: "Shares in percent", level: "Hard", text: "Write `draw(ax, names, cups)`. It draws lying bars with the share of each name in percent. The largest share is at the top. No two values are equal, and the label of the x axis is `Percent`.", hint: "barh starts at the bottom, so sort from small to large. The share is 100 * c / sum(cups).",
    def: "def draw(ax, names, cups):", body: "    rows = sorted(zip(cups, names))\n    ax.barh([n for c, n in rows], [100 * c / sum(cups) for c, n in rows])\n    ax.set_xlabel(\"Percent\")", cases: bars, slips: [
      ["sorted(zip(cups, names))", "sorted(zip(cups, names), reverse=True)", "The largest bar is at the bottom, because barh starts there. Sort from small to large."],
      ["100 * c / sum(cups)", "c / sum(cups)", "Those are shares between 0 and 1. Multiply by 100 for percent."],
      ["100 * c / sum(cups)", "100 * c / max(cups)", "You compared with the largest value. The shares of a whole are taken from the sum."],
    ] },
  mpFit: { title: "The line through the dots", level: "Hard", numpy: true, text: "Write `draw(ax, x, y)`. It draws the dots, and the straight line that fits them best, from the smallest x to the largest.", hint: "slope, start = np.polyfit(x, y, 1). Two points are enough for a straight line: ends = [min(x), max(x)].",
    def: "def draw(ax, x, y):", body: "    ax.scatter(x, y)\n    slope, start = np.polyfit(x, y, 1)\n    ends = [min(x), max(x)]\n    ax.plot(ends, [start + slope * e for e in ends])", cases: dots, slips: [
      ["slope, start = np", "start, slope = np", "polyfit returns the slope first, and then the start."],
      ["[start + slope * e for e in ends]", "[min(y), max(y)]", "That line joins the lowest and the highest y. It isn’t the best fit."],
      ["start + slope * e", "slope * e", "The start is missing, so the line passes through 0."],
    ] },
  mpBand: { title: "How sure is it?", level: "Hard", numpy: true, text: "Write `draw(ax, days, runs)`. `runs` holds several repetitions of the same experiment, one list for each. Draw the mean of the runs for each day as a line, and shade the area from the mean minus one standard deviation to the mean plus one.", hint: "runs = np.array(runs). The mean over the runs is runs.mean(axis=0). ax.fill_between(days, low, high, alpha=0.3) shades the area.",
    def: "def draw(ax, days, runs):", body: "    runs = np.array(runs)\n    mean, std = runs.mean(axis=0), runs.std(axis=0)\n    ax.plot(days, mean)\n    ax.fill_between(days, mean - std, mean + std, alpha=0.3)", cases: args("[1, 2, 3, 4];[[9, 6, 4, 3], [8, 7, 5, 3], [10, 5, 3, 3]]", "[1, 2];[[1, 2], [3, 4]]", "[1, 2, 3];[[5, 5, 5], [7, 6, 5]]", "[0, 10];[[0, 10], [2, 8], [4, 6]]", "[1, 2, 3];[[3, 2, 1], [1, 2, 3]]", "[4, 5];[[10, 20], [30, 20]]", "[1, 2, 3];[[1, 4, 9], [3, 4, 5]]", "[2, 4, 6];[[6, 3, 2], [8, 3, 4], [7, 3, 3]]"), slips: [
      ["runs.mean(axis=0), runs.std(axis=0)", "runs.mean(axis=0), runs.std()", "You used one standard deviation for all the days. Each day has its own: axis=0."],
      ["mean - std, mean + std", "mean, mean + std", "The band lies only above the line. It goes from the mean minus std to the mean plus std."],
      ["mean - std, mean + std", "runs.min(axis=0), runs.max(axis=0)", "That band runs from the lowest to the highest run. The question asks for one standard deviation."],
    ] },
  mpLog: { title: "From 10 to 10 million", level: "Hard", text: "Write `draw(ax, years, counts)`. The counts multiply from year to year, so an ordinary axis would show almost nothing for the early ones. Draw the line with a dot at each value, on a logarithmic y axis, on which every step is a factor of 10.", hint: "ax.set_yscale(\"log\")",
    def: "def draw(ax, years, counts):", body: "    ax.plot(years, counts, marker=\"o\")\n    ax.set_yscale(\"log\")", cases: args("[2018, 2019, 2020, 2021];[10, 900, 40000, 9000000]", "[1, 2, 3];[1, 10, 100]", "[2000, 2010];[5, 50000]", "[1, 2, 3, 4];[2, 4, 8, 16]", "[1990, 2000, 2010];[300, 20000, 7000000]", "[0, 1];[1, 1000]", "[1, 3, 5];[7, 70, 7000]", "[2020, 2021, 2022];[1000, 100, 10]"), slips: [
      ["    ax.set_yscale(\"log\")", "    pass", "The axis is an ordinary one, so all the small numbers lie on the floor."],
      ["set_yscale", "set_xscale", "You changed the x axis. The counts are on the y axis."],
      ["ax.plot(years, counts, marker=\"o\")\n    ax.set_yscale(\"log\")", "import math\n    ax.plot(years, [math.log10(c) for c in counts], marker=\"o\")", "You drew the logarithms themselves, so the axis no longer shows the real counts. Keep the numbers, and change the scale."],
    ] },

  /* Practice: really hard */
  mpLoss: { title: "When to stop training", level: "Really hard", text: "While a model trains, you watch its error on the training data and on data it hasn’t seen. Write `draw(ax, train, valid)`. Draw both lists as lines over the rounds 1, 2, 3 and so on, with the labels `Training` and `Validation`. Then draw an upright dashed line at the round in which `valid` is lowest, the first if there are several, with the label `Best`. Show the legend.", hint: "rounds = range(1, len(train) + 1). The best round is valid.index(min(valid)) + 1.",
    def: "def draw(ax, train, valid):", body: "    rounds = range(1, len(train) + 1)\n    ax.plot(rounds, train, label=\"Training\")\n    ax.plot(rounds, valid, label=\"Validation\")\n    ax.axvline(valid.index(min(valid)) + 1, linestyle=\"--\", color=\"gray\", label=\"Best\")\n    ax.legend()", cases: args("[9, 6, 4, 3, 2, 1.5];[10, 7, 5.5, 5, 5.6, 6.5]", "[3, 2, 1];[3, 3, 4]", "[5, 4, 3];[6, 5, 4]", "[1, 1];[2, 1]", "[8, 7, 6, 5];[9, 6, 6, 8]", "[4, 3, 2, 1, 0];[5, 6, 7, 8, 9]", "[0.9, 0.5, 0.4];[0.8, 0.55, 0.6]", "[10, 5];[7, 9]"), slips: [
      ["min(valid)) + 1", "min(valid))", "The mark is one round too early. Positions start at 0, and rounds start at 1."],
      ["valid.index(min(valid))", "train.index(min(train))", "The training error nearly always keeps falling. What counts is the error on data that the model hasn’t seen."],
      ["range(1, len(train) + 1)", "range(len(train))", "Your rounds start at 0. The first round is 1."],
    ] },
  mpConfusion: { title: "What gets mixed up?", level: "Really hard", text: "A confusion matrix counts how often each true class was given each answer. Write `draw(ax, matrix, names)`. Show the grid as colored cells, write each number into the middle of its cell, and put the names on both axes. Label the x axis `Predicted` and the y axis `True`.", hint: "In imshow, the cell in row r and column c has its middle at x = c, y = r. So the text is ax.text(c, r, matrix[r][c]).",
    def: "def draw(ax, matrix, names):", body: "    ax.imshow(matrix, cmap=\"Blues\", alpha=0.5)\n    for r, row in enumerate(matrix):\n        for c, count in enumerate(row):\n            ax.text(c, r, str(count), ha=\"center\", va=\"center\")\n    ax.set_xticks(range(len(names)), names)\n    ax.set_yticks(range(len(names)), names)\n    ax.set_xlabel(\"Predicted\")\n    ax.set_ylabel(\"True\")", cases: args("[[50, 3, 2], [4, 40, 6], [1, 9, 45]];[\"cat\", \"dog\", \"fox\"]", "[[90, 10], [5, 95]];[\"ham\", \"spam\"]", "[[1, 2], [3, 4]];[\"a\", \"b\"]", "[[0, 7], [0, 3]];[\"no\", \"yes\"]", "[[8, 1, 0], [2, 9, 3], [0, 0, 7]];[\"x\", \"y\", \"z\"]", "[[5, 0], [1, 6]];[\"ill\", \"well\"]", "[[12, 4], [2, 30]];[\"0\", \"1\"]", "[[3, 1, 1], [1, 3, 2], [0, 2, 3]];[\"red\", \"green\", \"blue\"]"), slips: [
      ["ax.text(c, r,", "ax.text(r, c,", "The numbers stand in the wrong cells. A place is given as x and then y, so the column comes first."],
      ["ax.set_xlabel(\"Predicted\")\n    ax.set_ylabel(\"True\")", "ax.set_xlabel(\"True\")\n    ax.set_ylabel(\"Predicted\")", "The labels are swapped. Each row is a true class, and the rows are on the y axis."],
      ["    ax.set_yticks(range(len(names)), names)\n", "", "The names on the y axis are missing."],
    ] },
  mpResiduals: { title: "Look at what is left", level: "Really hard", text: "A good model leaves errors without a pattern. Write `draw(ax, predicted, actual)`. Draw a dot for each example, with the prediction along the bottom and the residual, actual minus predicted, upward. Add a level line at 0. Label the axes `Predicted` and `Residual`.", hint: "[a - p for a, p in zip(actual, predicted)], and ax.axhline(0).",
    def: "def draw(ax, predicted, actual):", body: "    ax.scatter(predicted, [a - p for a, p in zip(actual, predicted)])\n    ax.axhline(0)\n    ax.set_xlabel(\"Predicted\")\n    ax.set_ylabel(\"Residual\")", cases: args("[10, 20, 30, 40, 50];[14, 19, 26, 39, 56]", "[1, 2, 3];[1, 3, 2]", "[5, 6];[7, 6]", "[100, 200, 300];[90, 210, 330]", "[0, 1, 2, 3];[4, 1, 2, 7]", "[8, 9];[5, 10]", "[2.5, 3.5, 4.5];[3, 3, 5]", "[7, 1, 4];[9, 0, 4]"), slips: [
      ["a - p for", "p - a for", "The sign is wrong. A residual is actual minus predicted, so a prediction that is too low gives a positive one."],
      ["a - p for", "abs(a - p) for", "Without the sign, you can’t see whether the model guessed too high or too low."],
      ["    ax.axhline(0)\n", "", "The line at 0 is missing. It shows where a perfect model would be."],
    ] },
  mpRoc: { title: "The ROC curve", level: "Really hard", text: "Each example has a score, and a label of 1 or 0. Write `draw(ax, scores, labels)`. Go through the examples from the highest score to the lowest. Start at the point (0, 0). After each example, the y value is the share of all 1s found so far, and the x value the share of all 0s. Draw this line, and a dashed one from (0, 0) to (1, 1). No two scores are equal.", hint: "order = [l for s, l in sorted(zip(scores, labels), reverse=True)]. Count the 1s and the 0s as you go, and divide by sum(labels) and len(labels) - sum(labels).",
    def: "def draw(ax, scores, labels):", body: "    order = [l for s, l in sorted(zip(scores, labels), reverse=True)]\n    ones = sum(labels)\n    zeros = len(labels) - ones\n    x, y = [0], [0]\n    for i in range(1, len(order) + 1):\n        found = sum(order[:i])\n        x.append((i - found) / zeros)\n        y.append(found / ones)\n    ax.plot(x, y)\n    ax.plot([0, 1], [0, 1], linestyle=\"--\")", cases: args("[0.9, 0.8, 0.7, 0.6, 0.4, 0.2];[1, 1, 0, 1, 0, 0]", "[0.9, 0.1];[1, 0]", "[0.2, 0.7];[1, 0]", "[0.5, 0.6, 0.7];[0, 1, 0]", "[0.1, 0.2, 0.3, 0.4];[0, 0, 1, 1]", "[0.9, 0.5, 0.7, 0.3];[0, 1, 1, 0]", "[3, 1, 2];[1, 1, 0]", "[0.4, 0.8, 0.6, 0.2, 0.1];[1, 0, 1, 0, 1]"), slips: [
      [", reverse=True", "", "You started with the lowest score. The model’s surest examples come first."],
      ["x, y = [0], [0]", "x, y = [], []", "The curve must start at the point (0, 0), before any example is taken."],
      ["ax.plot(x, y)", "ax.plot(y, x)", "The axes are swapped. The share of the 1s that were found goes upward."],
    ] },
  mpWeights: { title: "What pushes the price?", level: "Really hard", colors: true, text: "A linear model has a weight for each feature. Write `draw(ax, names, weights)`. Draw lying bars, with the weight that is farthest from 0 at the top. Positive ones are `tab:blue`, and negative ones `tab:orange`. No two are equally far from 0.", hint: "rows = sorted(zip(weights, names), key=lambda r: abs(r[0])) puts the smallest first, which is the bottom of a barh chart.",
    def: "def draw(ax, names, weights):", body: "    rows = sorted(zip(weights, names), key=lambda r: abs(r[0]))\n    values = [w for w, n in rows]\n    ax.barh([n for w, n in rows], values, color=[\"tab:blue\" if w > 0 else \"tab:orange\" for w in values])", cases: args("[\"size\", \"age\", \"rooms\", \"noise\"];[5.2, -3.1, 1.4, -4.0]", "[\"a\", \"b\"];[1, -2]", "[\"x\", \"y\", \"z\"];[3, 2, 1]", "[\"p\", \"q\"];[-5, -4]", "[\"heat\", \"rain\", \"day\"];[0.5, -0.9, 0.1]", "[\"n\", \"m\", \"k\"];[-1, 2, -3]", "[\"one\"];[4]", "[\"f\", \"g\", \"h\", \"i\"];[10, -20, 5, 15]"), slips: [
      ["key=lambda r: abs(r[0])", "key=lambda r: r[0]", "A weight of −4 matters more than one of 1.4. Sort by the distance from 0: abs."],
      ["\"tab:blue\" if w > 0 else \"tab:orange\"", "\"tab:orange\" if w > 0 else \"tab:blue\"", "The two colors are swapped. Positive weights are blue."],
      ["values = [w for w, n in rows]", "values = [abs(w) for w, n in rows]", "All the bars point to the right. Keep the sign, because it says whether the price goes up or down."],
    ] },
  mpClusters: { title: "Groups and their centers", level: "Really hard", text: "Write `draw(ax, points, groups)`. `points` is a list of pairs [x, y], and `groups` holds the number of the group of each point. For each group, from the smallest number up, draw its points with one scatter, and the label `Group 0`, `Group 1` and so on. Then draw all the centers with one scatter and the label `Centers`. A center is the mean x and the mean y of a group. Show the legend.", hint: "for g in sorted(set(groups)): then mine = [p for p, k in zip(points, groups) if k == g]. Collect the centers in a list as you go.",
    def: "def draw(ax, points, groups):", body: "    centers = []\n    for g in sorted(set(groups)):\n        mine = [p for p, k in zip(points, groups) if k == g]\n        xs, ys = [p[0] for p in mine], [p[1] for p in mine]\n        ax.scatter(xs, ys, label=f\"Group {g}\")\n        centers.append([sum(xs) / len(xs), sum(ys) / len(ys)])\n    ax.scatter([c[0] for c in centers], [c[1] for c in centers], marker=\"X\", s=120, color=\"black\", label=\"Centers\")\n    ax.legend()", cases: args("[[1, 2], [2, 1], [1.5, 1.5], [7, 8], [8, 7], [9, 9]];[0, 0, 0, 1, 1, 1]", "[[0, 0], [4, 4]];[0, 1]", "[[1, 1], [3, 3], [5, 1]];[0, 0, 0]", "[[2, 2], [4, 2], [9, 9]];[1, 1, 0]", "[[0, 5], [5, 0], [10, 10], [12, 14]];[0, 1, 2, 2]", "[[1, 0], [2, 0], [3, 0], [4, 0]];[0, 1, 0, 1]", "[[6, 6], [8, 9]];[2, 2]", "[[1, 9], [2, 8], [9, 1], [8, 2]];[1, 1, 0, 0]"), slips: [
      ["[sum(xs) / len(xs), sum(ys) / len(ys)]", "mine[0]", "You took the first point of each group. The center is the mean of all of them."],
      ["sum(xs) / len(xs), sum(ys) / len(ys)", "sum(xs) / len(points), sum(ys) / len(points)", "Divide by the number of points in this group, and not by the number of all points."],
      [", label=\"Centers\"", "", "The centers have no name in the legend."],
    ] },
  mpRates: { title: "Three learning rates", level: "Really hard", text: "To find the lowest point of y = x², a model starts at x = 10. In each step, it moves by minus `rate` times the slope 2x. Write `draw(fig, rates, steps)`. Make a small line chart for each rate, side by side, with the title `rate 0.1` and so on. Each shows x at the start and after every step, over the positions 0, 1, 2. There are always at least two rates.", hint: "For each rate: x = 10, path = [x]. Then, `steps` times: x = x - rate * 2 * x, and path.append(x). ax.plot(path) counts the positions by itself.",
    def: "def draw(fig, rates, steps):", body: "    for ax, rate in zip(fig.subplots(1, len(rates)), rates):\n        x = 10\n        path = [x]\n        for _ in range(steps):\n            x = x - rate * 2 * x\n            path.append(x)\n        ax.plot(path)\n        ax.set_title(f\"rate {rate}\")", cases: args("[0.1, 0.6, 1.05];8", "[0.1, 0.2];3", "[0.5, 1];4", "[0.25, 0.75];2", "[0.01, 0.1, 0.4];5", "[0.9, 1.1];6", "[0.3, 0.05];1", "[0, 0.5, 0.8];3"), slips: [
      ["path = [x]", "path = []", "The start is missing. Put the first x into the path before the first step."],
      ["rate * 2 * x", "rate * x", "The slope of x² is 2x, and not x."],
      ["x - rate * 2 * x", "x + rate * 2 * x", "You moved uphill. To get lower, go against the slope: minus."],
    ] },
  mpWaiting: { title: "How many are served in time?", level: "Really hard", text: "Write `draw(ax, minutes, limit)`. Sort the waiting times. Draw a line that shows, for each time, how many percent of the customers waited that long or less. Add an upright dashed line at `limit`. Set the title to the share of customers who waited at most `limit` minutes, as a whole number: `75% within 5 minutes`.", hint: "For the time at position i of the sorted list, the share is 100 * (i + 1) / n. For the title, count: sum(m <= limit for m in minutes).",
    def: "def draw(ax, minutes, limit):", body: "    times, n = sorted(minutes), len(minutes)\n    ax.plot(times, [100 * (i + 1) / n for i in range(n)])\n    ax.axvline(limit, linestyle=\"--\")\n    share = 100 * sum(m <= limit for m in minutes) / n\n    ax.set_title(f\"{share:.0f}% within {limit} minutes\")", cases: args("[3, 9, 2, 4, 10, 3, 5, 5];5", "[1, 2, 3, 4];3", "[6, 5];4", "[7];7", "[2, 8, 5, 1, 9];5", "[10, 20, 30];25", "[1.5, 2.5, 0.5, 6];2", "[4, 3, 12, 11, 1];12"), slips: [
      ["100 * (i + 1) / n for", "100 * i / n for", "Your line starts at 0 and never reaches 100. The first customer already counts: i + 1."],
      ["m <= limit", "m < limit", "Somebody who waited exactly the limit counts too. “At most” is <=."],
      ["sorted(minutes)", "list(minutes)", "The times aren’t sorted, so the line runs back and forth."],
    ] },
};
export const tasks = build(raw, wants, true);
