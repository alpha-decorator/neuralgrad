/** Every code sample of the Python lessons. `npm run check-code` runs them all: samples must work, guesses must match the real output, and each task must fail at first and pass with its solution. */
import { drills } from "./python-drills.ts";
import { more } from "./python-examples.ts";
import { moves, solve } from "./python-moves.ts";
import { practice } from "./python-practice.ts";
import { slips, type Slip } from "./python-slips.ts";

export type Test = { /** A Python expression. `output`, `source` and `wrote` are available. */ call: string; want?: string; /** Needed when there is no `want`. */ say?: string; /** What to call the result, when the expression says little. */ as?: string; /** Other first values for these names. */ with?: Record<string, string>; /** A private case: the learner sees only whether it passes. */ hidden?: boolean; /** What to show as the input and the result, when the code behind them isn’t meant to be read. */ input?: string; show?: string; files?: Record<string, string> };
export type Task = { title: string; /** Easy unless it says otherwise. */ level?: "Moderate" | "Hard" | "Really hard"; text: string; tests: Test[]; hint: string; solution: string; /** Typical mistakes, from python-slips.ts. */ slips?: Slip[]; /** A picture of the chart to make. */ goal?: string };
export type Snippet = {
  id: string; file: string; code: string; files?: Record<string, string>;
  /** The learner types what the program will show. `ok` holds other ways to write the answer. */
  guess?: { q: string; answer: string; ok?: string[]; why: string };
  /** A change to make after running the sample, from python-moves.ts. */
  move?: Omit<Task, "title">;
  /** Offer to go through it one step at a time. */
  steps?: boolean;
  /** The sample is meant to stop with this error. */
  fails?: string;
  task?: Task;
};
const py = (s: TemplateStringsArray) => s.raw[0].trim();

export const week = "day,cups,price\nMon,42,15\nTue,36,15\nWed,51,15\n";
export const messy = "day,cups,price\nMon,42,15\nTue,36,15\nWed,51,15\nThu,,15\nFri,64,18\nSat,closed,18\n";

