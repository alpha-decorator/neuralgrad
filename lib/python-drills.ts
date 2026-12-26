import type { Snippet, Test } from "./python-code.ts";

const py = (s: TemplateStringsArray) => s.raw[0].trim();
const vary = (call: string, ...rows: [Record<string, string> | null, string][]): Test[] => rows.map(([w, want]) => ({ ...(w ? { with: w } : {}), call, want }));
const D = "diary.txt", diary = (text: string, want: string): Test => ({ files: { [D]: text }, call: `wrote.get('${D}', '').splitlines()`, as: D, want });

/** The first task on the last page of each lesson: the main idea of the lesson, written as code. */
export const drills = {
  splitTask: { file: "split.py", code: py`
bill = 100
people = "3"   # typed into a form, so it is text

each = 0
left = 0
print(each, left)
`, task: { title: "Split the bill", text: "Friends share a bill. Each pays the same number of whole rupees. Make `each` the amount for one person, and `left` what remains. Look at the type of `people` first.", hint: "int(people) turns the text into a number. // gives the whole part and % gives the rest.", solution: py`
bill = 100
people = "3"   # typed into a form, so it is text

each = bill // int(people)
left = bill % int(people)
print(each, left)
`, tests: vary("(each, left)", [null, "(33, 1)"], [{ bill: "90" }, "(30, 0)"], [{ people: "'4'" }, "(25, 0)"], [{ bill: "7", people: "'2'" }, "(3, 1)"], [{ bill: "5", people: "'10'" }, "(0, 5)"], [{ bill: "250", people: "'12'" }, "(20, 10)"], [{ people: "'1'" }, "(100, 0)"], [{ bill: "1" }, "(0, 1)"]), slips: [
    ["each = bill // int(people)", "each = bill / int(people)", "/ gives 33.33, and the friends pay whole rupees only. Use // for the whole part."],
    ["each = bill // int(people)", "each = bill // people", "people is text, and a number can’t be divided by text. Turn it into a number with int(people)."],
    ["left = bill % int(people)", "left = bill - bill // int(people)", "You took off the share of one person. What remains is the bill minus everybody’s share, and % gives you that directly."],
  ] } },
  phoneTask: { file: "phone.py", code: py`
phones = {"Asha": "98100", "Ravi": "98200", "Meena": "98300"}
customer = "Ravi"

number = ""   # change this line
print(number)
`, task: { title: "Look up a customer", text: "Make `number` the phone number of `customer`. If the customer isn’t in the dictionary, `number` should be the text `unknown`.", hint: "menu.get(\"juice\", 0) gave 0 for a missing drink. Here the second value is \"unknown\".", solution: py`
phones = {"Asha": "98100", "Ravi": "98200", "Meena": "98300"}
customer = "Ravi"

number = phones.get(customer, "unknown")
print(number)
`, tests: vary("number", [null, "'98200'"], [{ customer: "'Asha'" }, "'98100'"], [{ customer: "'Kiran'" }, "'unknown'"], [{ customer: "'ravi'" }, "'unknown'"], [{ customer: "'Meena'" }, "'98300'"], [{ phones: "{}" }, "'unknown'"], [{ phones: "{'Ravi': '11111'}" }, "'11111'"], [{ customer: "''" }, "'unknown'"]), slips: [
    ["phones.get(customer, \"unknown\")", "phones[customer]", "Square brackets stop with a KeyError when the name is missing. .get lets you say what to use instead."],
    ["phones.get(customer, \"unknown\")", "phones.get(customer)", "Without a second value, .get gives None for a missing name. Add \"unknown\"."],
    ["phones.get(customer, \"unknown\")", "phones.get(\"customer\", \"unknown\")", "With quotes, you look for somebody who is called “customer”. Without them, Python uses the value of the name."],
  ] } },
  saveTask: { file: "saving.py", code: py`
goal = 2000     # a second kettle
per_day = 420

saved = 0
days = 0
# your loop here

print(days)
`, task: { title: "Saving for a kettle", text: "Each day you put `per_day` rupees aside. After how many `days` do you have at least `goal`? Use a loop: you don’t know beforehand how often it has to run.", hint: "As long as saved is less than goal, add per_day to saved and 1 to days.", solution: py`
goal = 2000     # a second kettle
per_day = 420

saved = 0
days = 0
while saved < goal:
    saved = saved + per_day
    days = days + 1

print(days)
`, tests: vary("days", [null, "5"], [{ goal: "420" }, "1"], [{ goal: "421" }, "2"], [{ goal: "0" }, "0"], [{ per_day: "2000" }, "1"], [{ per_day: "100" }, "20"], [{ goal: "1000", per_day: "300" }, "4"], [{ goal: "100", per_day: "30" }, "4"]), slips: [
    ["saved < goal", "saved <= goal", "When you have exactly enough, your loop saves for one more day. Go on only while saved is less than goal."],
    ["while saved < goal:", "if saved < goal:", "You always end with a single day. Is there an if where while should be? An if looks only once. Or is days set to 1 on each turn, instead of growing?"],
    ["days = days + 1", "days = saved // per_day + days", "The number of days grows too fast. Add exactly 1 on every turn: days = days + 1."],
  ] } },
  tipTask: { file: "tip.py", code: py`
def with_tip(bill, percent):
    print(bill + bill * percent / 100)

evening = with_tip(200, 10)
print("Evening:", evening)
`, task: { title: "Hand it back", text: "The function shows the right number, but `evening` is `None`. Change the function so that other code can use its result.", hint: "print is for people, return is for the rest of the program.", solution: py`
def with_tip(bill, percent):
    return bill + bill * percent / 100

evening = with_tip(200, 10)
print("Evening:", evening)
`, tests: ([["200, 10", "220.0"], ["100, 0", "100.0"], ["50, 20", "60.0"], ["0, 15", "0.0"], ["80, 100", "160.0"], ["60, 5", "63.0"], ["1000, 12", "1120.0"], ["90, 50", "135.0"]] as const).map(([a, want]) => ({ call: `with_tip(${a})`, want })), slips: [
    ["return bill + bill * percent / 100", "return bill * percent / 100", "That is only the tip. The result should be the bill and the tip together."],
    ["return bill + bill * percent / 100", "return print(bill + bill * percent / 100)", "return hands back what print gives, and print gives None. Return the sum itself."],
    ["return bill + bill * percent / 100", "return bill + percent", "You added the percentage as if it were rupees. 10 percent of the bill is bill * 10 / 100."],
  ] } },
  costTask: { file: "cost.py", code: py`
menu = {"tea": 15, "coffee": 25}

def cost(item, count):
    return menu["Tea"] + count

print(cost("tea", 3))
`, task: { title: "One loud mistake, one silent", text: "`cost(item, count)` should give the price of several cups of one drink. It has two mistakes. Python will tell you about the first. The second gives no message, so check the result yourself: three teas cost 45.", hint: "The key should be whatever item holds. And three cups cost three times the price.", solution: py`
menu = {"tea": 15, "coffee": 25}

def cost(item, count):
    return menu[item] * count

print(cost("tea", 3))
`, tests: ([["'tea', 3", "45"], ["'coffee', 1", "25"], ["'coffee', 4", "100"], ["'tea', 0", "0"], ["'tea', 10", "150"], ["'coffee', 2", "50"], ["'tea', 1", "15"], ["'coffee', 0", "0"]] as const).map(([a, want]) => ({ call: `cost(${a})`, want })), slips: [
    ["menu[item] * count", "menu[\"tea\"] + count", "The loud mistake is gone. Now the silent one: three teas should cost 45, and you get 18. Also, a coffee gets the price of a tea."],
    ["menu[item] * count", "menu[item] + count", "The right price is used now. But three cups cost three times the price, not the price plus 3."],
    ["menu[item] * count", "menu[\"tea\"] * count", "Right for tea. For coffee you still use the price of tea, because the word is fixed. Use the name item."],
  ] } },
  diaryTask: { file: "diary.py", files: { [D]: "Mon: 42\n" }, code: py`
day = "Tue"
cups = 36

with open("diary.txt", "w") as file:
    file.write(f"{day}: {cups}\n")
`, task: { title: "Don’t lose yesterday", text: "Each evening, this program should add one line to `diary.txt`. Instead, it erases all the earlier days. Repair it.", hint: "The second input of open says what to do with a file that already exists. Which letter stands for append?", solution: py`
day = "Tue"
cups = 36

with open("diary.txt", "a") as file:
    file.write(f"{day}: {cups}\n")
`, tests: [{ call: `wrote.get('${D}', '').splitlines()`, as: D, want: "['Mon: 42', 'Tue: 36']" }, diary("", "['Tue: 36']"), diary("Sun: 90\nMon: 42\n", "['Sun: 90', 'Mon: 42', 'Tue: 36']"), diary("Mon: 0\n", "['Mon: 0', 'Tue: 36']"), diary("Closed\n", "['Closed', 'Tue: 36']"), diary("Sat: 58\n", "['Sat: 58', 'Tue: 36']"), diary("Fri: 64\nSat: 58\nSun: 70\nMon: 42\n", "['Fri: 64', 'Sat: 58', 'Sun: 70', 'Mon: 42', 'Tue: 36']"), diary("Mon: 42\nMon: 5\n", "['Mon: 42', 'Mon: 5', 'Tue: 36']"), { call: `wrote.get('${D}', '').endswith('\\n')`, say: "The new line ends with \\n, so that tomorrow’s line starts below it." }], slips: [
    ["\"a\"", "\"r\"", "\"r\" only reads, so Python refuses to write. You need the letter for adding to the end."],
    ["file.write(f\"{day}: {cups}\\n\")", "file.write(f\"Mon: 42\\n{day}: {cups}\\n\")", "You typed Monday’s line yourself, so now it is there twice. The old lines are already in the file. Only add the new one."],
    ["{cups}\\n", "{cups}", "The line is there, but without \\n at the end. Tomorrow’s line would stick to it."],
  ] } },
} satisfies Record<string, Omit<Snippet, "id">>;
