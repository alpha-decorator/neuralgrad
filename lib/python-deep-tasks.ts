/** The exercises of the Python Deep dive. `cases` are eight inputs, four public and then four private; a case may have lines before its last expression.
    What they give is in python-deep-wants.ts, worked out from the solutions by `npm run wants -- python-deep`. Run it after changing a case, and read the result. */
import { py } from "./lab.ts";
import type { Snippet, Task, Test } from "./python-code.ts";
import { shop, shopStands, tiny } from "./python-deep-files.ts";
import { practice } from "./python-deep-practice.ts";
import { wants } from "./python-deep-wants.ts";
import type { Slip } from "./python-slips.ts";

export type Raw = { file: string; title: string; level?: Task["level"]; text: string; hint: string; /** Code above the learner’s part, which stays as it is. */ given?: string; start: string; answer: string; /** Lines below, which try it out. */ show: string; cases: string[]; slips: Slip[]; also?: Test[]; files?: Snippet["files"] };

const lessons: Record<string, Raw> = {
  /* Better Python */
  dtLabel: { file: "label.py", title: "A label for the cup", text: "Guests have wishes. Write `label(item, **wishes)`. It returns the item, followed by every wish in the form `name=value`, all separated by commas: `label(\"tea\", sugar=2, ice=0)` gives `tea, sugar=2, ice=0`.", hint: "wishes is a dictionary. Start a list with the item, add f\"{name}={value}\" for each pair, and join the list with \", \".join(parts).",
    start: py`
def label(item, **wishes):
    # your code here
    pass`, answer: py`
def label(item, **wishes):
    parts = [item]
    for name, value in wishes.items():
        parts.append(f"{name}={value}")
    return ", ".join(parts)`, show: `print(label("tea", sugar=2, ice=0))`,
    cases: ["label('tea', sugar=2, ice=0)", "label('coffee')", "label('chai', milk='extra')", "label('tea', sugar=1, milk='none', size='large')", "label('water', ice=3)", "label('lassi', **{'sugar': 0})", "label('', a=1)", "label('tea', b=2, a=1)"],
    slips: [["return \", \".join(parts)", "return parts", "You return the list. The label is one text, so join the parts with \", \".join(parts)."], ["parts = [item]", "parts = []", "The wishes are there, but the item is missing. It is the first part of the list."], ["f\"{name}={value}\"", "f\"{name}\"", "Only the names of the wishes are there. .items() gives you the value as well, so put it behind the equals sign."]] },
  dtBusy: { file: "busy.py", title: "Where was it busy?", level: "Moderate", text: "`week` holds a list for each day, with one number for each stand. Write `busy(week, limit)`. It returns a list of pairs `(day, stand)`, both counted from 0, for every number above `limit`. Go through the days in order, and through the stands within each day.", hint: "enumerate gives a position together with each value. Two loops: for d, day in enumerate(week) for s, cups in enumerate(day), and then the condition.",
    start: py`
def busy(week, limit):
    # your code here
    pass`, answer: py`
def busy(week, limit):
    return [(d, s) for d, day in enumerate(week) for s, cups in enumerate(day) if cups > limit]`, show: `print(busy([[40, 36, 26], [38, 30, 29]], 35))`,
    cases: ["busy([[40, 36, 26], [38, 30, 29]], 35)", "busy([[10], [20], [30]], 15)", "busy([[1, 2], [3, 4]], 10)", "busy([], 5)", "busy([[5, 5]], 5)", "busy([[0, -1], [1, 0]], -1)", "busy([[], [9]], 0)", "busy([[7, 8, 9]], 7)"],
    slips: [["cups > limit", "cups >= limit", "A number that is exactly on the limit isn’t above it. Use >."], ["(d, s) for", "(s, d) for", "The two positions are swapped. The day comes first, then the stand."], ["(d, s) for", "cups for", "Those are the numbers themselves. The question asks where they stand, so return the two positions."]] },
  dtRanking: { file: "ranking.py", title: "First place, second place", level: "Moderate", text: "Write `ranking(stands)`. It gets a list of dictionaries such as `{\"name\": \"Park\", \"cups\": 26}`, and returns the names, the one with the most cups first. If two have the same number, the name that comes first in the alphabet wins.", hint: "A key may give back a tuple, and Python then compares its first values, and the second ones only if the first are equal: key=lambda s: (-s[\"cups\"], s[\"name\"]). The minus puts the largest number first.",
    start: py`
def ranking(stands):
    # your code here
    pass`, answer: py`
def ranking(stands):
    ordered = sorted(stands, key=lambda s: (-s["cups"], s["name"]))
    return [s["name"] for s in ordered]`, show: `print(ranking([{"name": "Park", "cups": 26}, {"name": "Station", "cups": 40}, {"name": "Market", "cups": 40}]))`,
    cases: ["ranking([{'name': 'Park', 'cups': 26}, {'name': 'Station', 'cups': 40}, {'name': 'Market', 'cups': 40}])", "ranking([{'name': 'B', 'cups': 1}, {'name': 'A', 'cups': 1}])", "ranking([{'name': 'A', 'cups': 1}, {'name': 'B', 'cups': 9}])", "ranking([])", "ranking([{'name': 'Park', 'cups': 0}])", "ranking([{'name': 'C', 'cups': 5}, {'name': 'B', 'cups': 5}, {'name': 'A', 'cups': 7}])", "ranking([{'name': 'X', 'cups': -1}, {'name': 'Y', 'cups': 0}])", "ranking([{'name': 'C', 'cups': 3}, {'name': 'A', 'cups': 3}, {'name': 'B', 'cups': 3}])"],
    slips: [["-s[\"cups\"], s", "s[\"cups\"], s", "The order starts with the smallest number. A minus in front of the cups turns it around, and leaves the alphabet as it is."], ["key=lambda s: (-s[\"cups\"], s[\"name\"])", "key=lambda s: -s[\"cups\"]", "The numbers are in order, but stands with the same number stay as they came in. Give back a tuple, with the name as its second value."], ["key=lambda s: (-s[\"cups\"], s[\"name\"])", "key=lambda s: (s[\"cups\"], s[\"name\"]), reverse=True", "reverse=True turns everything around, also the alphabet. Put a minus in front of the number instead."], ["return [s[\"name\"] for s in ordered]", "return ordered", "The order is right, but you return the whole dictionaries. Take only the name of each."]] },
  dtEnds: { file: "ends.py", title: "Both ends and the middle", text: "Write `ends(values)`. It returns a tuple with three parts: the first value, the last value, and a list of everything between them. There are always at least two values.", hint: "A star may also stand in the middle: first, *middle, last = values.",
    start: py`
def ends(values):
    # your code here
    pass`, answer: py`
def ends(values):
    first, *middle, last = values
    return first, last, middle`, show: `print(ends([40, 36, 26, 38]))`,
    cases: ["ends([40, 36, 26, 38])", "ends([1, 2])", "ends(['Mon', 'Tue', 'Wed'])", "ends((5, 6, 7))", "ends([0, 0, 0, 0])", "ends('tea')", "ends([[1], [2], [3]])", "ends([None, 1])"],
    slips: [["return first, last, middle", "return first, middle, last", "All three parts are there, in another order. The question asks for the first value, the last value, and then the middle."], ["first, *middle, last = values", "first, last, *middle = values", "The star has to stand in the middle: first, *middle, last. Otherwise, last is only the second value."], ["return first, last, middle", "return first, last, *middle", "The star spreads the middle out, so its values stand beside the others. Here it should stay a list."]] },
  dtSettings: { file: "settings.py", title: "Settings with defaults", text: "A coffee machine has settings: `heat` is 90, `cups` is 1 and `milk` is `False`, unless somebody says otherwise. Write `settings(**wishes)`. It returns a dictionary with all three, in which the wishes replace the defaults. Then it adds a key `large`, which is `True` if `cups` is above 4.", hint: "Two stars also spread a dictionary inside another one, and later values win: {**defaults, **wishes}.",
    start: py`
def settings(**wishes):
    defaults = {"heat": 90, "cups": 1, "milk": False}
    # your code here
    pass`, answer: py`
def settings(**wishes):
    defaults = {"heat": 90, "cups": 1, "milk": False}
    result = {**defaults, **wishes}
    result["large"] = result["cups"] > 4
    return result`, show: `print(settings(cups=6))`,
    cases: ["settings(cups=6)", "settings()", "settings(milk=True, heat=80)", "settings(cups=4)", "settings(cups=5, milk=True)", "settings(heat=0)", "settings(cups=0)", "settings(heat=95, cups=10, milk=True)"],
    slips: [["{**defaults, **wishes}", "{**wishes, **defaults}", "The defaults come last, so they overwrite the wishes. Later values win: put the wishes at the end."], ["result[\"cups\"] > 4", "result[\"cups\"] >= 4", "Four cups aren’t more than four. Use >."], ["result[\"cups\"] > 4", "defaults[\"cups\"] > 4", "You ask the defaults, and there cups is always 1. Ask the finished dictionary."]] },
  dtColumns: { file: "columns.py", title: "Rows become columns", level: "Moderate", text: "Write `columns(rows)`. It turns a table around: the first list of the result holds the first value of every row, the second list the second values, and so on. An empty table gives an empty list. All rows have the same length.", hint: "zip(*rows) hands every row to zip as an argument of its own, and zip then goes through them side by side. It gives tuples, so turn each into a list.",
    start: py`
def columns(rows):
    # your code here
    pass`, answer: py`
def columns(rows):
    return [list(column) for column in zip(*rows)]`, show: `print(columns([[40, 36, 26], [38, 30, 29]]))`,
    cases: ["columns([[40, 36, 26], [38, 30, 29]])", "columns([[1, 2], [3, 4], [5, 6]])", "columns([[7, 8, 9]])", "columns([])", "columns([[1], [2]])", "columns([['Mon', 42], ['Tue', 36]])", "columns([[0]])", "columns([[1, 2], [1, 2]])"],
    slips: [["zip(*rows)", "zip(rows)", "Without the star, zip gets one single list, the whole table. The star hands over each row as an argument of its own."], ["[list(column) for column in zip(*rows)]", "list(zip(*rows))", "The values are in the right places, but each column is a tuple. Turn each one into a list."], ["zip(*rows)", "rows", "That is the table as it was. Its rows should become columns."]] },

  /* Classes and objects */
  dtTill: { file: "till.py", title: "A till that can’t go below zero", text: "Write a class `Till`. A new till holds `amount` rupees, or 0 if nothing is given. `put(rupees)` adds money. `take(rupees)` removes money and returns `True`. If there isn’t enough, it changes nothing and returns `False`. The money is in the attribute `amount`.", hint: "Three methods: __init__(self, amount=0), put and take. In take, deal with the special case first: if rupees > self.amount: return False.",
    start: py`
class Till:
    # your code here
    pass`, answer: py`
class Till:
    def __init__(self, amount=0):
        self.amount = amount

    def put(self, rupees):
        self.amount = self.amount + rupees

    def take(self, rupees):
        if rupees > self.amount:
            return False
        self.amount = self.amount - rupees
        return True`, show: py`
till = Till(100)
till.put(50)
print(till.take(30), till.amount)`,
    cases: ["t = Till(100)\nt.put(50)\nt.take(30)\nt.amount", "t = Till(20)\nt.take(30)", "Till().amount", "a = Till(5)\nb = Till(9)\na.put(1)\n(a.amount, b.amount)", "t = Till(20)\nt.take(20)", "t = Till(20)\nt.take(30)\nt.amount", "t = Till()\nt.put(5)\nt.take(2)\nt.amount", "t = Till(20)\nt.take(20)\nt.amount"],
    slips: [["rupees > self.amount", "rupees >= self.amount", "Taking everything is allowed. Refuse only if somebody wants more than there is."], ["        if rupees > self.amount:\n            return False\n", "", "The till goes below zero. Before you take money out, check whether there is enough."], ["        self.amount = self.amount - rupees\n        return True", "        self.amount = self.amount - rupees", "The money is taken out, but the method doesn’t say so. End it with return True."], ["self.amount = self.amount + rupees", "self.amount = rupees", "put replaces the money that was there. Add to it: self.amount + rupees."]] },
  dtHelpers: { file: "helpers.py", title: "Whose helpers are they?", level: "Moderate", text: "Asha signs up at the Market, and suddenly she is on the list of the Park as well. No error appears. Repair the class, so that every stand has a list of its own.", hint: "helpers = [] stands in the class, so there is only one list for everyone. Make a new list for each object, in __init__.",
    start: py`
class Stand:
    helpers = []

    def __init__(self, name):
        self.name = name

    def join(self, helper):
        self.helpers.append(helper)`, answer: py`
class Stand:
    def __init__(self, name):
        self.name = name
        self.helpers = []

    def join(self, helper):
        self.helpers.append(helper)`, show: py`
market = Stand("Market")
park = Stand("Park")
market.join("Asha")
print(market.helpers, park.helpers)`,
    cases: ["a = Stand('A')\nb = Stand('B')\na.join('Asha')\n(a.helpers, b.helpers)", "a = Stand('A')\na.join('Ravi')\na.join('Meera')\na.helpers", "Stand('New').helpers", "a = Stand('A')\nb = Stand('B')\na.join('x')\nb.join('y')\n(a.helpers, b.helpers)", "Stand('Park').name", "a = Stand('A')\na.join('Asha')\na.helpers", "a = Stand('A')\nb = a\nb.join('z')\na.helpers", "a = Stand('A')\nb = Stand('B')\nb.join('y')\nlen(a.helpers)"],
    slips: [["        self.helpers.append(helper)", "        self.helpers = [helper]", "Each new helper replaces the list, so only the last one is left. Add to the list with append."], ["        self.helpers = []", "        helpers = []", "helpers without self. is an ordinary name inside __init__, and it is gone when __init__ ends. Store the list in the object: self.helpers = []."]] },
  dtThermos: { file: "thermos.py", title: "The thermos flask", text: "Write a class `Thermos(capacity)`. It starts empty. `fill(ml)` pours tea in, but never more than fits. `pour(ml)` takes tea out, and returns how much really came out, because there may be less left than you want. The attribute `content` says how much is inside.", hint: "min helps twice. After filling: min(self.capacity, self.content + ml). When pouring: out = min(ml, self.content).",
    start: py`
class Thermos:
    # your code here
    pass`, answer: py`
class Thermos:
    def __init__(self, capacity):
        self.capacity = capacity
        self.content = 0

    def fill(self, ml):
        self.content = min(self.capacity, self.content + ml)

    def pour(self, ml):
        out = min(ml, self.content)
        self.content = self.content - out
        return out`, show: py`
flask = Thermos(1000)
flask.fill(800)
print(flask.pour(300), flask.content)`,
    cases: ["t = Thermos(1000)\nt.fill(800)\nt.pour(300)", "t = Thermos(1000)\nt.fill(800)\nt.fill(800)\nt.content", "t = Thermos(500)\nt.fill(200)\nt.pour(300)", "Thermos(500).content", "t = Thermos(500)\nt.fill(200)\nt.pour(300)\nt.content", "t = Thermos(500)\nt.fill(500)\nt.pour(500)\nt.content", "t = Thermos(300)\nt.pour(100)", "a = Thermos(100)\nb = Thermos(100)\na.fill(50)\nb.content"],
    slips: [["min(self.capacity, self.content + ml)", "self.content + ml", "The flask overflows. It never holds more than its capacity, so take the smaller of the two numbers."], ["out = min(ml, self.content)", "out = ml", "More came out than was inside. You can only pour what is left."], ["        return out", "        return self.content", "That is what is left inside. The question asks how much came out."], ["min(self.capacity, self.content + ml)", "min(self.capacity, ml)", "The second filling replaces the first. Add the new tea to what is already inside."]] },
  dtMean: { file: "mean.py", title: "A mean that never stores the numbers", level: "Moderate", text: "Write a class `Mean`. `add(value)` takes in one more number, and `value()` returns the mean of all numbers so far, or 0 if there are none. Keep only the sum and the count, and not the numbers, so that it also works for a billion of them.", hint: "Two attributes: self.total and self.count, both 0 at first. add changes both. value divides one by the other, after checking that count isn’t 0. Don’t call an attribute value, because the method already has this name.",
    start: py`
class Mean:
    # your code here
    pass`, answer: py`
class Mean:
    def __init__(self):
        self.total = 0
        self.count = 0

    def add(self, value):
        self.total = self.total + value
        self.count = self.count + 1

    def value(self):
        if self.count == 0:
            return 0
        return self.total / self.count`, show: py`
mean = Mean()
mean.add(40)
mean.add(36)
print(mean.value())`,
    cases: ["m = Mean()\nm.add(40)\nm.add(36)\nm.value()", "Mean().value()", "m = Mean()\nm.add(5)\nm.value()", "m = Mean()\nfor x in [1, 2, 3, 4]:\n    m.add(x)\nm.value()", "m = Mean()\nm.add(-3)\nm.add(3)\nm.value()", "m = Mean()\nm.add(2)\nm.value()\nm.add(4)\nm.value()", "a = Mean()\nb = Mean()\na.add(9)\nb.value()", "m = Mean()\nm.add(0)\nm.add(1)\nm.value()"],
    slips: [["return self.total / self.count", "return self.total", "That is the sum. Divide it by how many numbers there were."], ["        if self.count == 0:\n            return 0\n", "", "Without any numbers, you divide by 0. Deal with that case first."], ["self.total = self.total + value", "self.total = value", "Only the last number is kept. Add each new one to the total."]] },
  dtLine: { file: "line.py", title: "First come, first served", text: "Write a class `Line` for the people who wait. `join(name)` puts somebody at the end. `serve()` takes the first person out of the line and returns the name, or `None` if nobody is waiting. `waiting()` returns how many people are in the line.", hint: "Keep a list in self.people. append puts a name at the end, and pop(0) takes out the first one.",
    start: py`
class Line:
    # your code here
    pass`, answer: py`
class Line:
    def __init__(self):
        self.people = []

    def join(self, name):
        self.people.append(name)

    def serve(self):
        if self.waiting() == 0:
            return None
        return self.people.pop(0)

    def waiting(self):
        return len(self.people)`, show: py`
line = Line()
line.join("Asha")
line.join("Ravi")
print(line.serve(), line.waiting())`,
    cases: ["l = Line()\nl.join('Asha')\nl.join('Ravi')\nl.serve()", "l = Line()\nl.join('Asha')\nl.join('Ravi')\nl.serve()\nl.waiting()", "Line().serve()", "Line().waiting()", "l = Line()\nl.join('a')\nl.join('b')\nl.join('c')\n[l.serve(), l.serve(), l.serve(), l.serve()]", "a = Line()\nb = Line()\na.join('x')\nb.waiting()", "l = Line()\nl.join('a')\nl.serve()\nl.join('b')\nl.serve()", "l = Line()\nl.join('a')\nl.join('a')\nl.waiting()"],
    slips: [["pop(0)", "pop()", "pop() without a number takes the last one, so whoever came last is served first. Take position 0."], ["self.people.pop(0)", "self.people[0]", "The first person is served, but still stands in the line. pop(0) also takes them out."], ["        if self.waiting() == 0:\n            return None\n", "", "If nobody is waiting, there is nothing to take out, and pop stops with an IndexError. Check that first."]] },

  /* Inheritance */
  dtLog: { file: "log.py", title: "A till that keeps a diary", level: "Moderate", text: "`Till` is finished. Write a child class `DiaryTill`. It does the same, but also has a list `diary`, to which every `put` adds the amount. Use the methods of the parent instead of copying them.", hint: "__init__(self, amount=0) calls super().__init__(amount) and then makes the list. put calls super().put(rupees), and then appends to the diary.",
    given: py`
class Till:
    def __init__(self, amount=0):
        self.amount = amount

    def put(self, rupees):
        self.amount = self.amount + rupees`,
    start: py`
class DiaryTill(Till):
    # your code here
    pass`, answer: py`
class DiaryTill(Till):
    def __init__(self, amount=0):
        super().__init__(amount)
        self.diary = []

    def put(self, rupees):
        super().put(rupees)
        self.diary.append(rupees)`, show: py`
till = DiaryTill(100)
till.put(50)
print(till.amount, till.diary)`,
    cases: ["t = DiaryTill(100)\nt.put(50)\n(t.amount, t.diary)", "DiaryTill().diary", "t = DiaryTill()\nt.put(5)\nt.put(7)\nt.diary", "t = DiaryTill()\nt.put(5)\nt.put(7)\nt.amount", "DiaryTill(30).amount", "a = DiaryTill()\nb = DiaryTill()\na.put(1)\nb.diary", "isinstance(DiaryTill(), Till)", "t = DiaryTill(1)\nt.put(0)\nt.diary"],
    slips: [["        super().__init__(amount)\n", "", "The parent’s __init__ never runs, so the object has no amount. Call super().__init__(amount) first."], ["        super().put(rupees)\n", "", "The diary is right, but the money never arrives. The parent’s put adds it, so call super().put(rupees)."], ["super().__init__(amount)", "super().__init__()", "The starting amount is lost on the way. Hand it on: super().__init__(amount)."]] },
  dtMenuItem: { file: "order.py", title: "Three kinds of price", text: "`Item` is the parent. Write two children that only replace `price`. `Large` costs 10 rupees more than its `base`. `Regulars` get a discount of 10 percent: `price` is the base minus a tenth of it. Don’t touch `bill`.", hint: "Each child needs one method, price(self). self.base comes from the parent. 10 percent of it is self.base * 10 / 100.",
    given: py`
class Item:
    def __init__(self, base):
        self.base = base

    def price(self):
        return self.base

    def bill(self, cups):
        return cups * self.price()`,
    start: py`
class Large(Item):
    # your code here
    pass

class Regulars(Item):
    # your code here
    pass`, answer: py`
class Large(Item):
    def price(self):
        return self.base + 10

class Regulars(Item):
    def price(self):
        return self.base - self.base * 10 / 100`, show: `print(Large(15).bill(2), Regulars(20).bill(2))`,
    cases: ["Large(15).bill(2)", "Regulars(20).bill(2)", "Large(20).price()", "Regulars(50).price()", "Regulars(0).price()", "Large(0).bill(3)", "Regulars(40).bill(3)", "[item.price() for item in [Item(15), Large(15), Regulars(30)]]"],
    slips: [["self.base * 10 / 100", "10", "You take the percentage off as if it were rupees. First work out how much it is: base times 10, divided by 100."], ["return self.base + 10", "return 10", "Large costs 10 more than its base, so the base has to be in the sum."], ["return self.base - self.base * 10 / 100", "return self.base * 10 / 100", "That is the discount itself. Take it off the base."]] },
  dtForgot: { file: "ice.py", title: "Where are the cups?", text: "The Park sells iced tea now. But the program stops with an AttributeError: the object has no `cups`. Read the class, find out why, and repair it. `sell` should also use up 3 ice cubes for each cup.", hint: "IceStand has an __init__ of its own, so the one of the parent doesn’t run by itself. Call it with super().__init__(name).",
    given: py`
class Stand:
    def __init__(self, name):
        self.name = name
        self.cups = 0

    def sell(self, cups):
        self.cups = self.cups + cups`,
    start: py`
class IceStand(Stand):
    def __init__(self, name, ice):
        self.ice = ice

    def sell(self, cups):
        self.cups = self.cups + cups`, answer: py`
class IceStand(Stand):
    def __init__(self, name, ice):
        super().__init__(name)
        self.ice = ice

    def sell(self, cups):
        super().sell(cups)
        self.ice = self.ice - cups * 3`, show: py`
park = IceStand("Park", 100)
park.sell(4)
print(park.name, park.cups, park.ice)`,
    cases: ["p = IceStand('Park', 100)\np.sell(4)\n(p.cups, p.ice)", "IceStand('Park', 100).name", "p = IceStand('Park', 30)\np.sell(2)\np.sell(3)\np.ice", "IceStand('Market', 5).cups", "p = IceStand('Park', 9)\np.sell(0)\n(p.cups, p.ice)", "p = IceStand('Park', 3)\np.sell(1)\np.ice", "p = IceStand('A', 50)\nq = IceStand('B', 50)\np.sell(1)\nq.ice", "IceStand('Park', 7).ice"],
    slips: [["        self.ice = self.ice - cups * 3", "        self.ice = self.ice - 3", "Three cubes are used for each cup, and not for the whole order. Multiply by the number of cups."], ["        super().__init__(name)\n", "        self.name = name\n", "Now the name is there, but not the cups. The parent’s __init__ sets both, and everything that is added to it later. Call it."], ["        super().sell(cups)\n", "", "The ice is used up, but the cups are never counted. The parent’s sell does that."]] },
  dtModels: { file: "models.py", title: "Two models, one test", level: "Moderate", text: "`Model` can already measure how wrong it is, but it can’t predict. Write two children. `Constant(value)` always predicts the same value. `Line(w, b)` predicts `w * x + b`. The method `error` must work for both, without a change.", hint: "Each child needs __init__ to store its numbers, and predict(self, x). error calls self.predict(x), so it finds the one of the child.",
    given: py`
class Model:
    def predict(self, x):
        raise NotImplementedError("write predict() in the child class")

    def error(self, xs, ys):
        misses = [abs(self.predict(x) - y) for x, y in zip(xs, ys)]
        return sum(misses) / len(misses)`,
    start: py`
class Constant(Model):
    # your code here
    pass

class Line(Model):
    # your code here
    pass`, answer: py`
class Constant(Model):
    def __init__(self, value):
        self.value = value

    def predict(self, x):
        return self.value

class Line(Model):
    def __init__(self, w, b):
        self.w = w
        self.b = b

    def predict(self, x):
        return self.w * x + self.b`, show: py`
xs, ys = [1, 2, 3], [12, 14, 16]
print(Constant(14).error(xs, ys), Line(2, 10).error(xs, ys))`,
    cases: ["Line(2, 10).predict(3)", "Constant(14).predict(3)", "Line(2, 10).error([1, 2, 3], [12, 14, 16])", "Constant(14).error([1, 2, 3], [12, 14, 18])", "Line(0, 5).predict(100)", "Line(-4, 160).predict(10)", "Constant(0).error([1], [-3])", "[m.predict(2) for m in [Constant(1), Line(3, 4)]]"],
    slips: [["return self.w * x + self.b", "return self.w * x", "The line always goes through 0. Add b, the value at x = 0."], ["return self.value", "return x", "A constant model ignores its input. It gives back the value that it was made with."], ["return self.w * x + self.b", "return self.w + self.b * x", "w and b have changed places. w is multiplied by x, and b is added."]] },

  /* Special methods */
  dtVector: { file: "vector.py", title: "Trips across the town", level: "Moderate", text: "A trip goes some blocks to the east and some to the north. Complete the class `Trip`: `+` joins two trips, `*` with a number repeats a trip, `==` compares two trips, and `repr` gives `Trip(3, 4)`.", hint: "Four methods: __add__(self, other), __mul__(self, times), __eq__(self, other) and __repr__(self). The first two return a new Trip.",
    start: py`
class Trip:
    def __init__(self, east, north):
        self.east = east
        self.north = north

    # your code here`, answer: py`
class Trip:
    def __init__(self, east, north):
        self.east = east
        self.north = north

    def __add__(self, other):
        return Trip(self.east + other.east, self.north + other.north)

    def __mul__(self, times):
        return Trip(self.east * times, self.north * times)

    def __eq__(self, other):
        return self.east == other.east and self.north == other.north

    def __repr__(self):
        return f"Trip({self.east}, {self.north})"`, show: `print(Trip(1, 2) + Trip(3, 4), Trip(1, 2) * 3)`,
    cases: ["repr(Trip(1, 2) + Trip(3, 4))", "repr(Trip(1, 2) * 3)", "Trip(1, 2) == Trip(1, 2)", "Trip(1, 2) == Trip(2, 1)", "a = Trip(1, 1)\nb = a + Trip(5, 5)\nrepr(a)", "Trip(1, 2) == Trip(1, 3)", "repr(Trip(-1, 0) * 0)", "repr(Trip(1, 0) + Trip(0, 1) * 2)"],
    slips: [["self.east == other.east and self.north == other.north", "self.east == other.east", "Two trips that go equally far to the east can still differ to the north. Compare both."], ["return Trip(self.east * times, self.north * times)", "return Trip(self.east * times, self.north)", "Only the way to the east was repeated. Both numbers have to be multiplied."], ["return Trip(self.east + other.east, self.north + other.north)", "self.east = self.east + other.east\n        self.north = self.north + other.north\n        return self", "a + b changed a itself. With numbers, 2 + 3 leaves the 2 alone, so make a new Trip."]] },
  dtPairs: { file: "pairs.py", title: "Examples for a model", text: "A model learns from pairs: an input and the right answer. Write a class `Pairs(xs, ys)`, made from two lists of the same length. `len(pairs)` is the number of pairs, and `pairs[i]` is the tuple of `xs[i]` and `ys[i]`.", hint: "Store both lists in __init__. __len__ returns the length of one of them. __getitem__(self, i) returns self.xs[i], self.ys[i].",
    start: py`
class Pairs:
    # your code here
    pass`, answer: py`
class Pairs:
    def __init__(self, xs, ys):
        self.xs = xs
        self.ys = ys

    def __len__(self):
        return len(self.xs)

    def __getitem__(self, i):
        return self.xs[i], self.ys[i]`, show: py`
pairs = Pairs([20, 25, 30], [160, 140, 120])
print(len(pairs), pairs[0])`,
    cases: ["Pairs([20, 25, 30], [160, 140, 120])[0]", "len(Pairs([20, 25, 30], [160, 140, 120]))", "Pairs([1, 2], ['a', 'b'])[-1]", "list(Pairs([1, 2], [3, 4]))", "len(Pairs([], []))", "[y for x, y in Pairs([1, 2], [3, 4])]", "Pairs([5], [6])[0]", "list(Pairs([], []))"],
    slips: [["return self.xs[i], self.ys[i]", "return self.xs[i]", "That is only the input. A pair needs the right answer as well."], ["return len(self.xs)", "return len(self.xs) + len(self.ys)", "You count both lists. One input and one answer together are one pair."], ["return self.xs[i], self.ys[i]", "return [self.xs[i], self.ys[i]]", "Your pairs are lists. With a comma and no brackets, Python makes a tuple."]] },
  dtBasket: { file: "basket.py", title: "A basket that counts", text: "Write a class `Basket`. `add(item, cups=1)` puts something in. `basket[\"tea\"]` says how many teas are in it, and 0 if there are none. `len(basket)` is the number of all cups together. `\"tea\" in basket` is `True` if there is at least one; Python calls `__contains__(self, item)` for this.", hint: "A dictionary inside does the work. get(item, 0) helps in add and in __getitem__. For len, add up the values.",
    start: py`
class Basket:
    # your code here
    pass`, answer: py`
class Basket:
    def __init__(self):
        self.items = {}

    def add(self, item, cups=1):
        self.items[item] = self.items.get(item, 0) + cups

    def __getitem__(self, item):
        return self.items.get(item, 0)

    def __len__(self):
        return sum(self.items.values())

    def __contains__(self, item):
        return self.items.get(item, 0) > 0`, show: py`
basket = Basket()
basket.add("tea", 2)
basket.add("coffee")
print(len(basket), basket["tea"], "chai" in basket)`,
    cases: ["b = Basket()\nb.add('tea', 2)\nb.add('coffee')\nlen(b)", "b = Basket()\nb.add('tea', 2)\nb.add('tea')\nb['tea']", "Basket()['tea']", "b = Basket()\nb.add('tea')\n('tea' in b, 'chai' in b)", "len(Basket())", "a = Basket()\nb = Basket()\na.add('tea')\nlen(b)", "b = Basket()\nb.add('tea', 0)\n'tea' in b", "b = Basket()\nb.add('a', 3)\nb.add('b', 4)\n(b['a'], b['b'], len(b))"],
    slips: [["return sum(self.items.values())", "return len(self.items)", "That is the number of different drinks. Two teas are one kind, but two cups, so add up the values."], ["self.items[item] = self.items.get(item, 0) + cups", "self.items[item] = cups", "The second tea replaces the first. Add to what is already there."], ["return self.items.get(item, 0) > 0", "return item in self.items", "A drink with 0 cups has a key in the dictionary, but it isn’t in the basket. Look at the number."]] },
  dtGrid: { file: "grid.py", title: "A table with two numbers in brackets", level: "Moderate", text: "NumPy, a library for tables of numbers, allows `grid[1, 2]` for row 1 and column 2. Build a small version. `Grid(rows, columns)` starts full of zeros. `grid[r, c]` reads a field, `grid[r, c] = value` changes it, and the attribute `shape` is the tuple `(rows, columns)`.", hint: "With a comma in the brackets, Python hands over one tuple. Take it apart in the first line: r, c = place. Each row needs a list of its own: [[0] * columns for _ in range(rows)].",
    start: py`
class Grid:
    # your code here
    pass`, answer: py`
class Grid:
    def __init__(self, rows, columns):
        self.shape = (rows, columns)
        self.rows = [[0] * columns for _ in range(rows)]

    def __getitem__(self, place):
        r, c = place
        return self.rows[r][c]

    def __setitem__(self, place, value):
        r, c = place
        self.rows[r][c] = value`, show: py`
grid = Grid(2, 3)
grid[1, 2] = 7
print(grid[1, 2], grid[0, 2], grid.shape)`,
    cases: ["g = Grid(2, 3)\ng[1, 2] = 7\ng[1, 2]", "g = Grid(2, 3)\ng[1, 2] = 7\ng[0, 2]", "Grid(2, 3).shape", "Grid(1, 1)[0, 0]", "g = Grid(3, 2)\ng[0, 1] = 4\n[g[r, 1] for r in range(3)]", "g = Grid(3, 2)\ng[-1, -1] = 5\ng[2, 1]", "Grid(4, 1).shape", "g = Grid(2, 2)\ng[0, 0] = 1\ng[0, 0] = 2\ng[0, 0]"],
    slips: [["[[0] * columns for _ in range(rows)]", "[[0] * columns] * rows", "One change appears in every row, because * repeats the same list instead of making new ones. Build a new list for each row."], ["self.shape = (rows, columns)", "self.shape = (columns, rows)", "The shape is the wrong way round. Rows come first, then columns."], ["return self.rows[r][c]", "return self.rows[r]", "That is a whole row. Take the column from it as well."]] },
  dtPoly: { file: "curve.py", title: "A curve that you can call", level: "Moderate", text: "Write a class `Curve(numbers)`. `Curve([5, 0, 2])` stands for 5 + 0 · x + 2 · x². An object can be called: `curve(3)` works out the value at x = 3. An empty list gives 0.", hint: "enumerate gives the position i together with each number, and the position is the power: number * x ** i. Add all of them up.",
    start: py`
class Curve:
    # your code here
    pass`, answer: py`
class Curve:
    def __init__(self, numbers):
        self.numbers = numbers

    def __call__(self, x):
        return sum(number * x ** i for i, number in enumerate(self.numbers))`, show: py`
curve = Curve([5, 0, 2])
print(curve(3))`,
    cases: ["Curve([5, 0, 2])(3)", "Curve([160, -4])(10)", "Curve([7])(100)", "Curve([])(2)", "Curve([1, 1, 1])(0)", "Curve([0, 0, 0, 1])(-2)", "c = Curve([0, 1])\n[c(x) for x in range(3)]", "Curve([1, 2])(0.5)"],
    slips: [["enumerate(self.numbers)", "enumerate(self.numbers, start=1)", "All the powers are too high by one. The first number stands alone, which is x to the power 0."], ["number * x ** i", "number * x * i", "You multiplied by the position. The position is a power: x ** i."], ["number * x ** i", "(number * x) ** i", "Only x gets the power, and not the number in front of it. Without the brackets, ** comes before *."]] },

  /* Building with objects */
  dtBusiness: { file: "business.py", title: "The whole business", level: "Moderate", text: "`Stand` is finished. Write `Business`, which holds its stands by their names. `open(name, price=15)` makes a new stand. `sell(name, cups)` hands the sale on to the right stand. `takings()` adds up all the stands, and `report()` returns a dictionary with the takings of each stand.", hint: "Keep a dictionary self.stands. open stores Stand(name, price) in it. sell is one line: self.stands[name].sell(cups).",
    given: py`
class Stand:
    def __init__(self, name, price):
        self.name = name
        self.price = price
        self.cups = 0

    def sell(self, cups):
        self.cups = self.cups + cups

    def takings(self):
        return self.cups * self.price`,
    start: py`
class Business:
    # your code here
    pass`, answer: py`
class Business:
    def __init__(self):
        self.stands = {}

    def open(self, name, price=15):
        self.stands[name] = Stand(name, price)

    def sell(self, name, cups):
        self.stands[name].sell(cups)

    def takings(self):
        return sum(stand.takings() for stand in self.stands.values())

    def report(self):
        return {name: stand.takings() for name, stand in self.stands.items()}`, show: py`
shop = Business()
shop.open("Station")
shop.open("Park", 20)
shop.sell("Station", 4)
shop.sell("Park", 3)
print(shop.takings(), shop.report())`,
    cases: ["b = Business()\nb.open('A')\nb.open('B', 20)\nb.sell('A', 4)\nb.sell('B', 3)\nb.takings()", "b = Business()\nb.open('A')\nb.open('B', 20)\nb.sell('B', 3)\nb.report()", "Business().takings()", "Business().report()", "b = Business()\nb.open('A')\nb.sell('A', 1)\nb.sell('A', 1)\nb.report()", "b = Business()\nc = Business()\nb.open('A')\nc.report()", "b = Business()\nb.open('A', 0)\nb.sell('A', 9)\nb.takings()", "b = Business()\nb.open('X', 25)\nb.sell('X', 2)\nb.takings()"],
    slips: [["{name: stand.takings() for", "{name: stand.cups for", "Those are the cups. The report should say how much money each stand took in."], ["self.stands[name] = Stand(name, price)", "self.stands[name] = Stand(name, 15)", "The price that was given is ignored. Hand it on to the stand."], ["return sum(stand.takings() for stand in self.stands.values())", "return sum(stand.cups for stand in self.stands.values()) * 15", "That works only as long as every cup costs 15 rupees. Each stand knows its own price, so ask it for its takings."]] },
  dtRecipe: { file: "recipe.py", title: "A recipe as a data class", text: "Write a data class `Recipe` with three fields: `name`, a text, `water`, the milliliters of water, and `spices`, a list that is empty if nothing is given. Its method `for_guests(n)` returns a new `Recipe` with n times the water, and the same name and spices.", hint: "from dataclasses import dataclass, field is already there. The list needs field(default_factory=list). The method returns Recipe(self.name, self.water * n, self.spices).",
    start: py`
from dataclasses import dataclass, field

@dataclass
class Recipe:
    # your code here
    pass`, answer: py`
from dataclasses import dataclass, field

@dataclass
class Recipe:
    name: str
    water: int
    spices: list[str] = field(default_factory=list)

    def for_guests(self, n):
        return Recipe(self.name, self.water * n, self.spices)`, show: py`
chai = Recipe("chai", 120, ["ginger"])
print(chai.for_guests(3))`,
    cases: ["Recipe('chai', 120, ['ginger']).for_guests(3).water", "Recipe('tea', 150).spices", "Recipe('tea', 150) == Recipe('tea', 150)", "repr(Recipe('tea', 150))", "r = Recipe('tea', 150)\nr.for_guests(2)\nr.water", "a = Recipe('a', 1)\nb = Recipe('b', 1)\na.spices.append('x')\nb.spices", "Recipe('chai', 100, ['clove']).for_guests(2).spices", "Recipe('chai', 100).for_guests(0).water"],
    slips: [["return Recipe(self.name, self.water * n, self.spices)", "self.water = self.water * n\n        return self", "The original recipe has changed. The method should leave it alone and return a new one."], ["return Recipe(self.name, self.water * n, self.spices)", "return Recipe(self.name, self.water * n)", "The spices were lost on the way. Hand them on as the third value."], ["return Recipe(self.name, self.water * n, self.spices)", "return self.water * n", "That is only the amount of water. The question asks for a whole new Recipe."]] },
  dtHeat: { file: "heat.py", title: "One temperature, two scales", level: "Moderate", text: "Write a class `Heat(celsius)`. The property `fahrenheit` gives the same temperature on the other scale: celsius times 9, divided by 5, plus 32. It can also be set: after `h.fahrenheit = 212`, `h.celsius` is 100. The class method `Heat.from_fahrenheit(value)` makes a new object.", hint: "Store only celsius. The setter turns the formula around: (value - 32) * 5 / 9. In the class method, return cls(...) with the same formula.",
    start: py`
class Heat:
    def __init__(self, celsius):
        self.celsius = celsius

    # your code here`, answer: py`
class Heat:
    def __init__(self, celsius):
        self.celsius = celsius

    @property
    def fahrenheit(self):
        return self.celsius * 9 / 5 + 32

    @fahrenheit.setter
    def fahrenheit(self, value):
        self.celsius = (value - 32) * 5 / 9

    @classmethod
    def from_fahrenheit(cls, value):
        return cls((value - 32) * 5 / 9)`, show: py`
h = Heat(100)
print(h.fahrenheit)
print(Heat.from_fahrenheit(32).celsius)`,
    cases: ["Heat(100).fahrenheit", "h = Heat(0)\nh.fahrenheit = 212\nh.celsius", "Heat.from_fahrenheit(32).celsius", "Heat(-40).fahrenheit", "h = Heat(0)\nh.celsius = 10\nh.fahrenheit", "Heat.from_fahrenheit(212).fahrenheit", "h = Heat(50)\nh.fahrenheit = 32\nh.celsius", "Heat(20).fahrenheit"],
    slips: [["return self.celsius * 9 / 5 + 32", "return (self.celsius + 32) * 9 / 5", "The 32 comes last. Multiply first, and then add it."], ["        self.celsius = (value - 32) * 5 / 9", "        self.celsius = value - 32 * 5 / 9", "Brackets are missing. First take away 32, and then multiply. Without brackets, Python multiplies first."], ["        return cls((value - 32) * 5 / 9)", "        return cls(value)", "The new object thinks that its Fahrenheit number is Celsius. Convert it before you hand it to cls."]] },

  dtShelf: { file: "shelf.py", title: "The shelf with the supplies", level: "Moderate", text: "Write a data class `Supply` with the fields `name`, `amount` and `needed`, and a property `missing`: how much has to be bought, and 0 if there is enough. Then write `Shelf`. `add(supply)` puts a supply on it. `use(name, amount)` takes some away, and raises a `ValueError` if there isn’t enough. `shopping()` returns a dictionary with everything that is missing, and how much of it.", hint: "missing is max(0, self.needed - self.amount). The shelf keeps a dictionary from the name to the Supply. shopping goes through its values, and asks each one for missing.",
    start: py`
from dataclasses import dataclass

@dataclass
class Supply:
    # your code here
    pass

class Shelf:
    # your code here
    pass`, answer: py`
from dataclasses import dataclass

@dataclass
class Supply:
    name: str
    amount: int
    needed: int

    @property
    def missing(self):
        return max(0, self.needed - self.amount)

class Shelf:
    def __init__(self):
        self.supplies = {}

    def add(self, supply):
        self.supplies[supply.name] = supply

    def use(self, name, amount):
        supply = self.supplies[name]
        if amount > supply.amount:
            raise ValueError(f"only {supply.amount} of {name} left")
        supply.amount = supply.amount - amount

    def shopping(self):
        return {s.name: s.missing for s in self.supplies.values() if s.missing > 0}`, show: py`
def shelf(*rows):
    """A shelf with these supplies."""
    result = Shelf()
    for row in rows:
        result.add(Supply(*row))
    return result

stock = shelf(("milk", 10, 8), ("sugar", 2, 5))
stock.use("milk", 6)
print(stock.shopping())`,
    cases: ["s = shelf(('milk', 10, 8), ('sugar', 2, 5))\ns.use('milk', 6)\ns.shopping()", "Supply('tea', 3, 10).missing", "Supply('tea', 10, 3).missing", "Shelf().shopping()", "s = shelf(('milk', 5, 5))\ns.use('milk', 5)\ns.shopping()", "s = shelf(('milk', 5, 5))\ntry:\n    s.use('milk', 6)\n    answer = 'taken'\nexcept ValueError:\n    answer = 'refused'\nanswer", "s = shelf(('a', 1, 1), ('b', 0, 2))\ns.shopping()", "a = Supply('tea', 3, 10)\na.amount = 9\na.missing"],
    slips: [["max(0, self.needed - self.amount)", "self.needed - self.amount", "If there is more than you need, the number becomes negative. Nothing is missing then, so take at least 0."], [" if s.missing > 0}", "}", "Supplies of which nothing is missing are on the list, too. Leave them out."], ["        if amount > supply.amount:", "        if amount >= supply.amount:", "Using up the last of it is allowed. Refuse only if somebody wants more than there is."]] },

  /* Safe code */
  dtStock: { file: "stock.py", title: "A clear refusal", text: "Write `order(menu, item, cups)`. It returns the price: the entry of the menu times the cups. If the item isn’t on the menu, raise a `KeyError`. If cups is below 1, raise a `ValueError`. Check the item first.", hint: "Two checks at the top, each with if and raise. if item not in menu: raise KeyError(...).",
    start: py`
def order(menu, item, cups):
    # your code here
    pass`, answer: py`
def order(menu, item, cups):
    if item not in menu:
        raise KeyError(f"{item!r} is not on the menu")
    if cups < 1:
        raise ValueError(f"cups must be 1 or more, not {cups}")
    return menu[item] * cups`, show: py`
MENU = {"tea": 15, "coffee": 25}

def outcome(item, cups):
    """The price, or the name of the error."""
    try:
        return order(MENU, item, cups)
    except Exception as error:
        return type(error).__name__

print(outcome("tea", 2), outcome("soup", 1), outcome("tea", 0))`,
    cases: ["outcome('tea', 2)", "outcome('soup', 1)", "outcome('tea', 0)", "outcome('coffee', 1)", "outcome('soup', 0)", "outcome('tea', -3)", "outcome('coffee', 10)", "outcome('', 1)"],
    slips: [["cups < 1", "cups < 0", "0 cups slip through. The smallest order is 1 cup."], ["    if item not in menu:\n        raise KeyError(f\"{item!r} is not on the menu\")\n    if cups < 1:\n        raise ValueError(f\"cups must be 1 or more, not {cups}\")", "    if cups < 1:\n        raise ValueError(f\"cups must be 1 or more, not {cups}\")\n    if item not in menu:\n        raise KeyError(f\"{item!r} is not on the menu\")", "The order of the checks matters if both are wrong. The question asks for the item first."], ["        raise ValueError(f\"cups must be 1 or more, not {cups}\")", "        return None", "The wrong order ends quietly with None, and the caller may never notice. Raise a ValueError."]] },
  dtTypo: { file: "guard.py", title: "Tests that catch the mistake", level: "Hard", text: "Your colleague will write a function `largest(numbers)`, and you write the test before you have seen it. Write `check(largest)`, which calls the function with lists of your choice and uses `assert`. It should stay quiet for a correct function, and fail for each wrong one. The lists that you choose must hold at least one number. Here you try it on several versions of `largest`.", hint: "Which mistakes are likely? Taking the first or the last value, starting at 0, failing with a single number. So test a largest value at the start, in the middle and at the end, and a list with only negative numbers.",
    start: py`
def check(largest):
    # your tests here, such as
    assert largest([1, 2, 3]) == 3`, answer: py`
def check(largest):
    assert largest([1, 2, 3]) == 3
    assert largest([3, 1, 2]) == 3
    assert largest([1, 3, 2]) == 3
    assert largest([-5, -2, -9]) == -2
    assert largest([7]) == 7`, show: py`
def result(version):
    """What the test says about one version."""
    try:
        check(version)
    except Exception:
        return "caught"
    return "passed"

print(result(max), result(lambda numbers: numbers[0]))`,
    cases: ["result(max)", "result(lambda numbers: numbers[0])", "result(lambda numbers: numbers[-1])", "result(lambda numbers: max([0] + numbers))", "result(lambda numbers: sorted(numbers)[-1])", "result(lambda numbers: max(numbers[1:-1]))", "result(min)", "result(lambda numbers: max(numbers[0], numbers[-1]))"],
    slips: [["    assert largest([-5, -2, -9]) == -2\n", "", "A version that starts at 0 passes your test. For positive numbers it is right, so only a list of negative numbers gives it away."], ["    assert largest([1, 3, 2]) == 3\n    assert largest([-5, -2, -9]) == -2\n", "    assert largest([-1, -2, -9]) == -1\n", "A version that only looks at both ends passes your test. Put the largest value in the middle, too."], ["largest([7]) == 7", "largest([7]) == 8", "Your test fails for a correct function. Work out each expected value by hand, and leave out the empty list, because it has no largest value."]] },
  dtLines: { file: "read.py", title: "Which line is wrong?", level: "Moderate", text: "Write `read(lines)`. Each line should hold a whole number. Return the list of numbers. If a line can’t be read, raise a `ValueError` whose message names the line, counted from 1, and shows it: `line 2: 'x' is not a number`.", hint: "enumerate(lines, start=1) counts the lines. Catch the ValueError of int(line), and raise a new one with your own message.",
    start: py`
def read(lines):
    # your code here
    pass`, answer: py`
def read(lines):
    numbers = []
    for n, line in enumerate(lines, start=1):
        try:
            numbers.append(int(line))
        except ValueError:
            raise ValueError(f"line {n}: {line!r} is not a number")
    return numbers`, show: py`
def outcome(lines):
    """The numbers, or the message of the error."""
    try:
        return read(lines)
    except ValueError as error:
        return str(error)

print(outcome(["42", "x", "51"]))`,
    cases: ["outcome(['42', 'x', '51'])", "outcome(['42', '36'])", "outcome(['', '1'])", "outcome([])", "outcome([' 7 ', '-2'])", "outcome(['1', '2', '3.5'])", "outcome(['a', 'b'])", "outcome(['0'])"],
    slips: [["enumerate(lines, start=1)", "enumerate(lines)", "Your message counts from 0. People count the lines of a file from 1."], ["{line!r}", "{line}", "The line stands in the message without quotes, so an empty line can’t be seen at all. !r shows a value as it stands in code."], ["            raise ValueError(f\"line {n}: {line!r} is not a number\")", "            continue", "The wrong line is skipped without a word. Here the reader should learn which line it is."]] },
  dtError: { file: "limit.py", title: "An error with information", level: "Moderate", text: "Write an error class `TooHot`, a child of `Exception`. It is made with `TooHot(heat, limit)`, stores both numbers in the attributes `heat` and `limit`, and its message is `96 degrees, but the limit is 90`. Then write `boil(heat, limit=90)`: it returns `heat`, or raises `TooHot` if the heat is above the limit.", hint: "In __init__, store the two numbers and hand the finished message to the parent: super().__init__(f\"...\").",
    start: py`
class TooHot(Exception):
    # your code here
    pass

def boil(heat, limit=90):
    # your code here
    pass`, answer: py`
class TooHot(Exception):
    def __init__(self, heat, limit):
        super().__init__(f"{heat} degrees, but the limit is {limit}")
        self.heat = heat
        self.limit = limit

def boil(heat, limit=90):
    if heat > limit:
        raise TooHot(heat, limit)
    return heat`, show: py`
def outcome(*args):
    """The heat, or the message and the two numbers of the error."""
    try:
        return boil(*args)
    except TooHot as error:
        return str(error), error.heat, error.limit

print(outcome(96))`,
    cases: ["outcome(96)", "outcome(80)", "outcome(90)", "outcome(70, 60)", "outcome(100, 100)", "outcome(0, -5)", "outcome(91)", "isinstance(TooHot(1, 0), Exception)"],
    slips: [["heat > limit", "heat >= limit", "Exactly on the limit is still allowed. Raise the error only above it."], ["        super().__init__(f\"{heat} degrees, but the limit is {limit}\")\n", "        super().__init__()\n", "The numbers are stored, but the message is empty. Hand the text to super().__init__(...)."], ["raise TooHot(heat, limit)", "raise TooHot(limit, heat)", "The two numbers have changed places. The heat comes first."]] },

  /* Generators and decorators */
  dtRunning: { file: "running.py", title: "The total so far, one at a time", text: "Write a generator `running(numbers)`. After each number, it yields the total so far. It must also work if `numbers` never ends, so don’t build a list.", hint: "Keep a total. In the loop, add the number, and then yield total.",
    start: py`
def running(numbers):
    # your code here
    pass`, answer: py`
def running(numbers):
    total = 0
    for number in numbers:
        total = total + number
        yield total`, show: `print(list(running([40, 36, 26])))`,
    cases: ["list(running([40, 36, 26]))", "list(running([]))", "next(running([5, 6]))", "list(running([1, -1, 1]))", "list(running(range(5)))", "seen = []\ndef source():\n    for n in [5, 6, 7]:\n        seen.append(n)\n        yield n\nnext(running(source()))\nlen(seen)", "r = running([1, 2, 3])\nnext(r)\nnext(r)", "list(running([10]))"],
    slips: [["        yield total", "    yield total", "Only one value comes out, the final total. yield belongs inside the loop, so that it runs once for each number."], ["        total = total + number\n        yield total", "        yield total\n        total = total + number", "You yield before you add, so every value is one step behind. Add first."], ["for number in numbers:", "for number in list(numbers):", "list(numbers) reads everything before the first total comes out. If the numbers never end, that never finishes. Go through numbers itself."], ["        yield total", "        yield number", "Those are the numbers themselves. Yield the total."]],
    also: [{ call: "'yield' in source", say: "The function uses yield." }] },
  dtWindows: { file: "windows.py", title: "Three days at a time", level: "Moderate", text: "To see a trend, you look at a few days at once. Write a generator `windows(items, size)`. It yields every stretch of `size` neighbors, each one a step further: for `[1, 2, 3, 4]` and size 3, these are `[1, 2, 3]` and `[2, 3, 4]`. If the list is too short, nothing comes out.", hint: "The last window starts at len(items) - size, and range stops before its end, so use range(len(items) - size + 1).",
    start: py`
def windows(items, size):
    # your code here
    pass`, answer: py`
def windows(items, size):
    for start in range(len(items) - size + 1):
        yield items[start:start + size]`, show: `print(list(windows([1, 2, 3, 4], 3)))`,
    cases: ["list(windows([1, 2, 3, 4], 3))", "list(windows([40, 36, 26], 1))", "list(windows([1, 2], 3))", "list(windows([1, 2], 2))", "list(windows([], 2))", "[sum(w) / 2 for w in windows([2, 4, 8], 2)]", "list(windows('tea', 2))", "len(list(windows(list(range(10)), 4)))"],
    slips: [["range(len(items) - size + 1)", "range(len(items) - size)", "The last window is missing. range stops before its end, so it needs one more."], ["range(len(items) - size + 1)", "range(len(items))", "At the end, your windows become shorter. Stop at the last place where a full window fits."], ["range(len(items) - size + 1)", "range(0, len(items), size)", "Your groups don’t overlap: those are batches. A window moves on by one step each time."]],
    also: [{ call: "'yield' in source", say: "The function uses yield." }] },
  dtFloor: { file: "floor.py", title: "Never below zero", text: "Write a decorator `not_negative`. A function that is decorated with it gives the same results as before, but 0 instead of any negative number.", hint: "The wrapper takes *args and **kwargs, calls the function, and returns max(0, result). Don’t forget to return the wrapper itself.",
    start: py`
def not_negative(function):
    # your code here
    pass`, answer: py`
def not_negative(function):
    def wrapper(*args, **kwargs):
        return max(0, function(*args, **kwargs))
    return wrapper`, show: py`
@not_negative
def left(stock, sold=0):
    return stock - sold

print(left(10, 3), left(10, sold=30))`,
    cases: ["left(10, 3)", "left(10, sold=30)", "left(5)", "not_negative(min)([4, -2, 9])", "left(0)", "not_negative(sum)([1, 2, 3])", "left(3, 3)", "not_negative(lambda: -1)()"],
    slips: [["max(0, function(*args, **kwargs))", "min(0, function(*args, **kwargs))", "min keeps the smaller number, so every positive result becomes 0. Take the larger one."], ["def wrapper(*args, **kwargs):\n        return max(0, function(*args, **kwargs))", "def wrapper(*args):\n        return max(0, function(*args))", "Your wrapper refuses arguments that are given by name, such as sold=30. Take **kwargs as well, and hand it on."], ["return max(0, function(*args, **kwargs))", "return abs(function(*args, **kwargs))", "abs only removes the minus: −20 becomes 20. A negative result should become 0."]] },
  dtIgnore: { file: "ignore.py", title: "Ignore one kind of error", level: "Hard", text: "Write a context manager class `Ignore(kind)`. If the block below `with Ignore(ValueError):` stops with a `ValueError`, the program goes on below the block. Any other error passes through. After the block, the attribute `happened` says whether an error was ignored.", hint: "__exit__(self, kind, error, trace) gets the class of the error, or None. If it returns True, Python forgets the error. issubclass(kind, self.kind) checks whether it is the right one.",
    start: py`
class Ignore:
    # your code here
    pass`, answer: py`
class Ignore:
    def __init__(self, kind):
        self.kind = kind
        self.happened = False

    def __enter__(self):
        return self

    def __exit__(self, kind, error, trace):
        self.happened = kind is not None and issubclass(kind, self.kind)
        return self.happened`, show: py`
def attempt(kind, text):
    """Reads a number while one kind of error is ignored."""
    number = None
    try:
        with Ignore(kind) as guard:
            number = 100 / int(text)
    except Exception as error:
        return type(error).__name__
    return number, guard.happened

print(attempt(ValueError, "tea"), attempt(ValueError, "0"))`,
    cases: ["attempt(ValueError, 'tea')", "attempt(ValueError, '0')", "attempt(ValueError, '50')", "attempt(ZeroDivisionError, '0')", "attempt(ZeroDivisionError, 'tea')", "attempt(Exception, 'tea')", "attempt(ArithmeticError, '0')", "attempt(KeyError, '4')"],
    slips: [["        return self\n", "        pass\n", "__enter__ returns nothing, so the name after as is None. End it with return self."], ["        return self.happened", "        return True", "Every error is swallowed, also those you didn’t ask for. Return True only if the kind is right."], ["issubclass(kind, self.kind)", "kind == self.kind", "Errors have parents too. A ValueError is also an Exception, so ask with issubclass."], ["        return self.happened", "        return None", "The error still gets out. Only if __exit__ returns True does Python treat it as dealt with."]] },

  dtFirst: { file: "first.py", title: "Only the first few", level: "Hard", text: "A generator may never end, and then list(…) would run forever. Write a decorator `first(count)`, used as `@first(3)`. It makes a function out of a generator function: the decorated function returns a list with the first `count` values, or fewer if the generator ends earlier.", hint: "There are three layers, as in repeat. In the wrapper, go through function(*args, **kwargs) with a for loop, collect the values, and stop when the list is long enough. Check the length before you append, so that a count of 0 works too.",
    start: py`
def first(count):
    # your code here
    pass`, answer: py`
def first(count):
    def decorator(function):
        def wrapper(*args, **kwargs):
            values = []
            for value in function(*args, **kwargs):
                if len(values) == count:
                    break
                values.append(value)
            return values
        return wrapper
    return decorator`, show: py`
def numbers(start=1, step=1):
    """Stands for a generator without an end. It complains if too much is taken."""
    for _ in range(1000):
        yield start
        start = start + step
    raise RuntimeError("1000 values were taken from an endless generator")

print(first(3)(numbers)())
print(first(2)(numbers)(10, step=5))`,
    cases: ["first(3)(numbers)()", "first(2)(numbers)(10, step=5)", "first(5)(iter)([1, 2])", "first(0)(numbers)()", "@first(4)\ndef twos():\n    n = 1\n    while n < 1000:\n        yield n\n        n = n * 2\ntwos()", "first(1)(numbers)(start=7)", "f = first(2)(numbers)\nf()\nf()", "first(3)(iter)('tea')"],
    slips: [["len(values) == count", "len(values) > count", "You collect one value too many. Stop as soon as the list has count values."], ["            return values\n", "            return value\n", "That is only one of the values. Return the whole list."], ["function(*args, **kwargs)", "function(*args)", "Arguments that are given by name are lost, such as step=5. Hand on **kwargs as well."], ["in function(*args, **kwargs):", "in list(function(*args, **kwargs)):", "list goes through the whole generator before you take the first value, and an endless one never gets there. Go through the generator itself, and stop when you have enough."]] },

  /* Modules and packages */
  dtModule: { file: "stats.py", title: "A module that keeps quiet", text: "This file will be imported by others. Write two functions, `mean(numbers)` and `spread(numbers)`, the largest value minus the smallest. Both return 0 for an empty list. Below them, print a small example, but only if the file is started itself.", hint: "An empty list counts as False, so if not numbers: return 0. The example belongs below if __name__ == \"__main__\":.",
    start: py`
"""Small helpers for lists of numbers."""

def mean(numbers):
    # your code here
    pass

def spread(numbers):
    # your code here
    pass`, answer: py`
"""Small helpers for lists of numbers."""

def mean(numbers):
    if not numbers:
        return 0
    return sum(numbers) / len(numbers)

def spread(numbers):
    if not numbers:
        return 0
    return max(numbers) - min(numbers)

if __name__ == "__main__":
    print(mean([40, 36, 26]))`, show: "",
    cases: ["mean([40, 36, 26])", "spread([40, 36, 26])", "mean([])", "spread([])", "spread([5])", "mean([-1, 1])", "spread([-3, 4])", "mean([2, 3])"],
    slips: [["if __name__ == \"__main__\":\n    print(mean([40, 36, 26]))", "print(mean([40, 36, 26]))", "The functions are right, but the example is printed on every import, too. Put it below the main guard."], ["max(numbers) - min(numbers)", "min(numbers) - max(numbers)", "The spread is negative. Take the smallest value away from the largest."], ["return sum(numbers) / len(numbers)", "return sum(numbers) // len(numbers)", "The decimals are missing, because // rounds down. Use /."]],
    also: [{ call: "import io, contextlib\nto = io.StringIO()\nwith contextlib.redirect_stdout(to):\n    exec(source, {'__name__': 'stats'})\nto.getvalue() == ''", say: "The file prints nothing when it is imported." }, { call: "'__main__' in source", say: "There is a main guard with an example." }] },
  dtImports: { file: "main.py", title: "Put the shop together", level: "Moderate", text: "The package `shop` is in the tabs. Write `day(orders)`. It gets a list of pairs such as `(\"tea\", 2)`, makes a `Stand` with the name `Park`, sells every order there, and returns the takings. Orders for something that isn’t on the menu are left out. Import what you need from the package.", hint: "You need two imports: from shop.stands import Stand, and from shop.prices import MENU. Then check item in MENU before you sell.",
    files: { "shop/__init__.py": "\"\"\"The program of the tea business.\"\"\"\n", "shop/prices.py": shop, "shop/stands.py": shopStands },
    start: py`
# your imports here

def day(orders):
    # your code here
    pass`, answer: py`
from shop.prices import MENU
from shop.stands import Stand

def day(orders):
    stand = Stand("Park")
    for item, cups in orders:
        if item in MENU:
            stand.sell(item, cups)
    return stand.takings`, show: `print(day([("tea", 2), ("soup", 1), ("coffee", 1)]))`,
    cases: ["day([('tea', 2), ('soup', 1), ('coffee', 1)])", "day([])", "day([('chai', 3)])", "day([('soup', 5)])", "day([('tea', 1), ('tea', 1)])", "day([('coffee', 0)])", "day([('Tea', 1)])", "day([('chai', 1), ('tea', 1), ('coffee', 1)])"],
    slips: [["        if item in MENU:\n            stand.sell(item, cups)", "        stand.sell(item, cups)", "Soup isn’t on the menu, so bill stops with a KeyError. Check the menu before you sell."], ["return stand.takings", "return stand", "That is the whole stand. Return its takings."], ["            stand.sell(item, cups)", "            stand.sell(item, 1)", "Every order counts as one cup. Hand on the number from the order."]] },
  dtRequire: { file: "require.py", title: "Read a list of packages", level: "Moderate", text: "A file `requirements.txt` has lines such as `numpy==2.4.0`. Some have no version, some are empty, and some are notes that begin with `#`. Write `packages(text)`. It returns a dictionary with the name of each package and its version, or `None` if there is no version.", hint: "text.splitlines() gives the lines. Strip each one, skip it if it is empty or starts with #, and look whether \"==\" is in it. split(\"==\") gives both parts.",
    start: py`
def packages(text):
    # your code here
    pass`, answer: py`
def packages(text):
    found = {}
    for line in text.splitlines():
        line = line.strip()
        if not line or line.startswith("#"):
            continue
        if "==" in line:
            name, version = line.split("==")
            found[name] = version
        else:
            found[line] = None
    return found`, show: `print(packages("numpy==2.4.0\\n# charts\\nmatplotlib\\n"))`,
    cases: ["packages('numpy==2.4.0\\n# charts\\nmatplotlib\\n')", "packages('')", "packages('pandas==3.0.0')", "packages('a==1\\n\\nb==2')", "packages('# nothing here')", "packages('  torch  \\n')", "packages('a==1\\na==2')", "packages('x\\ny\\n#z')"],
    slips: [["if not line or line.startswith(\"#\"):", "if not line:", "The notes became packages. Skip the lines that begin with #."], ["if not line or line.startswith(\"#\"):", "if line.startswith(\"#\"):", "An empty line became a package without a name. Skip empty lines, too."], ["            found[line] = None", "            continue", "Packages without a version are missing. They belong in the dictionary, with None."]] },

  /* Your own small PyTorch */
  dtLeaky: { file: "leaky.py", title: "A gentler ReLU", text: "`ReLU` turns every negative number into 0, and then nothing can be learned from it. `LeakyReLU` lets a little through. Write it as a child of `Module`: `LeakyReLU(slope=0.01)`. Positive numbers stay as they are, and negative ones are multiplied by `slope`.", hint: "Store slope in __init__. In forward, x is a list: [value if value > 0 else self.slope * value for value in x].", files: { "tiny.py": tiny },
    start: py`
from tiny import Module

class LeakyReLU(Module):
    # your code here
    pass`, answer: py`
from tiny import Module

class LeakyReLU(Module):
    def __init__(self, slope=0.01):
        self.slope = slope

    def forward(self, x):
        return [value if value > 0 else self.slope * value for value in x]`, show: `print(LeakyReLU(0.1)([5, -5]))`,
    cases: ["LeakyReLU(0.1)([5, -5])", "LeakyReLU()([-100, 3])", "LeakyReLU().parameters()", "LeakyReLU(0.5)([0])", "LeakyReLU(0)([-7, 7])", "LeakyReLU()([])", "LeakyReLU(1)([-2, 2])", "LeakyReLU(slope=0.2)([-10])"],
    slips: [["value if value > 0 else self.slope * value", "max(0, value)", "That is the ordinary ReLU. A negative number should become slope times itself, and not 0."], ["value if value > 0 else self.slope * value", "self.slope * value", "The positive numbers became smaller, too. Only the negative ones are multiplied by slope."], ["value if value > 0 else self.slope * value", "value if value > 0 else self.slope", "For a negative number you return the slope itself. Multiply it by the number."]] },
  dtMae: { file: "mae.py", title: "Another way to be wrong", text: "Squares make one large mistake count very much. Write another loss, `mae(model, data)`: the mean of the absolute errors. `data` is a list of pairs `(x, y)`. As in `mse`, both are lists with one value, and so is the output of the model.", hint: "Copy the idea of mse in tiny.py, with abs(...) in place of the square: abs(model(x)[0] - y[0]).", files: { "tiny.py": tiny },
    start: py`
from tiny import Linear, mse

def mae(model, data):
    # your code here
    pass`, answer: py`
from tiny import Linear, mse

def mae(model, data):
    errors = [abs(model(x)[0] - y[0]) for x, y in data]
    return sum(errors) / len(errors)`, show: py`
double = Linear([[2]], [0])
data = [([1], [3]), ([2], [4]), ([3], [0])]
print(mae(double, data), mse(double, data))`,
    cases: ["mae(Linear([[2]], [0]), [([1], [3]), ([2], [4]), ([3], [0])])", "mae(Linear([[1]], [0]), [([5], [5])])", "mae(Linear([[0]], [10]), [([1], [8]), ([2], [12])])", "mae(Linear([[1]], [1]), [([0], [0])])", "mae(Linear([[-1]], [0]), [([4], [0]), ([2], [0])])", "mae(Linear([[1, 1]], [0]), [([1, 2], [0])])", "mae(Linear([[0]], [0]), [([1], [-6]), ([1], [2])])", "mae(Linear([[3]], [1]), [([1], [4]), ([2], [7])])"],
    slips: [["abs(model(x)[0] - y[0])", "model(x)[0] - y[0]", "Without abs, errors above and below cancel each other, and a bad model can look perfect."], ["return sum(errors) / len(errors)", "return sum(errors)", "That is the sum. Divide by the number of examples to get the mean."], ["abs(model(x)[0] - y[0])", "(model(x)[0] - y[0]) ** 2", "That is the squared error again. Take the absolute value instead."]] },
  dtCareful: { file: "careful.py", title: "No step too large", level: "Moderate", text: "Write a child of `SGD` called `CarefulSGD(parameters, lr=0.01, limit=1.0)`. Before each step, it changes every `grad` that is above `limit` to `limit`, and every one below `-limit` to `-limit`. Then it steps as `SGD` does. Use the methods of the parent instead of copying them.", hint: "__init__ calls super().__init__(parameters, lr) and stores the limit. In step, max(-self.limit, min(self.limit, p.grad)) keeps a gradient between the two limits. After the loop, call super().step().", files: { "tiny.py": tiny },
    start: py`
from tiny import SGD, Parameter

class CarefulSGD(SGD):
    # your code here
    pass`, answer: py`
from tiny import SGD, Parameter

class CarefulSGD(SGD):
    def __init__(self, parameters, lr=0.01, limit=1.0):
        super().__init__(parameters, lr)
        self.limit = limit

    def step(self):
        for p in self.parameters:
            p.grad = max(-self.limit, min(self.limit, p.grad))
        super().step()`, show: py`
def moved(values, grads, **settings):
    """The parameters after one careful step."""
    parameters = [Parameter(v) for v in values]
    for p, grad in zip(parameters, grads):
        p.grad = grad
    CarefulSGD(parameters, **settings).step()
    return [round(p.value, 3) for p in parameters]

print(moved([5, 5], [100, -0.5], lr=0.1))`,
    cases: ["moved([5, 5], [100, -0.5], lr=0.1)", "moved([5], [-100], lr=0.1)", "moved([0, 0], [3, 8], lr=1, limit=4)", "moved([2], [0.5])", "moved([1], [0], lr=1)", "moved([1, 1], [2, -2], lr=0.5, limit=2)", "p = Parameter(3)\np.grad = 50\no = CarefulSGD([p], lr=1)\no.step()\no.zero_grad()\n(p.value, p.grad)", "moved([10], [-7], lr=1, limit=5)"],
    slips: [["max(-self.limit, min(self.limit, p.grad))", "min(self.limit, p.grad)", "Only gradients above the limit are held back. One of −100 still makes a huge step, so compare with -limit as well."], ["        super().step()", "        pass", "The gradients are kept small, but the parameters never move. End with super().step()."], ["super().__init__(parameters, lr)", "super().__init__(parameters)", "The learning rate is lost on the way, so the parent uses its default. Hand it on."]] },
  dtTrain: { file: "train.py", title: "Your own training loop", level: "Hard", text: "Write `train(model, data, epochs, lr)`. Make an `SGD` optimizer for the parameters of the model. In each epoch, use all the examples at once: clear the gradients, find the gradients, and step. Return a list with the loss after each epoch, rounded to 3 digits.", hint: "Three lines in the loop: optimizer.zero_grad(), find_gradients(model, data), optimizer.step(). Then append round(mse(model, data), 3).", files: { "tiny.py": tiny },
    start: py`
from tiny import SGD, Linear, find_gradients, mse

def train(model, data, epochs, lr):
    # your code here
    pass`, answer: py`
from tiny import SGD, Linear, find_gradients, mse

def train(model, data, epochs, lr):
    optimizer = SGD(model.parameters(), lr=lr)
    losses = []
    for _ in range(epochs):
        optimizer.zero_grad()
        find_gradients(model, data)
        optimizer.step()
        losses.append(round(mse(model, data), 3))
    return losses`, show: py`
data = [([1], [3]), ([2], [5]), ([3], [7])]
model = Linear([[0]], [0])
print(train(model, data, 5, 0.1))`,
    cases: ["train(Linear([[0]], [0]), data, 5, 0.1)", "train(Linear([[2]], [1]), data, 2, 0.1)", "train(Linear([[0]], [0]), [([1], [4])], 3, 0.25)", "train(Linear([[0]], [0]), data, 0, 0.1)", "train(Linear([[0]], [0]), data, 2, 0)", "m = Linear([[0]], [0])\ntrain(m, data, 300, 0.1)\nround(m.weights[0][0].value, 1)", "m = Linear([[0]], [0])\ntrain(m, data, 300, 0.1)\nround(m([4])[0], 1)", "train(Linear([[5]], [0]), [([1], [0])], 2, 0.1)"],
    slips: [["        optimizer.zero_grad()\n", "", "The old gradients are never cleared, so each step also contains all the ones before it. Start every epoch with optimizer.zero_grad()."], ["        optimizer.step()\n", "", "The loss never changes, because nobody takes the step. Gradients only show the way."], ["        losses.append(round(mse(model, data), 3))", "        losses.append(round(mse(model, data)))", "The losses have lost their digits. round needs 3 as its second value."]] },
};

export const tasks: Record<string, Snippet> = Object.fromEntries(Object.entries({ ...lessons, ...practice }).map(([id, t]) => {
  const whole = (part: string) => [t.given, part, t.show].filter(Boolean).join("\n\n");
  const tests: Test[] = [...t.cases.map((call, i) => ({ call, want: "None", ...wants[id]?.[i] })), ...(t.also ?? [])];
  return [id, { id, file: t.file, code: whole(t.start), files: t.files, task: { title: t.title, level: t.level, text: t.text, hint: t.hint, solution: whole(t.answer), slips: t.slips, tests } }];
}));
