import type { Snippet, Test } from "./python-code.ts";

const py = (s: TemplateStringsArray) => s.raw[0].trim();
/** Examples of one function: the inputs, and what comes back. */
const of = (name: string, ...rows: [string, string][]): Test[] => rows.map(([a, want]) => ({ call: `${name}(${a})`, want }));

/** The problems of the practice set, on top of the older ones in python-code.ts. Several are well-known interview problems, told in our own words. */
export const practice = {
  /* Moderate */
  pair: { file: "pair.py", code: py`
def pair(prices, money):
    # your code here
    pass

print(pair([15, 25, 12, 40], 52))
`, task: { title: "Two for exactly this much", level: "Moderate", text: "A customer wants two different items that cost exactly `money` together. Write `pair(prices, money)`. It returns the positions of the two items as a tuple, the smaller one first. If no two items fit, it returns `None`. There is never more than one answer.", hint: "Use one loop inside another. The outer one picks the first item at position i. The inner one tries every item after it, so it starts at i + 1.", solution: py`
def pair(prices, money):
    for i in range(len(prices)):
        for j in range(i + 1, len(prices)):
            if prices[i] + prices[j] == money:
                return (i, j)
    return None

print(pair([15, 25, 12, 40], 52))
`, tests: of("pair", ["[15, 25, 12, 40], 52", "(2, 3)"], ["[15, 25, 12, 40], 40", "(0, 1)"], ["[15, 25, 32], 30", "None"], ["[20, 20], 40", "(0, 1)"], ["[5, 10, 20, 40], 45", "(0, 3)"], ["[], 10", "None"], ["[10], 10", "None"], ["[0, 7, 3, 0], 0", "(0, 3)"]), slips: [
      ["range(i + 1, len(prices))", "range(len(prices))", "Your inner loop starts at 0 again, so an item can be paired with itself. Start it at i + 1."],
      ["return (i, j)", "return (prices[i], prices[j])", "Those are the prices. The question asks for their positions, i and j."],
      ["                return (i, j)\n    return None", "                return (i, j)\n            return None", "You give up after the first pair that doesn’t fit. Return None only when both loops are finished, so it lines up with the outer for."],
    ] } },
  bothWays: { file: "words.py", code: py`
def same_both_ways(text):
    # your code here
    pass

print(same_both_ways("Never odd or even"))
`, task: { title: "The same in both directions", level: "Moderate", text: "Some words and sentences read the same forward and backward. Write `same_both_ways(text)`. It returns `True` or `False`. Spaces and capital letters don’t matter.", hint: "First remove the spaces with text.replace(\" \", \"\") and make everything small with .lower(). A slice with a step of −1, letters[::-1], gives the text backward.", solution: py`
def same_both_ways(text):
    letters = text.replace(" ", "").lower()
    return letters == letters[::-1]

print(same_both_ways("Never odd or even"))
`, tests: of("same_both_ways", ["'Never odd or even'", "True"], ["'level'", "True"], ["'masala'", "False"], ["'Level'", "True"], ["'step on no pets'", "True"], ["''", "True"], ["'ab'", "False"], ["'tea eat'", "False"]), slips: [
      [".replace(\" \", \"\").lower()", ".replace(\" \", \"\")", "Capital letters still count: “L” and “l” are different characters. Make everything small first."],
      [".replace(\" \", \"\").lower()", ".lower()", "The spaces still count, and backward they are in other places. Remove them first."],
      ["letters == letters[::-1]", "letters[::-1]", "You return the text backward. The question is whether it equals the text itself, so compare the two with ==."],
    ] } },
  running: { file: "running.py", code: py`
def running(takings):
    # your code here
    pass

print(running([630, 540, 720]))
`, task: { title: "The total so far", level: "Moderate", text: "Write `running(takings)`. It returns a new list with the total after each day: the first day, then the first two together, then the first three, and so on.", hint: "Keep a total, as you did in the lesson on loops. After adding a day, append the total to the new list.", solution: py`
def running(takings):
    total = 0
    result = []
    for amount in takings:
        total = total + amount
        result.append(total)
    return result

print(running([630, 540, 720]))
`, tests: of("running", ["[630, 540, 720]", "[630, 1170, 1890]"], ["[1, 1, 1, 1]", "[1, 2, 3, 4]"], ["[5]", "[5]"], ["[]", "[]"], ["[10, -5, 10]", "[10, 5, 15]"], ["[0, 0, 7]", "[0, 0, 7]"], ["[100, 200, 300, 400]", "[100, 300, 600, 1000]"], ["[2, -2]", "[2, 0]"]), slips: [
      ["total = total + amount", "total = amount", "Your list is the same as the one you started with, because total is replaced on every turn. Add to what is already there."],
      ["        result.append(total)", "    result.append(total)", "Only the final total is in the list. The append has to happen on every turn, so it belongs inside the loop."],
      ["return result", "return total", "That is only the last total. Return the list you built."],
    ] } },
  zerosLast: { file: "zeros.py", code: py`
def zeros_last(numbers):
    # your code here
    pass

print(zeros_last([0, 42, 0, 36, 51]))
`, task: { title: "Zeros to the end", level: "Moderate", text: "Write `zeros_last(numbers)`. It returns a new list with the same numbers, but with all the zeros at the end. The other numbers stay in their order.", hint: "Collect everything that isn’t 0. Then you know how many zeros there were: the difference between the two lengths. [0] * 3 is a list of three zeros.", solution: py`
def zeros_last(numbers):
    kept = []
    for n in numbers:
        if n != 0:
            kept.append(n)
    return kept + [0] * (len(numbers) - len(kept))

print(zeros_last([0, 42, 0, 36, 51]))
`, tests: of("zeros_last", ["[0, 42, 0, 36, 51]", "[42, 36, 51, 0, 0]"], ["[1, 2, 3]", "[1, 2, 3]"], ["[0, 0]", "[0, 0]"], ["[]", "[]"], ["[0, -4, 7]", "[-4, 7, 0]"], ["[9, 0]", "[9, 0]"], ["[0, 3, 0, 1, 0, 2]", "[3, 1, 2, 0, 0, 0]"], ["[1, 0, 1]", "[1, 1, 0]"]), slips: [
      ["kept + [0] * (len(numbers) - len(kept))", "kept", "The zeros are gone. The new list should be as long as the old one, so put them back at the end."],
      ["n != 0", "n > 0", "Numbers below 0 were treated as zeros. Ask whether n is different from 0, not whether it is larger."],
      ["kept + [0] * (len(numbers) - len(kept))", "sorted(numbers, reverse=True)", "Sorting also changes the order of the other numbers. They should stay as they were."],
    ] } },
  sameLetters: { file: "letters.py", code: py`
def same_letters(a, b):
    # your code here
    pass

print(same_letters("listen", "silent"))
`, task: { title: "The same letters, mixed up", level: "Moderate", text: "Write `same_letters(a, b)`. It returns `True` when both words use exactly the same letters, equally often, in any order. Capital letters don’t matter.", hint: "Two mixed-up words become equal once you put their letters in order. sorted(\"tea\") gives [\"a\", \"e\", \"t\"].", solution: py`
def same_letters(a, b):
    return sorted(a.lower()) == sorted(b.lower())

print(same_letters("listen", "silent"))
`, tests: of("same_letters", ["'listen', 'silent'", "True"], ["'tea', 'eat'", "True"], ["'tea', 'teat'", "False"], ["'Tea', 'ate'", "True"], ["'aab', 'abb'", "False"], ["'chai', 'milk'", "False"], ["'', ''", "True"], ["'cup', 'cups'", "False"]), slips: [
      ["sorted(a.lower()) == sorted(b.lower())", "set(a.lower()) == set(b.lower())", "A set forgets how often a letter appears, so “aab” and “abb” look equal. sorted keeps every letter."],
      ["sorted(a.lower()) == sorted(b.lower())", "sorted(a) == sorted(b)", "“T” and “t” still count as different letters. Use .lower() on both."],
      ["sorted(a.lower()) == sorted(b.lower())", "len(a) == len(b)", "You compared only the lengths. “chai” and “milk” are equally long, but use other letters."],
    ] } },
  onlyOnce: { file: "once.py", code: py`
def only_once(numbers):
    # your code here
    pass

print(only_once([4, 7, 4, 9, 7]))
`, task: { title: "The one without a partner", level: "Moderate", text: "Every order slip exists twice, one for you and one for the kitchen. One copy is lost. Write `only_once(numbers)`. It returns the number that appears just once. All the others appear exactly twice.", hint: "numbers.count(n) says how often n is in the list. Walk through the numbers and return the first one whose count is 1.", solution: py`
def only_once(numbers):
    for n in numbers:
        if numbers.count(n) == 1:
            return n

print(only_once([4, 7, 4, 9, 7]))
`, tests: of("only_once", ["[4, 7, 4, 9, 7]", "9"], ["[1]", "1"], ["[2, 2, 5]", "5"], ["[5, 2, 2]", "5"], ["[0, 3, 3]", "0"], ["[8, 6, 6, 8, -1]", "-1"], ["[10, 20, 30, 20, 10]", "30"], ["[6, 6, 3, 3, 12]", "12"]), slips: [
      ["numbers.count(n) == 1", "numbers.count(n) == 2", "You return the first number that has a partner. Look for the one whose count is 1."],
      ["return n", "return numbers.count(n)", "That is how often it appears, which is always 1. Return the number itself."],
      ["return n", "print(n)", "Your function shows the number, but hands nothing back. Use return instead of print."],
    ] } },

  /* Hard */
  balanced: { file: "brackets.py", code: py`
def balanced(text):
    # your code here
    pass

print(balanced("print(menu['tea'])"))
`, task: { title: "Do the brackets match?", level: "Hard", text: "Python refuses code with a missing bracket. How does it know? Write `balanced(text)`. It returns `True` when every `(`, `[` and `{` is closed by its own partner, in the right order. All other characters are ignored.", hint: "Keep a list of the brackets that are still open. An opening one is appended. A closing one must fit the last one in the list, which .pop() takes off and gives you. What must be true at the very end?", solution: py`
def balanced(text):
    partner = {")": "(", "]": "[", "}": "{"}
    waiting = []
    for c in text:
        if c in "([{":
            waiting.append(c)
        elif c in partner:
            if not waiting or waiting.pop() != partner[c]:
                return False
    return not waiting

print(balanced("print(menu['tea'])"))
`, tests: of("balanced", ["\"print(menu['tea'])\"", "True"], ["'()[]{}'", "True"], ["'(]'", "False"], ["'([)]'", "False"], ["'(('", "False"], ["')'", "False"], ["''", "True"], ["'{[()]}'", "True"]), slips: [
      ["return not waiting", "return True", "“((” passes, though nothing was ever closed. At the end, no bracket may still be waiting."],
      ["if not waiting or waiting.pop()", "if waiting.pop()", "A closing bracket can come when nothing is open, as in “)”. Then there is nothing to pop. Look at whether the list is empty first."],
      ["            if not waiting or waiting.pop() != partner[c]:\n                return False", "            if not waiting:\n                return False\n            waiting.pop()", "You check that something is open, but not that it is the right kind, so “(]” passes. Compare what you pop with the partner."],
    ] } },
  bestTrade: { file: "trade.py", code: py`
def best_trade(prices):
    # your code here
    pass

print(best_trade([70, 10, 50, 30, 60, 40]))
`, task: { title: "Buy low, sell high", level: "Hard", text: "The list holds the price of a sack of tea on each day. You may buy once, and sell once on a later day. Write `best_trade(prices)`. It returns the highest profit you could have made. If the price only falls, it returns 0.", hint: "Walk through the days once. Remember the lowest price so far. On each day, ask: what would I earn if I sold today?", solution: py`
def best_trade(prices):
    best = 0
    lowest = prices[0]
    for price in prices:
        if price < lowest:
            lowest = price
        best = max(best, price - lowest)
    return best

print(best_trade([70, 10, 50, 30, 60, 40]))
`, tests: of("best_trade", ["[70, 10, 50, 30, 60, 40]", "50"], ["[70, 60, 40, 30, 10]", "0"], ["[10, 20, 30]", "20"], ["[20, 40, 10, 20]", "20"], ["[50]", "0"], ["[30, 30, 30]", "0"], ["[90, 80, 85, 20, 21]", "5"], ["[5, 1, 9, 2, 8]", "8"]), slips: [
      ["return best", "return max(prices) - min(prices)", "You took the highest price minus the lowest. But the highest may come first, and you can’t sell before you buy."],
      ["best = max(best, price - lowest)", "best = price - lowest", "best is replaced every day, so you get the profit of the last day. Keep the larger of the two: max(best, ...)."],
      ["return best", "return prices[-1] - prices[0]", "That is buying on the first day and selling on the last. Any day may be the best one to buy, and any later one to sell."],
    ] } },
  merge: { file: "shifts.py", code: py`
def merge(shifts):
    # your code here
    pass

print(merge([(8, 11), (10, 13), (15, 18)]))
`, task: { title: "When is somebody there?", level: "Hard", text: "Each helper works from one hour to another, such as `(8, 11)`. Write `merge(shifts)`. It joins shifts that overlap or touch, and returns the times when somebody is at the stall, in order. The shifts may come in any order.", hint: "Sort them first, so that each shift can only overlap the last one you kept. If it starts before that one ends, make the kept one longer. If not, append it.", solution: py`
def merge(shifts):
    joined = []
    for start, end in sorted(shifts):
        if joined and start <= joined[-1][1]:
            joined[-1] = (joined[-1][0], max(end, joined[-1][1]))
        else:
            joined.append((start, end))
    return joined

print(merge([(8, 11), (10, 13), (15, 18)]))
`, tests: of("merge", ["[(8, 11), (10, 13), (15, 18)]", "[(8, 13), (15, 18)]"], ["[(8, 10), (10, 12)]", "[(8, 12)]"], ["[(8, 18), (10, 12)]", "[(8, 18)]"], ["[(15, 18), (8, 11), (10, 13)]", "[(8, 13), (15, 18)]"], ["[(9, 10)]", "[(9, 10)]"], ["[]", "[]"], ["[(1, 2), (3, 4), (5, 6)]", "[(1, 2), (3, 4), (5, 6)]"], ["[(1, 4), (2, 5), (4, 9)]", "[(1, 9)]"]), slips: [
      ["sorted(shifts)", "shifts", "It works when the shifts come in order. When they don’t, a shift may overlap one that isn’t the last. Sort them first."],
      ["max(end, joined[-1][1])", "end", "A short shift inside a long one makes the long one shorter: (8, 18) and (10, 12) became (8, 12). Keep the later of the two ends."],
      ["start <= joined[-1][1]", "start < joined[-1][1]", "Shifts that only touch, like (8, 10) and (10, 12), should be joined too. Use <=."],
    ] } },
  topItems: { file: "top.py", code: py`
def top(orders, k):
    # your code here
    pass

print(top(["tea", "coffee", "tea", "lassi", "coffee", "tea"], 2))
`, task: { title: "The bestsellers", level: "Hard", text: "Write `top(orders, k)`. It returns the `k` items that were ordered most often, the most frequent first. When two items are equally frequent, the one that comes first in the alphabet goes first.", hint: "Count first, as in “What sells best?”. Then sort the names. sorted can take a rule: key=lambda item: (-counts[item], item) sorts by the count, highest first, and by the name when the counts are equal.", solution: py`
def top(orders, k):
    counts = {}
    for item in orders:
        counts[item] = counts.get(item, 0) + 1
    ranked = sorted(counts, key=lambda item: (-counts[item], item))
    return ranked[:k]

print(top(["tea", "coffee", "tea", "lassi", "coffee", "tea"], 2))
`, tests: of("top", ["['tea', 'coffee', 'tea', 'lassi', 'coffee', 'tea'], 2", "['tea', 'coffee']"], ["['tea', 'coffee'], 1", "['coffee']"], ["['b', 'a', 'c'], 3", "['a', 'b', 'c']"], ["['c', 'c', 'b', 'b', 'a'], 2", "['b', 'c']"], ["['tea'], 5", "['tea']"], ["[], 3", "[]"], ["['x', 'y', 'y', 'x', 'y'], 1", "['y']"], ["['z', 'z', 'z', 'a'], 2", "['z', 'a']"]), slips: [
      ["(-counts[item], item)", "-counts[item]", "When two counts are equal, yours keeps the order in which they appeared. The task asks for the alphabet then, so add the name to the rule."],
      ["(-counts[item], item)", "(counts[item], item)", "The least frequent items come first. Put a minus in front of the count to turn the order around."],
      ["ranked[:k]", "ranked", "You return all of them. Only the first k are wanted: ranked[:k]."],
    ] } },
  noRepeat: { file: "stretch.py", code: py`
def longest(text):
    # your code here
    pass

print(longest("abcabcbb"))
`, task: { title: "The longest stretch without a repeat", level: "Hard", text: "Write `longest(text)`. It returns the length of the longest piece of the text in which no character appears twice. The piece must be in one go: in “abcabcbb” it is “abc”, so the answer is 3.", hint: "Keep the piece you are in now. When the next character is already in it, cut off everything up to and including the old one: piece[piece.index(c) + 1:]. Then add the new character.", solution: py`
def longest(text):
    best = 0
    piece = ""
    for c in text:
        if c in piece:
            piece = piece[piece.index(c) + 1:]
        piece = piece + c
        best = max(best, len(piece))
    return best

print(longest("abcabcbb"))
`, tests: of("longest", ["'abcabcbb'", "3"], ["'aaaa'", "1"], ["'dvdf'", "3"], ["'pwwkew'", "3"], ["''", "0"], ["'masala'", "3"], ["'coffee'", "3"], ["'abcdef'", "6"]), slips: [
      ["piece = piece[piece.index(c) + 1:]", "piece = \"\"", "At a repeat you throw away the whole piece, but the part after the old character is still good. In “dvdf”, the v can stay."],
      ["return best", "return len(set(text))", "You counted the different characters in the whole text. They must also stand next to each other in one piece."],
      ["return best", "return len(piece)", "That is the length of the last piece. A longer one may have come before it, so remember the best."],
    ] } },
  allBut: { file: "product.py", code: py`
def all_but(numbers):
    # your code here
    pass

print(all_but([1, 2, 3, 4]))
`, task: { title: "Everything but me", level: "Hard", text: "Write `all_but(numbers)`. It returns a new list. At each position is the product of all the other numbers, leaving out the one at that position. Don’t divide: with a 0 in the list, that would fail.", hint: "For each position i, start with product = 1 and go through all positions j. Multiply whenever j isn’t i.", solution: py`
def all_but(numbers):
    result = []
    for i in range(len(numbers)):
        product = 1
        for j in range(len(numbers)):
            if i != j:
                product = product * numbers[j]
        result.append(product)
    return result

print(all_but([1, 2, 3, 4]))
`, tests: of("all_but", ["[1, 2, 3, 4]", "[24, 12, 8, 6]"], ["[5, 2]", "[2, 5]"], ["[0, 3, 4]", "[12, 0, 0]"], ["[0, 0, 5]", "[0, 0, 0]"], ["[2, 2, 2]", "[4, 4, 4]"], ["[-1, 2, -3]", "[-6, 3, -2]"], ["[7]", "[1]"], ["[]", "[]"]), slips: [
      ["product = 1", "product = 0", "Everything is 0, because 0 times anything is 0. A product starts at 1."],
      ["if i != j:", "if True:", "You multiplied all the numbers, including the one at the position itself. Skip it with if i != j."],
      ["if i != j:", "if numbers[i] != numbers[j]:", "You compared the values, so equal numbers at other positions are left out too. Compare the positions, i and j."],
    ] } },

  /* Really hard */
  bestStretch: { file: "stretch.py", code: py`
def best_stretch(changes):
    # your code here
    pass

print(best_stretch([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
`, task: { title: "The best stretch of days", level: "Really hard", text: "Each number says how much a day was above or below your plan. Write `best_stretch(changes)`. It returns the largest total that any run of days in a row gives. The run has at least one day. Can you do it with a single loop?", hint: "On each day there are only two choices: go on with the run you are in, or start a new one today. Take whichever is larger. And remember the best you have seen.", solution: py`
def best_stretch(changes):
    best = changes[0]
    run = changes[0]
    for change in changes[1:]:
        run = max(change, run + change)
        best = max(best, run)
    return best

print(best_stretch([-2, 1, -3, 4, -1, 2, 1, -5, 4]))
`, tests: of("best_stretch", ["[-2, 1, -3, 4, -1, 2, 1, -5, 4]", "6"], ["[5]", "5"], ["[-3, -1, -2]", "-1"], ["[1, 2, 3]", "6"], ["[5, -9, 6]", "6"], ["[5, -2, 6]", "9"], ["[-1, 0]", "0"], ["[8, -1, -1, -1, 4, -20, 3]", "9"]), slips: [
      ["max(change, run + change)", "run + change", "Your run never starts again, so an old loss is carried along forever. If a day alone is better than the run with it, start a new run."],
      ["max(change, run + change)", "max(0, run + change)", "It works until every day is below 0. The run must have at least one day, so compare with the day itself, not with 0."],
      ["return best", "return run", "That is the run that ends on the last day. The best one may have ended before."],
    ] } },
  fewestCoins: { file: "coins.py", code: py`
def fewest_coins(coins, amount):
    # your code here
    pass

print(fewest_coins([1, 3, 4], 6))
`, task: { title: "As few coins as possible", level: "Really hard", text: "Write `fewest_coins(coins, amount)`. It returns the smallest number of coins that make up the amount. You have as many of each coin as you like. If it can’t be done, it returns `-1`. Careful: taking the largest coin first isn’t always best.", hint: "Solve the small amounts first and keep the answers in a list. To pay 6 with a last coin of 4, you need one more coin than for 2. Try every coin as the last one, and keep the best.", solution: py`
def fewest_coins(coins, amount):
    fewest = [0] + [None] * amount
    for money in range(1, amount + 1):
        for coin in coins:
            if coin <= money and fewest[money - coin] is not None:
                count = fewest[money - coin] + 1
                if fewest[money] is None or count < fewest[money]:
                    fewest[money] = count
    return -1 if fewest[amount] is None else fewest[amount]

print(fewest_coins([1, 3, 4], 6))
`, tests: of("fewest_coins", ["[1, 3, 4], 6", "2"], ["[1, 5, 10], 27", "5"], ["[5, 10], 3", "-1"], ["[1], 0", "0"], ["[2], 7", "-1"], ["[4, 5], 8", "2"], ["[1, 20, 50], 60", "3"], ["[7], 21", "3"]), slips: [
      [`    fewest = [0] + [None] * amount
    for money in range(1, amount + 1):
        for coin in coins:
            if coin <= money and fewest[money - coin] is not None:
                count = fewest[money - coin] + 1
                if fewest[money] is None or count < fewest[money]:
                    fewest[money] = count
    return -1 if fewest[amount] is None else fewest[amount]`, `    count = 0
    for coin in sorted(coins, reverse=True):
        count = count + amount // coin
        amount = amount % coin
    return count if amount == 0 else -1`, "You always take the largest coin first. For 6 with coins of 1, 3 and 4 that gives 4 + 1 + 1, but 3 + 3 is better. Try every coin as the last one."],
      ["-1 if fewest[amount] is None else fewest[amount]", "fewest[amount]", "When it can’t be done, you return None. The task asks for -1."],
      ["count < fewest[money]", "count > fewest[money]", "You keep the largest count, not the smallest. Turn the sign around."],
    ] } },
  rain: { file: "rain.py", code: py`
def rain(heights):
    # your code here
    pass

print(rain([3, 0, 2, 0, 4]))
`, task: { title: "Rain between the boxes", level: "Really hard", text: "Boxes of different heights stand in a row, each one wide. After a heavy rain, water stays between them. Write `rain(heights)`. It returns how much water stays in all. Water can only stay where there is something higher on both sides.", hint: "Look at one position at a time. The water there rises to the lower of two walls: the highest box on the left and the highest on the right, both counted from this box on. Subtract the height of the box itself.", solution: py`
def rain(heights):
    total = 0
    for i in range(len(heights)):
        left = max(heights[:i + 1])
        right = max(heights[i:])
        total = total + min(left, right) - heights[i]
    return total

print(rain([3, 0, 2, 0, 4]))
`, tests: of("rain", ["[3, 0, 2, 0, 4]", "7"], ["[0, 1, 0, 2, 1, 0, 1, 3, 2, 1, 2, 1]", "6"], ["[1, 2, 3]", "0"], ["[3, 2, 1]", "0"], ["[2, 0, 2]", "2"], ["[]", "0"], ["[5]", "0"], ["[4, 2, 0, 3, 2, 5]", "9"]), slips: [
      ["min(left, right)", "max(left, right)", "Water runs over the lower wall, not the higher one. Use min."],
      ["min(left, right) - heights[i]", "min(left, right)", "You counted the boxes as water too. Subtract the height of the box at each position."],
      ["heights[:i + 1]", "heights[:i]", "At the first position, nothing is on the left, and max of an empty list is an error. Count the box itself too: heights[:i + 1]."],
    ] } },
  typos: { file: "typos.py", code: py`
def distance(a, b):
    # your code here
    pass

print(distance("cofee", "coffee"))
`, task: { title: "How bad is the typo?", level: "Really hard", text: "A spelling checker needs to know how far two words are apart. Write `distance(a, b)`. It returns the smallest number of changes that turn one word into the other. A change adds a letter, removes one, or replaces one.", hint: "Make a table: how far is each beginning of a from each beginning of b? Every cell needs only three neighbors: the one above plus 1, the one on the left plus 1, and the diagonal one, plus 1 only if the two letters differ. Take the smallest.", solution: py`
def distance(a, b):
    row = list(range(len(b) + 1))
    for i in range(1, len(a) + 1):
        new = [i]
        for j in range(1, len(b) + 1):
            cost = 0 if a[i - 1] == b[j - 1] else 1
            new.append(min(row[j] + 1, new[j - 1] + 1, row[j - 1] + cost))
        row = new
    return row[-1]

print(distance("cofee", "coffee"))
`, tests: of("distance", ["'cofee', 'coffee'", "1"], ["'tea', 'tea'", "0"], ["'horse', 'ros'", "3"], ["'kitten', 'sitting'", "3"], ["'', 'chai'", "4"], ["'chai', ''", "4"], ["'samosa', 'amosa'", "1"], ["'', ''", "0"]), slips: [
      ["return row[-1]", "return sum(x != y for x, y in zip(a, b)) + abs(len(a) - len(b))", "You compared the letters at equal positions. One missing letter at the start moves all the others, so “samosa” and “amosa” look completely different. You need the table."],
      ["cost = 0 if a[i - 1] == b[j - 1] else 1", "cost = 1", "You pay for every letter, even when both are the same. The diagonal step is free when the letters match."],
      ["new = [i]", "new = [0]", "The first cell of each row is wrong. Turning i letters into an empty word takes i changes, not 0."],
    ] } },
  islands: { file: "groups.py", code: py`
def groups(field):
    # your code here
    pass

print(groups(["##..",
              "#..#",
              "...#"]))
`, task: { title: "Count the groups", level: "Really hard", text: "A picture is a list of texts, in which `#` is dark and `.` is empty. Dark cells that touch at the top, bottom, left or right belong to the same group. Corners don’t count. Write `groups(field)`. It returns the number of groups. This is how a program can count cells under a microscope.", hint: "Go through all cells. When you meet a dark one that you haven’t visited, that is a new group. Then visit all of it: keep a list of cells to look at, take one off, mark it, and add its four neighbors.", solution: py`
def groups(field):
    seen = set()
    count = 0
    for r in range(len(field)):
        for c in range(len(field[r])):
            if field[r][c] != "#" or (r, c) in seen:
                continue
            count = count + 1
            todo = [(r, c)]
            while todo:
                y, x = todo.pop()
                if y < 0 or x < 0 or y >= len(field) or x >= len(field[y]):
                    continue
                if field[y][x] != "#" or (y, x) in seen:
                    continue
                seen.add((y, x))
                todo = todo + [(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)]
    return count

print(groups(["##..",
              "#..#",
              "...#"]))
`, tests: of("groups", ["['##..', '#..#', '...#']", "2"], ["['#']", "1"], ["['.']", "0"], ["['#.#', '.#.', '#.#']", "5"], ["['###', '###']", "1"], ["['#.#', '###']", "1"], ["['..#', '###', '#..']", "1"], ["[]", "0"]), slips: [
      ["field[r][c] != \"#\" or (r, c) in seen", "field[r][c] != \"#\"", "You counted every dark cell. One that you have already visited belongs to a group you know."],
      ["(y, x + 1), (y, x - 1)]", "(y, x + 1), (y, x - 1), (y + 1, x + 1), (y - 1, x - 1), (y + 1, x - 1), (y - 1, x + 1)]", "You also joined cells that touch only at a corner. Four neighbors are enough: up, down, left and right."],
      ["(y + 1, x), (y - 1, x), (y, x + 1), (y, x - 1)", "(y + 1, x), (y, x + 1)", "You look only down and to the right, so a group with a bend is counted twice. Look in all four directions."],
    ] } },
  nextWord: { file: "next_word.py", code: py`
def next_word(text, word):
    # your code here
    pass

print(next_word("I like tea and I like milk and I like tea", "like"))
`, task: { title: "A tiny language model", level: "Really hard", text: "A language model reads a lot of text and learns which word tends to come next. Write the smallest one there is. `next_word(text, word)` returns the word that follows `word` most often in the text. If several are equally frequent, take the one that appeared first. If `word` is never followed by anything, return `None`. Ignore capital letters. `word` is always in small letters.", hint: "Split the text into words. zip(words, words[1:]) gives you every word with the one after it. Count the followers of word in a dictionary, and pick the one with the highest count.", solution: py`
def next_word(text, word):
    words = text.lower().split()
    counts = {}
    for now, after in zip(words, words[1:]):
        if now == word:
            counts[after] = counts.get(after, 0) + 1
    if not counts:
        return None
    return max(counts, key=counts.get)

print(next_word("I like tea and I like milk and I like tea", "like"))
`, tests: of("next_word", ["'I like tea and I like milk and I like tea', 'like'", "'tea'"], ["'I like tea and I like milk', 'like'", "'tea'"], ["'hot tea', 'tea'", "None"], ["'hot tea', 'cold'", "None"], ["'The tea is hot and the cup is not', 'the'", "'tea'"], ["'', 'tea'", "None"], ["'go go go stop', 'go'", "'go'"], ["'a c a b a b', 'a'", "'b'"]), slips: [
      ["    if not counts:\n        return None\n", "", "When the word has no follower, the dictionary is empty and max has nothing to choose from. Return None first."],
      ["text.lower().split()", "text.split()", "“The” and “the” are still two different words. Make the text small before you split it."],
      ["counts.get(after, 0) + 1", "1", "Every follower has a count of 1, so the first one always wins. Add 1 to the count so far."],
      ["max(counts, key=counts.get)", "max(counts)", "max(counts) picks the word that comes last in the alphabet. To compare the counts, write max(counts, key=counts.get)."],
    ] } },
} satisfies Record<string, Omit<Snippet, "id">>;
