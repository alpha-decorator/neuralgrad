/** Every code sample of the Python Deep dive, checked by `npm run check-code -- python-deep`. The exercises are in python-deep-tasks.ts and python-deep-practice.ts. */
import { last, py, samples } from "./lab.ts";
import type { Snippet } from "./python-code.ts";
import { tasks } from "./python-deep-tasks.ts";
import { loaded, shop, shopStands, tiny } from "./python-deep-files.ts";

const stand = `class Stand:
    def __init__(self, name, price=15):
        self.name = name
        self.price = price
        self.cups = 0

    def sell(self, cups):
        self.cups = self.cups + cups

    def takings(self):
        return self.cups * self.price`;

export const deep: Record<string, Snippet> = { ...samples({
  /* Better Python */
  dpStar: { file: "unpack.py", code: py`
record = ["Station", "Ravi", 40, 36, 26]

stand, helper, *cups = record
print(helper)
print(cups)
print(sum(cups))
`, guess: { q: "The first two names take one value each, and cups has a star. What will print(cups) show?", answer: "[40, 36, 26]", ok: ["40, 36, 26"], why: "stand takes the first value and helper the second. The star tells cups to collect everything that is left, and what it collects is always a list." },
    move: { text: "Now take `cups` apart as well: make `monday` its first value, and `rest` a list of the others.", hint: "The same form as in line 3, with one ordinary name and one with a star: monday, *rest = cups", add: "monday, *rest = cups", tests: [{ call: "monday", want: "40" }, { call: "rest", want: "[36, 26]" }, { with: { record: "['Park', 'Meera', 7]" }, call: "rest", want: "[]" }] } },
  dpArgs: { file: "total.py", steps: true, code: py`
def total(*cups):
    print("cups is", cups)
    return sum(cups)

print(total(40, 36))
print(total(40, 36, 26))
`, guess: { q: "The first call hands over two numbers. What will the first line of the output say after “cups is”?", answer: "(40, 36)", ok: ["cups is (40, 36)", "40, 36"], why: "Inside the function, cups is a tuple with all the values from the brackets. The second call hands over three values, and the function doesn’t have to change." },
    move: { text: "Let the function work out the takings. Add a parameter `price` after `*cups`, with the default 15, and return the sum times the price.", hint: "def total(*cups, price=15): and in the last line sum(cups) * price. What comes after a star can only be given by its name.", swap: ["def total(*cups):\n    print(\"cups is\", cups)\n    return sum(cups)", "def total(*cups, price=15):\n    print(\"cups is\", cups)\n    return sum(cups) * price"], tests: [{ call: "total(1, 2)", want: "45" }, { call: "total(1, 2, price=20)", want: "60" }, { call: "total()", want: "0" }] } },
  dpNested: { file: "flat.py", code: py`
week = [[40, 36, 26], [38, 30, 29], [45, 33, 31]]

every = [cups for day in week for cups in day]
print(every)
print(len(every))
print(max(every))
`, guess: { q: "week holds three days with three stands each. What will len(every) show?", answer: "9", why: "The outer loop visits three days, and the inner loop visits three numbers in each of them. Every number ends up in one plain list." },
    move: { text: "Collect only the good results: make a list `busy` with every number above 35.", hint: "A condition goes at the very end, after both loops: ... for cups in day if cups > 35]", add: "busy = [cups for day in week for cups in day if cups > 35]", tests: [{ call: "busy", want: "[40, 36, 38, 45]" }, { with: { week: "[[35, 36], [], [90]]" }, call: "busy", want: "[36, 90]" }] } },
  dpLambda: { file: "best.py", code: py`
days = [("Tue", 102), ("Wed", 97), ("Thu", 109)]

best = max(days, key=lambda day: day[1])
print(best)

ordered = sorted(days, key=lambda day: day[1], reverse=True)
print([name for name, cups in ordered])
`, guess: { q: "Each day is a pair of a name and a number. What will best be?", answer: "('Thu', 109)", ok: ["Thu, 109", "Thu", "\"Thu\", 109"], why: "Without key, max would compare the names. Wed comes last in the alphabet, so the weakest day would win. With key, it compares what the small function gives back for each day: 102, 97 and 109." },
    move: { text: "Make `worst` the day with the fewest cups.", hint: "min takes a key in the same way: min(days, key=lambda day: day[1])", add: "worst = min(days, key=lambda day: day[1])", tests: [{ call: "worst", want: "('Wed', 97)" }, { with: { days: "[('A', 5), ('B', 9)]" }, call: "worst", want: "('A', 5)" }] } },
  dpShort: { file: "signs.py", code: py`
cups = [40, 0, 26]

signs = ["open" if c > 0 else "closed" for c in cups]
print(signs)
print(any(c > 35 for c in cups))
print(all(c > 0 for c in cups))
`, guess: { q: "all asks whether every stand has sold something. What will the last line show?", answer: "False", why: "The second stand sold nothing, and a single False is enough for all to say no. any is the opposite: one True is enough, and 40 is above 35." },
    move: { text: "Make a name `quiet` that is `True` if no stand sold more than 50 cups.", hint: "“None is above 50” means the same as “all are at most 50”.", add: "quiet = all(c <= 50 for c in cups)", tests: [{ call: "quiet", want: "True" }, { with: { cups: "[51, 3]" }, call: "quiet", want: "False" }, { with: { cups: "[50]" }, call: "quiet", want: "True" }] } },

  /* Classes and objects */
  dpFirst: { file: "stand.py", steps: true, code: py`
class Stand:
    pass

station = Stand()
station.name = "Station"
station.cups = 40

park = Stand()
park.name = "Park"
park.cups = 26

print(station.cups)
print(park.cups)
`, guess: { q: "Both objects are built from the same class, and both have a value called cups. What will the last line show?", answer: "26", why: "Each object keeps its own values. park.cups and station.cups have the same name, but they lie in two different objects." },
    move: { text: "Open the third stand: make an object `market` with the name `Market` and 36 cups.", hint: "Three lines, like the ones for park. First market = Stand(), then its two values.", add: "market = Stand()\nmarket.name = \"Market\"\nmarket.cups = 36", tests: [{ call: "market.name", want: "'Market'" }, { call: "market.cups", want: "36" }, { call: "(station.cups, park.cups)", want: "(40, 26)" }] } },
  dpInit: { file: "stand.py", steps: true, code: py`
class Stand:
    def __init__(self, name, price=15):
        self.name = name
        self.price = price
        self.cups = 0

station = Stand("Station")
park = Stand("Park", 20)

print(park.name, park.price, park.cups)
print(station.price)
`, guess: { q: "The Station was made without a price. What will the last line show?", answer: "15", why: "price has a default, as in any function. The Park got 20, but that changed nothing for the Station, because self was another object at that moment." },
    move: { text: "Let every stand remember its helper: add a parameter `helper` with the default `None`, and store it in the object.", hint: "Two changes: helper=None at the end of the brackets, and a line self.helper = helper below them.", swap: ["def __init__(self, name, price=15):\n        self.name = name", "def __init__(self, name, price=15, helper=None):\n        self.name = name\n        self.helper = helper"], tests: [{ call: "Stand('Market', helper='Asha').helper", want: "'Asha'" }, { call: "Stand('Market').helper is None", say: "Without a helper, the value is None." }, { call: "Stand('Market', 20).price", want: "20" }] } },
  dpMethods: { file: "stand.py", steps: true, code: `${stand}

station = Stand("Station")
park = Stand("Park", 20)

park.sell(3)
park.sell(2)
print(park.takings())
print(station.takings())`, guess: { q: "Only the Park has sold something. What will the last line show?", answer: "0", why: "park.sell(3) changed the cups of the Park and of nothing else. The Station still has the 0 that __init__ gave it, and 0 times 15 is 0." },
    move: { text: "Add a method `close(self)` for the evening. It returns the takings of the day, and sets the cups back to 0.", hint: "Work the takings out first and keep them in a name. Then set self.cups = 0, and return what you kept.", swap: ["    def takings(self):\n        return self.cups * self.price", "    def takings(self):\n        return self.cups * self.price\n\n    def close(self):\n        amount = self.takings()\n        self.cups = 0\n        return amount"], tests: [{ call: "s = Stand('Market')\ns.sell(4)\ns.close()", want: "60" }, { call: "s = Stand('Market')\ns.sell(4)\ns.close()\ns.cups", want: "0" }] } },
  dpSame: { file: "names.py", steps: true, code: py`
class Stand:
    def __init__(self, name):
        self.name = name
        self.cups = 0

park = Stand("Park")
garden = park
other = Stand("Park")

garden.cups = 26
print(park.cups)
print(garden is park)
print(other is park)
`, guess: { q: "The number was given to garden. What will park.cups show?", answer: "26", why: "garden = park didn’t build a second stand. It gave the same object a second name. Only Stand(...) builds a new one, so other is a different object, even though its name says Park too." },
    move: { text: "Repair it, so that `garden` is a stand of its own, also with the name `Park`, and `park` keeps its 0 cups.", hint: "Build a new object in line 7: garden = Stand(\"Park\")", swap: ["garden = park", "garden = Stand(\"Park\")"], tests: [{ call: "park.cups", want: "0" }, { call: "garden.cups", want: "26" }] } },
  dpShared: { file: "shared.py", code: py`
class Stand:
    closing = 18                       # for all stands
    count = 0

    def __init__(self, name):
        self.name = name               # for this one only
        Stand.count = Stand.count + 1

station = Stand("Station")
park = Stand("Park")
print(Stand.count)

park.closing = 21
print(park.closing)
print(station.closing)
`, guess: { q: "The Park stays open until 21. What will the last line show for the Station?", answer: "18", why: "park.closing = 21 stores a value of its own in the Park. The Station has no such value, so Python goes on to the class, and finds 18." },
    move: { text: "Winter comes, and every stand should close at 17. Change the value for the whole class, then print the closing time of the Station.", hint: "Write the name of the class before the dot: Stand.closing = 17", add: "Stand.closing = 17\nprint(station.closing)", tests: [last("17"), { call: "Stand.closing", want: "17" }, { call: "park.closing", want: "21" }] } },

  /* Inheritance */
  dpChild: { file: "coffee.py", code: py`
class Stand:
    def __init__(self, name):
        self.name = name
        self.cups = 0

    def sell(self, cups):
        self.cups = self.cups + cups

    def takings(self):
        return self.cups * 15

class CoffeeStand(Stand):
    def grind(self):
        return f"{self.name} grinds fresh beans"

station = CoffeeStand("Station")
station.sell(4)
print(station.grind())
print(station.takings())
`, guess: { q: "CoffeeStand contains only the method grind. What will the last line show?", answer: "60", why: "CoffeeStand has no __init__, no sell and no takings of its own. It inherits all three from Stand, so 4 cups at 15 rupees are 60." },
    move: { text: "Write a second child class, `JuiceStand`. Its method `press()` returns the name of the stand, followed by ` presses oranges`.", hint: "class JuiceStand(Stand): and below it one method with an f-string, like grind.", add: "class JuiceStand(Stand):\n    def press(self):\n        return f\"{self.name} presses oranges\"", tests: [{ call: "JuiceStand('Park').press()", want: "'Park presses oranges'" }, { call: "s = JuiceStand('Market')\ns.sell(2)\ns.takings()", want: "30" }] } },
  dpOverride: { file: "festival.py", steps: true, code: py`
class Stand:
    def __init__(self, name, cups):
        self.name = name
        self.cups = cups

    def price(self):
        return 15

    def takings(self):
        return self.cups * self.price()

class FestivalStand(Stand):
    def price(self):
        return 25

market = Stand("Market", 10)
park = FestivalStand("Park", 10)
print(market.takings())
print(park.takings())
`, guess: { q: "takings stands only in the parent. What will the last line show for the Park?", answer: "250", why: "takings asks for self.price(), and self is the Park, a FestivalStand. So Python finds the price of the child first: 25. The parent’s method works with the child’s answer." },
    move: { text: "Write a class `NightStand` that is a `Stand`, but whose price is 18.", hint: "Like FestivalStand. Only price has to be written.", add: "class NightStand(Stand):\n    def price(self):\n        return 18", tests: [{ call: "NightStand('Station', 10).takings()", want: "180" }, { call: "isinstance(NightStand('Station', 1), Stand)", say: "A NightStand is a Stand." }, { call: "NightStand('Station', 10).price()", want: "18" }] } },
  dpSuper: { file: "beans.py", steps: true, code: py`
class Stand:
    def __init__(self, name):
        self.name = name
        self.cups = 0

    def sell(self, cups):
        self.cups = self.cups + cups

class CoffeeStand(Stand):
    def __init__(self, name, beans):
        super().__init__(name)
        self.beans = beans

    def sell(self, cups):
        super().sell(cups)
        self.beans = self.beans - cups * 10

station = CoffeeStand("Station", 500)
station.sell(4)
print(station.cups)
print(station.beans)
`, guess: { q: "Each cup of coffee needs 10 grams of beans. What will the last line show?", answer: "460", why: "super().sell(cups) runs the parent’s method, which counts the 4 cups. Then the child’s own line takes 40 grams off the 500." },
    move: { text: "Add a method `refill(self, grams)` to `CoffeeStand`. It puts more beans into the machine.", hint: "Below sell, with the same indent: self.beans = self.beans + grams", swap: ["        self.beans = self.beans - cups * 10", "        self.beans = self.beans - cups * 10\n\n    def refill(self, grams):\n        self.beans = self.beans + grams"], tests: [{ call: "s = CoffeeStand('Station', 100)\ns.sell(3)\ns.refill(50)\ns.beans", want: "120" }, { call: "s = CoffeeStand('Station', 100)\ns.sell(3)\ns.cups", want: "3" }] } },
  dpLookup: { file: "round.py", code: py`
class Stand:
    def __init__(self, name, cups):
        self.name = name
        self.cups = cups

    def price(self):
        return 15

class FestivalStand(Stand):
    def price(self):
        return 25

class ChaiStand(Stand):
    def price(self):
        return 20

stands = [Stand("Market", 10), FestivalStand("Park", 10), ChaiStand("Station", 10)]
for stand in stands:
    print(stand.name, stand.cups * stand.price())

print(isinstance(stands[1], Stand))
print(isinstance(stands[0], FestivalStand))
`, guess: { q: "isinstance asks whether an object belongs to a class. The Market is an ordinary Stand. What will the last line show?", answer: "False", why: "Every FestivalStand is a Stand, but not the other way round. The line before shows True, because the Park belongs to its own class and to the parent as well." },
    move: { text: "Python keeps the order in which it looks through the classes in `__mro__`. Make `order` a list of the names in `FestivalStand.__mro__`.", hint: "Every class has its name in __name__: [c.__name__ for c in FestivalStand.__mro__]", add: "order = [c.__name__ for c in FestivalStand.__mro__]", tests: [{ call: "order", want: "['FestivalStand', 'Stand', 'object']" }] } },
  dpBase: { file: "drinks.py", code: py`
class Drink:
    def __init__(self, cups):
        self.cups = cups

    def price(self):
        raise NotImplementedError("price() is missing")

    def bill(self):
        return self.cups * self.price()

class Tea(Drink):
    def price(self):
        return 15

class Coffee(Drink):
    pass

for drink in [Tea(2), Coffee(2)]:
    try:
        print(drink.bill())
    except NotImplementedError as error:
        print("Unfinished:", error)
`, guess: { q: "Coffee has no price of its own. What will the last line show?", answer: "Unfinished: price() is missing", ok: ["price() is missing"], why: "bill asks for self.price(). Coffee has none, so Python takes the one of the parent, and that one stops on purpose, with a message that says what to do." },
    move: { text: "Complete `Coffee`. A cup costs 25 rupees.", hint: "Replace pass with a method price(self) that returns 25.", swap: ["class Coffee(Drink):\n    pass", "class Coffee(Drink):\n    def price(self):\n        return 25"], tests: [last("50"), { call: "Coffee(3).bill()", want: "75" }] } },

  /* Special methods */
  dpRepr: { file: "slip.py", code: py`
class Slip:
    def __init__(self, item, cups):
        self.item = item
        self.cups = cups

    def __repr__(self):
        return f"Slip({self.item!r}, {self.cups})"

    def __str__(self):
        return f"{self.cups} x {self.item}"

slip = Slip("tea", 2)
print(slip)
print([slip])
`, guess: { q: "print uses __str__ for a single object. What will print(slip) show?", answer: "2 x tea", why: "print(slip) asks __str__ for a text. The last line prints a list, and a list shows its items with __repr__: [Slip('tea', 2)]." },
    move: { text: "Make the text for guests friendlier: `2 cups of tea`, but `1 cup of tea`. Leave `__repr__` as it is.", hint: "Choose the word first: word = \"cup\" if self.cups == 1 else \"cups\". Then build the text from it.", swap: ["        return f\"{self.cups} x {self.item}\"", "        word = \"cup\" if self.cups == 1 else \"cups\"\n        return f\"{self.cups} {word} of {self.item}\""], tests: [{ call: "str(Slip('tea', 2))", want: "'2 cups of tea'" }, { call: "str(Slip('coffee', 1))", want: "'1 cup of coffee'" }, { call: "repr(Slip('tea', 2))", want: "\"Slip('tea', 2)\"" }] } },
  dpCompare: { file: "slip.py", steps: true, code: py`
class Slip:
    def __init__(self, item, cups):
        self.item = item
        self.cups = cups

    def __eq__(self, other):
        return self.item == other.item and self.cups == other.cups

    def __add__(self, other):
        return Slip(self.item, self.cups + other.cups)

first = Slip("tea", 2)
second = Slip("tea", 2)

print(first == second)
print(first is second)
print((first + second).cups)
`, guess: { q: "The two slips have the same content. What will first is second show?", answer: "False", why: "== asks your __eq__, which compares the content, so it is True. is asks something else: are these two names for one single object? They aren’t." },
    move: { text: "Let slips be sorted by their number of cups. Write `__lt__(self, other)`, which Python calls for `<`.", hint: "lt stands for “less than”. Return whether self.cups is smaller than other.cups.", swap: ["    def __add__(self, other):", "    def __lt__(self, other):\n        return self.cups < other.cups\n\n    def __add__(self, other):"], tests: [{ call: "Slip('tea', 1) < Slip('tea', 2)", want: "True" }, { call: "[s.cups for s in sorted([Slip('tea', 3), Slip('chai', 1), Slip('tea', 2)])]", want: "[1, 2, 3]" }] } },
  dpContainer: { file: "season.py", code: py`
class Season:
    def __init__(self, days):
        self.days = days

    def __len__(self):
        return len(self.days)

    def __getitem__(self, i):
        return self.days[i]

season = Season([102, 97, 109])
print(len(season))
print(season[-1])

for cups in season:
    print(cups)
print(sum(season))
`, guess: { q: "Nobody wrote a method for sum. What will the last line show?", answer: "308", why: "sum only needs something that it can go through, one value after the other. __getitem__ is enough for that: Python asks for season[0], season[1] and so on, until there is no more." },
    move: { text: "Allow corrections such as `season[0] = 110`. Python calls `__setitem__(self, i, value)` for this line.", hint: "Hand the change on to the list inside: self.days[i] = value", swap: ["    def __getitem__(self, i):", "    def __setitem__(self, i, value):\n        self.days[i] = value\n\n    def __getitem__(self, i):"], tests: [{ call: "s = Season([5, 6])\ns[0] = 110\ns[0]", want: "110" }, { call: "s = Season([5, 6])\ns[-1] = 1\nsum(s)", want: "6" }] } },
  dpCall: { file: "forecast.py", steps: true, code: py`
class Forecast:
    def __init__(self, base, per_degree):
        self.base = base
        self.per_degree = per_degree

    def __call__(self, heat):
        return self.base - self.per_degree * heat

forecast = Forecast(240, 4)
print(forecast(30))

forecast.base = 250
print(forecast(30))
`, guess: { q: "240 cups, and 4 fewer for each degree. What will forecast(30) show the first time?", answer: "120", why: "The brackets behind an object call its __call__: 240 − 4 × 30 = 120. After base has changed, the same call gives 130. The object remembers its settings between the calls." },
    move: { text: "Let the object count how often it was asked: an attribute `calls` that starts at 0 and grows with every call.", hint: "self.calls = 0 belongs in __init__. In __call__, add 1 before the return.", swap: ["        self.per_degree = per_degree\n\n    def __call__(self, heat):\n", "        self.per_degree = per_degree\n        self.calls = 0\n\n    def __call__(self, heat):\n        self.calls = self.calls + 1\n"], tests: [{ call: "f = Forecast(100, 1)\nf.calls", want: "0" }, { call: "f = Forecast(100, 1)\nf(10)\nf(20)\nf.calls", want: "2" }, { call: "Forecast(100, 1)(10)", want: "90" }] } },

  /* Building with objects */
  dpInside: { file: "business.py", steps: true, code: `${stand}

class Business:
    def __init__(self):
        self.stands = {}

    def add(self, stand):
        self.stands[stand.name] = stand

    def takings(self):
        return sum(stand.takings() for stand in self.stands.values())

shop = Business()
shop.add(Stand("Station"))
shop.add(Stand("Park", 20))

shop.stands["Station"].sell(4)
shop.stands["Park"].sell(3)
print(shop.takings())`, guess: { q: "4 cups at 15 rupees, and 3 cups at 20. What will the business say?", answer: "120", why: "The business doesn’t calculate prices itself. It asks each stand for its takings, 60 and 60, and adds the answers." },
    move: { text: "Add a method `best(self)` to `Business`. It returns the name of the stand with the highest takings.", hint: "max over self.stands.values(), with key=lambda stand: stand.takings(). That gives a stand, so ask it for its .name.", swap: ["        return sum(stand.takings() for stand in self.stands.values())", "        return sum(stand.takings() for stand in self.stands.values())\n\n    def best(self):\n        return max(self.stands.values(), key=lambda stand: stand.takings()).name"], tests: [{ call: "b = Business()\nb.add(Stand('A'))\nb.add(Stand('B'))\nb.stands['B'].sell(1)\nb.best()", want: "'B'" }, { call: "b = Business()\nb.add(Stand('A', 10))\nb.add(Stand('B', 20))\nb.stands['A'].sell(5)\nb.stands['B'].sell(2)\nb.best()", want: "'A'" }] } },
  dpChoose: { file: "card.py", code: py`
def bill(cups, price=15):
    return cups * price

class Card:
    def __init__(self):
        self.stamps = 0

    def drink(self):
        self.stamps = self.stamps + 1
        return 0 if self.stamps % 10 == 0 else 15

print(bill(11))

card = Card()
paid = [card.drink() for _ in range(11)]
print(sum(paid))
`, guess: { q: "With the stamp card, every tenth cup is free. What do 11 cups cost with a card?", answer: "150", why: "11 cups cost 165, and one of them was free. bill needs nothing but its two inputs. The card has to remember its stamps from one cup to the next, and that is why it is a class." },
    move: { text: "The Park gives away every fifth cup. Let the card take a number `every`, with the default 10.", hint: "Add every=10 to the brackets of __init__, store it as self.every, and use it after %.", swap: ["    def __init__(self):\n        self.stamps = 0\n\n    def drink(self):\n        self.stamps = self.stamps + 1\n        return 0 if self.stamps % 10 == 0 else 15", "    def __init__(self, every=10):\n        self.stamps = 0\n        self.every = every\n\n    def drink(self):\n        self.stamps = self.stamps + 1\n        return 0 if self.stamps % self.every == 0 else 15"], tests: [{ call: "c = Card(5)\nsum([c.drink() for _ in range(5)])", want: "60" }, { call: "c = Card()\nsum([c.drink() for _ in range(10)])", want: "135" }, { call: "c = Card(every=2)\n[c.drink() for _ in range(4)]", want: "[15, 0, 15, 0]" }] } },
  dpProperty: { file: "stand.py", code: py`
class Stand:
    def __init__(self, name, cups):
        self.name = name
        self.cups = cups

    @property
    def takings(self):
        return self.cups * 15

park = Stand("Park", 10)
print(park.takings)

park.cups = 20
print(park.takings)
`, guess: { q: "takings is used without brackets, like a value. What will the last line show?", answer: "300", why: "Nothing was stored. Each time you write park.takings, Python runs the method behind it and works it out from the cups of this moment." },
    move: { text: "Add a property `milk`: the milliliters of milk that were used, 100 for each cup.", hint: "@property on one line, and below it def milk(self): with the return.", swap: ["    @property\n    def takings(self):", "    @property\n    def milk(self):\n        return self.cups * 100\n\n    @property\n    def takings(self):"], tests: [{ call: "Stand('Park', 3).milk", want: "300" }, { call: "s = Stand('Park', 3)\ns.cups = 5\ns.milk", want: "500" }] } },
  dpSetter: { file: "guard.py", steps: true, code: py`
class Stand:
    def __init__(self, cups):
        self.cups = cups

    @property
    def cups(self):
        return self._cups

    @cups.setter
    def cups(self, value):
        if value < 0:
            raise ValueError(f"cups can't be {value}")
        self._cups = value

park = Stand(26)
try:
    park.cups = -5
except ValueError as error:
    print(error)
print(park.cups)
`, guess: { q: "The value −5 is refused. What will the last line show?", answer: "26", why: "The line park.cups = -5 runs the setter. It raises an error before it stores anything, so the old value is still there." },
    move: { text: "More than 500 cups in a day can only be a typing mistake. Refuse them too, with a `ValueError`.", hint: "Extend the condition: if value < 0 or value > 500:", swap: ["if value < 0:", "if value < 0 or value > 500:"], tests: [{ call: "try:\n    Stand(5000)\n    answer = 'accepted'\nexcept ValueError:\n    answer = 'refused'\nanswer", want: "'refused'" }, { call: "Stand(500).cups", want: "500" }] } },
  dpData: { file: "slip.py", code: py`
from dataclasses import dataclass

@dataclass
class Slip:
    item: str
    cups: int = 1

first = Slip("tea", 2)
print(first)
print(first == Slip("tea", 2))
print(Slip("coffee").cups)
`, guess: { q: "Nobody wrote an __eq__. What will the comparison in the second line of the output show?", answer: "True", why: "@dataclass wrote __init__, __repr__ and __eq__ from the list of fields. Two slips are equal if all their fields are equal." },
    move: { text: "Add a field `price` with the default 15, and a method `total(self)` that returns cups times price.", hint: "A field is one line: price: int = 15. Methods are written as in any class.", swap: ["    cups: int = 1", "    cups: int = 1\n    price: int = 15\n\n    def total(self):\n        return self.cups * self.price"], tests: [{ call: "Slip('tea', 2).total()", want: "30" }, { call: "Slip('coffee', 2, 25).total()", want: "50" }] } },
  dpClassmethod: { file: "lines.py", steps: true, code: py`
class Stand:
    def __init__(self, name, cups):
        self.name = name
        self.cups = cups

    @classmethod
    def from_line(cls, line):
        name, cups = line.split(",")
        return cls(name, int(cups))

    @staticmethod
    def valid(line):
        return line.count(",") == 1

park = Stand.from_line("Park,26")
print(park.cups + 1)
print(Stand.valid("Park;26"))
`, guess: { q: "from_line reads the text \"Park,26\". What will park.cups + 1 show?", answer: "27", why: "from_line takes the text apart, turns the number into an int, and calls cls(...), which is Stand(...). The result is an ordinary stand." },
    move: { text: "Add another way to make a stand: a class method `new(cls, name)` that starts with 0 cups.", hint: "@classmethod, then def new(cls, name): and return cls(name, 0)", swap: ["    @staticmethod", "    @classmethod\n    def new(cls, name):\n        return cls(name, 0)\n\n    @staticmethod"], tests: [{ call: "Stand.new('Market').cups", want: "0" }, { call: "Stand.new('Market').name", want: "'Market'" }] } },

  /* Safe code */
  dpRaise: { file: "stock.py", code: py`
def sell(cups, stock):
    if cups <= 0:
        raise ValueError(f"cups must be above 0, not {cups}")
    if cups > stock:
        raise ValueError(f"only {stock} cups left, not {cups}")
    return stock - cups

print(sell(3, 10))
try:
    print(sell(30, 10))
except ValueError as error:
    print("Not sold:", error)
`, guess: { q: "There are 10 cups, and somebody wants 30. What will the last line show?", answer: "Not sold: only 10 cups left, not 30", ok: ["only 10 cups left, not 30"], why: "The second check raises the error, so the function ends there. The message travels to the except line, and arrives there as error." },
    move: { text: "Half cups don’t exist. If `cups` isn’t an `int`, raise a `TypeError`. Do this check first.", hint: "isinstance(cups, int) is True for whole numbers. So: if not isinstance(cups, int): raise TypeError(...)", swap: ["    if cups <= 0:", "    if not isinstance(cups, int):\n        raise TypeError(f\"cups must be a whole number, not {cups!r}\")\n    if cups <= 0:"], tests: [{ call: "try:\n    sell(2.5, 10)\n    answer = 'accepted'\nexcept TypeError:\n    answer = 'refused'\nanswer", want: "'refused'" }, { call: "try:\n    sell('3', 10)\n    answer = 'accepted'\nexcept TypeError:\n    answer = 'refused'\nanswer", want: "'refused'" }, { call: "sell(2, 10)", want: "8" }] } },
  dpOwn: { file: "soldout.py", code: py`
class SoldOut(Exception):
    """There isn't enough tea left."""

def sell(cups, stock):
    if cups > stock:
        raise SoldOut(f"only {stock} left")
    return stock - cups

for cups in [3, 30]:
    try:
        print("Left:", sell(cups, 10))
    except SoldOut as error:
        print("Sorry,", error)
`, guess: { q: "What will the last line show?", answer: "Sorry, only 10 left", ok: ["only 10 left"], why: "SoldOut is a class without anything of its own. It inherits all it needs from Exception, also the message. Only its name is new, and with it you can catch exactly this problem." },
    move: { text: "Let the error say how many cups are missing: raise `SoldOut` with the message `20 cups missing`, for this example.", hint: "The missing cups are cups - stock. Change the text in the raise line.", swap: ["f\"only {stock} left\"", "f\"{cups - stock} cups missing\""], tests: [last("Sorry, 20 cups missing"), { call: "try:\n    sell(12, 10)\nexcept SoldOut as error:\n    text = str(error)\ntext", want: "'2 cups missing'" }] } },
  dpHints: { file: "average.py", code: py`
def average(cups: list[int], digits: int = 1) -> float:
    """The mean of the cups, rounded."""
    return round(sum(cups) / len(cups), digits)

print(average([40, 36, 26]))
print(average((40, 36, 27)))
`, guess: { q: "The hint asks for a list, but the second call hands over a tuple. The three numbers add up to 103. What will it show? Write an error, if you expect one.", answer: "34.3", why: "Python doesn’t check the hints while the program runs. A tuple works as well, because sum and len accept it. The hints are for people, and for tools that read your code before it runs." },
    move: { text: "Write `cheapest(menu)`, which returns the name of the cheapest drink in a dictionary such as `{\"tea\": 15, \"coffee\": 25}`. Give it both hints: a `dict[str, int]` comes in, and a `str` goes out.", hint: "def cheapest(menu: dict[str, int]) -> str: and then min(menu, key=menu.get)", add: "def cheapest(menu: dict[str, int]) -> str:\n    return min(menu, key=menu.get)", tests: [{ call: "cheapest({'tea': 15, 'coffee': 25})", want: "'tea'" }, { call: "cheapest.__annotations__.get('return') is str", say: "The hint for the result is str." }, { call: "len(cheapest.__annotations__) == 2", say: "The input has a hint too." }] } },
  dpTests: { file: "change.py", code: py`
def change(paid, cost):
    return paid - cost

def test_exact():
    assert change(30, 30) == 0

def test_ordinary():
    assert change(50, 30) == 20

def test_too_little():
    assert change(20, 30) is None

for test in [test_exact, test_ordinary, test_too_little]:
    try:
        test()
        print("ok", test.__name__)
    except AssertionError:
        print("FAIL", test.__name__)
`, guess: { q: "If a guest pays too little, change should give None. Which word will stand in front of test_too_little: ok or FAIL?", answer: "FAIL", ok: ["FAIL test_too_little"], why: "20 − 30 gives −10, and not None. The assert stops the test, and the loop reports it. The test has found a mistake in change before a guest did." },
    move: { text: "Repair `change`, so that all three tests pass. Don’t touch the tests.", hint: "Deal with the special case first: if paid < cost: return None", swap: ["    return paid - cost", "    if paid < cost:\n        return None\n    return paid - cost"], tests: [{ call: "output.count('ok ')", want: "3", as: "the number of passed tests" }, { call: "change(20, 30) is None", say: "Too little money gives None." }, { call: "change(100, 45)", want: "55" }] } },

  /* Generators and decorators */
  dpIter: { file: "ask.py", code: py`
cups = [40, 36]

ask = iter(cups)
print(next(ask))
print(next(ask))
print(next(ask, "nothing left"))
`, guess: { q: "next asks for one value at a time. What will the second line show?", answer: "36", why: "ask remembers how far it has come. The third time there is nothing left, so next gives the replacement that was agreed on." },
    move: { text: "A new iterator starts at the beginning. Make one called `again`, and take its first value into `first`.", hint: "again = iter(cups), and then first = next(again)", add: "again = iter(cups)\nfirst = next(again)", tests: [{ call: "first", want: "40" }, { call: "next(again)", want: "36" }] } },
  dpYield: { file: "countdown.py", steps: true, code: py`
def countdown(start):
    print("begin")
    while start > 0:
        yield start
        start = start - 1
    print("end")

steps = countdown(2)
print("made")
print(next(steps))
print(next(steps))
`, guess: { q: "The function is called before “made” is printed. What will the very first line of the output be?", answer: "made", why: "Calling a function with yield doesn’t run it. It only makes a generator. The first next starts it, and only then does it print begin." },
    move: { text: "Write a generator `evens(limit)` that yields the even numbers 2, 4, 6 and so on, up to and including `limit`.", hint: "A for loop over range(2, limit + 1, 2), with yield inside.", add: "def evens(limit):\n    for n in range(2, limit + 1, 2):\n        yield n", tests: [{ call: "list(evens(6))", want: "[2, 4, 6]" }, { call: "list(evens(7))", want: "[2, 4, 6]" }, { call: "list(evens(1))", want: "[]" }, { call: "next(evens(100))", want: "2" }] } },
  dpBatches: { file: "batches.py", code: py`
def batches(items, size):
    for start in range(0, len(items), size):
        yield items[start:start + size]

cups = [40, 36, 26, 38, 30]
for batch in batches(cups, 2):
    print(batch)
`, guess: { q: "Five numbers in groups of two. What will the last line show?", answer: "[30]", ok: ["30"], why: "The groups begin at 0, 2 and 4. For the last one, only a single number is left, and a slice that goes too far stops at the end of the list." },
    move: { text: "Some training programs leave out an incomplete last group. Add a parameter `drop_last=False`. If it is `True`, yield only full groups.", hint: "Keep the slice in a name. Yield it if len(batch) == size, or if drop_last is off: if len(batch) == size or not drop_last:", swap: ["def batches(items, size):\n    for start in range(0, len(items), size):\n        yield items[start:start + size]", "def batches(items, size, drop_last=False):\n    for start in range(0, len(items), size):\n        batch = items[start:start + size]\n        if len(batch) == size or not drop_last:\n            yield batch"], tests: [{ call: "list(batches([1, 2, 3], 2, drop_last=True))", want: "[[1, 2]]" }, { call: "list(batches([1, 2, 3], 2))", want: "[[1, 2], [3]]" }, { call: "list(batches([1, 2], 2, drop_last=True))", want: "[[1, 2]]" }] } },
  dpClosure: { file: "tips.py", steps: true, code: py`
def add_tip(percent):
    def bill(amount):
        return amount + amount * percent / 100
    return bill

small = add_tip(10)
large = add_tip(50)
print(small(200))
print(large(200))
`, guess: { q: "large was made with 50 percent. What will large(200) show?", answer: "300.0", ok: ["300"], why: "add_tip ended long ago, but the function it made still remembers its own percent: 10 for small, and 50 for large." },
    move: { text: "Write `scaler(low, high)`. It returns a function that turns `low` into 0, `high` into 1, and everything between in proportion.", hint: "The inner function returns (value - low) / (high - low).", add: "def scaler(low, high):\n    def scale(value):\n        return (value - low) / (high - low)\n    return scale", tests: [{ call: "scaler(10, 20)(15)", want: "0.5" }, { call: "scaler(0, 4)(4)", want: "1.0" }, { call: "scaler(10, 20)(10)", want: "0.0" }] } },
  dpDecorator: { file: "loud.py", steps: true, code: py`
def loud(function):
    def wrapper(*args, **kwargs):
        result = function(*args, **kwargs)
        print("bill gives", result)
        return result
    return wrapper

@loud
def bill(cups, price=15):
    return cups * price

total = bill(2) + bill(3, price=20)
print(total)
`, guess: { q: "What will the last line show?", answer: "90", why: "30 + 60. The wrapper prints each result on its way, and then hands it back unchanged. Without its return, both results would be None." },
    move: { text: "The first word of the message is typed by hand. Every function knows its own name: use `function.__name__`, so that the message is right for any function.", hint: "print(function.__name__, \"gives\", result)", swap: ["print(\"bill gives\", result)", "print(function.__name__, \"gives\", result)"], tests: [{ call: "output.splitlines()[0]", want: "'bill gives 30'", as: "the first line" }, { call: "'bill gives' not in source", say: "The name isn’t typed by hand any more." }, { call: "loud(len)([1, 2, 3])", want: "3" }] } },
  dpContext: { file: "till.py", steps: true, code: py`
class Opened:
    def __init__(self, name):
        self.name = name

    def __enter__(self):
        print("unlock", self.name)
        return self

    def __exit__(self, kind, error, trace):
        print("lock", self.name)

with Opened("till") as box:
    print("count the money in the", box.name)
print("go home")
`, guess: { q: "What will the third line of the output be?", answer: "lock till", why: "When the indented block ends, Python calls __exit__ by itself. Only then does the program go on with the line below the block." },
    move: { text: "Does the till get locked if something goes wrong? Put `raise ValueError(\"a coin is missing\")` into the block, below the print. Then catch the error around the whole `with`, and print `noticed`.", hint: "try: goes above with, and everything in the block moves in by one step. Below it, at the level of try: except ValueError: print(\"noticed\")", swap: ["with Opened(\"till\") as box:\n    print(\"count the money in the\", box.name)", "try:\n    with Opened(\"till\") as box:\n        print(\"count the money in the\", box.name)\n        raise ValueError(\"a coin is missing\")\nexcept ValueError:\n    print(\"noticed\")"], tests: [{ call: "output.splitlines()[-3:]", want: "['lock till', 'noticed', 'go home']", as: "the last three lines" }] } },

  /* Modules and packages */
  dpModule: { file: "main.py", files: { "prices.py": shop }, code: py`
import prices
from prices import bill

print(prices.MENU["coffee"])
print(bill("tea", 3))
`, guess: { q: "Open the tab prices.py and read it. What will the last line show?", answer: "45", why: "bill stands in the other file. After the import, you use it as if you had written it here: 3 cups at 15 rupees." },
    move: { text: "Make `dearest` the name of the most expensive drink on the menu in `prices`.", hint: "The menu is a dictionary, so max with a key works: max(prices.MENU, key=prices.MENU.get)", add: "dearest = max(prices.MENU, key=prices.MENU.get)", tests: [{ call: "dearest", want: "'coffee'" }, { call: "source.count('25') == 0", say: "The price comes from the module, not from you." }] } },
  dpLoud: { file: "main.py", files: { "report.py": loaded }, code: py`
from report import total

print(total([1, 2]))
`, guess: { q: "Open the tab report.py. This program only wants to borrow total. What will the first line of the output be?", answer: "Report: 102", ok: ["102"], why: "An import runs the whole file from top to bottom, also the print at its end. So a stranger’s report appears before your own result." },
    move: { text: "Is a file run again if it is imported a second time? Add `import report` at the end, and count the reports in the output.", hint: "One line at the end is enough. Then run it, and look for “Report”.", add: "import report", tests: [{ call: "output.count('Report')", want: "1", as: "the number of reports" }, { call: "source.count('import') >= 2", say: "There is a second import." }] } },
  dpMain: { file: "report.py", code: py`
def total(cups):
    return sum(cups)

print("My name is", __name__)
print("Report:", total([40, 36, 26]))
`, guess: { q: "You start this file yourself. What will stand after “My name is”?", answer: "__main__", ok: ["My name is __main__", "main"], why: "Python gives every file a variable called __name__. In the file that you start, it is __main__. In a file that is imported, it is the name of the module, here report." },
    move: { text: "Remove the line with `My name is`. Then make sure that the report is printed only if the file is started itself, and not when it is imported.", hint: "if __name__ == \"__main__\": and below it, indented, the line that prints the report.", swap: ["print(\"My name is\", __name__)\nprint(\"Report:\", total([40, 36, 26]))", "if __name__ == \"__main__\":\n    print(\"Report:\", total([40, 36, 26]))"], tests: [{ call: "output", want: "'Report: 102'", as: "the output when it is started" }, { call: "import io, contextlib\nto = io.StringIO()\nwith contextlib.redirect_stdout(to):\n    exec(source, {'__name__': 'report'})\nto.getvalue() == ''", say: "Nothing is printed when the file is imported." }] } },
  dpPackage: { file: "main.py", files: { "shop/__init__.py": "\"\"\"The program of the tea business.\"\"\"\n", "shop/prices.py": shop, "shop/stands.py": shopStands }, code: py`
from shop.stands import Stand

park = Stand("Park")
park.sell("tea", 2)
park.sell("coffee", 1)
print(park.takings)
`, guess: { q: "The files are in the tabs. Two teas and a coffee: what will the program show?", answer: "55", why: "main.py asks shop/stands.py for Stand, and stands.py asks shop/prices.py for bill: 30 + 25. No file needs to know everything." },
    move: { text: "Import `MENU` from the module `prices` of the package, and make `drinks` a sorted list of all the drinks.", hint: "The dot stands for the folder: from shop.prices import MENU. Then sorted(MENU).", add: "from shop.prices import MENU\ndrinks = sorted(MENU)", tests: [{ call: "drinks", want: "['chai', 'coffee', 'tea']" }] } },

  /* Your own small PyTorch */
  dpLayer: { file: "layer.py", steps: true, code: py`
class Linear:
    def __init__(self, weights, bias):
        self.weights = weights
        self.bias = bias

    def __call__(self, x):
        total = self.bias
        for w, value in zip(self.weights, x):
            total = total + w * value
        return total

station = Linear([-4, 10], 160)
print(station([5, 1]))      # 5 degrees above 20, and a Sunday
print(station([10, 0]))     # 10 degrees above 20, no Sunday
`, guess: { q: "The bias is 160, and the weights are −4 and 10. What will the first line show?", answer: "150", why: "160 − 4 × 5 + 10 × 1 = 150. Each input is multiplied by its own weight, and the bias is there even if all the inputs are 0." },
    move: { text: "The Park is different: 60 cups to begin with, 2 more for each degree, and 30 more on a Sunday. Make a layer `park`.", hint: "The first weight belongs to the heat, the second to Sunday: Linear([2, 30], 60)", add: "park = Linear([2, 30], 60)", tests: [{ call: "park([0, 0])", want: "60" }, { call: "park([5, 1])", want: "100" }, { call: "park([10, 0])", want: "80" }] } },
  dpModuleClass: { file: "tiny.py", code: py`
class Parameter:
    def __init__(self, value):
        self.value = value
        self.grad = 0.0

class Module:
    def __call__(self, x):
        return self.forward(x)

    def forward(self, x):
        raise NotImplementedError("write forward() in the child class")

    def parameters(self):
        return []

class Line(Module):
    def __init__(self, weight, bias):
        self.weight = Parameter(weight)
        self.bias = Parameter(bias)

    def forward(self, x):
        return self.weight.value * x + self.bias.value

    def parameters(self):
        return [self.weight, self.bias]

line = Line(-4, 160)
print(line(10))
print(len(line.parameters()))
`, guess: { q: "Line has no __call__ of its own. What will line(10) show?", answer: "120", why: "line(10) finds __call__ in the parent, Module. It calls self.forward(10), and that is the one of Line: −4 × 10 + 160." },
    move: { text: "Write a layer without any parameters: `Double`, a child of `Module`. Its `forward` returns twice the input.", hint: "Only forward is needed. parameters() comes from the parent, and gives an empty list.", add: "class Double(Module):\n    def forward(self, x):\n        return 2 * x", tests: [{ call: "Double()(21)", want: "42" }, { call: "Double().parameters()", want: "[]" }, { call: "isinstance(Double(), Module)", say: "Double is a Module." }] } },
  dpModel: { file: "bend.py", steps: true, files: { "tiny.py": tiny }, code: py`
from tiny import Linear, ReLU, Sequential

first = Linear([[1], [1]], [0, -2])     # two outputs
second = Linear([[10, -20]], [50])      # one output
model = Sequential(first, ReLU(), second)

print(first([3]))
print(model([1]), model([2]), model([3]))
print(len(model.parameters()))
`, guess: { q: "The first layer has two outputs: 1 × 3 + 0, and 1 × 3 − 2. What will the first line show?", answer: "[3, 1]", ok: ["3, 1"], why: "Each output has a row of weights and a bias of its own. The next line shows 60, 70, 60: the curve goes up and then down, which no single line can do." },
    move: { text: "Look between the layers: make `inside` the list that comes out of `ReLU` for the input `[1]`.", hint: "Use the layers one after the other: ReLU()(first([1]))", add: "inside = ReLU()(first([1]))", tests: [{ call: "inside", want: "[1, 0]" }] } },
  dpLoss: { file: "loss.py", code: py`
data = [(1, 3), (2, 6)]      # the right answer is always 3 times the input

def loss(w):
    squares = [(w * x - y) ** 2 for x, y in data]
    return sum(squares) / len(squares)

print(loss(2))

nudge = 0.0001
slope = (loss(2 + nudge) - loss(2)) / nudge
print(round(slope, 2))
`, guess: { q: "With w = 2, the model says 2 and 4 instead of 3 and 6. What is the mean of the two squared errors?", answer: "2.5", why: "The errors are −1 and −2, their squares 1 and 4, and the mean is 2.5. The second line says −5.0: if w grows a little, the loss falls five times as fast. So w should grow." },
    move: { text: "Now start on the other side. Make `slope4` the slope at w = 4, rounded to 2 digits.", hint: "The same formula with 4 in both places: round((loss(4 + nudge) - loss(4)) / nudge, 2)", add: "slope4 = round((loss(4 + nudge) - loss(4)) / nudge, 2)", tests: [{ call: "slope4", want: "5.0" }] } },
  dpOptimizer: { file: "steps.py", steps: true, files: { "tiny.py": tiny }, code: py`
from tiny import Linear, find_gradients, mse

class SGD:
    def __init__(self, parameters, lr=0.01):
        self.parameters = parameters
        self.lr = lr

    def step(self):
        for p in self.parameters:
            p.value = p.value - self.lr * p.grad

data = [([1], [3]), ([2], [6])]
model = Linear([[2]], [0])
weight = model.weights[0][0]

optimizer = SGD([weight], lr=0.1)
find_gradients(model, data)
print(round(weight.grad, 2))
optimizer.step()
print(round(weight.value, 2))
`, guess: { q: "The weight is 2, its gradient is −5, and the learning rate is 0.1. What will the weight be after one step?", answer: "2.5", why: "2 − 0.1 × (−5) = 2.5. Minus a negative number is plus, so the weight grows, toward the right answer 3." },
    move: { text: "One step isn’t enough. Below the program, take 20 more steps: each time, set `weight.grad = 0.0`, find the gradients, and step.", hint: "for _ in range(20): and three indented lines. find_gradients adds to the old gradient, and that is why it has to be cleared first.", add: "for _ in range(20):\n    weight.grad = 0.0\n    find_gradients(model, data)\n    optimizer.step()", tests: [{ call: "round(weight.value, 2)", want: "3.0" }, { call: "round(mse(model, data), 3)", want: "0.0" }] } },
  dpLoader: { file: "load.py", files: { "tiny.py": tiny }, code: py`
import random

class Season:
    def __init__(self, rows):
        self.rows = rows

    def __len__(self):
        return len(self.rows)

    def __getitem__(self, i):
        heat, cups = self.rows[i]
        return [(heat - 20) / 10], [cups / 100]

class DataLoader:
    def __init__(self, dataset, batch_size=1, shuffle=False):
        self.dataset = dataset
        self.batch_size = batch_size
        self.shuffle = shuffle

    def __iter__(self):
        order = list(range(len(self.dataset)))
        if self.shuffle:
            random.shuffle(order)
        for start in range(0, len(order), self.batch_size):
            yield [self.dataset[i] for i in order[start:start + self.batch_size]]

season = Season([(20, 160), (25, 140), (30, 120), (35, 100), (40, 80)])
print(season[2])
for batch in DataLoader(season, batch_size=2):
    print(len(batch))
`, guess: { q: "Five days in batches of two. What will the last line show?", answer: "1", why: "The batches have 2, 2 and 1 examples. Each example is a pair: the input and the right answer, both as lists." },
    move: { text: "Make `loader`, which cuts the season into batches of 3, in a random order.", hint: "DataLoader(season, batch_size=3, shuffle=True)", add: "loader = DataLoader(season, batch_size=3, shuffle=True)", tests: [{ call: "[len(b) for b in loader]", want: "[3, 2]" }, { call: "sorted(x[0] for b in loader for x, y in b)", want: "[0.0, 0.5, 1.0, 1.5, 2.0]" }, { call: "loader.shuffle", want: "True" }] } },
  dpLoop: { file: "train.py", files: { "tiny.py": tiny }, code: py`
import random
from tiny import SGD, DataLoader, Linear, Season, find_gradients, mse

random.seed(1)
season = Season([(20, 161), (22, 151), (25, 141), (28, 127),
                 (30, 121), (33, 107), (35, 101), (38, 88)])

model = Linear([[0.0]], [0.0])
optimizer = SGD(model.parameters(), lr=0.1)

for epoch in range(100):
    for batch in DataLoader(season, batch_size=4, shuffle=True):
        optimizer.zero_grad()
        find_gradients(model, batch)
        optimizer.step()
    if epoch % 25 == 0:
        print("epoch", epoch, "loss", round(mse(model, season), 4))

tomorrow = model([(31 - 20) / 10])[0] * 100
print("Tomorrow, at 31 degrees:", round(tomorrow), "cups")
`, guess: { q: "Look at the days with 30 and 33 degrees: 121 and 107 cups. What will the model say for 31 degrees?", answer: "116", ok: ["115", "117", "118", "Tomorrow, at 31 degrees: 116 cups", "116 cups"], why: "The model never saw a day with 31 degrees. It found a weight and a bias that fit the eight days, and the new day lies on the same line." },
    move: { text: "The owner’s real question was about milk. Each cup needs 100 ml. Make `milk` the liters to buy for tomorrow, rounded to one digit.", hint: "tomorrow is the number of cups. Times 100 gives milliliters, and divided by 1000 liters.", add: "milk = round(tomorrow * 100 / 1000, 1)", tests: [{ call: "milk", want: "11.6" }] } },
}), ...tasks };
