/** The practice set of the Python Deep dive: eight problems for each level. Built like the exercises in python-deep-tasks.ts. */
import { py } from "./lab.ts";
import type { Raw } from "./python-deep-tasks.ts";

export const practice: Record<string, Raw> = {
  /* Moderate */
  pdUndo: { file: "undo.py", title: "Undo the last word", level: "Moderate", text: "Write a class `Note` for the notes on the board. `write(text)` adds text at the end. `undo()` takes back the last `write`, and does nothing if there is none. The attribute `text` always holds the whole note.", hint: "Before each write, put the old text into a list self.before. undo takes the last one out again with pop().",
    start: py`
class Note:
    # your code here
    pass`, answer: py`
class Note:
    def __init__(self):
        self.text = ""
        self.before = []

    def write(self, text):
        self.before.append(self.text)
        self.text = self.text + text

    def undo(self):
        if self.before:
            self.text = self.before.pop()`, show: py`
note = Note()
note.write("Open ")
note.write("until 9")
note.undo()
note.write("until 8")
print(note.text)`,
    cases: ["n = Note()\nn.write('Open ')\nn.write('until 9')\nn.undo()\nn.write('until 8')\nn.text", "Note().text", "n = Note()\nn.undo()\nn.text", "n = Note()\nn.write('a')\nn.write('b')\nn.write('c')\nn.undo()\nn.undo()\nn.text", "n = Note()\nn.write('a')\nn.undo()\nn.undo()\nn.text", "a = Note()\nb = Note()\na.write('x')\nb.undo()\nb.text", "n = Note()\nn.write('ab')\nn.write('')\nn.undo()\nn.text", "n = Note()\nn.write('a')\nn.undo()\nn.write('b')\nn.write('c')\nn.undo()\nn.text"],
    slips: [["self.before.pop()", "self.before.pop(0)", "Your undo goes back to the oldest text. The last one that went in has to come out first."], ["        if self.before:\n            self.text = self.before.pop()", "        self.text = self.before.pop()", "With nothing to undo, pop stops with an IndexError. Check whether the list is empty."], ["self.before.pop()", "self.before[-1]", "You read the old text but leave it in the list. A second undo then gives the same text again."]] },
  pdAccount: { file: "accounts.py", title: "All or nothing", level: "Moderate", text: "Write a class `Account(owner, balance=0)`, whose attribute `balance` says how much money is there. It has a method `send(other, amount)`, which moves money to another account. If the amount isn’t above 0, or there isn’t enough money, raise a `ValueError`, and neither account may change.", hint: "Do both checks first, and move the money only after them. other is an Account as well, so other.balance can be changed in the same way as self.balance.",
    start: py`
class Account:
    # your code here
    pass`, answer: py`
class Account:
    def __init__(self, owner, balance=0):
        self.owner = owner
        self.balance = balance

    def send(self, other, amount):
        if amount <= 0:
            raise ValueError("the amount must be above 0")
        if amount > self.balance:
            raise ValueError("there is not enough money")
        self.balance = self.balance - amount
        other.balance = other.balance + amount`, show: py`
def after(first, second, amount):
    """Both balances after sending, and whether it was refused."""
    a, b = Account("Asha", first), Account("Ravi", second)
    refused = False
    try:
        a.send(b, amount)
    except ValueError:
        refused = True
    return a.balance, b.balance, refused

print(after(100, 20, 30))`,
    cases: ["after(100, 20, 30)", "after(10, 20, 30)", "after(50, 0, 50)", "Account('Asha').balance", "after(100, 0, -5)", "after(100, 0, 0)", "after(0, 0, 1)", "a = Account('A', 10)\nb = Account('B')\na.send(b, 4)\nb.send(a, 1)\n(a.balance, b.balance)"],
    slips: [["amount > self.balance", "amount >= self.balance", "Sending everything is allowed. Refuse only if the amount is larger than the balance."], ["amount <= 0", "amount < 0", "An amount of 0 slips through. It has to be above 0."], ["        if amount > self.balance:\n            raise ValueError(\"there is not enough money\")\n        self.balance = self.balance - amount", "        self.balance = self.balance - amount\n        if self.balance < 0:\n            raise ValueError(\"there is not enough money\")", "The error comes too late: the money has already left the first account. Check before you change anything."]] },
  pdMatrix: { file: "matrix.py", title: "Your own @", level: "Moderate", text: "In `a @ b`, Python calls `a.__matmul__(b)`. Write a class `Matrix(rows)`. `a @ b` gives a new `Matrix`, whose field in row i and column j is the sum of the products of row i of a and column j of b. The attribute `rows` holds the list of rows.", hint: "zip(*other.rows) gives the columns of the second matrix. For each row and each column: sum(x * y for x, y in zip(row, column)).",
    start: py`
class Matrix:
    # your code here
    pass`, answer: py`
class Matrix:
    def __init__(self, rows):
        self.rows = rows

    def __matmul__(self, other):
        columns = list(zip(*other.rows))
        return Matrix([[sum(x * y for x, y in zip(row, column)) for column in columns] for row in self.rows])`, show: py`
a = Matrix([[1, 2], [3, 4]])
b = Matrix([[0, 1], [1, 0]])
print((a @ b).rows)`,
    cases: ["a = Matrix([[1, 2], [3, 4]])\nb = Matrix([[0, 1], [1, 0]])\n(a @ b).rows", "a = Matrix([[1, 2, 3]])\nb = Matrix([[1], [1], [1]])\n(a @ b).rows", "a = Matrix([[1, 0], [0, 1]])\nb = Matrix([[5, 6], [7, 8]])\n(a @ b).rows", "a = Matrix([[2]])\nb = Matrix([[3]])\n(a @ b).rows", "a = Matrix([[1], [2]])\nb = Matrix([[3, 4]])\n(a @ b).rows", "a = Matrix([[1, 1], [0, 1]])\nb = Matrix([[1, 1], [0, 1]]) @ Matrix([[1, 1], [0, 1]])\n(a @ b).rows", "a = Matrix([[1, 2]])\na @ Matrix([[1], [1]])\na.rows", "a = Matrix([[0, 0]])\nb = Matrix([[9, 9], [9, 9]])\n(a @ b).rows"],
    slips: [["columns = list(zip(*other.rows))", "columns = other.rows", "You multiply rows by rows. The second matrix is read by its columns: zip(*other.rows)."], ["for column in columns] for row in self.rows]", "for row in self.rows] for column in columns]", "The table lies on its side. The outer list goes over the rows of the first matrix."], ["return Matrix([[sum(x * y for x, y in zip(row, column)) for column in columns] for row in self.rows])", "return [[sum(x * y for x, y in zip(row, column)) for column in columns] for row in self.rows]", "The numbers are right, but you return a list. The result should be a Matrix, so that a @ b @ c works too."]] },
  pdScaler: { file: "scaler.py", title: "Learn the scale, then use it", level: "Moderate", text: "Libraries such as scikit-learn separate learning from using. Write a class `Scaler`. `fit(values)` learns the mean and the standard deviation (the root of the mean squared distance from the mean), stores them in the attributes `mean` and `std`, and returns the object itself. `transform(values)` returns a list of (value − mean) / deviation. `undo(values)` turns scaled values back.", hint: "fit stores self.mean and self.std, and ends with return self. The root is ... ** 0.5. transform must use the stored numbers, and not the mean of its own values.",
    start: py`
class Scaler:
    # your code here
    pass`, answer: py`
class Scaler:
    def fit(self, values):
        self.mean = sum(values) / len(values)
        self.std = (sum((v - self.mean) ** 2 for v in values) / len(values)) ** 0.5
        return self

    def transform(self, values):
        return [(v - self.mean) / self.std for v in values]

    def undo(self, values):
        return [v * self.std + self.mean for v in values]`, show: py`
scaler = Scaler().fit([10, 20, 30, 40, 50, 60, 70, 80])
print(round(scaler.mean, 2), round(scaler.std, 2))
print(Scaler().fit([2, 4]).transform([2, 3, 6]))`,
    cases: ["Scaler().fit([2, 4]).transform([2, 3, 6])", "Scaler().fit([2, 4]).undo([-1, 0, 3])", "Scaler().fit([2, 4, 4, 4, 5, 5, 7, 9]).std", "Scaler().fit([2, 4]).mean", "Scaler().fit([0, 10]).transform([20])", "s = Scaler().fit([1, 5])\ns.undo(s.transform([3, 7]))", "Scaler().fit([-1, 1]).transform([0, 5])", "Scaler().fit([2, 4]).fit([0, 8]).transform([8])"],
    slips: [["        return self\n", "", "fit returns nothing, so Scaler().fit(...) is None, and .transform fails. End fit with return self."], [" / len(values)) ** 0.5", " / len(values))", "That is the variance. The standard deviation is its root: ** 0.5."], ["v * self.std + self.mean", "(v + self.mean) * self.std", "To go back, undo the last step first: multiply by the deviation, and then add the mean."]] },
  pdVocab: { file: "vocabulary.py", title: "Words become numbers", level: "Moderate", text: "A language model reads numbers. Write a class `Vocabulary(text)` that gives every different word a number, in the order in which the words first appear. Number 0 is kept for `<unk>`, which stands for unknown words, so the first word gets 1. `encode(text)` returns a list of numbers, `decode(numbers)` a text with spaces, and `len` counts all entries, including `<unk>`.", hint: "Keep two things: a list self.words that starts with [\"<unk>\"], and a dictionary from each word to its number. self.numbers.get(word, 0) deals with unknown words.",
    start: py`
class Vocabulary:
    # your code here
    pass`, answer: py`
class Vocabulary:
    def __init__(self, text):
        self.words = ["<unk>"]
        self.numbers = {"<unk>": 0}
        for word in text.split():
            if word not in self.numbers:
                self.numbers[word] = len(self.words)
                self.words.append(word)

    def encode(self, text):
        return [self.numbers.get(word, 0) for word in text.split()]

    def decode(self, numbers):
        return " ".join(self.words[n] for n in numbers)

    def __len__(self):
        return len(self.words)`, show: py`
words = Vocabulary("hot tea and hot chai")
print(words.encode("hot chai and coffee"))
print(words.decode([1, 2]), len(words))`,
    cases: ["Vocabulary('hot tea and hot chai').encode('hot chai and coffee')", "Vocabulary('hot tea and hot chai').decode([1, 2])", "len(Vocabulary('hot tea and hot chai'))", "Vocabulary('').encode('tea')", "Vocabulary('a b').decode([0, 2])", "v = Vocabulary('b a b c')\nv.decode(v.encode('c b a'))", "Vocabulary('a b').encode('')", "Vocabulary('Tea tea').encode('tea Tea')"],
    slips: [["            if word not in self.numbers:\n                self.numbers[word] = len(self.words)\n                self.words.append(word)", "            self.numbers[word] = len(self.words)\n            self.words.append(word)", "A word that occurs twice gets a second number. Give a number only to words that you don’t know yet."], ["self.numbers.get(word, 0)", "self.numbers[word]", "An unknown word stops the program with a KeyError. Use get, with 0 as the replacement."], ["return \" \".join(self.words[n] for n in numbers)", "return [self.words[n] for n in numbers]", "decode should give a text. Join the words with spaces."]] },
  pdNews: { file: "news.py", title: "Tell everyone who asked", level: "Moderate", text: "When milk runs out, several people want to know. Write a class `News`. `listen(topic, function)` remembers a function for a topic. `tell(topic, value)` calls every function of this topic with the value, in the order in which they were added, and returns a list of their results. A topic without listeners gives an empty list.", hint: "Keep a dictionary that maps each topic to a list of functions. A function can be stored like any value, and called later: f(value).",
    start: py`
class News:
    # your code here
    pass`, answer: py`
class News:
    def __init__(self):
        self.listeners = {}

    def listen(self, topic, function):
        if topic not in self.listeners:
            self.listeners[topic] = []
        self.listeners[topic].append(function)

    def tell(self, topic, value):
        return [f(value) for f in self.listeners.get(topic, [])]`, show: py`
news = News()
news.listen("milk", lambda liters: f"buy {liters} liters")
news.listen("milk", lambda liters: liters * 60)
print(news.tell("milk", 5))`,
    cases: ["n = News()\nn.listen('milk', lambda x: x * 60)\nn.listen('milk', lambda x: x + 1)\nn.tell('milk', 5)", "News().tell('milk', 1)", "n = News()\nn.listen('tea', len)\nn.tell('tea', 'Assam')", "n = News()\nn.listen('a', str)\nn.tell('b', 1)", "n = News()\nn.listen('a', abs)\nn.listen('b', str)\nn.tell('a', -3)", "n = News()\nn.listen('a', abs)\nn.listen('a', abs)\nn.tell('a', -1)", "a = News()\nb = News()\na.listen('x', abs)\nb.tell('x', 1)", "n = News()\nn.listen('a', sorted)\nn.tell('a', [2, 1])\nn.tell('a', [3, 1])"],
    slips: [["        if topic not in self.listeners:\n            self.listeners[topic] = []\n", "        self.listeners[topic] = []\n", "Each new listener removes the ones before. Make an empty list only if the topic is new."], ["[f(value) for f in", "[f for f in", "You return the functions themselves. Call each one with the value: f(value)."], ["self.listeners.get(topic, [])", "self.listeners[topic]", "A topic that nobody listens to gives a KeyError. Use get, with an empty list as the replacement."]] },
  pdMoving: { file: "moving.py", title: "The mean of the last days", level: "Moderate", text: "Write a class `Moving(size)`. Its objects can be called: `m(value)` takes in one more value, and returns the mean of the last `size` values. As long as there are fewer, take the mean of those there are.", hint: "In __call__: append the value to a list, keep only the end of it with self.values[-self.size:], and return the mean of what is left.",
    start: py`
class Moving:
    # your code here
    pass`, answer: py`
class Moving:
    def __init__(self, size):
        self.size = size
        self.values = []

    def __call__(self, value):
        self.values.append(value)
        self.values = self.values[-self.size:]
        return sum(self.values) / len(self.values)`, show: py`
mean = Moving(2)
print([mean(cups) for cups in [40, 36, 26]])`,
    cases: ["m = Moving(2)\n[m(x) for x in [40, 36, 26]]", "m = Moving(3)\n[m(x) for x in [3, 6, 9, 12]]", "Moving(5)(7)", "m = Moving(1)\n[m(x) for x in [1, 2, 3]]", "m = Moving(2)\n[m(x) for x in [0, 0, 10]]", "a = Moving(2)\nb = Moving(2)\na(100)\nb(1)", "m = Moving(4)\n[m(x) for x in [1, -1, 1, -1, 1]]", "m = Moving(2)\nm(1)\nm(3)\nm(5)"],
    slips: [["sum(self.values) / len(self.values)", "sum(self.values) / self.size", "On the first days there are fewer values than size. Divide by how many there really are."], ["        self.values = self.values[-self.size:]\n", "", "The mean takes in all the values since the beginning. Keep only the last ones."], ["self.values[-self.size:]", "self.values[:self.size]", "You keep the first values, so new ones never count. A slice that starts at -size keeps the end."]] },
  pdMemo: { file: "remember.py", title: "Never work it out twice", level: "Moderate", text: "Write a decorator `remember`. The first time, the function is called as usual. If it is called again with the same arguments, the stored result comes back, and the function doesn’t run. All arguments are given by position.", hint: "Make a dictionary in remember, outside the wrapper. args is a tuple, so it can be a key: if args not in stored: stored[args] = function(*args).",
    start: py`
def remember(function):
    # your code here
    pass`, answer: py`
def remember(function):
    stored = {}
    def wrapper(*args):
        if args not in stored:
            stored[args] = function(*args)
        return stored[args]
    return wrapper`, show: py`
runs = []

@remember
def slow(a, b):
    runs.append((a, b))
    return a * b

print(slow(3, 4), slow(3, 4), len(runs))`,
    cases: ["runs.clear()\n(slow(5, 6), slow(5, 6), len(runs))", "slow(2, 3)\nslow(2, 10)", "runs.clear()\nslow(7, 8)\nslow(8, 7)\nlen(runs)", "calls = []\n@remember\ndef f(x):\n    calls.append(x)\n    return x + 1\n[f(1), f(2), f(1), f(1), calls]", "calls = []\n@remember\ndef none(x):\n    calls.append(x)\nnone(1)\nnone(1)\nlen(calls)", "@remember\ndef fib(n):\n    return n if n < 2 else fib(n - 1) + fib(n - 2)\nfib(12)", "a = remember(abs)\nb = remember(str)\na(1)\nb(1)", "remember(max)(3, 9, 4)"],
    slips: [["    stored = {}\n    def wrapper(*args):\n", "    def wrapper(*args):\n        stored = {}\n", "The dictionary is made anew in every call, so nothing is ever remembered. It belongs outside the wrapper."], ["        if args not in stored:\n            stored[args] = function(*args)\n        return stored[args]", "        if args[0] not in stored:\n            stored[args[0]] = function(*args)\n        return stored[args[0]]", "You store the result under the first argument only, so slow(2, 3) and slow(2, 10) get the same answer. Use the whole tuple as the key."], ["if args not in stored:", "if not stored.get(args):", "A result such as None or 0 counts as “not there”, so the function runs again. Ask whether the key is in the dictionary."]] },

  /* Hard */
  pdMinStack: { file: "smallest.py", title: "The smallest, at once", level: "Hard", text: "Write a class `Stack` with `push(value)` and `pop()`, which takes out the last value and returns it. `smallest()` returns the smallest value that is in the stack now. It must not search through the stack, because it is asked for all the time. For an empty stack, `pop` and `smallest` return `None`.", hint: "Store a pair for each value: the value itself, and the smallest value up to this point. When a pair is taken out, the one below still knows its own smallest.",
    start: py`
class Stack:
    # your code here
    pass`, answer: py`
class Stack:
    def __init__(self):
        self.pairs = []

    def push(self, value):
        low = value if not self.pairs else min(value, self.pairs[-1][1])
        self.pairs.append((value, low))

    def pop(self):
        if not self.pairs:
            return None
        return self.pairs.pop()[0]

    def smallest(self):
        if not self.pairs:
            return None
        return self.pairs[-1][1]`, show: py`
stack = Stack()
for price in [25, 15, 20]:
    stack.push(price)
print(stack.smallest(), stack.pop(), stack.pop(), stack.smallest())`,
    cases: ["s = Stack()\nfor x in [25, 15, 20]:\n    s.push(x)\n[s.smallest(), s.pop(), s.pop(), s.smallest()]", "s = Stack()\ns.push(3)\ns.push(9)\ns.smallest()", "Stack().smallest()", "Stack().pop()", "s = Stack()\nfor x in [2, 2]:\n    s.push(x)\ns.pop()\ns.smallest()", "s = Stack()\ns.push(1)\ns.pop()\ns.push(5)\ns.smallest()", "s = Stack()\nfor x in [0, -1, 4, 6]:\n    s.push(x)\n[s.smallest(), s.pop()]", "s = Stack()\nfor x in [5, 4, 3]:\n    s.push(x)\n[(s.pop(), s.smallest()) for _ in range(3)]"],
    slips: [["min(value, self.pairs[-1][1])", "min(value, self.pairs[-1][0])", "You compare with the last value only. Compare with the smallest so far, the second number of the last pair."], ["return self.pairs.pop()[0]", "return self.pairs.pop()", "The whole pair comes out. The user of the stack only wants the value."], ["return self.pairs[-1][1]", "return self.pairs[0][1]", "That is the smallest at the very bottom. Look at the pair on top."]] },
  pdLinked: { file: "chain.py", title: "A chain without a list", level: "Hard", text: "Each `Link` holds a value and the next link, or `None` at the end. Write a class `Chain` without using a list. `add(value)` puts a value at the end, `reverse()` turns the whole chain around, and a `for` loop goes through the values.", hint: "A loop walks with link = link.next. For __iter__, yield each value on the way. For reverse, keep the link before you: before, link = None, self.first, and then turn each arrow around.",
    given: py`
class Link:
    def __init__(self, value):
        self.value = value
        self.next = None`,
    start: py`
class Chain:
    def __init__(self):
        self.first = None

    # your code here`, answer: py`
class Chain:
    def __init__(self):
        self.first = None

    def add(self, value):
        new = Link(value)
        if self.first is None:
            self.first = new
            return
        link = self.first
        while link.next is not None:
            link = link.next
        link.next = new

    def reverse(self):
        before, link = None, self.first
        while link is not None:
            after = link.next
            link.next = before
            before, link = link, after
        self.first = before

    def __iter__(self):
        link = self.first
        while link is not None:
            yield link.value
            link = link.next`, show: py`
def chain(*values):
    """A chain with these values."""
    c = Chain()
    for value in values:
        c.add(value)
    return c

route = chain("Station", "Market", "Park")
route.reverse()
print(list(route))`,
    cases: ["list(chain('Station', 'Market', 'Park'))", "c = chain(1, 2, 3)\nc.reverse()\nlist(c)", "list(Chain())", "c = chain(1)\nc.reverse()\nlist(c)", "c = Chain()\nc.reverse()\nlist(c)", "c = chain(1, 2)\nc.reverse()\nc.add(0)\nlist(c)", "c = chain(1, 2, 3, 4)\nc.reverse()\nc.reverse()\nlist(c)", "c = chain(5, 5)\nsum(c) + sum(c)"],
    slips: [["        self.first = before\n", "", "All the arrows are turned, but first still points to the old beginning, which is now the end. Set self.first at the end of reverse."], ["        if self.first is None:\n            self.first = new\n            return\n", "", "An empty chain has no first link to start from. Deal with this case at the top of add."], ["        while link.next is not None:\n            link = link.next\n        link.next = new", "        link.next = new", "Every new value lands directly after the first link, and the others are lost. Walk to the end first."]] },
  pdLru: { file: "cache.py", title: "Forget the oldest", level: "Hard", text: "A cache keeps answers close at hand, but it has only a little space. Write a class `Cache(size)`. `put(key, value)` stores a value. If there are then more than `size` keys, the one that was used longest ago is removed. `get(key)` returns the value, or `None`. Both `get` and `put` count as using a key.", hint: "A dictionary remembers the order in which its keys were added. To move a key to the end, take it out with pop and store it again. The oldest key is next(iter(self.items)).",
    start: py`
class Cache:
    # your code here
    pass`, answer: py`
class Cache:
    def __init__(self, size):
        self.size = size
        self.items = {}

    def get(self, key):
        if key not in self.items:
            return None
        value = self.items.pop(key)
        self.items[key] = value
        return value

    def put(self, key, value):
        self.items.pop(key, None)
        self.items[key] = value
        if len(self.items) > self.size:
            del self.items[next(iter(self.items))]`, show: py`
cache = Cache(2)
cache.put("Mon", 102)
cache.put("Tue", 97)
cache.get("Mon")
cache.put("Wed", 109)
print(cache.get("Mon"), cache.get("Tue"), cache.get("Wed"))`,
    cases: ["c = Cache(2)\nc.put('a', 1)\nc.put('b', 2)\nc.get('a')\nc.put('c', 3)\n[c.get('a'), c.get('b'), c.get('c')]", "c = Cache(2)\nc.put('a', 1)\nc.put('b', 2)\nc.put('c', 3)\nc.get('a')", "c = Cache(2)\nc.put('a', 1)\nc.put('a', 5)\nc.get('a')", "Cache(3).get('x')", "c = Cache(2)\nc.put('a', 1)\nc.put('b', 2)\nc.put('a', 9)\nc.put('c', 3)\n[c.get('a'), c.get('b')]", "c = Cache(1)\nc.put('a', 1)\nc.put('b', 2)\n[c.get('a'), c.get('b')]", "c = Cache(2)\nc.put('a', 0)\nc.put('b', 0)\nc.get('a')\nc.put('c', 0)\nc.get('a')", "c = Cache(3)\nfor i in range(10):\n    c.put(i, i * i)\n[c.get(i) for i in [6, 7, 8, 9]]"],
    slips: [["        value = self.items.pop(key)\n        self.items[key] = value\n        return value", "        return self.items[key]", "Reading a key doesn’t move it to the end, so a key that is used often can be thrown out. get counts as using it."], ["        self.items.pop(key, None)\n", "", "A key that is stored again keeps its old place in the order. Take it out first, and then add it at the end."], ["len(self.items) > self.size", "len(self.items) >= self.size", "The cache holds one key too few. Remove one only if there are more than size."]] },
  pdMerge: { file: "merge.py", title: "Two sorted streams", level: "Hard", text: "Two stands send their orders, both sorted by time. Write a generator `merge(a, b)` that yields all values in one sorted order. Both may be generators, even endless ones, so take only one value at a time and don’t build a list.", hint: "Hold one waiting value of each side. next(it, None) gives None at the end. While both exist, yield the smaller one and fetch the next from the same side. Then yield what is left of the other. No value is ever None.",
    start: py`
def merge(a, b):
    # your code here
    pass`, answer: py`
def merge(a, b):
    a, b = iter(a), iter(b)
    x, y = next(a, None), next(b, None)
    while x is not None or y is not None:
        if y is None or (x is not None and x <= y):
            yield x
            x = next(a, None)
        else:
            yield y
            y = next(b, None)`, show: py`
def count(start, step):
    """Stands for a stream without an end. It complains if too much is taken."""
    for _ in range(1000):
        yield start
        start = start + step
    raise RuntimeError("1000 values were taken from an endless stream")

print(list(merge([1, 4, 9], [2, 3, 10, 11])))`,
    cases: ["list(merge([1, 4, 9], [2, 3, 10, 11]))", "m = merge(count(0, 2), count(1, 2))\n[next(m) for _ in range(5)]", "list(merge([], [1, 2]))", "list(merge([1, 2], []))", "list(merge([], []))", "list(merge([1, 1], [1]))", "m = merge(count(0, 10), [5])\n[next(m) for _ in range(4)]", "list(merge([0, 5], [0, 1]))"],
    slips: [["while x is not None or y is not None:", "while x is not None and y is not None:", "You stop as soon as one side is empty, and the rest of the other is lost. Go on while there is a value on either side."], ["x <= y", "x >= y", "The larger value comes first. Yield the smaller of the two."], ["    a, b = iter(a), iter(b)", "    a, b = iter(list(a)), iter(list(b))", "You read both streams to the end before the first value comes out. An endless one never gets there. Take one value at a time with next."], ["while x is not None or y is not None:", "while x or y:", "The number 0 counts as False, so it looks like the end. Compare with None."]] },
  pdRetry: { file: "retry.py", title: "Try again", level: "Hard", text: "The payment service sometimes fails. Write `retry(times)`, used as `@retry(3)`. It calls the function up to `times` times, and returns the first result that comes without an error. If every attempt fails, the last error comes through to the caller.", hint: "There are three layers now: retry(times) returns a decorator, the decorator returns a wrapper. In the wrapper, loop over the attempts with try and except, and use raise alone in the last one to pass the error on.",
    start: py`
def retry(times):
    # your code here
    pass`, answer: py`
def retry(times):
    def decorator(function):
        def wrapper(*args, **kwargs):
            for attempt in range(1, times + 1):
                try:
                    return function(*args, **kwargs)
                except Exception:
                    if attempt == times:
                        raise
        return wrapper
    return decorator`, show: py`
def attempts(times, failures):
    """How a service answers that fails a few times first."""
    seen = []

    @retry(times)
    def pay():
        seen.append(1)
        if len(seen) <= failures:
            raise ConnectionError(f"failure {len(seen)}")
        return "paid"

    try:
        return pay(), len(seen)
    except ConnectionError as error:
        return str(error), len(seen)

print(attempts(3, 2), attempts(3, 5))`,
    cases: ["attempts(3, 2)", "attempts(3, 5)", "attempts(3, 0)", "attempts(1, 1)", "attempts(5, 4)", "attempts(2, 2)", "retry(2)(max)(3, 8)", "retry(1)(sorted)([1, 3, 2], reverse=True)"],
    slips: [["range(1, times + 1)", "range(1, times)", "There is one attempt too few, and the last error is lost. Count up to and including times."], ["                    if attempt == times:\n                        raise", "                    pass", "After the last failure, the wrapper returns None without a word. Pass the last error on with raise."], ["                    if attempt == times:\n                        raise", "                    raise", "The first error goes straight to the caller, so nothing is ever tried again. Raise only in the last attempt."]] },
  pdStop: { file: "patience.py", title: "When to stop training", level: "Hard", text: "Training for too long makes a model worse on new data. Write a class `EarlyStopping(patience)`. Call it with the loss after each epoch. It returns `True` if the loss hasn’t gone below the best one for `patience` epochs in a row, and `False` otherwise. The attribute `best` holds the best loss so far.", hint: "Start with best = float(\"inf\"), which is larger than every number, and waited = 0. A better loss sets waited back to 0. Any other loss adds 1 to it.",
    start: py`
class EarlyStopping:
    # your code here
    pass`, answer: py`
class EarlyStopping:
    def __init__(self, patience):
        self.patience = patience
        self.best = float("inf")
        self.waited = 0

    def __call__(self, loss):
        if loss < self.best:
            self.best = loss
            self.waited = 0
        else:
            self.waited = self.waited + 1
        return self.waited >= self.patience`, show: py`
stop = EarlyStopping(2)
print([stop(loss) for loss in [9, 7, 8, 6, 6, 7]])`,
    cases: ["s = EarlyStopping(2)\n[s(x) for x in [9, 7, 8, 6, 6, 7]]", "s = EarlyStopping(1)\n[s(x) for x in [5, 4, 4]]", "s = EarlyStopping(3)\n[s(x) for x in [1, 2, 3, 4]]", "s = EarlyStopping(2)\nfor x in [5, 3, 4]:\n    s(x)\ns.best", "s = EarlyStopping(2)\n[s(x) for x in [3, 4, 2, 3, 1]]", "EarlyStopping(1)(1000000)", "s = EarlyStopping(2)\n[s(x) for x in [0, 0, 0]]", "s = EarlyStopping(2)\n[s(x) for x in [8, 9, 8.5]]"],
    slips: [["loss < self.best", "loss <= self.best", "An equal loss isn’t an improvement. Only a loss below the best one starts the count again."], ["            self.waited = 0\n        else", "            pass\n        else", "The count never starts again, so bad epochs add up over the whole training. Set it back to 0 after an improvement."], ["self.waited >= self.patience", "self.waited > self.patience", "You wait one epoch too long. Stop as soon as the count has reached the patience."]] },
  pdPipeline: { file: "pipeline.py", title: "Steps in a row", level: "Hard", text: "Two steps are finished: `Scale` and `Shift`. Write a class `Pipeline(*steps)` that behaves like one large step. `fit(values)` fits the first step, transforms the values with it, fits the second step on the result, and so on. It returns the object itself. `transform(values)` runs the values through all the steps, without fitting again.", hint: "In fit, keep the current values in a name, and replace them after each step: values = step.fit(values).transform(values). transform has the same loop without fit.",
    given: py`
class Scale:
    """Divides by the largest value it has seen in fit."""

    def fit(self, values):
        self.top = max(values)
        return self

    def transform(self, values):
        return [v / self.top for v in values]


class Shift:
    """Takes away the smallest value it has seen in fit."""

    def fit(self, values):
        self.low = min(values)
        return self

    def transform(self, values):
        return [v - self.low for v in values]`,
    start: py`
class Pipeline:
    # your code here
    pass`, answer: py`
class Pipeline:
    def __init__(self, *steps):
        self.steps = steps

    def fit(self, values):
        for step in self.steps:
            values = step.fit(values).transform(values)
        return self

    def transform(self, values):
        for step in self.steps:
            values = step.transform(values)
        return values`, show: py`
pipe = Pipeline(Shift(), Scale()).fit([10, 20, 50])
print(pipe.transform([10, 30, 90]))`,
    cases: ["Pipeline(Shift(), Scale()).fit([10, 20, 50]).transform([10, 30, 90])", "Pipeline(Scale(), Shift()).fit([5, 10]).transform([10, 20])", "Pipeline(Scale()).fit([2, 4]).transform([4])", "Pipeline().fit([1]).transform([7, 8])", "Pipeline(Shift(), Shift()).fit([3, 4]).transform([3])", "p = Pipeline(Shift(), Scale()).fit([0, 8])\np.transform([4])\np.transform([8])", "inner = Pipeline(Shift(), Scale())\nPipeline(inner, Shift()).fit([4, 6]).transform([4, 8])", "Pipeline(Shift(), Scale()).fit([10, 20]).transform([])"],
    slips: [["values = step.fit(values).transform(values)", "step.fit(values)", "Every step is fitted on the original values. The second step has to see what the first one gives out."], ["values = step.transform(values)", "values = step.fit(values).transform(values)", "transform fits again, on the new values. A step learns only in fit, and afterward it uses what it has learned."], ["            values = step.transform(values)\n        return values", "            values = step.transform(values)\n            return values", "You return after the first step. Return when the loop has finished."]] },
  pdLimiter: { file: "limiter.py", title: "Not so fast", level: "Hard", text: "A web service allows only a few requests in a certain time. Write a class `Limiter(limit, seconds)`. `allow(now)` gets the time in seconds, which never goes back. It returns `True` if fewer than `limit` requests were allowed in the last `seconds` seconds. A request that was allowed exactly `seconds` ago no longer counts. Refused requests don’t count either.", hint: "Keep a list of the times that were allowed. First keep only the recent ones: [t for t in self.times if now - t < self.seconds]. Then decide by the length.",
    start: py`
class Limiter:
    # your code here
    pass`, answer: py`
class Limiter:
    def __init__(self, limit, seconds):
        self.limit = limit
        self.seconds = seconds
        self.times = []

    def allow(self, now):
        self.times = [t for t in self.times if now - t < self.seconds]
        if len(self.times) >= self.limit:
            return False
        self.times.append(now)
        return True`, show: py`
gate = Limiter(2, 10)
print([gate.allow(t) for t in [0, 1, 2, 10, 11]])`,
    cases: ["g = Limiter(2, 10)\n[g.allow(t) for t in [0, 1, 2, 10, 11]]", "g = Limiter(1, 5)\n[g.allow(t) for t in [0, 4, 5, 9, 10]]", "g = Limiter(3, 1)\n[g.allow(t) for t in [0, 0, 0, 0, 1]]", "Limiter(0, 10).allow(0)", "g = Limiter(1, 10)\n[g.allow(t) for t in [0, 5, 9, 10]]", "g = Limiter(2, 3)\n[g.allow(t) for t in [0, 2, 3, 4, 5]]", "a = Limiter(1, 10)\nb = Limiter(1, 10)\na.allow(0)\nb.allow(0)", "g = Limiter(2, 100)\n[g.allow(t) for t in [0, 50, 99, 100, 149, 150]]"],
    slips: [["now - t < self.seconds", "now - t <= self.seconds", "A request exactly seconds ago still counts for you. It should be free again at that moment."], ["        if len(self.times) >= self.limit:\n            return False\n        self.times.append(now)\n        return True", "        self.times.append(now)\n        return len(self.times) <= self.limit", "Refused requests are stored too, so an impatient guest is never let in again. Store only the allowed ones."], ["len(self.times) >= self.limit", "len(self.times) > self.limit", "One request too many gets through. If limit requests are already there, the next one is refused."]] },

  /* Really hard */
  pdAutograd: { file: "autograd.py", title: "An engine that finds gradients", level: "Really hard", text: "In the lesson you nudged every weight. PyTorch goes backward through the calculation instead. Complete `Value`, a number that remembers how it was made. `+` and `*` between two values give a new `Value`. `c.backward()` fills in `grad` for every value that `c` was made from: how much c changes if this value grows a little. For a sum, each part passes the gradient on unchanged. For a product, each part gets the gradient times the other part. If a value is used several times, its gradients add up.", hint: "Let each result store its parents, together with the factor for each: 1 and 1 for a sum, the other’s data for a product. In backward, first make a list in which every value stands after its parents, set c.grad = 1, and walk through the list from the end: parent.grad += factor * value.grad.",
    start: py`
class Value:
    def __init__(self, data, parents=()):
        self.data = data
        self.grad = 0
        self.parents = parents      # pairs of a value and its factor

    # your code here`, answer: py`
class Value:
    def __init__(self, data, parents=()):
        self.data = data
        self.grad = 0
        self.parents = parents      # pairs of a value and its factor

    def __add__(self, other):
        return Value(self.data + other.data, [(self, 1), (other, 1)])

    def __mul__(self, other):
        return Value(self.data * other.data, [(self, other.data), (other, self.data)])

    def backward(self):
        order, seen = [], set()

        def visit(value):
            if value in seen:
                return
            seen.add(value)
            for parent, factor in value.parents:
                visit(parent)
            order.append(value)

        visit(self)
        self.grad = 1
        for value in reversed(order):
            for parent, factor in value.parents:
                parent.grad += factor * value.grad`, show: py`
w, x, b = Value(2), Value(3), Value(1)
y = w * x + b
y.backward()
print(y.data, w.grad, x.grad, b.grad)`,
    cases: ["w, x, b = Value(2), Value(3), Value(1)\ny = w * x + b\ny.backward()\n(y.data, w.grad, x.grad, b.grad)", "a = Value(5)\nc = a + a\nc.backward()\na.grad", "a, b = Value(2), Value(4)\nc = a * b\nc.backward()\n(c.data, a.grad, b.grad, c.grad)", "a = Value(3)\nc = a * a\nc.backward()\n(c.data, a.grad)", "a = Value(3)\nb = a * a\nc = b + b\nd = c * b\nd.backward()\n(d.data, a.grad)", "a, b = Value(-1), Value(0)\nc = a * b + a\nc.backward()\n(a.grad, b.grad)", "a = Value(7)\na.backward()\na.grad", "a = Value(1)\nc = a\nfor _ in range(10):\n    c = c + c\nc.backward()\na.grad"],
    slips: [["parent.grad += factor * value.grad", "parent.grad = factor * value.grad", "If a value is used twice, the second gradient replaces the first. Both ways count, so add them."], ["[(self, other.data), (other, self.data)]", "[(self, self.data), (other, other.data)]", "In a product, each part gets the other one as its factor. In w times 3, one more w brings 3 more."], ["        self.grad = 1\n", "", "All the gradients are 0, because nothing starts them. The result changes by 1 if it grows by 1, so its own gradient is 1."], ["parent.grad += factor * value.grad", "parent.grad += factor", "Each value only knows its own step. Multiply by the gradient that arrives from behind: this is the chain rule."]] },
  pdTree: { file: "tree.py", title: "A tree that stays sorted", level: "Really hard", text: "Write a class `Tree`. Each place in it holds one value. Smaller values go to its left, larger ones to its right. `add(value)` puts a value in, and ignores it if it is already there. `value in tree` finds a value without looking at all of them. A `for` loop goes through the values in order. `height()` is the number of steps on the longest way down, counted in values: 0 for an empty tree.", hint: "Let a tree be a value with two smaller trees, left and right. An empty tree has value None and no children. Each method then calls itself on one side or on both. yield from self.left hands on everything from the left tree.",
    start: py`
class Tree:
    # your code here
    pass`, answer: py`
class Tree:
    def __init__(self):
        self.value = None
        self.left = None
        self.right = None

    def add(self, value):
        if self.value is None:
            self.value = value
            self.left, self.right = Tree(), Tree()
        elif value < self.value:
            self.left.add(value)
        elif value > self.value:
            self.right.add(value)

    def __contains__(self, value):
        if self.value is None:
            return False
        if value == self.value:
            return True
        return value in (self.left if value < self.value else self.right)

    def __iter__(self):
        if self.value is not None:
            yield from self.left
            yield self.value
            yield from self.right

    def height(self):
        if self.value is None:
            return 0
        return 1 + max(self.left.height(), self.right.height())`, show: py`
def tree(*values):
    """A tree with these values, added in this order."""
    t = Tree()
    for value in values:
        t.add(value)
    return t

t = tree(30, 10, 40, 20)
print(list(t), 20 in t, t.height())`,
    cases: ["list(tree(30, 10, 40, 20))", "t = tree(30, 10, 40, 20)\n(20 in t, 25 in t)", "tree(30, 10, 40, 20).height()", "t = tree()\n(list(t), t.height(), 5 in t)", "list(tree(5, 5, 5))", "tree(1, 2, 3, 4).height()", "list(tree('tea', 'chai', 'coffee'))", "t = tree(2, 1, 3)\n(list(t), t.height(), 0 in t)"],
    slips: [["            yield from self.left\n            yield self.value\n", "            yield self.value\n            yield from self.left\n", "The values come out in another order. Everything smaller stands on the left, so it has to come before the value itself."], ["elif value > self.value:", "else:", "A value that is already there is added again on the right. Do nothing if it is equal."], ["return 1 + max(self.left.height(), self.right.height())", "return 1 + self.left.height() + self.right.height()", "That counts all the values. The height follows only the longer of the two sides."]] },
  pdTrie: { file: "suggest.py", title: "Finish my word", level: "Really hard", text: "You type `ch`, and the phone suggests chai and chapati. Write a class `Words`. `add(word)` stores a word. `suggest(start)` returns a sorted list of all stored words that begin with these letters. Store the words letter by letter, so that words with the same beginning share it: a dictionary in a dictionary in a dictionary.", hint: "Every step is a dictionary from a letter to the next step. Mark the end of a word with a key that is no letter, such as \"end\". suggest first walks along the start, and then collects everything below with a function that calls itself.",
    start: py`
class Words:
    # your code here
    pass`, answer: py`
class Words:
    def __init__(self):
        self.root = {}

    def add(self, word):
        step = self.root
        for letter in word:
            step = step.setdefault(letter, {})
        step["end"] = True

    def suggest(self, start):
        step = self.root
        for letter in start:
            if letter not in step:
                return []
            step = step[letter]
        return sorted(self.below(step, start))

    def below(self, step, word):
        for letter, after in step.items():
            if letter == "end":
                yield word
            else:
                yield from self.below(after, word + letter)`, show: py`
def words(*several):
    """The words, already added."""
    w = Words()
    for word in several:
        w.add(word)
    return w

print(words("chai", "chapati", "tea", "chat").suggest("cha"))`,
    cases: ["words('chai', 'chapati', 'tea', 'chat').suggest('cha')", "words('tea', 'teapot').suggest('tea')", "words('tea').suggest('x')", "words('tea', 'chai').suggest('')", "words('teapot').suggest('teapots')", "Words().suggest('')", "words('a', 'ab', 'abc', 'b').suggest('ab')", "words('tea', 'tea').suggest('t')"],
    slips: [["        step[\"end\"] = True\n", "", "Nothing marks where a word ends, so tea is lost inside teapot. Set a sign after the last letter."], ["            if letter not in step:\n                return []\n", "", "Letters that no word begins with stop the program with a KeyError. Return an empty list in this case."], ["sorted(self.below(step, start))", "sorted(self.below(step, \"\"))", "The suggestions lack the letters that were already typed. Begin with start, and not with an empty text."]] },
  pdTokens: { file: "tokens.py", title: "How a language model cuts words", level: "Really hard", text: "Large language models read pieces of words, called tokens. Here is how the pieces are found. Start with single letters. Find the pair of neighbors that occurs most often, and join it into one piece, everywhere. Repeat. Write a class `Tokenizer` whose `train(text, merges)` does this `merges` times, stores the joined pairs in the list `pairs`, and returns the pieces of the text. If several pairs are equally frequent, take the one that appears first. Stop early if no pair occurs twice.", hint: "Two helpers make it readable. One counts the neighbors: zip(pieces, pieces[1:]), in a dictionary. max over a dictionary with key=counts.get returns the first of the largest. The other goes through the pieces with a while loop, and joins a pair where it finds it.",
    start: py`
class Tokenizer:
    # your code here
    pass`, answer: py`
class Tokenizer:
    def train(self, text, merges):
        self.pairs = []
        pieces = list(text)
        for _ in range(merges):
            counts = {}
            for pair in zip(pieces, pieces[1:]):
                counts[pair] = counts.get(pair, 0) + 1
            if not counts or max(counts.values()) < 2:
                break
            best = max(counts, key=counts.get)
            self.pairs.append(best)
            pieces = self.join(pieces, best)
        return pieces

    def join(self, pieces, pair):
        joined, i = [], 0
        while i < len(pieces):
            if tuple(pieces[i:i + 2]) == pair:
                joined.append(pieces[i] + pieces[i + 1])
                i = i + 2
            else:
                joined.append(pieces[i])
                i = i + 1
        return joined`, show: `print(Tokenizer().train("tea teapot tea", 2))`,
    cases: ["Tokenizer().train('tea teapot tea', 2)", "Tokenizer().train('tea teapot tea', 1)", "Tokenizer().train('chai', 5)", "t = Tokenizer()\nt.train('abab', 5)\nt.pairs", "Tokenizer().train('aaaa', 1)", "Tokenizer().train('tea', 0)", "Tokenizer().train('', 3)", "Tokenizer().train('banana', 2)"],
    slips: [["                i = i + 2\n", "                i = i + 1\n", "After joining two pieces, you look at the second one again, so its letter appears twice. Move on by two."], ["max(counts.values()) < 2", "max(counts.values()) < 1", "You also join pairs that occur only once. Stop as soon as no pair occurs twice."], ["            pieces = self.join(pieces, best)\n", "            self.join(pieces, best)\n", "join returns a new list, but nobody keeps it, so the pieces never change."]] },
  pdKmeans: { file: "kmeans.py", title: "Groups that find themselves", level: "Really hard", text: "Write a class `KMeans(k)` for points `(x, y)`. `fit(points)` takes the first k points as centers. Then it repeats two steps: every point goes to its nearest center, and every center moves to the mean of its points. A center without points stays where it is. It stops when no center moves any more. Then `centers` is a list of tuples. `fit` returns the object. `predict(point)` returns the number of the nearest center, and the lower number if two are equally near.", hint: "Write predict first, and use it inside fit. The squared distance is enough for comparing. min(range(self.k), key=lambda i: ...) gives the position of the nearest center. Compare the new list of centers with the old one to know when to stop.",
    start: py`
class KMeans:
    # your code here
    pass`, answer: py`
class KMeans:
    def __init__(self, k):
        self.k = k
        self.centers = []

    def predict(self, point):
        def distance(i):
            cx, cy = self.centers[i]
            return (point[0] - cx) ** 2 + (point[1] - cy) ** 2
        return min(range(self.k), key=distance)

    def fit(self, points):
        self.centers = list(points[:self.k])
        while True:
            groups = [[] for _ in range(self.k)]
            for point in points:
                groups[self.predict(point)].append(point)
            moved = [
                (sum(x for x, y in group) / len(group), sum(y for x, y in group) / len(group)) if group else center
                for group, center in zip(groups, self.centers)
            ]
            if moved == self.centers:
                return self
            self.centers = moved`, show: py`
points = [(1, 1), (9, 9), (1, 3), (9, 7), (3, 1), (7, 9)]
model = KMeans(2).fit(points)
print([tuple(round(v, 2) for v in center) for center in model.centers])
print(model.predict((2, 2)), model.predict((8, 8)))`,
    cases: ["KMeans(2).fit([(0, 0), (10, 0), (2, 0), (12, 0)]).centers", "KMeans(2).fit([(0, 0), (10, 0), (2, 0), (12, 0)]).predict((9, 5))", "KMeans(1).fit([(0, 0), (4, 8)]).centers", "KMeans(2).fit([(0, 0), (2, 0), (10, 0), (12, 0)]).centers", "KMeans(2).fit([(1, 1), (5, 5)]).centers", "KMeans(2).fit([(0, 0), (2, 0)]).predict((1, 0))", "KMeans(2).fit([(3, 3), (3, 3), (9, 9)]).centers", "KMeans(3).fit([(0, 0), (0, 10), (10, 0), (0, 2), (0, 12), (12, 0)]).centers"],
    slips: [["(point[0] - cx) ** 2 + (point[1] - cy) ** 2", "(point[0] - cx) ** 2", "You compare only the first number of the points. Two places can lie far apart in the second one, so add its square as well."], ["            self.centers = moved", "            self.centers = moved\n            return self", "The centers move only once. After they have moved, some points may belong to another one, so repeat until nothing changes."], [" if group else center\n", "\n", "A center without points makes you divide by 0. Let it stay where it is."]] },
  pdGame: { file: "tictactoe.py", title: "A player that never loses", level: "Really hard", text: "A guest and Ravi play tic-tac-toe on a napkin. The board is a text of 9 signs, row by row: `X`, `O`, or `.` for empty. Write `value(board, player)`: `player` is to move, and both play perfectly. It returns 1 if X will win, −1 if O will win, and 0 for a draw. `winner(board)` is already there.", hint: "The function calls itself. If there is a winner, or no empty field, the answer is known. Otherwise try every empty field: put the sign there, and ask for the value with the other player. X takes the max of the answers, O the min. The decorator from “Never work it out twice”, or cache from functools, saves you from working out the same board again.",
    given: py`
LINES = ["012", "345", "678", "036", "147", "258", "048", "246"]

def winner(board):
    """X, O or None."""
    for line in LINES:
        a, b, c = [board[int(i)] for i in line]
        if a == b == c != ".":
            return a
    return None`,
    start: py`
def value(board, player):
    # your code here
    pass`, answer: py`
from functools import cache

@cache
def value(board, player):
    won = winner(board)
    if won:
        return 1 if won == "X" else -1
    if "." not in board:
        return 0
    other = "O" if player == "X" else "X"
    answers = [value(board[:i] + player + board[i + 1:], other) for i in range(9) if board[i] == "."]
    return max(answers) if player == "X" else min(answers)`, show: `print(value("XX.OO....", "X"), value("XX.OO....", "O"))`,
    cases: ["value('XX.OO....', 'X')", "value('XX.OO....', 'O')", "value('XXXOO....', 'O')", "value('XOXXOOOXX', 'X')", "value('X...O....', 'X')", "value('X.......O', 'X')", "value('XO.......', 'X')", "value('OOOXX.X..', 'X')"],
    slips: [["max(answers) if player == \"X\" else min(answers)", "max(answers)", "Now O helps X to win. O chooses the lowest value."], ["board[:i] + player + board[i + 1:], other", "board[:i] + player + board[i + 1:], player", "The same player moves again and again. After each move it is the other one’s turn."], ["return 1 if won == \"X\" else -1", "return 1", "A win for O counts as a win for X. Give back −1 if O has won."]] },
  pdCalc: { file: "calculate.py", title: "Read a sum like Python does", level: "Really hard", text: "Write `calculate(text)`, which works out a text such as `2 + 3 * (4 - 1)`. It contains whole numbers, `+`, `-`, `*`, brackets and spaces. Multiplication comes before addition, brackets come first of all, and equal signs go from left to right. Don’t use `eval`. A class with a position in the text is a good way to do it.", hint: "Three methods call each other. total adds and subtracts products. product multiplies parts. part reads a number, or a bracket with a whole total inside it. Each one reads as far as it can, and moves self.i forward.",
    start: py`
def calculate(text):
    # your code here
    pass`, answer: py`
class Reader:
    def __init__(self, text):
        self.text = text.replace(" ", "")
        self.i = 0

    def sign(self):
        return self.text[self.i] if self.i < len(self.text) else ""

    def total(self):
        result = self.product()
        while self.sign() in ("+", "-"):
            sign = self.sign()
            self.i = self.i + 1
            right = self.product()
            result = result + right if sign == "+" else result - right
        return result

    def product(self):
        result = self.part()
        while self.sign() == "*":
            self.i = self.i + 1
            result = result * self.part()
        return result

    def part(self):
        if self.sign() == "(":
            self.i = self.i + 1
            result = self.total()
            self.i = self.i + 1
            return result
        start = self.i
        while self.sign().isdigit():
            self.i = self.i + 1
        return int(self.text[start:self.i])

def calculate(text):
    return Reader(text).total()`, show: `print(calculate("2 + 3 * (4 - 1)"))`,
    cases: ["calculate('2 + 3 * (4 - 1)')", "calculate('10 - 3 - 2')", "calculate('42')", "calculate('2 * 3 + 4 * 5')", "calculate('(1 + 2) * (3 + 4)')", "calculate('((7))')", "calculate('100 - 2 * (3 + (4 - 1) * 5)')", "calculate('0*5+12')"],
    slips: [["            right = self.product()\n", "            right = self.total()\n", "10 - 3 - 2 becomes 10 - (3 - 2), because total reads everything to the right first. Read only one product, and let the loop go on."], ["            right = self.product()\n", "            right = self.part()\n", "2 + 3 * 4 is not read correctly: after the plus, you take only the 3. A whole product stands there."], ["            result = self.total()\n            self.i = self.i + 1\n", "            result = self.total()\n", "You never step over the closing bracket, so everything after it is ignored."]] },
  pdSheet: { file: "sheet.py", title: "A small spreadsheet", level: "Really hard", text: "Write a class `Sheet`. `sheet[\"A1\"] = 5` stores a number, and `sheet[\"B1\"] = lambda s: s[\"A1\"] * 2` stores a formula. Reading `sheet[\"B1\"]` works out the formula with the numbers of this moment. An unknown cell is 0. If a formula needs its own result, directly or through other cells, raise a `ValueError`.", hint: "callable(x) says whether something can be called. In __getitem__, call a formula with self. To notice a circle, keep a list of the cells that are being worked out right now, and use try with finally, so that a cell leaves the list in any case.",
    start: py`
class Sheet:
    # your code here
    pass`, answer: py`
class Sheet:
    def __init__(self):
        self.cells = {}
        self.open = []

    def __setitem__(self, name, content):
        self.cells[name] = content

    def __getitem__(self, name):
        content = self.cells.get(name, 0)
        if not callable(content):
            return content
        if name in self.open:
            raise ValueError(f"{name} needs its own result")
        self.open.append(name)
        try:
            return content(self)
        finally:
            self.open.remove(name)`, show: py`
def read(sheet, name):
    """The value of a cell, or the word circle."""
    try:
        return sheet[name]
    except ValueError:
        return "circle"

sheet = Sheet()
sheet["cups"] = 40
sheet["takings"] = lambda s: s["cups"] * 15
sheet["cups"] = 50
print(read(sheet, "takings"))`,
    cases: ["s = Sheet()\ns['cups'] = 40\ns['takings'] = lambda s: s['cups'] * 15\ns['cups'] = 50\nread(s, 'takings')", "read(Sheet(), 'X9')", "s = Sheet()\ns['A'] = lambda s: s['B'] + 1\ns['B'] = lambda s: s['A'] + 1\nread(s, 'A')", "s = Sheet()\ns['A'] = 2\ns['B'] = lambda s: s['A'] * s['A']\ns['C'] = lambda s: s['B'] + s['B']\nread(s, 'C')", "s = Sheet()\ns['A'] = lambda s: s['A']\nread(s, 'A')", "s = Sheet()\ns['A'] = lambda s: s['A']\nread(s, 'A')\ns['A'] = 7\nread(s, 'A')", "s = Sheet()\ns['A'] = lambda s: s['B']\ns['B'] = lambda s: s['A']\nread(s, 'A')\ns['B'] = 3\nread(s, 'A')", "s = Sheet()\ns['A'] = lambda s: s['B'] + 1\nread(s, 'A')"],
    slips: [["        try:\n            return content(self)\n        finally:\n            self.open.remove(name)", "        return content(self)", "A cell never leaves the list, so its second reading looks like a circle. Take it out again, also after an error."], ["self.cells.get(name, 0)", "self.cells[name]", "An empty cell gives a KeyError. It should count as 0."], ["        try:\n            return content(self)\n        finally:\n            self.open.remove(name)", "        result = content(self)\n        self.open.remove(name)\n        return result", "After an error, the line with remove is never reached, and the cell stays blocked. finally runs in both cases."]] },
};
