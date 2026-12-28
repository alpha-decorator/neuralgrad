/** Every code sample of the NumPy Deep dive, checked by `npm run check-code -- numpy-deep`. The exercises are in numpy-deep-tasks.ts.
    film.npy is made by `film` in public/py/harness.py. Don’t write anywhere in the text what it shows. */
import type { Snippet, Test } from "./python-code.ts";
import { tasks } from "./numpy-deep-tasks.ts";
import { stream } from "./signal.ts";

const py = (s: TemplateStringsArray) => s.raw[0].trim();
const last = (want: string): Test => ({ call: "(output.splitlines() or [''])[-1].strip()", as: "the last line", want: JSON.stringify(want) });
type Move = { text: string; hint: string; tests: Test[]; add?: string; swap?: [from: string, to: string] };
type Raw = Omit<Snippet, "id" | "move" | "task"> & { move: Move };
/** What the tab of the file says. The program reads the real numbers. */
const film = { "film.npy": "This file holds an array: 40 pictures of 24 rows and 32 columns.\nIts numbers are stored as bytes and not as text, so there is\nnothing to read here. np.load(\"film.npy\") opens it.\n" };

const CLEAN = `def clean(film):
    """The film without the stars and the glow, as decimals."""
    quiet = film - np.median(film, axis=0)
    return quiet - np.median(quiet, axis=(1, 2), keepdims=True)`;
const FIND = `def find(quiet, limit=60):
    """The numbers of the pictures that contain something, and the places."""
    flat = quiet.reshape(len(quiet), -1)
    numbers = np.nonzero(flat.max(axis=1) > limit)[0]
    rows, columns = np.unravel_index(flat[numbers].argmax(axis=1), quiet.shape[1:])
    return numbers, np.stack([rows, columns], axis=1)`;
const PATH = `def path(numbers, places, total):
    """The place in every picture, from a line through the places that were found."""
    A = np.stack([numbers, np.ones(len(numbers))], axis=1)
    line = np.linalg.lstsq(A, places)[0]
    every = np.stack([np.arange(total), np.ones(total)], axis=1)
    return (every @ line).round().astype(int)`;
const COLLECT = `def collect(quiet, places, k=4):
    """One small window around the place in each picture."""
    n = np.arange(len(quiet))[:, None, None]
    step = np.arange(-k, k + 1)
    rows = places[:, 0][:, None, None] + step[:, None]
    columns = places[:, 1][:, None, None] + step
    return quiet[n, rows, columns]`;
const READ = `def read(light, limit):
    """Light above the limit is a 1. Every 8 bits are one letter."""
    codes = np.packbits(light > limit)
    return bytes(codes).decode("ascii")`;
const night = (...parts: string[]) => ({ ...film, "night.py": `import numpy as np\n\n${parts.join("\n\n")}\n` });

