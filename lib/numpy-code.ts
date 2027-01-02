/** Every code sample of the NumPy lessons, checked by `npm run check-code`. The exercises are in numpy-tasks.ts. */
import type { Snippet, Test } from "./python-code.ts";
import { tasks } from "./numpy-tasks.ts";
import { signal, stream } from "./signal.ts";

const py = (s: TemplateStringsArray) => s.raw[0].trim();
const last = (want: string): Test => ({ call: "(output.splitlines() or [''])[-1].strip()", as: "the last line", want: `'${want}'` });
type Move = { text: string; hint: string; tests: Test[]; add?: string; swap?: [from: string, to: string] };
type Raw = Omit<Snippet, "id" | "move" | "task"> & { move: Move };

const raw: Record<string, Raw> = {
  /* Arrays */
  npFirst: { file: "receive.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
print(type(signal))
print(signal.shape)
show(signal)
`, guess: { q: "The file has 36 lines, with 48 numbers in each. What will signal.shape show?", answer: "(36, 48)", ok: ["36, 48", "36,48"], why: "The shape is a tuple with the rows first and the columns second. And that dark rectangle is the picture. Something is in there." },
    move: { text: "How many numbers have arrived in all? Let NumPy tell you: print `signal.size`.", hint: "Add one line at the end: print(signal.size)", add: "print(signal.size)", tests: [last("1728")] } },
  npLists: { file: "double.py", code: py`
import numpy as np

row = [12, 15, 11]
shades = np.array(row)

print(row * 2)
print(shades * 2)
`, guess: { q: "row is a Python list. What will row * 2 show?", answer: "[12, 15, 11, 12, 15, 11]", why: "A list is a container for anything, so * 2 repeats it. An array is made for numbers, so * 2 doubles each one." },
    move: { text: "Make every shade brighter by 10, and print the result. Use the array, and no loop.", hint: "print(shades + 10)", add: "print(shades + 10)", tests: [last("[22 25 21]")] } },
  npSpeed: { file: "race.py", code: py`
import time
import numpy as np

numbers = list(range(300000))
array = np.array(numbers)

start = time.perf_counter()
doubled = [n * 2 for n in numbers]
print(f"Loop:  {(time.perf_counter() - start) * 1000:.1f} ms")

start = time.perf_counter()
doubled = array * 2
print(f"NumPy: {(time.perf_counter() - start) * 1000:.1f} ms")
`, move: { text: "Check that the fast answer is right as well: print the largest value in `doubled`.", hint: "Arrays have a method for it: doubled.max()", add: "print(doubled.max())", tests: [last("599998")] } },
  npMake: { file: "make.py", code: py`
import numpy as np

print(np.zeros(4))
print(np.full((2, 3), 63))
print(np.linspace(0, 1, 5))
print(np.arange(0, 20, 5))
`, guess: { q: "What will np.arange(0, 20, 5) show?", answer: "[ 0  5 10 15]", ok: ["[0, 5, 10, 15]", "0 5 10 15", "0, 5, 10, 15"], why: "It works like Python’s range: it starts at 0, takes steps of 5, and stops before 20." },
    move: { text: "Print 6 evenly spaced numbers from 0 to 10, with both ends included.", hint: "np.linspace(start, stop, count) includes the end.", add: "print(np.linspace(0, 10, 6))", tests: [last("[ 0.  2.  4.  6.  8. 10.]")] } },
  npTypes: { file: "types.py", code: py`
import numpy as np

shades = np.array([10, 40, 63], dtype=np.uint8)
print(shades.dtype)
print(shades * 4)
print(shades * 5)
`, guess: { q: "uint8 can hold whole numbers from 0 to 255. What will the last line show?", answer: "[ 50 200  59]", ok: ["[50, 200, 59]", "50 200 59", "50, 200, 59"], why: "63 times 5 is 315, which doesn’t fit. The counter starts again at 0, and 315 − 256 = 59. The brightest shade became one of the darkest, and no error told you." },
    move: { text: "Repair the last line, so that it shows 315. Convert the array to ordinary whole numbers before you multiply.", hint: "shades.astype(int) gives a new array with a larger type.", swap: ["print(shades * 5)", "print(shades.astype(int) * 5)"], tests: [last("[ 50 200 315]")] } },

  /* Selecting */
  npPick: { file: "pick.py", code: py`
import numpy as np

part = np.array([
    [0, 12, 30, 41],
    [2, 15, 33, 40],
    [1, 11, 29, 38],
])
print(part[1, 2])
print(part[1])
print(part[:, 2])
`, guess: { q: "What will part[:, 2] show?", answer: "[30 33 29]", ok: ["[30, 33, 29]", "30 33 29", "30, 33, 29"], why: "The colon means every row, and 2 is the third column. So you get one number from each row." },
    move: { text: "Print the number in the last row and the last column. Count from the end.", hint: "-1 is the last position, for rows and for columns: part[-1, -1]", add: "print(part[-1, -1])", tests: [last("38")] } },
  npCrop: { file: "crop.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
middle = signal[6:28, 14:40]
print(middle.shape)
show(signal * 4)
show(middle * 4)
`, guess: { q: "What will middle.shape show?", answer: "(22, 26)", ok: ["22, 26"], why: "From 6 up to but not including 28 are 22 rows, and from 14 up to 40 are 26 columns." },
    move: { text: "Something small is in the upper right corner. Cut out rows 3 to 11 and columns 38 to 46, with both ends included. Show it, and print its shape.", hint: "The end isn’t included in a slice, so it is one more: signal[3:12, 38:47].", add: "corner = signal[3:12, 38:47]\nshow(corner * 4)\nprint(corner.shape)", tests: [last("(9, 9)"), { call: "'show(corner' in source or source.count('show(') > 3 - 1", say: "The corner is shown." }] } },
  npMask: { file: "lost.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
lost = signal == -1
print(lost[0, :8])
print(lost.shape)
print(lost.sum())
show(lost * 255)
`, guess: { q: "lost holds True where a number is −1. What is its shape?", answer: "(36, 48)", ok: ["36, 48", "the same"], why: "A comparison is made for each value, so the result has the shape of the array. True counts as 1, so the sum is the number of lost values." },
    move: { text: "What percentage of the signal was lost? Print it.", hint: "The mean of a mask is the share of True. Multiply it by 100.", add: "print(lost.mean() * 100)", tests: [{ call: "round(float(output.split()[-1]), 3)", as: "the last number", want: "3.704" }] } },
  npWhere: { file: "repair.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
left = np.roll(signal, 1, axis=1)    # everything one place to the right
clean = np.where(signal == -1, left, signal)

print((signal == -1).sum())
print((clean == -1).sum())
show(signal * 4)
show(clean * 4)
`, move: { text: "A gap stays open if its left neighbor was lost as well. Do the same repair once more, this time on `clean`, and print how many gaps are left.", hint: "Repeat the two lines with clean instead of signal: left = np.roll(clean, 1, axis=1), and so on.", add: "left = np.roll(clean, 1, axis=1)\nclean = np.where(clean == -1, left, clean)\nprint((clean == -1).sum())", tests: [last("0")] } },
  npView: { file: "view.py", steps: true, code: py`
import numpy as np

shades = np.array([12, 15, 11, 14])
first = shades[:2]
first[0] = 99

print(shades)
`, guess: { q: "Only first was changed. What will shades show?", answer: "[99 15 11 14]", ok: ["[99, 15, 11, 14]", "99 15 11 14"], why: "A slice of an array isn’t a copy. It is a view: a window onto the same numbers. With a Python list, shades would have stayed as it was." },
    move: { text: "Change one line, so that `shades` stays as it was.", hint: "Add .copy() to the slice.", swap: ["shades[:2]", "shades[:2].copy()"], tests: [last("[12 15 11 14]")] } },

  /* Math */
  npBright: { file: "bright.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
signal[signal == -1] = 0

bright = signal / signal.max() * 255
print(signal.max(), bright.max())
print(bright.dtype)
show(bright)
`, guess: { q: "The signal holds whole numbers. What will bright.dtype show?", answer: "float64", ok: ["float"], why: "Dividing with / gives decimals, just as in Python. So the result is an array of floats, with 64 bits for each number." },
    move: { text: "Make a negative: dark becomes bright, and bright becomes dark. Show it, and print its smallest value.", hint: "255 - bright turns every shade around.", add: "negative = 255 - bright\nshow(negative)\nprint(negative.min())", tests: [last("0.0")] } },
  npSummary: { file: "summary.py", code: py`
import numpy as np

shades = np.array([12, 15, 11, 14, 63])
print(shades.mean())
print(np.median(shades))
print(shades.std().round(1))
print(shades.argmax())
`, guess: { q: "argmax is short for “argument of the maximum”. What will the last line show?", answer: "4", why: "The largest value is 63, and it is at position 4. max gives the value, and argmax gives its place." },
    move: { text: "One bright star pulls the mean up. Print the mean of all the shades except the last.", hint: "Leave the last one out with a slice: shades[:-1].", add: "print(shades[:-1].mean())", tests: [last("13.0")] } },
  npAxis: { file: "axis.py", code: py`
import numpy as np

part = np.array([
    [1, 2, 3],
    [4, 5, 6],
])
print(part.sum())
print(part.sum(axis=1))
print(part.sum(axis=0))
`, guess: { q: "What will part.sum(axis=0) show?", answer: "[5 7 9]", ok: ["[5, 7, 9]", "5 7 9", "5, 7, 9"], why: "Axis 0 is the rows. It disappears: the rows are added together, and one number stays for each column." },
    move: { text: "Print the largest value of each row.", hint: "max takes an axis too. The columns should disappear, so it is axis=1.", add: "print(part.max(axis=1))", tests: [last("[3 6]")] } },
  npDark: { file: "drift.py", files: { "signal.csv": signal }, code: py`
import numpy as np
from viewer import show

signal = np.loadtxt("signal.csv", delimiter=",", dtype=int)
signal[signal == -1] = 0

drift = signal[:, 0].reshape(36, 1)    # the first column is empty sky
print(signal.shape, drift.shape)
print((signal - drift).shape)
show(signal * 5)
show((signal - drift) * 5)
`, guess: { q: "A grid of (36, 48) minus a column of (36, 1). What is the shape of the result?", answer: "(36, 48)", ok: ["36, 48"], why: "NumPy stretches the column over all 48 columns, so each line loses its own drift. A few lines are still wrong. Look for them, because you will repair them at the end of this lesson." },
    move: { text: "How strong is the drift? Print the largest value in `drift`.", hint: "drift.max()", add: "print(drift.max())", tests: [last("12")] } },

  /* Reshaping */
  npStream: { file: "stream.py", files: { "stream.csv": stream }, code: py`
import numpy as np
from viewer import show

stream = np.loadtxt("stream.csv", delimiter=",", dtype=int)
print(stream.shape)

planes = stream.reshape(3, 36, 48)
print(planes.shape)
print(planes[0].shape)
show(planes[0])
`, guess: { q: "Three planes of 36 lines and 48 columns arrive as one long row. What will stream.shape show?", answer: "(5184,)", ok: ["5184", "(5184)"], why: "3 × 36 × 48 = 5184. A single dimension is written with a comma, because Python writes a tuple with one item like that." },
    move: { text: "Which color is strongest overall? Print the mean of each plane, in one line of code.", hint: "Rows and columns should both disappear: planes.mean(axis=(1, 2))", add: "print(planes.mean(axis=(1, 2)))", tests: [{ call: "[round(float(v)) for v in output.splitlines()[-1].strip(' []').split()]", as: "the means, rounded", want: "[40, 30, 22]" }] } },
  npColor: { file: "color.py", files: { "stream.csv": stream }, code: py`
import numpy as np
from viewer import show

stream = np.loadtxt("stream.csv", delimiter=",", dtype=int)
planes = stream.reshape(3, 36, 48)

wrong = planes.reshape(36, 48, 3)
right = planes.transpose(1, 2, 0)
print(wrong.shape == right.shape)
show(wrong)
show(right)
`, guess: { q: "One of the two is wrong. Will their shapes be equal, True or False?", answer: "True", ok: ["yes"], why: "Both are (36, 48, 3), and only one is a picture. reshape reads the numbers in the same order and cuts them elsewhere. transpose moves the dimensions themselves. A right shape doesn’t prove right data." },
    move: { text: "What if red and blue were swapped? Show the picture with its last dimension reversed, and print the color of the pixel in row 15, column 22.", hint: "right[:, :, ::-1] reverses only the colors.", add: "swapped = right[:, :, ::-1]\nshow(swapped)\nprint(swapped[15, 22])", tests: [last("[ 80 145 235]")] } },
  npStack: { file: "join.py", code: py`
import numpy as np

first = np.array([12, 15, 11])
second = np.array([20, 24, 19])

print(np.concatenate([first, second]))
print(np.stack([first, second]))
print(np.stack([first, second]).shape)
`, guess: { q: "What will the last line show?", answer: "(2, 3)", ok: ["2, 3"], why: "stack makes a new dimension, so two rows of three become a grid. concatenate only makes the row longer." },
    move: { text: "The same line was received twice. Average the two, position by position, and print the result.", hint: "Stack them, and take the mean over axis 0.", add: "print(np.stack([first, second]).mean(axis=0))", tests: [last("[16.  19.5 15. ]")] } },
  npBatch: { file: "batch.py", code: py`
import numpy as np

batch = np.zeros((10, 36, 48))
flat = batch.reshape(10, -1)
print(flat.shape)
`, guess: { q: "What will the shape be?", answer: "(10, 1728)", ok: ["10, 1728"], why: "The 10 is fixed, so NumPy works out the other size: 36 × 48 = 1728. Each picture is now one row." },
    move: { text: "A layer with 5 outputs has weights of the shape (1728, 5). Make them with np.ones, multiply `flat @ weights`, and print the shape of the result.", hint: "weights = np.ones((1728, 5)). The inner sizes must match, and they disappear.", add: "weights = np.ones((1728, 5))\nprint((flat @ weights).shape)", tests: [last("(10, 5)")] } },
  npShuffle: { file: "shuffle.py", code: py`
import numpy as np

pictures = np.array([[10, 11], [20, 21], [30, 31], [40, 41]])
answers = np.array([1, 2, 3, 4])

rng = np.random.default_rng(7)
order = rng.permutation(len(pictures))
print(order)
print(answers[order])

again = np.random.default_rng(7).permutation(len(pictures))
print((order == again).all())
`, guess: { q: "order and again are made by two generators with the same seed, 7. Are they equal? Guess the last line, True or False.", answer: "True", ok: ["yes"], why: "The seed decides everything that follows. With another seed, or with none, the order would most likely be a different one." },
    move: { text: "Every small picture belongs to one answer: [10, 11] to 1, [20, 21] to 2, and so on. Put `pictures` into the same order as the answers, and print them.", hint: "It works like the answers: print(pictures[order])", add: "print(pictures[order])", tests: [{ call: "output.rstrip().endswith(str(pictures[order]))", say: "The pictures are shown in the same order as their answers." }] } },
};

const samples: Record<string, Snippet> = Object.fromEntries(Object.entries(raw).map(([id, { move: { add, swap, ...m }, ...s }]) => [id, { id, ...s, move: { ...m, solution: swap ? s.code.replace(swap[0], () => swap[1]) : `${s.code}\n\n${add}` } }]));
export const np: Record<string, Snippet> = { ...samples, ...tasks };

/** The program of the home page. Its numbers are those of lib/spiral.ts, which the picture above it uses. */
np.homeNet = { id: "homeNet", file: "network.py", code: py`
import numpy as np

rng = np.random.default_rng(1)
t = np.linspace(0.6, 7, 70)
arm = np.c_[t * np.cos(t), t * np.sin(t)] / 7
X = np.r_[arm, -arm] + rng.normal(0, 0.04, (140, 2))  # two spirals
y = np.repeat([0, 1], 70)                             # 0 is blue, 1 is orange

W, b = rng.normal(0, 1.5, (2, 16)), np.zeros(16)      # the 16 hidden neurons
v, c = rng.normal(0, 1, 16), 0.0                      # the output neuron
rate = 2.0

for step in range(1, 1501):
    # Forward: from a point to the chance of orange
    H = np.tanh(X @ W + b)
    p = 1 / (1 + np.exp(-(H @ v + c)))

    # Backward: the chain rule, from the error to every weight
    error = (p - y) / len(y)
    back = np.outer(error, v) * (1 - H ** 2)
    v, c = v - rate * H.T @ error, c - rate * error.sum()
    W, b = W - rate * X.T @ back, b - rate * back.sum(axis=0)

    if step in (1, 100, 500, 1500):
        loss = -np.log(np.where(y == 1, p, 1 - p)).mean()
        print(f"step {step:4}  loss {loss:.3f}  right {np.mean((p > 0.5) == y):.0%}")
` };
