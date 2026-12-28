/** Every code sample of the Matplotlib Deep dive, checked by `npm run check-code -- matplotlib-deep`. The exercises are in matplotlib-deep-tasks.ts, the practice set in matplotlib-deep-practice.ts, and the data and the case in queue-data.ts. */
import { has, last, py, samples } from "./lab.ts";
import { tasks } from "./matplotlib-deep-tasks.ts";
import type { Snippet } from "./python-code.ts";
import { queue, survey, trial } from "./queue-data.ts";

const asked = { "survey.csv": survey }, waits = { "queue.csv": queue };
/** The functions of the last lesson, in a file of their own. */
const charts = { "charts.py": `import numpy as np


def clock(hour, place=None):
    """7.5 becomes 7:30."""
    return f"{int(hour)}:{round(hour % 1 * 60):02d}"


def dots(ax, queue):
    """One dot for each customer, and a band for the rush."""
    ax.scatter(queue["time"], queue["minutes"], s=8, color="tab:blue", alpha=0.4)
    ax.axvspan(7.5, 8, color="tab:orange", alpha=0.2)
    ax.set_xticks([5, 7, 9, 11])
    ax.xaxis.set_major_formatter(clock)
    ax.set_ylabel("Minutes")


def violins(ax, groups):
    """One violin for each group, with its name."""
    ax.violinplot(list(groups.values()), showmedians=True)
    ax.set_xticks(range(1, len(groups) + 1), list(groups))
    ax.set_ylabel("Minutes")


def helpers(ax):
    """The waiting time for one and for two helpers, as more people come."""
    people = np.linspace(0.1, 0.95, 50)
    for number, name, color in [(1, "1 helper", "tab:orange"), (2, "2 helpers", "tab:green")]:
        minutes = 1 / (number - people)
        ax.plot(people, minutes, color=color)
        ax.text(0.98, minutes[-1], name, color=color, va="center")
    ax.set_xlim(0, 1.4)
    ax.set_xlabel("People per minute")
    ax.set_ylabel("Minutes")
` };

