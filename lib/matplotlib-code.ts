/** Every code sample of the Matplotlib lessons, checked by `npm run check-code -- matplotlib`. The exercises are in matplotlib-tasks.ts. */
import { has, last, py, samples } from "./lab.ts";
import { tasks } from "./matplotlib-tasks.ts";
import type { Snippet } from "./python-code.ts";
import { clean, digits, four, july, training, waits } from "./stall-data.ts";

const month = { "july.csv": july }, sets = { "four.csv": four };
export const plt: Record<string, Snippet> = { ...samples({
  /* First plot */
  mpSame: { file: "numbers.py", files: sets, code: py`
import pandas as pd

four = pd.read_csv("four.csv")
print(len(four))
print(four["group"].value_counts()["A"])
print(four.groupby("group")[["x", "y"]].mean().round(2))
`, guess: { q: "The table has 44 rows, in four groups of equal size: A, B, C and D. How many rows does group A have?", answer: "11", why: "44 divided by 4 is 11. Now look at the means below. Every group has the same two." },
    move: { text: "Maybe the groups are spread differently. Print their standard deviations too: the same line, with `std` instead of `mean`.", hint: "print(four.groupby(\"group\")[[\"x\", \"y\"]].std().round(2))", add: "print(four.groupby(\"group\")[[\"x\", \"y\"]].std().round(2))", tests: [{ call: "four.groupby('group')[['x', 'y']].std().round(2).to_string() in output", say: "The standard deviations are shown." }] } },
  mpFour: { file: "look.py", files: sets, code: py`
import pandas as pd
import matplotlib.pyplot as plt

four = pd.read_csv("four.csv")
one = four[four["group"] == "A"]

fig, ax = plt.subplots()
ax.scatter(one["x"], one["y"])
plt.show()
`, move: { text: "Now look at the others. Change the letter to B, then to C, and at last to D. Press Run each time, and stop at D.", hint: "Only the letter in line 5 changes: four[\"group\"] == \"D\"", swap: ["== \"A\"", "== \"D\""], tests: [has("(19, 12.5)", "The chart shows group D.")] } },
  mpFirst: { file: "line.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")
print(july.head(3))
print(len(july))

fig, ax = plt.subplots()
ax.plot(july["day"], july["hot"])
plt.show()
`, guess: { q: "The table has one row for each of the first 30 days of July. What will print(len(july)) show?", answer: "30", why: "So the line joins 30 points. For each row, Matplotlib goes to the right by the day, and up by the cups." },
    move: { text: "The table has a second drink. Draw the column `iced` instead of `hot`.", hint: "Change july[\"hot\"] to july[\"iced\"].", swap: ["july[\"hot\"]", "july[\"iced\"]"], tests: [has("line: (1, 14), (2, 12)", "The line shows the iced tea.")] } },
  mpTitle: { file: "labels.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")
lost = july["hot"].iloc[0] - july["hot"].iloc[-1]
print(lost)

fig, ax = plt.subplots()
ax.plot(july["day"], july["hot"])
ax.set_title(f"Hot tea: {lost} cups a day less by the end of July")
ax.set_xlabel("Day of July")
plt.show()
`, guess: { q: "On the first day, 112 cups were sold, and on the last 79. What will the first line of the output be?", answer: "33", why: "112 − 79 = 33. The title uses this number, so it says what the line shows, and not only what it is." },
    move: { text: "Nobody can tell yet what the numbers on the left count. Label the y axis `Cups per day`.", hint: "ax.set_ylabel(\"Cups per day\"), before plt.show()", swap: ["ax.set_xlabel(\"Day of July\")", "ax.set_xlabel(\"Day of July\")\nax.set_ylabel(\"Cups per day\")"], tests: [has("y label: Cups per day", "The y axis is called Cups per day.")] } },
  mpBoth: { file: "both.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")
end = july.iloc[-1]
print(int(end["hot"] + end["iced"]))

fig, ax = plt.subplots()
ax.plot(july["day"], july["hot"])
ax.plot(july["day"], july["iced"])
plt.show()
`, guess: { q: "On the last day, 79 hot and 76 iced teas were sold. What will the program print?", answer: "155", why: "155 cups on the last day. On the first day, it was 112 and 14, which is 126." },
    move: { text: "Draw a third line: all the tea together. Before you run it, think about which way it will go.", hint: "ax.plot(july[\"day\"], july[\"hot\"] + july[\"iced\"])", swap: ["plt.show()", "ax.plot(july[\"day\"], july[\"hot\"] + july[\"iced\"])\nplt.show()"], tests: [has("line: (1, 126), (2, 125)", "A third line shows both drinks together.")] } },

  /* Choosing a chart */
  mpHeatTea: { file: "heat.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")

fig, ax = plt.subplots()
ax.scatter(july["temperature"], july["hot"])
ax.set_xlabel("Temperature in °C")
ax.set_ylabel("Cups of hot tea")
plt.show()
`, move: { text: "Hotter days, less hot tea. What about the iced tea? Add its dots to the same chart, with a second scatter.", hint: "ax.scatter(july[\"temperature\"], july[\"iced\"])", swap: ["ax.set_xlabel", "ax.scatter(july[\"temperature\"], july[\"iced\"])\nax.set_xlabel"], tests: [has("dots: (25.7, 14), (26.7, 12)", "The dots of the iced tea are there."), has("dots: (25.7, 112)", "The dots of the hot tea are still there.")] } },
  mpStands: { file: "stands.py", code: py`
import matplotlib.pyplot as plt

stands = ["Station", "Market", "Park"]
cups = [1954, 2029, 1286]
print(sum(cups))

fig, ax = plt.subplots()
ax.bar(stands, cups)
ax.set_ylabel("Cups in June")
plt.show()
`, guess: { q: "The three numbers are 1954, 2029 and 1286. What will the program print? You may work it out on paper.", answer: "5269", ok: ["5,269"], why: "5,269 cups in all. Now try to read that from the bars. You can’t, and you needn’t: bars are for comparing, not for exact values." },
    move: { text: "Lay the bars on their side. Then the axis with the label is the other one, so change that too.", hint: "ax.barh instead of ax.bar, and set_xlabel instead of set_ylabel.", swap: ["ax.bar(stands, cups)\nax.set_ylabel", "ax.barh(stands, cups)\nax.set_xlabel"], tests: [has("bars to the right: Station = 1954", "The bars lie on their side."), has("x label: Cups in June", "The label is on the x axis.")] } },
  mpWaits: { file: "waiting.py", files: { "waits.csv": waits }, code: py`
import pandas as pd
import matplotlib.pyplot as plt

waits = pd.read_csv("waits.csv")
print(waits["minutes"].mean().round(1))

fig, ax = plt.subplots()
counts, edges, bars = ax.hist(waits["minutes"], bins=3)
ax.set_xlabel("Minutes")
ax.set_ylabel("Customers")
print(int(counts.sum()))
plt.show()
`, guess: { q: "The table has the waiting times of 120 customers. counts holds the height of each bar. What will counts.sum() show?", answer: "120", why: "Every customer is counted in exactly one bar, so the heights add up to 120." },
    move: { text: "Three bars are a very rough picture. Use 20 bins, and look again.", hint: "bins=20", swap: ["bins=3", "bins=20"], tests: [{ call: "any(c.count(' = ') == 20 for c in charts)", say: "The histogram has 20 bins." }] } },

  mpPie: { file: "pie.py", code: py`
import matplotlib.pyplot as plt

stands = ["Station", "Market", "Park"]
cups = [1954, 2029, 1286]
print(round(100 * cups[2] / sum(cups)))

fig, ax = plt.subplots()
ax.pie(cups, labels=stands, autopct="%.0f%%")
plt.show()
`, guess: { q: "The Park sold 1286 of the 5269 cups. How many percent is that, rounded?", answer: "24", ok: ["24%"], why: "1286 / 5269 is about 0.244, so 24 percent. That is the share of the circle that the Park gets." },
    move: { text: "Hide the numbers in your mind: which is larger, the Station or the Market? Now draw the same three numbers as bars, and ask yourself again.", hint: "ax.bar(stands, cups) instead of the line with ax.pie.", swap: ["ax.pie(cups, labels=stands, autopct=\"%.0f%%\")", "ax.bar(stands, cups)"], tests: [has("bars: Station = 1954, Market = 2029, Park = 1286", "The three numbers are drawn as bars.")] } },

  /* Making it clear */
  mpNamed: { file: "legend.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")

fig, ax = plt.subplots()
ax.plot(july["day"], july["hot"], label="Hot tea")
ax.plot(july["day"], july["iced"], label="Iced tea")
ax.legend()
print(len(ax.get_legend().get_texts()))
plt.show()
`, guess: { q: "How many names will the legend hold?", answer: "2", ok: ["two"], why: "One for each plot that has a label." },
    move: { text: "Choose colors that mean something: `tab:red` for the hot tea, and `tab:blue` for the iced.", hint: "Add color=\"tab:red\" to the first plot, and color=\"tab:blue\" to the second.", swap: ["label=\"Hot tea\")\nax.plot(july[\"day\"], july[\"iced\"], label=\"Iced tea\")", "label=\"Hot tea\", color=\"tab:red\")\nax.plot(july[\"day\"], july[\"iced\"], label=\"Iced tea\", color=\"tab:blue\")"], tests: [{ call: "ax.lines[0].get_color() in ('tab:red', 'red')", say: "The hot tea is red." }, { call: "ax.lines[1].get_color() in ('tab:blue', 'blue')", say: "The iced tea is blue." }] } },
  mpGray: { file: "color.py", code: py`
import matplotlib.pyplot as plt

stands = ["Station", "Market", "Park"]
cups = [1954, 2029, 1286]
colors = ["lightgray", "tab:orange", "lightgray"]

fig, ax = plt.subplots()
ax.bar(stands, cups, color=colors)
ax.set_title("The Market sells the most")
plt.show()
`, move: { text: "Tell another story with the same numbers: the Park is the one to look at. Move the color, and change the title to `The Park sells the least`.", hint: "The colors are in the order of the bars, so the orange one goes to the end.", swap: ["\"tab:orange\", \"lightgray\"]\n\nfig, ax = plt.subplots()\nax.bar(stands, cups, color=colors)\nax.set_title(\"The Market sells the most\")", "\"lightgray\", \"tab:orange\"]\n\nfig, ax = plt.subplots()\nax.bar(stands, cups, color=colors)\nax.set_title(\"The Park sells the least\")"], tests: [has("title: The Park sells the least", "The title is about the Park."), { call: "[ax.patches[i].get_facecolor() == ax.patches[0].get_facecolor() for i in (1, 2)] == [True, False]", say: "Only the bar of the Park has a color." }] } },
  mpCut: { file: "honest.py", code: py`
import matplotlib.pyplot as plt

print(round((2029 / 1954 - 1) * 100))

fig, ax = plt.subplots()
ax.bar(["Station", "Market"], [1954, 2029])
ax.set_ylim(1930, 2040)
ax.set_title("The Market is far ahead")
plt.show()
`, guess: { q: "The Market sold 75 cups more than the Station, which sold 1954. How many percent more is that, rounded?", answer: "4", ok: ["4%", "4 percent"], why: "Only 4 percent. In the chart, the bar of the Market is four times as high as the other. Look at where the axis begins." },
    move: { text: "Make the chart honest: let the y axis begin at 0. Then give it a title that is true: `Nearly equal`.", hint: "Remove the line with set_ylim, or write ax.set_ylim(0, 2200).", swap: ["ax.set_ylim(1930, 2040)\nax.set_title(\"The Market is far ahead\")", "ax.set_ylim(0, 2200)\nax.set_title(\"Nearly equal\")"], tests: [{ call: "ax.get_ylim()[0] == 0", say: "The y axis begins at 0." }, has("title: Nearly equal", "The title is Nearly equal.")] } },
  mpGrid: { file: "together.py", files: sets, code: py`
import pandas as pd
import matplotlib.pyplot as plt

four = pd.read_csv("four.csv")

fig, axes = plt.subplots(2, 2, sharex=True, sharey=True)
print(axes.shape)

for ax, name in zip(axes.flat, "ABCD"):
    one = four[four["group"] == name]
    ax.scatter(one["x"], one["y"])
plt.show()
`, guess: { q: "axes is a NumPy array with one entry for each chart. What will axes.shape show?", answer: "(2, 2)", ok: ["2, 2", "2,2"], why: "2 rows with 2 charts each. axes.flat goes through all four, one after the other." },
    move: { text: "Nobody knows which chart is which. Give each one its letter as the title.", hint: "Inside the loop: ax.set_title(name)", swap: ["    ax.scatter(one[\"x\"], one[\"y\"])", "    ax.scatter(one[\"x\"], one[\"y\"])\n    ax.set_title(name)"], tests: [has("title: A", "The first chart is called A."), has("title: D", "The last chart is called D.")] } },
  mpSave: { file: "save.py", files: month, code: py`
from pathlib import Path
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")

fig, ax = plt.subplots()
ax.plot(july["day"], july["hot"] + july["iced"])
ax.set_title("We sell more tea every week")
fig.savefig("tea.png", dpi=200)
print(Path("tea.png").exists())
plt.show()
`, guess: { q: "exists() answers True or False. What will the program print?", answer: "True", ok: ["true"], why: "savefig wrote the picture into a file. On your own computer, you would now find it next to your program." },
    move: { text: "For print, a vector file is better, because it stays sharp at any size. Save the chart as `tea.svg` too.", hint: "The ending of the name decides the format: fig.savefig(\"tea.svg\")", swap: ["print(Path", "fig.savefig(\"tea.svg\")\nprint(Path"], tests: [{ call: "__import__('os').path.exists('tea.svg') and 'tea.svg' in source", say: "The file tea.svg was written." }] } },

  /* Charts for machine learning */
  mlBox: { file: "boxes.py", files: { "clean.csv": clean }, code: py`
import pandas as pd
import matplotlib.pyplot as plt

sales = pd.read_csv("clean.csv")
tea = sales[sales["item"] == "Tea"]
stands = ["Station", "Market", "Park"]
groups = [tea[tea["stand"] == s]["cups"] for s in stands]
print(len(groups[0]))

fig, ax = plt.subplots()
ax.boxplot(groups, tick_labels=stands)
ax.set_ylabel("Cups on one day")
plt.show()
`, guess: { q: "The stands were open on 24 days in June. How many numbers go into the box of one stand?", answer: "24", why: "One number for each day. A bar would show only their total. The box shows how all 24 are spread." },
    move: { text: "Is coffee as steady as tea? Draw the same chart for `Coffee`.", hint: "Change the condition to sales[\"item\"] == \"Coffee\".", swap: ["== \"Tea\"", "== \"Coffee\""], tests: [{ call: "set(tea['item']) == {'Coffee'}", say: "The boxes show the coffee." }] } },
  mlCorr: { file: "correlation.py", files: month, code: py`
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")
table = july.corr().round(2)
print(table)
print(table.loc["hot", "hot"])

fig, ax = plt.subplots()
image = ax.imshow(table, vmin=-1, vmax=1, cmap="coolwarm")
ax.set_xticks(range(4), table.columns)
ax.set_yticks(range(4), table.columns)
plt.show()
`, guess: { q: "The correlation runs from −1 to 1. What is the correlation of a column with itself, as in the last line?", answer: "1.0", ok: ["1"], why: "A column always goes along with itself. That is why the diagonal is 1 everywhere, and tells you nothing. Look at the other cells." },
    move: { text: "A reader can’t know which color means which number. Add a color scale beside the chart.", hint: "fig.colorbar(image), before plt.show()", swap: ["plt.show()", "fig.colorbar(image)\nplt.show()"], tests: [{ call: "len(fig.axes) == 2", say: "There is a color scale beside the chart." }] } },
  mlAgainst: { file: "predicted.py", files: month, code: py`
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

july = pd.read_csv("july.csv")
known, new = july[:20], july[20:]

slope, start = np.polyfit(known["temperature"], known["hot"], 1)
predicted = start + slope * new["temperature"]
print(len(new))

fig, ax = plt.subplots()
ax.scatter(new["hot"], predicted)
ax.set_xlabel("Cups that were sold")
ax.set_ylabel("Cups that were predicted")
plt.show()
`, guess: { q: "The model learns from the first 20 of the 30 days. How many days are left to test it on?", answer: "10", why: "It has never seen these 10 days. So the chart shows how well it predicts, and not how well it remembers." },
    move: { text: "Where would the dots be if every prediction were right? Add a dashed line from the point (75, 75) to (105, 105).", hint: "ax.plot([75, 105], [75, 105], linestyle=\"--\")", swap: ["ax.set_xlabel", "ax.plot([75, 105], [75, 105], linestyle=\"--\")\nax.set_xlabel"], tests: [has("dashed line: (75, 75), (105, 105)", "The dashed line runs from (75, 75) to (105, 105).")] } },
  mlConfusion: { file: "confusion.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

names = ["tea", "coffee", "lassi"]
matrix = np.array([[46, 4, 0], [7, 41, 2], [0, 3, 47]])
print(np.trace(matrix))

fig, ax = plt.subplots()
ax.imshow(matrix, cmap="Blues", alpha=0.6)
ax.set_xticks(range(3), names)
ax.set_yticks(range(3), names)
ax.set_xlabel("Predicted")
ax.set_ylabel("True")
plt.show()
`, guess: { q: "np.trace adds up the diagonal, from the upper left to the lower right: 46, 41 and 47. What will it show?", answer: "134", why: "On the diagonal, the true name and the prediction agree. So 134 of the 150 pictures were recognized." },
    move: { text: "Colors alone are too vague here. Write each number into its cell, with two loops.", hint: "for r in range(3): then for c in range(3): then ax.text(c, r, matrix[r, c], ha=\"center\", va=\"center\"). x is the column, so c comes first.", swap: ["plt.show()", "for r in range(3):\n    for c in range(3):\n        ax.text(c, r, matrix[r, c], ha=\"center\", va=\"center\")\nplt.show()"], tests: [has("text \"4\" at (1, 0)", "The 4 stands in the first row and the second column."), has("text \"47\" at (2, 2)", "The 47 stands in the last cell.")] } },
  mlRoc: { file: "roc.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(7)
back = rng.random(200) < 0.3
score = rng.normal(size=200) + 1.5 * back

order = np.argsort(-score)
hits = back[order].cumsum()
recall = hits / back.sum()
alarms = (~back[order]).cumsum() / (~back).sum()
print(recall[-1])

fig, ax = plt.subplots()
ax.plot(alarms, recall)
ax.plot([0, 1], [0, 1], linestyle="--", color="gray")
ax.set_xlabel("Share of the others that were flagged")
ax.set_ylabel("Share of the returning customers found")
plt.show()
`, guess: { q: "recall is the share of the returning customers found so far. At the end, all 200 customers have been flagged. What is the last value?", answer: "1.0", ok: ["1", "100%"], why: "If you flag everybody, you find everybody. So every such curve ends in the upper right corner. What matters is the way there." },
    move: { text: "Add a second chart, below the first: a precision–recall curve. Precision is `hits / np.arange(1, 201)`. Put recall along the bottom, and label the axes `Recall` and `Precision`.", hint: "Make a new figure with fig, ax = plt.subplots(), then ax.plot(recall, precision), the two labels, and plt.show().", add: "precision = hits / np.arange(1, 201)\nfig, ax = plt.subplots()\nax.plot(recall, precision)\nax.set_xlabel(\"Recall\")\nax.set_ylabel(\"Precision\")\nplt.show()", tests: [has("x label: Recall", "The x axis is called Recall."), has("y label: Precision", "The y axis is called Precision."), { call: "abs(ax.lines[0].get_ydata()[-1] - back.mean()) < 1e-9", say: "The line shows the precision." }] } },
  mlImportance: { file: "importance.py", code: py`
import pandas as pd
import matplotlib.pyplot as plt

importance = pd.Series({"weekday": 0.2, "temperature": 0.55, "rain": 0.15, "stand": 0.1})
print(importance.sum().round(2))

fig, ax = plt.subplots()
ax.barh(importance.index, importance.values)
ax.set_xlabel("Share of the model’s decisions")
plt.show()
`, guess: { q: "Each number is a share of the whole. What will their sum be?", answer: "1.0", ok: ["1", "100%"], why: "0.2 + 0.55 + 0.15 + 0.1 = 1. Many libraries report importance in this way, so you can read 0.55 as “55 percent”." },
    move: { text: "Put the most important feature at the top. Sort the Series before you draw it.", hint: "barh starts at the bottom, so sort from small to large: importance = importance.sort_values()", swap: ["fig, ax", "importance = importance.sort_values()\n\nfig, ax"], tests: [has("bars to the right: stand = 0.1, rain = 0.15, weekday = 0.2, temperature = 0.55", "The bars are in order, with temperature at the top.")] } },

  /* Charts for deep learning */
  dlLoss: { file: "training.py", files: { "training.csv": training }, code: py`
import pandas as pd
import matplotlib.pyplot as plt

print(1000 // 50)
log = pd.read_csv("training.csv")

fig, ax = plt.subplots()
ax.plot(log["epoch"], log["train_loss"], label="Training")
ax.set_xlabel("Epoch")
ax.set_ylabel("Loss")
ax.legend()
plt.show()
`, guess: { q: "The network learns from 1,000 pictures, 50 at a time. One pass through all of them is called an epoch. How many steps does an epoch take?", answer: "20", why: "1,000 divided by 50 is 20. After each epoch, the error was written down, and that is one point of the line." },
    move: { text: "This line only falls, and looks perfect. Now add the column `valid_loss`, the error on pictures that the network never learned from. Call it `Validation`.", hint: "ax.plot(log[\"epoch\"], log[\"valid_loss\"], label=\"Validation\"), before ax.legend()", swap: ["ax.set_xlabel", "ax.plot(log[\"epoch\"], log[\"valid_loss\"], label=\"Validation\")\nax.set_xlabel"], tests: [has("line \"Validation\": (1, ", "The line Validation is there."), has("legend: Training, Validation", "The legend shows both names.")] } },
  dlBoundary: { file: "boundary.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

rng = np.random.default_rng(3)
kind = np.repeat([0, 1], 40)
points = rng.normal(size=(80, 2)) * 1.4 + np.where(kind, 6, 4)[:, None]
k = 1

x, y = np.meshgrid(np.linspace(0, 10, 100), np.linspace(0, 10, 100))
print(x.shape)

places = np.stack([x.ravel(), y.ravel()], axis=1)
distance = ((places[:, None] - points) ** 2).sum(axis=2)
nearest = np.argsort(distance, axis=1)[:, :k]
answer = kind[nearest].mean(axis=1).reshape(x.shape) > 0.5

fig, ax = plt.subplots()
ax.contourf(x, y, answer, levels=1, colors=["tab:blue", "tab:orange"], alpha=0.25)
ax.scatter(points[:40, 0], points[:40, 1], color="tab:blue")
ax.scatter(points[40:, 0], points[40:, 1], color="tab:orange", marker="s")
plt.show()
`, guess: { q: "meshgrid makes a grid of places: 100 along the bottom and 100 upward. What will x.shape show?", answer: "(100, 100)", ok: ["100, 100", "100,100"], why: "That is 10,000 places. The model is asked at each of them, and its answer gives the color." },
    move: { text: "This model asks only the one nearest point, so every odd point gets an island of its own. Let it ask the 15 nearest, and compare the border.", hint: "Change k = 1 to k = 15.", swap: ["k = 1\n", "k = 15\n"], tests: [{ call: "k == 15", say: "The model asks the 15 nearest points." }] } },
  dlPictures: { file: "pictures.py", files: { "digits.csv": digits }, code: py`
import pandas as pd
import matplotlib.pyplot as plt

marks = pd.read_csv("digits.csv")
pixels = marks.loc[:, "p0":].to_numpy().reshape(-1, 7, 5)
print(pixels.shape)

fig, axes = plt.subplots(2, 6)
for i, ax in enumerate(axes.flat):
    ax.imshow(pixels[i], cmap="gray_r")
    ax.axis("off")
plt.show()
`, guess: { q: "There are 12 pictures, each with 7 rows and 5 columns of pixels. What will pixels.shape show?", answer: "(12, 7, 5)", ok: ["12, 7, 5", "12,7,5"], why: "First the number of the picture, then its rows, then its columns. It is a batch, as in the NumPy lessons." },
    move: { text: "The column `answer` holds what the network read. Write it above each picture. Then find the ones that it got wrong.", hint: "Inside the loop: ax.set_title(marks[\"answer\"][i])", swap: ["    ax.axis(\"off\")", "    ax.axis(\"off\")\n    ax.set_title(marks[\"answer\"][i])"], tests: [{ call: "[a.get_title() for a in axes.flat] == [str(a) for a in marks['answer']]", say: "Each picture has the answer of the network as its title." }] } },
  dlAttention: { file: "attention.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

words = ["the", "cup", "fell", "because", "it", "was", "wet"]
weights = np.array([
    [0.60, 0.30, 0.02, 0.02, 0.02, 0.02, 0.02],
    [0.20, 0.50, 0.15, 0.03, 0.05, 0.02, 0.05],
    [0.05, 0.45, 0.35, 0.05, 0.04, 0.03, 0.03],
    [0.03, 0.10, 0.35, 0.30, 0.05, 0.07, 0.10],
    [0.05, 0.62, 0.08, 0.05, 0.10, 0.03, 0.07],
    [0.03, 0.10, 0.07, 0.05, 0.30, 0.25, 0.20],
    [0.02, 0.40, 0.05, 0.05, 0.18, 0.10, 0.20],
])
print(weights[0].sum().round(2))

fig, ax = plt.subplots()
ax.imshow(weights, cmap="Blues")
ax.set_xticks(range(7), words)
ax.set_yticks(range(7), words)
plt.show()
`, guess: { q: "Each word shares out its attention over all the words. What do the numbers of one row add up to?", answer: "1.0", ok: ["1", "100%"], why: "Each row is a set of shares, so it adds up to 1. A softmax takes care of that." },
    move: { text: "Row 4 belongs to the word “it”. What does “it” stand for in this sentence? Let the program print the word that gets most of its attention.", hint: "weights[4].argmax() is the position of the largest value. Use it to choose from words.", add: "print(words[weights[4].argmax()])", tests: [last("cup")] } },
}), ...tasks };

