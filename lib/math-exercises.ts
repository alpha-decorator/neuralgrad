import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Basic math. The key is lesson/topic. Same form and same checks as the practice set. */
export const exercises: Record<string, Problem[]> = {
  "functions/what": [
    { id: "fn-sign", title: "A sign for the new stand", level: "Easy", ask: "A painter makes square signs. A sign with a side of $x$ decimeters costs $f(x) = 10x^2 + 50$ rupees. Work out $f(2)$, $f(3)$ and $f(2 + 3)$.", fields: [{ label: "$f(2)$", answer: 90 }, { label: "$f(3)$", answer: 140 }, { label: "$f(2 + 3)$", answer: 300 }], by: "[10*2**2+50, 10*3**2+50, 10*5**2+50]", hint: "Work out what is inside the parentheses first. Then put it in place of $x$.", steps: ["$f(2) = 10 \\cdot 4 + 50 = 90$.", "$f(3) = 10 \\cdot 9 + 50 = 140$.", "For the last one, add first: $2 + 3 = 5$, and $f(5) = 10 \\cdot 25 + 50 = 300$. One large sign costs more than the two small ones together."], slips: [
      s([90, 140, 230], "[90, 140, 90+140]", "Everything is additive? You added $f(2)$ and $f(3)$. But $f(2 + 3)$ asks for one sign with a side of 5. Put 5 in place of $x$."),
      s([90, 140, 180], "[90, 140, 10*(2**2+3**2)+50]", "You squared 2 and 3 separately. $(2 + 3)^2$ is $5^2 = 25$, and $2^2 + 3^2$ is only 13. Add first, then square."),
      s([450, 950, 2550], "[(10*2)**2+50, (10*3)**2+50, (10*5)**2+50]", "You multiplied by 10 before squaring. In $10x^2$, only the $x$ is squared. The 10 comes after that."),
      s([90, 110, 150], "[10*2*2+50, 10*2*3+50, 10*2*5+50]", "You worked out $2x$ instead of $x^2$. For $x = 2$ both are 4, so the first answer hides the mistake. $3^2$ is $3 \\cdot 3$."),
    ] },
  ],
  "functions/types": [
    { id: "fn-line", title: "The costs of the Market", level: "Easy", ask: "At the Market, a day with 40 cups costs 500 rupees, and a day with 70 cups costs 650. The costs follow a line, $f(x) = mx + b$. What are $m$ and $b$?", fields: [{ label: "$m$", answer: 5 }, { label: "$b$", answer: 300 }], by: "[(650-500)/(70-40), 500-40*(650-500)/(70-40)]", hint: "How much more did the second day cost, and for how many more cups?", steps: ["The slope: $m = \\frac{650 - 500}{70 - 40} = \\frac{150}{30} = 5$.", "The 40 cups cost $40 \\cdot 5 = 200$ of the 500 rupees.", "The rest is the start: $b = 500 - 200 = 300$. Check it with the other day: $300 + 5 \\cdot 70 = 650$."], slips: [
      s([12.5, 0], "[500/40, 0]", "You divided the costs of one day by its cups. That spreads the rent over the cups. The slope compares two days: how much more for how many more cups?"),
      s([0.2, 492], "[(70-40)/(650-500), 500-40*(70-40)/(650-500)]", "Your fraction is upside down, so it says how many cups you get for a rupee. The change in rupees goes on top."),
      s([5, 500], "[5, 500]", "The slope is right. But $b$ is the cost at 0 cups, and 500 is the cost at 40. Take the 40 cups away."),
      s([5, 700], "[5, 500+40*5]", "The slope is right. To go back from 40 cups to 0, subtract what they cost. You added it."),
    ] },
  ],
  "functions/powers": [
    { id: "fn-news", title: "The news spreads", level: "Easy", ask: "In hour 0, 5 people know about the new stand. Every hour, the number is 3 times as large, so $f(n) = 5 \\cdot 3^n$. How many people know in hour 0, in hour 2 and in hour 4?", fields: [{ label: "Hour 0", answer: 5 }, { label: "Hour 2", answer: 45 }, { label: "Hour 4", answer: 405 }], by: "[5*3**0, 5*3**2, 5*3**4]", hint: "The exponent belongs only to the 3. And what is $3^0$?", steps: ["In hour 0, nothing has been multiplied: $5 \\cdot 3^0 = 5 \\cdot 1 = 5$.", "In hour 2: $5 \\cdot 3^2 = 5 \\cdot 9 = 45$.", "In hour 4: $5 \\cdot 3^4 = 5 \\cdot 81 = 405$."], slips: [
      s([0, 45, 405], "[5*0, 5*3**2, 5*3**4]", "You took $3^0$ as 0. It is 1: going down from 9 to 3, each step divides by 3, and the next step gives 1. The question also tells you that 5 people know in hour 0."),
      s([15, 45, 405], "[5*3, 5*3**2, 5*3**4]", "You took $3^0$ as 3. That is $3^1$. With an exponent of 0, no factor 3 is there yet, and only the 5 remains."),
      s([0, 30, 60], "[5*3*0, 5*3*2, 5*3*4]", "You multiplied by the exponent. $3^4$ means $3 \\cdot 3 \\cdot 3 \\cdot 3$, and not $3 \\cdot 4$."),
      s([1, 225, 50625], "[(5*3)**0, (5*3)**2, (5*3)**4]", "You multiplied 5 and 3 first, so the 5 is multiplied again every hour too. The power comes before the multiplication."),
    ] },
  ],
  "functions/logs": [
    { id: "fn-logs", title: "Inside and outside", level: "Moderate", ask: "All logarithms here have the base 2. Work out $\\log_2 8$, $\\log_2 4$, $\\log_2 (8 \\cdot 4)$ and $\\log_2 \\frac{8}{4}$.", fields: [{ label: "$\\log_2 8$", answer: 3 }, { label: "$\\log_2 4$", answer: 2 }, { label: "$\\log_2 (8 \\cdot 4)$", answer: 5 }, { label: "$\\log_2 \\frac{8}{4}$", answer: 1 }], by: "[math.log2(8), math.log2(4), math.log2(8*4), math.log2(8/4)]", hint: "Ask each time: 2 to which power is this number? For the last two, you can work out the inside first.", steps: ["$2^3 = 8$ and $2^2 = 4$, so the first two are 3 and 2.", "A product inside becomes a sum outside: $3 + 2 = 5$. Check: $2^5 = 32 = 8 \\cdot 4$.", "A quotient inside becomes a difference: $3 - 2 = 1$. Check: $2^1 = 2 = \\frac{8}{4}$."], slips: [
      s([3, 2, 6, 1.5], "[3, 2, 3*2, 3/2]", "You multiplied and divided the logarithms. The product is inside, among the numbers. Outside, the logarithms are added and subtracted."),
      s([4, 2, 16, 1], "[8/2, 4/2, 32/2, 2/2]", "You divided by 2 once. A logarithm asks how many times 2 is a factor: $8 = 2 \\cdot 2 \\cdot 2$, so 3 times."),
      s([64, 16, 1024, 4], "[8**2, 4**2, 32**2, 2**2]", "You squared the numbers. In $\\log_2 8$, the 2 is the base: 2 to which power is 8?"),
      s([2.079, 1.386, 3.466, 0.693], "[math.log(8), math.log(4), math.log(32), math.log(2)]", "That is the natural logarithm, with base $e$. In Python, math.log uses $e$, and math.log2 uses 2."),
    ] },
  ],
  "functions/check": [
    { id: "fn-boxes", title: "Only full boxes", level: "Easy", ask: "Paper cups are delivered in boxes of 12. You can’t order a part of a box, and each box costs 30 rupees. Let $f(x)$ be the cost if you need $x$ cups. What are $f(24)$, $f(25)$ and $f(60)$?", fields: [{ label: "$f(24)$", answer: 60 }, { label: "$f(25)$", answer: 90 }, { label: "$f(60)$", answer: 150 }], by: "[30*math.ceil(24/12), 30*math.ceil(25/12), 30*math.ceil(60/12)]", hint: "First find the number of boxes. What do you do about one cup that doesn’t fit into the last full box?", steps: ["24 cups fill exactly 2 boxes: $2 \\cdot 30 = 60$.", "25 cups need a third box, although it is nearly empty: $3 \\cdot 30 = 90$.", "60 cups fill 5 boxes: $5 \\cdot 30 = 150$. This is a step function: flat for a while, then a jump."], slips: [
      s([60, 62.5, 150], "[30*24/12, 30*25/12, 30*60/12]", "You took 2.5 rupees for each cup, as on a line. But nobody sells a twelfth of a box. For 25 cups, you pay for the whole third box."),
      s([60, 60, 150], "[30*(24//12), 30*(25//12), 30*(60//12)]", "For 25 cups you ordered 2 boxes, which hold only 24. One cup is missing, so you need one more box."),
      s([90, 90, 180], "[30*(24//12+1), 30*(25//12+1), 30*(60//12+1)]", "You always ordered one box more. That is right for 25 cups. But 24 and 60 cups fill their boxes exactly, and nothing is left over."),
      s([720, 750, 1800], "[30*24, 30*25, 30*60]", "You paid 30 rupees for each cup. That is the price of a box with 12 cups, so find the number of boxes first."),
    ] },
    { id: "fn-exponents", title: "The missing exponents", level: "Easy", ask: "Find the number that belongs in each place: $2^3 \\cdot 2^a = 2^{10}$, then $(3^b)^2 = 3^8$, and $5^c = \\frac{1}{25}$.", fields: [{ label: "$a$", answer: 7 }, { label: "$b$", answer: 4 }, { label: "$c$", answer: -2 }], by: "[10-3, 8/2, math.log(1/25)/math.log(5)]", hint: "An exponent counts factors. How many factors 2 are on the right, and how many of them are there already?", steps: ["In a product, the exponents are added: $3 + a = 10$, so $a = 7$.", "In a power of a power, they are multiplied: $b \\cdot 2 = 8$, so $b = 4$.", "$25 = 5^2$, and one divided by it has a negative exponent: $\\frac{1}{25} = 5^{-2}$, so $c = -2$."], slips: [
      s([3.333, 6, -2], "[10/3, 8-2, -2]", "You exchanged the first two rules. In $2^3 \\cdot 2^a$, the factors stand side by side, so the exponents are added. In $(3^b)^2$, the whole group appears twice, so they are multiplied."),
      s([7, 6, -2], "[10-3, 8-2, -2]", "Only $b$ is not right. $(3^b)^2$ means $3^b \\cdot 3^b$, which has $2b$ factors, and not $b + 2$."),
      s([7, 4, 2], "[10-3, 8/2, 2]", "Only $c$ is not right. $5^2$ is 25. To get one divided by 25, the exponent must be negative."),
      s([13, 4, -2], "[10+3, 8/2, -2]", "Only $a$ is not right. The 3 factors are already on the left, together with $2^a$. Take them away from the 10."),
    ] },
    { id: "fn-pays", title: "Does the stand pay?", level: "Easy", ask: "The new stand takes $15x$ rupees for $x$ cups of tea and costs $300 + 5x$ rupees a day. For how many cups are the two equal? And what is left on a day with 80 cups?", fields: [{ label: "Cups", answer: 30 }, { label: "Left with 80 cups", answer: 500 }], by: "[300/(15-5), 15*80-(300+5*80)]", hint: "What does one cup bring, after its own ingredients are paid? How many of these pay the rent?", steps: ["Equal means $15x = 300 + 5x$. Take $5x$ away on both sides: $10x = 300$.", "So $x = 30$ cups pay the rent.", "With 80 cups: $15 \\cdot 80 - (300 + 5 \\cdot 80) = 1200 - 700 = 500$ rupees."], slips: [
      s([20, 900], "[300/15, 15*80-300]", "You counted the rent, but not the ingredients. Of the 15 rupees for a cup, 5 are already spent, so 10 are left for the rent."),
      s([15, 1300], "[300/(15+5), 15*80-300+5*80]", "You added the 5 rupees for ingredients to your income. They are costs, so subtract them: $15 - 5 = 10$ for each cup."),
      s([30, 800], "[30, (15-5)*80]", "The first number is right. On the day with 80 cups, the rent of 300 has to be paid as well."),
    ] },
    { id: "fn-offers", title: "Two offers on one bill", level: "Moderate", ask: "On the opening day, there are two offers. $f(x) = x - 10$ takes 10 rupees off, and $g(x) = \\frac{x}{2}$ halves the bill. For a bill of 60 rupees, what are $g(f(60))$ and $f(g(60))$?", fields: [{ label: "$g(f(60))$", answer: 25 }, { label: "$f(g(60))$", answer: 20 }], by: "[(60-10)/2, 60/2-10]", hint: "Begin with the function in the inner parentheses. Its result goes into the outer one.", steps: ["For $g(f(60))$, start inside: $f(60) = 50$. Then $g(50) = 25$.", "For $f(g(60))$, start inside again: $g(60) = 30$. Then $f(30) = 20$.", "The order matters. If you halve first, the full 10 rupees are taken off afterward, and the customer pays less."], slips: [
      s([20, 25], "[60/2-10, (60-10)/2]", "Both numbers are right, but swapped. You read from left to right. The inner function goes first, as in $f(60)$ before $g$."),
      s([1500, 1500], "[(60-10)*(60/2), (60/2)*(60-10)]", "You multiplied $f(60)$ and $g(60)$. The parentheses mean “of”: the result of one function is the input of the other."),
      s([80, 80], "[(60-10)+(60/2), (60/2)+(60-10)]", "You used 60 in both functions and added the results. Only the inner function gets the 60. The outer one gets what came out."),
    ] },
    { id: "fn-tank", title: "The water runs low", level: "Moderate", ask: "The water tank of a stand loses the same amount every hour. 2 hours after opening it holds 32 liters, and 5 hours after opening 20 liters. How many liters did it hold at opening? And how many hours after opening is it empty?", fields: [{ label: "Liters at opening", answer: 40 }, { label: "Hours until empty", answer: 10 }], by: "[32-2*(20-32)/(5-2), (32-2*(20-32)/(5-2))/((32-20)/(5-2))]", hint: "Two points are enough for a line. Is its slope positive or negative?", steps: ["The slope: $m = \\frac{20 - 32}{5 - 2} = \\frac{-12}{3} = -4$ liters an hour.", "Go back 2 hours from the first reading. There, 8 liters more were in the tank: $b = 32 + 8 = 40$.", "Empty means $-4x + 40 = 0$, so $x = 10$ hours."], slips: [
      s([32, 8], "[32, 32/4]", "You began to count at the first reading. That was 2 hours after opening, and 8 liters were used before it."),
      s([24, 6], "[32-2*4, (32-2*4)/4]", "The 4 liters an hour are right. But if you go back in time, the tank becomes fuller, so add the 8 liters."),
      s([56, 4.667], "[32+2*12, (32+2*12)/12]", "You took the 12 liters for one hour. They were lost between hour 2 and hour 5, so divide them by 3 hours."),
      s([40, 5], "[40, 20/4]", "The first number is right. 5 hours is what remains after the second reading. The question counts from the opening."),
    ] },
    { id: "fn-cooling", title: "When can you drink it?", level: "Moderate", ask: "A cup of tea has 84 degrees, and the room has 20. The tea is 64 degrees warmer than the room, and this difference halves every 10 minutes. How many degrees does the tea have after 30 minutes?", fields: [{ label: "Degrees", answer: 28 }], by: "[20+64*0.5**(30/10)]", hint: "Follow the difference, and not the temperature. How often does it halve in 30 minutes?", steps: ["30 minutes are 3 steps of 10 minutes, so the difference halves 3 times.", "$64 \\cdot \\left(\\frac{1}{2}\\right)^3 = \\frac{64}{8} = 8$ degrees.", "The tea is 8 degrees warmer than the room: $20 + 8 = 28$. The base is between 0 and 1, so the difference shrinks toward 0."], slips: [
      s([8], "[64*0.5**3]", "That is how much warmer the tea is than the room. Its own temperature is 20 degrees more."),
      s([10.5], "[84*0.5**3]", "You halved the temperature itself. Then the tea would become colder than the room. Only the difference of 64 degrees halves."),
      s([24], "[20+64*0.5**4]", "You halved 4 times. You probably counted the start as well. At minute 0 nothing has halved yet, so there are 3 steps."),
      s([-12], "[20+64-3*32]", "You took away 32 degrees every 10 minutes. That is a line. Halving takes less each time: 32, then 16, then 8."),
    ] },
    { id: "fn-lines", title: "Find the wrong line", level: "Moderate", ask: "A helper works out $\\log_{10}(100 \\cdot 1000^2)$ in three lines. Line 1: $\\log_{10} 100 + \\log_{10}(1000^2)$. Line 2: $2 + 3^2$. Line 3: $11$. In which line is the first mistake, and what is the right result?", fields: [{ label: "First wrong line", answer: 2 }, { label: "Right result", answer: 8 }], by: "[2, math.log10(100*1000**2)]", hint: "Go line by line. What does the logarithm rule say about an exponent inside?", steps: ["Line 1 is right: a product inside becomes a sum outside.", "Line 2 is wrong. The exponent inside comes down as a factor: $\\log_{10}(1000^2) = 2 \\cdot \\log_{10} 1000 = 2 \\cdot 3 = 6$, and not $3^2$.", "So the result is $2 + 6 = 8$. Check: $100 \\cdot 1{,}000{,}000 = 10^8$."], slips: [
      s([2, 11], "[2, 2+3**2]", "You found the line. But 11 is the helper’s result. Repair line 2 first: the exponent becomes a factor in front of the logarithm."),
      s([1, 8], "[1, 2+2*3]", "The result is right. Line 1 is correct, though: the numbers are multiplied inside, so their logarithms are added."),
      s([2, 10], "[2, 2*(2+3)]", "The line is right. For the result, you doubled both logarithms. The square belongs only to the 1000, so only the 3 is doubled."),
      s([3, 8], "[3, 2+2*3]", "The result is right. Line 3 follows correctly from line 2, because $2 + 9$ is 11. So the mistake came earlier."),
    ] },
    { id: "fn-meet", title: "The new tea and the old one", level: "Hard", ask: "A new tea sells 3 cups in week 0, and the number doubles every week: $3 \\cdot 2^x$. An old tea sells 48 cups in week 0, and the number halves every week: $48 \\cdot \\left(\\frac{1}{2}\\right)^x$. In which week do both sell the same, and how many cups is that for each?", fields: [{ label: "Week", answer: 2 }, { label: "Cups of each", answer: 12 }], by: "[math.log(48/3)/math.log(4), 3*2**(math.log(48/3)/math.log(4))]", hint: "Write both as equal, and remember that $\\left(\\frac{1}{2}\\right)^x = \\frac{1}{2^x}$. What happens if you multiply both sides by $2^x$?", steps: ["Equal means $3 \\cdot 2^x = \\frac{48}{2^x}$. Multiply by $2^x$ and divide by 3: $2^x \\cdot 2^x = 16$.", "On the left, the exponents are added: $2^{2x} = 16 = 2^4$, so $2x = 4$ and $x = 2$.", "In week 2, the new tea sells $3 \\cdot 4 = 12$ cups, and the old one $\\frac{48}{4} = 12$."], slips: [
      s([4, 48], "[math.log2(48/3), 3*2**4]", "In week 4, the new tea reaches 48 cups, the start of the old one. But the old tea doesn’t wait there. It halves every week."),
      s([2, 24], "[2, 12+12]", "The week is right. 24 is the number of cups of both teas together. The question asks for each."),
      s([8, 768], "[16/2, 3*2**8]", "You came to 16 and divided it by 2. The unknown is in the exponent, so ask: 2 to which power is 16? And that power is $2x$."),
      s([1, 6], "[1, 3*2]", "In week 1, the new tea sells 6 cups, but the old one still sells 24. Test your week in both formulas."),
    ] },
    { id: "fn-hundred", title: "When are there 100 cups?", level: "Hard", ask: "The new stand starts with 40 cups a day, and each week the number is 1.2 times as large: $40 \\cdot 1.2^x$. After how many weeks does it reach 100 cups? Use $\\ln 2.5 \\approx 0.9163$ and $\\ln 1.2 \\approx 0.1823$, and give two decimals.", fields: [{ label: "Weeks", answer: 5.026 }], by: "[math.log(100/40)/math.log(1.2)]", hint: "Divide by 40 first. Then take the logarithm of both sides, and the exponent comes down in front.", steps: ["Divide by the start: $1.2^x = \\frac{100}{40} = 2.5$.", "Take the logarithm of both sides: $x \\cdot \\ln 1.2 = \\ln 2.5$.", "Divide: $x = \\frac{0.9163}{0.1823} \\approx 5.03$ weeks."], slips: [
      s([0.734], "[math.log(2.5)-math.log(1.2)]", "You subtracted the logarithms. That is the rule for a quotient inside one logarithm. Here $x$ is multiplied by $\\ln 1.2$, so divide by it."),
      s([2.083], "[2.5/1.2]", "You divided 2.5 by 1.2 without the logarithms. That undoes one multiplication, and $1.2^x$ has $x$ of them."),
      s([7.5], "[(100-40)/(40*0.2)]", "You added the same 8 cups every week. But the growth is 1.2 times the last week, so the steps become larger and it goes faster."),
      s([25.259], "[math.log(100)/math.log(1.2)]", "You forgot the 40 cups at the start. This is the time from 1 cup to 100. Divide 100 by 40 first."),
    ] },
  ],
  "sets-and-sums/sets": [
    { id: "set-scans", title: "Six scans", level: "Easy", ask: "At the Market, the scanner wrote down 7, 3, 7, 9, 3, 7. Let $M$ be the set of these cards, and $T = \\{3, 9\\}$. How large is $|M|$, and how large is $|M \\setminus T|$?", fields: [{ label: "$|M|$", answer: 3 }, { label: "$|M \\setminus T|$", answer: 1 }], by: "[len({7,3,7,9,3,7}), len({7,3,7,9,3,7}-{3,9})]", hint: "Write $M$ down first, with each card only once.", steps: ["Without repeats, $M = \\{3, 7, 9\\}$, so $|M| = 3$.", "Take away the cards that are also in $T$, which are 3 and 9.", "Only card 7 is left, so $|M \\setminus T| = 1$."], slips: [
      s([6, 3], "[len([7,3,7,9,3,7]), len([c for c in [7,3,7,9,3,7] if c not in (3,9)])]", "You counted scans. A set contains each card only once, no matter how often it came."),
      s([3, 2], "[len({7,3,9}), len({7,3,9}&{3,9})]", "The first is right. For the second, you counted the cards that are in both sets. $M \\setminus T$ keeps those that are not in $T$."),
      s([1, 0], "[len([c for c in {7,3,9} if [7,3,7,9,3,7].count(c)==1]), 0]", "You kept only the card that came exactly once, which is 9. A card with repeats is still in the set, one time."),
    ] },
  ],
  "sets-and-sums/overlap": [
    { id: "set-survey", title: "A small survey", level: "Moderate", ask: "You ask 50 customers. 30 like tea, 22 like coffee, and 8 like neither. How many like at least one of the two? And how many like both?", fields: [{ label: "At least one", answer: 42 }, { label: "Both", answer: 10 }], by: "[50-8, 30+22-(50-8)]", hint: "First take away those who like neither. Then compare the rest with 30 + 22.", steps: ["8 of the 50 like neither, so $50 - 8 = 42$ like at least one. That is the union.", "The two groups have $30 + 22 = 52$ entries together.", "There are only 42 people behind them, so $52 - 42 = 10$ were counted twice. They like both."], slips: [
      s([42, 2], "[50-8, 30+22-50]", "The union is right. For the overlap, you compared 52 with all 50 customers. But 8 of them are in neither group, so compare with 42."),
      s([52, 10], "[30+22, 30+22-42]", "You found the overlap, but 52 can’t be right for the first: you asked only 50 people. Those with both are counted twice in 52."),
      s([42, 94], "[42, 30+22+42]", "You added the union. The formula has a minus: both = 30 + 22 − at least one."),
      s([42, 8], "[42, 8]", "8 is the number of people who like neither. Those who like both are in the overlap of the two groups."),
    ] },
  ],
  "sets-and-sums/sigma": [
    { id: "set-odd", title: "From 3 to 6", level: "Easy", ask: "Look at $\\sum_{i=3}^{6} (2i - 1)$. How many terms does it have, and what is the sum?", fields: [{ label: "Terms", answer: 4 }, { label: "Sum", answer: 32 }], by: "[len(range(3,7)), sum(2*i-1 for i in range(3,7))]", hint: "Write down the values of $i$ first. Both limits are included.", steps: ["$i$ is 3, 4, 5 and 6. Those are $6 - 3 + 1 = 4$ terms.", "Put each into $2i - 1$: you get 5, 7, 9 and 11.", "Add them: $5 + 7 + 9 + 11 = 32$."], slips: [
      s([3, 21], "[len(range(3,6)), sum(2*i-1 for i in range(3,6))]", "You stopped at 5. Python’s range leaves out its end, but Σ includes the number on top."),
      s([6, 36], "[len(range(1,7)), sum(2*i-1 for i in range(1,7))]", "You started at 1. The number below the sigma says where $i$ begins, and here it is 3."),
      s([4, 18], "[4, 3+4+5+6]", "You added the values of $i$ themselves. Put each of them into $2i - 1$ first."),
      s([4, 16], "[4, 5+11]", "You added only the first and the last term. The ones between them, 7 and 9, count too."),
      s([4, 35], "[4, 2*(3+4+5+6)-1]", "You took the 1 away only once. It is inside the parentheses, so it is taken away in each of the 4 terms."),
    ] },
  ],
  "sets-and-sums/mean": [
    { id: "set-rules", title: "Four sums that look alike", level: "Moderate", ask: "Three tables order $x_1 = 2$, $x_2 = 3$ and $x_3 = 5$ cups. Work out these four sums, each for $i$ from 1 to 3.", fields: [{ label: "$\\sum x_i$", answer: 10 }, { label: "$\\sum x_i^2$", answer: 38 }, { label: "$\\left(\\sum x_i\\right)^2$", answer: 100 }, { label: "$\\sum (x_i + 1)$", answer: 13 }], by: "[2+3+5, 4+9+25, 10**2, 3+4+6]", hint: "What is inside the sum happens to each value, before anything is added.", steps: ["$2 + 3 + 5 = 10$. The squares are $4 + 9 + 25 = 38$.", "In the third, the parentheses come first: $10^2 = 100$.", "In the last, each of the three values gets 1 more: $3 + 4 + 6 = 13$, which is $10 + 3 \\cdot 1$."], slips: [
      s([10, 100, 38, 13], "[10, 10**2, 4+9+25, 13]", "The second and the third are swapped. In $\\sum x_i^2$, the square belongs to each value. In the other, it belongs to the whole sum."),
      s([10, 100, 100, 13], "[10, 100, 100, 13]", "You took the second and the third as the same. Everything is additive? Not with squares: $4 + 9 + 25$ is 38."),
      s([10, 38, 100, 11], "[10, 38, 100, 10+1]", "The first three are right. In the last, the 1 is inside the sum, so it is added three times, once for each value."),
      s([10, 20, 100, 13], "[10, 2*(2+3+5), 100, 13]", "You doubled the values in the second sum. $x_i^2$ means $x_i \\cdot x_i$, so $3^2 = 9$."),
    ] },
  ],
  "sets-and-sums/check": [
    { id: "set-day", title: "The smeared day", level: "Easy", ask: "Over 4 days, the new stand sold 50 cups a day on average. In the book you can read 40, 55 and 45. The fourth number is smeared. What was it?", fields: [{ label: "Cups", answer: 60 }], by: "[4*50-(40+55+45)]", hint: "A mean is a sum, shared out. How large was the whole sum?", steps: ["The mean is the sum divided by 4, so the sum is $4 \\cdot 50 = 200$ cups.", "The three days that you can read make $40 + 55 + 45 = 140$.", "The fourth day is the rest: $200 - 140 = 60$."], slips: [
      s([46.667], "[(40+55+45)/3]", "That is the mean of the three days that you can read. The fourth day must lift it to 50."),
      s([10], "[3*50-(40+55+45)]", "You multiplied the mean by 3. It belongs to all 4 days, the smeared one too."),
      s([200], "[4*50]", "That is the sum of all four days. Take away the three that you know."),
    ] },
    { id: "set-bill", title: "A bill as a sum", level: "Easy", ask: "The prices are $p = (15, 20, 25)$, and a group orders $q = (4, 1, 2)$ cups of them. The bill is $\\sum_{i=1}^{3} p_i q_i$. How many rupees is that?", fields: [{ answer: 130 }], by: "[15*4+20*1+25*2]", hint: "Multiply each price by its own number of cups. Then add the three results.", steps: ["$i = 1$: $15 \\cdot 4 = 60$.", "$i = 2$: $20 \\cdot 1 = 20$, and $i = 3$: $25 \\cdot 2 = 50$.", "Together: $60 + 20 + 50 = 130$ rupees. This is a weighted sum, the same as in a neuron."], slips: [
      s([420], "[(15+20+25)*(4+1+2)]", "You added first and multiplied afterward. That charges all three prices for each of the 7 cups. Multiply in pairs, then add."),
      s([67], "[15+20+25+4+1+2]", "You added everything. $p_i q_i$ means $p_i$ times $q_i$."),
      s([140], "[(15+20+25)/3*(4+1+2)]", "You used the mean price for all 7 cups. But this group ordered more of the cheap one, so the prices don’t count equally."),
      s([60], "[15*4]", "That is only the first term. The sum goes on to $i = 3$."),
    ] },
    { id: "set-words", title: "Two messages", level: "Easy", ask: "A program compares messages by their sets of words. The first is “hot tea or cold tea”, and the second is “cold milk or hot milk”. How many words are in both sets, how many are in the union, and what is the Jaccard similarity?", fields: [{ label: "In both", answer: 3 }, { label: "In the union", answer: 5 }, { label: "Similarity", answer: 0.6 }], by: "[len(set('hot tea or cold tea'.split()) & set('cold milk or hot milk'.split())), len(set('hot tea or cold tea'.split()) | set('cold milk or hot milk'.split())), 3/5]", hint: "Write down each set first. A word that comes twice is in it once.", steps: ["The sets are $\\{\\text{hot, tea, or, cold}\\}$ and $\\{\\text{cold, milk, or, hot}\\}$.", "They share hot, or and cold, which are 3 words. The union has $4 + 4 - 3 = 5$.", "The similarity is $\\frac{3}{5} = 0.6$. The program calls the messages similar, although one is about tea and the other about milk."], slips: [
      s([3, 8, 0.375], "[3, 4+4, 3/8]", "The 3 is right. In the union, you counted the shared words twice. Take them away once."),
      s([3, 10, 0.3], "[3, 5+5, 3/10]", "You counted all the words of both messages. In a set, each word appears only once, and so it does in the union."),
      s([3, 5, 1.667], "[3, 5, 5/3]", "The two numbers are right, but the fraction is upside down. The shared words go on top, so the similarity is never above 1."),
      s([3, 5, 0.75], "[3, 5, 3/4]", "The two numbers are right. For the similarity, you divided by the size of one set. Divide by the union."),
    ] },
    { id: "set-savings", title: "How long do you save?", level: "Moderate", ask: "You put 2 rupees aside on day 1, 4 on day 2, 6 on day 3, and so on. You want 30 rupees in total. For which $n$ is $\\sum_{i=1}^{n} 2i = 30$?", fields: [{ label: "$n$", answer: 5 }], by: "[next(n for n in range(1,30) if sum(2*i for i in range(1,n+1)) == 30)]", hint: "Write down the terms one after another, and keep a running total.", steps: ["The terms are 2, 4, 6, 8, 10 and so on.", "The running total: 2, 6, 12, 20, 30.", "30 is reached after 5 terms, so $n = 5$."], slips: [
      s([15], "[30/2]", "You solved $2n = 30$. That is the day on which you put 30 rupees aside at once. Here, the amounts of all the days are added."),
      s([10], "[2*5]", "10 is the last amount that you add. The question asks for $n$, the number of that day."),
      s([6], "[len(range(1,6))+1]", "You went one step too far. Python’s range needs an end that lies one higher, but Σ includes the number on top. With $n = 6$, another 12 rupees would be added, and the total is 42."),
    ] },
    { id: "set-leak", title: "An unfair test", level: "Moderate", ask: "A model learned from 800 rows and is tested on 200 rows. Together, these are only 950 different rows. How many rows are in both? And which share of the test rows has the model seen before, as a number from 0 to 1?", fields: [{ label: "Rows in both", answer: 50 }, { label: "Share of the test", answer: 0.25 }], by: "[800+200-950, (800+200-950)/200]", hint: "950 is the size of the union. How large would it be without an overlap?", steps: ["Without an overlap, there would be $800 + 200 = 1000$ different rows.", "There are 950, so $1000 - 950 = 50$ rows are in both.", "The test has 200 rows, and $\\frac{50}{200} = 0.25$. The model knows a quarter of its exam already, so its score can’t be trusted."], slips: [
      s([50, 0.0625], "[50, 50/800]", "The 50 is right. You divided by the 800 rows for learning. The question is about the share of the test, which has 200 rows."),
      s([50, 0.053], "[50, 50/950]", "The 50 is right. You divided by all the different rows. The question is about the share of the test, which has 200 rows."),
      s([150, 0.75], "[950-800, (950-800)/200]", "These are the test rows that the model has not seen: 950 − 800. The others are in both."),
    ] },
    { id: "set-mse", title: "How good is the forecast?", level: "Moderate", ask: "You predicted 40, 55 and 70 cups. The stand sold 43, 50 and 70. What is the mean squared error, $\\frac{1}{n} \\sum (y_i - \\hat{y}_i)^2$? Two decimals are enough.", fields: [{ answer: 11.333 }], by: "[((43-40)**2+(50-55)**2+(70-70)**2)/3]", hint: "Difference, square, sum, mean, in this order. The day without an error counts as a day too.", steps: ["The differences are 3, −5 and 0.", "Their squares are 9, 25 and 0. Together, they make 34.", "Divide by the 3 days: $\\frac{34}{3} \\approx 11.33$."], slips: [
      s([34], "[9+25+0]", "That is the sum of the squared errors. For the mean, divide by the number of days."),
      s([-0.667], "[(3-5+0)/3]", "You forgot to square. The errors 3 and −5 partly cancel out, so the forecast looks better than it was."),
      s([1.333], "[(3-5+0)**2/3]", "You added the differences first and squared the total. Square each difference, so that they can’t cancel out."),
      s([17], "[(9+25)/2]", "You divided by 2, because one day has no error. That day was predicted perfectly, and it belongs in the mean: divide by 3."),
      s([2.667], "[(3+5+0)/3]", "You took the sizes of the errors without squaring them. That is another useful score, the mean absolute error."),
    ] },
    { id: "set-rent", title: "Twelve days, one total", level: "Moderate", ask: "In 12 days, the new stand sold 500 cups in total, so $\\sum_{i=1}^{12} x_i = 500$. Each cup of tea leaves 10 rupees, and the rent is 300 rupees a day. You don’t know the single days. What is $\\sum_{i=1}^{12} (10 x_i - 300)$?", fields: [{ label: "Rupees", answer: 1400 }], by: "[10*500-12*300]", hint: "You may split the sum into two. How often is the 300 taken away?", steps: ["Split it: $\\sum 10 x_i - \\sum 300$.", "In the first, take out the factor: $10 \\cdot 500 = 5000$.", "In the second, 300 is added 12 times: $12 \\cdot 300 = 3600$. So $5000 - 3600 = 1400$ rupees are left."], slips: [
      s([4700], "[10*500-300]", "You paid the rent once. The 300 is inside the sum, so it is taken away on each of the 12 days."),
      s([2000], "[10*(500-300)]", "You multiplied the rent by 10 instead of by the number of days. The factor 10 belongs only to $x_i$."),
      s([56400], "[12*(10*500-300)]", "You multiplied everything by 12. But the 500 cups are already the total of all the days. Only the rent comes 12 times."),
      s([8600], "[10*500+12*300]", "Both parts are right. The rent is a cost, and the sum has a minus in front of it."),
    ] },
    { id: "set-limits", title: "The least and the most", level: "Hard", ask: "50 regulars have a card. 30 of them were at the Station last week, and 35 at the Market. You don’t have the lists. At least how many must have been at both? And at most how many can have been at both?", fields: [{ label: "At least", answer: 15 }, { label: "At most", answer: 30 }], by: "[max(0, 30+35-50), min(30, 35)]", hint: "How large can the union be at most? And what is the overlap if one set lies completely inside the other?", steps: ["The two groups have $30 + 35 = 65$ entries, but there are only 50 people.", "The union has at most 50, so at least $65 - 50 = 15$ were counted twice.", "The overlap can’t be larger than the smaller set. If everybody from the Station also went to the Market, it is 30."], slips: [
      s([0, 30], "[0, min(30, 35)]", "The second is right. But with an overlap of 0, there would be 65 different people, and only 50 have a card."),
      s([15, 35], "[30+35-50, max(30, 35)]", "The first is right. But only 30 people were at the Station, so 35 can’t have been at both."),
      s([5, 30], "[35-30, min(30, 35)]", "The second is right. For the first, you compared the two groups with each other. Compare their sum with the 50 people."),
      s([15, 50], "[30+35-50, 50]", "The first is right. 50 is the largest possible union. The overlap has to fit into each of the two sets."),
    ] },
    { id: "set-error", title: "Back from the error", level: "Hard", ask: "Over 4 days, the mean squared error of a forecast was 9. On the first three days, the errors $y_i - \\hat{y}_i$ were 1, −3 and −1. For the fourth day, the forecast was 50 cups, and the stand sold more than that. How many cups did it sell?", fields: [{ label: "Cups", answer: 55 }], by: "[50+math.sqrt(4*9-(1+9+1))]", hint: "Undo the steps in the opposite order: first the mean, then the sum, then the square.", steps: ["The mean of 4 squares is 9, so together they make $4 \\cdot 9 = 36$.", "The first three are $1 + 9 + 1 = 11$, so the fourth square is $36 - 11 = 25$.", "The error is 5 or −5. The stand sold more than predicted, so $y - 50 = 5$ and $y = 55$."], slips: [
      s([75], "[50+(4*9-11)]", "25 is the squared error of the fourth day. Take the root before you add it to the forecast."),
      s([45], "[50-math.sqrt(4*9-11)]", "The size of the error is right. But the stand sold more than the forecast, so go up from 50."),
      s([54], "[50+math.sqrt(3*9-11)]", "You multiplied the 9 by 3. It is the mean of all 4 days, the last one too."),
      s([89], "[50+(4*9-(1-3-1))]", "You used the errors without squaring them. The 36 is a sum of squares, so take away 1, 9 and 1."),
    ] },
  ],
  "coordinates/points": [
    { id: "co-walk", title: "From stand to stand", level: "Easy", ask: "A helper starts at $(-3, 2)$ and walks 5 steps to the right and 4 steps down. Where is the helper now?", fields: [{ label: "$x$", answer: 2 }, { label: "$y$", answer: -2 }], by: "[-3+5, 2-4]", hint: "Right and left change the first number. Up and down change the second.", steps: ["Right makes $x$ larger: $-3 + 5 = 2$.", "Down makes $y$ smaller: $2 - 4 = -2$.", "The helper is at $(2, -2)$, in the fourth quadrant."], slips: [
      s([-7, 7], "[-3-4, 2+5]", "You swapped the axes. The first number belongs to left and right, the second to up and down."),
      s([2, 6], "[-3+5, 2+4]", "The first number is right. Down makes the second number smaller, so subtract 4."),
      s([-8, -2], "[-3-5, 2-4]", "The second number is right. To the right, $x$ grows. From −3, five steps lead past 0."),
      s([5, -4], "[5, -4]", "You started at the origin. The helper starts at $(-3, 2)$, so add the steps to these numbers."),
    ] },
  ],
  "coordinates/distance": [
    { id: "co-distance", title: "A straight cable", level: "Easy", ask: "A power cable runs in a straight line from $(-2, 1)$ to $(3, 13)$. How long is it, in steps of the map?", fields: [{ answer: 13 }], by: "[math.dist((-2,1),(3,13))]", hint: "How far is it across, from −2 to 3? Count the steps on the number line.", steps: ["Across: $3 - (-2) = 5$. Up: $13 - 1 = 12$.", "Square and add: $25 + 144 = 169$.", "Take the root: $\\sqrt{169} = 13$."], slips: [
      s([17], "[5+12]", "That is the way around the corner, 5 across and 12 up. The straight line is shorter. Square, add, and take the root."),
      s([12.042], "[math.hypot(3-2,13-1)]", "Watch the minus: from −2 to 3 there are 5 steps, and not 1. You subtract −2, which is the same as adding 2."),
      s([169], "[5**2+12**2]", "That is the squared distance. The square root is still missing."),
      s([14.036], "[math.hypot(-2+3,1+13)]", "You added the coordinates of the two points. The sides of the triangle are differences."),
    ] },
  ],
  "coordinates/circle": [
    { id: "co-arm", title: "A longer arm", level: "Moderate", ask: "Another roof has an arm of 4 meters, at an angle of 60 degrees to the ground. How far does it reach across, and how far up? Use $\\cos 60^\\circ = 0.5$ and $\\sin 60^\\circ \\approx 0.866$.", fields: [{ label: "Across", answer: 2 }, { label: "Up", answer: 3.464 }], by: "[4*math.cos(math.radians(60)), 4*math.sin(math.radians(60))]", hint: "With an arm of 1 meter, you could read off both numbers. This one is 4 times as long.", steps: ["Across belongs to the cosine: $4 \\cdot 0.5 = 2$ meters.", "Up belongs to the sine: $4 \\cdot 0.866 \\approx 3.46$ meters.", "Check with Pythagoras: $2^2 + 3.464^2 \\approx 4 + 12 = 16$, which is $4^2$."], slips: [
      s([3.464, 2], "[4*math.sin(math.radians(60)), 4*math.cos(math.radians(60))]", "The two are swapped. Cosine is the way across and sine is the way up. At 60 degrees the arm is steep, so it goes up more than across."),
      s([0.5, 0.866], "[math.cos(math.radians(60)), math.sin(math.radians(60))]", "These are the numbers for an arm of 1 meter. This one is 4 meters long, so multiply both."),
      s([2, 6.928], "[4*math.cos(math.radians(60)), 4*math.tan(math.radians(60))]", "The first is right. For the second you used the tangent, which compares up with across. The end can’t be higher than the arm is long."),
      s([-3.81, -1.219], "[4*math.cos(60), 4*math.sin(60)]", "Your calculator read 60 as radians, another unit for angles. Set it to degrees. The next topic explains the difference."),
    ] },
  ],
  "coordinates/waves": [
    { id: "co-radians", title: "Two units for one angle", level: "Easy", ask: "How many radians are 90 degrees? And how many degrees are $\\frac{\\pi}{6}$ radians? Two decimals are enough.", fields: [{ label: "90° in radians", answer: 1.571 }, { label: "$\\frac{\\pi}{6}$ in degrees", answer: 30 }], by: "[math.radians(90), math.degrees(math.pi/6)]", hint: "Half a circle is 180 degrees, and it is also $\\pi$ radians.", steps: ["90 degrees are half of 180 degrees, so they are half of $\\pi$.", "$\\frac{\\pi}{2} \\approx 1.57$ radians.", "$\\frac{\\pi}{6}$ is a sixth of half a circle: $\\frac{180}{6} = 30$ degrees."], slips: [
      s([5156.62, 0.009], "[90*180/math.pi, math.pi/6*math.pi/180]", "You used each factor the wrong way round. A whole circle has only 6.28 radians, so 90 degrees must be a small number."),
      s([0.785, 60], "[90/360*math.pi, 60]", "You took $\\pi$ as a whole turn. It is half a turn: once around is $2\\pi$."),
      s([0.5, 30], "[90/180, 30]", "The second is right. In the first, the $\\pi$ got lost: half of $\\pi$ is about 1.57."),
    ] },
  ],
  "coordinates/check": [
    { id: "co-origin", title: "Counting from the Market", level: "Easy", ask: "On the map, the Market is at $(8, 4)$ and a parking place is at $(3, 10)$. The helpers of the Market want a map on which the Market is the origin, $(0, 0)$. Which coordinates does the parking place have there?", fields: [{ label: "$x$", answer: -5 }, { label: "$y$", answer: 6 }], by: "[3-8, 10-4]", hint: "Stand at the Market. In which direction, and how far, do you walk to the parking place?", steps: ["Across: from 8 to 3, you go 5 steps to the left, so $x = 3 - 8 = -5$.", "Up: from 4 to 10, you go 6 steps up, so $y = 10 - 4 = 6$.", "The new coordinates are $(-5, 6)$. The place hasn’t moved. Only the start of the counting has."], slips: [
      s([11, 14], "[3+8, 10+4]", "You added the coordinates of the Market. Seen from there, the parking place is closer than from the Station, so take them away."),
      s([5, -6], "[8-3, 4-10]", "That is the way from the parking place to the Market. You need the opposite direction: start at the Market."),
      s([6, -5], "[10-4, 3-8]", "Both numbers are right, but swapped. The way across comes first, then the way up."),
      s([5, 6], "[abs(3-8), abs(10-4)]", "The sizes are right. But the parking place is to the left of the Market, and left needs a minus."),
    ] },
    { id: "co-roof", title: "The slope of the roof", level: "Easy", ask: "A roof goes 4 meters across and 3 meters up. Its sloping side is 5 meters long. What are the sine, the cosine and the tangent of its angle to the ground?", fields: [{ label: "Sine", answer: 0.6 }, { label: "Cosine", answer: 0.8 }, { label: "Tangent", answer: 0.75 }], by: "[3/5, 4/5, 3/4]", hint: "For sine and cosine, divide by the longest side. For the tangent, divide up by across.", steps: ["The sine is up divided by the long side: $\\frac{3}{5} = 0.6$.", "The cosine is across divided by the long side: $\\frac{4}{5} = 0.8$.", "The tangent is up divided by across: $\\frac{3}{4} = 0.75$. That is the slope of the roof."], slips: [
      s([0.8, 0.6, 1.333], "[4/5, 3/5, 4/3]", "You used the other angle, the one at the top of the roof. For the angle at the ground, the height is the opposite side."),
      s([0.6, 0.8, 1.333], "[3/5, 4/5, 4/3]", "Only the tangent is upside down. As with every slope, it is up divided by across."),
      s([0.429, 0.571, 0.75], "[3/7, 4/7, 3/4]", "You divided by $3 + 4 = 7$, the way around the corner. The long side is 5."),
      s([3, 4, 0.75], "[3, 4, 3/4]", "3 and 4 are lengths. Sine and cosine are parts of the long side, so divide by 5. They are never larger than 1."),
    ] },
    { id: "co-days", title: "Two days, three numbers", level: "Easy", ask: "Two days are points with three numbers: $(31, 60, 20)$ and $(33, 63, 26)$. How far apart are they?", fields: [{ answer: 7 }], by: "[math.dist((31,60,20),(33,63,26))]", hint: "The formula stays the same. There is only one more square under the root.", steps: ["The differences are 2, 3 and 6.", "Square and add: $4 + 9 + 36 = 49$.", "Take the root: $\\sqrt{49} = 7$. A computer does the same with hundreds of numbers."], slips: [
      s([11], "[2+3+6]", "You added the differences. Square them first, and take the root at the end."),
      s([49], "[4+9+36]", "That is the squared distance. The root of 49 is still missing."),
      s([3.606], "[math.sqrt(4+9)]", "You used only the first two numbers. The third one, with a difference of 6, counts the most."),
      s([3.317], "[math.sqrt(2+3+6)]", "You added the differences without squaring them. Square each one first."),
    ] },
    { id: "co-wave", title: "A café that never closes", level: "Moderate", ask: "In a café at the airport, the number of guests follows a sine wave, day and night. Its middle is 40 guests, its amplitude is 25, and its period is 8 hours. How many guests are there at most, how many at least, and how many waves fit into 24 hours?", fields: [{ label: "At most", answer: 65 }, { label: "At least", answer: 15 }, { label: "Waves in 24 hours", answer: 3 }], by: "[40+25, 40-25, 24/8]", hint: "A sine goes from −1 to 1. What does an amplitude of 25 make of this, and where is the middle?", steps: ["The wave goes 25 up from its middle: $40 + 25 = 65$ guests.", "It also goes 25 down: $40 - 25 = 15$ guests.", "One wave takes 8 hours, so $\\frac{24}{8} = 3$ waves fit into a day."], slips: [
      s([65, 40, 3], "[40+25, 40, 24/8]", "The first and the last are right. 40 is the middle of the wave, and not its lowest point. A sine goes below its middle as far as above it."),
      s([52.5, 27.5, 3], "[40+25/2, 40-25/2, 24/8]", "You took 25 as the whole way from the bottom to the top. The amplitude is measured from the middle, so go the full 25 up and down."),
      s([65, 15, 8], "[40+25, 40-25, 8]", "The guests are right. 8 is the period: the hours that one wave takes. How many times do 8 hours fit into 24?"),
      s([25, -25, 3], "[25, -25, 24/8]", "You left out the middle. The wave goes up and down around 40 guests, and not around 0."),
    ] },
    { id: "co-clock", title: "Eight in the morning", level: "Moderate", ask: "A circle with radius 1 shows the 24 hours of a day. Hour 0 is at $(1, 0)$, and the hours go around evenly, against the clock. Which point is hour 8? Two decimals are enough.", fields: [{ label: "$x$", answer: -0.5 }, { label: "$y$", answer: 0.866 }], by: "[math.cos(2*math.pi*8/24), math.sin(2*math.pi*8/24)]", hint: "Which part of the day has passed? It is the same part of 360 degrees.", steps: ["8 of 24 hours are a third, so the angle is $\\frac{360^\\circ}{3} = 120^\\circ$.", "Across: $\\cos 120^\\circ = -0.5$. The point is on the left half.", "Up: $\\sin 120^\\circ \\approx 0.87$."], slips: [
      s([0.866, -0.5], "[math.sin(math.radians(120)), math.cos(math.radians(120))]", "The two are swapped. The first coordinate is the cosine, the way across."),
      s([-0.5, -0.866], "[math.cos(math.radians(240)), math.sin(math.radians(240))]", "You divided the circle into 12 hours, as on a watch. This one has 24, so hour 8 is at 120 degrees, and not at 240."),
      s([-0.146, 0.989], "[math.cos(8), math.sin(8)]", "You took the 8 itself as an angle in radians. First turn the hour into an angle: 8 of 24 hours are a third of the circle."),
      s([0.814, 0.581], "[math.cos(120), math.sin(120)]", "The angle is right, but your calculator read 120 as radians. Set it to degrees, or use $\\frac{2\\pi}{3}$."),
    ] },
    { id: "co-height", title: "How far up the road?", level: "Moderate", ask: "The Market is at $(8, 4)$. A new storeroom should be exactly 10 steps away from it, in a straight line. It must be on the street where $x = 2$, above the Market. Which $y$ does it have?", fields: [{ label: "$y$", answer: 12 }], by: "[4+math.sqrt(10**2-(2-8)**2)]", hint: "You know the longest side of the right triangle and one of the others. Which side is missing?", steps: ["Across: $2 - 8 = -6$, so the storeroom is 6 steps to the left of the Market.", "Pythagoras: $6^2 + h^2 = 10^2$, so $h^2 = 100 - 36 = 64$ and $h = 8$.", "It is above the Market: $y = 4 + 8 = 12$."], slips: [
      s([8], "[math.sqrt(10**2-6**2)]", "8 is how far the storeroom is above the Market. The Market itself is at the height 4, so add it."),
      s([15.662], "[4+math.sqrt(10**2+6**2)]", "You added the squares. That is for finding the longest side. Here the longest side is the 10, so subtract."),
      s([68], "[4+(10**2-6**2)]", "64 is the square of the way up. Take the root before you add the 4."),
      s([-4], "[4-math.sqrt(10**2-6**2)]", "This point is also 10 steps away, but it is below the Market. The question asks for the one above."),
    ] },
    { id: "co-shadow", title: "The post in the evening sun", level: "Moderate", ask: "In the evening, a post throws a shadow of 8 meters on flat ground. The rays of the sun meet the ground at an angle $\\theta$ with $\\tan\\theta = 0.75$. How high is the post? And how far is it from the top of the post to the end of the shadow?", fields: [{ label: "Height", answer: 6 }, { label: "Top to shadow", answer: 10 }], by: "[8*0.75, math.hypot(8, 8*0.75)]", hint: "Draw the triangle: the post goes up, the shadow goes across. Which two sides does the tangent compare?", steps: ["The tangent is up divided by across: $\\frac{\\text{height}}{8} = 0.75$.", "So the height is $8 \\cdot 0.75 = 6$ meters.", "The ray is the longest side: $\\sqrt{8^2 + 6^2} = \\sqrt{100} = 10$ meters."], slips: [
      s([10.667, 13.333], "[8/0.75, math.hypot(8, 8/0.75)]", "You divided by the tangent. It is up divided by across, so for the way up, multiply the 8 meters by it."),
      s([6, 14], "[6, 8+6]", "The height is right. $8 + 6$ is the way around the corner, along the ground and up the post. For the straight line, use Pythagoras."),
      s([6, 5.292], "[6, math.sqrt(8**2-6**2)]", "The height is right. Then you subtracted the squares. The line from the top to the shadow is the longest side, so add them."),
      s([6, 100], "[6, 8**2+6**2]", "The height is right. 100 is the square of the second length, so the root is still missing."),
    ] },
    { id: "co-hours", title: "Neighbors at night", level: "Hard", ask: "On a circle with radius 1, each hour of the day takes 15 degrees, and hour $t$ is at the angle $15t$. A computer compares hours by the straight distance between their points. How far apart are hour 21 and hour 3? And how far are hour 21 and hour 9? Two decimals are enough.", fields: [{ label: "21 and 3", answer: 1.414 }, { label: "21 and 9", answer: 2 }], by: "[math.dist((math.cos(math.radians(315)), math.sin(math.radians(315))), (math.cos(math.radians(45)), math.sin(math.radians(45)))), math.dist((math.cos(math.radians(315)), math.sin(math.radians(315))), (math.cos(math.radians(135)), math.sin(math.radians(135))))]", hint: "From hour 21, go on past midnight. How many hours is it to hour 3, and what angle is that at the center?", steps: ["From 21 to 3 there are 6 hours, past midnight. That is $6 \\cdot 15 = 90$ degrees, a right angle at the center.", "The lines from the center to the two points are the short sides, each 1 long: $\\sqrt{1^2 + 1^2} = \\sqrt{2} \\approx 1.41$.", "From 9 to 21 there are 12 hours, so 180 degrees. The points are opposite each other, and the distance is the whole width of the circle, 2."], slips: [
      s([18, 12], "[21-3, 21-9]", "You subtracted the hours. Then 21 and 3 seem far apart, although only one night lies between them. Put the hours on the circle first."),
      s([1.571, 3.142], "[math.radians(90), math.radians(180)]", "The angles are right, but you walked along the circle. That is the angle in radians. The straight line is shorter."),
      s([2, 2], "[1+1, 1+1]", "The second is right. In the first, the two radii meet at a right angle, so the straight line is shorter than $1 + 1$. Use Pythagoras."),
      s([90, 180], "[6*15, 12*15]", "These are the angles between the hours, in degrees, and they are right. Now find the straight lines that belong to them."),
    ] },
    { id: "co-fair", title: "Fair to both", level: "Hard", ask: "A road runs along the $x$ axis. One customer lives at $(0, 3)$, away from the road, and another at $(9, 0)$, on the road. You put a stand on the road at $(x, 0)$, equally far from both, in straight lines. What is $x$, and how large is the distance?", fields: [{ label: "$x$", answer: 4 }, { label: "Distance", answer: 5 }], by: "[(81-9)/18, 9-(81-9)/18]", hint: "The distance to the second customer is $9 - x$. Write down the other one with Pythagoras, and square both.", steps: ["To the first customer, it is $\\sqrt{x^2 + 3^2}$. To the second, it is $9 - x$.", "Square both: $x^2 + 9 = (9 - x)^2 = 81 - 18x + x^2$. Take $x^2$ away on both sides: $18x = 72$, so $x = 4$.", "The distance is $9 - 4 = 5$. Check: $\\sqrt{4^2 + 3^2} = 5$ too."], slips: [
      s([4.5, 4.5], "[9/2, 9/2]", "You took the middle of the road between 0 and 9. But the first customer doesn’t live on the road. From $(0, 3)$, it is farther than 4.5."),
      s([6, 3], "[math.sqrt((81-9)/2), 9-math.sqrt((81-9)/2)]", "Everything is additive? $(9 - x)^2$ is not $81 - x^2$. Multiply it out: $(9 - x)(9 - x) = 81 - 18x + x^2$."),
      s([5, 4], "[9-4, 4]", "The two numbers are swapped. $x$ says where the stand is, and the distance is the way from there to a customer."),
      s([4, 7], "[4, 4+3]", "The place is right. $4 + 3$ is the way along the road and then up. In a straight line, it is shorter."),
    ] },
  ],
  "counting/rule": [
    { id: "ct-shifts", title: "Four days, three helpers", level: "Easy", ask: "On each of 4 days, one of 3 helpers opens the stand. The same helper may do it several times. How many different plans are there?", fields: [{ answer: 81 }], by: "[3**4]", hint: "Go through the days one by one. How many options does each day have?", steps: ["Each day chooses one of 3 helpers, so each day has 3 options.", "There are 4 days, one after another: $3 \\cdot 3 \\cdot 3 \\cdot 3$.", "That is $3^4 = 81$."], slips: [
      s([64], "[4**3]", "You let each helper choose a day. Then a day could stay without anybody. Each day chooses a helper: 4 choices with 3 options."),
      s([12], "[4*3]", "That is one day and one helper. Here, all 4 days are decided, one after another, so the 3 is multiplied 4 times."),
      s([24], "[4*3*2]", "You let the options run out. But the same helper may come again, so there are 3 options on every day."),
    ] },
  ],
  "counting/order": [
    { id: "ct-hooks", title: "Three hooks for six signs", level: "Easy", ask: "You have 6 different signs and 3 hooks in a row, one sign for each hook. How many different rows are possible?", fields: [{ answer: 120 }], by: "[math.perm(6,3)]", hint: "How many signs can go on the first hook? How many are left for the second?", steps: ["First hook: 6 signs. Second hook: 5 are left. Third hook: 4.", "The choices follow each other, so multiply: $6 \\cdot 5 \\cdot 4$.", "That is 120. In a row, the order matters, so there is nothing to divide."], slips: [
      s([216], "[6**3]", "With $6 \\cdot 6 \\cdot 6$, the same sign could hang on several hooks. After the first hook, only 5 signs are left."),
      s([15], "[6+5+4]", "The numbers are right, but choices one after another are multiplied. Each of the 6 beginnings has 5 ways to go on."),
      s([20], "[math.comb(6,3)]", "That counts which signs you take, without their order. On the hooks, a swap gives a new row."),
      s([720], "[math.factorial(6)]", "That is the number of orders for all 6 signs. There are only 3 hooks, so stop after three factors."),
    ] },
  ],
  "counting/groups": [
    { id: "ct-tasting", title: "Guests for a tasting", level: "Moderate", ask: "Of 7 regular customers, you invite 3 to taste the new tea. How many different groups are possible?", fields: [{ answer: 35 }], by: "[math.comb(7,3)]", hint: "Count as if the order mattered. In how many orders can the same three people stand?", steps: ["With the order: $7 \\cdot 6 \\cdot 5 = 210$.", "Each group of three was counted $3 \\cdot 2 \\cdot 1 = 6$ times.", "So there are $\\frac{210}{6} = 35$ groups."], slips: [
      s([210], "[math.perm(7,3)]", "You counted each group in all its orders. If two guests swap places, the group is still the same. Divide by $3!$."),
      s([343], "[7**3]", "That lets you invite the same person several times, and it counts the orders too. After the first, only 6 are left."),
      s([70], "[7*6*5/3]", "You divided by 3, the number of guests. Divide by the number of orders they can stand in, which is $3 \\cdot 2 \\cdot 1 = 6$."),
      s([21], "[7*3]", "Multiply the options of each choice: 7 for the first guest, 6 for the second, 5 for the third. Then divide by the orders."),
    ] },
  ],
  "counting/check": [
    { id: "ct-search", title: "How many trainings?", level: "Easy", ask: "You want to find good settings for a model. You try 5 learning rates, 4 depths and 2 ways to prepare the data, in every combination. Each combination is trained 3 times. How many trainings is that?", fields: [{ answer: 120 }], by: "[5*4*2*3]", hint: "Think of the tree. Each new decision splits every branch.", steps: ["The settings: $5 \\cdot 4 \\cdot 2 = 40$ combinations.", "Each of them is trained 3 times: $40 \\cdot 3$.", "That makes 120 trainings. This method is called grid search, and one more setting makes it several times as expensive."], slips: [
      s([14], "[5+4+2+3]", "You added. That would be right if you changed one setting at a time. Every combination means that each branch splits again, so multiply."),
      s([40], "[5*4*2]", "That is the number of combinations. Each of them is trained 3 times."),
      s([43], "[5*4*2+3]", "You added the 3 at the end. Each of the 40 combinations is trained 3 times, so multiply here as well."),
    ] },
    { id: "ct-snacks", title: "How many snacks?", level: "Easy", ask: "A breakfast is one drink, one size and one snack. There are 4 drinks and 3 sizes. The owner says that 60 different breakfasts are possible. How many snacks are there?", fields: [{ label: "Snacks", answer: 5 }], by: "[60/(4*3)]", hint: "How many breakfasts could you make if there were only one snack?", steps: ["The drinks and sizes give $4 \\cdot 3 = 12$ choices.", "Each of them can have any of the $n$ snacks: $12 \\cdot n = 60$.", "So $n = \\frac{60}{12} = 5$."], slips: [
      s([53], "[60-4-3]", "You took the drinks and the sizes away. But the choices were multiplied, so divide to go back."),
      s([8.571], "[60/(4+3)]", "You divided by $4 + 3$. A drink and a size are chosen one after another, which makes $4 \\cdot 3$ choices."),
      s([15], "[60/4]", "You divided by the drinks only. 15 is the number of choices of size and snack together. Divide by the 3 sizes as well."),
    ] },
    { id: "ct-songs", title: "The opening song", level: "Easy", ask: "For the opening day, you have 5 songs, and each one is played once. The favorite song of the owner must come first. In how many orders can you play the songs?", fields: [{ answer: 24 }], by: "[math.factorial(4)]", hint: "How many options does the first place have? And what is left for the second?", steps: ["The first place is decided: 1 option.", "For the other places, 4 songs are left, then 3, then 2, then 1.", "$1 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 4! = 24$."], slips: [
      s([120], "[math.factorial(5)]", "That is the number of orders if any song could come first. The first place is already decided."),
      s([256], "[4**4]", "You let a song come again. Each one is played once, so after each place there is one song less to choose from."),
      s([10], "[4+3+2+1]", "The numbers of options are right, but choices one after another are multiplied."),
      s([4], "[4]", "That is the number of options for the second place only. The places after it have options too."),
    ] },
    { id: "ct-features", title: "Pairs of columns", level: "Moderate", ask: "A table has 8 numeric columns. You draw one scatter plot for each pair of different columns. How many plots are that?", fields: [{ answer: 28 }], by: "[math.comb(8,2)]", hint: "“Heat with cups” and “cups with heat” are the same pair.", steps: ["The first column has 8 options, and the second has 7: $8 \\cdot 7 = 56$.", "Each pair was counted twice, once in each order.", "So there are $\\frac{56}{2} = 28$ plots."], slips: [
      s([56], "[8*7]", "You counted each pair twice, once in each order. Divide by 2."),
      s([64], "[8*8]", "That also compares each column with itself, and counts each pair twice."),
      s([36], "[8*9/2]", "You included each column with itself. The pairs have different columns, so the second has only 7 options."),
      s([16], "[8*2]", "Each column forms a pair with 7 others, and not with 2. So start with $8 \\cdot 7$."),
    ] },
    { id: "ct-lock", title: "The lock on the cash box", level: "Moderate", ask: "The cash box has a lock with 3 digits, each from 0 to 9. How many codes are there? How many of them have three different digits? And in how many does at least one digit repeat?", fields: [{ label: "All codes", answer: 1000 }, { label: "All different", answer: 720 }, { label: "With a repeat", answer: 280 }], by: "[10**3, math.perm(10,3), 10**3-math.perm(10,3)]", hint: "For the last one, don’t list the cases. Each code either has a repeat or it doesn’t.", steps: ["Each place has 10 options: $10 \\cdot 10 \\cdot 10 = 1000$ codes.", "Without a repeat, the options run out: $10 \\cdot 9 \\cdot 8 = 720$.", "All the others have a repeat: $1000 - 720 = 280$."], slips: [
      s([729, 504, 225], "[9**3, 9*8*7, 9**3-9*8*7]", "Your way is right, but you began with 9 digits. From 0 to 9 there are 10, because the 0 counts too."),
      s([1000, 120, 880], "[10**3, math.comb(10,3), 10**3-math.comb(10,3)]", "The first is right. For different digits, you divided by the orders. But 1-2-3 and 3-2-1 are two codes, so the order matters."),
      s([30, 27, 3], "[10+10+10, 10+9+8, 30-27]", "You added the options. The digits are chosen one after another, so multiply them."),
      s([720, 1000, 280], "[math.perm(10,3), 10**3, 10**3-math.perm(10,3)]", "The first two are swapped. If all the digits must be different, there are fewer codes, and not more."),
    ] },
    { id: "ct-tray", title: "Find the wrong line", level: "Moderate", ask: "A tray holds 2 different drinks and 1 snack. You can choose from 5 drinks and 3 snacks. A helper counts the trays. Line 1: drinks, $5 \\cdot 4 = 20$. Line 2: snacks, $3$. Line 3: $20 \\cdot 3 = 60$ trays. In which line is the first mistake, and how many trays are there?", fields: [{ label: "First wrong line", answer: 1 }, { label: "Trays", answer: 30 }], by: "[1, math.comb(5,2)*3]", hint: "Swap the two drinks on the tray. Is it a new tray?", steps: ["Tea and coffee is the same tray as coffee and tea, so the order doesn’t matter.", "Line 1 counts each pair twice. It should be $\\frac{5 \\cdot 4}{2} = 10$.", "Lines 2 and 3 use the right method: $10 \\cdot 3 = 30$ trays."], slips: [
      s([1, 60], "[1, 5*4*3]", "The line is right, but 60 is the helper’s result. In line 1, each pair of drinks is counted twice."),
      s([1, 13], "[1, math.comb(5,2)+3]", "You repaired line 1. But each of the 10 pairs can go with each snack, so multiply by 3, as the helper did."),
      s([3, 23], "[3, 5*4+3]", "Multiplying in line 3 is right, because each pair of drinks can have any of the snacks. Look at the drinks again."),
      s([1, 75], "[1, 5*5*3]", "The line is right, but $5 \\cdot 5$ allows the same drink twice. The drinks are different, and their order doesn’t matter."),
    ] },
    { id: "ct-cables", title: "Back from the pairs", level: "Moderate", ask: "In an office, every computer is connected to every other one by its own cable. There are 21 cables. How many computers are there?", fields: [{ label: "Computers", answer: 7 }], by: "[(1+math.sqrt(1+8*21))/2]", hint: "Each cable is a pair. Which formula counts the pairs among $n$ things? Then try some numbers.", steps: ["A cable is a pair of computers, and there are $\\frac{n(n-1)}{2}$ pairs.", "So $n(n - 1) = 2 \\cdot 21 = 42$.", "Two neighbors with the product 42 are 7 and 6. The larger one is $n = 7$."], slips: [
      s([6], "[(1+math.sqrt(1+8*21))/2-1]", "Each computer has 6 cables, one to each of the others. Count the computer itself too."),
      s([42], "[2*21]", "42 is $n(n - 1)$, the number of cable ends. You still have to find $n$: which two neighbors have this product?"),
      s([10.5], "[21/2]", "That would be right if each computer had only one cable. Here, each one is connected to all the others."),
      s([21], "[21]", "21 computers would need far more cables: $\\frac{21 \\cdot 20}{2} = 210$. Set the formula for pairs equal to 21."),
    ] },
    { id: "ct-staff", title: "A manager and two helpers", level: "Hard", ask: "6 people apply. You choose 1 manager and 2 helpers. The two helpers do the same work, and nobody has two jobs. How many ways are there?", fields: [{ answer: 60 }], by: "[6*math.comb(5,2)]", hint: "Choose the manager first. Does the order matter for the two helpers?", steps: ["6 people can be the manager.", "Of the other 5, choose 2 without an order: $\\frac{5 \\cdot 4}{2} = 10$.", "The two choices follow each other: $6 \\cdot 10 = 60$."], slips: [
      s([120], "[6*5*4]", "You treated the two helpers as different jobs. If they swap, nothing changes, so divide by 2."),
      s([20], "[math.comb(6,3)]", "That counts teams of three equal people. In each team, any of the 3 could be the manager."),
      s([90], "[6*math.comb(6,2)]", "You chose the helpers from all 6 people. The manager is already taken, so 5 are left."),
      s([16], "[6+math.comb(5,2)]", "Both parts are right, but they follow each other. Each of the 6 managers can have any of the 10 pairs, so multiply."),
    ] },
    { id: "ct-apart", title: "Two who should not meet", level: "Hard", ask: "3 of 6 helpers work tomorrow, and all do the same work. Dev and Esha are two of the six. They quarrel, so they must not both be in the team. How many teams are possible?", fields: [{ label: "Teams", answer: 16 }], by: "[math.comb(6,3)-4]", hint: "It is easier to count the teams that are not allowed. Who can be the third person in them?", steps: ["Without the quarrel, there are $\\frac{6 \\cdot 5 \\cdot 4}{3 \\cdot 2 \\cdot 1} = 20$ teams.", "In a team that is not allowed, Dev and Esha are both in, and one of the other 4 joins them. That makes 4 teams.", "So $20 - 4 = 16$ teams are possible."], slips: [
      s([20], "[math.comb(6,3)]", "That is the number of all teams. Some of them contain both Dev and Esha, so take those away."),
      s([4], "[6-2]", "These are the teams with both Dev and Esha, the ones that are not allowed. Take them away from all the teams."),
      s([10], "[math.comb(6,3)-math.comb(5,2)]", "You took away every team with Dev. But Dev may work, as long as Esha doesn’t. Only the teams with both are not allowed."),
      s([96], "[math.perm(6,3)-4*6]", "You counted each team in all its orders. All the helpers do the same work, so divide by $3! = 6$."),
    ] },
  ],
  "derivatives/rate": [
    { id: "dr-cart", title: "From 2 to 6 seconds", level: "Easy", ask: "The cart is $s(t) = t^2$ meters away after $t$ seconds. What is its average speed between 2 and 6 seconds? And what is its exact speed at 2 seconds? For that one, use $\\frac{(2+h)^2 - 2^2}{h} = 4 + h$.", fields: [{ label: "Average speed", answer: 8 }, { label: "Speed at 2 seconds", answer: 4 }], by: "[(6**2-2**2)/(6-2), 2*2]", hint: "For the average, compare two moments. For the exact speed, let $h$ become smaller and smaller.", steps: ["From 2 to 6 seconds, the cart goes from 4 to 36 meters. That is 32 meters in 4 seconds.", "The average speed is $\\frac{32}{4} = 8$ meters per second.", "For the exact speed, $4 + h$ approaches 4 when $h$ approaches 0."], slips: [
      s([6, 2], "[36/6, 4/2]", "You divided the distance by the time, both counted from the start. Use only what happened between the two moments: 32 meters in 4 seconds."),
      s([32, 4], "[36-4, 4]", "32 meters is the way between the two moments. For the speed, divide it by the 4 seconds."),
      s([20, 4], "[(36+4)/2, 4]", "You took the middle of the two positions. A speed is a change of the distance, divided by a change of the time."),
      s([8, 0], "[8, 0]", "The average is right. When $h$ approaches 0, only the $h$ disappears from $4 + h$. The 4 stays."),
    ] },
  ],
  "derivatives/function": [
    { id: "dr-trip", title: "Read the trip", level: "Easy", ask: "For the trip with the forgotten milk, the derivative is $d'(t) = 30t^2 - 180t + 240$. What is the slope at minute 1, and what is it at minute 3?", fields: [{ label: "At minute 1", answer: 90 }, { label: "At minute 3", answer: -30 }], by: "[30*1-180*1+240, 30*9-180*3+240]", hint: "Put the minute into $d'$, and not into $d$. Square first, then multiply by 30.", steps: ["At minute 1: $30 - 180 + 240 = 90$. The cart drives away.", "At minute 3: $30 \\cdot 9 = 270$, and $270 - 540 + 240 = -30$.", "The minus means that the cart is on its way back, at 30 meters a minute."], slips: [
      s([160, 180], "[10-90+240, 10*27-90*9+240*3]", "These are the distances, $d(1)$ and $d(3)$. The slope comes from $d'$. Where the cart is and how fast it goes are two different things."),
      s([90, 30], "[90, abs(270-540+240)]", "The sizes are right. At minute 3, the result is negative, and the minus matters: the cart is coming back."),
      s([-150, -270], "[30-180, 270-540]", "You lost the 240 at the end. It belongs to the slope at every moment."),
      s([960, 7800], "[30**2-180+240, (30*3)**2-180*3+240]", "You squared the 30 as well. In $30t^2$, only the $t$ is squared."),
    ] },
  ],
  "derivatives/rules": [
    { id: "dr-rules", title: "Part by part", level: "Easy", ask: "Take the derivative of $f(x) = 2x^3 + 5x + 7$. What is the slope at $x = 1$, and what is it at $x = 2$?", fields: [{ label: "$f'(1)$", answer: 11 }, { label: "$f'(2)$", answer: 29 }], by: "[6*1**2+5, 6*2**2+5]", hint: "There are three parts. What is the slope of $5x$, and what is the slope of a constant?", steps: ["$2x^3$ becomes $2 \\cdot 3x^2 = 6x^2$, $5x$ becomes 5, and 7 becomes 0.", "So $f'(x) = 6x^2 + 5$, and $f'(1) = 6 + 5 = 11$.", "At 2: $6 \\cdot 4 + 5 = 29$."], slips: [
      s([14, 33], "[2+5+7, 16+10+7]", "These are $f(1)$ and $f(2)$, the heights of the curve. Take the derivative first, then put in the numbers."),
      s([18, 36], "[6+5+7, 24+5+7]", "You kept the 7. A constant only moves the curve up. It doesn’t change how steep it is, so its derivative is 0."),
      s([6, 24], "[6*1, 6*4]", "The derivative of $5x$ is missing. $x$ is $x^1$, and it becomes $x^0 = 1$, not 0. So $5x$ becomes 5."),
      s([11, 34], "[6+5*1, 24+5*2]", "You kept the $x$ in $5x$. A line has the same slope everywhere, so its derivative is 5. At $x = 1$ this mistake doesn’t show."),
    ] },
  ],
  "derivatives/lowest": [
    { id: "dr-price", title: "The best price for masala chai", level: "Moderate", ask: "For masala chai, the profit at a price of $p$ rupees is $P(p) = -3p^2 + 120p - 900$. Which price earns the most, and how much is it?", fields: [{ label: "Best price", answer: 20 }, { label: "Profit", answer: 300 }], by: "[120/6, -3*20**2+120*20-900]", hint: "At the top, the slope is 0. For the profit, go back to $P$.", steps: ["The derivative is $P'(p) = -6p + 120$.", "It is 0 at $p = \\frac{120}{6} = 20$ rupees.", "The profit there: $-3 \\cdot 400 + 2400 - 900 = 300$ rupees."], slips: [
      s([20, 0], "[20, -6*20+120]", "The price is right. You put it into the derivative, which is 0 at the top. For the profit, put it into $P$."),
      s([40, -900], "[120/3, -3*40**2+120*40-900]", "$-3p^2$ becomes $-6p$. You lost the 2 that comes down from the power. The negative profit is a sign that something is wrong."),
      s([30, 0], "[30, -3*30**2+120*30-900]", "At 30 rupees, the profit $P$ itself is 0. You need the point where its slope $P'$ is 0."),
      s([20, 2100], "[20, -3*400+2400+900]", "The price is right. In the profit, the 900 is subtracted: $-1200 + 2400 - 900$."),
    ] },
  ],
  "derivatives/check": [
    { id: "dr-cooling", title: "How fast does it cool?", level: "Easy", ask: "2 minutes after it was poured, a cup of tea has 70 degrees. After 7 minutes, it has 45 degrees. What is the average rate of change between these moments, in degrees per minute?", fields: [{ label: "Degrees per minute", answer: -5 }], by: "[(45-70)/(7-2)]", hint: "Take the change of the temperature, later minus earlier. How long did it take?", steps: ["The temperature changes by $45 - 70 = -25$ degrees.", "This takes $7 - 2 = 5$ minutes.", "The rate is $\\frac{-25}{5} = -5$ degrees per minute. The minus says that the tea becomes colder."], slips: [
      s([5], "[(70-45)/(7-2)]", "The size is right. But take the later value minus the earlier one. The temperature falls, so the rate is negative."),
      s([-25], "[45-70]", "That is the whole change. For a rate, divide it by the minutes that it took."),
      s([-0.2], "[(7-2)/(45-70)]", "Your fraction is upside down. Degrees per minute means that the degrees go on top."),
      s([-3.571], "[(45-70)/7]", "The change of 25 degrees happened between minute 2 and minute 7. That is 5 minutes, and not 7."),
    ] },
    { id: "dr-soon", title: "Half a minute later", level: "Easy", ask: "At minute 4, a cart is 320 meters away, and its derivative is 40 meters per minute. About how far away is it half a minute later?", fields: [{ label: "Meters", answer: 340 }], by: "[320+40*0.5]", hint: "For a short time, act as if the speed stayed the same.", steps: ["The derivative says: 40 meters more for each minute.", "In half a minute, that is $40 \\cdot 0.5 = 20$ meters.", "So the cart is about $320 + 20 = 340$ meters away. This works only for a small step, because the speed can change."], slips: [
      s([360], "[320+40]", "You added the way of a whole minute. Only half a minute passes, so multiply 40 by 0.5."),
      s([400], "[320+40/0.5]", "You divided by the time. Speed times time gives the way."),
      s([300], "[320-40*0.5]", "The derivative is positive, so the cart is driving away. Add the 20 meters."),
      s([320.5], "[320+0.5]", "You added the time to the distance. First turn the time into meters with the speed."),
    ] },
    { id: "dr-queue", title: "The line in front of the stand", level: "Easy", ask: "$g(t)$ is the number of people waiting $t$ minutes after the opening. Its derivative is $g'(t) = 12 - 3t$. At which minute is the line longest? And how fast does it change at minute 6?", fields: [{ label: "Longest at minute", answer: 4 }, { label: "Slope at minute 6", answer: -6 }], by: "[12/3, 12-3*6]", hint: "While people keep joining, the slope is positive. What is it at the moment when the line stops growing?", steps: ["At the top, the slope is 0: $12 - 3t = 0$, so $t = 4$.", "Before that, the slope is positive, and after it negative. So it is a maximum.", "At minute 6: $12 - 18 = -6$. The line becomes shorter, by 6 people a minute."], slips: [
      s([4, 6], "[12/3, abs(12-3*6)]", "The first is right. At minute 6 the slope is $12 - 18$, which is below 0. The line becomes shorter, and the minus says so."),
      s([0, -6], "[0, 12-3*6]", "The second is right. At minute 0, the slope is largest, so the line grows fastest. It is longest when it stops growing."),
      s([4, 30], "[12/3, 12+3*6]", "The first is right. In the second, the minus got lost: subtract $3 \\cdot 6$ from 12."),
      s([4, -3], "[12/3, -3]", "The first is right. $-3$ says how the slope itself changes each minute. For the slope at minute 6, put 6 into $g'$."),
    ] },
    { id: "dr-step", title: "One step downhill", level: "Moderate", ask: "An error is $L(w) = w^2 - 4w + 9$, and you are at $w = 5$. What is the slope there? And where are you after one step, $w - 0.1 \\cdot L'(w)$?", fields: [{ label: "Slope", answer: 6 }, { label: "New $w$", answer: 4.4 }], by: "[2*5-4, 5-0.1*(2*5-4)]", hint: "Take the derivative first. Then go against its sign.", steps: ["The derivative is $L'(w) = 2w - 4$.", "At 5, the slope is $10 - 4 = 6$. It is positive, so downhill is to the left.", "$5 - 0.1 \\cdot 6 = 4.4$. The bottom is at $w = 2$, and you are a little closer."], slips: [
      s([6, 5.6], "[6, 5+0.1*6]", "The slope is right, but you walked uphill. A positive slope means that it goes up to the right, so subtract."),
      s([14, 3.6], "[25-20+9, 5-0.1*14]", "14 is the error itself, $L(5)$. The step depends on the slope, $2w - 4$."),
      s([6, -1], "[6, 5-6]", "You left out the 0.1 and went the whole 6. That jumps right over the bottom at $w = 2$."),
      s([10, 4], "[2*5, 5-0.1*10]", "You have the slope of $w^2$. The part $-4w$ also has one: it is $-4$."),
    ] },
    { id: "dr-read", title: "Read the curve", level: "Moderate", ask: "The curve shows how far a cart is from the Station. What is its average speed from minute 0 to minute 2, in meters per minute? At which minute is the slope of the curve 0? And what is the average rate of change from minute 2 to minute 8?", fields: [{ label: "Minute 0 to 2", answer: 30 }, { label: "Slope 0 at minute", answer: 4 }, { label: "Minute 2 to 8", answer: -10 }], by: "[(70-10)/(2-0), 4, (10-70)/(8-2)]", hint: "Read the height of the curve at the three dots. Then divide the change of the height by the time.", steps: ["The dots are at 10, 70 and 10 meters.", "From 0 to 2: $\\frac{70 - 10}{2 - 0} = 30$ meters per minute.", "The slope is 0 at the top of the hill, at minute 4.", "From 2 to 8: $\\frac{10 - 70}{8 - 2} = -10$. The minus says that the cart comes back."], slips: [
      s([35, 4, -10], "[70/2, 4, (10-70)/6]", "The other two are right. At minute 0, the cart is already 10 meters away. So it goes $70 - 10$ meters in these 2 minutes."),
      s([60, 4, -60], "[70-10, 4, 10-70]", "The minute is right. The other two numbers are the changes in meters. Divide each by the time that passes."),
      s([30, 4, 10], "[30, 4, (70-10)/6]", "The first two are right. From minute 2 to minute 8, the curve ends lower than it began. So the rate has a minus."),
      s([30, 90, -10], "[30, 90, (10-70)/6]", "The two rates are right. 90 is the height of the curve at its top. The question asks for the minute, so read it below."),
      s([30, 4, -7.5], "[30, 4, (10-70)/8]", "The first two are right. From minute 2 to minute 8, only 6 minutes pass, and not 8."),
    ] },
    { id: "dr-factor", title: "The missing factor", level: "Moderate", ask: "You know that $f(x) = a x^2 + 4x + 1$, and that the slope of $f$ at $x = 3$ is 22. What is $a$?", fields: [{ label: "$a$", answer: 3 }], by: "[(22-4)/(2*3)]", hint: "Take the derivative with the letter $a$ in it. It is a factor like any other.", steps: ["The derivative is $f'(x) = 2ax + 4$. The factor $a$ stays, and the 1 disappears.", "At $x = 3$, it is $6a + 4$, and this must be 22.", "So $6a = 18$, and $a = 3$."], slips: [
      s([1], "[(22-4*3-1)/9]", "You set $f(3)$ equal to 22. But 22 is the slope, and not the height, so take the derivative first."),
      s([6], "[(22-4)/3]", "You used $ax$ as the derivative of $ax^2$. The 2 of the power comes down as a factor: $2ax$."),
      s([2.833], "[(22-4-1)/6]", "You kept the 1. It is a constant, so its derivative is 0."),
      s([3.667], "[22/6]", "You left out the 4. The part $4x$ has a slope too, and it is a piece of the 22."),
    ] },
    { id: "dr-cube", title: "A cube in your head", level: "Moderate", ask: "How large is $2.1^3$, about? Use $f(x) = x^3$. Work out its slope at $x = 2$. Then follow the tangent line from $x = 2$ to $x = 2.1$. Which value do you get there?", fields: [{ label: "Slope at 2", answer: 12 }, { label: "Value on the line", answer: 9.2 }], by: "[3*2**2, 2**3+3*2**2*0.1]", hint: "Start at the height $f(2)$. How much does the line climb on a step of 0.1?", steps: ["The derivative is $f'(x) = 3x^2$, so the slope at 2 is $3 \\cdot 4 = 12$.", "The line starts at $f(2) = 8$ and climbs $12 \\cdot 0.1 = 1.2$.", "So the value is $8 + 1.2 = 9.2$. The exact one is 9.261, so the line is close, and much faster by hand."], slips: [
      s([8, 8.8], "[2**3, 2**3+2**3*0.1]", "You used the height $f(2) = 8$ as the slope. The slope comes from the derivative, $3x^2$."),
      s([6, 8.6], "[3*2, 2**3+3*2*0.1]", "Your slope is $3x$. The power goes down by 1, from 3 to 2, so the derivative is $3x^2$."),
      s([12, 20], "[3*2**2, 2**3+3*2**2]", "The slope is right. But you went a whole step to the right. From 2 to 2.1, it is only 0.1."),
      s([12, 9.261], "[3*2**2, 2.1**3]", "The slope is right. 9.261 is the exact value on the curve. The question asks for the value on the tangent line."),
    ] },
    { id: "dr-turns", title: "A hill and a valley", level: "Moderate", ask: "The curve $f(x) = x^3 - 3x + 5$ has one hill and one valley. At which $x$ is the top of the hill, how high is it there, and at which $x$ is the bottom of the valley?", fields: [{ label: "Hill at $x$", answer: -1 }, { label: "Height of the hill", answer: 7 }, { label: "Valley at $x$", answer: 1 }], by: "[-math.sqrt(3/3), (-1)**3-3*(-1)+5, math.sqrt(3/3)]", hint: "The slope is 0 at two places. For each of them, look at the slope a little to the left and to the right.", steps: ["The derivative is $f'(x) = 3x^2 - 3$. It is 0 for $x^2 = 1$, so at $x = -1$ and $x = 1$.", "The slope is $f'(-2) = 9$, $f'(0) = -3$ and $f'(2) = 9$. Plus, then minus: the hill is at $-1$. Minus, then plus: the valley is at 1.", "The height of the hill is $f(-1) = -1 + 3 + 5 = 7$."], slips: [
      s([1, 3, -1], "[1, 1-3+5, -1]", "You found both places, but they are swapped. Between them, at $x = 0$, the slope is $-3$. So the curve falls from $-1$ to 1."),
      s([-1, 0, 1], "[-1, 3-3, 1]", "Both places are right. For the height, you put $-1$ into the derivative, which is 0 there. Put it into $f$."),
      s([-1, 9, 1], "[-1, 1+3+5, 1]", "Both places are right. In the height, $(-1)^3$ is $-1$, and not 1: three minus signs leave one."),
      s([-1, 1, 1], "[-1, -1-3+5, 1]", "Both places are right. In the height, $-3 \\cdot (-1)$ is $+3$, because two minus signs cancel out."),
    ] },
    { id: "dr-product", title: "A product", level: "Hard", ask: "Let $f(x) = (x^2 + 1)(x - 3)$. Use the product rule. What is $f'(2)$?", fields: [{ answer: 1 }], by: "[2*2*(2-3)+(2**2+1)*1]", hint: "Name the parts: $u = x^2 + 1$ and $v = x - 3$. Write down $u'$ and $v'$ before you put them together.", steps: ["$u = x^2 + 1$ and $u' = 2x$. $v = x - 3$ and $v' = 1$.", "$f'(x) = u'v + uv' = 2x(x - 3) + (x^2 + 1)$.", "At 2: $4 \\cdot (-1) + 5 = 1$."], slips: [
      s([4], "[2*2*1]", "You multiplied the two derivatives. Products don’t split like that. Each part changes while the other one stays: $u'v + uv'$."),
      s([-4], "[2*2*(2-3)]", "That is only $u'v$. The second half, $uv'$, is missing."),
      s([5], "[(2**2+1)*1]", "That is only $uv'$. The first half, $u'v$, is missing."),
      s([-5], "[(2**2+1)*(2-3)]", "That is $f(2)$, the height. The question asks for the slope."),
      s([9], "[2*2*(3-2)+(2**2+1)]", "Check the sign: at $x = 2$, $x - 3$ is $-1$, and not 1."),
    ] },
    { id: "dr-rope", title: "A yard for the tables", level: "Hard", ask: "You want to close off a rectangle for tables, with a wall on one side. A rope of 20 meters goes around the other three sides: out from the wall by $x$ meters, along, and back to the wall by $x$ meters. For which $x$ is the area largest, and how many square meters is it?", fields: [{ label: "$x$", answer: 5 }, { label: "Largest area", answer: 50 }], by: "[20/4, 5*(20-2*5)]", hint: "If two sides use $x$ meters each, how much rope is left for the third? Write the area as a function of $x$.", steps: ["The side along the wall has $20 - 2x$ meters, so the area is $A(x) = x(20 - 2x) = 20x - 2x^2$.", "The derivative is $A'(x) = 20 - 4x$. It is 0 at $x = 5$. Before that it is positive, after it negative, so this is the top.", "The other side is $20 - 10 = 10$ meters, and the area is $5 \\cdot 10 = 50$ square meters."], slips: [
      s([6.667, 44.444], "[20/3, (20/3)**2]", "You made the three sides equal. That looks fair, but it isn’t the largest area. Write the area as a function and look for the slope 0."),
      s([10, 0], "[20/2, 10*(20-2*10)]", "At $x = 10$, the whole rope goes out and back, and the area is 0. You need the point where the slope of the area is 0."),
      s([5, 75], "[5, 5*(20-5)]", "The 5 is right. But the rope goes out and also back, so 10 meters are used, and 10 are left for the long side."),
      s([5, 25], "[5, 5*5]", "The 5 is right. The other side isn’t 5 as well. It is what is left of the rope: $20 - 2 \\cdot 5$."),
    ] },
  ],
  "integrals/pieces": [
    { id: "in-readings", title: "Four readings", level: "Easy", ask: "Every 2 seconds, you read the speed of a cart: 3, 5, 6 and 4 meters per second. Act as if each speed lasted for its 2 seconds. How far did the cart go, in meters?", fields: [{ answer: 36 }], by: "[(3+5+6+4)*2]", hint: "Each reading is a rectangle. What is its width?", steps: ["Each piece is speed times time. The first is $3 \\cdot 2 = 6$ meters.", "The others are $5 \\cdot 2 = 10$, $6 \\cdot 2 = 12$ and $4 \\cdot 2 = 8$.", "Together: $6 + 10 + 12 + 8 = 36$ meters."], slips: [
      s([18], "[3+5+6+4]", "You added the speeds. Each of them lasted 2 seconds, so multiply by the width of the piece."),
      s([4.5], "[(3+5+6+4)/4]", "That is the mean speed. The cart drove at it for 8 seconds, so multiply by 8."),
      s([144], "[(3+5+6+4)*8]", "You multiplied each speed by the whole trip of 8 seconds. Each one lasted only 2."),
      s([12], "[6*2]", "That is only the piece with the highest speed. All four pieces count."),
    ] },
  ],
  "integrals/area": [
    { id: "in-reverse", title: "Forward and back", level: "Moderate", ask: "A cart drives forward at 5 meters per second for 6 seconds. Then it drives back at 2 meters per second for 4 seconds. What is the integral of its speed over the 10 seconds? And how many meters did the wheels roll in total?", fields: [{ label: "Integral", answer: 22 }, { label: "Meters rolled", answer: 38 }], by: "[5*6-2*4, 5*6+2*4]", hint: "Draw two rectangles, one above the axis and one below it.", steps: ["Forward: $5 \\cdot 6 = 30$ meters, above the axis.", "Back: $2 \\cdot 4 = 8$ meters, below the axis. The integral is $30 - 8 = 22$, the distance from the start.", "The wheels roll in both directions: $30 + 8 = 38$ meters."], slips: [
      s([38, 38], "[5*6+2*4, 5*6+2*4]", "The wheels are right. In the integral, driving back counts as negative, because that area lies below the axis."),
      s([38, 22], "[5*6+2*4, 5*6-2*4]", "The two are swapped. The integral says how far the cart is from its start, so the way back is subtracted."),
      s([22, 22], "[5*6-2*4, 5*6-2*4]", "The integral is right. The wheels also roll on the way back, so add both parts for the second number."),
      s([3, 7], "[5-2, 5+2]", "You used only the speeds. Multiply each one by its time to get meters."),
    ] },
  ],
  "integrals/undo": [
    { id: "in-exact", title: "Exact, without rectangles", level: "Moderate", ask: "What is $\\int_1^3 (3x^2 + 2) \\, dx$?", fields: [{ answer: 30 }], by: "[(3**3+2*3)-(1**3+2*1)]", hint: "Find an antiderivative for each part. Which function has the slope 2 everywhere?", steps: ["An antiderivative of $3x^2$ is $x^3$, and one of 2 is $2x$. So $F(x) = x^3 + 2x$.", "At the end: $F(3) = 27 + 6 = 33$. At the start: $F(1) = 1 + 2 = 3$.", "Subtract: $33 - 3 = 30$."], slips: [
      s([33], "[3**3+2*3]", "That is $F(3)$. The area starts at 1, and not at 0, so subtract $F(1)$."),
      s([26], "[(3**3+2)-(1**3+2)]", "You left the 2 as it is. The antiderivative of 2 is $2x$: a rectangle of height 2 grows with its width."),
      s([12], "[6*3-6*1]", "You took the derivative, $6x$. The integral goes the other way: the power goes up."),
      s([24], "[(3*9+2)-(3*1+2)]", "You put 3 and 1 into the function itself. That is how much its height changes. Find the antiderivative first."),
    ] },
  ],
  "integrals/check": [
    { id: "in-second", title: "The speed that nobody wrote down", level: "Easy", ask: "The cart drives at 3 meters per second for 4 seconds, and then at another steady speed for 6 seconds. In total, it goes 42 meters. What was the second speed, in meters per second?", fields: [{ label: "Second speed", answer: 5 }], by: "[(42-3*4)/6]", hint: "The 42 meters are the area of two rectangles. How large is the first one?", steps: ["The first rectangle: $3 \\cdot 4 = 12$ meters.", "For the second, $42 - 12 = 30$ meters are left.", "Its width is 6 seconds, so its height is $\\frac{30}{6} = 5$ meters per second."], slips: [
      s([7], "[42/6]", "You gave all 42 meters to the second part. The cart had already gone some of them in the first 4 seconds."),
      s([4.2], "[42/10]", "That is the mean speed of the whole trip. The first part was slower than that, so the second was faster."),
      s([30], "[42-3*4]", "30 meters is the way of the second part. Divide it by its 6 seconds to get the speed."),
      s([6.5], "[(42-3)/6]", "You subtracted the speed 3 from the meters. First turn it into a way: 3 meters per second, for 4 seconds."),
    ] },
    { id: "in-rain", title: "Rain on the roof", level: "Easy", ask: "It begins to rain. In the first 4 hours, the rain becomes stronger evenly, from 0 to 6 millimeters per hour. Then it stays at 6 for another 2 hours. How many millimeters of rain fall in these 6 hours?", fields: [{ label: "Millimeters", answer: 24 }], by: "[(0+6)/2*4+6*2]", hint: "Draw the strength of the rain over the time. Which two shapes lie under the line?", steps: ["For the first 4 hours, the mean height is $\\frac{0 + 6}{2} = 3$, so the area is $3 \\cdot 4 = 12$.", "Then comes a rectangle: $6 \\cdot 2 = 12$.", "Together, $12 + 12 = 24$ millimeters."], slips: [
      s([36], "[6*6]", "You let it rain with full strength from the beginning. In the first 4 hours, the rain only grows from 0 to 6, so its mean is 3."),
      s([12], "[(0+6)/2*4]", "12 is the area of only one of the two parts. Add the other one."),
      s([18], "[(0+6)/2*6]", "You used the mean of 0 and 6 for all 6 hours. It fits only the first 4. After that, the rain stays at 6."),
      s([9], "[(0+6)/2+6]", "You added the heights, 3 and 6. Multiply each one by its hours first."),
    ] },
    { id: "in-wait", title: "Waiting for the milk", level: "Easy", ask: "The milk comes at some time in the next 8 minutes, and each moment is equally likely. The density is a flat line from 0 to 8, with an area of 1. How high is it? And what is the probability that the milk comes between minute 2 and minute 5?", fields: [{ label: "Height", answer: 0.125 }, { label: "Probability", answer: 0.375 }], by: "[1/8, (5-2)/8]", hint: "The whole area is height times 8, and it must be 1.", steps: ["$\\text{height} \\cdot 8 = 1$, so the height is $\\frac{1}{8} = 0.125$.", "From minute 2 to 5, the width is 3.", "The area is $0.125 \\cdot 3 = 0.375$."], slips: [
      s([1, 3], "[1, 1*(5-2)]", "You took a height of 1. Then the whole area would be 8. All the probability together is 1, so divide it over the 8 minutes."),
      s([0.125, 0.625], "[1/8, 5/8]", "The height is right. You measured from 0 to 5. The range begins at minute 2, so its width is 3."),
      s([0.125, 0.125], "[1/8, 1/8]", "You gave the height again. A probability is an area, so multiply it by the width of 3 minutes."),
    ] },
    { id: "in-curve", title: "Area under three points", level: "Moderate", ask: "A curve goes in straight lines from $(0, 0)$ to $(0.2, 0.6)$ and on to $(1, 1)$. How large is the area under it, down to the horizontal axis?", fields: [{ answer: 0.7 }], by: "[(0+0.6)/2*0.2+(0.6+1)/2*0.8]", hint: "There are two pieces. For each one, take the mean of its two heights, times its width.", steps: ["The first piece has the width 0.2 and the mean height 0.3: $0.3 \\cdot 0.2 = 0.06$.", "The second has the width 0.8 and the mean height 0.8: $0.8 \\cdot 0.8 = 0.64$.", "Together: $0.06 + 0.64 = 0.7$. If this were the curve of a model, its AUC would be 0.7."], slips: [
      s([0.48], "[0*0.2+0.6*0.8]", "You used the left height of each piece. The curve climbs, so that is too little. Take the mean of left and right."),
      s([0.92], "[0.6*0.2+1*0.8]", "You used the right height of each piece. The curve climbs, so that is too much. Take the mean of left and right."),
      s([1.1], "[(0+0.6)/2+(0.6+1)/2]", "You added the mean heights, but the widths are missing. The first piece is much narrower than the second."),
      s([0.55], "[((0+0.6)/2+(0.6+1)/2)/2]", "You gave both pieces the same width. The first goes from 0 to 0.2, and the second from 0.2 to 1."),
    ] },
    { id: "in-read", title: "Read the speed", level: "Moderate", ask: "The graph shows the speed of a cart. Below 0, the cart drives back. How far from its start is it after 8 seconds? And how many meters have the wheels rolled by then?", fields: [{ label: "From the start", answer: 21 }, { label: "Meters rolled", answer: 27 }], by: "[2*6/2+2*6+2*6/2-2*3/2, 2*6/2+2*6+2*6/2+2*3/2]", hint: "The way is the area between the line and 0. Cut it into triangles and a rectangle, and count the part below 0 separately.", steps: ["From 0 to 2, a triangle: $\\frac{2 \\cdot 6}{2} = 6$. From 2 to 4, a rectangle: $2 \\cdot 6 = 12$. From 4 to 6, a triangle: 6.", "From 6 to 8, a triangle below 0: $\\frac{2 \\cdot 3}{2} = 3$ meters back.", "From the start: $6 + 12 + 6 - 3 = 21$ meters.", "Rolled: $6 + 12 + 6 + 3 = 27$ meters."], slips: [
      s([27, 21], "[24+3, 24-3]", "The two are swapped. The way back brings the cart closer to its start, so it is subtracted there."),
      s([24, 24], "[6+12+6, 6+12+6]", "You stopped at second 6. After that, the cart drives 3 meters back. That changes both answers."),
      s([21, 21], "[24-3, 24-3]", "The first is right. The wheels roll on the way back too, so add these 3 meters there."),
      s([27, 27], "[24+3, 24+3]", "The second is right. Below 0, the cart drives back, so this area counts as negative for the distance from the start."),
      s([30, 42], "[12+12+12-6, 12+12+12+6]", "You counted the triangles as whole rectangles. A triangle has only half of that area."),
    ] },
    { id: "in-between", title: "Too little, too much, exact", level: "Moderate", ask: "A cart has the speed $v(t) = 3t^2$ meters per second. Estimate its way in the first 2 seconds with two pieces of 1 second each: once with the speed at the start of each piece, and once with the speed at its end. Then work out the exact way.", fields: [{ label: "With the starts", answer: 3 }, { label: "With the ends", answer: 15 }, { label: "Exact", answer: 8 }], by: "[3*0**2+3*1**2, 3*1**2+3*2**2, 2**3-0**3]", hint: "You need the speeds at 0, 1 and 2 seconds. For the exact way, which function has the derivative $3t^2$?", steps: ["The speeds are $v(0) = 0$, $v(1) = 3$ and $v(2) = 12$.", "With the starts: $0 \\cdot 1 + 3 \\cdot 1 = 3$ meters. With the ends: $3 \\cdot 1 + 12 \\cdot 1 = 15$ meters.", "An antiderivative of $3t^2$ is $t^3$, so the exact way is $2^3 - 0^3 = 8$ meters. It lies between the two."], slips: [
      s([15, 3, 8], "[3*1**2+3*2**2, 3*0**2+3*1**2, 2**3]", "The first two are swapped. The cart becomes faster, so the speeds at the start of each piece are the smaller ones."),
      s([3, 15, 9], "[3, 15, (3+15)/2]", "The two estimates are right. Their mean is a better estimate, but it isn’t exact. Use an antiderivative of $3t^2$."),
      s([3, 15, 12], "[3, 15, 3*2**2-3*0**2]", "The two estimates are right. 12 is $v(2) - v(0)$, how much the speed grew. Find the antiderivative first, then put in 2 and 0."),
      s([3, 15, 24], "[3, 15, 3*2**3]", "The two estimates are right. In the exact way, divide by the new power: $3 \\cdot \\frac{t^3}{3} = t^3$."),
    ] },
    { id: "in-lines", title: "Find the wrong line", level: "Moderate", ask: "At second 0, a cart is already 10 meters away from the Station. It drives on with the speed $4t + 3$ meters per second. A helper asks how far from the Station it is after 3 seconds. Line 1: an antiderivative is $2t^2 + 3t$. Line 2: from 0 to 3, that gives $18 + 9 = 27$. Line 3: so the cart is 27 meters from the Station. In which line is the first mistake, and what is the right distance?", fields: [{ label: "First wrong line", answer: 3 }, { label: "Right distance", answer: 37 }], by: "[3, 10+2*3**2+3*3]", hint: "Check line 1 by taking the derivative. Then ask what the integral measures: a place, or a way?", steps: ["Line 1 is right, because the derivative of $2t^2 + 3t$ is $4t + 3$.", "Line 2 is right: $2 \\cdot 9 + 9 = 27$, and at second 0 the antiderivative is 0.", "But 27 meters is only the way during the 3 seconds. The cart started 10 meters away, so it is $10 + 27 = 37$ meters from the Station."], slips: [
      s([3, 27], "[3, 2*3**2+3*3]", "The line is right, but 27 is the helper’s result. It is the way of these 3 seconds. Where did the cart start?"),
      s([1, 37], "[1, 10+27]", "The distance is right. But line 1 is correct: the derivative of $2t^2$ is $4t$, and the derivative of $3t$ is 3."),
      s([2, 37], "[2, 10+27]", "The distance is right. But line 2 is correct: the integral from 0 to 3 is 27. The mistake is in what the helper says about this number."),
      s([3, 17], "[3, 27-10]", "The line is right. But the cart drives away from the Station, so its start of 10 meters is added."),
    ] },
    { id: "in-later", title: "More likely later", level: "Moderate", ask: "A guest arrives within the next 4 minutes, and later moments are more likely. The density is a line through zero, $p(x) = c \\cdot x$ for $x$ from 0 to 4. For which $c$ is the whole area 1? And what is the probability that the guest arrives in the first 2 minutes?", fields: [{ label: "$c$", answer: 0.125 }, { label: "Probability", answer: 0.25 }], by: "[1/(4**2/2), 2**2/2/(4**2/2)]", hint: "The area under the line is a triangle. How high is it at $x = 4$?", steps: ["At $x = 4$, the line has the height $4c$. The triangle has the area $\\frac{0 + 4c}{2} \\cdot 4 = 8c$.", "It must be 1, so $c = \\frac{1}{8} = 0.125$.", "Up to minute 2, the height goes from 0 to $0.25$, so the area is $\\frac{0.25}{2} \\cdot 2 = 0.25$. The first half of the time has only a quarter of the probability."], slips: [
      s([0.25, 0.5], "[1/4, 2/4]", "You used a flat line of height $\\frac{1}{4}$. Here the density climbs from 0, so the area is a triangle."),
      s([0.125, 0.5], "[1/8, 2/4]", "The $c$ is right. But half of the time isn’t half of the probability, because the line is lower at the beginning. Work out the small triangle."),
      s([0.0625, 0.125], "[1/16, 2/16]", "You took the area as $4 \\cdot 4c = 16c$. That is a rectangle. The triangle under the line has half of it."),
      s([0.125, 0.75], "[1/8, 1-1/4]", "The $c$ is right. 0.75 is the probability of the last 2 minutes. The question asks for the first 2."),
    ] },
    { id: "in-brake", title: "Until the gate", level: "Hard", ask: "A cart starts from rest, and its speed is $2t$ meters per second. After how many seconds has it gone 49 meters? In other words, for which $T$ is $\\int_0^T 2t \\, dt = 49$?", fields: [{ label: "$T$", answer: 7 }], by: "[math.sqrt(49)]", hint: "Write the integral with $T$ in it first. Then you have an equation.", steps: ["An antiderivative of $2t$ is $t^2$.", "So the way after $T$ seconds is $T^2 - 0^2 = T^2$.", "$T^2 = 49$ gives $T = 7$ seconds."], slips: [
      s([24.5], "[49/2]", "That is when the speed is 49. You need the moment at which the way is 49 meters, so integrate the speed first."),
      s([9.899], "[math.sqrt(2*49)]", "You used $\\frac{T^2}{2}$. That is the integral of $t$. The factor 2 in $2t$ cancels the 2 below."),
      s([2401], "[49**2]", "You put 49 in for $T$. But 49 is the way, which is the result, and $T$ is what you look for."),
      s([4.95], "[math.sqrt(49/2)]", "You left the factor 2 in front of $T^2$. The derivative of $2T^2$ is $4T$, and not $2T$. The antiderivative of $2t$ is $t^2$."),
    ] },
    { id: "in-turn", title: "It slows down and turns around", level: "Hard", ask: "A cart starts at the Station with the speed $v(t) = 6 - 2t$ meters per second. It becomes slower, stops for a moment, and drives back. How far from the Station is it after 5 seconds? And how many meters have the wheels rolled by then?", fields: [{ label: "From the Station", answer: 5 }, { label: "Meters rolled", answer: 13 }], by: "[6*5-5**2, (6*3-3**2)+((6*3-3**2)-(6*5-5**2))]", hint: "When is the speed 0? Work out the way before that moment and the way after it.", steps: ["An antiderivative is $F(t) = 6t - t^2$. After 5 seconds, $F(5) = 30 - 25 = 5$ meters. That is the distance from the Station.", "The speed is 0 at $6 - 2t = 0$, so at $t = 3$. There, the cart is $F(3) = 18 - 9 = 9$ meters away.", "It drives 9 meters forward and $9 - 5 = 4$ meters back, so the wheels roll $9 + 4 = 13$ meters."], slips: [
      s([5, 5], "[6*5-5**2, 6*5-5**2]", "The first is right. The integral counts the way back as negative. The wheels roll in both directions, so split the trip at the moment when the speed is 0."),
      s([5, 9], "[6*5-5**2, 6*3-3**2]", "The first is right. 9 meters is the way until the cart turns around. The way back is still missing."),
      s([13, 5], "[9+4, 9-4]", "The two are swapped. The way back brings the cart closer to the Station, so it is subtracted there."),
      s([-4, 6], "[6-2*5, 6]", "$-4$ is the speed after 5 seconds, and 6 is the speed at the start. For the way, integrate the speed first."),
    ] },
  ],
  "vectors/arrow": [
    { id: "ve-between", title: "From one stop to the next", level: "Easy", ask: "The cart drives from $(2, 7)$ to $(6, 4)$. Which vector is that, and how long is it?", fields: [{ label: "First component", answer: 4 }, { label: "Second component", answer: -3 }, { label: "Length", answer: 5 }], by: "[6-2, 4-7, math.hypot(6-2,4-7)]", hint: "Take the end minus the start, once for each component.", steps: ["Across: $6 - 2 = 4$. Up: $4 - 7 = -3$, so the cart drives down.", "The vector is $(4, -3)$. Check: $(2, 7) + (4, -3) = (6, 4)$.", "The length is $\\sqrt{16 + 9} = 5$."], slips: [
      s([-4, 3, 5], "[2-6, 7-4, 5]", "The length is right, but the arrow points back. Take the end minus the start, and not the other way round."),
      s([8, 11, 13.601], "[2+6, 7+4, math.hypot(8,11)]", "You added the two points. The way between them is their difference."),
      s([4, -3, 7], "[4, -3, 4+3]", "The vector is right. For its length, use Pythagoras: square both components, add them, and take the root."),
      s([4, -3, 25], "[4, -3, 4**2+3**2]", "The vector is right. You have the squared length, so the root is still missing."),
    ] },
  ],
  "vectors/add": [
    { id: "ve-walk", title: "Two errands", level: "Easy", ask: "The cart drives $u = (5, -2)$ and then $v = (-1, 5)$. What is $u + v$? And how far is the cart from its start, in a straight line?", fields: [{ label: "First component", answer: 4 }, { label: "Second component", answer: 3 }, { label: "Distance", answer: 5 }], by: "[5-1, -2+5, math.hypot(4,3)]", hint: "Add the components first. Then find the length of the result.", steps: ["The first components: $5 + (-1) = 4$. The second: $-2 + 5 = 3$.", "So $u + v = (4, 3)$.", "Its length is $\\sqrt{16 + 9} = 5$."], slips: [
      s([4, 3, 10.484], "[4, 3, math.hypot(5,-2)+math.hypot(-1,5)]", "The sum is right. For the distance, you added the lengths of both trips. That is how far the cart drove. The straight way back is shorter."),
      s([6, -7, 9.22], "[5+1, -2-5, math.hypot(6,-7)]", "That is $u - v$, the way between the two tips. One trip after the other means that you add."),
      s([4, 7, 8.062], "[4, 2+5, math.hypot(4,7)]", "The first component is right. In the second, the minus got lost: $-2 + 5 = 3$."),
      s([4, 3, 7], "[4, 3, 4+3]", "The sum is right. $4 + 3$ is the way around the corner. For the straight line, square, add, and take the root."),
    ] },
  ],
  "vectors/scale": [
    { id: "ve-unit", title: "Only the direction", level: "Easy", ask: "What is the unit vector in the direction of $(-6, 8)$?", fields: [{ label: "First component", answer: -0.6 }, { label: "Second component", answer: 0.8 }], by: "[-6/math.hypot(6,8), 8/math.hypot(6,8)]", hint: "How long is the vector? Divide both components by that number.", steps: ["The length is $\\sqrt{36 + 64} = \\sqrt{100} = 10$.", "Divide each component by 10: $(-0.6, 0.8)$.", "Check: $\\sqrt{0.36 + 0.64} = 1$."], slips: [
      s([0.6, 0.8], "[6/10, 8/10]", "The sizes are right, but the minus got lost. Now the arrow points to the right, and not to the left. The length is always positive, so the signs stay."),
      s([-0.429, 0.571], "[-6/14, 8/14]", "You divided by $6 + 8 = 14$. The length comes from Pythagoras, and it is 10."),
      s([-1, 1], "[-6/6, 8/8]", "You divided each component by its own size. That changes the direction. Divide both by the same number, the length."),
      s([-60, 80], "[-6*10, 8*10]", "You multiplied by the length, so the arrow became longer. To get a length of 1, divide by it."),
    ] },
  ],
  "vectors/rows": [
    { id: "ve-mean", title: "A typical day", level: "Easy", ask: "Three days of tea, masala chai and coffee: $(60, 20, 10)$, $(40, 30, 20)$ and $(50, 10, 30)$. What is their mean vector?", fields: [{ label: "Tea", answer: 50 }, { label: "Masala chai", answer: 20 }, { label: "Coffee", answer: 20 }], by: "[(60+40+50)/3, (20+30+10)/3, (10+20+30)/3]", hint: "Add the three vectors first, tea to tea and coffee to coffee.", steps: ["The sum is $(150, 60, 60)$.", "There are 3 days, so scale it by $\\frac{1}{3}$.", "The mean is $(50, 20, 20)$. That is the typical day."], slips: [
      s([150, 60, 60], "[60+40+50, 20+30+10, 10+20+30]", "That is the sum of the three days. For the mean, divide by 3."),
      s([30, 30, 30], "[(60+20+10)/3, (40+30+20)/3, (50+10+30)/3]", "You took the mean of each day, across the drinks. The mean vector keeps the drinks apart: all the tea, then all the masala chai, then all the coffee."),
      s([75, 30, 30], "[150/2, 60/2, 60/2]", "You divided by 2. There are three days."),
    ] },
  ],
  "vectors/check": [
    { id: "ve-start", title: "Where did it start?", level: "Easy", ask: "The cart drove the vector $(-3, 5)$ and arrived at $(4, 1)$. At which point did it start?", fields: [{ label: "$x$", answer: 7 }, { label: "$y$", answer: -4 }], by: "[4-(-3), 1-5]", hint: "Start plus vector gives the end. Which of the three do you look for?", steps: ["The start plus $(-3, 5)$ is $(4, 1)$. So take the vector away from the end.", "Across: $4 - (-3) = 7$. Up: $1 - 5 = -4$.", "The start is $(7, -4)$. Check: $(7, -4) + (-3, 5) = (4, 1)$."], slips: [
      s([1, 6], "[4-3, 1+5]", "You added the vector to the end. That is where the cart would be if it drove the same way once more."),
      s([-7, 4], "[-3-4, 5-1]", "You took the end away from the vector. It is the other way round: the end minus the vector is the start."),
      s([1, -4], "[4-3, 1-5]", "The second number is right. In the first, you subtract $-3$, and that is the same as adding 3."),
    ] },
    { id: "ve-home", title: "The way home", level: "Easy", ask: "From the Station, the cart drives $(4, 1)$ and then $(-6, 3)$. Which third vector brings it straight back to the Station?", fields: [{ label: "First component", answer: 2 }, { label: "Second component", answer: -4 }], by: "[-(4-6), -(1+3)]", hint: "Where is the cart after two trips? All three vectors together must give $(0, 0)$.", steps: ["After two trips, the cart is at $(4, 1) + (-6, 3) = (-2, 4)$.", "The way back is the same arrow, turned around: $-1 \\cdot (-2, 4) = (2, -4)$.", "Check: $(4, 1) + (-6, 3) + (2, -4) = (0, 0)$."], slips: [
      s([-2, 4], "[4-6, 1+3]", "That is where the cart is after two trips. The way home goes in the opposite direction."),
      s([10, -2], "[4+6, 1-3]", "You subtracted the second trip from the first. The cart drives one after the other, so add them. Then turn the result around."),
      s([2, 4], "[-(4-6), 1+3]", "The first component is right. If the arrow turns around, both components change their signs."),
      s([6, -3], "[6, -3]", "That undoes only the second trip, and the cart is at $(4, 1)$ again. It wants to go back to the Station."),
    ] },
    { id: "ve-alike", title: "How different were they?", level: "Easy", ask: "Two days have four numbers each: $(50, 20, 10, 4)$ and $(52, 24, 14, 4)$. What is the length of their difference?", fields: [{ answer: 6 }], by: "[math.dist((50,20,10,4),(52,24,14,4))]", hint: "Subtract component by component. Then use the length formula with four squares.", steps: ["The difference is $(2, 4, 4, 0)$.", "Square and add: $4 + 16 + 16 + 0 = 36$.", "The length is $\\sqrt{36} = 6$."], slips: [
      s([10], "[2+4+4+0]", "You added the differences. For a length, square them first, and take the root at the end."),
      s([36], "[4+16+16+0]", "That is the squared length. Take the root."),
      s([3.162], "[math.sqrt(2+4+4)]", "You added the differences without squaring them."),
      s([4.472], "[math.sqrt(4+16)]", "You used only the first two numbers. All four count."),
    ] },
    { id: "ve-step", title: "A step with two weights", level: "Moderate", ask: "A model has two weights, $w = (2, -1)$. The slopes of its error are $g = (3, -4)$, one for each weight. What is $w - 0.1 \\cdot g$?", fields: [{ label: "First weight", answer: 1.7 }, { label: "Second weight", answer: -0.6 }], by: "[2-0.1*3, -1-0.1*(-4)]", hint: "Scale $g$ first. Then subtract, and watch the two minus signs in the second component.", steps: ["Scale: $0.1 \\cdot (3, -4) = (0.3, -0.4)$.", "First component: $2 - 0.3 = 1.7$.", "Second component: $-1 - (-0.4) = -0.6$. That was one step of gradient descent."], slips: [
      s([2.3, -1.4], "[2+0.1*3, -1+0.1*(-4)]", "You added. That goes uphill, and the error grows. Subtract the scaled slopes."),
      s([1.7, -1.4], "[2-0.1*3, -1-0.1*4]", "The first is right. In the second, you subtract a negative number, which makes the result larger: $-1 + 0.4$."),
      s([-1, 3], "[2-3, -1+4]", "You left out the 0.1 and took the whole step. Scale $g$ first."),
      s([-0.1, 0.3], "[0.1*(2-3), 0.1*(-1+4)]", "You scaled everything, the weights too. The 0.1 belongs only to $g$."),
    ] },
    { id: "ve-line", title: "On the same line", level: "Moderate", ask: "The vector $(-6, k)$ is a multiple of $(2, -5)$, so $(-6, k) = c \\cdot (2, -5)$. What are $c$ and $k$?", fields: [{ label: "$c$", answer: -3 }, { label: "$k$", answer: 15 }], by: "[-6/2, -6/2*-5]", hint: "The first components are both known. What do you multiply 2 by to get −6?", steps: ["From the first components: $c \\cdot 2 = -6$, so $c = -3$.", "The same $c$ belongs to the second component: $k = -3 \\cdot (-5) = 15$.", "So $(-6, 15)$ is 3 times as long as $(2, -5)$ and points in the opposite direction."], slips: [
      s([-3, -15], "[-6/2, -15]", "The $c$ is right. In the second component, minus times minus is plus: $-3 \\cdot (-5)$."),
      s([3, -15], "[6/2, 3*-5]", "With $c = 3$, the first component would be 6, and not −6. The arrow has to turn around, so $c$ is negative."),
      s([-8, -13], "[-6-2, -5+(-6-2)]", "You looked for a number to add. A multiple keeps the line of the arrow. Adding the same number to both components doesn’t."),
      s([-0.333, 1.667], "[2/-6, 2/-6*-5]", "Your $c$ is upside down. It leads from 2 to −6, so divide −6 by 2."),
    ] },
    { id: "ve-fifteen", title: "Fifteen steps that way", level: "Moderate", ask: "A sign shows the direction $(3, -4)$. The driver should go exactly 15 steps in this direction, in a straight line. Which vector is that?", fields: [{ label: "First component", answer: 9 }, { label: "Second component", answer: -12 }], by: "[15*3/math.hypot(3,-4), 15*-4/math.hypot(3,-4)]", hint: "How long is the arrow on the sign? How many times does it fit into 15?", steps: ["The arrow on the sign has the length $\\sqrt{9 + 16} = 5$.", "15 steps are 3 times as long, so scale the arrow by $\\frac{15}{5} = 3$.", "$3 \\cdot (3, -4) = (9, -12)$. Check: $\\sqrt{81 + 144} = \\sqrt{225} = 15$."], slips: [
      s([45, -60], "[15*3, 15*-4]", "You scaled the arrow by 15. But it is already 5 steps long, so now it has 75. Divide by its length first."),
      s([0.6, -0.8], "[3/5, -4/5]", "That is the unit vector, with a length of 1. The direction is right. Now scale it by 15."),
      s([9, 12], "[15*3/5, 15*4/5]", "The sizes are right, but the minus got lost. Now the arrow points up, and the sign points down."),
      s([6.429, -8.571], "[15*3/7, 15*-4/7]", "You divided by $3 + 4 = 7$. The length of an arrow comes from Pythagoras, and here it is 5."),
    ] },
    { id: "ve-center", title: "Which group, and where to?", level: "Moderate", ask: "Two groups of customers are marked on the map. The center of group A is $(2, 3)$, the mean of its two members $(1, 4)$ and $(3, 2)$. The center of group B is $(8, 5)$. A new customer at $(5, 0)$ joins the group with the nearer center. How far is that center? And where is the center of this group afterward, the mean of all its members?", fields: [{ label: "Distance", answer: 4.243 }, { label: "New center, $x$", answer: 3 }, { label: "New center, $y$", answer: 2 }], by: "[min(math.dist((5,0),(2,3)), math.dist((5,0),(8,5))), (1+3+5)/3, (4+2+0)/3]", hint: "Compare the two distances first. Then take the mean of three points, one component after the other.", steps: ["To A: $\\sqrt{3^2 + 3^2} = \\sqrt{18} \\approx 4.24$. To B: $\\sqrt{3^2 + 5^2} = \\sqrt{34} \\approx 5.83$. So A is nearer.", "Group A now has three members, and their sum is $(1 + 3 + 5, \\; 4 + 2 + 0) = (9, 6)$.", "The mean is $\\frac{1}{3} \\cdot (9, 6) = (3, 2)$. The method k-means repeats these two steps until nothing changes."], slips: [
      s([4.243, 3.5, 1.5], "[math.dist((5,0),(2,3)), (2+5)/2, (3+0)/2]", "The distance is right. But you took the middle between the old center and the new customer. The old center stands for two members, so take the mean of all three."),
      s([4.243, 9, 6], "[math.dist((5,0),(2,3)), 1+3+5, 4+2+0]", "The distance is right. $(9, 6)$ is the sum of the three members. Divide it by 3."),
      s([6, 3, 2], "[3+3, 3, 2]", "The new center is right. For the distance, you added the way across and the way up. Square, add, and take the root."),
      s([5.831, 6.5, 2.5], "[math.dist((5,0),(8,5)), (8+5)/2, (5+0)/2]", "You sent the customer to group B. Its center is about 5.83 away, and the center of A is nearer."),
    ] },
    { id: "ve-streets", title: "Two streets again", level: "Hard", ask: "One street moves the cart by $a = (2, 1)$, the other by $b = (1, -1)$. How often must it drive each one to reach $(7, 2)$? In other words, find $s$ and $t$ with $s \\cdot a + t \\cdot b = (7, 2)$.", fields: [{ label: "$s$", answer: 3 }, { label: "$t$", answer: 1 }], by: "[(7+2)/3, 7-2*(7+2)/3]", hint: "Each component gives one equation: $2s + t = 7$ and $s - t = 2$. What happens if you add them?", steps: ["The first components give $2s + t = 7$, and the second give $s - t = 2$.", "Add both equations: $3s = 9$, so $s = 3$.", "Then $3 - t = 2$ gives $t = 1$. Check: $(6, 3) + (1, -1) = (7, 2)$."], slips: [
      s([1, 3], "[1, 3]", "The two numbers are swapped. $s$ belongs to $a = (2, 1)$. Put them in to see where you arrive."),
      s([2, 3], "[2, 7-2*2]", "That gives 7 in the first component, but −1 in the second. Both have to fit at the same time."),
      s([4, 2], "[4, 4-2]", "That gives 2 in the second component, but 10 in the first. Both have to fit at the same time."),
      s([3.5, -2], "[7/2, 2/-1]", "You looked at each street alone. But both streets change both components, so the two equations belong together."),
    ] },
    { id: "ve-wind", title: "A drone in the wind", level: "Hard", ask: "Each minute, the wind pushes a drone by $(-2, 1)$. The drone also flies by its own vector $v$ each minute, and the two add up. After 4 minutes, it should have moved by $(12, 16)$ in total. What is $v$, and how long is it? Two decimals are enough.", fields: [{ label: "First component", answer: 5 }, { label: "Second component", answer: 3 }, { label: "Length", answer: 5.831 }], by: "[12/4+2, 16/4-1, math.hypot(12/4+2, 16/4-1)]", hint: "Which movement must come out in one minute, wind included?", steps: ["In 4 minutes $(12, 16)$, so in one minute $\\frac{1}{4} \\cdot (12, 16) = (3, 4)$.", "This is $v$ plus the wind, so $v = (3, 4) - (-2, 1) = (5, 3)$.", "The length is $\\sqrt{25 + 9} = \\sqrt{34} \\approx 5.83$. Check: $4 \\cdot \\left((5, 3) + (-2, 1)\\right) = (12, 16)$."], slips: [
      s([3, 4, 5], "[12/4, 16/4, math.hypot(3,4)]", "That is the movement of one minute with the wind. The wind does a part of it, so take it away to get the drone’s own vector."),
      s([1, 5, 5.099], "[12/4-2, 16/4+1, math.hypot(1,5)]", "You added the wind once more. The drone and the wind together give $(3, 4)$, so subtract the wind."),
      s([3.5, 3.75, 5.13], "[(12+2)/4, (16-1)/4, math.hypot(3.5,3.75)]", "You took the wind away only once. It pushes in each of the 4 minutes."),
      s([5, 3, 8], "[5, 3, 5+3]", "The vector is right. For its length, square both components, add them, and take the root."),
    ] },
  ],
  "matrices/table": [
    { id: "ma-turn", title: "Turn the table", level: "Easy", ask: "Let $A = \\begin{pmatrix} 1 & 7 & 2 \\\\ 3 & 5 & 4 \\end{pmatrix}$. How many rows and columns does $A^T$ have? And which number is in its row 2, column 1?", fields: [{ label: "Rows", answer: 3 }, { label: "Columns", answer: 2 }, { label: "Row 2, column 1", answer: 7 }], by: "[len(list(zip(*[[1,7,2],[3,5,4]]))), len(list(zip(*[[1,7,2],[3,5,4]]))[0]), list(zip(*[[1,7,2],[3,5,4]]))[1][0]]", hint: "Write $A^T$ down: the first row of $A$ becomes the first column.", steps: ["$A$ has 2 rows and 3 columns, so $A^T$ has 3 rows and 2 columns.", "The first row of $A$, 1, 7, 2, becomes the first column of $A^T$.", "Its second number is 7, so 7 is in row 2, column 1."], slips: [
      s([2, 3, 3], "[2, 3, [[1,7,2],[3,5,4]][1][0]]", "You described $A$ itself. In $A^T$, the rows have become columns."),
      s([3, 2, 3], "[3, 2, [[1,7,2],[3,5,4]][1][0]]", "The shape is right. But you read the 3 from row 2, column 1 of $A$. In $A^T$, that place holds what was in row 1, column 2."),
      s([2, 3, 7], "[2, 3, 7]", "The number is right. For the shape, say the rows first: the three columns of $A$ are now three rows."),
    ] },
  ],
  "matrices/product": [
    { id: "ma-bills", title: "Two bills at once", level: "Easy", ask: "Table 1 orders 4 teas and 2 coffees, and table 2 orders 1 tea and 3 coffees. Tea costs 15 and coffee 25. Work out $\\begin{pmatrix} 4 & 2 \\\\ 1 & 3 \\end{pmatrix} \\begin{pmatrix} 15 \\\\ 25 \\end{pmatrix}$.", fields: [{ label: "Table 1", answer: 110 }, { label: "Table 2", answer: 90 }], by: "[4*15+2*25, 1*15+3*25]", hint: "Each row is a table. Go along the row and down the prices at the same time.", steps: ["Table 1 is the first row: $4 \\cdot 15 + 2 \\cdot 25 = 60 + 50 = 110$.", "Table 2 is the second row: $1 \\cdot 15 + 3 \\cdot 25 = 15 + 75 = 90$.", "The shapes: $(2 \\times 2)(2 \\times 1)$ gives $2 \\times 1$, one bill for each table."], slips: [
      s([85, 105], "[4*15+1*25, 2*15+3*25]", "You went down the columns of the left matrix. A column holds one drink for both tables. Take the rows, because each row is one table."),
      s([60, 75], "[4*15, 3*25]", "You multiplied only two pairs. Each table ordered both drinks, so each bill has two products."),
      s([240, 160], "[(4+2)*(15+25), (1+3)*(15+25)]", "You added first and multiplied afterward. Multiply each number of cups by its own price, then add."),
    ] },
  ],
  "matrices/determinant": [
    { id: "ma-area", title: "Twice the matrix", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 2 & -3 \\\\ 4 & 1 \\end{pmatrix}$. What are $\\det A$ and $\\det(2A)$?", fields: [{ label: "$\\det A$", answer: 14 }, { label: "$\\det(2A)$", answer: 56 }], by: "[2*1-(-3)*4, 4*2-(-6)*8]", hint: "Watch the minus in $-3$. For the second, write down $2A$ first.", steps: ["$\\det A = 2 \\cdot 1 - (-3) \\cdot 4 = 2 + 12 = 14$.", "$2A = \\begin{pmatrix} 4 & -6 \\\\ 8 & 2 \\end{pmatrix}$, with $\\det(2A) = 8 + 48 = 56$.", "That is 4 times as much. Both sides of the area doubled, so the area is $2 \\cdot 2$ times as large."], slips: [
      s([14, 28], "[14, 2*14]", "The first is right. In $2A$, both arrows are twice as long, so the area is 4 times as large, and not twice."),
      s([-10, -40], "[2*1+(-3)*4, 4*2+(-6)*8]", "You added the second product. The formula is $ad - bc$, and minus a negative number becomes plus: $2 + 12$."),
      s([-14, -56], "[(-3)*4-2*1, (-6)*8-4*2]", "The size is right. The main diagonal comes first: $ad - bc$."),
      s([10, 40], "[-2+12, -8+48]", "You have the 12 right. But $2 \\cdot 1$ is $+2$. Only the second product gets the minus of the formula."),
    ] },
  ],
  "matrices/inverse": [
    { id: "ma-receipts", title: "Two more receipts", level: "Moderate", ask: "2 teas and 1 masala chai cost 50. 1 tea and 3 masala chais cost 75. So $\\begin{pmatrix} 2 & 1 \\\\ 1 & 3 \\end{pmatrix}$ times the prices is $\\begin{pmatrix} 50 \\\\ 75 \\end{pmatrix}$. What is the determinant, and what are the two prices?", fields: [{ label: "Determinant", answer: 5 }, { label: "Tea", answer: 15 }, { label: "Masala chai", answer: 20 }], by: "[2*3-1*1, (3*50-75)/5, (-50+2*75)/5]", hint: "Swap 2 and 3, change the signs of the two ones, and divide by the determinant. Then multiply by the totals.", steps: ["The determinant is $2 \\cdot 3 - 1 \\cdot 1 = 5$, so the inverse is $\\frac{1}{5} \\begin{pmatrix} 3 & -1 \\\\ -1 & 2 \\end{pmatrix}$.", "Tea: $\\frac{1}{5}(3 \\cdot 50 - 75) = \\frac{75}{5} = 15$.", "Masala chai: $\\frac{1}{5}(-50 + 2 \\cdot 75) = \\frac{100}{5} = 20$. Check: $2 \\cdot 15 + 20 = 50$."], slips: [
      s([5, 75, 100], "[5, 3*50-75, -50+2*75]", "You did everything except the last step. Divide by the determinant, which is 5."),
      s([5, 45, 40], "[5, (3*50+75)/5, (50+2*75)/5]", "The determinant is right. In the inverse, the two ones change their signs. Without that, you add where you should subtract."),
      s([5, 5, 35], "[5, (2*50-75)/5, (-50+3*75)/5]", "The determinant and the signs are right. But the 2 and the 3 on the main diagonal have to change places."),
      s([7, 10.714, 14.286], "[2*3+1, 75/7, 100/7]", "The determinant is $ad - bc$. You added the second product, so you divided by 7."),
    ] },
  ],
  "matrices/check": [
    { id: "ma-plan", title: "The plan and the sales", level: "Easy", ask: "For each of 3 days, you planned the cups $A = \\begin{pmatrix} 10 & 4 \\\\ 6 & 8 \\end{pmatrix}$. The rows are two stands, and the columns are tea and coffee. In these 3 days, they really sold $T = \\begin{pmatrix} 32 & 12 \\\\ 15 & 26 \\end{pmatrix}$ in total. What is $T - 3A$?", fields: [{ label: "Top left", answer: 2 }, { label: "Top right", answer: 0 }, { label: "Bottom left", answer: -3 }, { label: "Bottom right", answer: 2 }], by: "[32-3*10, 12-3*4, 15-3*6, 26-3*8]", hint: "Write down $3A$ first, the plan for all 3 days. Then compare entry by entry.", steps: ["$3A = \\begin{pmatrix} 30 & 12 \\\\ 18 & 24 \\end{pmatrix}$, because each entry is multiplied by 3.", "Subtract entry by entry: $32 - 30 = 2$, $12 - 12 = 0$, $15 - 18 = -3$ and $26 - 24 = 2$.", "So the second stand sold 3 teas less than planned. Everything else was as planned or better."], slips: [
      s([22, 8, 9, 18], "[32-10, 12-4, 15-6, 26-8]", "You took away the plan of one day. The sales are from 3 days, so multiply the plan by 3 first."),
      s([-2, 0, 3, -2], "[3*10-32, 3*4-12, 3*6-15, 3*8-26]", "That is $3A - T$. The sizes are right, but $T$ comes first, so that a plus means more than planned."),
      s([66, 24, 27, 54], "[3*(32-10), 3*(12-4), 3*(15-6), 3*(26-8)]", "You multiplied the difference by 3, so the sales were tripled too. The 3 belongs only to $A$."),
      s([2, 8, 9, 2], "[32-3*10, 12-4, 15-6, 26-3*8]", "The main diagonal is right. The 3 multiplies all four entries of $A$, and not only these two."),
    ] },
    { id: "ma-shapes", title: "Which shape fits?", level: "Easy", ask: "32 customers are described by 10 features each, in a matrix $X$ of shape $32 \\times 10$. A layer should turn them into $XW$ of shape $32 \\times 4$. How many rows and columns does $W$ need?", fields: [{ label: "Rows", answer: 10 }, { label: "Columns", answer: 4 }], by: "[10, 4]", hint: "Write the shapes in a row: $(32 \\times 10)(? \\times ?)$.", steps: ["The inner numbers must match, so $W$ has 10 rows, one for each feature.", "The outer numbers give the result: $32 \\times 4$, so $W$ has 4 columns.", "$(32 \\times 10)(10 \\times 4)$ gives $32 \\times 4$."], slips: [
      s([4, 10], "[4, 10]", "Rows come first. As it is, the inner numbers are 10 and 4, and they don’t match. Turn the shape around."),
      s([32, 4], "[32, 4]", "That is the shape of the result. The rows of $W$ must match the columns of $X$."),
      s([10, 32], "[10, 32]", "The rows are right, so the product exists. But its shape would be $32 \\times 32$. The columns of $W$ become the columns of the result."),
    ] },
    { id: "ma-fit", title: "Turn it until it fits", level: "Easy", ask: "$A$ has the shape $5 \\times 3$, and $B$ has the shape $5 \\times 4$. So $AB$ doesn’t exist, but $A^T B$ does. How many rows and columns does $A^T B$ have? And how many products do you add up for each of its entries?", fields: [{ label: "Rows", answer: 3 }, { label: "Columns", answer: 4 }, { label: "Products per entry", answer: 5 }], by: "[3, 4, 5]", hint: "Write down the shape of $A^T$ first. Then write the two shapes side by side.", steps: ["$A^T$ has the shape $3 \\times 5$, because rows and columns change places.", "Side by side: $(3 \\times 5)(5 \\times 4)$. The outer numbers give the result, $3 \\times 4$.", "Each entry is a row of 5 numbers times a column of 5 numbers, so 5 products are added."], slips: [
      s([5, 4, 3], "[5, 4, 3]", "You used $A$ as it is. $(5 \\times 3)(5 \\times 4)$ doesn’t fit, because 3 and 5 are not equal. Transpose $A$ first."),
      s([4, 3, 5], "[4, 3, 5]", "That is the shape of $B^T A$. The rows of the result come from the left matrix, which is $A^T$."),
      s([3, 4, 12], "[3, 4, 3*4]", "The shape is right. 12 is the number of entries in the result. For a single entry, go along one row of $A^T$."),
      s([5, 5, 5], "[5, 5, 5]", "The two fives are the inner numbers. They must match, and then they disappear. The outer numbers are the shape of the result."),
    ] },
    { id: "ma-both", title: "Which one goes first?", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ and $B = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$. What is $AB$?", fields: [{ label: "Top left", answer: 3 }, { label: "Top right", answer: 4 }, { label: "Bottom left", answer: 1 }, { label: "Bottom right", answer: 2 }], by: "[0*1+1*3, 0*2+1*4, 1*1+0*3, 1*2+0*4]", hint: "The rows come from $A$, and the columns come from $B$.", steps: ["The first row of $A$ is 0 and 1. With the columns of $B$: $0 \\cdot 1 + 1 \\cdot 3 = 3$ and $0 \\cdot 2 + 1 \\cdot 4 = 4$.", "The second row is 1 and 0: $1 \\cdot 1 + 0 \\cdot 3 = 1$ and $1 \\cdot 2 + 0 \\cdot 4 = 2$.", "From the left, $A$ exchanges the two rows of $B$. From the right, in $BA$, it would exchange the columns."], slips: [
      s([2, 1, 4, 3], "[1*0+2*1, 1*1+2*0, 3*0+4*1, 3*1+4*0]", "That is $BA$. It has the columns exchanged, and not the rows. The order matters: the rows come from the matrix on the left."),
      s([0, 2, 3, 0], "[0*1, 1*2, 1*3, 0*4]", "You multiplied the numbers in the same places. That is * in NumPy. The matrix product takes rows times columns."),
      s([1, 3, 4, 4], "[0+1, 1+2, 1+3, 0+4]", "That is the sum, $A + B$. For the product, go along a row and down a column."),
    ] },
    { id: "ma-gaps", title: "Two gaps in a product", level: "Moderate", ask: "Two numbers can’t be read: $\\begin{pmatrix} 2 & x \\\\ 1 & 4 \\end{pmatrix} \\begin{pmatrix} 3 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 21 \\\\ y \\end{pmatrix}$. What are $x$ and $y$?", fields: [{ label: "$x$", answer: 3 }, { label: "$y$", answer: 23 }], by: "[(21-2*3)/5, 1*3+4*5]", hint: "Write each row as its own equation. The first one contains $x$, and the second one gives $y$.", steps: ["The first row: $2 \\cdot 3 + x \\cdot 5 = 21$.", "So $5x = 21 - 6 = 15$, and $x = 3$.", "The second row: $y = 1 \\cdot 3 + 4 \\cdot 5 = 23$."], slips: [
      s([3.667, 17], "[(21-2*5)/3, 1*5+4*3]", "You went up the column instead of down. The first number of a row meets the first number of the column: 2 with 3, and $x$ with 5."),
      s([4.2, 23], "[21/5, 1*3+4*5]", "The $y$ is right. In the first row, $2 \\cdot 3 = 6$ is already a part of the 21. Take it away before you divide."),
      s([3, 40], "[3, (1+4)*(3+5)]", "The $x$ is right. For $y$, you added first and multiplied afterward. Multiply in pairs, then add."),
      s([3, 20], "[3, 4*5]", "The $x$ is right. For $y$, the first pair is missing: $1 \\cdot 3$."),
    ] },
    { id: "ma-busy", title: "A busy day at the new stand", level: "Moderate", ask: "On its opening day, the new stand sells 60 teas, 20 masala chais and 8 coffees. Prices and ingredient costs are the columns of $\\begin{pmatrix} 15 & 5 \\\\ 20 & 10 \\\\ 25 & 10 \\end{pmatrix}$. What does it take, what do the ingredients cost, and what is left after the rent of 300?", fields: [{ label: "Takings", answer: 1500 }, { label: "Ingredients", answer: 580 }, { label: "Left", answer: 620 }], by: "[60*15+20*20+8*25, 60*5+20*10+8*10, 1500-580-300]", hint: "The row $(60, 20, 8)$ meets each of the two columns once.", steps: ["Takings: $60 \\cdot 15 + 20 \\cdot 20 + 8 \\cdot 25 = 900 + 400 + 200 = 1500$.", "Ingredients: $60 \\cdot 5 + 20 \\cdot 10 + 8 \\cdot 10 = 300 + 200 + 80 = 580$.", "Left: $1500 - 580 - 300 = 620$ rupees."], slips: [
      s([1500, 580, 920], "[1500, 580, 1500-580]", "Both products are right. The rent of 300 still has to be paid."),
      s([5280, 2200, 2780], "[88*60, 88*25, 88*60-88*25-300]", "You added the cups and the prices first. Then each cup costs as much as all three drinks together. Multiply in pairs, then add."),
      s([200, 80, -180], "[8*25, 8*10, 8*25-8*10-300]", "You used only the coffee. Each column has three pairs, one for each drink. Add all three products."),
      s([1500, 580, 1780], "[1500, 580, 1500+580-300]", "Both products are right. The ingredients are costs, so subtract them."),
    ] },
    { id: "ma-twins", title: "The useless receipt", level: "Moderate", ask: "One receipt is for 2 teas and 3 coffees. Another is for 4 teas and $k$ coffees. So the matrix is $\\begin{pmatrix} 2 & 3 \\\\ 4 & k \\end{pmatrix}$. For which $k$ can you not find the two prices, whatever the totals are?", fields: [{ label: "$k$", answer: 6 }], by: "[3*4/2]", hint: "Without an inverse, there is no way back to the prices. Which number tells you whether an inverse exists?", steps: ["There is no inverse if the determinant is 0.", "The determinant is $2 \\cdot k - 3 \\cdot 4 = 2k - 12$.", "It is 0 for $k = 6$. Then the second receipt is the first one doubled, and it tells you nothing new."], slips: [
      s([5], "[3+(4-2)]", "You added 2 to both numbers. The second receipt says the same as the first if it is a multiple of it, and not if both numbers grow by the same amount."),
      s([-6], "[-3*4/2]", "You used $ad + bc$. The determinant is $ad - bc$, so $2k - 12 = 0$. A receipt with −6 coffees would also be strange."),
      s([2.667], "[2*4/3]", "You multiplied the wrong pairs. The main diagonal goes from top left to bottom right: 2 and $k$. The other one has 3 and 4."),
      s([12], "[3*4]", "You found $3 \\cdot 4 = 12$. But the other product is $2k$, and not $k$. So divide by 2."),
    ] },
    { id: "ma-stretch", title: "From square to parallelogram", level: "Hard", ask: "The matrix $\\begin{pmatrix} a & 1 \\\\ 4 & 3 \\end{pmatrix}$ moves the points of a square with sides of 3. The square becomes a parallelogram with an area of 45. The determinant is positive. What is the determinant, and what is $a$?", fields: [{ label: "Determinant", answer: 5 }, { label: "$a$", answer: 3 }], by: "[45/3**2, (45/3**2+1*4)/3]", hint: "How large was the area before? The determinant says how many times as large it becomes.", steps: ["The square had an area of $3 \\cdot 3 = 9$. It becomes 45, so the determinant is $\\frac{45}{9} = 5$.", "By the formula, the determinant is $a \\cdot 3 - 1 \\cdot 4 = 3a - 4$.", "$3a - 4 = 5$ gives $3a = 9$, so $a = 3$."], slips: [
      s([45, 16.333], "[45, (45+4)/3]", "You took the new area as the determinant. That is right only for a square with an area of 1. This one had an area of 9."),
      s([15, 6.333], "[45/3, (45/3+4)/3]", "You divided by the side of the square. The determinant compares areas, so divide by $3 \\cdot 3$."),
      s([5, 0.333], "[45/9, (5-4)/3]", "The determinant is right. In the formula, $1 \\cdot 4$ is subtracted: $3a - 4 = 5$. So add 4 on both sides."),
      s([5, 1.667], "[45/9, 5/3]", "The determinant is right. It isn’t only $3a$, though. The other diagonal, $1 \\cdot 4$, is subtracted from it."),
    ] },
    { id: "ma-undo", title: "Get the second matrix back", level: "Hard", ask: "You know $A = \\begin{pmatrix} 2 & 1 \\\\ 1 & 1 \\end{pmatrix}$ and the product $AB = \\begin{pmatrix} 6 & 4 \\\\ 3 & 3 \\end{pmatrix}$. The matrix $B$ got lost. What was it?", fields: [{ label: "Top left", answer: 3 }, { label: "Top right", answer: 1 }, { label: "Bottom left", answer: 0 }, { label: "Bottom right", answer: 2 }], by: "[1*6-1*3, 1*4-1*3, -1*6+2*3, -1*4+2*3]", hint: "What undoes $A$? It stands on the left of $B$, so undo it from the left too.", steps: ["The determinant of $A$ is $2 \\cdot 1 - 1 \\cdot 1 = 1$, so $A^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$.", "From the left, $A^{-1}$ cancels $A$, because together they are $I$. So $B = A^{-1} \\begin{pmatrix} 6 & 4 \\\\ 3 & 3 \\end{pmatrix}$.", "The first row is $6 - 3 = 3$ and $4 - 3 = 1$. The second is $-6 + 6 = 0$ and $-4 + 6 = 2$."], slips: [
      s([2, 2, 0, 3], "[6*1+4*-1, 6*-1+4*2, 3*1+3*-1, 3*-1+3*2]", "Your inverse is right, but you put it on the right side. $A$ stands on the left of $B$, so its inverse has to come from the left. The order matters."),
      s([15, 11, 9, 7], "[2*6+1*3, 2*4+1*3, 1*6+1*3, 1*4+1*3]", "You multiplied by $A$ once more. To undo it, multiply by its inverse."),
      s([3, 4, 3, 3], "[6/2, 4/1, 3/1, 3/1]", "You divided the numbers in the same places. A matrix product isn’t made place by place, so it can’t be undone that way. Use the inverse."),
      s([9, 7, 12, 10], "[1*6+1*3, 1*4+1*3, 1*6+2*3, 1*4+2*3]", "You swapped the 2 and the 1 on the main diagonal, which is right. But the other two numbers must change their signs."),
    ] },
  ],
};