const raw: Record<string, Raw> = {
  /* Many dimensions */
  ndFilm: { file: "film.py", files: film, code: py`
import numpy as np
from viewer import show

film = np.load("film.npy")
print(film.shape)
print(film.dtype)
show(film[0])
show(film[1])
`, guess: { q: "The file holds 40 pictures, each with 24 rows and 32 columns. What will film.shape show?", answer: "(40, 24, 32)", ok: ["40, 24, 32", "40,24,32"], why: "The pictures come first, then the rows, then the columns. film[0] is the first picture: a grid of 24 by 32." },
    move: { text: "Follow one single point through the whole night: row 5, column 8 of every picture. Print the shape of what you get.", hint: "A colon takes all the pictures: film[:, 5, 8]. Then .shape.", add: "print(film[:, 5, 8].shape)", tests: [last("(40,)")] } },
  ndMean: { file: "together.py", files: film, code: py`
import numpy as np
from viewer import show

film = np.load("film.npy")
sky = film.mean(axis=0)
print(sky.shape)
show(film[0])
show(sky)
`, guess: { q: "film has the shape (40, 24, 32). Axis 0 disappears. What will sky.shape show?", answer: "(24, 32)", ok: ["24, 32", "24,32"], why: "The 40 pictures became one: each point is now the mean of its 40 values. Compare the two pictures. The noise is nearly gone, and quiet stars appear." },
    move: { text: "Now the other way round: how bright was each picture as a whole? Work out one mean for each picture, and print its shape.", hint: "Rows and columns should disappear, and the pictures should stay: film.mean(axis=(1, 2)).", add: "print(film.mean(axis=(1, 2)).shape)", tests: [last("(40,)")] } },
  ndNone: { file: "column.py", code: py`
import numpy as np

row = np.array([1, 2, 3])
print(row.shape)
print(row[:, None].shape)
print(row[:, None])
`, guess: { q: "None in square brackets adds a dimension of size 1. What will row[:, None].shape show?", answer: "(3, 1)", ok: ["3, 1", "3,1"], why: "The colon keeps the three values as rows, and None adds a second dimension behind them. The flat row became a column." },
    move: { text: "Put the new dimension in front, and print the shape.", hint: "row[None, :] puts it first.", add: "print(row[None, :].shape)", tests: [last("(1, 3)")] } },
  ndRule: { file: "glow.py", files: film, code: py`
import numpy as np
from viewer import show

film = np.load("film.npy")
glow = np.median(film, axis=(1, 2), keepdims=True)
print(glow.shape)
even = film - glow
print(even.shape)
show(film[7])
show(even[7])
`, guess: { q: "One median for each of the 40 pictures, and keepdims=True. What will glow.shape show?", answer: "(40, 1, 1)", ok: ["40, 1, 1", "40,1,1"], why: "Rows and columns were summarized, and they stay as sizes of 1. NumPy stretches them, so every point of a picture loses the glow of this picture." },
    move: { text: "How much did the glow change during the night? Print the difference between the brightest and the darkest median.", hint: "glow.max() - glow.min()", add: "print(glow.max() - glow.min())", tests: [last("37.0")] } },
  ndTrap: { file: "trap.py", code: py`
import numpy as np

predictions = np.array([[10], [20], [30]])
answers = np.array([10, 20, 30])

errors = predictions - answers
print(errors.shape)
print((errors ** 2).mean())
`, guess: { q: "Every prediction is exactly right. But look at the shapes, (3, 1) and (3,). What will errors.shape show?", answer: "(3, 3)", ok: ["3, 3", "3,3"], why: "The column was stretched to the right, and the flat row downward. Every prediction met every answer, so a perfect model has an error of about 133, and nobody was warned." },
    move: { text: "Repair the subtraction, so that the last line shows 0.0.", hint: "Take the only column of the predictions: predictions[:, 0] has the shape (3,).", swap: ["predictions - answers", "predictions[:, 0] - answers"], tests: [last("0.0")] } },

  /* Memory and speed */
  ndBytes: { file: "bytes.py", code: py`
import numpy as np

a = np.arange(6, dtype=np.int16).reshape(2, 3)
print(a)
print(a.nbytes)
print(a.strides)
`, guess: { q: "One int16 takes 2 bytes, and a row has 3 of them. The strides are the jump to the next row, and the jump to the next column. What will the last line show?", answer: "(6, 2)", ok: ["6, 2", "6,2"], why: "The next column is the next number, 2 bytes away. The next row begins after three numbers, 6 bytes away." },
    move: { text: "Print the strides of the transpose. Which numbers do you expect?", hint: "a.T.strides", add: "print(a.T.strides)", tests: [last("(2, 6)")] } },
  ndLook: { file: "shared.py", code: py`
import numpy as np

a = np.arange(12).reshape(3, 4)
print(np.shares_memory(a, a[:, ::2]))
print(np.shares_memory(a, a.T))
print(np.shares_memory(a, a[a > 5]))
print(np.shares_memory(a, a[[0, 2]]))
`, guess: { q: "a[[0, 2]] takes the rows 0 and 2 with a list of positions. Does the result share its memory with a, True or False?", answer: "False", ok: ["no"], why: "For a list, there needn’t be a regular jump from one position to the next. So NumPy can’t describe the result with strides, and it copies the numbers." },
    move: { text: "And what about the slice a[0:3:2]? It takes the same two rows. Print whether it shares its memory with a.", hint: "np.shares_memory(a, a[0:3:2])", add: "print(np.shares_memory(a, a[0:3:2]))", tests: [last("True")] } },
  ndPlace: { file: "place.py", steps: true, code: py`
import numpy as np

def brighten(picture):
    picture += 10
    return picture

original = np.array([1, 2, 3])
result = brighten(original)
print(result)
print(original)
`, guess: { q: "The function was only asked for a brighter picture. What will the last line show?", answer: "[11 12 13]", ok: ["[11, 12, 13]", "11 12 13", "11, 12, 13"], why: "+= writes into the array that it was given, and this is the array of the caller. result and original are two names for the same array." },
    move: { text: "Change one line, so that the original stays as it was.", hint: "picture = picture + 10 makes a new array, and leaves the old one alone.", swap: ["picture += 10", "picture = picture + 10"], tests: [last("[1 2 3]")] } },
  ndWrap: { file: "wrap.py", code: py`
import numpy as np

first = np.array([10, 50], dtype=np.uint8)
second = np.array([12, 40], dtype=np.uint8)
print(first - second)
`, guess: { q: "uint8 holds whole numbers from 0 to 255. What will the program show for 10 − 12 and 50 − 40?", answer: "[254  10]", ok: ["[254 10]", "254 10", "[254, 10]", "254, 10"], why: "There is no −2 in uint8. Below 0, the counter goes on from the other end: 0, 255, 254. The point got slightly darker, and the result says that it got extremely bright." },
    move: { text: "Repair the last line, so that it shows −2 and 10.", hint: "Convert one of them to ordinary whole numbers first: first.astype(int) - second.", swap: ["print(first - second)", "print(first.astype(int) - second)"], tests: [last("[-2 10]")] } },
  ndFast: { file: "work.py", code: py`
import time
import numpy as np

a = np.arange(20000)
k = 1000

start = time.perf_counter()
slow = np.array([a[i:i + k].sum() for i in range(len(a) - k + 1)])
print(f"Adding every time: {(time.perf_counter() - start) * 1000:.1f} ms")

start = time.perf_counter()
total = np.concatenate([[0], np.cumsum(a)])
fast = total[k:] - total[:-k]
print(f"Adding once:       {(time.perf_counter() - start) * 1000:.1f} ms")
`, move: { text: "Never trust a fast program that you haven’t compared. Print whether all the values of `slow` and `fast` are equal.", hint: "(slow == fast).all()", add: "print((slow == fast).all())", tests: [last("True")] } },
  ndWindow: { file: "window.py", code: py`
import numpy as np
from numpy.lib.stride_tricks import sliding_window_view

row = np.array([1, 1, 9, 1, 2, 2])
windows = sliding_window_view(row, 3)
print(windows)
print(windows.shape)
`, guess: { q: "A window of 3 values slides along a row of 6. At how many places does it fit completely? Type the shape, (places, 3).", answer: "(4, 3)", ok: ["4, 3", "4,3", "4"], why: "The window can begin at the positions 0, 1, 2 and 3. In general, there are n − k + 1 places, here 6 − 3 + 1 = 4." },
    move: { text: "The 9 is a speck of dust. Print the median of each window.", hint: "np.median(windows, axis=1) gives one value for each window.", add: "print(np.median(windows, axis=1))", tests: [last("[1. 1. 2. 2.]")] } },

  /* Finding and counting */
  ndSpot: { file: "spot.py", code: py`
import numpy as np

sky = np.array([
    [12, 15, 11, 14],
    [13, 47, 90, 52],
    [10, 16, 41, 12],
])
print(sky.argmax())
row, column = np.unravel_index(sky.argmax(), sky.shape)
print(row, column)
`, guess: { q: "argmax counts through the grid as if it were one long row, beginning with 0. The largest value is 90. What will the first line show?", answer: "6", why: "The first row has the numbers 0 to 3, and the second begins with 4. So 90 stands at position 6. unravel_index turns 6 into row 1, column 2." },
    move: { text: "How many points are brighter than 40? np.argwhere(sky > 40) gives one row with the place of each. Print its shape.", hint: "print(np.argwhere(sky > 40).shape)", add: "print(np.argwhere(sky > 40).shape)", tests: [last("(4, 2)")] } },
  ndPick: { file: "pick.py", code: py`
import numpy as np

sky = np.array([
    [12, 15, 11, 14],
    [13, 47, 90, 52],
    [10, 16, 41, 12],
])
rows = np.array([0, 1, 2])
columns = np.array([1, 2, 0])
print(sky[rows, columns])
`, guess: { q: "The two lists are read in pairs: (0, 1), (1, 2), (2, 0). What will the program show?", answer: "[15 90 10]", ok: ["[15, 90, 10]", "15 90 10", "15, 90, 10"], why: "Three pairs give three values. It isn’t a block of 3 by 3: each row goes only with its own column." },
    move: { text: "Set exactly these three points to 0. Then print the sum of the whole grid.", hint: "The same lists also work on the left side of =: sky[rows, columns] = 0. Then print(sky.sum()).", add: "sky[rows, columns] = 0\nprint(sky.sum())", tests: [last("218")] } },
  ndOrder: { file: "order.py", code: py`
import numpy as np

names = np.array(["A", "B", "C", "D"])
light = np.array([47, 90, 52, 41])

order = np.argsort(light)
print(order)
print(names[order])
`, guess: { q: "argsort gives the positions that would sort the array, beginning with the smallest value. What will the first line show?", answer: "[3 0 2 1]", ok: ["[3, 0, 2, 1]", "3 0 2 1", "3, 0, 2, 1"], why: "The smallest value, 41, stands at position 3. Then comes 47 at position 0, and so on. The same order puts the names into the right place." },
    move: { text: "Print the names from the brightest to the darkest.", hint: "Sort the negative values: names[np.argsort(-light)].", add: "print(names[np.argsort(-light)])", tests: [last("['B' 'C' 'A' 'D']")] } },
  ndCount: { file: "count.py", code: py`
import numpy as np

kind = np.array([[0, 2, 2], [2, 1, 0]])
values, counts = np.unique(kind, return_counts=True)
print(values)
print(counts)
`, guess: { q: "values holds each value once, sorted: 0, 1, 2. What will counts show?", answer: "[2 1 3]", ok: ["[2, 1, 3]", "2 1 3", "2, 1, 3"], why: "The 0 occurs twice, the 1 once, and the 2 three times. The two arrays belong together, position by position." },
    move: { text: "Print the value that occurs most often. Use values, counts and argmax.", hint: "counts.argmax() is the position of the largest count. Use it as an index of values.", add: "print(values[counts.argmax()])", tests: [last("2")] } },
  ndHist: { file: "bins.py", code: py`
import numpy as np

light = np.array([12, 48, 50, 99, 130, 150])
counts, edges = np.histogram(light, bins=[0, 50, 100, 150])
print(counts)
print(edges)
`, guess: { q: "The bins are 0 to 50, 50 to 100, and 100 to 150. A value on an edge belongs to the bin that begins there. Only the last bin includes its end as well. What will counts show?", answer: "[2 2 2]", ok: ["[2, 2, 2]", "2 2 2", "2, 2, 2"], why: "12 and 48 are in the first bin. 50 opens the second one, together with 99. 130 is in the last, and so is 150, because the last bin includes its end." },
    move: { text: "histogram counts. np.digitize says, for each star, which class it belongs to. Print np.digitize(light, [50, 100]).", hint: "print(np.digitize(light, [50, 100]))", add: "print(np.digitize(light, [50, 100]))", tests: [last("[0 0 1 1 2 2]")] } },
  ndTrack: { file: "search.py", files: film, code: py`
import numpy as np

film = np.load("film.npy")
quiet = film - np.median(film, axis=0)
quiet = quiet - np.median(quiet, axis=(1, 2), keepdims=True)

flat = quiet.reshape(40, -1)
highest = flat.max(axis=1)
rows, columns = np.unravel_index(flat.argmax(axis=1), (24, 32))

for i in range(40):
    mark = ""
    if highest[i] > 60:
        mark = "  <--"
    print(f"{i:2}  row {rows[i]:2}  column {columns[i]:2}  {highest[i]:5.1f}{mark}")
`, move: { text: "Print how many pictures have a point above 60.", hint: "highest > 60 is a mask, and its sum counts the True.", add: "print((highest > 60).sum())", tests: [last("16")] } },

  /* Randomness and simulation */
  ndPhotons: { file: "photons.py", code: py`
import numpy as np

rng = np.random.default_rng(4)
light = rng.poisson(100, 10000)
print(light[:8])
print(round(light.mean()))
print(round(light.std()))
`, guess: { q: "On average, 100 particles of light arrive. For a Poisson distribution, the standard deviation is the square root of the average. What will the last line show?", answer: "10", why: "√100 = 10. So about 70 of 100 measurements lie between 90 and 110, although the lamp never changes." },
    move: { text: "Take a lamp that is four times as bright, 400. Print its rounded standard deviation. Does the noise also grow by four?", hint: "round(rng.poisson(400, 10000).std())", add: "print(round(rng.poisson(400, 10000).std()))", tests: [last("20")] } },
  ndDraw: { file: "draw.py", code: py`
import numpy as np

rng = np.random.default_rng(4)
stars = np.array([1, 2, 3, 4, 5])

print(rng.choice(stars, size=5))
print(np.sort(rng.choice(stars, size=5, replace=False)))
`, guess: { q: "The second line draws 5 of 5 stars without putting any back, and then sorts them. What will it show?", answer: "[1 2 3 4 5]", ok: ["[1, 2, 3, 4, 5]", "1 2 3 4 5", "1, 2, 3, 4, 5"], why: "Without putting back, each star can come only once. So all five are drawn, only in another order. In the first line, the 5 came three times, and the 1 and the 2 are missing." },
    move: { text: "Draw three stars, but only from the stars 1 and 5. Use p: the probability of each star, 0.5 for the first and the last, and 0 for the others. Print the largest value of 1000 such draws.", hint: "rng.choice(stars, size=1000, p=[0.5, 0, 0, 0, 0.5]).max()", add: "print(rng.choice(stars, size=1000, p=[0.5, 0, 0, 0, 0.5]).max())", tests: [last("5"), { call: "'p=' in source.replace(' ', '')", say: "The probabilities are given with p." }] } },
  ndRoot: { file: "root.py", code: py`
import numpy as np

rng = np.random.default_rng(4)
noise = rng.normal(0, 12, (20000, 16))

print(noise[:, 0].std().round(1))
print(noise.mean(axis=1).std().round(1))
`, guess: { q: "Each row holds 16 noisy measurements with a standard deviation of 12. The last line takes the mean of each row. How large is the noise of these means?", answer: "3.0", ok: ["3"], why: "12 / √16 = 12 / 4 = 3. High and low errors cancel each other out, but never completely." },
    move: { text: "How many measurements bring the noise down to 1.5? Change the 16.", hint: "Half the noise needs four times the data: 64.", swap: ["(20000, 16)", "(20000, 64)"], tests: [last("1.5")] } },
  ndLuck: { file: "luck.py", code: py`
import numpy as np

rng = np.random.default_rng(4)
nights = rng.normal(0, 12, (5000, 768))    # 768 = 24 rows x 32 columns
highest = nights.max(axis=1)

print(round(highest.mean()))
print((highest > 60).sum())
`, guess: { q: "5000 empty pictures, with nothing but noise. 60 is five standard deviations. In how many of them does any point reach 60? Type your estimate.", answer: "1", ok: ["0", "2", "3", "none", "zero", "one"], why: "Among 768 points, the highest one lies at about 38 by pure chance. But 60 came up only once in 5000 empty pictures. In your film, it happened in 16 of 40." },
    move: { text: "Which height does an empty picture exceed only once in a hundred times? Print the 99th percentile of `highest`, rounded to a whole number.", hint: "round(np.percentile(highest, 99))", add: "print(round(np.percentile(highest, 99)))", tests: [last("50")] } },
  ndBoot: { file: "bootstrap.py", code: py`
import numpy as np

light = np.array([101, 87, 98, 89, 80, 86, 70, 77])
print(light.mean())

rng = np.random.default_rng(4)
picks = rng.integers(0, 8, (10000, 8))
means = light[picks].mean(axis=1)
print(means.shape)
print(np.percentile(means, [2.5, 97.5]).round())
`, guess: { q: "picks holds 10000 rows with 8 positions each. What will means.shape show?", answer: "(10000,)", ok: ["10000", "(10000)"], why: "light[picks] has the shape (10000, 8): ten thousand samples of eight values. The mean over axis 1 leaves one number for each sample." },
    move: { text: "How much do the means vary? Print their standard deviation, rounded to one decimal.", hint: "means.std().round(1)", add: "print(means.std().round(1))", tests: [last("3.4")] } },
  ndSeeds: { file: "seeds.py", code: py`
import numpy as np

def noise(rng):
    return rng.integers(0, 100, 4)

rng = np.random.default_rng(7)
first = noise(rng)
second = noise(rng)
print((first == second).all())
`, guess: { q: "Both calls use the same generator, made with the seed 7. Are first and second equal, True or False?", answer: "False", ok: ["no"], why: "The seed only decides where the generator begins. After each call, it goes on from where it stopped. That is what you want: the second picture shouldn’t get the same noise as the first." },
    move: { text: "Make two generators with the same seed, call noise once with each, and print whether the results are equal.", hint: "a = noise(np.random.default_rng(7)), then b in the same way, and print((a == b).all()).", add: "a = noise(np.random.default_rng(7))\nb = noise(np.random.default_rng(7))\nprint((a == b).all())", tests: [last("True")] } },

  /* Linear algebra */
  ndProduct: { file: "product.py", code: py`
import numpy as np

pile = np.ones((40, 24, 32))
weights = np.ones((32, 5))
print((pile @ weights).shape)
`, guess: { q: "The last two dimensions of the pile, (24, 32), meet (32, 5). The 40 is only a pile. What will the shape be?", answer: "(40, 24, 5)", ok: ["40, 24, 5", "40,24,5"], why: "The two 32 are equal, and they disappear. 24 and 5 stay. This happens for each of the 40 pictures, so the 40 stays in front." },
    move: { text: "Multiply the pile by a flat vector of 32 ones, and print the shape.", hint: "print((pile @ np.ones(32)).shape)", add: "print((pile @ np.ones(32)).shape)", tests: [last("(40, 24)")] } },
  ndLetters: { file: "letters.py", code: py`
import numpy as np

A = np.array([[1, 2, 3], [4, 5, 6]])
B = np.array([[1, 0], [0, 1], [1, 1]])

print(np.einsum("ij,jk->ik", A, B))
print(np.einsum("ij->j", A))
`, guess: { q: "In A, the letter i counts the rows, and j the columns. After the arrow, the i is missing, so it is added up. What will the last line show?", answer: "[5 7 9]", ok: ["[5, 7, 9]", "5 7 9", "5, 7, 9"], why: "The rows were added up, and one number stayed for each column. It is A.sum(axis=0), written with letters." },
    move: { text: "Print the sum of all the numbers in A, with einsum. No letter stays.", hint: "Leave the right side of the arrow empty: \"ij->\".", add: "print(np.einsum(\"ij->\", A))", tests: [last("21")] } },
  ndLamps: { file: "lamps.py", code: py`
import numpy as np

A = np.array([[10, 1], [30, 1]])
shown = np.array([25, 65])
x = np.linalg.solve(A, shown)
print(x.round(2))
`, guess: { q: "A lamp of 10 shows 25, and a lamp of 30 shows 65. The camera multiplies the light by a gain, and adds an offset. What are the gain and the offset? Type them as [gain offset].", answer: "[2. 5.]", ok: ["[2 5]", "2 5", "[2, 5]", "2, 5", "[2., 5.]"], why: "20 more light shows 40 more, so the gain is 40 / 20 = 2. And 2 · 10 = 20, so 5 were added." },
    move: { text: "Check the result: multiply A by x, and print the product, rounded to two decimals. It should be what the camera showed.", hint: "print((A @ x).round(2))", add: "print((A @ x).round(2))", tests: [last("[25. 65.]")] } },
  ndFit: { file: "fit.py", code: py`
import numpy as np

t = np.array([0, 1, 2, 3])
place = np.array([1, 2, 2, 3])

A = np.stack([t, np.ones(4)], axis=1)
print(A.shape)
line = np.linalg.lstsq(A, place)[0]
print(line.round(2))
`, guess: { q: "A has one row for each measurement, and one column for each unknown: the slope and the start. What will A.shape show?", answer: "(4, 2)", ok: ["4, 2", "4,2"], why: "Four measurements and two unknowns. No line goes through all four points, so lstsq finds the one that comes closest: 0.6 · t + 1.1." },
    move: { text: "Where will it be at t = 10? Print the prediction, rounded to one decimal.", hint: "A new row for t = 10 is np.array([10, 1]). Multiply it by line.", add: "print((np.array([10, 1]) @ line).round(1))", tests: [last("7.1")] } },
  ndCloud: { file: "cloud.py", code: py`
import numpy as np

points = np.array([[2, 1], [1, 2], [-2, -1], [-1, -2]])
C = np.cov(points, rowvar=False)
print(C.round(2))

values, vectors = np.linalg.eigh(C)
print(values.round(2))
print((values[-1] / values.sum()).round(2))
`, guess: { q: "The two eigenvalues are 0.67 and 6. The last line divides the larger one by their sum. What will it show, rounded to one decimal?", answer: "0.9", ok: [".9", "90%", "0.90"], why: "6 / 6.67 = 0.9. So 90 percent of the variance lies along one direction, and only 10 percent across it." },
    move: { text: "Which way does the cloud point? Take the last column of `vectors`, and print its second value divided by its first, rounded to one decimal.", hint: "v = vectors[:, -1], then print((v[1] / v[0]).round(1)).", add: "v = vectors[:, -1]\nprint((v[1] / v[0]).round(1))", tests: [last("1.0")] } },
  ndLayers: { file: "layers.py", files: { "stream.csv": stream }, code: py`
import numpy as np
from viewer import show

stream = np.loadtxt("stream.csv", delimiter=",", dtype=int)
picture = stream.reshape(3, 36, 48)[0]

U, s, Vt = np.linalg.svd(picture, full_matrices=False)
k = 8
small = U[:, :k] * s[:k] @ Vt[:k]

print(picture.size)
print(k * (36 + 48 + 1))
show(picture)
show(small)
`, guess: { q: "The picture has 1728 numbers. One layer needs a column of 36 numbers, a row of 48, and one strength. How many numbers do 8 layers need?", answer: "680", why: "8 · (36 + 48 + 1) = 8 · 85 = 680, which is about 39 percent of 1728. Compare the pictures: you have to look closely to find a difference." },
    move: { text: "Try it with 2 layers. Change k, and look at the picture.", hint: "k = 2", swap: ["k = 8", "k = 2"], tests: [{ call: "output.splitlines()[-1].strip()", as: "the last line", want: "'170'" }] } },

  /* One program from start to end */
  ndClean: { file: "step1.py", files: film, code: `import numpy as np
from viewer import show

${CLEAN}

film = np.load("film.npy")
quiet = clean(film)
print(quiet.shape)
print(np.median(quiet[1]))
show(film[1])
show(quiet[1] * 2)`, guess: { q: "The function subtracts the median of each picture at the end. What is the median of quiet[1]? That is the second line of the output.", answer: "0.0", ok: ["0"], why: "If you subtract the median from every value, the new median is 0. This is a small test that the step did what it should." },
    move: { text: "Check that the original is untouched. Print film.dtype after the cleaning. If somebody had written into the film, it couldn’t hold decimals.", hint: "print(film.dtype)", add: "print(film.dtype)", tests: [last("uint8")] } },
  ndSeek: { file: "step2.py", files: night(CLEAN), code: `import numpy as np
from night import clean

${FIND}

film = np.load("film.npy")
numbers, places = find(clean(film))
print(numbers)
print(places.shape)
print(places[:4])`, guess: { q: "You have counted before: 16 pictures contain something. places has a row and a column for each. What will places.shape show?", answer: "(16, 2)", ok: ["16, 2", "16,2"], why: "One row for each picture that was found, with two numbers: its row and its column. Look at the first four places. They move downward and to the right." },
    move: { text: "What happens with a limit that is too low? Call find again with limit=30, and print how many pictures it finds now.", hint: "numbers, places = find(clean(film), limit=30), and then print(len(numbers)).", add: "numbers, places = find(clean(film), limit=30)\nprint(len(numbers))", tests: [last("40")] } },
  ndPath: { file: "step3.py", files: night(CLEAN, FIND), code: `import numpy as np
from night import clean, find

${PATH}

film = np.load("film.npy")
numbers, places = find(clean(film))
every = path(numbers, places, len(film))
print(every.shape)
print(every[:4])`, guess: { q: "The line gives a row and a column for all the 40 pictures. What will every.shape show?", answer: "(40, 2)", ok: ["40, 2", "40,2"], why: "You measured 16 places, and the line gives you 40. In the other 24 pictures, you now know where to look." },
    move: { text: "How good is the line? Compare it with the places that were found: print the largest difference in any direction.", hint: "every[numbers] - places are the differences. np.abs(…).max() is the largest.", add: "print(np.abs(every[numbers] - places).max())", tests: [last("2")] } },
  ndCollect: { file: "step4.py", files: night(CLEAN, FIND, PATH), code: `import numpy as np
from viewer import show
from night import clean, find, path

${COLLECT}

film = np.load("film.npy")
quiet = clean(film)
places = path(*find(quiet), len(film))
windows = collect(quiet, places)
print(windows.shape)
show(windows[0] * 3)
show(windows.mean(axis=0) * 8)`, guess: { q: "k = 4 reaches 4 points in each direction, so a window has 9 rows and 9 columns. What will windows.shape show?", answer: "(40, 9, 9)", ok: ["40, 9, 9", "40,9,9"], why: "One window for each picture. The first drawing is a single window. The second is the mean of all 40, and something with a shape has appeared." },
    move: { text: "Is it always there? Take the light in the middle of each window, windows[:, 3:6, 2:7], and its mean for each picture. Draw it as a strip of 40 points, and print how many are above 12.", hint: "light = windows[:, 3:6, 2:7].mean(axis=(1, 2)), then show(light[None, :] * 8), then print((light > 12).sum()).", add: "light = windows[:, 3:6, 2:7].mean(axis=(1, 2))\nshow(light[None, :] * 8)\nprint((light > 12).sum())", tests: [last("16")] } },
  ndSay: { file: "step5.py", files: night(CLEAN, FIND, PATH, COLLECT, READ), code: py`
import numpy as np
from night import clean, find, path, collect, read

film = np.load("film.npy")
quiet = clean(film)
places = path(*find(quiet), len(film))
light = collect(quiet, places)[:, 3:6, 2:7].mean(axis=(1, 2))

print(light.round().astype(int).reshape(-1, 8))
print(read(light, 12))
`, move: { text: "Would another limit give another result? Print whether the text is the same with a limit of 18.", hint: "print(read(light, 18) == read(light, 12))", add: "print(read(light, 18) == read(light, 12))", tests: [last("True")] } },
};

const samples: Record<string, Snippet> = Object.fromEntries(Object.entries(raw).map(([id, { move: { add, swap, ...m }, ...s }]) => [id, { id, ...s, move: { ...m, solution: swap ? s.code.replace(swap[0], () => swap[1]) : `${s.code}\n\n${add}` } }]));
export const nd: Record<string, Snippet> = { ...samples, ...tasks };