export const pltx: Record<string, Snippet> = { ...samples({
  /* Anatomy of a figure */
  mxPaper: { file: "newspaper.py", files: asked, code: py`
import pandas as pd
import matplotlib.pyplot as plt

survey = pd.read_csv("survey.csv")
means = survey.groupby("year")["minutes"].mean()
print(means.tolist())

fig, ax = plt.subplots()
ax.bar(["2025", "2026"], means, color="tab:orange")
ax.set_ylim(5, 6.8)
ax.set_title("Queue at the Station out of control")
plt.show()

print(round((6.6 - 5) / (5.2 - 5), 1))
`, guess: { q: "The means are 5.2 and 6.6 minutes, but the axis begins at 5. So the bars are 0.2 and 1.6 high. How many times as high does the second one look?", answer: "8", ok: ["8.0"], why: "1.6 / 0.2 = 8. In truth, 6.6 is only 1.27 times as much as 5.2. You know this trick from the lesson about honest axes." },
    move: { text: "Make the axis honest: let it go from 0 to 8.", hint: "ax.set_ylim(0, 8)", swap: ["ax.set_ylim(5, 6.8)", "ax.set_ylim(0, 8)"], tests: [has("y axis: from 0 to 8", "The y axis goes from 0 to 8.")] } },
  mxTree: { file: "parts.py", code: py`
import matplotlib.pyplot as plt

fig, ax = plt.subplots()
ax.bar(["2025", "2026"], [5.2, 6.6])
ax.axhline(3, linestyle="--")

print(len(fig.axes), len(ax.patches), len(ax.lines))

bars = ax.patches
bars[1].set_color("tab:orange")
bars[1].set_edgecolor("black")
ax.lines[0].set_linewidth(3)
plt.show()
`, move: { text: "Everything in the chart can still be changed after it was drawn. Give the first bar the color `lightgray`.", hint: "The first bar is bars[0], and it has the same method: bars[0].set_color(\"lightgray\")", swap: ["bars[1].set_edgecolor(\"black\")", "bars[1].set_edgecolor(\"black\")\nbars[0].set_color(\"lightgray\")"], tests: [{ call: "bars[0].get_facecolor()[0] > 0.8 and bars[0].get_facecolor()[0] == bars[0].get_facecolor()[2]", say: "The first bar is light gray." }] } },
  mxSize: { file: "size.py", code: py`
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(6, 3), dpi=100)
ax.plot([1, 2, 3], [5.2, 6.6, 6.1])
ax.set_title("Minutes", fontsize=12)
plt.show()

width, height = fig.get_size_inches() * fig.dpi
print(round(width), round(height))
print(round(12 / 72 * fig.dpi, 1))
`, guess: { q: "The figure is 6 inches wide, and has 100 dots per inch. How many pixels wide is it?", answer: "600", ok: ["600 300"], why: "6 · 100 = 600. The last line is the size of the title in pixels: 12 points are 12/72 of an inch, about 17 pixels." },
    move: { text: "A column in the newspaper is 3.5 inches wide, and is printed with 300 dots per inch. Print how many pixels that is.", hint: "print(round(3.5 * 300))", add: "print(round(3.5 * 300))", tests: [last("1050")] } },
  mxMosaic: { file: "mosaic.py", files: { ...asked, ...waits }, code: py`
import pandas as pd
import matplotlib.pyplot as plt

survey, queue = pd.read_csv("survey.csv"), pd.read_csv("queue.csv")
daily = queue.groupby("day")["minutes"].mean()

fig, axes = plt.subplot_mosaic([
    ["days", "days"],
    ["years", "asked"],
], figsize=(7, 5))

axes["days"].plot(range(1, 29), daily)
axes["days"].set_title("Mean wait on each day, in minutes")
axes["years"].bar(["2025", "2026"], survey.groupby("year")["minutes"].mean())
axes["years"].set_title("The newspaper’s means")
axes["asked"].barh(["Newspaper", "We"], [16, len(queue)])
axes["asked"].set_title("People asked this year")
plt.show()

print(len(axes))
`, guess: { q: "The word days appears twice in the plan, side by side. How many charts does the figure have?", answer: "3", why: "The same word in neighboring places means one large chart. So there are three: days, years and asked." },
    move: { text: "Make the upper chart twice as high as the lower ones. Add `height_ratios=[2, 1]`.", hint: "It belongs into the call of subplot_mosaic, beside figsize.", swap: ["], figsize=(7, 5))", "], figsize=(7, 5), height_ratios=[2, 1])"], tests: [has("heights 2:1", "The upper row is twice as high as the lower one.")] } },
  mxInset: { file: "inset.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")
daily = queue.groupby("day")["minutes"].mean()

fig, ax = plt.subplots(figsize=(7, 4))
ax.plot(range(1, 29), daily)
ax.set_ylim(0, 14)

small = ax.inset_axes([0.55, 0.62, 0.42, 0.33])
small.plot(["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"], daily.iloc[:7])
small.set_title("The first week", fontsize=9)
plt.show()

print(len(fig.axes), len(ax.child_axes))
print(daily.iloc[:5].mean() > daily.iloc[5:7].mean())
`, guess: { q: "Look at the small chart. Do people wait longer on weekdays than on the weekend? True or False?", answer: "True", ok: ["true", "yes", "Yes"], why: "Every week, the line falls on Saturday and Sunday. The newspaper’s single number for the whole year can’t show this." },
    move: { text: "Move the small chart to the lower left corner: begin at 0.06 from the left, and 0.1 from the bottom.", hint: "The list is [left, bottom, width, height]: [0.06, 0.1, 0.42, 0.33]", swap: ["[0.55, 0.62,", "[0.06, 0.1,"], tests: [has("from (0.06, 0.1)", "The small chart begins at 0.06 and 0.1.")] } },
  mxSecond: { file: "rupees.py", code: py`
import matplotlib.pyplot as plt

hours = [5, 6, 7, 8, 9, 10]
cups = [38, 62, 96, 71, 55, 40]

fig, ax = plt.subplots()
ax.plot(hours, cups)
ax.set_ylabel("Cups")

right = ax.secondary_yaxis("right", functions=(lambda c: c * 15, lambda r: r / 15))
right.set_ylabel("Rupees")
plt.show()

print(max(cups) * 15)
`, guess: { q: "A cup costs 15 rupees. Which number on the right side stands beside the highest point, at 96 cups?", answer: "1440", why: "96 · 15 = 1440. It is one line and one measurement, only counted in two units." },
    move: { text: "The price rises to 20 rupees. Change both functions.", hint: "One function goes there, and the other comes back: c * 20 and r / 20.", swap: ["lambda c: c * 15, lambda r: r / 15", "lambda c: c * 20, lambda r: r / 20"], tests: [has("1 is 20, 10 is 200", "The second axis counts 20 rupees for each cup.")] } },

  /* Showing spread */
  mxDots: { file: "everyone.py", files: asked, code: py`
import numpy as np
import pandas as pd
import matplotlib.pyplot as plt

survey = pd.read_csv("survey.csv")
rng = np.random.default_rng(4)

fig, ax = plt.subplots()
for place, year in enumerate([2025, 2026]):
    minutes = survey.loc[survey["year"] == year, "minutes"]
    sideways = place + rng.uniform(-0.15, 0.15, len(minutes))
    ax.scatter(sideways, minutes, alpha=0.6)
    ax.plot([place - 0.25, place + 0.25], [minutes.mean(), minutes.mean()], color="black")
ax.set_xticks([0, 1], ["2025", "2026"])
ax.set_ylabel("Minutes")
plt.show()

print(((survey["minutes"] > 5) & (survey["minutes"] < 10)).sum())
`, guess: { q: "The two means are 5.2 and 6.6 minutes. How many of the 32 people waited between 5 and 10 minutes?", answer: "0", ok: ["none", "nobody", "zero"], why: "Nobody. Most waited 2 to 5 minutes, and the others 10 to 14. The mean lies in an empty place between them, and describes no one." },
    move: { text: "Which group has grown? Print how many people waited longer than 10 minutes in 2026.", hint: "The variable minutes still holds the values of 2026, the last round of the loop: print((minutes > 10).sum())", add: "print((minutes > 10).sum())", tests: [last("6")] } },
  mxViolin: { file: "violin.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")
weekend = pd.to_datetime(queue["day"]).dt.dayofweek >= 5
groups = [queue.loc[~weekend, "minutes"], queue.loc[weekend, "minutes"]]

fig, ax = plt.subplots()
ax.violinplot(groups, showmedians=True)
ax.set_xticks([1, 2], ["Weekday", "Weekend"])
ax.set_ylabel("Minutes")
plt.show()

print(len(groups[0]), len(groups[1]))
print(groups[0].median(), groups[1].median())
`, move: { text: "Matplotlib drew each violin with a smooth curve. Make the curve follow the data more closely: add `bw_method=0.1`.", hint: "ax.violinplot(groups, showmedians=True, bw_method=0.1)", swap: ["showmedians=True)", "showmedians=True, bw_method=0.1)"], tests: [{ call: "'bw_method=0.1' in source.replace(' ', '') and len(charts) == 1", say: "The violins use bw_method=0.1." }] } },
  mxError: { file: "uncertain.py", files: asked, code: py`
import pandas as pd
import matplotlib.pyplot as plt

survey = pd.read_csv("survey.csv")
table = survey.groupby("year")["minutes"].agg(["mean", "std", "count"])
table["error"] = table["std"] / table["count"] ** 0.5
print(table.round(2))

fig, ax = plt.subplots()
ax.errorbar([0, 1], table["mean"], yerr=2 * table["error"], fmt="o", capsize=6)
ax.set_xticks([0, 1], ["2025", "2026"])
ax.set_xlim(-0.5, 1.5)
ax.set_ylim(0, 10)
ax.set_ylabel("Minutes")
plt.show()

low, high = table["mean"] - 2 * table["error"], table["mean"] + 2 * table["error"]
print(bool(low[2026] < high[2025]))
`, guess: { q: "Each bar shows where the true mean may lie. The last line asks whether the two ranges overlap. Will it be True or False?", answer: "True", ok: ["true", "yes"], why: "The range of 2025 goes up to about 7.1 minutes, and that of 2026 begins at about 4.2. With 16 people in each year, a difference of 1.4 minutes can be pure chance." },
    move: { text: "What if the newspaper had asked 1600 people in each year, with the same spread? Print the standard error for 2026, rounded to 2 decimals.", hint: "The number of people stands below the root: table.loc[2026, \"std\"] / 1600 ** 0.5", add: "print(round(table.loc[2026, \"std\"] / 1600 ** 0.5, 2))", tests: [last("0.12")] } },
  mxBand: { file: "band.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")
queue["half"] = queue["time"] // 0.5 * 0.5
groups = queue.groupby("half")["minutes"]
low, middle, high = groups.quantile(0.25), groups.median(), groups.quantile(0.75)

fig, ax = plt.subplots()
ax.fill_between(middle.index, low, high, alpha=0.25)
ax.plot(middle.index, middle)
ax.set_xlabel("Time")
ax.set_ylabel("Minutes")
plt.show()

print(middle.idxmax())
`, guess: { q: "Each half hour got its median, and a band for the middle half of its customers. Look at the chart. When does the longest wait begin? Write 6.5 for half past six.", answer: "7.5", ok: ["7:30", "half past seven"], why: "At 7:30. Before and after it, people wait about 3 minutes. The queue isn’t out of control. It has a time." },
    move: { text: "How wide is the band at 7.5? Print the difference of its two edges, rounded to 1 decimal.", hint: "low and high are Series, so .loc[7.5] finds the value: round(high.loc[7.5] - low.loc[7.5], 1)", add: "print(round(high.loc[7.5] - low.loc[7.5], 1))", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(round(high.loc[7.5] - low.loc[7.5], 1))", say: "The width of the band at 7:30 is shown." }] } },
  mxDensity: { file: "crowded.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")

fig, ax = plt.subplots()
counts, x_edges, y_edges, cells = ax.hist2d(queue["time"], queue["minutes"], bins=[12, 8], cmap="Blues")
fig.colorbar(cells, label="Customers")
ax.set_xlabel("Time")
ax.set_ylabel("Minutes")
plt.show()

print(counts.shape)
print(int(counts.sum()))
`, guess: { q: "Every customer falls into exactly one cell. The file has 592 customers. What is the sum of all the cells?", answer: "592", why: "No one is lost, and no one is counted twice. A histogram of two measurements works like one of a single measurement." },
    move: { text: "Draw the same with hexagons: `ax.hexbin` with `gridsize=15` instead of `bins`. It returns only one thing, so call it `cells`, and leave out the two print lines.", hint: "cells = ax.hexbin(queue[\"time\"], queue[\"minutes\"], gridsize=15, cmap=\"Blues\")", swap: ["counts, x_edges, y_edges, cells = ax.hist2d(queue[\"time\"], queue[\"minutes\"], bins=[12, 8], cmap=\"Blues\")\nfig.colorbar(cells, label=\"Customers\")\nax.set_xlabel(\"Time\")\nax.set_ylabel(\"Minutes\")\nplt.show()\n\nprint(counts.shape)\nprint(int(counts.sum()))", "cells = ax.hexbin(queue[\"time\"], queue[\"minutes\"], gridsize=15, cmap=\"Blues\")\nfig.colorbar(cells, label=\"Customers\")\nax.set_xlabel(\"Time\")\nax.set_ylabel(\"Minutes\")\nplt.show()"], tests: [{ call: "any('hexagons' in c for c in charts)", say: "The chart is made of hexagons." }] } },
  mxSplit: { file: "answer.py", files: waits, code: py`
import pandas as pd

queue = pd.read_csv("queue.csv")
weekday = pd.to_datetime(queue["day"]).dt.dayofweek < 5
rush = weekday & (queue["time"] >= 7.5) & (queue["time"] < 8)

print(round(queue["minutes"].mean(), 1))
print(round(queue.loc[rush, "minutes"].mean(), 1))
print(round(queue.loc[~rush, "minutes"].mean(), 1))
print(round(rush.mean(), 2))
`, move: { text: "How many of the customers outside the rush had to wait longer than 10 minutes? Print the number.", hint: "print((queue.loc[~rush, \"minutes\"] > 10).sum())", add: "print((queue.loc[~rush, \"minutes\"] > 10).sum())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str((queue.loc[~rush, 'minutes'] > 10).sum())", say: "The number of long waits outside the rush is shown." }] } },

  /* Contour lines */
  mxHeight: { file: "heights.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

people = np.linspace(0.1, 2, 200)
served = np.linspace(0.5, 2.5, 200)
X, Y = np.meshgrid(people, served)
gap = np.where(Y - X > 0.02, Y - X, np.nan)

fig, ax = plt.subplots()
ax.contour(X, Y, 1 / gap, levels=[1, 2, 5, 10], cmap="viridis_r")
ax.plot(0.65, 1, "o", color="black")
ax.set_xlabel("People who come, per minute")
ax.set_ylabel("People served, per minute")
plt.show()

print(round(1 / (1 - 0.65), 1))
print(round(1 / (1 - 0.92), 1))
`, guess: { q: "One helper serves 1 person per minute. If 0.65 people come per minute, they wait 2.9 minutes. In the rush, 0.92 people come. How long do they wait? Work it out with 1 / (served − come).", answer: "12.5", ok: ["12.5 minutes"], why: "1 / (1 − 0.92) = 1 / 0.08 = 12.5. About 40 percent more people come, and the wait is more than four times as long." },
    move: { text: "Mark the rush, too: a second dot at 0.92 people who come, and 1 served. Give it the color `tab:orange`.", hint: "ax.plot(0.92, 1, \"o\", color=\"tab:orange\")", swap: ["ax.plot(0.65, 1, \"o\", color=\"black\")", "ax.plot(0.65, 1, \"o\", color=\"black\")\nax.plot(0.92, 1, \"o\", color=\"tab:orange\")"], tests: [has("(0.92, 1)", "There is a dot at 0.92 and 1.")] } },
  mxLevels: { file: "areas.py", code: py`
import numpy as np
import matplotlib.pyplot as plt
from matplotlib.colors import LogNorm

X, Y = np.meshgrid(np.linspace(0.1, 2, 200), np.linspace(0.5, 2.5, 200))
gap = np.where(Y - X > 0.02, Y - X, np.nan)
levels = [0.4, 1, 2, 5, 10, 50]

fig, ax = plt.subplots()
areas = ax.contourf(X, Y, 1 / gap, levels=levels, cmap="Oranges", norm=LogNorm())
lines = ax.contour(X, Y, 1 / gap, levels=levels, colors="black", linewidths=0.5)
ax.clabel(lines, fmt="%g min")
fig.colorbar(areas, label="Minutes", ticks=levels, format="%g")
ax.set_xlabel("People who come, per minute")
ax.set_ylabel("People served, per minute")
plt.show()

print(len(levels) - 1)
`, guess: { q: "contourf fills the space between two neighboring levels with one color. There are 6 levels. How many colors are there?", answer: "5", why: "From 0.4 to 1, 1 to 2, 2 to 5, 5 to 10, and 10 to 50. Between six fence posts, there are five gaps." },
    move: { text: "The council says that nobody should wait longer than 5 minutes. Show only two colors: up to 5, and above it.", hint: "Three levels make two areas: levels = [0.4, 5, 50]", swap: ["levels = [0.4, 1, 2, 5, 10, 50]", "levels = [0.4, 5, 50]"], tests: [has("colored areas at 0.4, 5, 50", "There are two areas: 0.4 to 5, and 5 to 50.")] } },
  mxMaps: { file: "week.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib.colors import TwoSlopeNorm

queue = pd.read_csv("queue.csv")
queue["hour"] = queue["time"] // 1
queue["weekday"] = pd.to_datetime(queue["day"]).dt.dayofweek
grid = queue.pivot_table(index="weekday", columns="hour", values="minutes", aggfunc="mean") - 5

fig, ax = plt.subplots()
image = ax.imshow(grid, cmap="RdBu_r", norm=TwoSlopeNorm(vmin=-3, vcenter=0, vmax=9), aspect="auto")
fig.colorbar(image, label="Minutes above or below 5")
ax.set_xticks(range(6), ["5", "6", "7", "8", "9", "10"])
ax.set_yticks(range(7), ["Mo", "Tu", "We", "Th", "Fr", "Sa", "Su"])
plt.show()

print(grid.shape)
print(int((grid > 0).sum().sum()))
`, guess: { q: "Red cells lie above 5 minutes, and blue ones below. Look at the chart. How many cells are red?", answer: "5", why: "Only the hour from 7 to 8, on Monday to Friday. 37 of the 42 cells are blue." },
    move: { text: "Without the norm, white would no longer mean 5 minutes. Try it: take the norm out, and look at the colors.", hint: "Delete norm=TwoSlopeNorm(…) together with its comma. The import may stay.", swap: [", norm=TwoSlopeNorm(vmin=-3, vcenter=0, vmax=9)", ""], tests: [{ call: "not any('middle of the colors' in c for c in charts) and any('heatmap' in c for c in charts)", say: "The heatmap is drawn without the norm." }] } },
  mxPath: { file: "downhill.py", code: py`
import numpy as np
import matplotlib.pyplot as plt

def complaints(x, y):
    return (x - 5) ** 2 + 2 * (y - 3) ** 2 + 4

place, rate = np.array([1.0, 6.0]), 0.1
path = [place]
for step in range(15):
    slope = np.array([2 * (place[0] - 5), 4 * (place[1] - 3)])
    place = place - rate * slope
    path.append(place)
path = np.array(path)

X, Y = np.meshgrid(np.linspace(0, 9, 80), np.linspace(0, 7, 80))
fig, ax = plt.subplots()
ax.contour(X, Y, complaints(X, Y), levels=[5, 8, 13, 20, 30, 40], cmap="viridis")
ax.plot(path[:, 0], path[:, 1], marker="o", markersize=4, color="tab:orange")
ax.set_aspect("equal")
plt.show()

print(path[-1].round(1))
`, move: { text: "Take a rate of 0.45 instead of 0.1. What does the path do now?", hint: "Only the number in the line of place and rate changes: rate = …, 0.45", swap: ["np.array([1.0, 6.0]), 0.1", "np.array([1.0, 6.0]), 0.45"], tests: [{ call: "rate == 0.45 and len(charts) == 1", say: "The path was drawn with a rate of 0.45." }] } },

  /* Your own style */
  mxPoint: { file: "arrow.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")