const list = {
  /* Values */
  first: { file: "stall.py", code: py`
print("Open for business")
print("Tea is 15 rupees")
print(15 + 15)
`, guess: { q: "What will the third line show?", answer: "30", why: "There are no quotes around 15 + 15, so Python works it out first and shows the result. Text in quotes is shown exactly as it is." } },
  numbers: { file: "stall.py", code: py`
print(42 * 15)     # 42 cups at 15 rupees
print(630 - 210)   # minus the milk and the tea
print(630 / 42)    # back to the price of one cup
print(50 // 15)    # whole cups for 50 rupees
print(50 % 15)     # and what is left over
`, guess: { q: "What will 630 / 42 show?", answer: "15.0", why: "Dividing with / always gives a number with a decimal point, even when it comes out even." } },
  names: { file: "stall.py", steps: true, code: py`
cups = 42
price = 15
takings = cups * price
print(takings)

cups = 50
print(takings)
`, guess: { q: "The last line shows takings again, after cups became 50. What will it be?", answer: "630", why: "Line 3 ran once, when cups was 42, and kept the answer: 630. Changing cups later doesn’t go back and run line 3 again." } },
  text: { file: "sign.py", code: py`
drink = "Masala tea"
cups = 42

print(drink + " is ready")
print(drink.upper())
print(len(drink))
print(f"We sold {cups} cups of {drink}")
`, guess: { q: "What will len(drink) show?", answer: "10", why: "len counts every character, and the space is a character too." } },
  types: { file: "types.py", code: py`
cups = "42"
more = "8"

print(cups + more)
print(int(cups) + int(more))
print(type(cups))
print(type(15), type(15.5), type(True))
`, guess: { q: "What will cups + more show on the first line?", answer: "428", why: "Both have quotes, so they are text. With text, + puts one after the other. int() turns them into numbers, and then + adds." } },
  dayTask: { file: "evening.py", code: py`
cups = 60
price = 15
cost = 420

profit = 0   # change this line
print(profit)
`, task: { title: "The day’s profit", text: "Work out the profit: what you earned from the cups, minus the cost. Use the names, not the numbers, so that it still works tomorrow.", hint: "Multiply cups by price to get what you earned. Then subtract cost.", solution: py`
cups = 60
price = 15
cost = 420

profit = cups * price - cost
print(profit)
`, tests: [{ call: "profit", want: "480" }, { with: { cups: "10" }, call: "profit", want: "-270" }, { with: { price: "20", cost: "100" }, call: "profit", want: "1100" }] } },
  signTask: { file: "sign.py", code: py`
item = "Samosa"
price = 12

sign = ""   # change this line
print(sign)
`, task: { title: "Write the sign", text: "Make sign say: Samosa: only 12 rupees. Build it from item and price with an f-string.", hint: "Put an f before the first quote, and each name in curly brackets: f\"{item}: ...\"", solution: py`
item = "Samosa"
price = 12

sign = f"{item}: only {price} rupees"
print(sign)
`, tests: [{ call: "sign", want: "'Samosa: only 12 rupees'" }, { with: { item: "'Lassi'", price: "40" }, call: "sign", want: "'Lassi: only 40 rupees'" }] } },
  typedTask: { file: "order.py", code: py`
ordered = "35"

double = ordered * 2
print(double)
`, task: { title: "A number in disguise", text: "Someone typed the order as text. double should be the number 70, not 3535. Repair the third line.", hint: "Turn ordered into a number with int() before you multiply.", solution: py`
ordered = "35"

double = int(ordered) * 2
print(double)
`, tests: [{ call: "double", want: "70" }, { with: { ordered: "'8'" }, call: "double", want: "16" }] } },

  coins: { file: "coins.py", code: py`
amount = 47

tens = 0
fives = 0
ones = 0

print(tens, fives, ones)
`, task: { title: "Change in coins", level: "Moderate", text: "A customer gets 47 rupees back. Pay with as few coins as you can, using coins of 10, 5 and 1. Work out how many of each you need. It should work for any amount.", hint: "amount // 10 is the number of tens. amount % 10 is what is still left to pay. Do the same again with that.", solution: py`
amount = 47

tens = amount // 10
left = amount % 10
fives = left // 5
ones = left % 5

print(tens, fives, ones)
`, tests: [{ call: "(tens, fives, ones)", want: "(4, 1, 2)" }, { with: { amount: "30" }, call: "(tens, fives, ones)", want: "(3, 0, 0)" }, { with: { amount: "99" }, call: "(tens, fives, ones)", want: "(9, 1, 4)" }] } },
  receipt: { file: "receipt.py", code: py`
cups = "42"
price = "15.50"

receipt = ""   # change this line
print(receipt)
`, task: { title: "Print the receipt", level: "Hard", text: "Both values came from a form, so both are text. Make receipt say: 42 cups, 651.00 rupees. The total always has two decimals.", hint: "Turn cups into an int and price into a float, and multiply. In the f-string, :.2f after a name gives two decimals.", solution: py`
cups = "42"
price = "15.50"

total = int(cups) * float(price)
receipt = f"{cups} cups, {total:.2f} rupees"
print(receipt)
`, tests: [{ call: "receipt", want: "'42 cups, 651.00 rupees'" }, { with: { cups: "'3'", price: "'9.99'" }, call: "receipt", want: "'3 cups, 29.97 rupees'" }] } },

  /* Collections */
  lists: { file: "week.py", code: py`
takings = [630, 540, 720, 480, 810]

print(takings[0])
print(takings[1])
print(takings[-1])
print(len(takings))
`, guess: { q: "What will takings[1] show?", answer: "540", why: "Counting starts at 0. So [0] is the first day, and [1] is the second." } },
  changing: { file: "week.py", code: py`
takings = [630, 540, 720, 480, 810]

takings.append(900)      # Saturday
takings[1] = 560         # Tuesday was written down wrong

print(takings)
print(sum(takings), max(takings))
print(sum(takings) / len(takings))
print(sorted(takings))
print(takings)
`, guess: { q: "sorted(takings) shows the week in order of size. What does the last line show after that?", answer: "[630, 560, 720, 480, 810, 900]", why: "sorted makes a new list and leaves yours alone. To change your own list, write takings.sort()." } },
  shared: { file: "copy.py", steps: true, code: py`
monday = [630, 540]
backup = monday
backup.append(720)

print(monday)
`, guess: { q: "Only backup was changed. What is in monday?", answer: "[630, 540, 720]", why: "There is only one list here, and it has two names. For a second list, write backup = monday.copy()." } },
  slices: { file: "week.py", code: py`
takings = [630, 540, 720, 480, 810, 900]

print(takings[1:3])
print(takings[:3])
print(takings[3:])
print(takings[-2:])
`, guess: { q: "What will takings[1:3] show?", answer: "[540, 720]", why: "It starts at position 1 and stops before position 3. So you get 3 − 1 = 2 items." } },
  menu: { file: "menu.py", code: py`
menu = {"tea": 15, "coffee": 25, "samosa": 12}

print(menu["coffee"])

menu["lassi"] = 40     # a new key: added
menu["tea"] = 18       # an old key: replaced

print(menu)
print(len(menu))
print("juice" in menu)
print(menu.get("juice", 0))
`, guess: { q: "How many items does the menu have at the end?", answer: "4", why: "lassi was new, so it was added. tea was already there, so only its price changed. Each key appears once." } },
  sets: { file: "visitors.py", code: py`
stall = ("Corner Tea", 12.97, 77.59)   # name and place on the map
name, north, east = stall
print(name, north)

visitors = ["Asha", "Ravi", "Asha", "Meena", "Ravi"]
people = set(visitors)
print(len(visitors))
print(len(people))
print("Meena" in people)
`, guess: { q: "How many different people came?", answer: "3", why: "A set keeps each value once, so Asha and Ravi are counted only once." } },
  averageTask: { file: "average.py", code: py`
cups = [42, 36, 51, 47]

average = 0   # change this line
print(average)
`, task: { title: "An average day", text: "Work out the average of cups. It should still be right when the list gets longer.", hint: "Add them up with sum, and divide by how many there are, with len.", solution: py`
cups = [42, 36, 51, 47]

average = sum(cups) / len(cups)
print(average)
`, tests: [{ call: "average", want: "44.0" }, { with: { cups: "[10, 20]" }, call: "average", want: "15.0" }, { with: { cups: "[7]" }, call: "average", want: "7.0" }, { with: { cups: "[1, 2]" }, call: "average", want: "1.5" }] } },
  menuTask: { file: "menu.py", code: py`
menu = {"tea": 15, "coffee": 25, "samosa": 12}

# 1. Coffee now costs 30.
# 2. Add "biscuit" for 5.

print(menu)
`, task: { title: "Change the menu", text: "Do the two things in the comments. Leave the other prices as they are.", hint: "Both use the same form: menu[\"coffee\"] = ...", solution: py`
menu = {"tea": 15, "coffee": 25, "samosa": 12}

menu["coffee"] = 30
menu["biscuit"] = 5

print(menu)
`, tests: [{ call: "menu.get('coffee')", want: "30", say: "Coffee costs 30." }, { call: "menu.get('biscuit')", want: "5", say: "There is a biscuit for 5." }, { call: "(menu.get('tea'), menu.get('samosa'), len(menu))", want: "(15, 12, 4)", say: "Tea and samosa are unchanged, and there are four items." }] } },
  bestTask: { file: "best.py", code: py`
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
takings = [630, 540, 720, 480, 810]

best = ""   # the name of the best day
print(best)
`, task: { title: "The best day", text: "Find the name of the day with the highest takings. The two lists have the same order, so the same position belongs to the same day.", hint: "max(takings) is the highest amount. takings.index(amount) tells you its position. Use that position in days.", solution: py`
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
takings = [630, 540, 720, 480, 810]

best = days[takings.index(max(takings))]
print(best)
`, tests: [{ call: "best", want: "'Fri'" }, { with: { takings: "[900, 540, 720, 480, 810]" }, call: "best", want: "'Mon'" }, { with: { takings: "[1, 2, 9, 4, 5]" }, call: "best", want: "'Wed'" }] } },

  weekend: { file: "weekend.py", code: py`
takings = [630, 540, 720, 480, 810, 900, 960]   # Monday to Sunday

extra = 0   # change this line
print(extra)
`, task: { title: "Is the weekend worth it?", level: "Moderate", text: "How much more do you take on an average weekend day than on an average weekday? Monday to Friday are weekdays. Saturday and Sunday are the weekend.", hint: "Make two slices: takings[:5] and takings[5:]. Work out the average of each, with sum and len, and subtract.", solution: py`
takings = [630, 540, 720, 480, 810, 900, 960]   # Monday to Sunday

weekdays = takings[:5]
weekend = takings[5:]
extra = sum(weekend) / len(weekend) - sum(weekdays) / len(weekdays)
print(extra)
`, tests: [{ call: "extra", want: "294.0" }, { with: { takings: "[10, 10, 10, 10, 10, 20, 40]" }, call: "extra", want: "20.0" }, { with: { takings: "[50, 0, 0, 0, 0, 5, 5]" }, call: "extra", want: "-5.0" }] } },
  share: { file: "share.py", code: py`
menu = {"tea": 15, "coffee": 25}
sold = {"tea": [42, 36, 51], "coffee": [12, 20, 9]}   # cups on each day

share = 0   # change this line
print(share)
`, task: { title: "How much of it is tea?", level: "Hard", text: "What percentage of all your takings comes from tea? Round it to one decimal with round(number, 1).", hint: "sold[\"tea\"] is a list, so sum(sold[\"tea\"]) is the number of cups. Times the price, that is the money from tea. Do the same for coffee. The share is tea divided by both together, times 100.", solution: py`
menu = {"tea": 15, "coffee": 25}
sold = {"tea": [42, 36, 51], "coffee": [12, 20, 9]}   # cups on each day

tea = sum(sold["tea"]) * menu["tea"]
coffee = sum(sold["coffee"]) * menu["coffee"]
share = round(tea / (tea + coffee) * 100, 1)
print(share)
`, tests: [{ call: "share", want: "65.4" }, { with: { sold: "{'tea': [10], 'coffee': [2, 4]}" }, call: "share", want: "50.0" }, { with: { menu: "{'tea': 20, 'coffee': 20}" }, call: "share", want: "75.9" }] } },

  /* Decisions and loops */
  truth: { file: "day.py", code: py`
takings = 630
raining = True

print(takings > 500)
print(takings == 600)
print(takings != 600)
print("Good and dry:", takings > 500 and not raining)
`, guess: { q: "What will the last line show?", answer: "Good and dry: False", ok: ["False"], why: "and needs both sides to be true. The takings were good, but it was raining, so not raining is False." } },
  branch: { file: "day.py", steps: true, code: py`
cups = 42

if cups >= 60:
    print("A great day")
elif cups >= 30:
    print("A normal day")
else:
    print("A slow day")

print("Closing up")
`, guess: { q: "What is the last line you will see?", answer: "Closing up", why: "One branch runs, and it prints “A normal day”. The last line has no indent, so it doesn’t belong to any branch and always runs." } },
  loop: { file: "week.py", steps: true, code: py`
takings = [630, 540, 720]

for amount in takings:
    print("Took", amount)

print("Done")
`, guess: { q: "How many times will Done appear? Write a number.", answer: "1", ok: ["once","one","1 time"], why: "Only the indented line is repeated. Done comes after the loop, so it runs once, at the end." } },
  range: { file: "count.py", code: py`
for day in range(1, 4):
    print("Day", day)

days = ["Mon", "Tue", "Wed"]
takings = [630, 540, 720]
for day, amount in zip(days, takings):
    print(day, amount)
`, guess: { q: "What is the last number that range(1, 4) gives?", answer: "3", why: "Like a slice, range stops before the end. range(4) alone starts at 0 and also stops at 3." } },
  gather: { file: "week.py", steps: true, code: py`
takings = [630, 540, 720, 480, 810]

total = 0
good = []
for amount in takings:
    total = total + amount
    if amount > 600:
        good.append(amount)

print(total)
print(good)
`, guess: { q: "What will be in good?", answer: "[630, 720, 810]", why: "Each day is tested in turn, and only days above 600 are added." } },
  compact: { file: "compact.py", code: py`
cups = [42, 36, 51, 30]

takings = [c * 15 for c in cups]
busy = [c for c in cups if c > 40]

print(takings)
print(busy)
`, guess: { q: "What will the last line show?", answer: "[42, 51]", ok: ["42, 51", "[42,51]"], why: "Each c is tested in turn, and only those above 40 go into the new list. takings has no if, so it has a value for every day." } },
  compactTask: { file: "orders.py", code: py`
orders = ["tea ", "", " Coffee", "TEA"]

clean = []   # change this line
print(clean)
`, task: { title: "Tidy orders", level: "Moderate", text: "Make `clean` a new list with every order in small letters and without spaces around it. Leave out orders that are empty or hold only spaces. Use a list comprehension, without `append`.", hint: "order.strip().lower() tidies one order. An empty text counts as False, so the condition can be: if order.strip()", solution: py`
orders = ["tea ", "", " Coffee", "TEA"]

clean = [order.strip().lower() for order in orders if order.strip()]
print(clean)
`, tests: [
    { call: "clean", want: "['tea', 'coffee', 'tea']" },
    { with: { orders: "['Lassi']" }, call: "clean", want: "['lassi']" },
    { with: { orders: "['  ', 'tea']" }, call: "clean", want: "['tea']" },
    { with: { orders: "[' MASALA chai ', 'Tea']" }, call: "clean", want: "['masala chai', 'tea']" },
    { with: { orders: "[]" }, call: "clean", want: "[]" },
    { with: { orders: "['', ' ', '   ']" }, call: "clean", want: "[]" },
    { with: { orders: "['a', 'B ', ' c']" }, call: "clean", want: "['a', 'b', 'c']" },
    { with: { orders: "['Tea', 'tea', ' tea ', '']" }, call: "clean", want: "['tea', 'tea', 'tea']" },
    { call: "'append' not in source", say: "It works without append." },
  ] } },
  milk: { file: "milk.py", steps: true, code: py`
milk = 1000   # ml
cups = 0

while milk >= 150:
    milk = milk - 150
    cups = cups + 1

print(cups, "cups")
print(milk, "ml left")
`, guess: { q: "Each cup needs 150 ml. How much milk will be left?", answer: "100 ml left", ok: ["100","100 ml","100ml"], why: "After six cups, 100 ml remain. That isn’t enough for another cup, so the test is false and the loop ends." } },
  learn: { file: "learn.py", steps: true, code: py`
cups, takings = 42, 630
price = 0                                # a bad first guess

for step in range(8):
    miss = takings - price * cups        # how far off are we?
    price = price + miss * 0.01          # move a little that way
    print(step, round(price, 2))
`, guess: { q: "The program doesn’t know the price of a cup. Which number will its guess come close to?", answer: "15", why: "Each miss pushes the guess the right way, and the pushes get smaller as it comes closer. 42 × 15 is 630." } },
  aboveTask: { file: "above.py", code: py`
cups = [42, 36, 51, 64, 30]
average = sum(cups) / len(cups)

above = 0
# count the days above average here

print(above)
`, task: { title: "Better than average", text: "Count how many days were above the average.", hint: "Loop over cups. When a day is greater than average, add 1 to above.", solution: py`
cups = [42, 36, 51, 64, 30]
average = sum(cups) / len(cups)

above = 0
for day in cups:
    if day > average:
        above = above + 1

print(above)
`, tests: [{ call: "above", want: "2" }, { with: { cups: "[1, 1, 1, 9]" }, call: "above", want: "1" }, { with: { cups: "[5, 5]" }, call: "above", want: "0" }] } },
  labelTask: { file: "labels.py", code: py`
cups = [42, 75, 18, 60, 30]

labels = []
# "great" from 60, "normal" from 30, otherwise "slow"

print(labels)
`, task: { title: "Label every day", text: "Make a list with one word for each day: great from 60 cups, normal from 30 cups, and slow for the rest. This is what a classifier gives you too: one label for each example.", hint: "Put an if, elif and else inside a for loop, and append one word in each branch. Test for 60 first.", solution: py`
cups = [42, 75, 18, 60, 30]

labels = []
for day in cups:
    if day >= 60:
        labels.append("great")
    elif day >= 30:
        labels.append("normal")
    else:
        labels.append("slow")

print(labels)
`, tests: [{ call: "labels", want: "['normal', 'great', 'slow', 'great', 'normal']" }, { with: { cups: "[59, 29]" }, call: "labels", want: "['normal', 'slow']" }, { with: { cups: "[]" }, call: "labels", want: "[]" }] } },
  billTask: { file: "bill.py", code: py`
menu = {"tea": 15, "coffee": 25, "samosa": 12}
order = {"tea": 3, "samosa": 2}

bill = 0
# go through the order here

print(bill)
`, task: { title: "Add up the bill", text: "order says how many of each item somebody wants. Work out what they pay.", hint: "for item, count in order.items(): gives you both parts. Look up the price with menu[item].", solution: py`
menu = {"tea": 15, "coffee": 25, "samosa": 12}
order = {"tea": 3, "samosa": 2}

bill = 0
for item, count in order.items():
    bill = bill + menu[item] * count

print(bill)
`, tests: [{ call: "bill", want: "69" }, { with: { order: "{'coffee': 2}" }, call: "bill", want: "50" }, { with: { order: "{}" }, call: "bill", want: "0" }] } },

  highest: { file: "highest.py", code: py`
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
takings = [630, 540, 720, 480, 810]

best_day = ""
best = 0
# find the best day here, without max()

print(best_day, best)
`, task: { title: "Find the best day yourself", level: "Moderate", text: "Find the best day and its takings with a loop of your own, without max(). If two days are equal, keep the first.", hint: "Walk through both lists with zip. Whenever amount is higher than the best so far, remember both the amount and the day.", solution: py`
days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
takings = [630, 540, 720, 480, 810]

best_day = ""
best = 0
for day, amount in zip(days, takings):
    if amount > best:
        best = amount
        best_day = day

print(best_day, best)
`, tests: [{ call: "(best_day, best)", want: "('Fri', 810)" }, { with: { takings: "[5, 9, 9, 2, 1]" }, call: "(best_day, best)", want: "('Tue', 9)" }, { with: { takings: "[7, 1, 1, 1, 1]" }, call: "(best_day, best)", want: "('Mon', 7)" }, { call: "'max(' not in source.replace('max()', '')", say: "It works without max()." }] } },
  streak: { file: "streak.py", code: py`
takings = [630, 700, 480, 810, 900, 960, 300]

longest = 0
# your loop here

print(longest)
`, task: { title: "The longest good run", level: "Hard", text: "A good day brings in more than 600. What is the largest number of good days in a row?", hint: "You need two numbers: the run you are in now, and the longest one so far. A good day makes the run one longer. A bad day sets it back to 0. After each good day, see whether the run is a new record.", solution: py`
takings = [630, 700, 480, 810, 900, 960, 300]

longest = 0
run = 0
for amount in takings:
    if amount > 600:
        run = run + 1
        if run > longest:
            longest = run
    else:
        run = 0

print(longest)
`, tests: [{ call: "longest", want: "3" }, { with: { takings: "[700, 700, 700, 100, 700]" }, call: "longest", want: "3" }, { with: { takings: "[100, 700, 700, 700, 700]" }, call: "longest", want: "4" }, { with: { takings: "[600, 100]" }, call: "longest", want: "0" }] } },

  /* Functions */
  profit: { file: "tools.py", steps: true, code: py`
def profit(cups):
    earned = cups * 15
    spent = 200 + cups * 5
    return earned - spent

print(profit(42))
print(profit(20))
`, guess: { q: "You sell 20 cups. What will profit(20) give?", answer: "0", why: "20 × 15 is 300, and 200 + 20 × 5 is also 300. On a day like that you worked for nothing." } },
  inputs: { file: "tools.py", code: py`
def bill(cups, price=15, tip=0):
    return cups * price + tip

print(bill(2))
print(bill(2, 25))
print(bill(2, tip=5))
`, guess: { q: "What will the last line show?", answer: "35", why: "price was left out, so it is 15. 2 × 15 + 5 is 35. The name tip= tells Python which input you mean." } },
  returns: { file: "tools.py", code: py`
def show(cups):
    print(cups * 15)

def takings(cups):
    return cups * 15

a = show(10)
b = takings(10)

print("a is", a)
print("b is", b)
`, guess: { q: "What will the line that begins with a is show?", answer: "a is None", ok: ["None"], why: "show put 150 on the screen but handed nothing back. Python’s word for nothing is None." } },
  scope: { file: "tools.py", steps: true, code: py`
total = 100

def add_tip(amount):
    total = amount + 5
    return total

print("inside:", add_tip(30))
print("outside:", total)
`, guess: { q: "What is total at the end?", answer: "outside: 100", ok: ["100"], why: "The function made its own total, and it was gone when the function ended. The one outside was never touched." } },
  imports: { file: "ready.py", code: py`
import math
import random
from statistics import mean

print(math.sqrt(49))
print(mean([630, 540, 720]))

random.seed(1)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))

random.seed(1)
print(random.randint(1, 6), random.randint(1, 6), random.randint(1, 6))
`, guess: { q: "Three random rolls, twice. Will the two lines be the same? Write yes or no.", answer: "Yes", why: "A computer’s random numbers come from a formula. The seed is where it starts, so the same seed gives the same numbers." } },
  changeTask: { file: "change.py", code: py`
def change(paid, price):
    return 0   # change this line

print(change(50, 15))
`, task: { title: "Give the change", text: "Write change(paid, price). If somebody paid too little, return 0.", hint: "Use an if. When paid is less than price, return 0. Otherwise return paid - price.", solution: py`
def change(paid, price):
    if paid < price:
        return 0
    return paid - price

print(change(50, 15))
`, tests: [{ call: "change(50, 15)", want: "35" }, { call: "change(15, 15)", want: "0" }, { call: "change(10, 15)", want: "0" }] } },
  meanTask: { file: "average.py", code: py`
def average(numbers):
    # your code here
    pass

print(average([42, 36, 51]))
`, task: { title: "An average that never breaks", text: "Write average(numbers). For an empty list, return 0 instead of stopping with an error.", hint: "First ask if len(numbers) == 0 and return 0. After that, sum and len do the rest.", solution: py`
def average(numbers):
    if len(numbers) == 0:
        return 0
    return sum(numbers) / len(numbers)

print(average([42, 36, 51]))
`, tests: [{ call: "average([42, 36, 51])", want: "43.0" }, { call: "average([5])", want: "5.0" }, { call: "average([])", want: "0" }] } },
  dearTask: { file: "dearest.py", code: py`
def dearest(menu):
    # return the name of the item with the highest price
    pass

print(dearest({"tea": 15, "coffee": 25, "samosa": 12}))
`, task: { title: "The dearest item", text: "Write dearest(menu). It gets a dictionary of prices and returns the name of the most expensive item.", hint: "Remember the best name and the best price so far. Loop over menu.items(), and replace both when you find a higher price.", solution: py`
def dearest(menu):
    best, highest = None, -1
    for item, price in menu.items():
        if price > highest:
            best, highest = item, price
    return best

print(dearest({"tea": 15, "coffee": 25, "samosa": 12}))
`, tests: [{ call: "dearest({'tea': 15, 'coffee': 25, 'samosa': 12})", want: "'coffee'" }, { call: "dearest({'lassi': 40, 'tea': 15})", want: "'lassi'" }, { call: "dearest({'water': 0})", want: "'water'" }] } },

  discount: { file: "tools.py", code: py`
def total(prices, discount=0):
    # your code here
    pass

print(total([15, 25, 60]))
print(total([15, 25, 60], discount=20))
`, task: { title: "A discount", level: "Moderate", text: "Write total(prices, discount=0). It adds up a list of prices and takes off the discount, given in percent. So total([15, 25, 60], discount=20) is 80.", hint: "First add up the prices. 20 percent of a number is number * 20 / 100. Subtract that, and return the result.", solution: py`
def total(prices, discount=0):
    full = sum(prices)
    return full - full * discount / 100

print(total([15, 25, 60]))
print(total([15, 25, 60], discount=20))
`, tests: [{ call: "total([15, 25, 60])", want: "100" }, { call: "total([15, 25, 60], discount=20)", want: "80" }, { call: "total([40], 50)", want: "20" }, { call: "total([])", want: "0" }] } },
  scale: { file: "scale.py", code: py`
def scale(numbers):
    # your code here
    pass

print(scale([10, 20, 30]))
`, task: { title: "Everything between 0 and 1", level: "Hard", text: "Many models learn better when all inputs have a similar size. Write scale(numbers). It returns a new list in which the smallest number has become 0, the largest 1, and the rest lie in between: (number − smallest) / (largest − smallest). If all the numbers are equal, return a list of zeros.", hint: "Find low and high first. If they are equal, dividing would fail, so return [0] * len(numbers). Otherwise build a new list in a loop.", solution: py`
def scale(numbers):
    low, high = min(numbers), max(numbers)
    if low == high:
        return [0] * len(numbers)
    scaled = []
    for n in numbers:
        scaled.append((n - low) / (high - low))
    return scaled

print(scale([10, 20, 30]))
`, tests: [{ call: "scale([10, 20, 30])", want: "[0.0, 0.5, 1.0]" }, { call: "scale([8, 4, 5])", want: "[1.0, 0.0, 0.25]" }, { call: "scale([-5, 5])", want: "[0.0, 1.0]" }, { call: "scale([7, 7])", want: "[0, 0]" }] } },

  /* Errors */
  reading: { file: "evening.py", fails: "NameError", code: py`
takings = 630
cost = 410

print("Working it out")
profit = takings - cots
print(profit)
`, guess: { q: "Line 5 has a typing mistake. Will you still see “Working it out”? Write yes or no.", answer: "Yes", why: "Python runs the lines in order and stops where it gets stuck. Everything before line 5 already happened." } },
  mixing: { file: "label.py", fails: "TypeError", code: py`
cups = 42
print("Cups sold: " + cups)
` },
  repair: { file: "order.py", code: py`
menu = {"tea": 15, "coffee": 25}
order = ["tea", "coffe", "tea"]

total = 0
for item in order
    total = total + menu[item]

print("Total: " + total)
`, task: { title: "Three errors, one at a time", text: "This program has three mistakes. Run it, read the last line of the error, repair that one mistake, and run it again. It should end with Total: 55.", hint: "First: a for line ends with something. Then: compare the word in the KeyError with the menu. Last: text and a number can’t be added, so use an f-string.", solution: py`
menu = {"tea": 15, "coffee": 25}
order = ["tea", "coffee", "tea"]

total = 0
for item in order:
    total = total + menu[item]

print(f"Total: {total}")
`, tests: [{ call: "total", want: "55", say: "total is 55 at the end." }, { call: "output", as: "the output", want: "'Total: 55'" }] } },
  silent: { file: "average.py", steps: true, code: py`
cups = [40, 50, 60]

total = 0
for day in cups:
    total = day

print(total / len(cups))
`, guess: { q: "The average of 40, 50 and 60 is 50. What will this program say?", answer: "20.0", ok: ["20"], why: "No error, and a wrong answer. Go through it step by step and watch total: it is replaced on every turn instead of growing." } },
  caught: { file: "notebook.py", steps: true, code: py`
entries = ["42", "38", "", "51"]

total = 0
for text in entries:
    try:
        total = total + int(text)
    except ValueError:
        print("Skipped:", repr(text))

print(total)
`, guess: { q: "One entry is empty, and int(\"\") is an error. What will the last line show?", answer: "131", why: "The error happens inside try, so Python jumps to except and then goes on with the next entry." } },
  brokenTask: { file: "sign.py", code: py`
cups = 45

if cups = 0:
print("Nothing sold")
else:
    print("Sold " + cups)
`, task: { title: "Repair the sign", text: "This should print Sold 45. Let the errors lead you.", hint: "Comparing needs ==. The line after if needs an indent. And a number has to become text before you can add it to text.", solution: py`
cups = 45

if cups == 0:
    print("Nothing sold")
else:
    print(f"Sold {cups}")
`, tests: [{ call: "output", as: "the output", want: "'Sold 45'" }, { with: { cups: "0" }, call: "output", as: "the output", want: "'Nothing sold'" }] } },
  safeTask: { file: "safe.py", code: py`
def to_number(text):
    return int(text)

print(to_number("42"))
`, task: { title: "A careful converter", text: "Change to_number so that it returns 0 when the text isn’t a whole number, such as an empty text or “closed”.", hint: "Put return int(text) inside try, and return 0 inside except ValueError.", solution: py`
def to_number(text):
    try:
        return int(text)
    except ValueError:
        return 0

print(to_number("42"))
`, tests: [{ call: "to_number('42')", want: "42" }, { call: "to_number('')", want: "0" }, { call: "to_number('closed')", want: "0" }] } },
  offTask: { file: "last.py", code: py`
def total_without_last(numbers):
    total = 0
    for i in range(len(numbers)):
        total = total + numbers[i]
    return total

print(total_without_last([10, 20, 30]))
`, task: { title: "Off by one", text: "This should add up everything except the last number, so [10, 20, 30] should give 30. There is no error message. Find out why it says 60.", hint: "Which positions does range(len(numbers)) visit? You want one fewer.", solution: py`
def total_without_last(numbers):
    total = 0
    for i in range(len(numbers) - 1):
        total = total + numbers[i]
    return total

print(total_without_last([10, 20, 30]))
`, tests: [{ call: "total_without_last([10, 20, 30])", want: "30" }, { call: "total_without_last([5])", want: "0" }, { call: "total_without_last([1, 2, 3, 4])", want: "6" }] } },

  openDays: { file: "average.py", code: py`
def average_open(cups):
    total = 0
    for day in cups:
        total = total + day
    return total / len(cups)

print(average_open([40, 0, 50, 60, 0]))
`, task: { title: "The average that feels too low", level: "Moderate", text: "On days with 0 cups, the stall was closed. They shouldn’t count, so [40, 0, 50, 60, 0] should give 50. The program says 30, and no error appears. Repair it. If the stall was never open, return 0.", hint: "The total is right: zeros add nothing. The mistake is in what you divide by. Count the open days in the loop.", solution: py`
def average_open(cups):
    total = 0
    days = 0
    for day in cups:
        if day > 0:
            total = total + day
            days = days + 1
    if days == 0:
        return 0
    return total / days

print(average_open([40, 0, 50, 60, 0]))
`, tests: [{ call: "average_open([40, 0, 50, 60, 0])", want: "50" }, { call: "average_open([10, 20])", want: "15" }, { call: "average_open([0, 0])", want: "0" }, { call: "average_open([])", want: "0" }] } },
  tally: { file: "tally.py", code: py`
def tally(entries):
    # your code here
    pass

print(tally(["42", " 38 ", "", "closed", "-5"]))
`, task: { title: "Add up and own up", level: "Hard", text: "Write tally(entries). It adds up all the entries that are whole numbers of 0 or more, and counts the ones it had to skip. It returns both as a tuple: (total, skipped). A negative number of cups is impossible, so skip it too. The example should give (80, 3).", hint: "In the loop, try number = int(text). In except ValueError, add 1 to skipped and continue. After that, look at the number itself: if it is below 0, skip it as well.", solution: py`
def tally(entries):
    total = 0
    skipped = 0
    for text in entries:
        try:
            number = int(text)
        except ValueError:
            skipped = skipped + 1
            continue
        if number < 0:
            skipped = skipped + 1
        else:
            total = total + number
    return total, skipped

print(tally(["42", " 38 ", "", "closed", "-5"]))
`, tests: [{ call: "tally(['42', ' 38 ', '', 'closed', '-5'])", want: "(80, 3)" }, { call: "tally(['0', '1'])", want: "(1, 0)" }, { call: "tally(['x', '7'])", want: "(7, 1)" }, { call: "tally([])", want: "(0, 0)" }] } },

  /* Files */
  open: { file: "read.py", files: { "week.csv": week }, code: py`
with open("week.csv") as file:
    text = file.read()

print(text)
print(type(text))
`, guess: { q: "The file is full of numbers. What type is text?", answer: "<class 'str'>", ok: ["str","text","string","a string"], why: "A file is only a row of characters. Python doesn’t guess that some of them are numbers. You have to say so." } },
  lines: { file: "read.py", files: { "week.csv": week }, code: py`
with open("week.csv") as file:
    for line in file:
        parts = line.strip().split(",")
        print(parts)
`, guess: { q: "What will Monday’s line look like?", answer: "['Mon', '42', '15']", why: "split gives a list of pieces, and each piece of a text is still text. The quotes give it away." } },
  convert: { file: "read.py", steps: true, files: { "week.csv": week }, code: py`
cups = []

with open("week.csv") as file:
    next(file)                 # skip the line with the headings
    for line in file:
        day, sold, price = line.strip().split(",")
        cups.append(int(sold))

print(cups)
print(sum(cups) / len(cups))
`, guess: { q: "What average will the last line show?", answer: "43.0", ok: ["43"], why: "129 cups on three days. next(file) skips the headings. Put a # in front of it and run the program: int(\"cups\") is an error." } },
  messy: { file: "clean.py", files: { "sales.csv": messy }, code: py`
cups = []
skipped = []

with open("sales.csv") as file:
    next(file)
    for line in file:
        day, sold, price = line.strip().split(",")
        try:
            cups.append(int(sold))
        except ValueError:
            skipped.append(day)

print(cups)
print("Skipped:", skipped)
`, guess: { q: "Open sales.csv above and look at it. Which days will be skipped?", answer: "Skipped: ['Thu', 'Sat']", ok: ["['Thu', 'Sat']","Thu, Sat","Thu and Sat","Thu Sat"], why: "Thursday is empty and Saturday says closed. Neither is a number, so int() refuses both." } },
  write: { file: "report.py", code: py`
days = {"Mon": 42, "Tue": 36, "Wed": 51}

with open("report.txt", "w") as file:
    file.write("Cups sold\n")
    for day, cups in days.items():
        file.write(f"{day}: {cups}\n")
    file.write(f"Total: {sum(days.values())}\n")

print("Saved")
`, guess: { q: "What will you see in the output below?", answer: "Saved", why: "file.write puts text in the file, not on the screen. A new tab, report.txt, has appeared above. Open it." } },
  csv: { file: "table.py", files: { "week.csv": week }, code: py`
import csv

with open("week.csv") as file:
    rows = list(csv.DictReader(file))

print(rows[0])
print(len(rows))

total = 0
for row in rows:
    total = total + int(row["cups"]) * int(row["price"])
print(total)
`, guess: { q: "The file has four lines. How many rows will there be?", answer: "3", why: "DictReader uses the first line for the names of the columns, so three rows of data remain." } },
  countTask: { file: "count.py", files: { "week.csv": week }, code: py`
days = 0

with open("week.csv") as file:
    # count the days here
    pass

print(days)
`, task: { title: "Count the days", text: "Count how many days are in the file. The line with the headings doesn’t count.", hint: "Skip the first line with next(file). Then loop over the rest and add 1 each time.", solution: py`
days = 0

with open("week.csv") as file:
    next(file)
    for line in file:
        days = days + 1

print(days)
`, tests: [{ call: "days", want: "3" }, { files: { "week.csv": "day,cups,price\nMon,1,1\n" }, call: "days", want: "1" }, { files: { "week.csv": messy }, call: "days", want: "6" }] } },
  takingsTask: { file: "takings.py", files: { "sales.csv": messy }, code: py`
total = 0

with open("sales.csv") as file:
    next(file)
    for line in file:
        day, sold, price = line.strip().split(",")
        # add this day to the total, if it can be read

print(total)
`, task: { title: "The week’s takings", text: "Add up cups times price for the whole file. Skip the days whose cups aren’t a number.", hint: "Inside the loop, use try. Add int(sold) * int(price) to total. In except ValueError, write continue.", solution: py`
total = 0

with open("sales.csv") as file:
    next(file)
    for line in file:
        day, sold, price = line.strip().split(",")
        try:
            total = total + int(sold) * int(price)
        except ValueError:
            continue

print(total)
`, tests: [{ call: "total", want: "3087" }, { files: { "sales.csv": week }, call: "total", want: "1935" }, { files: { "sales.csv": "day,cups,price\nMon,,15\nTue,x,15\n" }, call: "total", want: "0" }] } },
  goodTask: { file: "good.py", files: { "week.csv": week }, code: py`
with open("week.csv") as file:
    next(file)
    lines = file.readlines()

# write the names of the good days to good.txt
`, task: { title: "Save the good days", text: "Write a new file, good.txt, with the name of every day that sold more than 40 cups, one on each line.", hint: "Open good.txt with \"w\". For each line, split it, compare int(sold) with 40, and write day + \"\\n\".", solution: py`
with open("week.csv") as file:
    next(file)
    lines = file.readlines()

with open("good.txt", "w") as file:
    for line in lines:
        day, sold, price = line.strip().split(",")
        if int(sold) > 40:
            file.write(day + "\n")
`, tests: [{ call: "'good.txt' in wrote", say: "There is a new file, good.txt." }, { call: "wrote.get('good.txt', '').split()", want: "['Mon', 'Wed']", say: "It holds Mon and Wed, one on each line." }, { files: { "week.csv": "day,cups,price\nSat,41,1\nSun,40,1\n" }, call: "wrote.get('good.txt', '').split()", want: "['Sat']", say: "It also works for another week: exactly 40 isn’t enough." }] } },

  busiest: { file: "busiest.py", files: { "week.csv": week }, code: py`
def busiest(name):
    # return the name of the day with the most cups
    pass

print(busiest("week.csv"))
`, task: { title: "The busiest day", level: "Moderate", text: "Write busiest(name). It opens the file with that name, and returns the day on which the most cups were sold.", hint: "Skip the first line. Keep best_day and best, as you did in the lesson on loops, and compare int(sold) with best.", solution: py`
def busiest(name):
    best_day, best = "", -1
    with open(name) as file:
        next(file)
        for line in file:
            day, sold, price = line.strip().split(",")
            if int(sold) > best:
                best_day, best = day, int(sold)
    return best_day

print(busiest("week.csv"))
`, tests: [{ call: "busiest('week.csv')", want: "'Wed'" }, { files: { "week.csv": "day,cups,price\nMon,9,15\nTue,100,15\nWed,51,15\n" }, call: "busiest('week.csv')", want: "'Tue'" }, { files: { "week.csv": "day,cups,price\nSun,3,15\n" }, call: "busiest('week.csv')", want: "'Sun'" }] } },
  perItem: { file: "items.py", files: { "items.csv": "day,item,count,price\nMon,tea,42,15\nMon,coffee,12,25\nTue,tea,36,15\nTue,coffee,,25\nWed,tea,51,18\nWed,coffee,20,25\n" }, code: py`
import csv

def takings(name):
    # return a dictionary: item -> money it brought in
    pass

print(takings("items.csv"))
`, task: { title: "What does each item bring in?", level: "Hard", text: "items.csv has one row for each item on each day. Write takings(name). It returns a dictionary with the total money for each item, which is count times price over all its rows. Skip rows without a count.", hint: "Loop over csv.DictReader(file). If row[\"count\"] is empty, continue. Then add int(row[\"count\"]) * int(row[\"price\"]) to what is stored for row[\"item\"], starting from 0: totals.get(item, 0).", solution: py`
import csv

def takings(name):
    totals = {}
    with open(name) as file:
        for row in csv.DictReader(file):
            if row["count"] == "":
                continue
            item = row["item"]
            money = int(row["count"]) * int(row["price"])
            totals[item] = totals.get(item, 0) + money
    return totals

print(takings("items.csv"))
`, tests: [{ call: "takings('items.csv')", want: "{'tea': 2088, 'coffee': 800}" }, { files: { "items.csv": "day,item,count,price\nMon,tea,2,10\nTue,tea,3,20\n" }, call: "takings('items.csv')", want: "{'tea': 80}" }, { files: { "items.csv": "day,item,count,price\nMon,tea,,10\n" }, call: "takings('items.csv')", want: "{}" }] } },

  /* Practice set */
  countItems: { file: "orders.py", code: py`
def count_items(orders):
    # your code here
    pass

print(count_items(["tea", "coffee", "tea", "samosa", "tea"]))
`, task: { title: "What sells best?", level: "Moderate", text: "Write count_items(orders). It gets a list of names and returns a dictionary with how often each one appears.", hint: "Start with an empty dictionary. For each item, counts.get(item, 0) is the count so far. Store it back, plus 1.", solution: py`
def count_items(orders):
    counts = {}
    for item in orders:
        counts[item] = counts.get(item, 0) + 1
    return counts

print(count_items(["tea", "coffee", "tea", "samosa", "tea"]))
`, tests: [{ call: "count_items(['tea', 'coffee', 'tea', 'samosa', 'tea'])", want: "{'tea': 3, 'coffee': 1, 'samosa': 1}" }, { call: "count_items(['a', 'a'])", want: "{'a': 2}" }, { call: "count_items([])", want: "{}" }] } },
  summary: { file: "summary.py", code: py`
def summary(numbers):
    # your code here
    pass

print(summary([42, 36, 51]))
`, task: { title: "A week in three numbers", level: "Moderate", text: "Write summary(numbers). It returns a dictionary with the keys low, high and mean. For an empty list, return an empty dictionary.", hint: "min, max, sum and len do the work. Deal with the empty list first.", solution: py`
def summary(numbers):
    if not numbers:
        return {}
    return {"low": min(numbers), "high": max(numbers), "mean": sum(numbers) / len(numbers)}

print(summary([42, 36, 51]))
`, tests: [{ call: "summary([42, 36, 51])", want: "{'low': 36, 'high': 51, 'mean': 43.0}" }, { call: "summary([7])", want: "{'low': 7, 'high': 7, 'mean': 7.0}" }, { call: "summary([])", want: "{}" }] } },
  load: { file: "load.py", files: { "orders.csv": "item,count\ntea,3\n Coffee ,2\nsamosa,\n\nTEA,1\nlassi,two\ncoffee,4\n" }, code: py`
def load(name):
    # return a dictionary: item -> how many were ordered
    pass

print(load("orders.csv"))
`, task: { title: "Clean the orders", level: "Hard", text: "Look at orders.csv first. Names have spaces and capital letters in odd places, one line is empty, and some counts aren’t numbers. Write load(name). It returns the total for each item, with tidy names in small letters. Skip any row you can’t read.", hint: "Clean first: line.strip(), then skip it if it is empty. After split, use item.strip().lower(). Put int(count) in a try. Then add up as in the last exercise.", solution: py`
def load(name):
    totals = {}
    with open(name) as file:
        next(file)
        for line in file:
            line = line.strip()
            if not line:
                continue
            item, count = line.split(",")
            try:
                count = int(count)
            except ValueError:
                continue
            item = item.strip().lower()
            totals[item] = totals.get(item, 0) + count
    return totals

print(load("orders.csv"))
`, tests: [{ call: "load('orders.csv')", want: "{'tea': 4, 'coffee': 6}" }, { files: { "orders.csv": "item,count\n Tea,1\ntea ,1\n\n" }, call: "load('orders.csv')", want: "{'tea': 2}" }, { files: { "orders.csv": "item,count\ntea,x\n" }, call: "load('orders.csv')", want: "{}" }] } },
  median: { file: "median.py", code: py`
def median(numbers):
    # your code here
    pass

print(median([40, 45, 500, 42, 44]))
`, task: { title: "One wild day", level: "Hard", text: "On festival day you sold 500 cups, and the average no longer describes a normal day. The median does: it is the middle value once the numbers are in order. With an even number of values, it is the average of the two in the middle. Write median(numbers) without importing anything, and don’t change the list you were given.", hint: "ordered = sorted(numbers) makes a new list. The middle is len(ordered) // 2. If len(ordered) % 2 is 1, that is your answer. Otherwise average it with the one before.", solution: py`
def median(numbers):
    ordered = sorted(numbers)
    middle = len(ordered) // 2
    if len(ordered) % 2 == 1:
        return ordered[middle]
    return (ordered[middle - 1] + ordered[middle]) / 2

print(median([40, 45, 500, 42, 44]))
`, tests: [{ call: "median([40, 45, 500, 42, 44])", want: "44" }, { call: "median([4, 1, 3, 2])", want: "2.5" }, { call: "median([9])", want: "9" }, { call: "(lambda n: (median(n), n)[1])([3, 1, 2])", want: "[3, 1, 2]", say: "The list you were given stays in its own order." }, { call: "'import' not in source", say: "Nothing is imported." }] } },
  neighbors: { file: "neighbors.py", code: py`
# (softness, color) and what it turned out to be
mangoes = [((2, 3), "unripe"), ((3, 2), "unripe"), ((4, 4), "unripe"),
           ((7, 8), "ripe"), ((8, 6), "ripe"), ((9, 9), "ripe")]

def predict(examples, new, k):
    # your code here
    pass

print(predict(mangoes, (7, 7), 3))
`, task: { title: "Ask the neighbors", level: "Really hard", text: "In Section 1 you met an algorithm that judges a new example by the ones most like it. Now write it. predict(examples, new, k) finds the k examples closest to new, and returns the label that most of them have. Closeness is the straight-line distance: the square root of (difference in softness)² + (difference in color)².", hint: "Build a list of (distance, label) pairs and sort it. The first k are the neighbors. Count their labels in a dictionary, as you did in the first exercise, and return the one with the highest count.", solution: py`
# (softness, color) and what it turned out to be
mangoes = [((2, 3), "unripe"), ((3, 2), "unripe"), ((4, 4), "unripe"),
           ((7, 8), "ripe"), ((8, 6), "ripe"), ((9, 9), "ripe")]

def predict(examples, new, k):
    near = []
    for (soft, color), label in examples:
        distance = ((soft - new[0]) ** 2 + (color - new[1]) ** 2) ** 0.5
        near.append((distance, label))
    near.sort()

    votes = {}
    for distance, label in near[:k]:
        votes[label] = votes.get(label, 0) + 1
    return max(votes, key=votes.get)

print(predict(mangoes, (7, 7), 3))
`, tests: [{ call: "predict(mangoes, (7, 7), 3)", want: "'ripe'" }, { call: "predict(mangoes, (3, 3), 3)", want: "'unripe'" }, { call: "predict([((0, 0), 'a'), ((5, 5), 'b'), ((6, 6), 'b')], (1, 1), 1)", want: "'a'" }, { call: "predict([((0, 0), 'a'), ((5, 5), 'b'), ((6, 6), 'b')], (1, 1), 3)", want: "'b'" }, { call: "predict([((0, 0), 'a'), ((1, 0), 'a'), ((2, 0), 'b')], (0, 0), 3)", want: "'a'" }] } },
  fit: { file: "fit.py", code: py`
hours = [1, 2, 3, 4, 5]
cups = [11, 19, 31, 42, 48]

def fit(xs, ys, rate=0.01, steps=1000):
    w = 0.0
    # your code here
    return w

print(round(fit(hours, cups), 2))
`, task: { title: "A model that learns", level: "Really hard", text: "You believe that cups = w × hours, but you don’t know w. Let the program find it. On each step, work out the average push: the mean of (prediction − real) × x over all examples. Then move w against it: w = w − rate × push. Repeat for all the steps, and return w.", hint: "You need a loop inside a loop. The outer one repeats steps times and sets push = 0. The inner one goes over zip(xs, ys) and adds (w * x - y) * x. After the inner loop, divide by len(xs) and change w.", solution: py`
hours = [1, 2, 3, 4, 5]
cups = [11, 19, 31, 42, 48]

def fit(xs, ys, rate=0.01, steps=1000):
    w = 0.0
    for step in range(steps):
        push = 0
        for x, y in zip(xs, ys):
            push = push + (w * x - y) * x
        w = w - rate * push / len(xs)
    return w

print(round(fit(hours, cups), 2))
`, tests: [{ call: "round(fit([1, 2, 3], [2, 4, 6]), 3)", want: "2.0" }, { call: "round(fit(hours, cups), 2)", want: "10.0" }, { call: "round(fit([1, 2], [-3, -6]), 3)", want: "-3.0" }, { call: "round(fit([1], [10], rate=0.5, steps=1), 3)", want: "5.0", say: "One step with a rate of 0.5 moves w halfway: fit([1], [10], rate=0.5, steps=1) is 5." }, { call: "round(fit([1, 2], [2, 4], rate=0.1, steps=1), 3)", want: "0.5" }] } },
  ...drills,
  ...practice,
} satisfies Record<string, Omit<Snippet, "id">>;

export type SnippetId = keyof typeof list;
/** The key is also where the learner’s own version is saved, so don’t rename one. */
export const code = Object.fromEntries(Object.entries(list as Record<string, Omit<Snippet, "id">>).map(([id, s]) => {
  const m = moves[id];
  return [id, { id, ...s, ...(s.task ? { task: { ...s.task, tests: [...s.task.tests, ...(more[id] ?? [])], slips: slips[id] ?? s.task.slips } } : {}), ...(m ? { move: { text: m.text, hint: m.hint, tests: m.tests, solution: solve(id, s.code, m) } } : {}) }];
})) as Record<SnippetId, Snippet>;