queue["half"] = queue["time"] // 0.5 * 0.5
middle = queue.groupby("half")["minutes"].median()

fig, ax = plt.subplots()
ax.plot(middle.index, middle)
ax.annotate(
    "7:30, after the train",
    xy=(middle.idxmax(), middle.max()),
    xytext=(8.6, 9),
    arrowprops={"arrowstyle": "->"},
)
plt.show()

print(middle.idxmax())
`, guess: { q: "annotate has two places: where the arrow points, and where the words stand. How far to the right does the arrow point?", answer: "7.5", ok: ["7:30"], why: "xy is the point of the arrow, and it stands on the highest value. xytext is the place of the words, in the empty space beside it." },
    move: { text: "Say how long people wait: change the text to `7:30: 12 minutes`.", hint: "Only the first argument of annotate changes.", swap: ["\"7:30, after the train\"", "\"7:30: 12 minutes\""], tests: [has("text \"7:30: 12 minutes\"", "The arrow says 7:30: 12 minutes.")] } },
  mxClock: { file: "clock.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt
from matplotlib.ticker import MultipleLocator

def clock(hour, place):
    return f"{int(hour)}:{round(hour % 1 * 60):02d}"

queue = pd.read_csv("queue.csv")
fig, ax = plt.subplots()
ax.scatter(queue["time"], queue["minutes"], s=8, alpha=0.5)
ax.xaxis.set_major_locator(MultipleLocator(1.5))
ax.xaxis.set_major_formatter(clock)
plt.show()

print(clock(7.5, 0))
`, guess: { q: "The file writes half past seven as 7.5. What does the function clock make of it?", answer: "7:30", why: "int(7.5) is 7. The rest, 0.5, times 60 is 30 minutes. :02d writes it with two digits, so 8 becomes 8:00." },
    move: { text: "Set a mark every hour, from 5:00 on.", hint: "MultipleLocator(1)", swap: ["MultipleLocator(1.5)", "MultipleLocator(1)"], tests: [has("marks on the x axis: every 1\n", "There is a mark every hour.")] } },
  mxDates: { file: "dates.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt
import matplotlib.dates as mdates

queue = pd.read_csv("queue.csv", parse_dates=["day"])
daily = queue.groupby("day")["minutes"].mean()

fig, ax = plt.subplots()
ax.plot(daily.index, daily)
ax.xaxis.set_major_locator(mdates.WeekdayLocator(byweekday=mdates.MO))
ax.xaxis.set_major_formatter(mdates.DateFormatter("%d %b"))
plt.show()

print(daily.index[0].strftime("%d %b"))
`, guess: { q: "The first day is 5 October 2026. %d is the day with two digits, and %b the short name of the month. What will the last line show?", answer: "05 Oct", ok: ["05 oct"], why: "The same signs as in Pandas. The chart has a mark on every Monday, because the weeks matter here, and not the tens." },
    move: { text: "Show the day of the week as well: `Mon 05 Oct`. The sign for the short name is `%a`.", hint: "DateFormatter(\"%a %d %b\")", swap: ["DateFormatter(\"%d %b\")", "DateFormatter(\"%a %d %b\")"], tests: [{ call: "'%a %d %b' in source and any('numbers on the x axis look like' in c for c in charts)", say: "The marks show the day of the week, the day and the month." }] } },
  mxDirect: { file: "direct.py", code: py`
import matplotlib.pyplot as plt

times = [6, 6.5, 7, 7.5, 8, 8.5]
lines = {
    "Station": [2.8, 3.0, 3.1, 11.9, 3.2, 2.9],
    "Market": [2.2, 2.6, 3.4, 3.9, 4.1, 3.8],
    "Park": [1.9, 2.0, 2.2, 2.4, 2.3, 2.1],
}

fig, ax = plt.subplots()
for name, minutes in lines.items():
    color = "tab:orange" if name == "Station" else "gray"
    ax.plot(times, minutes, color=color)
    ax.text(8.55, minutes[-1], name, color=color, va="center")
ax.spines[["top", "right"]].set_visible(False)
ax.set_xlim(6, 9.2)
plt.show()

print(len(ax.texts))
`, move: { text: "Less is more: hide the frame on the left as well.", hint: "Add \"left\" to the list of the spines.", swap: ["[\"top\", \"right\"]", "[\"top\", \"right\", \"left\"]"], tests: [has("frame removed: top, right, left", "Only the line at the bottom is left of the frame.")] } },
  mxTheme: { file: "theme.py", code: py`
import matplotlib.pyplot as plt

house = {
    "axes.spines.top": False,
    "axes.spines.right": False,
    "axes.grid": True,
    "axes.grid.axis": "y",
    "grid.alpha": 0.3,
    "axes.titlelocation": "left",
    "lines.linewidth": 2.5,
}

with plt.rc_context(house):
    fig, ax = plt.subplots()
    ax.plot([6, 7, 8, 9], [2.8, 3.1, 3.2, 2.7])
    ax.set_title("Minutes at the Station")
    plt.show()

print(ax.lines[0].get_linewidth())
print(plt.rcParams["axes.spines.top"])
`, guess: { q: "Inside the with block, the top of the frame is off. What does the last line say about it, after the block?", answer: "True", ok: ["true"], why: "The settings hold only inside the block. After it, everything is as before, so other charts don’t change by accident." },
    move: { text: "Matplotlib also comes with finished styles. Replace the line with `with` by `with plt.style.context(\"ggplot\"):`", hint: "Only this one line changes. The dictionary may stay.", swap: ["with plt.rc_context(house):", "with plt.style.context(\"ggplot\"):"], tests: [{ call: "'style.context' in source and len(charts) == 1", say: "The chart uses a finished style." }] } },

  /* One page for the council */
  mxParts: { file: "page.py", files: { ...charts, ...waits }, code: py`
import pandas as pd
import matplotlib.pyplot as plt
from charts import dots, helpers

queue = pd.read_csv("queue.csv")

fig, (left, right) = plt.subplots(1, 2, figsize=(8, 3.5))
dots(left, queue)
left.set_title("When people wait")
helpers(right)
right.set_title("One helper, two helpers")
plt.show()

print(len(left.collections), len(right.lines))
`, guess: { q: "Open charts.py and look at helpers. It draws a line for each number of helpers. How many lines does the right chart have?", answer: "2", ok: ["1 2", "2 lines"], why: "One for a single helper, and one for two. The function only gets an ax, so it can draw into any place of any page." },
    move: { text: "Put the two charts below each other instead: 2 rows and 1 column, on a page of 5 by 6 inches.", hint: "plt.subplots(2, 1, figsize=(5, 6)). The names left and right may stay.", swap: ["plt.subplots(1, 2, figsize=(8, 3.5))", "plt.subplots(2, 1, figsize=(5, 6))"], tests: [{ call: "[len(fig.axes), *map(float, fig.get_size_inches())] == [2, 5.0, 6.0] and left.get_position().y0 > right.get_position().y0", say: "The charts stand below each other, on 5 by 6 inches." }] } },
  mxMany: { file: "weekdays.py", files: waits, code: py`
import pandas as pd
import matplotlib.pyplot as plt

queue = pd.read_csv("queue.csv")
queue["weekday"] = pd.to_datetime(queue["day"]).dt.day_name()
names = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]

fig, axes = plt.subplots(2, 4, figsize=(9, 4.5), sharex=True, sharey=True)
for ax, name in zip(axes.flat, names):
    ax.scatter(queue["time"], queue["minutes"], s=3, color="lightgray")
    day = queue[queue["weekday"] == name]
    ax.scatter(day["time"], day["minutes"], s=6, color="tab:orange")
    ax.set_title(name, fontsize=10)
axes.flat[7].set_visible(False)
fig.supylabel("Minutes")
plt.show()

print(axes.size - len(names))
`, guess: { q: "The grid has 2 rows and 4 columns, and a week has 7 days. How many places stay empty?", answer: "1", ok: ["one"], why: "2 · 4 − 7 = 1. The last place is hidden, so that no empty frame confuses the reader." },
    move: { text: "The owner only needs the workdays. Draw Monday to Friday, and hide the last three places.", hint: "zip stops at the shorter list: names[:5]. Then hide the rest with a loop: for ax in axes.flat[5:]: ax.set_visible(False)", swap: ["axes.flat[7].set_visible(False)", "for ax in axes.flat[5:]:\n    ax.set_visible(False)"], tests: [{ call: "[a.get_visible() for a in axes.flat] == [True] * 5 + [False] * 3", say: "Five charts are visible, and three places are hidden." }] } },
  mxFront: { file: "front.py", files: { ...charts, ...waits }, code: py`
import pandas as pd
import matplotlib.pyplot as plt
from charts import dots, violins, helpers

queue = pd.read_csv("queue.csv")
weekday = pd.to_datetime(queue["day"]).dt.dayofweek < 5
rush = weekday & queue["time"].between(7.5, 8, inclusive="left")

fig, axes = plt.subplot_mosaic([["dots", "dots"], ["violins", "helpers"]], figsize=(8, 6.5), height_ratios=[3, 2])
dots(axes["dots"], queue)
axes["dots"].set_title("Four weeks at the Station: each dot is a measured customer", loc="left")
violins(axes["violins"], {"7:30 to 8": queue.loc[rush, "minutes"], "Other times": queue.loc[~rush, "minutes"]})
axes["violins"].set_title("Two kinds of waiting", loc="left")
helpers(axes["helpers"])
axes["helpers"].set_title("What a second helper changes", loc="left")
fig.suptitle("The queue at the Station has a time: half past seven", fontsize=14)
plt.show()

print(len(fig.axes))
`, move: { text: "In a meeting, people say “look at chart B”. So charts on a page get letters. Write a bold `A`, `B` and `C` in front of the three titles, as a text at the left edge above each chart.", hint: "Go through zip(\"ABC\", axes.values()), and use ax.text(-0.06, 1.05, letter, transform=ax.transAxes, fontweight=\"bold\"). With transAxes, 0 and 1 are the edges of the chart.", swap: ["fig.suptitle(", "for letter, ax in zip(\"ABC\", axes.values()):\n    ax.text(-0.06, 1.05, letter, transform=ax.transAxes, fontweight=\"bold\")\nfig.suptitle("], tests: [{ call: "[[t.get_text() for t in a.texts if t.get_transform() == a.transAxes] for a in axes.values()] == [['A'], ['B'], ['C']]", say: "The three charts have the letters A, B and C." }] } },
  mxExport: { file: "export.py", code: py`
import os
import matplotlib.pyplot as plt

fig, ax = plt.subplots(figsize=(4, 3))
ax.plot([6, 7, 8, 9], [2.8, 3.1, 3.2, 2.7])

fig.savefig("page.png", dpi=100)
fig.savefig("large.png", dpi=300)
fig.savefig("page.pdf")
fig.savefig("page.svg")

print(plt.imread("page.png").shape)
print(plt.imread("large.png").shape)
print(open("page.svg").read(5))
print(os.path.getsize("large.png") > os.path.getsize("page.png"))
`, guess: { q: "The page is 4 inches wide and 3 high. With 300 dots per inch, how many pixels wide is large.png?", answer: "1200", ok: ["(900, 1200, 4)"], why: "4 · 300 = 1200. The array says (900, 1200, 4): rows, columns, and four numbers for the color of each pixel." },
    move: { text: "Save it once more as `bare.png`, with 100 dpi and a background that can be seen through. Then print the last number of its first pixel: 0 means transparent.", hint: "fig.savefig(\"bare.png\", dpi=100, transparent=True), then print(plt.imread(\"bare.png\")[0, 0, 3])", add: "fig.savefig(\"bare.png\", dpi=100, transparent=True)\nprint(plt.imread(\"bare.png\")[0, 0, 3])", tests: [last("0.0")] } },
  mxTrial: { file: "trial.py", files: { ...charts, ...waits, "trial.csv": trial }, code: py`
import pandas as pd
import matplotlib.pyplot as plt
from charts import dots

before, after = pd.read_csv("queue.csv"), pd.read_csv("trial.csv")

fig, axes = plt.subplots(1, 2, figsize=(8, 3.5), sharey=True)
for ax, table, title in zip(axes, [before, after], ["October: one helper", "The trial: two helpers"]):
    dots(ax, table)
    ax.set_title(title)
plt.show()

print(round(before["minutes"].mean(), 1), round(after["minutes"].mean(), 1))
print((after["minutes"] > 10).sum())
`, guess: { q: "In the four weeks of the first file, 163 people waited longer than 10 minutes. How many were there in the two weeks with a second helper, for half an hour a day?", answer: "0", ok: ["none", "nobody", "zero"], why: "Nobody. The hump at 12 minutes has disappeared, and the rest looks as before." },
    move: { text: "The council wants a single number: print the longest wait of the trial.", hint: "print(after[\"minutes\"].max())", add: "print(after[\"minutes\"].max())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(after['minutes'].max())", say: "The longest wait of the trial is shown." }] } },
}), ...tasks };
