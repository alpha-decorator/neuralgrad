import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Linear algebra. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const exercises: Record<string, Problem[]> = {
  "systems/rows": [
    { id: "la-cross", title: "Where do they cross?", level: "Easy", ask: "Two conditions are given: $x + 2y = 5$ and $3x + y = 5$. Draw both lines, or try pairs of small whole numbers. Which pair $(x, y)$ satisfies both?", fields: [{ label: "$x$", answer: 1 }, { label: "$y$", answer: 2 }], by: "[1, 2]", hint: "The first line goes through $(5, 0)$ and $(3, 1)$. Go on along it with whole numbers, and test each point in the second equation.", steps: ["Whole points on the first line: $(5, 0)$, $(3, 1)$ and $(1, 2)$.", "Test them in $3x + y$: $(5, 0)$ gives 15, $(3, 1)$ gives 10, and $(1, 2)$ gives 5.", "So the lines cross at $(1, 2)$. Check: $1 + 2 \\cdot 2 = 5$ and $3 \\cdot 1 + 2 = 5$."], slips: [
      s([2, 1], "[2, 1]", "You have the two numbers in the wrong places. Test $(2, 1)$: $2 + 2 \\cdot 1 = 4$, and not 5. The first number is always $x$."),
      s([5, 0], "[5, 0]", "This point is on the first line, but the second equation gives $3 \\cdot 5 + 0 = 15$. Both conditions must hold for the same pair."),
      s([0, 5], "[0, 5]", "This point is on the second line, but the first equation gives $0 + 2 \\cdot 5 = 10$. Look for the point that lies on both lines."),
      s([3, 1], "[3, 1]", "This point is on the first line only. In the second equation it gives $3 \\cdot 3 + 1 = 10$. Go one step further along the first line."),
    ] },
  ],
  "systems/columns": [
    { id: "la-mix", title: "Two other tins", level: "Easy", ask: "One spoon from tin 1 holds 1 gram of ginger and 3 grams of cardamom. One spoon from tin 2 holds 2 grams of ginger and 1 gram of cardamom. You take 2 spoons from tin 1 and 3 from tin 2. Work out $2 \\begin{pmatrix} 1 \\\\ 3 \\end{pmatrix} + 3 \\begin{pmatrix} 2 \\\\ 1 \\end{pmatrix}$.", fields: [{ label: "Ginger", answer: 8 }, { label: "Cardamom", answer: 9 }], by: "[2*1+3*2, 2*3+3*1]", hint: "Scale each arrow first. Then add ginger to ginger, and cardamom to cardamom.", steps: ["Two spoons from tin 1: $2 \\cdot (1, 3) = (2, 6)$.", "Three spoons from tin 2: $3 \\cdot (2, 1) = (6, 3)$.", "Together: $(2 + 6, \\; 6 + 3) = (8, 9)$."], slips: [
      s([11, 7], "[2*1+3*3, 2*2+3*1]", "You multiplied the spoons with the numbers inside one tin. The 2 belongs to the whole of tin 1, so it multiplies both 1 and 3."),
      s([15, 20], "[5*3, 5*4]", "You added the spoons and added the tins first. Then each tin gets 5 spoons. Scale each arrow by its own number, and add afterward."),
      s([3, 4], "[1+2, 3+1]", "That is one spoon from each tin. Take the first arrow 2 times and the second one 3 times."),
      s([2, 3], "[2*1, 3*1]", "You multiplied only two of the four numbers. A spoon puts both spices into the pot, so scale both numbers of each arrow."),
    ] },
  ],
  "systems/elimination": [
    { id: "la-eliminate", title: "Clear the first column", level: "Easy", ask: "Solve $x + 2y = 8$ and $3x + 4y = 18$. First replace row 2 by row 2 minus 3 times row 1. Which number then stands in front of $y$ in row 2? And what are $x$ and $y$?", fields: [{ label: "New number before $y$", answer: -2 }, { label: "$x$", answer: 2 }, { label: "$y$", answer: 3 }], by: "[4-3*2, 2, (18-3*8)/(4-3*2)]", hint: "Take 3 times every number of the first row away: 1, 2 and also the 8.", steps: ["Three times row 1 is $3x + 6y = 24$. Row 2 minus that is $0x - 2y = -6$.", "So $y = 3$.", "Back into row 1: $x + 2 \\cdot 3 = 8$, so $x = 2$. Check: $3 \\cdot 2 + 4 \\cdot 3 = 18$."], slips: [
      s([-2, 26, -9], "[-2, 26, -9]", "You forgot the right-hand side. The 18 also changes: $18 - 3 \\cdot 8 = -6$. Then $y = \\frac{-6}{-2}$."),
      s([2, 14, -3], "[2, 14, -3]", "$4 - 6$ is −2, and not 2. A number that is taken away from a smaller one gives a negative result."),
      s([-2, 3, 2], "[-2, 3, 2]", "The first number is right, but $x$ and $y$ are swapped. The last row tells you $y$. Only then does row 1 give you $x$."),
      s([-2, 8, 3], "[-2, 8, 3]", "You have $y = 3$. For $x$, put it into the first row: $x + 2 \\cdot 3 = 8$. The part with $y$ has to be taken away from 8."),
    ] },
  ],
  "systems/solutions": [
    { id: "la-same-tin", title: "When does it fail?", level: "Moderate", ask: "Look at $x + 2y = 5$ and $3x + ky = 9$. For one number $k$, there is no solution. Which one? And for that $k$, what stands on the right in row 2 after you replace it by row 2 minus 3 times row 1?", fields: [{ label: "$k$", answer: 6 }, { label: "Right-hand side", answer: -6 }], by: "[3*2, 9-3*5]", hint: "After the step, the row reads $(k - 6)y = \\ldots$. When does the left side disappear?", steps: ["Row 2 minus 3 times row 1 gives $(k - 6)\\,y = 9 - 15$.", "The left side is 0 for $k = 6$. Then the column $(2, 6)$ is twice the column $(1, 3)$.", "The row reads $0 = -6$. That is impossible, so there is no solution."], slips: [
      s([6, 9], "[6, 9]", "$k$ is right. But the row operation also changes the right-hand side: $9 - 3 \\cdot 5$."),
      s([6, 6], "[6, 6]", "$k$ is right. For the right-hand side, take the first row away from the second: $9 - 15$, and not $15 - 9$."),
      s([0.667, -6], "[2/3, -6]", "You looked for a number that gives 2 when it is multiplied by 3. It is the other way: 3 times row 1 contains $3 \\cdot 2y$, and $ky$ has to cancel it."),
      s([2, -6], "[2, -6]", "With $k = 2$, the row becomes $-4y = -6$, and that has a solution. The left side must disappear completely."),
    ] },
  ],
  "systems/check": [
    { id: "la-ck-test", title: "Two out of three", level: "Easy", ask: "Somebody says that $x = 2$ and $y = 5$ solves these three equations: (1) $3x + y = 11$, (2) $x + 2y = 12$, (3) $x + y = 8$. One of them doesn’t hold. Which number does it have? And what does its left side really give?", fields: [{ label: "Equation", answer: 3 }, { label: "Left side", answer: 7 }], by: "[3, 2+5]", hint: "Put 2 in place of $x$ and 5 in place of $y$, in each equation.", steps: ["Equation 1: $3 \\cdot 2 + 5 = 11$. It holds.", "Equation 2: $2 + 2 \\cdot 5 = 12$. It holds as well.", "Equation 3: $2 + 5 = 7$, and not 8. So the pair doesn’t solve the system."], slips: [
      s([1, 17], "[1, 3*5+2]", "You put the numbers in the wrong places. $x$ is 2 and $y$ is 5, so the first equation gives $6 + 5 = 11$."),
      s([2, 9], "[2, 2*2+5]", "You doubled $x$ in the second equation. The 2 stands in front of $y$: $2 + 2 \\cdot 5 = 12$."),
      s([3, 8], "[3, 8]", "The equation is the right one. 8 is what the left side should be. Work out what it is: $2 + 5$."),
    ] },
    { id: "la-crates", title: "Two crates", level: "Easy", ask: "A delivery has large and small crates, 7 in all. A large crate holds 5 kilograms and a small one 2. Together they hold 23 kilograms. So $x + y = 7$ and $5x + 2y = 23$. How many large crates $x$ and small crates $y$ are there?", fields: [{ label: "Large", answer: 3 }, { label: "Small", answer: 4 }], by: "[(23-2*7)/3, 7-(23-2*7)/3]", hint: "Take 2 times the first equation away from the second. Which unknown disappears?", steps: ["Two times the first row: $2x + 2y = 14$.", "Row 2 minus that: $3x = 9$, so $x = 3$.", "Then $3 + y = 7$, so $y = 4$. Check: $5 \\cdot 3 + 2 \\cdot 4 = 23$."], slips: [
      s([4, 3], "[4, 3]", "The two numbers are swapped. Test it: 4 large crates already hold 20 kilograms, and 3 small ones make it 26."),
      s([7.667, -0.667], "[23/3, 7-23/3]", "You took $2y$ away on the left, but nothing on the right. Two times the first row is $2x + 2y = 14$, so $23 - 14$ remains."),
      s([3, 7], "[3, 7]", "$x$ is right. The 7 is the number of all crates. Take the 3 large ones away."),
      s([3.5, 3.5], "[3.5, 3.5]", "You divided the crates evenly. That fits $x + y = 7$, but it gives $5 \\cdot 3.5 + 2 \\cdot 3.5 = 24.5$ kilograms."),
    ] },
    { id: "la-ck-tin", title: "What is in the tin?", level: "Easy", ask: "The label of a tin has come off. You take 4 spoons from a known tin with $(3, 1)$, that is 3 grams of ginger and 1 gram of cardamom in each spoon. You add 2 spoons from the unknown tin, and the pot holds $(18, 14)$. What is in one spoon from the unknown tin?", fields: [{ label: "Ginger", answer: 3 }, { label: "Cardamom", answer: 5 }], by: "[(18-4*3)/2, (14-4*1)/2]", hint: "First take away what the known tin has put into the pot.", steps: ["The known tin gives $4 \\cdot (3, 1) = (12, 4)$.", "The rest, $(18, 14) - (12, 4) = (6, 10)$, comes from 2 unknown spoons.", "One spoon holds half of it: $(3, 5)$."], slips: [
      s([6, 10], "[18-12, 14-4]", "That is the content of both unknown spoons together. Divide it by 2."),
      s([7.5, 6.5], "[(18-3)/2, (14-1)/2]", "You took away only one spoon of the known tin. There were 4."),
      s([9, 7], "[18/2, 14/2]", "You divided the whole pot by 2. A part of it comes from the known tin, so take that away first."),
    ] },
    { id: "la-ck-sign", title: "Find the slip", level: "Moderate", ask: "Somebody solves $x + 2y = 7$ and $3x + 5y = 18$. Row 2 minus 3 times row 1 gives them “$-y = 3$”, so $y = -3$ and $x = 13$. The check fails, because $3 \\cdot 13 + 5 \\cdot (-3)$ isn’t 18. What should stand on the right side of $-y = \\ldots$? And what are the correct $y$ and $x$?", fields: [{ label: "Right side", answer: -3 }, { label: "$y$", answer: 3 }, { label: "$x$", answer: 1 }], by: "[18-3*7, 3, 7-2*3]", hint: "Do the step again for the right-hand sides only: 18 minus 3 times 7.", steps: ["The right side is $18 - 21 = -3$. The minus was lost.", "So $-y = -3$, and $y = 3$.", "Row 1: $x + 6 = 7$, so $x = 1$. Check: $3 \\cdot 1 + 5 \\cdot 3 = 18$."], slips: [
      s([-3, -3, 13], "[-3, -3, 13]", "You corrected the right side, but not what follows from it. $-y = -3$ means $y = 3$."),
      s([11, -11, 29], "[18-7, -11, 7+22]", "You took row 1 away only once on the right. The left side lost 3 times row 1, so the right side must lose $3 \\cdot 7$."),
      s([-3, 3, 13], "[-3, 3, 13]", "The first two are right. With the new $y$, $x$ changes too: $x + 2 \\cdot 3 = 7$."),
    ] },
    { id: "la-three-tins", title: "Three tins", level: "Moderate", ask: "After the first step of an elimination, you have $\\left(\\begin{array}{ccc|c} 1 & 1 & 1 & 6 \\\\ 0 & 1 & -2 & -4 \\\\ 0 & 1 & 1 & 5 \\end{array}\\right)$. Finish it. What are $x$, $y$ and $z$?", fields: [{ label: "$x$", answer: 1 }, { label: "$y$", answer: 2 }, { label: "$z$", answer: 3 }], by: "[6-2-3, -4+2*3, (5+4)/(1+2)]", hint: "Take row 2 away from row 3. Watch the two minus signs.", steps: ["Row 3 minus row 2: $1 - (-2) = 3$ and $5 - (-4) = 9$. So $3z = 9$ and $z = 3$.", "Row 2: $y - 2 \\cdot 3 = -4$, so $y = 2$.", "Row 1: $x + 2 + 3 = 6$, so $x = 1$."], slips: [
      s([-17, 14, 9], "[6-14-9, 14, 9]", "You found $3z = 9$, or you lost the 3 on the way. $1 - (-2)$ is 3, so divide 9 by 3."),
      s([13, -6, -1], "[6+6+1, -6, -1]", "You took $1 - (-2)$ as −1. Minus a negative number becomes plus: $1 + 2 = 3$. The same holds for $5 - (-4) = 9$."),
      s([13, -10, 3], "[6-(-10)-3, -10, 3]", "$z = 3$ is right. In row 2, bring $-2z$ to the other side with a plus: $y = -4 + 6$."),
      s([3, 2, 1], "[3, 2, 1]", "The numbers are right, but in the opposite order. The last row gives $z$, the last of the three."),
    ] },
    { id: "la-many", title: "One recipe of many", level: "Moderate", ask: "The red tin holds $(2, 1)$ in one spoon, and the green tin $(4, 2)$. The pot should be $(12, 6)$. There are infinitely many recipes. Which one uses 1 green spoon? And how many green spoons do you need if you use no red one?", fields: [{ label: "Red spoons with 1 green", answer: 4 }, { label: "Green spoons alone", answer: 3 }], by: "[6-2*1, 6/2]", hint: "The two equations say the same, so use the shorter one: $x + 2y = 6$.", steps: ["The rows are $2x + 4y = 12$ and $x + 2y = 6$. The first is twice the second.", "With $y = 1$: $x + 2 = 6$, so $x = 4$.", "With $x = 0$: $2y = 6$, so $y = 3$."], slips: [
      s([5, 6], "[5, 6]", "You used $x + y = 6$. But one green spoon counts double, because it holds 2 grams of cardamom. The equation is $x + 2y = 6$."),
      s([8, 3], "[8, 3]", "The second number is right. For the first, $x + 2 \\cdot 1 = 6$: take the 2 away from 6, and don’t add it."),
      s([4, 0], "[4, 0]", "The first number is right. For the second, set $x = 0$ and solve $2y = 6$ for the green spoons."),
    ] },
    { id: "la-ck-meet", title: "Three streets, one crossing", level: "Moderate", ask: "On a map, three straight streets follow $x + y = 5$, $x - y = 1$ and $x + 2y = k$. For which $k$ do all three meet in one point? Give the point as well.", fields: [{ label: "$x$", answer: 3 }, { label: "$y$", answer: 2 }, { label: "$k$", answer: 7 }], by: "[(5+1)/2, (5-1)/2, 3+2*2]", hint: "Two of the streets have no $k$. Where do these two cross?", steps: ["Add the first two equations: $2x = 6$, so $x = 3$.", "Then $y = 5 - 3 = 2$.", "The third street must pass through $(3, 2)$ too, so $k = 3 + 2 \\cdot 2 = 7$. For any other $k$, there is no common point."], slips: [
      s([2, 3, 8], "[2, 3, 8]", "The two numbers are swapped. Test the second street: $2 - 3 = -1$, and not 1."),
      s([6, -1, 4], "[6, -1, 4]", "You added the first two equations, but $2x = 6$ still has to be divided by 2."),
      s([3, 2, 5], "[3, 2, 5]", "The point is right. In the third street, $y$ counts twice: $3 + 2 \\cdot 2$."),
    ] },
    { id: "la-ck-cups", title: "Ten cups for 200 rupees", level: "Hard", ask: "A table orders 10 cups for 200 rupees in all: $x$ teas at 15, $y$ masala chais at 20 and $z$ coffees at 25. That is two equations for three unknowns. If there are 3 coffees, how many teas and how many masala chais are there? And what is the largest number of coffees that is possible?", fields: [{ label: "Teas with 3 coffees", answer: 3 }, { label: "Masala chais with 3 coffees", answer: 4 }, { label: "Most coffees", answer: 5 }], by: "[3, 10-2*3, 10/2]", hint: "Divide the second equation by 5: $3x + 4y + 5z = 40$. Then take 3 times $x + y + z = 10$ away.", steps: ["Elimination leaves $y + 2z = 10$. So $z$ is free, and the others follow from it.", "With $z = 3$: $y = 4$ and $x = 10 - 4 - 3 = 3$. Check: $45 + 80 + 75 = 200$.", "$y = 10 - 2z$ can’t be negative, so $z$ is at most 5. Then 5 teas and 5 coffees cost $75 + 125 = 200$."], slips: [
      s([3, 4, 8], "[3, 4, 8]", "The first two are right. 8 coffees cost 200 rupees, but then there are only 8 cups. Both equations must hold."),
      s([0, 7, 5], "[0, 7, 5]", "The last number is right. With 3 coffees, $y + 2 \\cdot 3 = 10$. Each coffee counts twice in this equation."),
      s([4, 3, 5], "[4, 3, 5]", "The last number is right. Teas and masala chais are swapped. Test the price: $4 \\cdot 15 + 3 \\cdot 20 + 3 \\cdot 25 = 195$."),
    ] },
    { id: "la-ck-curve", title: "A curve through three points", level: "Hard", ask: "You look for a curve $y = a + bx + cx^2$ through the points $(0, 1)$, $(1, 4)$ and $(2, 11)$. The unknowns are $a$, $b$ and $c$, so each point gives a linear equation. What are they?", fields: [{ label: "$a$", answer: 1 }, { label: "$b$", answer: 1 }, { label: "$c$", answer: 2 }], by: "[1, 3-2, (10-2*3)/2]", hint: "Put $x = 0$ in first. The other points then give $b + c = 3$ and $2b + 4c = 10$.", steps: ["The point $(0, 1)$ says $a = 1$.", "The others say $b + c = 3$ and $2b + 4c = 10$. Row 2 minus twice row 1: $2c = 4$, so $c = 2$.", "Then $b = 3 - 2 = 1$. Check: $1 + 1 \\cdot 2 + 2 \\cdot 4 = 11$."], slips: [
      s([1, 3, 0], "[1, 3, 0]", "That is a straight line through the first two points. At $x = 2$ it gives 7, and not 11."),
      s([1, 2, 1], "[1, 2, 1]", "$a$ is right, but $b$ and $c$ are swapped. At $x = 2$, your curve gives $1 + 4 + 4 = 9$."),
      s([1, -1, 4], "[1, -1, 4]", "$a$ is right. Elimination gives $2c = 4$. Divide by 2, and then find $b$."),
      s([1, 2.333, 0.667], "[1, 7/3, 2/3]", "$a$ is right. The last row isn’t $2b + 8c = 10$. At $x = 2$, $x^2$ is 4, so the number in front of $c$ is 4."),
    ] },
  ],
  "spaces/span": [
    { id: "la-in-span", title: "Can you get there?", level: "Easy", ask: "Two arrows are $a = (1, 2)$ and $b = (3, 1)$. How much of each do you need to reach $(9, 8)$? Solve $s + 3t = 9$ and $2s + t = 8$.", fields: [{ label: "$s$", answer: 3 }, { label: "$t$", answer: 2 }], by: "[(9-3*2), (2*9-8)/(2*3-1)]", hint: "Take twice the first equation away from the second. Then only $t$ is left.", steps: ["Row 2 minus twice row 1: $t - 6t = 8 - 18$, so $-5t = -10$.", "So $t = 2$.", "Back into row 1: $s + 6 = 9$, so $s = 3$. Check: $3 \\cdot (1, 2) + 2 \\cdot (3, 1) = (9, 8)$."], slips: [
      s([2, 3], "[2, 3]", "The two amounts are swapped. $2 \\cdot (1, 2) + 3 \\cdot (3, 1) = (11, 7)$, and that is another place."),
      s([9, 0], "[9, 0]", "That fits the first number only: $9 \\cdot (1, 2) = (9, 18)$. Both numbers have to be right."),
      s([15, -2], "[15, -2]", "$-5t = -10$ gives $t = 2$, because a negative divided by a negative is positive. Then find $s$ again."),
      s([4, 0], "[4, 0]", "That fits the second number only: $4 \\cdot (1, 2) = (4, 8)$. The first number should be 9."),
    ] },
  ],
  "spaces/independence": [
    { id: "la-third-tin", title: "Is the third one new?", level: "Moderate", ask: "Three vectors are $(1, 0, 2)$, $(0, 1, 1)$ and $(2, 3, k)$. For one number $k$, the third can be made from the first two. How much of the first and of the second do you need, and what is $k$?", fields: [{ label: "Of the first", answer: 2 }, { label: "Of the second", answer: 3 }, { label: "$k$", answer: 7 }], by: "[2, 3, 2*2+3*1]", hint: "The zeros help. Only the first vector has something in place 1, and only the second in place 2.", steps: ["Place 1 must become 2, and only the first vector helps there, so take it 2 times.", "Place 2 must become 3, so take the second vector 3 times.", "Then place 3 is $2 \\cdot 2 + 3 \\cdot 1 = 7$. With any other $k$, the three vectors are independent."], slips: [
      s([2, 3, 5], "[2, 3, 5]", "The amounts are right. For $k$, scale the third numbers too: 2 times 2 and 3 times 1. You added the amounts."),
      s([3, 2, 8], "[3, 2, 8]", "The amounts are swapped. Place 1 of the target is 2, and only the first vector can fill it."),
      s([1, 1, 3], "[1, 1, 3]", "You added the two vectors once each. That gives $(1, 1, 3)$, but the target starts with 2 and 3."),
      s([2, 3, 3], "[2, 3, 3]", "The amounts are right. $k$ isn’t the sum of the third numbers, $2 + 1$. Each one is first multiplied by its amount."),
    ] },
  ],
  "spaces/basis": [
    { id: "la-address", title: "A new address", level: "Easy", ask: "A basis has the vectors $a = (1, 1)$ and $b = (-1, 1)$. What are the coordinates of the point $(2, 8)$ in this basis?", fields: [{ label: "Of $a$", answer: 5 }, { label: "Of $b$", answer: 3 }], by: "[(2+8)/2, (8-2)/2]", hint: "Solve $x - y = 2$ and $x + y = 8$. Add the two equations.", steps: ["The point is $x \\cdot (1, 1) + y \\cdot (-1, 1)$. So $x - y = 2$ and $x + y = 8$.", "Add both: $2x = 10$, so $x = 5$.", "Then $y = 8 - 5 = 3$. Check: $5 \\cdot (1, 1) + 3 \\cdot (-1, 1) = (2, 8)$."], slips: [
      s([3, 5], "[3, 5]", "The order is wrong. The first coordinate belongs to $a$. Test it: $3 \\cdot (1, 1) + 5 \\cdot (-1, 1) = (-2, 8)$."),
      s([2, 8], "[2, 8]", "Those are the coordinates in the standard basis. You need the amounts of $a$ and $b$ that lead to the same place."),
      s([-6, 10], "[-6, 10]", "You multiplied as if $(2, 8)$ were the address: $2 \\cdot a + 8 \\cdot b = (-6, 10)$. Here the place is known, and the address is what you look for."),
      s([10, 6], "[10, 6]", "You added and subtracted the equations correctly, but $2x = 10$ and $2y = 6$ still have to be divided by 2."),
    ] },
  ],
  "spaces/rank": [
    { id: "la-rank", title: "How much is new?", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 4 & 2 \\\\ 1 & 3 & 2 \\end{pmatrix}$. What is its rank? And how much of column 1 and of column 2 gives column 3?", fields: [{ label: "Rank", answer: 2 }, { label: "Of column 1", answer: -1 }, { label: "Of column 2", answer: 1 }], by: "[2, 1-2*1, 2-1]", hint: "Eliminate below the first 1. Then solve $x + 2y = 1$ and $x + 3y = 2$.", steps: ["Row 2 minus twice row 1 is $(0, 0, 0)$. Row 3 minus row 1 is $(0, 1, 1)$.", "Two pivots are left, so the rank is 2.", "The rows also say $y = 1$ and $x + 2 = 1$, so $x = -1$. Check: $-(1, 2, 1) + (2, 4, 3) = (1, 2, 2)$."], slips: [
      s([3, -1, 1], "[3, -1, 1]", "The amounts are right, and they show that column 3 isn’t new. So only two columns are independent."),
      s([2, 1, -1], "[2, 1, -1]", "The rank is right, but the amounts are swapped. Column 2 is larger than column 3, and taking column 1 away makes it fit."),
      s([1, -1, 1], "[1, -1, 1]", "The amounts are right. Rank 1 would mean that all columns are multiples of one. Columns 1 and 2 aren’t."),
      s([2, 1, 1], "[2, 1, 1]", "The rank is right. Column 1 plus column 2 is $(3, 6, 4)$, which is too large. One amount has to be negative."),
    ] },
  ],
  "spaces/check": [
    { id: "la-ck-online", title: "On the same street", level: "Easy", ask: "A street runs from the origin along $(2, 3)$. A shop on this street is at $(k, 12)$. How many times do you take $(2, 3)$ to get there, and what is $k$?", fields: [{ label: "Times", answer: 4 }, { label: "$k$", answer: 8 }], by: "[12/3, 12/3*2]", hint: "The span of one arrow is all its multiples. Which multiple has 12 as its second number?", steps: ["$3 \\cdot 4 = 12$, so you take the arrow 4 times.", "The first number is $4 \\cdot 2 = 8$.", "$(8, 12) = 4 \\cdot (2, 3)$ is in the span of the arrow."], slips: [
      s([9, 11], "[9, 11]", "You added 9 to both numbers. In a span of one arrow, both numbers are multiplied by the same factor."),
      s([6, 18], "[6, 18]", "You looked at the wrong place. The 12 is the second number, and it belongs to the 3."),
      s([4, 2], "[4, 2]", "The factor is right. It also multiplies the first number."),
    ] },
    { id: "la-ck-four", title: "Four arrows on a table", level: "Easy", ask: "Four arrows are given: $(1, 2)$, $(2, 4)$, $(0, 3)$ and $(1, 5)$. What is the dimension of the span of the first two? What is it for all four? And how many of the four can you leave out without losing a place?", fields: [{ label: "First two", answer: 1 }, { label: "All four", answer: 2 }, { label: "Too many", answer: 2 }], by: "[1, 2, 4-2]", hint: "The first two lie on one line. And what is the largest dimension in the plane?", steps: ["$(2, 4)$ is twice $(1, 2)$, so the first two span only a line.", "$(1, 2)$ and $(0, 3)$ point in different directions, so together they span the plane.", "Two arrows are enough, so 2 of the 4 are too many."], slips: [
      s([2, 2, 2], "[2, 2, 2]", "Look at the first two again: one is twice the other. Two arrows on one line span only a line."),
      s([1, 4, 0], "[1, 4, 0]", "Four arrows don’t give four dimensions. In the plane there are only two independent directions."),
      s([1, 2, 1], "[1, 2, 1]", "The dimensions are right. $(1, 5)$ is $(1, 2) + (0, 3)$, so it is too many as well, and not only $(2, 4)$."),
    ] },
    { id: "la-ck-follow", title: "Follow the address", level: "Easy", ask: "In a part of town, the streets run along $a = (1, 2)$ and $b = (4, -1)$. A letter has the address $(2, 3)$ in these streets. To which point of the usual map does it go?", fields: [{ label: "First number", answer: 14 }, { label: "Second number", answer: 1 }], by: "[2*1+3*4, 2*2+3*(-1)]", hint: "The address says how often you take each street: first $a$, then $b$.", steps: ["Two times $a$: $(2, 4)$.", "Three times $b$: $(12, -3)$.", "Together: $(14, 1)$."], slips: [
      s([8, 5], "[2*1+3*2, 2*4+3*(-1)]", "You multiplied the address by the numbers inside each street. The 2 belongs to the whole street $a$, and the 3 to $b$."),
      s([11, 4], "[3*1+2*4, 3*2+2*(-1)]", "You swapped the address. The first number, 2, belongs to $a$."),
      s([14, 7], "[14, 7]", "The first number is right. $b$ goes down: $3 \\cdot (-1) = -3$, so take 3 away."),
    ] },
    { id: "la-two-streets", title: "The address of the park", level: "Moderate", ask: "Two streets run along $a = (3, 1)$ and $b = (1, 2)$. A park is at $(11, 7)$. What is its address in these streets?", fields: [{ label: "Of $a$", answer: 3 }, { label: "Of $b$", answer: 2 }], by: "[(2*11-7)/5, (3*7-11)/5]", hint: "Solve $3x + y = 11$ and $x + 2y = 7$. It is easier if you swap the two rows first.", steps: ["Start with $x + 2y = 7$. Take 3 times this row from $3x + y = 11$: $-5y = -10$.", "So $y = 2$.", "Then $x + 4 = 7$, so $x = 3$. Check: $3 \\cdot (3, 1) + 2 \\cdot (1, 2) = (11, 7)$."], slips: [
      s([2, 3], "[2, 3]", "The two are swapped. $2 \\cdot (3, 1) + 3 \\cdot (1, 2) = (9, 8)$ is another place. The first number belongs to $a$."),
      s([40, 25], "[40, 25]", "You used $(11, 7)$ as the address and worked out a place. It is the other way around: the place is known, and you look for the amounts."),
      s([15, 10], "[15, 10]", "You found $5x = 15$ and $5y = 10$. Divide both by 5."),
      s([3.667, 0], "[11/3, 0]", "That fits the first number with $a$ alone. Then the second number is $\\frac{11}{3}$, and not 7. You need both streets."),
    ] },
    { id: "la-ck-pattern", title: "One pattern, two gaps", level: "Moderate", ask: "A sales table has the rank 1. Its first row is $(6, 4, 10)$. The second row is $(9, m, 15)$, and the third begins with 12. What is $m$? And what are the other two numbers of the third row?", fields: [{ label: "$m$", answer: 6 }, { label: "Third row, second", answer: 8 }, { label: "Third row, third", answer: 20 }], by: "[4*1.5, 4*2, 10*2]", hint: "With rank 1, each row is a multiple of the first row. Find the factor from the numbers you know.", steps: ["The second row is $9 / 6 = 1.5$ times the first, so $m = 1.5 \\cdot 4 = 6$.", "The third row is $12 / 6 = 2$ times the first.", "So it is $(12, 8, 20)$."], slips: [
      s([7, 10, 16], "[7, 10, 16]", "You added the same number to the whole row. In a table with one pattern, a row is multiplied by one factor."),
      s([6, 10, 25], "[6, 10, 25]", "$m$ is right. For the third row, you used the second row with the factor 1.5 once more. But 12 isn’t $1.5 \\cdot 9$. Compare it with 6."),
      s([6, 12, 30], "[6, 12, 30]", "$m$ is right. You multiplied by 3 for the third row. The factor is $12 / 6 = 2$."),
    ] },
    { id: "la-ck-trip", title: "A round trip", level: "Moderate", ask: "Somebody says: “$v_1 = (1, 1, 0)$, $v_2 = (0, 1, 1)$ and $v_3 = (1, 0, -1)$ are independent, because none is a multiple of another.” Show that this is wrong. Find $c_2$ and $c_3$ so that $1 \\cdot v_1 + c_2 v_2 + c_3 v_3 = 0$. And what is the dimension of the span of the three?", fields: [{ label: "$c_2$", answer: -1 }, { label: "$c_3$", answer: -1 }, { label: "Dimension", answer: 2 }], by: "[-1, -1, 2]", hint: "Look at the first place: $1 + 0 + c_3 = 0$. Then look at the second place.", steps: ["First place: $1 + c_3 = 0$, so $c_3 = -1$.", "Second place: $1 + c_2 = 0$, so $c_2 = -1$. Third place: $c_2 - c_3 = -1 + 1 = 0$.", "You came back to the origin, so the three are dependent. Two of them are independent, so the dimension is 2."], slips: [
      s([1, 1, 2], "[1, 1, 2]", "The dimension is right. With $1, 1, 1$ you arrive at $(2, 2, 0)$. The other two must cancel $v_1$, so they need a minus."),
      s([-1, 1, 2], "[-1, 1, 2]", "Test the first place: $1 + 0 + 1 = 2$, and it should be 0. $v_3$ has to be taken away as well."),
      s([-1, -1, 3], "[-1, -1, 3]", "You found a round trip, so one vector is too many. Three dependent vectors span fewer than 3 dimensions."),
    ] },
    { id: "la-sheet", title: "On the sheet or off it?", level: "Moderate", ask: "The columns of $A = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ span a flat sheet in space. For which $k$ does $(4, 9, k)$ lie on this sheet? Give the amounts of both columns as well.", fields: [{ label: "Of column 1", answer: 4 }, { label: "Of column 2", answer: 5 }, { label: "$k$", answer: 5 }], by: "[4, 9-4, 9-4]", hint: "Read the rows: $x = 4$, $x + y = 9$ and $y = k$.", steps: ["Row 1 says $x = 4$.", "Row 2 says $4 + y = 9$, so $y = 5$.", "Row 3 says $k = y = 5$. For any other $k$, the point is off the sheet, and $Ax = b$ has no solution."], slips: [
      s([4, 9, 9], "[4, 9, 9]", "Row 2 is $x + y = 9$, because column 1 also has a 1 there. So $y$ is only what is still missing."),
      s([4, 5, 9], "[4, 5, 9]", "The amounts are right. $k$ stands in row 3, and there only column 2 has a 1. So $k = 5$."),
      s([4, 13, 13], "[4, 13, 13]", "In row 2, 4 is already there. Take it away from 9, and don’t add it."),
      s([4, 5, 0], "[4, 5, 0]", "The amounts are right. But they also decide row 3: $0 \\cdot 4 + 1 \\cdot 5$."),
    ] },
    { id: "la-small-change", title: "A change with a small rank", level: "Hard", ask: "A weight matrix has 100 rows and 80 columns. Instead of changing all its numbers, you learn a change $B A$, where $B$ has the shape $100 \\times 4$ and $A$ the shape $4 \\times 80$. How many numbers has the full matrix? How many do $B$ and $A$ have together? And how large can the rank of $BA$ be at most?", fields: [{ label: "Full matrix", answer: 8000 }, { label: "$B$ and $A$ together", answer: 720 }, { label: "Largest rank", answer: 4 }], by: "[100*80, 100*4+4*80, 4]", hint: "Rows times columns gives the numbers of a matrix. Every column of $BA$ is a combination of the columns of $B$.", steps: ["The full matrix has $100 \\cdot 80 = 8000$ numbers.", "$B$ has $100 \\cdot 4 = 400$ and $A$ has $4 \\cdot 80 = 320$, together 720.", "All columns of $BA$ are made from the 4 columns of $B$, so the rank is at most 4. This is the idea of LoRA."], slips: [
      s([8000, 128000, 4], "[8000, 128000, 4]", "You multiplied the two sizes. $B$ and $A$ are stored next to each other, so add $400 + 320$."),
      s([8000, 720, 80], "[8000, 720, 80]", "The counts are right. But the columns of $BA$ are all built from the columns of $B$, and there are only 4 of them."),
      s([8000, 720, 8], "[8000, 720, 8]", "The counts are right. The two fours aren’t added. All columns of $BA$ lie in the span of the 4 columns of $B$."),
      s([180, 188, 4], "[180, 188, 4]", "You added rows and columns. A matrix with 100 rows and 80 columns has 80 numbers in each row."),
    ] },
    { id: "la-ck-columns", title: "Which columns are new?", level: "Hard", ask: "A table has one row for each day and four columns: small cups, large cups, all cups, and takings (15 rupees for a small cup, 25 for a large one). Small and large cups vary independently. What is the rank? Then a column “profit” is added: 10 for each small cup, 18 for each large cup, minus 300 of rent. What is the rank now? And after a column of ones is added as well?", fields: [{ label: "Four columns", answer: 2 }, { label: "With profit", answer: 3 }, { label: "With ones too", answer: 3 }], by: "[2, 3, 3]", hint: "For each column, ask whether you can make it by scaling and adding the others. Can you make a fixed 300 out of cups?", steps: ["All cups is small plus large, and takings is 15 times small plus 25 times large. Only 2 columns are independent.", "Profit contains a fixed $-300$, the same every day. Scaling cups can’t make that, so the rank grows to 3.", "The column of ones is not new any more: profit minus 10 small minus 18 large is $-300$ times it. The rank stays 3."], slips: [
      s([4, 5, 6], "[4, 5, 6]", "You counted the columns. The rank counts only those that can’t be made from the others. All cups, for example, is small plus large."),
      s([2, 2, 3], "[2, 2, 3]", "The first and the last are right. The rent is the trap: the fixed 300 can’t be made from cups, so profit is new."),
      s([2, 3, 4], "[2, 3, 4]", "The first two are right. The ones are hidden in the profit already: it contains $-300$ times that column."),
      s([3, 4, 4], "[3, 4, 4]", "Takings isn’t new: it is 15 times small plus 25 times large. So the four columns have the rank 2, and the others follow from that."),
    ] },
  ],
  "transformations/movement": [
    { id: "la-land", title: "Where does it land?", level: "Easy", ask: "A matrix sends $(1, 0)$ to $(2, 1)$ and $(0, 1)$ to $(-1, 3)$. Where does it send $(3, 2)$?", fields: [{ label: "First number", answer: 4 }, { label: "Second number", answer: 9 }], by: "[3*2+2*(-1), 3*1+2*3]", hint: "$(3, 2)$ is 3 times $(1, 0)$ plus 2 times $(0, 1)$. Do the same with the landing places.", steps: ["Three times the first landing place: $3 \\cdot (2, 1) = (6, 3)$.", "Two times the second one: $2 \\cdot (-1, 3) = (-2, 6)$.", "Together: $(6 - 2, \\; 3 + 6) = (4, 9)$."], slips: [
      s([8, 3], "[3*2+2*1, 3*(-1)+2*3]", "You wrote the landing places as rows. They are the columns of the matrix, $\\begin{pmatrix} 2 & -1 \\\\ 1 & 3 \\end{pmatrix}$."),
      s([8, 9], "[3*2+2*1, 3*1+2*3]", "You lost the minus sign. The second landing place is $(-1, 3)$, so 2 is taken away in the first number."),
      s([1, 4], "[2-1, 1+3]", "That is where $(1, 1)$ lands. Take the first landing place 3 times and the second one 2 times."),
      s([1, 11], "[2*2+3*(-1), 2*1+3*3]", "You swapped the amounts. The point $(3, 2)$ has 3 steps to the right and 2 steps up."),
    ] },
  ],
  "transformations/kinds": [
    { id: "la-quarter", title: "A quarter turn", level: "Easy", ask: "A quarter turn to the left sends $(1, 0)$ to $(0, 1)$, and $(0, 1)$ to $(-1, 0)$. Where does the corner $(4, 1)$ of a sign go? And what is the determinant of this matrix?", fields: [{ label: "First number", answer: -1 }, { label: "Second number", answer: 4 }, { label: "Determinant", answer: 1 }], by: "[0*4-1*1, 1*4+0*1, 0*0-(-1)*1]", hint: "Write the two landing places as columns. Then multiply.", steps: ["The matrix is $\\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$.", "$(4, 1)$ goes to $4 \\cdot (0, 1) + 1 \\cdot (-1, 0) = (-1, 4)$.", "The determinant is $0 \\cdot 0 - (-1) \\cdot 1 = 1$. The turned sign has the same area."], slips: [
      s([1, -4, 1], "[1, -4, 1]", "That is a turn to the right. You wrote the landing places as rows, so the minus came to the wrong place."),
      s([1, 4, -1], "[1, 4, -1]", "You left out the minus. Then the two coordinates only change places, and that is a mirror image. Its determinant is −1."),
      s([-1, 4, -1], "[-1, 4, -1]", "The point is right. In the determinant, minus times minus gives plus: $0 - (-1) \\cdot 1 = 1$."),
      s([-1, 4, 0], "[-1, 4, 0]", "The point is right. The zeros are on the main diagonal, but the other diagonal counts too: $-(-1) \\cdot 1$."),
    ] },
  ],
  "transformations/combining": [
    { id: "la-then", title: "First this, then that", level: "Moderate", ask: "First, the point $(2, 1)$ is reflected: $M = \\begin{pmatrix} -1 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Then it is sheared: $S = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. Where does it end? And what is the top left number of the one matrix that does both?", fields: [{ label: "First number", answer: -1 }, { label: "Second number", answer: 1 }, { label: "Top left number", answer: -1 }], by: "[-2+1, 1, 1*(-1)+1*0]", hint: "Move the point twice, one step at a time. The matrix for both is $SM$, with the first movement on the right.", steps: ["The reflection sends $(2, 1)$ to $(-2, 1)$.", "The shear sends $(-2, 1)$ to $(-2 + 1, \\; 1) = (-1, 1)$.", "$SM = \\begin{pmatrix} -1 & 1 \\\\ 0 & 1 \\end{pmatrix}$, so its top left number is −1. Check: $SM$ sends $(2, 1)$ to $(-2 + 1, \\; 1)$."], slips: [
      s([-3, 1, -1], "[-3, 1, -1]", "You sheared first and reflected afterward. In $SMx$, the matrix next to $x$ acts first, and that is $M$."),
      s([3, 1, 1], "[3, 1, 1]", "That is only the shear. The point has to be reflected first, to $(-2, 1)$."),
      s([-2, 1, -1], "[-2, 1, -1]", "That is only the reflection. Now the shear follows: it adds the second number to the first."),
      s([-1, 1, 1], "[-1, 1, 1]", "The point is right. For the matrix, multiply the first row of $S$ by the first column of $M$: $1 \\cdot (-1) + 1 \\cdot 0$."),
    ] },
  ],
  "transformations/affine": [
    { id: "la-layer", title: "One layer by hand", level: "Easy", ask: "A layer works out $Wx + b$ with $W = \\begin{pmatrix} 2 & 1 \\\\ 0 & 3 \\end{pmatrix}$ and $b = (1, -2)$. What comes out for $x = (1, 2)$? And where does the origin $(0, 0)$ go? Give its first number.", fields: [{ label: "First number", answer: 5 }, { label: "Second number", answer: 4 }, { label: "Origin, first number", answer: 1 }], by: "[2*1+1*2+1, 0*1+3*2-2, 1]", hint: "First the matrix, then the shift. For the origin, only the shift is left.", steps: ["The matrix: $Wx = (2 \\cdot 1 + 1 \\cdot 2, \\; 0 \\cdot 1 + 3 \\cdot 2) = (4, 6)$.", "The shift: $(4 + 1, \\; 6 - 2) = (5, 4)$.", "The origin goes to $0 + b = (1, -2)$. It moves, so the layer is affine, and not linear."], slips: [
      s([4, 6, 0], "[4, 6, 0]", "You left out the shift $b$. A matrix alone would keep the origin, but the layer adds $(1, -2)$ to everything."),
      s([4, 0, 0], "[4, 0, 0]", "You added the shift to $x$ first and multiplied afterward. In $Wx + b$, the matrix acts first."),
      s([5, 4, 0], "[5, 4, 0]", "The first two are right. But the origin moves as well: $W \\cdot (0, 0) + b = b$."),
      s([3, 5, 1], "[3, 5, 1]", "You used the columns of $W$ as rows. The first number is the first row times $x$: $2 \\cdot 1 + 1 \\cdot 2$, and then the shift."),
    ] },
  ],
  "transformations/check": [
    { id: "la-ck-before", title: "Before the turn", level: "Easy", ask: "A quarter turn to the left sends $(x, y)$ to $(-y, x)$. After the turn, a corner of a sign is at $(-3, 5)$. Where was it before?", fields: [{ label: "First number", answer: 5 }, { label: "Second number", answer: 3 }], by: "[5, 3]", hint: "You know the result: $-y = -3$ and $x = 5$.", steps: ["The first number of the result is $-y = -3$, so $y = 3$.", "The second number of the result is $x = 5$.", "The corner was at $(5, 3)$. Check: $(5, 3)$ goes to $(-3, 5)$."], slips: [
      s([-5, -3], "[-5, -3]", "You turned the corner once more to the left. Here you have to go back."),
      s([5, -3], "[5, -3]", "$x$ is right. From $-y = -3$ follows $y = 3$, without a minus."),
      s([3, 5], "[3, 5]", "You only dropped the minus. The turn also exchanges the two numbers."),
    ] },
    { id: "la-ck-paint", title: "How much paint?", level: "Easy", ask: "A sign needs 5 pots of paint. How many pots does it need after it is made 3 times as wide and 2 times as high? Now it is also mirrored. What is the determinant of the whole movement, stretching and mirroring together?", fields: [{ label: "Pots", answer: 30 }, { label: "Determinant", answer: -6 }], by: "[5*3*2, -3*2]", hint: "The determinant is the factor for areas. What does a mirror do to its sign?", steps: ["The matrix $\\begin{pmatrix} 3 & 0 \\\\ 0 & 2 \\end{pmatrix}$ has the determinant 6, so the area is 6 times as large.", "That makes $5 \\cdot 6 = 30$ pots.", "The mirror has the determinant −1. Together: $6 \\cdot (-1) = -6$."], slips: [
      s([25, -5], "[25, -5]", "You added the two factors. An area has a width and a height, so the factors are multiplied: $3 \\cdot 2$."),
      s([30, 6], "[30, 6]", "The pots are right. A mirror turns the picture over, and the determinant shows this with a minus."),
      s([30, 5], "[30, 5]", "The pots are right. The mirror doesn’t take 1 away. It multiplies the determinant by −1."),
    ] },
    { id: "la-ck-origin", title: "Where did the origin go?", level: "Easy", ask: "An affine map is $f(x) = Ax + b$ with $A = \\begin{pmatrix} 1 & 2 \\\\ 0 & 1 \\end{pmatrix}$. It sends the origin to $(3, -1)$. What is the first number of $b$? And where does $(1, 1)$ go?", fields: [{ label: "$b$, first number", answer: 3 }, { label: "$(1, 1)$, first number", answer: 6 }, { label: "$(1, 1)$, second number", answer: 0 }], by: "[3, 1+2+3, 1-1]", hint: "What is $A \\cdot (0, 0)$? So what is left of $f(0, 0)$?", steps: ["$f(0, 0) = A \\cdot (0, 0) + b = b$, so $b = (3, -1)$.", "$A \\cdot (1, 1) = (1 + 2, \\; 1) = (3, 1)$.", "Add the shift: $(3 + 3, \\; 1 - 1) = (6, 0)$."], slips: [
      s([3, 3, 1], "[3, 3, 1]", "$b$ is right. That is where the matrix alone sends $(1, 1)$. The shift is still missing."),
      s([3, 4, 0], "[3, 4, 0]", "$b$ is right. You added the shift to $(1, 1)$ and then used the matrix. In $Ax + b$, the matrix comes first."),
      s([3, 0, 2], "[3, 0, 2]", "$b$ is right. Add the shift, and don’t take it away."),
    ] },
    { id: "la-read", title: "Read the matrix", level: "Moderate", ask: "A matrix has moved the gray square. The picture shows where its corners $P = (1, 0)$ and $Q = (0, 1)$ are now. What is the matrix? And how many times as large is the area of the blue shape as that of the square?", fields: [{ label: "Top left", answer: 2 }, { label: "Top right", answer: -1 }, { label: "Bottom left", answer: 1 }, { label: "Bottom right", answer: 1 }, { label: "Times as large", answer: 3 }], by: "[2, -1, 1, 1, 2*1-(-1)*1]", hint: "The first column of the matrix is the place where $(1, 0)$ lands. What is the second one?", steps: ["$P = (1, 0)$ lands on $(2, 1)$. This is the first column.", "$Q = (0, 1)$ lands on $(-1, 1)$. This is the second column.", "The matrix is $\\begin{pmatrix} 2 & -1 \\\\ 1 & 1 \\end{pmatrix}$.", "Its determinant is $2 \\cdot 1 - (-1) \\cdot 1 = 3$, so the area is 3 times as large."], slips: [
      s([2, 1, -1, 1, 3], "[2, 1, -1, 1, 2*1-1*(-1)]", "The area is right. But you wrote the two places as rows. The place of $P$ is the first **column**, from top to bottom."),
      s([-1, 2, 1, 1, 3], "[-1, 2, 1, 1, abs(-1*1-2*1)]", "The columns are swapped. The first column belongs to $P = (1, 0)$, and the second to $Q = (0, 1)$."),
      s([-1, 2, 1, 1, -3], "[-1, 2, 1, 1, -1*1-2*1]", "The columns are swapped. The first column belongs to $P = (1, 0)$, and the second to $Q = (0, 1)$. And an area has no minus."),
      s([2, -1, 1, 1, 1], "[2, -1, 1, 1, 2*1+(-1)*1]", "The matrix is right. The determinant is $ad - bc$. Here $bc$ is $-1$, and taking $-1$ away adds 1."),
      s([2, -1, 1, 1, 2], "[2, -1, 1, 1, 2*1]", "The matrix is right. For the area, you multiplied only the diagonal. The part $bc = -1$ still has to be taken away."),
    ] },
    { id: "la-sum-rule", title: "Two clues", level: "Moderate", ask: "You don’t know the matrix $A$, but you know that $A$ sends $(1, 0)$ to $(2, 1)$ and $(1, 1)$ to $(5, 3)$. Where does it send $(0, 1)$? And what is the determinant of $A$?", fields: [{ label: "First number", answer: 3 }, { label: "Second number", answer: 2 }, { label: "Determinant", answer: 1 }], by: "[5-2, 3-1, 2*2-3*1]", hint: "$(1, 1)$ is $(1, 0) + (0, 1)$. What does linear say about the sum?", steps: ["$A$ is linear, so $A(1, 1) = A(1, 0) + A(0, 1)$.", "So $A(0, 1) = (5, 3) - (2, 1) = (3, 2)$.", "The columns are $(2, 1)$ and $(3, 2)$, so the determinant is $2 \\cdot 2 - 3 \\cdot 1 = 1$."], slips: [
      s([7, 4, 1], "[7, 4, 1]", "You added the two places. $(0, 1)$ is $(1, 1)$ **minus** $(1, 0)$, so subtract."),
      s([5, 3, 1], "[5, 3, 1]", "$(5, 3)$ is the image of $(1, 1)$. It already contains the first column. Take that away."),
      s([3, 2, 7], "[3, 2, 7]", "The place is right. The determinant is $ad - bc$, so subtract: $4 - 3$."),
      s([-3, -2, -1], "[-3, -2, -1]", "You subtracted in the wrong order. Start with the image of $(1, 1)$ and take the image of $(1, 0)$ away."),
    ] },
    { id: "la-turned-sign", title: "An odd angle", level: "Moderate", ask: "A sign is turned by an angle with $\\cos\\theta = 0.6$ and $\\sin\\theta = 0.8$. Where does its corner $(5, 10)$ go? And how far is the corner from the origin afterward? Give two decimals.", fields: [{ label: "First number", answer: -5 }, { label: "Second number", answer: 10 }, { label: "Distance", answer: 11.18 }], by: "[0.6*5-0.8*10, 0.8*5+0.6*10, math.sqrt(125)]", hint: "The rotation matrix is $\\begin{pmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{pmatrix}$. For the distance, think before you calculate: does a turn change it?", steps: ["First number: $0.6 \\cdot 5 - 0.8 \\cdot 10 = 3 - 8 = -5$.", "Second number: $0.8 \\cdot 5 + 0.6 \\cdot 10 = 4 + 6 = 10$.", "A turn keeps lengths: $\\sqrt{25 + 100} = \\sqrt{125} \\approx 11.18$, before and after."], slips: [
      s([11, 2, 11.18], "[0.6*5+0.8*10, -0.8*5+0.6*10, math.sqrt(125)]", "You turned to the right. The minus belongs in the top right corner of the matrix, and not in the bottom left."),
      s([11, 10, 14.866], "[0.6*5+0.8*10, 0.8*5+0.6*10, math.sqrt(221)]", "You left out the minus. Then it isn’t a turn any more, and the distance changes. A turn never changes it."),
      s([-5, 10, 15], "[-5, 10, 15]", "The corner is right. The distance isn’t the sum of the sides. Use Pythagoras: $\\sqrt{25 + 100}$."),
      s([-5, 10, 8.66], "[-5, 10, math.sqrt(75)]", "The corner is right. For the distance, square both numbers before you add: $(-5)^2$ is $+25$."),
    ] },
    { id: "la-one-layer", title: "Two layers in one", level: "Moderate", ask: "A network without bends has two layers: first $W_1 = \\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$, then $W_2 = \\begin{pmatrix} 1 & 0 \\\\ 1 & 1 \\end{pmatrix}$. What single matrix does the same?", fields: [{ label: "Top left", answer: 1 }, { label: "Top right", answer: 1 }, { label: "Bottom left", answer: 1 }, { label: "Bottom right", answer: 3 }], by: "[1*1+0*0, 1*1+0*2, 1*1+1*0, 1*1+1*2]", hint: "The first layer stands on the right: $W_2 W_1$.", steps: ["The first layer acts first, so the product is $W_2 W_1$.", "First row of $W_2$, $(1, 0)$, times the columns of $W_1$: 1 and 1.", "Second row, $(1, 1)$: $1 + 0 = 1$ and $1 + 2 = 3$. One layer with $\\begin{pmatrix} 1 & 1 \\\\ 1 & 3 \\end{pmatrix}$ does the work of both."], slips: [
      s([2, 1, 2, 2], "[1*1+1*1, 1*0+1*1, 0*1+2*1, 0*0+2*1]", "That is $W_1 W_2$, with the second layer acting first. The first layer has to stand on the right, next to $x$."),
      s([1, 0, 0, 2], "[1, 0, 0, 2]", "You multiplied the numbers in the same places. One movement after the other needs the matrix product, row times column."),
      s([2, 1, 1, 3], "[2, 1, 1, 3]", "You added the two matrices. That would add the two results, and not send one into the other."),
    ] },
    { id: "la-ck-flat", title: "Two points, one shadow", level: "Moderate", ask: "For which $k$ does $\\begin{pmatrix} 2 & 6 \\\\ 3 & k \\end{pmatrix}$ press the whole plane onto a line? With this $k$, the point $(0, 1)$ lands on the same place as a point $(x, 0)$. What is $x$?", fields: [{ label: "$k$", answer: 9 }, { label: "$x$", answer: 3 }], by: "[6*3/2, 6/2]", hint: "Pressed flat means that the determinant is 0. Then both columns lie on one line.", steps: ["The determinant is $2k - 18$. It is 0 for $k = 9$.", "$(0, 1)$ lands on the second column, $(6, 9)$.", "$(x, 0)$ lands on $x \\cdot (2, 3)$, and that is $(6, 9)$ for $x = 3$. Two points share one place, so the movement can’t be undone."], slips: [
      s([4, 3], "[4, 3]", "$x$ is right. $2 \\cdot 4 - 6 \\cdot 3$ is −10, and not 0. The product $2k$ must be 18."),
      s([9, 6], "[9, 6]", "$k$ is right. $(6, 0)$ lands on $(12, 18)$. How many times is $(2, 3)$ contained in $(6, 9)$?"),
      s([-9, 3], "[-9, 3]", "The determinant is $ad - bc$, so $2k - 18$. You added the second product."),
    ] },
    { id: "la-ck-second", title: "The second movement", level: "Hard", ask: "First, a sign is turned a quarter to the left with $R = \\begin{pmatrix} 0 & -1 \\\\ 1 & 0 \\end{pmatrix}$. Then a second movement $S$ follows. Both together are $SR = \\begin{pmatrix} 0 & -2 \\\\ 3 & 0 \\end{pmatrix}$. What is $S$?", fields: [{ label: "Top left", answer: 2 }, { label: "Top right", answer: 0 }, { label: "Bottom left", answer: 0 }, { label: "Bottom right", answer: 3 }], by: "[2, 0, 0, 3]", hint: "After the turn, $(1, 0)$ stands at $(0, 1)$. In the end it is at the first column, $(0, 3)$. So what does $S$ do to $(0, 1)$?", steps: ["$R$ sends $(1, 0)$ to $(0, 1)$, and in the end it is at $(0, 3)$. So $S$ sends $(0, 1)$ to $(0, 3)$, its second column.", "$R$ sends $(0, 1)$ to $(-1, 0)$, and in the end it is at $(-2, 0)$. So $S$ sends $(1, 0)$ to $(2, 0)$, its first column.", "$S = \\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$. It stretches 2 times across and 3 times up."], slips: [
      s([3, 0, 0, 2], "[3, 0, 0, 2]", "That is right if $S$ acts before the turn. Here it comes after it, so follow the points through $R$ first."),
      s([0, 2, 3, 0], "[0, 2, 3, 0]", "You used the places where $(1, 0)$ and $(0, 1)$ end, without the turn in between. $S$ receives points that are turned already."),
      s([-2, 0, 0, 3], "[-2, 0, 0, 3]", "You lost a sign. $S$ sends $(-1, 0)$ to $(-2, 0)$, so it sends $(1, 0)$ to $(2, 0)$."),
    ] },
    { id: "la-ck-bend", title: "With and without the bend", level: "Hard", ask: "A small network first works out $h = Wx$ with $W = \\begin{pmatrix} 1 & 1 \\\\ 1 & -1 \\end{pmatrix}$. Then ReLU turns negative numbers in $h$ into 0. The output is $2h_1 + h_2 + 1$. The input is $x = (1, -2)$. What are $h_1$ and $h_2$ after ReLU, and what is the output? And what would the output be without ReLU?", fields: [{ label: "$h_1$ after ReLU", answer: 0 }, { label: "$h_2$ after ReLU", answer: 3 }, { label: "Output", answer: 4 }, { label: "Without ReLU", answer: 2 }], by: "[max(0,1-2), max(0,1+2), 2*0+3+1, 2*(-1)+3+1]", hint: "Work out $Wx$ first. One of its two numbers is negative.", steps: ["$Wx = (1 - 2, \\; 1 + 2) = (-1, 3)$. After ReLU it is $(0, 3)$.", "The output is $2 \\cdot 0 + 3 + 1 = 4$.", "Without ReLU: $2 \\cdot (-1) + 3 + 1 = 2$. The bend has changed the result, so the network is no longer one single matrix with a shift."], slips: [
      s([-1, 3, 2, 2], "[-1, 3, 2, 2]", "You left ReLU out. It turns the −1 into 0 before the next layer."),
      s([1, 3, 6, 2], "[1, 3, 6, 2]", "ReLU doesn’t drop the minus sign. It turns every negative number into 0."),
      s([0, 3, 3, 1], "[0, 3, 3, 1]", "The hidden numbers are right. In both outputs, the shift of 1 is missing."),
    ] },
  ],
  "products/dot": [
    { id: "la-dot", title: "Agree or clash?", level: "Easy", ask: "Two customers answered three questions: $u = (2, 1, 3)$ and $v = (4, -2, 1)$. What is $u \\cdot v$? And for which $k$ is $(k, -4)$ perpendicular to $(2, 3)$?", fields: [{ label: "$u \\cdot v$", answer: 9 }, { label: "$k$", answer: 6 }], by: "[2*4+1*(-2)+3*1, 4*3/2]", hint: "Perpendicular means that the dot product is 0: $2k + 3 \\cdot (-4) = 0$.", steps: ["The three products are $8$, $-2$ and $3$.", "Their sum is $8 - 2 + 3 = 9$.", "For $k$: $2k - 12 = 0$, so $k = 6$."], slips: [
      s([13, 6], "[8+2+3, 6]", "$k$ is right. In the first, one product is negative: $1 \\cdot (-2) = -2$. The customers clash there, so it is taken away."),
      s([9, -6], "[9, -6]", "The first is right. $2k + 3 \\cdot (-4) = 0$ means $2k = 12$, so $k$ is positive."),
      s([18, 6], "[6*3, 6]", "$k$ is right. You added each list first and multiplied the sums. Multiply in pairs, and then add."),
      s([9, 4], "[9, 4]", "The first is right. You made the two sides $k$ and 4 equal. Each number is multiplied by its partner first: $2k = 3 \\cdot 4$."),
    ] },
  ],
  "products/length": [
    { id: "la-apart", title: "How far apart?", level: "Easy", ask: "Let $u = (1, 2, 2)$ and $v = (4, 6, 2)$. How long is $u$? And how far is $u$ from $v$?", fields: [{ label: "Length of $u$", answer: 3 }, { label: "Distance", answer: 5 }], by: "[math.sqrt(1+4+4), math.sqrt(9+16+0)]", hint: "For the distance, work out $v - u$ first. Then take its length.", steps: ["$\\lVert u \\rVert = \\sqrt{1 + 4 + 4} = \\sqrt{9} = 3$.", "The difference is $v - u = (3, 4, 0)$.", "Its length is $\\sqrt{9 + 16 + 0} = 5$."], slips: [
      s([9, 25], "[9, 25]", "You forgot the roots. $9$ and $25$ are the squares of the two lengths."),
      s([3, 10.247], "[3, math.sqrt(25+64+16)]", "The length is right. For the distance, you added the vectors. Take the difference: from $u$ to $v$."),
      s([5, 7], "[5, 7]", "You added the numbers without squaring them. That is the way along the streets. The length takes squares, a sum and a root."),
      s([3, 4.483], "[3, math.sqrt(16+36+4)-3]", "The length is right. The difference of two lengths isn’t the distance. Take the difference of the vectors first, and then its length."),
    ] },
  ],
  "products/angle": [
    { id: "la-cosine", title: "Only the direction", level: "Moderate", ask: "Let $u = (3, 4)$ and $v = (8, 6)$. What is $u \\cdot v$, and what is their cosine similarity?", fields: [{ label: "$u \\cdot v$", answer: 48 }, { label: "Cosine similarity", answer: 0.96 }], by: "[3*8+4*6, 48/(5*10)]", hint: "The lengths are whole numbers. Divide the dot product by both of them.", steps: ["The dot product: $24 + 24 = 48$.", "The lengths: $\\lVert u \\rVert = 5$ and $\\lVert v \\rVert = \\sqrt{64 + 36} = 10$.", "The cosine similarity: $\\frac{48}{5 \\cdot 10} = 0.96$. The two almost point the same way."], slips: [
      s([48, 9.6], "[48, 48/5]", "You divided by the length of $u$ only. A cosine is never above 1, so 9.6 can’t be right. Divide by 10 as well."),
      s([48, 3.2], "[48, 48/15]", "You divided by the sum of the lengths. In the formula they are multiplied: $5 \\cdot 10$."),
      s([48, 0.019], "[48, 48/(25*100)]", "You divided by the squares of the lengths. Take the roots first: 5 and 10."),
      s([48, 16.26], "[48, math.degrees(math.acos(0.96))]", "That is the angle in degrees, about 16.3. The question asks for its cosine."),
    ] },
  ],
  "products/norms": [
    { id: "la-three-norms", title: "Three ways to measure", level: "Easy", ask: "Measure $v = (-2, 3, 6)$ in three ways. What are its L1 norm, its L2 norm and its max norm?", fields: [{ label: "L1", answer: 11 }, { label: "L2", answer: 7 }, { label: "Max", answer: 6 }], by: "[2+3+6, math.sqrt(4+9+36), 6]", hint: "For L1, use the sizes without signs. For L2, square, add and take the root.", steps: ["L1: $2 + 3 + 6 = 11$.", "L2: $\\sqrt{4 + 9 + 36} = \\sqrt{49} = 7$.", "Max: the largest size is 6."], slips: [
      s([7, 7, 6], "[7, 7, 6]", "You kept the minus sign in the L1 norm: $-2 + 3 + 6 = 7$. A step to the left is still a step, so count 2."),
      s([11, 49, 6], "[11, 49, 6]", "The L2 norm still needs its root: $\\sqrt{49}$."),
      s([11, 6.403, 6], "[11, math.sqrt(41), 6]", "You took $(-2)^2$ as −4. A square is never negative: $4 + 9 + 36$."),
      s([7, 11, 6], "[7, 11, 6]", "You swapped the two names, and L1 is the one without squares. L2 is the one with squares and a root."),
    ] },
  ],
  "products/check": [
    { id: "la-ck-second-price", title: "A missing taste", level: "Easy", ask: "A customer has the taste $(3, k)$. The dot product with $(2, 5)$ is 26. What is $k$? And what is the dot product of this customer with $(5, -2)$?", fields: [{ label: "$k$", answer: 4 }, { label: "Dot product with $(5, -2)$", answer: 7 }], by: "[(26-3*2)/5, 3*5-2*4]", hint: "Write the dot product down: $3 \\cdot 2 + k \\cdot 5 = 26$.", steps: ["$6 + 5k = 26$, so $5k = 20$.", "$k = 4$.", "$(3, 4) \\cdot (5, -2) = 15 - 8 = 7$."], slips: [
      s([20, -25], "[20, -25]", "You found $5k = 20$. One step is missing: divide by 5."),
      s([4, 23], "[4, 23]", "$k$ is right. In the second product, $4 \\cdot (-2)$ is negative, so it is taken away."),
      s([5.2, 4.6], "[5.2, 4.6]", "You divided 26 by 5. A part of the 26 comes from the first pair, $3 \\cdot 2$. Take that away first."),
    ] },
    { id: "la-ck-detour", title: "The cart and the bird", level: "Easy", ask: "From the storeroom to the new stand, it is 5 blocks to the east and 12 blocks to the south. The cart follows the streets, and a bird flies straight. How many blocks does each of them cover? And how many does the bird save?", fields: [{ label: "Cart", answer: 17 }, { label: "Bird", answer: 13 }, { label: "Saved", answer: 4 }], by: "[5+12, math.hypot(5,12), 17-13]", hint: "One of them is the L1 norm of $(5, -12)$, the other the L2 norm.", steps: ["The cart: $5 + 12 = 17$, the L1 norm.", "The bird: $\\sqrt{25 + 144} = \\sqrt{169} = 13$, the L2 norm.", "The bird saves $17 - 13 = 4$ blocks."], slips: [
      s([13, 17, 4], "[13, 17, 4]", "The two are swapped. The straight way is never longer than the way along the streets."),
      s([-7, 13, 20], "[-7, 13, 20]", "Going south still costs blocks. For the cart, add the sizes: $5 + 12$."),
      s([17, 169, 152], "[17, 169, 152]", "The cart is right. For the bird, take the root of 169. The straight way can’t be longer."),
    ] },
    { id: "la-ck-stretch", title: "Stretch and turn around", level: "Easy", ask: "The arrow $v$ has the length 5. How long is $3v$? How long is $-v$? And what is $v \\cdot v$?", fields: [{ label: "$\\lVert 3v \\rVert$", answer: 15 }, { label: "$\\lVert -v \\rVert$", answer: 5 }, { label: "$v \\cdot v$", answer: 25 }], by: "[3*5, 5, 5*5]", hint: "You don’t need the numbers of $v$. The length is the root of $v \\cdot v$.", steps: ["Three times the arrow is three times as long: 15.", "A minus turns the arrow around, and the length stays 5.", "$\\sqrt{v \\cdot v} = 5$, so $v \\cdot v = 25$."], slips: [
      s([15, -5, 25], "[15, -5, 25]", "The first and the last are right. A length is never negative. The minus only changes the direction."),
      s([15, 5, 5], "[15, 5, 5]", "The first two are right. $v \\cdot v$ is the length squared."),
      s([45, 5, 25], "[45, 5, 25]", "The last two are right. The factor 9 belongs to $(3v) \\cdot (3v)$. The length grows by the factor 3 only."),
    ] },
    { id: "la-ck-zero", title: "What does zero mean?", level: "Moderate", ask: "For $u = (6, 8)$ and $v = (4, -3)$, somebody works out the dot product and says: “It is a small number, so the two are close together.” What is the dot product? What is the angle between the arrows in degrees? And what is the distance between their tips? Two decimals are enough.", fields: [{ label: "Dot product", answer: 0 }, { label: "Angle", answer: 90 }, { label: "Distance", answer: 11.18 }], by: "[6*4-8*3, 90, math.hypot(2,11)]", hint: "The dot product speaks about the direction. For closeness, work out the length of $u - v$.", steps: ["$u \\cdot v = 24 - 24 = 0$.", "The cosine is 0, so the arrows stand at a right angle, 90 degrees.", "$u - v = (2, 11)$, with the length $\\sqrt{4 + 121} \\approx 11.18$. They aren’t close at all."], slips: [
      s([48, 16.26, 11.18], "[48, math.degrees(math.acos(0.96)), math.hypot(2,11)]", "The distance is right. In the dot product, $8 \\cdot (-3)$ is negative, so the two products cancel."),
      s([0, 0, 11.18], "[0, 0, math.hypot(2,11)]", "A dot product of 0 doesn’t mean an angle of 0. Which angle has the cosine 0?"),
      s([0, 90, 5.385], "[0, 90, math.hypot(2,5)]", "The first two are right. $8 - (-3)$ is 11, and not 5."),
    ] },
    { id: "la-most-alike", title: "Whom do you ask?", level: "Moderate", ask: "A new customer has the taste $(1, 2)$. Two regulars are $A = (2, 3)$ and $B = (6, 2)$. Work out both dot products and both cosine similarities. Two decimals are enough.", fields: [{ label: "Dot product with $A$", answer: 8 }, { label: "Dot product with $B$", answer: 10 }, { label: "Cosine with $A$", answer: 0.992 }, { label: "Cosine with $B$", answer: 0.707 }], by: "[8, 10, 8/math.sqrt(5*13), 10/math.sqrt(5*40)]", hint: "The squared lengths are 5, 13 and 40. Divide each dot product by $\\sqrt{5}$ and by the other length.", steps: ["Dot products: $2 + 6 = 8$ and $6 + 4 = 10$.", "With $A$: $\\frac{8}{\\sqrt{5} \\cdot \\sqrt{13}} \\approx 0.99$. With $B$: $\\frac{10}{\\sqrt{5} \\cdot \\sqrt{40}} \\approx 0.71$.", "$B$ has the larger dot product, but only because the arrow is longer. The direction of $A$ fits better."], slips: [
      s([8, 10, 0.123, 0.05], "[8, 10, 8/65, 10/200]", "You divided by the squared lengths. Take the roots of 5, 13 and 40 first."),
      s([8, 10, 2.219, 1.581], "[8, 10, 8/math.sqrt(13), 10/math.sqrt(40)]", "You divided by one length only. The new customer’s length, $\\sqrt{5}$, belongs in the formula too. No cosine is above 1."),
      s([8, 10, 0.707, 0.992], "[8, 10, 0.707, 0.992]", "The dot products are right, but the cosines are swapped. The larger dot product doesn’t have to belong to the larger cosine."),
    ] },
    { id: "la-half-turn", title: "Dot, angle and distance", level: "Moderate", ask: "Let $u = (2, 1)$ and $v = (1, 3)$. What is their dot product, the angle between them in degrees, and the distance between their tips? Two decimals are enough.", fields: [{ label: "Dot product", answer: 5 }, { label: "Angle", answer: 45 }, { label: "Distance", answer: 2.236 }], by: "[5, math.degrees(math.acos(5/math.sqrt(50))), math.sqrt(5)]", hint: "The lengths are $\\sqrt{5}$ and $\\sqrt{10}$. Their product is $\\sqrt{50} \\approx 7.071$.", steps: ["The dot product is $2 \\cdot 1 + 1 \\cdot 3 = 5$.", "$\\cos\\theta = \\frac{5}{\\sqrt{50}} \\approx 0.707$, and that belongs to 45 degrees.", "The difference is $(1, -2)$, so the distance is $\\sqrt{1 + 4} \\approx 2.24$."], slips: [
      s([5, 0.707, 2.236], "[5, 0.707, 2.236]", "You stopped at the cosine. To get the angle, use the inverse cosine: which angle has the cosine 0.707?"),
      s([5, 45, 5], "[5, 45, 5]", "The first two are right. For the distance, take $(2 - 1, \\; 1 - 3) = (1, -2)$. You used the sum, $(3, 4)$."),
      s([5, 0.785, 2.236], "[5, 0.785, 2.236]", "Your calculator gives the angle in radians. Multiply by $\\frac{180}{\\pi}$, or set it to degrees."),
      s([5, 45, 0.926], "[5, 45, math.sqrt(10)-math.sqrt(5)]", "The first two are right. The difference of the lengths isn’t the distance. Subtract the vectors first."),
    ] },
    { id: "la-ck-sum-length", title: "How long is the sum?", level: "Moderate", ask: "You know only three numbers: $\\lVert u \\rVert = 3$, $\\lVert v \\rVert = 4$ and $u \\cdot v = 6$. What is the angle between $u$ and $v$ in degrees? And how long is $u + v$? Two decimals are enough.", fields: [{ label: "Angle", answer: 60 }, { label: "Length of $u + v$", answer: 6.083 }], by: "[math.degrees(math.acos(6/12)), math.sqrt(9+2*6+16)]", hint: "The squared length of $u + v$ is $(u + v) \\cdot (u + v)$. Multiply it out.", steps: ["$\\cos\\theta = \\frac{6}{3 \\cdot 4} = 0.5$, so the angle is 60 degrees.", "$(u + v) \\cdot (u + v) = u \\cdot u + 2\\,(u \\cdot v) + v \\cdot v = 9 + 12 + 16 = 37$.", "The length is $\\sqrt{37} \\approx 6.08$."], slips: [
      s([60, 7], "[60, 7]", "The angle is right. Lengths add up only if both arrows point the same way, and here there are 60 degrees between them."),
      s([60, 5], "[60, 5]", "The angle is right. $\\sqrt{9 + 16}$ is only correct at a right angle. The part $2\\,(u \\cdot v)$ is missing."),
      s([60, 5.568], "[60, math.sqrt(31)]", "The angle is right. $u \\cdot v$ and $v \\cdot u$ both appear, so 6 is added twice."),
      s([0.5, 6.083], "[0.5, math.sqrt(37)]", "The length is right. 0.5 is the cosine. Which angle has it?"),
    ] },
    { id: "la-photo-search", title: "Search by meaning", level: "Hard", ask: "A photo search turns each picture and each search into a vector of length 1. The search is $q = (0.6, 0.8)$. Two pictures are $a = (1, 0)$ and $b = (0, 1)$. What are the two cosine similarities? And how far is $q$ from the better picture? Two decimals are enough.", fields: [{ label: "Cosine with $a$", answer: 0.6 }, { label: "Cosine with $b$", answer: 0.8 }, { label: "Distance to the better one", answer: 0.632 }], by: "[0.6, 0.8, math.sqrt(0.36+0.04)]", hint: "All lengths are 1, so there is nothing to divide by. The better picture is the one with the larger cosine.", steps: ["The dot products are $0.6 \\cdot 1 + 0.8 \\cdot 0 = 0.6$ and $0.6 \\cdot 0 + 0.8 \\cdot 1 = 0.8$. With lengths of 1, they are already the cosines.", "So $b$ is the better picture.", "$q - b = (0.6, -0.2)$, and its length is $\\sqrt{0.36 + 0.04} \\approx 0.63$."], slips: [
      s([0.6, 0.8, 0.894], "[0.6, 0.8, math.sqrt(0.16+0.64)]", "The cosines are right. You measured the distance to $a$. The better picture has the larger cosine, so take $b$."),
      s([0.6, 0.8, 0.4], "[0.6, 0.8, 0.4]", "The cosines are right. For the distance, you still need the root: $\\sqrt{0.4}$."),
      s([0.6, 0.8, 0.2], "[0.6, 0.8, 0.2]", "The cosines are right. $1 - 0.8$ isn’t the distance. Subtract the vectors, and take the length of $(0.6, -0.2)$."),
    ] },
    { id: "la-ck-texts", title: "A short and a long text", level: "Hard", ask: "A program counts three words in each text. Text A has the counts $(1, 2, 0)$. Text B is ten times as long about the same subject: $(10, 20, 0)$. Text C is short, about something else: $(2, 1, 1)$. What are the cosine similarity and the distance between A and B, and then between A and C? Two decimals are enough.", fields: [{ label: "Cosine of A and B", answer: 1 }, { label: "Distance of A and B", answer: 20.125 }, { label: "Cosine of A and C", answer: 0.73 }, { label: "Distance of A and C", answer: 1.732 }], by: "[50/math.sqrt(5*500), math.sqrt(81+324), 4/math.sqrt(5*6), math.sqrt(3)]", hint: "B is 10 times A. What does that say about the angle between them?", steps: ["A and B point the same way, so the cosine is 1. The difference is $(9, 18, 0)$, with the length $\\sqrt{405} \\approx 20.12$.", "For A and C, the dot product is $2 + 2 + 0 = 4$, and the cosine is $\\frac{4}{\\sqrt{5} \\cdot \\sqrt{6}} \\approx 0.73$.", "The difference is $(1, -1, 1)$, with the length $\\sqrt{3} \\approx 1.73$. By distance, C seems closer. The cosine finds the text on the same subject."], slips: [
      s([10, 20.125, 0.73, 1.732], "[10, math.sqrt(405), 4/math.sqrt(30), math.sqrt(3)]", "A cosine is never above 1. B is 10 times as long as A, but the cosine looks only at the direction."),
      s([1, 20.125, 0.133, 1.732], "[1, math.sqrt(405), 4/30, math.sqrt(3)]", "One number is wrong: for the cosine of A and C, divide by the lengths, $\\sqrt{5}$ and $\\sqrt{6}$, and not by their squares."),
      s([1, 27, 0.73, 3], "[1, 27, 4/math.sqrt(30), 3]", "The cosines are right. You added the sizes of the differences. That is the L1 norm. The usual distance squares, adds and takes the root."),
    ] },
  ],
  "orthogonality/projection": [
    { id: "la-shadow", title: "Another cable", level: "Easy", ask: "A power line runs from the origin along $a = (1, 2)$. A stand is at $b = (7, 4)$. What is $c$, and at which point of the line does the shortest cable start?", fields: [{ label: "$c$", answer: 3 }, { label: "First number", answer: 3 }, { label: "Second number", answer: 6 }], by: "[15/5, 15/5*1, 15/5*2]", hint: "Work out $a \\cdot b$ and $a \\cdot a$ first. Then $c$ tells you how many times to take $a$.", steps: ["$a \\cdot b = 7 + 8 = 15$ and $a \\cdot a = 1 + 4 = 5$, so $c = 3$.", "The point is $3 \\cdot (1, 2) = (3, 6)$.", "Check the error: $(7, 4) - (3, 6) = (4, -2)$, and $(4, -2) \\cdot (1, 2) = 4 - 4 = 0$."], slips: [
      s([15, 15, 30], "[15, 15, 30]", "You didn’t divide by $a \\cdot a$. The point $(15, 30)$ is far beyond the stand."),
      s([6.708, 6.708, 13.416], "[15/math.sqrt(5), 15/math.sqrt(5), 30/math.sqrt(5)]", "You divided by the length of $a$. The formula has $a \\cdot a$, the length squared, which is 5."),
      s([3, 4, -2], "[3, 4, -2]", "$c$ is right. But $(4, -2)$ is the error, the cable itself. The question asks for the point where it starts, $c \\cdot a$."),
      s([0.231, 1.615, 0.923], "[15/65, 15/65*7, 15/65*4]", "You projected the wrong way: the line onto the stand. Divide by $a \\cdot a$, because $a$ is the direction of the line."),
    ] },
  ],
  "orthogonality/orthonormal": [
    { id: "la-two-shadows", title: "Two dot products", level: "Easy", ask: "The vectors $q_1 = (0.6, 0.8)$ and $q_2 = (-0.8, 0.6)$ are orthonormal. What are the coordinates of $b = (5, 10)$ in this basis?", fields: [{ label: "Along $q_1$", answer: 11 }, { label: "Along $q_2$", answer: 2 }], by: "[0.6*5+0.8*10, -0.8*5+0.6*10]", hint: "No system is needed. Each coordinate is one dot product.", steps: ["$q_1 \\cdot b = 0.6 \\cdot 5 + 0.8 \\cdot 10 = 3 + 8 = 11$.", "$q_2 \\cdot b = -0.8 \\cdot 5 + 0.6 \\cdot 10 = -4 + 6 = 2$.", "Check: $11 \\cdot (0.6, 0.8) + 2 \\cdot (-0.8, 0.6) = (5, 10)$."], slips: [
      s([11, 10], "[11, 10]", "You lost the minus of $q_2$: $-0.8 \\cdot 5 = -4$. Then $-4 + 6 = 2$."),
      s([-5, 10], "[-5, 10]", "You used the vectors as columns and multiplied by $b$. That moves $b$ to a new place. For the address, take the dot product with each vector."),
      s([2, 11], "[2, 11]", "The two are swapped. The first coordinate belongs to $q_1$."),
      s([2.2, 0.4], "[11/5, 2/5]", "You divided the results. The vectors already have the length 1, so there is nothing to divide by."),
    ] },
  ],
  "orthogonality/least-squares": [
    { id: "la-best-line", title: "The nearest line", level: "Moderate", ask: "In weeks 0, 1 and 2, a stand sells 3, 4 and 11 crates. The normal equations are $\\begin{pmatrix} 3 & 3 \\\\ 3 & 5 \\end{pmatrix} \\begin{pmatrix} w_0 \\\\ w_1 \\end{pmatrix} = \\begin{pmatrix} 18 \\\\ 26 \\end{pmatrix}$. What are the start and the slope of the best line? And what is the error in week 0, sales minus line?", fields: [{ label: "Start $w_0$", answer: 2 }, { label: "Slope $w_1$", answer: 4 }, { label: "Error in week 0", answer: 1 }], by: "[2, (26-18)/2, 3-2]", hint: "Take the first equation away from the second. Then only the slope is left.", steps: ["Row 2 minus row 1: $2 w_1 = 8$, so $w_1 = 4$.", "Row 1: $3 w_0 + 12 = 18$, so $w_0 = 2$.", "The line starts at 2, and the sales in week 0 were 3, so the error is 1. All errors are 1, −2, 1."], slips: [
      s([3, 4, 0], "[3, 4, 0]", "You drew the line through the first and the last point. Then week 1 is off by 3. The best line spreads the errors."),
      s([4, 2, -1], "[4, 2, -1]", "Start and slope are swapped. $w_1$ belongs to the second column, the one with the weeks."),
      s([2, 4, -1], "[2, 4, -1]", "The line is right. The error is sales minus line: $3 - 2$."),
      s([6, 4, -3], "[6, 4, -3]", "The slope is right. In the first row, take $3 \\cdot 4$ away before you divide: $3 w_0 = 18 - 12$."),
    ] },
  ],
  "orthogonality/rotations": [
    { id: "la-turn-back", title: "Turn it back", level: "Moderate", ask: "$Q = \\begin{pmatrix} 0.6 & -0.8 \\\\ 0.8 & 0.6 \\end{pmatrix}$ turned a point, and it is now at $(10, 5)$. Where was it before? And how long is its vector? Two decimals are enough.", fields: [{ label: "First number", answer: 10 }, { label: "Second number", answer: -5 }, { label: "Length", answer: 11.18 }], by: "[0.6*10+0.8*5, -0.8*10+0.6*5, math.sqrt(125)]", hint: "The inverse of an orthogonal matrix is its transpose. And what does a turn do to a length?", steps: ["$Q^T = \\begin{pmatrix} 0.6 & 0.8 \\\\ -0.8 & 0.6 \\end{pmatrix}$.", "$Q^T \\begin{pmatrix} 10 \\\\ 5 \\end{pmatrix} = \\begin{pmatrix} 6 & + & 4 \\\\ -8 & + & 3 \\end{pmatrix} = \\begin{pmatrix} 10 \\\\ -5 \\end{pmatrix}$.", "The length is $\\sqrt{100 + 25} \\approx 11.18$, before and after the turn."], slips: [
      s([2, 11, 11.18], "[2, 11, 11.1803]", "You turned the point once more. To go back, use the transpose, with rows and columns swapped."),
      s([10, 11, 14.866], "[10, 11, math.sqrt(221)]", "A minus is missing in the second row of $Q^T$: $-0.8 \\cdot 10 + 0.6 \\cdot 5$. The changed length is a warning."),
      s([10, -5, 15], "[10, -5, 15]", "The point is right. For the length, square, add and take the root: $\\sqrt{100 + 25}$."),
      s([10, -5, 125], "[10, -5, 125]", "The point is right. You forgot the root of 125."),
    ] },
  ],
  "orthogonality/check": [
    { id: "la-ck-unit", title: "A direction of length 1", level: "Easy", ask: "A path runs along $(5, 12)$. Which vector of length 1 points the same way? Two decimals are enough.", fields: [{ label: "First number", answer: 0.385 }, { label: "Second number", answer: 0.923 }], by: "[5/13, 12/13]", hint: "Divide the vector by its own length.", steps: ["The length is $\\sqrt{25 + 144} = 13$.", "Divide both numbers by 13.", "$\\frac{5}{13} \\approx 0.38$ and $\\frac{12}{13} \\approx 0.92$."], slips: [
      s([0.294, 0.706], "[5/17, 12/17]", "You divided by the sum $5 + 12$. The length comes from Pythagoras."),
      s([0.03, 0.071], "[5/169, 12/169]", "You divided by the length squared. Take the root of 169 first."),
      s([0.417, 1], "[5/12, 1]", "You divided by the larger number. Then the second number is 1, but the arrow is longer than 1."),
    ] },
    { id: "la-ck-errors", title: "Measure the errors", level: "Easy", ask: "A forecast line is $y = 2 + 3x$. The real sales were 3 crates in week 0, 4 in week 1 and 8 in week 2. What are the three errors, sales minus line? And what is the sum of their squares?", fields: [{ label: "Week 0", answer: 1 }, { label: "Week 1", answer: -1 }, { label: "Week 2", answer: 0 }, { label: "Sum of the squares", answer: 2 }], by: "[3-2, 4-5, 8-8, 1+1+0]", hint: "First work out what the line says for the weeks 0, 1 and 2.", steps: ["The line says 2, 5 and 8.", "The errors are $3 - 2 = 1$, $4 - 5 = -1$ and $8 - 8 = 0$.", "The squares are 1, 1 and 0, together 2."], slips: [
      s([-1, 1, 0, 2], "[-1, 1, 0, 2]", "The sum is right. The signs are turned around: an error is the real value minus the line."),
      s([1, -1, 0, 0], "[1, -1, 0, 0]", "The errors are right. You added them without squaring, so they cancel. That is why squares are used."),
      s([3, 1, 2, 14], "[3, 1, 2, 14]", "You took away only $3x$ and left out the start of the line, 2."),
    ] },
    { id: "la-ck-keeps", title: "What a turn leaves alone", level: "Easy", ask: "$Q$ is an orthogonal matrix. The arrow $x$ has the length 7, and its dot product with another arrow $y$ is 5. How long is $Qx$? What is $(Qx) \\cdot (Qy)$? And how long is $2Qx$?", fields: [{ label: "$\\lVert Qx \\rVert$", answer: 7 }, { label: "$(Qx) \\cdot (Qy)$", answer: 5 }, { label: "$\\lVert 2Qx \\rVert$", answer: 14 }], by: "[7, 5, 2*7]", hint: "An orthogonal matrix keeps lengths and dot products. What does the factor 2 do?", steps: ["$Q$ keeps lengths, so $\\lVert Qx \\rVert = 7$.", "It keeps dot products as well, so the second answer is 5.", "The factor 2 comes on top and doubles the length: 14."], slips: [
      s([7, 0, 14], "[7, 0, 14]", "The lengths are right. The columns of $Q$ are perpendicular to each other. $Qx$ and $Qy$ keep the angle that $x$ and $y$ had."),
      s([1, 5, 2], "[1, 5, 2]", "The columns of $Q$ have the length 1, but $Qx$ is as long as $x$."),
      s([7, 5, 7], "[7, 5, 7]", "The first two are right. $2Q$ isn’t an orthogonal matrix any more: it doubles every length."),
    ] },
    { id: "la-shadow-two", title: "Shadow and rest", level: "Moderate", ask: "Project $b = (2, 11)$ onto the line along $a = (3, 4)$. What is the projection? And how long is the error?", fields: [{ label: "First number", answer: 6 }, { label: "Second number", answer: 8 }, { label: "Length of the error", answer: 5 }], by: "[50/25*3, 50/25*4, 5]", hint: "$a \\cdot b = 50$. What is $a \\cdot a$?", steps: ["$a \\cdot b = 6 + 44 = 50$ and $a \\cdot a = 25$, so $c = 2$.", "The projection is $2 \\cdot (3, 4) = (6, 8)$.", "The error is $(2, 11) - (6, 8) = (-4, 3)$, with the length $\\sqrt{16 + 9} = 5$."], slips: [
      s([150, 200, 240.052], "[150, 200, math.hypot(148, 189)]", "You didn’t divide by $a \\cdot a = 25$. A shadow is never longer than the arrow itself."),
      s([30, 40, 40.311], "[30, 40, math.hypot(28, 29)]", "You divided by the length of $a$, which is 5. The formula needs $a \\cdot a = 25$."),
      s([3, 4, 7.071], "[3, 4, math.hypot(1, 7)]", "That is $a$ itself, the direction. The shadow is $c$ times $a$, and here $c = 2$."),
      s([-4, 3, 5], "[-4, 3, 5]", "You gave the error instead of the shadow. The length is right. The projection is the part on the line."),
    ] },
    { id: "la-ck-not-best", title: "Is this the best line?", level: "Moderate", ask: "Somebody has drawn a line through the sales of the weeks 0, 1 and 2. The errors are $e = (2, -1, -1)$. “They add up to 0,” they say, “so the line is the best one.” Work out $e \\cdot (1, 1, 1)$, $e \\cdot (0, 1, 2)$ and the sum of the squared errors.", fields: [{ label: "$e \\cdot (1, 1, 1)$", answer: 0 }, { label: "$e \\cdot (0, 1, 2)$", answer: -3 }, { label: "Sum of the squares", answer: 6 }], by: "[2-1-1, 0-1-2, 4+1+1]", hint: "The best line needs an error that is perpendicular to both columns.", steps: ["With the ones: $2 - 1 - 1 = 0$. This part is fine.", "With the weeks: $0 - 1 - 2 = -3$. This isn’t 0, so the line isn’t the best one.", "The sum of the squares is $4 + 1 + 1 = 6$. A line with a smaller slope makes it smaller."], slips: [
      s([0, 3, 6], "[0, 3, 6]", "The size is right. Both products are negative: $1 \\cdot (-1)$ and $2 \\cdot (-1)$."),
      s([0, 0, 6], "[0, 0, 6]", "You expected 0 for both. Work the second one out: $0 \\cdot 2 + 1 \\cdot (-1) + 2 \\cdot (-1)$."),
      s([0, -3, 2], "[0, -3, 2]", "The dot products are right. In the sum of the squares, $(-1)^2$ is $+1$."),
    ] },
    { id: "la-third-place", title: "One missing number", level: "Moderate", ask: "The vectors $\\frac{1}{3}(1, 2, 2)$ and $\\frac{1}{3}(2, 1, k)$ are orthonormal. What is $k$? And what is the coordinate of $b = (3, 3, 0)$ along the first vector?", fields: [{ label: "$k$", answer: -2 }, { label: "Coordinate", answer: 3 }], by: "[-(2+2)/2, (3+6+0)/3]", hint: "Perpendicular means $2 + 2 + 2k = 0$.", steps: ["The dot product must be 0: $2 + 2 + 2k = 0$, so $k = -2$.", "The length fits: $\\frac{1}{3}\\sqrt{4 + 1 + 4} = 1$.", "The coordinate is $\\frac{1}{3}(3 + 6 + 0) = 3$."], slips: [
      s([2, 3], "[2, 3]", "With $k = 2$, the length is right, but the dot product is $\\frac{8}{9}$. For a right angle, the third product has to cancel the others."),
      s([-2, 9], "[-2, 9]", "$k$ is right. In the coordinate, you left out the factor $\\frac{1}{3}$ of the vector."),
      s([-2, 1], "[-2, 1]", "$k$ is right. The factor $\\frac{1}{3}$ is used once, because the vector already has the length 1. You divided by 9."),
      s([-4, 3], "[-4, 3]", "The coordinate is right. For $k$: $4 + 2k = 0$. The 2 in front of $k$ has to be divided away."),
    ] },
    { id: "la-ck-triangle", title: "Only two lengths", level: "Moderate", ask: "An arrow is 13 long. Its shadow on a straight street is 12 long. How far is the tip of the arrow from the street? And what is the cosine of the angle between the arrow and the street? Two decimals are enough.", fields: [{ label: "Distance", answer: 5 }, { label: "Cosine", answer: 0.923 }], by: "[math.sqrt(169-144), 12/13]", hint: "The shadow and the error meet at a right angle, and the arrow is the longest side.", steps: ["Pythagoras: $13^2 = 12^2 + d^2$, so $d^2 = 169 - 144 = 25$.", "The distance is 5.", "The shadow is the length times the cosine, so the cosine is $\\frac{12}{13} \\approx 0.92$."], slips: [
      s([1, 0.923], "[1, 12/13]", "The cosine is right. You subtracted the lengths. The sides of a right triangle are connected by their squares."),
      s([17.692, 0.923], "[math.sqrt(313), 12/13]", "The cosine is right. The arrow is the longest side of the triangle. So subtract the squares, and don’t add them."),
      s([5, 0.385], "[5, 5/13]", "The distance is right. $\\frac{5}{13}$ is the sine. The cosine belongs to the shadow, the side along the street."),
    ] },
    { id: "la-centered", title: "Weeks around zero", level: "Hard", ask: "Count the weeks as −1, 0 and 1. The sales are 2, 3 and 10 crates. Now the columns $(1, 1, 1)$ and $(-1, 0, 1)$ are orthogonal, so each weight is a projection of its own. What are the start and the slope, and what does the line say for week 2?", fields: [{ label: "Start", answer: 5 }, { label: "Slope", answer: 4 }, { label: "Week 2", answer: 13 }], by: "[15/3, 8/2, 5+4*2]", hint: "For each column $a$, work out $\\frac{a \\cdot b}{a \\cdot a}$ with $b = (2, 3, 10)$.", steps: ["Start: $\\frac{2 + 3 + 10}{3} = 5$, the mean of the sales.", "Slope: $\\frac{-2 + 0 + 10}{1 + 0 + 1} = \\frac{8}{2} = 4$.", "Week 2: $5 + 4 \\cdot 2 = 13$ crates."], slips: [
      s([15, 8, 31], "[15, 8, 31]", "You didn’t divide by $a \\cdot a$. It is 3 for the column of ones, and 2 for the weeks."),
      s([5, 2.667, 10.333], "[5, 8/3, 5+16/3]", "The start is right. For the slope, divide by $(-1)^2 + 0^2 + 1^2 = 2$, and not by the number of weeks."),
      s([2, 4, 10], "[2, 4, 10]", "The slope is right. The start is the height of the line at week 0, and not the first number in the list. It is the mean, 5."),
      s([5, 4, 9], "[5, 4, 9]", "The weights are right. That is the value for week 1. For week 2, go 2 steps of 4 upward from 5."),
    ] },
    { id: "la-ck-sheet", title: "Shadow on a sheet", level: "Hard", ask: "A flat sheet in space is spanned by the orthonormal vectors $q_1 = (1, 0, 0)$ and $q_2 = (0, 0.6, 0.8)$. The point $b = (3, 4, 9)$ is above it. What are the two coordinates of its projection onto the sheet, along $q_1$ and along $q_2$? And how far is $b$ from the sheet?", fields: [{ label: "Along $q_1$", answer: 3 }, { label: "Along $q_2$", answer: 9.6 }, { label: "Distance", answer: 2.2 }], by: "[3, 0.6*4+0.8*9, math.hypot(4-9.6*0.6, 9-9.6*0.8)]", hint: "Each coordinate is a dot product. The projection is the sum of the two shadows.", steps: ["$q_1 \\cdot b = 3$ and $q_2 \\cdot b = 2.4 + 7.2 = 9.6$.", "The projection is $3 q_1 + 9.6 q_2 = (3, \\; 5.76, \\; 7.68)$.", "The error is $(0, \\; -1.76, \\; 1.32)$, with the length $\\sqrt{3.0976 + 1.7424} = \\sqrt{4.84} = 2.2$."], slips: [
      s([3, 9.6, 4.84], "[3, 9.6, 4.84]", "The coordinates are right. The distance still needs its root."),
      s([3, 9.6, 10.058], "[3, 9.6, math.hypot(9.6,3)]", "The coordinates are right. That is the length of the projection. The distance is the length of what is left, $b$ minus the projection."),
      s([3, 13, 4.05], "[3, 13, math.hypot(4-7.8, 9-10.4)]", "The first is right. You added 4 and 9 without the factors 0.6 and 0.8 of $q_2$."),
    ] },
  ],
  "eigenvectors/weeks": [
    { id: "la-next-week", title: "Two parking lots", level: "Easy", ask: "Each week, 80% of the cars in lot 1 stay and 20% change to lot 2. Of lot 2, 70% stay and 30% change to lot 1. All 100 cars begin in lot 1. How many are there after one week, after two weeks, and in the steady state?", fields: [{ label: "After one week", answer: 80 }, { label: "After two weeks", answer: 70 }, { label: "Steady state", answer: 60 }], by: "[0.8*100, 0.8*80+0.3*20, 100*0.3/(0.2+0.3)]", hint: "In the steady state, as many cars leave lot 1 as arrive: $0.2x = 0.3\\,(100 - x)$.", steps: ["After one week: $0.8 \\cdot 100 = 80$, and 20 are in lot 2.", "After two weeks: $0.8 \\cdot 80 + 0.3 \\cdot 20 = 64 + 6 = 70$.", "Steady: $0.2x = 30 - 0.3x$, so $0.5x = 30$ and $x = 60$."], slips: [
      s([80, 64, 0], "[80, 64, 0]", "You counted only the cars that stay. In the second week, 30% of the 20 cars in lot 2 come back."),
      s([80, 70, 50], "[80, 70, 50]", "The first two are right. The steady state isn’t an even split. Fewer cars leave lot 1 than lot 2, so more of them end up in lot 1."),
      s([80, 70, 40], "[80, 70, 40]", "The first two are right. That is the number in lot 2. Lot 1 loses only 20% each week, so it holds more."),
      s([80, 70, 70], "[80, 70, 70]", "The first two are right. But 70 isn’t steady yet: $0.8 \\cdot 70 + 0.3 \\cdot 30 = 65$. It goes on falling."),
    ] },
  ],
  "eigenvectors/directions": [
    { id: "la-stays", title: "Stretched or turned?", level: "Easy", ask: "Let $A = \\begin{pmatrix} 1 & 2 \\\\ 2 & 1 \\end{pmatrix}$. Both $(1, 1)$ and $(1, -1)$ are eigenvectors. What are their eigenvalues? And what is the first number of $A \\cdot (4, 4)$?", fields: [{ label: "For $(1, 1)$", answer: 3 }, { label: "For $(1, -1)$", answer: -1 }, { label: "$A \\cdot (4, 4)$, first number", answer: 12 }], by: "[1+2, 1-2, 1*4+2*4]", hint: "Multiply $A$ by each vector, and compare the result with the vector.", steps: ["$A \\cdot (1, 1) = (3, 3) = 3 \\cdot (1, 1)$, so the eigenvalue is 3.", "$A \\cdot (1, -1) = (-1, 1) = -1 \\cdot (1, -1)$, so it is −1. The arrow turns around, but it stays on its line.", "$(4, 4)$ is on the line of $(1, 1)$, so it becomes $3 \\cdot (4, 4) = (12, 12)$."], slips: [
      s([3, 1, 12], "[3, 1, 12]", "Look at the signs: $(1, -1)$ becomes $(-1, 1)$. The length is the same, but the arrow turned around, so the factor is negative."),
      s([1, 1, 4], "[1, 1, 4]", "You read the diagonal of the matrix. Multiply $A$ by the vector: $1 \\cdot 1 + 2 \\cdot 1 = 3$."),
      s([3, -1, 48], "[3, -1, 48]", "The eigenvalues are right. $(4, 4)$ isn’t stretched by 12. The factor 3 is the same on the whole line."),
      s([3, -1, 3], "[3, -1, 3]", "The eigenvalues are right. The third question asks for the place where $(4, 4)$ lands: 3 times 4."),
    ] },
  ],
  "eigenvectors/finding": [
    { id: "la-find-both", title: "Trace and determinant", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 5 & 2 \\\\ 1 & 4 \\end{pmatrix}$. What are its larger and its smaller eigenvalue? The eigenvector for the larger one can be written as $(x, 1)$. What is $x$?", fields: [{ label: "Larger", answer: 6 }, { label: "Smaller", answer: 3 }, { label: "$x$", answer: 2 }], by: "[(9+math.sqrt(81-72))/2, (9-math.sqrt(81-72))/2, 2]", hint: "The trace is 9 and the determinant is 18. Which two numbers have this sum and this product?", steps: ["Trace: $5 + 4 = 9$. Determinant: $20 - 2 = 18$. The numbers 6 and 3 fit.", "$A - 6I = \\begin{pmatrix} -1 & 2 \\\\ 1 & -2 \\end{pmatrix}$, so $-x + 2y = 0$.", "With $y = 1$, $x = 2$. Check: $A \\cdot (2, 1) = (12, 6) = 6 \\cdot (2, 1)$."], slips: [
      s([5, 4, 2], "[5, 4, 2]", "You read the diagonal. That works only if there is a 0 beside it. The sum 9 is right, but the product must be 18."),
      s([6, 3, -1], "[6, 3, -1]", "The eigenvalues are right. $(-1, 1)$ belongs to the smaller one. For 6, use $A - 6I$."),
      s([6, 3, 0.5], "[6, 3, 0.5]", "The eigenvalues are right. From $-x + 2y = 0$ follows $x = 2y$. You swapped the two numbers."),
      s([-3, -6, 2], "[-3, -6, 2]", "The signs are wrong. The equation is $\\lambda^2 - 9\\lambda + 18 = 0$, or $(\\lambda - 6)(\\lambda - 3) = 0$, so both are positive."),
    ] },
  ],
  "eigenvectors/diagonalization": [
    { id: "la-power", title: "Four times in a row", level: "Moderate", ask: "$A$ stretches $(1, 1)$ by 3 and leaves $(1, -1)$ as it is, with the eigenvalue 1. Write $(5, 1) = c_1 (1, 1) + c_2 (1, -1)$. What are $c_1$ and $c_2$, and where does $(5, 1)$ go if $A$ is used 4 times?", fields: [{ label: "$c_1$", answer: 3 }, { label: "$c_2$", answer: 2 }, { label: "First number", answer: 245 }, { label: "Second number", answer: 241 }], by: "[(5+1)/2, (5-1)/2, 3*3**4+2, 3*3**4-2]", hint: "Each part gets its own factor 4 times: $3^4 = 81$ and $1^4 = 1$.", steps: ["$c_1 + c_2 = 5$ and $c_1 - c_2 = 1$, so $c_1 = 3$ and $c_2 = 2$.", "After 4 times: $3 \\cdot 81 \\cdot (1, 1) + 2 \\cdot 1 \\cdot (1, -1)$.", "That is $(243 + 2, \\; 243 - 2) = (245, 241)$."], slips: [
      s([3, 2, 38, 34], "[3, 2, 3*12+2, 3*12-2]", "You multiplied by $3 \\cdot 4$. Four stretches by 3 are $3 \\cdot 3 \\cdot 3 \\cdot 3 = 81$."),
      s([3, 2, 405, 81], "[3, 2, 405, 81]", "You stretched both parts by 81. The part along $(1, -1)$ has the eigenvalue 1, so it doesn’t change."),
      s([3, 2, 11, 7], "[3, 2, 11, 7]", "That is after one step. Use the factor 3 four times."),
      s([5, 1, 406, 404], "[5, 1, 5*81+1, 5*81-1]", "You took 5 and 1 as the amounts. They are the usual coordinates. First find the amounts of $(1, 1)$ and $(1, -1)$."),
    ] },
  ],
  "eigenvectors/symmetric": [
    { id: "la-mirror", title: "The perpendicular partner", level: "Moderate", ask: "Let $S = \\begin{pmatrix} 6 & 2 \\\\ 2 & 3 \\end{pmatrix}$. What are its larger and its smaller eigenvalue? The larger one belongs to $(2, 1)$. The other eigenvector can be written as $(1, k)$. What is $k$?", fields: [{ label: "Larger", answer: 7 }, { label: "Smaller", answer: 2 }, { label: "$k$", answer: -2 }], by: "[(9+math.sqrt(81-56))/2, (9-math.sqrt(81-56))/2, -2]", hint: "Sum 9, product 14. For $k$, remember what is special about a symmetric matrix.", steps: ["Trace 9 and determinant $18 - 4 = 14$, so the eigenvalues are 7 and 2.", "$S$ is symmetric, so its eigenvectors are perpendicular: $(2, 1) \\cdot (1, k) = 0$.", "$2 + k = 0$, so $k = -2$. Check: $S \\cdot (1, -2) = (2, -4) = 2 \\cdot (1, -2)$."], slips: [
      s([6, 3, -2], "[6, 3, -2]", "$k$ is right. The eigenvalues aren’t on the diagonal, because of the two 2s beside it. Their product must be 14."),
      s([7, 2, 2], "[7, 2, 2]", "The eigenvalues are right. $(2, 1) \\cdot (1, 2) = 4$, and it must be 0. So $k$ is negative."),
      s([7, 2, -0.5], "[7, 2, -0.5]", "The eigenvalues are right. Perpendicular means $2 \\cdot 1 + 1 \\cdot k = 0$. You turned the fraction around."),
      s([11, -2, -2], "[11, -2, -2]", "$k$ is right. You added in the determinant, or lost a sign. $6 \\cdot 3 - 2 \\cdot 2 = 14$, and the two eigenvalues are positive."),
    ] },
  ],
  "eigenvectors/check": [
    { id: "la-ck-line", title: "Along the special line", level: "Easy", ask: "A matrix $A$ sends $(2, 1)$ to $(6, 3)$. What is the eigenvalue? And where does it send $(-4, -2)$?", fields: [{ label: "Eigenvalue", answer: 3 }, { label: "First number", answer: -12 }, { label: "Second number", answer: -6 }], by: "[6/2, -4*3, -2*3]", hint: "Is $(-4, -2)$ on the same line as $(2, 1)$?", steps: ["$(6, 3) = 3 \\cdot (2, 1)$, so the eigenvalue is 3.", "$(-4, -2) = -2 \\cdot (2, 1)$ is on the same line.", "So it is stretched by 3 as well: $(-12, -6)$."], slips: [
      s([3, 12, 6], "[3, 12, 6]", "The eigenvalue is right. $(-4, -2)$ points the other way, and with a positive factor it keeps pointing there."),
      s([4, 0, 0], "[4, 0, 0]", "You subtracted: $6 - 2 = 4$. An eigenvalue is a factor, so divide."),
      s([3, 6, 3], "[3, 6, 3]", "The eigenvalue is right. $(6, 3)$ is the image of $(2, 1)$. Multiply $(-4, -2)$ by 3."),
    ] },
    { id: "la-ck-corner", title: "A zero in the corner", level: "Easy", ask: "What are the eigenvalues of $\\begin{pmatrix} 7 & 4 \\\\ 0 & -2 \\end{pmatrix}$, the larger one first? And what is the determinant?", fields: [{ label: "Larger", answer: 7 }, { label: "Smaller", answer: -2 }, { label: "Determinant", answer: -14 }], by: "[7, -2, 7*(-2)-4*0]", hint: "Below the diagonal is a 0. When may you read the eigenvalues off the diagonal?", steps: ["If all numbers below the diagonal are 0, the eigenvalues stand on it: 7 and −2.", "The determinant is $7 \\cdot (-2) - 4 \\cdot 0 = -14$.", "Check: the product of the eigenvalues is −14 as well."], slips: [
      s([7, 2, 14], "[7, 2, 14]", "The minus of the second number belongs to the eigenvalue. This matrix also turns arrows around."),
      s([7, 4, 28], "[7, 4, 28]", "4 stands beside the diagonal. The main diagonal goes from top left to bottom right: 7 and −2."),
      s([7, -2, -18], "[7, -2, -18]", "The eigenvalues are right. In the determinant, the other product is $4 \\cdot 0 = 0$, so nothing more is taken away."),
    ] },
    { id: "la-ck-mirror", title: "Fill in the mirror", level: "Easy", ask: "The matrix $\\begin{pmatrix} 3 & k \\\\ -4 & 1 \\end{pmatrix}$ is symmetric. What is $k$? Another symmetric matrix has two different eigenvalues, and one of its eigenvectors is $(3, 1)$. The other can be written as $(1, m)$. What is $m$?", fields: [{ label: "$k$", answer: -4 }, { label: "$m$", answer: -3 }], by: "[-4, -3]", hint: "Symmetric means mirrored along the diagonal. And how do the eigenvectors of a symmetric matrix stand to each other?", steps: ["The number at the top right equals the one at the bottom left, so $k = -4$.", "The eigenvectors are perpendicular: $(3, 1) \\cdot (1, m) = 0$.", "$3 + m = 0$, so $m = -3$."], slips: [
      s([4, -3], "[4, -3]", "$m$ is right. A mirror image has the same number, with the same sign."),
      s([-4, 3], "[-4, 3]", "$k$ is right. $(3, 1) \\cdot (1, 3) = 6$, and it must be 0."),
      s([-4, -0.333], "[-4, -1/3]", "$k$ is right. You solved $3m + 1 = 0$. The 3 is multiplied by 1, and the 1 by $m$."),
    ] },
    { id: "la-trace-only", title: "Two numbers are enough", level: "Moderate", ask: "A $2 \\times 2$ matrix has the trace 5 and the determinant −14. What are its larger and its smaller eigenvalue? By which factor does the matrix change areas, without the sign?", fields: [{ label: "Larger", answer: 7 }, { label: "Smaller", answer: -2 }, { label: "Factor for areas", answer: 14 }], by: "[(5+math.sqrt(25+56))/2, (5-math.sqrt(25+56))/2, 14]", hint: "The product is negative, so one eigenvalue is positive and the other negative.", steps: ["You need the sum 5 and the product −14.", "The formula gives $\\frac{5 \\pm \\sqrt{25 + 56}}{2} = \\frac{5 \\pm 9}{2}$, so 7 and −2.", "Areas grow by the size of the determinant, 14. The minus means that the picture is mirrored."], slips: [
      s([2, -7, 14], "[2, -7, 14]", "The signs are swapped. $7 + (-2) = 5$ fits the trace. $2 + (-7)$ would be −5."),
      s([7, 2, 14], "[7, 2, 14]", "$7 \\cdot 2 = 14$, but the determinant is −14. One of them must be negative, and the sum tells you which."),
      s([7, -2, 5], "[7, -2, 5]", "The eigenvalues are right. The factor for areas is the size of the determinant, and not the trace."),
    ] },
    { id: "la-ck-halves", title: "It halves every week", level: "Moderate", ask: "The regulars of two stands after $n$ weeks are $x_n = 40 \\begin{pmatrix} 3 \\\\ 1 \\end{pmatrix} + 40 \\cdot 0.5^n \\begin{pmatrix} 1 \\\\ -1 \\end{pmatrix}$. How many are at each stand after 3 weeks? And how many are at the first one in the long run?", fields: [{ label: "First stand, 3 weeks", answer: 125 }, { label: "Second stand, 3 weeks", answer: 35 }, { label: "First stand, long run", answer: 120 }], by: "[120+40*0.5**3, 40-40*0.5**3, 120]", hint: "Only the second part changes. What is $40 \\cdot 0.5^3$?", steps: ["$0.5^3 = 0.125$, so $40 \\cdot 0.125 = 5$.", "After 3 weeks: $(120 + 5, \\; 40 - 5) = (125, 35)$.", "In the long run, the second part goes to 0, and $(120, 40)$ is left."], slips: [
      s([180, -20, 120], "[180, -20, 120]", "The long run is right. You multiplied by $0.5 \\cdot 3$. Three weeks mean $0.5 \\cdot 0.5 \\cdot 0.5$."),
      s([125, 45, 120], "[125, 45, 120]", "The first and the last are right. The second stand gets $-5$. Nobody is lost: both together are always 160."),
      s([125, 35, 0], "[125, 35, 0]", "The first two are right. Only the part with $0.5^n$ disappears. The part with the eigenvalue 1 stays."),
    ] },
    { id: "la-ck-build", title: "From the arrows to the matrix", level: "Moderate", ask: "You know the eigenvectors of a matrix: $(1, 1)$ is stretched by 4, and $(1, -1)$ by 2. Where does the matrix send $(1, 0)$? These two numbers are its first column.", fields: [{ label: "Top left", answer: 3 }, { label: "Bottom left", answer: 1 }], by: "[(4+2)/2, (4-2)/2]", hint: "$(1, 0)$ is half of $(1, 1)$ plus half of $(1, -1)$.", steps: ["$(1, 0) = 0.5 \\cdot (1, 1) + 0.5 \\cdot (1, -1)$.", "Stretch each part by its own factor: $2 \\cdot (1, 1) + 1 \\cdot (1, -1)$.", "That is $(3, 1)$. The whole matrix is $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$, with the trace $6 = 4 + 2$."], slips: [
      s([4, 0], "[4, 0]", "$(1, 0)$ isn’t an eigenvector. Split it into the two eigenvectors first."),
      s([6, 2], "[6, 2]", "You forgot the halves: $(1, 1) + (1, -1)$ is $(2, 0)$, and not $(1, 0)$."),
      s([3, 3], "[3, 3]", "The first is right. In the second number, the part along $(1, -1)$ is taken away: $2 - 1$."),
    ] },
    { id: "la-two-parks", title: "Where does it settle?", level: "Moderate", ask: "400 joggers use two parks. Each week, the matrix $\\begin{pmatrix} 0.7 & 0.1 \\\\ 0.3 & 0.9 \\end{pmatrix}$ describes who goes where. How many are in park 1 and in park 2 in the steady state? And what is the other eigenvalue of the matrix?", fields: [{ label: "Park 1", answer: 100 }, { label: "Park 2", answer: 300 }, { label: "Other eigenvalue", answer: 0.6 }], by: "[400*0.1/0.4, 400*0.3/0.4, 0.7+0.9-1]", hint: "As many leave park 1 as arrive: $0.3x = 0.1y$. One eigenvalue is 1, and you know the trace.", steps: ["$0.3x = 0.1y$ means $y = 3x$.", "With $x + y = 400$: $4x = 400$, so $x = 100$ and $y = 300$.", "The trace is $0.7 + 0.9 = 1.6$, and one eigenvalue is 1, so the other is 0.6."], slips: [
      s([300, 100, 0.6], "[300, 100, 0.6]", "The two parks are swapped. Park 1 loses 30% each week and park 2 only 10%, so park 2 ends up with more."),
      s([200, 200, 0.6], "[200, 200, 0.6]", "An even split isn’t steady: 60 would leave park 1 and only 20 would arrive. The two flows must be equal."),
      s([100, 300, 1.6], "[100, 300, 1.6]", "The numbers of joggers are right. 1.6 is the trace, the sum of **both** eigenvalues. Take the 1 away."),
      s([175, 225, 0.6], "[175, 225, 0.6]", "You split the joggers by the diagonal, 0.7 to 0.9. What counts is how many leave: 0.3 and 0.1."),
    ] },
    { id: "la-iterate", title: "Turning toward the strongest", level: "Hard", ask: "Begin with $x = (1, 0)$ and multiply it by $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ twice. What do you get? If you go on, the second number divided by the first comes closer and closer to one value. Which one?", fields: [{ label: "First number", answer: 18 }, { label: "Second number", answer: 14 }, { label: "Value of the quotient", answer: 1 }], by: "[4*4+1*2, 2*4+3*2, 1]", hint: "The arrow turns toward the eigenvector with the largest eigenvalue. You know it from the lesson.", steps: ["Once: $A \\cdot (1, 0) = (4, 2)$. Twice: $(16 + 2, \\; 8 + 6) = (18, 14)$.", "The quotient went from 0 to 0.5 and to about 0.78.", "The largest eigenvalue is 5 with $(1, 1)$. On that line, the quotient is 1."], slips: [
      s([4, 2, 1], "[4, 2, 1]", "That is after one step. Multiply $(4, 2)$ by $A$ once more."),
      s([18, 14, -2], "[18, 14, -2]", "The vector is right. −2 belongs to $(1, -2)$, the eigenvector with the smaller eigenvalue. The larger one wins."),
      s([16, 4, 1], "[16, 4, 1]", "You squared the numbers one by one. The second step is a new product: $4 \\cdot 4 + 1 \\cdot 2$ and $2 \\cdot 4 + 3 \\cdot 2$."),
      s([18, 14, 0.778], "[18, 14, 14/18]", "The vector is right. That is the quotient now, but it goes on changing: after the next step it is about 0.91."),
    ] },
    { id: "la-ck-wrong-vector", title: "The wrong arrow", level: "Hard", ask: "For $A = \\begin{pmatrix} 5 & 3 \\\\ 1 & 3 \\end{pmatrix}$, somebody finds the eigenvalues 6 and 2, and says that $(1, 3)$ belongs to 6. Work out $A \\cdot (1, 3)$ to see that this is wrong. Then find the correct eigenvector $(x, 1)$ for 6, and the eigenvector $(z, 1)$ for 2.", fields: [{ label: "$A \\cdot (1, 3)$, first", answer: 14 }, { label: "$A \\cdot (1, 3)$, second", answer: 10 }, { label: "$x$", answer: 3 }, { label: "$z$", answer: -1 }], by: "[5+9, 1+9, 3, -1]", hint: "For 6, the first row of $A - 6I$ says $-x + 3y = 0$. Put in $y = 1$.", steps: ["$A \\cdot (1, 3) = (14, 10)$. That isn’t a multiple of $(1, 3)$, so the arrow is turned.", "For 6: $-x + 3 = 0$, so $x = 3$. Check: $A \\cdot (3, 1) = (18, 6)$.", "For 2: $3z + 3 = 0$, so $z = -1$. Check: $A \\cdot (-1, 1) = (-2, 2)$."], slips: [
      s([14, 10, 0.333, -1], "[14, 10, 1/3, -1]", "Three of them are right. $-x + 3y = 0$ means that $x$ is 3 times $y$, and not a third of it. The same slip gave $(1, 3)$."),
      s([14, 10, 3, 1], "[14, 10, 3, 1]", "Three of them are right. For 2, the first row of $A - 2I$ is $3z + 3 = 0$, so $z$ is negative."),
      s([8, 12, 3, -1], "[8, 12, 3, -1]", "The eigenvectors are right. In the first part, you used the columns of $A$ as rows. The first number is $5 \\cdot 1 + 3 \\cdot 3$."),
    ] },
  ],
  "svd/layers": [
    { id: "la-one-pattern", title: "One layer and the rest", level: "Easy", ask: "Work out the layer $u v^T$ with $u = (2, 5)$ and $v = (3, 1)$. What are the two numbers in its **second** row? And what is missing at the bottom left if the table has 17 there?", fields: [{ label: "Second row, left", answer: 15 }, { label: "Second row, right", answer: 5 }, { label: "Missing", answer: 2 }], by: "[5*3, 5*1, 17-15]", hint: "Row 2 of the layer is the second size, 5, times the whole mix $(3, 1)$.", steps: ["The second row is $5 \\cdot (3, 1) = (15, 5)$.", "The bottom left number of the layer is 15.", "The table has 17 there, so the next layer has to add $17 - 15 = 2$."], slips: [
      s([6, 2, 11], "[6, 2, 11]", "That is the first row, with the size 2. The second row belongs to the second size, 5."),
      s([2, 5, 15], "[2, 5, 15]", "You took the numbers of $u$ as the row. In $u v^T$, $u$ gives the sizes of the rows, and $v$ gives the mix."),
      s([8, 6, 9], "[8, 6, 9]", "You added size and mix. Each number in the layer is a product: $5 \\cdot 3$ and $5 \\cdot 1$."),
      s([15, 5, 32], "[15, 5, 32]", "The row is right. What is missing is the table minus the layer, and not their sum."),
    ] },
  ],
  "svd/circle": [
    { id: "la-stretch", title: "Two stretches", level: "Moderate", ask: "For $A = \\begin{pmatrix} 4 & 4 \\\\ -2 & 4 \\end{pmatrix}$, $A^T A = \\begin{pmatrix} 20 & 8 \\\\ 8 & 32 \\end{pmatrix}$. What are the two singular values of $A$, and by which factor does $A$ change areas?", fields: [{ label: "$\\sigma_1$", answer: 6 }, { label: "$\\sigma_2$", answer: 4 }, { label: "Factor for areas", answer: 24 }], by: "[math.sqrt((52+math.sqrt(52**2-4*576))/2), math.sqrt((52-math.sqrt(52**2-4*576))/2), 4*4+4*2]", hint: "Find the eigenvalues of $A^T A$: their sum is 52 and their product 576. Then one step is left.", steps: ["The numbers 36 and 16 have the sum 52 and the product 576.", "Their roots are the singular values: 6 and 4.", "The area grows by both stretches: $6 \\cdot 4 = 24$. That is also the determinant, $16 + 8$."], slips: [
      s([36, 16, 576], "[36, 16, 576]", "These are the eigenvalues of $A^T A$, the squares. Take the roots to get the stretches."),
      s([4, 4, 16], "[4, 4, 16]", "You read the diagonal of $A$. The stretches are hidden: take the eigenvalues of $A^T A$ and their roots."),
      s([6, 4, 10], "[6, 4, 10]", "The singular values are right. An area has two sides, so the two stretches are multiplied, and not added."),
      s([5.657, 4.472, 25.298], "[math.sqrt(32), math.sqrt(20), math.sqrt(640)]", "You took the roots of the diagonal of $A^T A$. The 8 beside it matters as well. First find the eigenvalues."),
    ] },
  ],
  "svd/keeping": [
    { id: "la-shares", title: "How much is left?", level: "Moderate", ask: "A picture with 20 rows and 30 columns has the singular values 6, 3 and 2. Which share do the first two layers keep? Give a number between 0 and 1 with two decimals. And how many numbers do you store for these two layers?", fields: [{ label: "Share", answer: 0.918 }, { label: "Numbers", answer: 102 }], by: "[45/49, 2*(20+30+1)]", hint: "Square the singular values before you add. Each layer needs a column, a row and one strength.", steps: ["The squares are 36, 9 and 4, together 49.", "The first two keep $\\frac{45}{49} \\approx 0.92$.", "One layer needs $20 + 30 + 1 = 51$ numbers, so two need 102, and not 600."], slips: [
      s([0.818, 102], "[9/11, 102]", "The storage is right. For the share, square the singular values first: 36, 9 and 4."),
      s([0.918, 100], "[45/49, 100]", "The share is right. In the storage, each layer also needs its strength $\\sigma$, so $20 + 30 + 1$."),
      s([0.918, 1200], "[45/49, 1200]", "The share is right. A layer isn’t stored as a full table. A column of 20 and a row of 30 are enough."),
      s([0.184, 102], "[9/49, 102]", "The storage is right. 9 is the part of the second layer alone. The first two together keep $36 + 9$."),
    ] },
  ],
  "svd/data": [
    { id: "la-main-direction", title: "A narrow cloud", level: "Moderate", ask: "Four customers gave the ratings $(7, 6)$, $(3, 2)$, $(6, 3)$ and $(4, 5)$. What are the two means? After centering, $X^T X = \\begin{pmatrix} 10 & 6 \\\\ 6 & 10 \\end{pmatrix}$. Which share of the spread lies along the main direction?", fields: [{ label: "First mean", answer: 5 }, { label: "Second mean", answer: 4 }, { label: "Share", answer: 0.8 }], by: "[20/4, 16/4, 16/20]", hint: "For the share, you need the eigenvalues of $X^T X$. Their sum is 20 and their product 64.", steps: ["The means are $\\frac{7 + 3 + 6 + 4}{4} = 5$ and $\\frac{6 + 2 + 3 + 5}{4} = 4$.", "The eigenvalues of $X^T X$ are 16 and 4, with the main direction $(1, 1)$.", "The share is $\\frac{16}{16 + 4} = 0.8$."], slips: [
      s([5, 4, 0.5], "[5, 4, 0.5]", "The means are right. You used the diagonal, 10 of 20. That is the share along one axis. Use the eigenvalues."),
      s([5, 4, 0.941], "[5, 4, 256/272]", "The means are right. The eigenvalues of $X^T X$ are already squares of the singular values, so don’t square them again."),
      s([5, 4, 4], "[5, 4, 4]", "The means are right. A share is a part of the whole: 16 divided by $16 + 4$, and not by 4."),
      s([20, 16, 0.8], "[20, 16, 0.8]", "The share is right. For a mean, divide the sum by the number of customers, 4."),
    ] },
  ],
  "svd/check": [
    { id: "la-ck-store", title: "A table with one pattern", level: "Easy", ask: "A table has 500 customers and 40 drinks, and all rows are the same mix in different sizes. How many numbers does the full table have? And how many do you need if you store only one column of sizes and one row with the mix?", fields: [{ label: "Full table", answer: 20000 }, { label: "Column and row", answer: 540 }], by: "[500*40, 500+40]", hint: "The column has one number for each customer. The row has one for each drink.", steps: ["The full table has $500 \\cdot 40 = 20000$ numbers.", "The column has 500 numbers and the row 40.", "Together that is 540. Multiplied, size times mix, they give the whole table back."], slips: [
      s([540, 20000], "[540, 20000]", "The two are swapped. The full table is a product, and the short form is a sum."),
      s([20000, 80], "[20000, 80]", "The full table is right. You stored two rows. The sizes need a column with one number for each customer."),
      s([20000, 1040], "[20000, 1040]", "The full table is right. One column and one row are enough, so don’t double the 500."),
    ] },
    { id: "la-ck-reach", title: "The longest result", level: "Easy", ask: "A $2 \\times 2$ matrix has the singular values 5 and 2. You send an arrow of length 3 through it. How long can the result be at most, and how short at least? And by which factor do areas grow?", fields: [{ label: "At most", answer: 15 }, { label: "At least", answer: 6 }, { label: "Factor for areas", answer: 10 }], by: "[5*3, 2*3, 5*2]", hint: "The unit circle becomes an ellipse whose half-axes are 5 and 2 long.", steps: ["In the best direction, the arrow is stretched by 5: $5 \\cdot 3 = 15$.", "In the weakest direction by 2: $2 \\cdot 3 = 6$.", "Areas grow by both stretches: $5 \\cdot 2 = 10$."], slips: [
      s([5, 2, 10], "[5, 2, 10]", "The area is right. These are the results for an arrow of length 1. Yours has the length 3."),
      s([15, 6, 7], "[15, 6, 7]", "The lengths are right. For the area, multiply the two stretches: $5 \\cdot 2$."),
      s([15, 6, 90], "[15, 6, 90]", "The lengths are right. The factor for areas is a property of the matrix. It doesn’t depend on your arrow."),
    ] },
    { id: "la-ck-centered", title: "Around zero", level: "Easy", ask: "Three customers rated a drink with 2, 4 and 9. Center the ratings. What is the mean, what does the first rating become, and what is the sum of the squares of the centered ratings?", fields: [{ label: "Mean", answer: 5 }, { label: "First rating, centered", answer: -3 }, { label: "Sum of the squares", answer: 26 }], by: "[15/3, 2-5, 9+1+16]", hint: "Take the mean away from each rating.", steps: ["The mean is $\\frac{2 + 4 + 9}{3} = 5$.", "The centered ratings are $-3$, $-1$ and $4$. They add up to 0.", "The squares: $9 + 1 + 16 = 26$."], slips: [
      s([5, 3, 26], "[5, 3, 26]", "Two are right. The first rating is below the mean, so it becomes negative: $2 - 5$."),
      s([4, -2, 29], "[4, -2, 29]", "4 is the number in the middle. The mean is the sum divided by 3."),
      s([5, -3, 0], "[5, -3, 0]", "The first two are right. Without squares, the centered ratings always add up to 0. Square them before you add."),
    ] },
    { id: "la-not-eigen", title: "A turn hides the stretch", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 0 & -4 \\\\ 1 & 0 \\end{pmatrix}$. What are its two singular values? And what is its rank?", fields: [{ label: "$\\sigma_1$", answer: 4 }, { label: "$\\sigma_2$", answer: 1 }, { label: "Rank", answer: 2 }], by: "[math.sqrt(16), math.sqrt(1), 2]", hint: "Work out $A^T A$. It is a diagonal matrix, so you can read its eigenvalues.", steps: ["$A^T A = \\begin{pmatrix} 1 & 0 \\\\ 0 & 16 \\end{pmatrix}$, with the eigenvalues 16 and 1.", "The roots, from large to small: 4 and 1.", "Both are above 0, so the rank is 2."], slips: [
      s([16, 1, 2], "[16, 1, 2]", "You forgot the roots. 16 and 1 are the squares of the singular values."),
      s([1, -4, 2], "[1, -4, 2]", "A singular value is a length, so it is never negative, and the largest comes first."),
      s([2, 2, 2], "[2, 2, 2]", "The matrix doesn’t stretch evenly. $(1, 0)$ goes to $(0, 1)$, with length 1, and $(0, 1)$ goes to $(-4, 0)$, with length 4."),
      s([0, 0, 0], "[0, 0, 0]", "You read the diagonal of $A$. The zeros there don’t mean that nothing is stretched. Use $A^T A$."),
    ] },
    { id: "la-ck-how-many", title: "How many layers?", level: "Moderate", ask: "A table has the singular values 10, 6, 3 and 1. You want to keep at least 90% of it. How many layers do you need? And which share do they keep? Two decimals are enough.", fields: [{ label: "Layers", answer: 2 }, { label: "Share", answer: 0.932 }], by: "[2, 136/146]", hint: "The squares are 100, 36, 9 and 1. Add them from the front until you have enough.", steps: ["All squares together: $100 + 36 + 9 + 1 = 146$.", "One layer keeps $\\frac{100}{146} \\approx 0.68$. That isn’t enough.", "Two layers keep $\\frac{136}{146} \\approx 0.93$. That is above 0.9."], slips: [
      s([3, 0.95], "[3, 19/20]", "You added the singular values themselves. The share uses their squares."),
      s([3, 0.993], "[3, 145/146]", "Three layers do keep enough, but two are already sufficient: $\\frac{136}{146}$ is above 0.9."),
      s([1, 0.685], "[1, 100/146]", "One layer keeps only 68%. You need at least 90%."),
    ] },
    { id: "la-first-layer", title: "The strongest layer", level: "Moderate", ask: "A table has the singular values 50 and 25. The first layer is $50 \\cdot u_1 v_1^T$ with $u_1 = (0.6, 0.8)$ and $v_1 = (0.8, 0.6)$. Which number does this layer have at the bottom left? The table itself has 23 there, so what must the second layer have? And which share does the first layer keep?", fields: [{ label: "First layer", answer: 32 }, { label: "Second layer", answer: -9 }, { label: "Share", answer: 0.8 }], by: "[50*0.8*0.8, 23-50*0.8*0.8, 2500/3125]", hint: "Bottom left means the second number of $u_1$ and the first number of $v_1$.", steps: ["First layer: $50 \\cdot 0.8 \\cdot 0.8 = 32$.", "Second layer: $23 - 32 = -9$. A layer may also take something away.", "Share: $\\frac{50^2}{50^2 + 25^2} = \\frac{2500}{3125} = 0.8$."], slips: [
      s([18, 5, 0.8], "[18, 5, 0.8]", "That is the top right number: 0.6 from $u_1$ and 0.6 from $v_1$. The bottom row belongs to the second number of $u_1$."),
      s([32, -9, 0.667], "[32, -9, 2/3]", "The layers are right. The share uses the squares: 2500 and 625, and not 50 and 25."),
      s([32, 9, 0.8], "[32, 9, 0.8]", "The size is right. The first layer has too much there, 32 for 23, so the second one takes 9 away."),
      s([0.64, 22.36, 0.8], "[0.64, 22.36, 0.8]", "You left out the strength of the layer. Multiply by $\\sigma_1 = 50$."),
    ] },
    { id: "la-ck-pair", title: "Follow the pair", level: "Moderate", ask: "A matrix sends the perpendicular arrows $v_1 = (0.6, 0.8)$ and $v_2 = (-0.8, 0.6)$, both of length 1, to $(0, 10)$ and $(3, 0)$. What are its singular values? And where does it send $x = (-1, 7)$?", fields: [{ label: "$\\sigma_1$", answer: 10 }, { label: "$\\sigma_2$", answer: 3 }, { label: "First number", answer: 15 }, { label: "Second number", answer: 50 }], by: "[10, 3, 5*3, 5*10]", hint: "The results are perpendicular too, so their lengths are the singular values. Then write $x$ in $v_1$ and $v_2$ with two dot products.", steps: ["The lengths of the results are 10 and 3.", "$v_1 \\cdot x = -0.6 + 5.6 = 5$ and $v_2 \\cdot x = 0.8 + 4.2 = 5$, so $x = 5 v_1 + 5 v_2$.", "It goes to $5 \\cdot (0, 10) + 5 \\cdot (3, 0) = (15, 50)$."], slips: [
      s([10, 3, 21, -10], "[10, 3, 21, -10]", "The singular values are right. −1 and 7 are the usual coordinates of $x$. You need its coordinates along $v_1$ and $v_2$."),
      s([100, 9, 15, 50], "[100, 9, 15, 50]", "The point is right. The singular values are the lengths themselves, and not their squares."),
      s([10, 3, 50, 15], "[10, 3, 50, 15]", "The singular values are right. The two numbers are swapped: $v_1$ goes to $(0, 10)$, so its part ends up in the second number."),
    ] },
    { id: "la-one-number", title: "One number for two", level: "Hard", ask: "In centered data, the main direction is $v = \\frac{1}{\\sqrt{2}}(1, 1)$. A customer has the row $(3, 1)$. What is the new coordinate $z = x \\cdot v$? Rebuild the row from it, as $z\\,v$: what is its first number? And how far is the rebuilt row from the real one? Two decimals are enough.", fields: [{ label: "$z$", answer: 2.828 }, { label: "Rebuilt, first number", answer: 2 }, { label: "Distance", answer: 1.414 }], by: "[4/math.sqrt(2), 2, math.sqrt(2)]", hint: "Rebuilding gives the shadow of $(3, 1)$ on the main direction.", steps: ["$z = \\frac{3 + 1}{\\sqrt{2}} \\approx 2.83$.", "Rebuilt: $z\\,v = \\frac{4}{2}(1, 1) = (2, 2)$.", "The error is $(3, 1) - (2, 2) = (1, -1)$, with the length $\\sqrt{2} \\approx 1.41$."], slips: [
      s([4, 4, 3.162], "[4, 4, math.sqrt(10)]", "You left out the factor $\\frac{1}{\\sqrt{2}}$. The direction must have the length 1."),
      s([2.828, 2.828, 1.836], "[4/math.sqrt(2), 4/math.sqrt(2), math.hypot(3-4/math.sqrt(2), 1-4/math.sqrt(2))]", "$z$ is right. It is the position along the direction. To rebuild the row, multiply it by $v$, which divides by $\\sqrt{2}$ once more."),
      s([2.828, 2, 2], "[2.828, 2, 2]", "The first two are right. For the distance, use Pythagoras: $\\sqrt{1 + 1}$, and not $1 + 1$."),
      s([2.828, 2, 0], "[2.828, 2, 0]", "The first two are right. One number can’t hold everything. The row was $(3, 1)$, and you rebuilt $(2, 2)$."),
    ] },
    { id: "la-ck-units", title: "Grams change the story", level: "Hard", ask: "In centered data, the two columns don’t vary together: $X^T X = \\begin{pmatrix} 4 & 0 \\\\ 0 & 1 \\end{pmatrix}$. Which share of the spread lies along the main direction? Now the second column is written in another unit, so all its numbers become 10 times as large. What is the bottom right number of the new $X^T X$? And which share lies along the main direction now? Two decimals are enough.", fields: [{ label: "Share before", answer: 0.8 }, { label: "New bottom right number", answer: 100 }, { label: "Share after", answer: 0.962 }], by: "[4/5, 100, 100/104]", hint: "The bottom right number is a sum of squares. What happens to a square if the number becomes 10 times as large?", steps: ["The matrix is diagonal, so the eigenvalues are 4 and 1. The share is $\\frac{4}{5} = 0.8$, along the first column.", "Squares grow by $10^2$, so the 1 becomes 100.", "Now the main direction is the second column, with $\\frac{100}{104} \\approx 0.96$. Only the unit has changed. This is why columns are often scaled before a PCA."], slips: [
      s([0.8, 10, 0.714], "[0.8, 10, 10/14]", "The first is right. The number in $X^T X$ is a sum of squares, so it grows by 100, and not by 10."),
      s([0.8, 100, 0.038], "[0.8, 100, 4/104]", "The first two are right. The main direction is the one with the larger number. That is now the second column."),
      s([4, 100, 25], "[4, 100, 25]", "The new number is right. A share is a part of the whole: divide by the sum of both numbers on the diagonal."),
    ] },
  ],
  "null-space/vanish": [
    { id: "la-level", title: "Walk along the level", level: "Easy", ask: "Let $A = \\begin{pmatrix} 1 & 3 \\\\ 2 & 6 \\end{pmatrix}$. A vector $(x, 1)$ is in its null space. What is $x$? And what does $A$ make of $(5, -1)$? Give the two numbers.", fields: [{ label: "$x$", answer: -3 }, { label: "First number", answer: 2 }, { label: "Second number", answer: 4 }], by: "[-3, 5-3, 10-6]", hint: "In the null space, $x + 3y = 0$. Put in $y = 1$.", steps: ["$x + 3 \\cdot 1 = 0$, so $x = -3$.", "Check the second row: $2 \\cdot (-3) + 6 = 0$.", "$A \\cdot (5, -1) = (5 - 3, \\; 10 - 6) = (2, 4)$. It isn’t 0, so $(5, -1)$ isn’t in the null space."], slips: [
      s([3, 2, 4], "[3, 2, 4]", "The second part is right. With $x = 3$, the first row gives $3 + 3 = 6$. To get 0, $x$ must be negative."),
      s([-0.333, 2, 4], "[-1/3, 2, 4]", "The second part is right. You solved $3x + y = 0$. The 3 belongs to the second number."),
      s([2, 2, 4], "[2, 2, 4]", "The second part is right. You gave the direction of the column space, $(1, 2)$. The null space lives among the inputs: which input becomes 0?"),
      s([-3, 8, 16], "[-3, 8, 16]", "$x$ is right. In the second part, the −1 makes the products negative: $5 - 3$ and $10 - 6$."),
    ] },
  ],
  "null-space/rank-nullity": [
    { id: "la-free-one", title: "One free variable", level: "Moderate", ask: "Let $A = \\begin{pmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 4 \\end{pmatrix}$. What are its rank and its nullity? One vector of the null space is $(x, y, 1)$. What are $x$ and $y$?", fields: [{ label: "Rank", answer: 2 }, { label: "Nullity", answer: 1 }, { label: "$x$", answer: 3 }, { label: "$y$", answer: -2 }], by: "[2, 1, 3, -2]", hint: "Take twice row 1 from row 2. Then set $z = 1$ and go upward.", steps: ["Row 2 minus twice row 1 is $(0, 1, 2)$. Two pivots, so the rank is 2 and the nullity $3 - 2 = 1$.", "With $z = 1$: $y + 2 = 0$, so $y = -2$.", "Row 1: $x - 4 + 1 = 0$, so $x = 3$."], slips: [
      s([2, 0, 3, -2], "[2, 0, 3, -2]", "You subtracted the rank from the number of rows. Take the number of columns, 3."),
      s([2, 1, -3, 2], "[2, 1, -3, 2]", "The size is right, but then the last number would have to be −1. With $z = 1$, $y + 2 = 0$ gives $y = -2$."),
      s([2, 1, -5, 2], "[2, 1, -5, 2]", "You lost a sign: $y + 2z = 0$ means $y = -2z$. Then put $y = -2$ into row 1."),
      s([2, 1, 3, 2], "[2, 1, 3, 2]", "Test your vector in row 1: $3 + 2 \\cdot 2 + 1 = 8$, and it should be 0. So $y$ is negative."),
    ] },
  ],
  "null-space/all-solutions": [
    { id: "la-smallest", title: "The nearest of many", level: "Moderate", ask: "The system $\\begin{pmatrix} 1 & 2 \\\\ 2 & 4 \\end{pmatrix} x = \\begin{pmatrix} 10 \\\\ 20 \\end{pmatrix}$ has infinitely many solutions. Which one has $y = 0$? Give its first number. The null space is the line along $(-2, 1)$. Which solution is perpendicular to it, and so has the smallest L2 norm?", fields: [{ label: "First number for $y = 0$", answer: 10 }, { label: "Smallest, first number", answer: 2 }, { label: "Smallest, second number", answer: 4 }], by: "[10, 10/5*1, 10/5*2]", hint: "Perpendicular to $(-2, 1)$ is the direction $(1, 2)$. Which multiple of it solves $x + 2y = 10$?", steps: ["With $y = 0$, the first row says $x = 10$.", "The smallest solution is $c \\cdot (1, 2)$: $c + 4c = 10$, so $c = 2$.", "That is $(2, 4)$. Its length is about 4.47, while $(10, 0)$ has the length 10."], slips: [
      s([10, 0, 5], "[10, 0, 5]", "The first is right. $(0, 5)$ is a solution, but its length is 5. The point $(2, 4)$ is nearer."),
      s([10, 3.333, 3.333], "[10, 10/3, 10/3]", "The first is right. Equal numbers give the length 4.71. Look for the point that is perpendicular to $(-2, 1)$."),
      s([10, 4, 2], "[10, 4, 2]", "The first is right. $(4, 2)$ gives $4 + 4 = 8$, and not 10. You swapped the two numbers."),
    ] },
  ],
  "null-space/check": [
    { id: "la-ck-member", title: "Does it vanish?", level: "Easy", ask: "Let $A = \\begin{pmatrix} 1 & -2 & 1 \\\\ 0 & 3 & k \\end{pmatrix}$ and $v = (3, 2, 1)$. What is the first number of $Av$? And for which $k$ is $v$ in the null space?", fields: [{ label: "First number", answer: 0 }, { label: "$k$", answer: -6 }], by: "[3-4+1, -3*2]", hint: "For the null space, both numbers of $Av$ must be 0.", steps: ["First row: $3 - 4 + 1 = 0$.", "Second row: $0 + 6 + k$. This must be 0 too.", "So $k = -6$."], slips: [
      s([0, 6], "[0, 6]", "The first is right. $6 + 6$ isn’t 0. The two parts have to cancel."),
      s([8, -6], "[8, -6]", "$k$ is right. In the first row, the 2 is multiplied by $-2$: $3 - 4 + 1$."),
      s([0, -3], "[0, -3]", "The first is right. The 3 is multiplied by the second number of $v$, which is 2."),
    ] },
    { id: "la-shapes-only", title: "Only the shape", level: "Easy", ask: "A matrix has 6 rows and 9 columns, and its rank is 4. What is its nullity? How many numbers does a vector of its null space have, and a vector of its column space?", fields: [{ label: "Nullity", answer: 5 }, { label: "Null space vector", answer: 9 }, { label: "Column space vector", answer: 6 }], by: "[9-4, 9, 6]", hint: "The inputs have as many numbers as there are columns. The outputs have as many as there are rows.", steps: ["Nullity: $9 - 4 = 5$.", "The null space lives among the inputs, with 9 numbers.", "The column space lives among the outputs, with 6 numbers."], slips: [
      s([2, 9, 6], "[2, 9, 6]", "You used the rows: $6 - 4$. Rank and nullity add up to the number of columns."),
      s([5, 6, 9], "[5, 6, 9]", "The nullity is right. The other two are swapped. The matrix takes 9 numbers in and gives 6 out."),
      s([5, 5, 4], "[5, 5, 4]", "The nullity is right. 5 and 4 are the dimensions of the two spaces. But a line in space has dimension 1, and its points still have 3 numbers."),
    ] },
    { id: "la-ck-same-output", title: "Two inputs, one output", level: "Easy", ask: "A matrix gives $A \\cdot (5, 1) = (8, 8)$ and also $A \\cdot (3, 4) = (8, 8)$. So a vector $(2, k)$ is in its null space. What is $k$? And what is the first number of $A \\cdot (7, -2)$?", fields: [{ label: "$k$", answer: -3 }, { label: "First number", answer: 8 }], by: "[1-4, 8]", hint: "The difference of two inputs with the same output is sent to 0.", steps: ["$(5, 1) - (3, 4) = (2, -3)$, and $A$ sends it to $(8, 8) - (8, 8) = (0, 0)$.", "So $k = -3$.", "$(7, -2) = (5, 1) + (2, -3)$. Adding a null vector changes nothing, so the output is $(8, 8)$ again."], slips: [
      s([3, 8], "[3, 8]", "The output is right. For $k$, subtract in the same order as in the first number: $5 - 3 = 2$ and $1 - 4 = -3$."),
      s([5, 8], "[5, 8]", "The output is right. You added the second numbers. The null vector is the difference of the two inputs."),
      s([-3, 0], "[-3, 0]", "$k$ is right. Only the added part, $(2, -3)$, is sent to 0. The part $(5, 1)$ still gives $(8, 8)$."),
    ] },
    { id: "la-press-flat", title: "When does something vanish?", level: "Moderate", ask: "For one number $k$, the matrix $\\begin{pmatrix} 1 & 2 \\\\ 3 & k \\end{pmatrix}$ has a null space that is larger than only 0. What is $k$? What is the nullity then? And what is $x$ if $(x, 1)$ is in the null space?", fields: [{ label: "$k$", answer: 6 }, { label: "Nullity", answer: 1 }, { label: "$x$", answer: -2 }], by: "[6, 1, -2]", hint: "A square matrix sends an arrow to 0 exactly when its determinant is 0.", steps: ["The determinant is $k - 6$. It is 0 for $k = 6$.", "Then row 2 is 3 times row 1, so the rank is 1 and the nullity $2 - 1 = 1$.", "$x + 2 = 0$, so $x = -2$."], slips: [
      s([6, 1, 2], "[6, 1, 2]", "$k$ and the nullity are right. $2 + 2 \\cdot 1$ isn’t 0. Move the 2 to the other side with a minus."),
      s([6, 0, -2], "[6, 0, -2]", "You found a vector other than 0 in the null space, so its dimension can’t be 0. It is a line."),
      s([0.667, 1, -2], "[2/3, 1, -2]", "You set $3k - 2 = 0$. In the determinant, 1 is multiplied by $k$ and 2 by 3."),
    ] },
    { id: "la-ck-impossible", title: "This can’t be right", level: "Moderate", ask: "Somebody examines a matrix with 4 rows and 5 columns. “The rank is 3,” they say, “and I have found three independent vectors in the null space.” Both can’t be true. If the rank is 3, how large is the nullity? And if the three vectors are correct, how large is the rank at most?", fields: [{ label: "Nullity for rank 3", answer: 2 }, { label: "Rank at most", answer: 2 }], by: "[5-3, 5-3]", hint: "Rank plus nullity is a fixed number for this matrix. Is it 4 or 5?", steps: ["Rank and nullity add up to the number of columns, 5.", "With the rank 3, the nullity is $5 - 3 = 2$, so there can’t be three independent null vectors.", "With three of them, the nullity is at least 3, so the rank is at most $5 - 3 = 2$."], slips: [
      s([1, 1], "[1, 1]", "You used the 4 rows. The inputs have 5 numbers, one for each column, so the sum is 5."),
      s([2, 3], "[2, 3]", "The first is right. If the nullity is at least 3, then a rank of 3 would make 6, and there are only 5 columns."),
      s([2, 1], "[2, 1]", "The first is right. For the second, you used the 4 rows. The sum is the number of columns."),
    ] },
    { id: "la-ck-other", title: "Another solution, please", level: "Moderate", ask: "A system with three unknowns has the solution $(1, 2, 3)$, and its null space is the line along $(1, -2, 1)$. Which solution has a 0 in the last place? Give its first two numbers.", fields: [{ label: "First number", answer: -2 }, { label: "Second number", answer: 8 }], by: "[1-3, 2+6]", hint: "Every solution is $(1, 2, 3) + t \\cdot (1, -2, 1)$. Which $t$ makes the last number 0?", steps: ["The last number is $3 + t$. It is 0 for $t = -3$.", "First number: $1 - 3 = -2$.", "Second number: $2 - 2 \\cdot (-3) = 8$. The solution is $(-2, 8, 0)$."], slips: [
      s([4, -4], "[4, -4]", "You used $t = 3$. Then the last number is 6. It has to go down from 3 to 0."),
      s([-2, -4], "[-2, -4]", "The first is right. In the second, minus times minus gives plus: $-2 \\cdot (-3) = 6$."),
      s([1, 2], "[1, 2]", "You replaced the last number by 0 and kept the others. Then it isn’t a solution any more. Move along the null space."),
    ] },
    { id: "la-two-units", title: "Meters and centimeters", level: "Moderate", ask: "A model predicts $w_1 \\cdot m + w_2 \\cdot c$ from a length in meters, $m$, and the same length in centimeters, $c = 100m$. With $w = (3, 0)$, it predicts well. Another training gives $w_2 = 0.02$ and the same predictions. What is $w_1$ then? And which number $k$ makes $(100, k)$ a direction that changes no prediction?", fields: [{ label: "$w_1$", answer: 1 }, { label: "$k$", answer: -1 }], by: "[3-0.02*100, -100/100]", hint: "For one meter, the prediction is $w_1 + 100 w_2$. It must stay 3.", steps: ["For $m = 1$, the prediction is $w_1 + 100 w_2 = 3$.", "With $w_2 = 0.02$: $w_1 = 3 - 2 = 1$.", "A change without effect: $100 + 100k = 0$, so $k = -1$."], slips: [
      s([2.98, -1], "[2.98, -1]", "$k$ is right. The second weight is multiplied by 100 centimeters, so it already adds 2."),
      s([5, -1], "[5, -1]", "$k$ is right. The second weight adds 2 to the prediction, so the first one has to give 2 less, and not more."),
      s([1, 1], "[1, 1]", "$w_1$ is right. $(100, 1)$ would raise the prediction by 200. The two changes have to cancel."),
      s([1, -100], "[1, -100]", "$w_1$ is right. $100 \\cdot 1 + k \\cdot 100 = 0$. The centimeters already bring the factor 100."),
    ] },
    { id: "la-ck-three-tins", title: "Three tins, two spices", level: "Hard", ask: "One spoon holds $(2, 1)$ from the red tin, $(1, 1)$ from the blue tin and $(3, 2)$ from the yellow tin. The pot needs $(8, 5)$. One recipe is 3 red, 2 blue and 0 yellow. One yellow spoon always replaces one red and one blue spoon. What is the largest number of yellow spoons, if no number may be negative? How many red ones are left then? And how many spoons is that in all?", fields: [{ label: "Yellow", answer: 2 }, { label: "Red", answer: 1 }, { label: "All spoons", answer: 3 }], by: "[min(3,2), 3-2, 2+1+0]", hint: "The null space is the line along $(1, 1, -1)$. All recipes are $(3, 2, 0) - t \\cdot (1, 1, -1)$.", steps: ["With $t$ yellow spoons, there are $3 - t$ red and $2 - t$ blue ones.", "Blue runs out first, at $t = 2$.", "That leaves 1 red, 0 blue and 2 yellow, together 3 spoons. Check: $(2, 1) + 2 \\cdot (3, 2) = (8, 5)$."], slips: [
      s([3, 0, 3], "[3, 0, 3]", "With 3 yellow spoons, blue would be $2 - 3 = -1$. The pot would also hold 9 grams of ginger."),
      s([2, 3, 5], "[2, 3, 5]", "The yellow is right. Each yellow spoon replaces a red one, so only $3 - 2$ red ones are left."),
      s([2, 1, 5], "[2, 1, 5]", "The first two are right. Two spoons go out for each yellow one that comes in, so the total falls from 5 to 3."),
    ] },
    { id: "la-ck-small-picture", title: "What a small picture forgets", level: "Hard", ask: "A program shrinks a row of 4 pixels to 2. Each new pixel is the mean of two neighbors: $A = \\begin{pmatrix} 0.5 & 0.5 & 0 & 0 \\\\ 0 & 0 & 0.5 & 0.5 \\end{pmatrix}$. What are the rank and the nullity of $A$? The row $(10, 30, 20, 20)$ is shrunk. What is the first new pixel? The program then enlarges the picture by showing each new pixel twice. By how much is the first pixel now too bright, compared with the original?", fields: [{ label: "Rank", answer: 2 }, { label: "Nullity", answer: 2 }, { label: "First new pixel", answer: 20 }, { label: "Too bright by", answer: 10 }], by: "[2, 4-2, (10+30)/2, 20-10]", hint: "The two rows are independent. A null vector is, for example, $(1, -1, 0, 0)$.", steps: ["Two pivots: the rank is 2, and the nullity is $4 - 2 = 2$.", "The first new pixel is $\\frac{10 + 30}{2} = 20$.", "Enlarged, the first pixel is 20 for 10, so it is 10 too bright. What got lost is the null vector $(-10, 10, 0, 0)$: $A$ doesn’t see the difference between neighbors."], slips: [
      s([2, 0, 20, 10], "[2, 0, 20, 10]", "The rest is right. You subtracted the rank from the number of rows. The inputs have 4 numbers."),
      s([2, 2, 40, 30], "[2, 2, 40, 30]", "Rank and nullity are right. The new pixel is the mean, so take half of 40."),
      s([2, 2, 20, 0], "[2, 2, 20, 0]", "The first three are right. The mean isn’t the old pixel: it was 10, and now it is 20."),
    ] },
  ],
  "gram-schmidt/two": [
    { id: "la-straighten", title: "Straighten two arrows", level: "Moderate", ask: "Let $a_1 = (4, 3)$ and $a_2 = (5, 10)$. First $q_1 = (0.8, 0.6)$. What is $q_1 \\cdot a_2$? And what is $q_2$?", fields: [{ label: "$q_1 \\cdot a_2$", answer: 10 }, { label: "$q_2$, first number", answer: -0.6 }, { label: "$q_2$, second number", answer: 0.8 }], by: "[0.8*5+0.6*10, (5-8)/5, (10-6)/5]", hint: "Take $10 \\cdot q_1$ away from $a_2$, and then scale to length 1.", steps: ["$q_1 \\cdot a_2 = 4 + 6 = 10$, so the shadow is $10 \\cdot (0.8, 0.6) = (8, 6)$.", "What is left: $(5, 10) - (8, 6) = (-3, 4)$.", "Its length is 5, so $q_2 = (-0.6, 0.8)$."], slips: [
      s([10, -3, 4], "[10, -3, 4]", "The rest is right, but it still has the length 5. Divide it by 5."),
      s([10, -5, 0], "[10, 5-10, 0]", "You took the number 10 away from both components. First multiply it by $q_1$, to get the shadow $(8, 6)$."),
      s([10, 0.447, 0.894], "[10, 5/math.sqrt(125), 10/math.sqrt(125)]", "You only scaled $a_2$. Take the shadow on $q_1$ away first. Otherwise, there is no right angle."),
      s([50, -0.6, 0.8], "[50, -0.6, 0.8]", "$q_2$ is right. For the first number, use $q_1$ with length 1, and not $a_1$."),
    ] },
  ],
  "gram-schmidt/three": [
    { id: "la-third-direction", title: "Two shadows to remove", level: "Moderate", ask: "Finished are $q_1 = (1, 0, 0)$ and $q_2 = (0, 0.6, 0.8)$. Next is $a_3 = (4, 5, 10)$. What are its two dot products with $q_1$ and $q_2$? How long is the rest? And what is the second number of $q_3$?", fields: [{ label: "With $q_1$", answer: 4 }, { label: "With $q_2$", answer: 11 }, { label: "Length of the rest", answer: 2 }, { label: "$q_3$, second number", answer: -0.8 }], by: "[4, 0.6*5+0.8*10, math.hypot(5-6.6, 10-8.8), (5-6.6)/2]", hint: "The rest is $a_3 - 4 q_1 - 11 q_2$.", steps: ["The dot products are $4$ and $3 + 8 = 11$.", "The rest is $(4, 5, 10) - (4, 0, 0) - (0, 6.6, 8.8) = (0, -1.6, 1.2)$.", "Its length is $\\sqrt{2.56 + 1.44} = 2$, so $q_3 = (0, -0.8, 0.6)$."], slips: [
      s([4, 11, 2, -1.6], "[4, 11, 2, -1.6]", "Everything is right except the last step. Divide the rest by its length, 2."),
      s([4, 11, 4.472, -0.358], "[4, 11, math.sqrt(20), -1.6/math.sqrt(20)]", "You took away only the shadow on $q_2$. The part along $q_1$, which is 4, has to go as well."),
      s([4, 11, 2, 0.8], "[4, 11, 2, 0.8]", "The size is right. The rest is $5 - 6.6 = -1.6$, so the sign is negative."),
    ] },
  ],
  "gram-schmidt/qr": [
    { id: "la-with-qr", title: "Solve it with QR", level: "Moderate", ask: "For $A = \\begin{pmatrix} 3 & 10 \\\\ 4 & 5 \\end{pmatrix}$, $Q = \\begin{pmatrix} 0.6 & 0.8 \\\\ 0.8 & -0.6 \\end{pmatrix}$ and $R = \\begin{pmatrix} 5 & 10 \\\\ 0 & 5 \\end{pmatrix}$. Solve $Ax = b$ for $b = (23, 14)$. What is $Q^T b$, and what is $x$?", fields: [{ label: "$Q^T b$, first", answer: 25 }, { label: "$Q^T b$, second", answer: 10 }, { label: "$x_1$", answer: 1 }, { label: "$x_2$", answer: 2 }], by: "[0.6*23+0.8*14, 0.8*23-0.6*14, (25-20)/5, 10/5]", hint: "Take the dot product of $b$ with each column of $Q$. Then solve $Rx = Q^T b$ from below.", steps: ["$Q^T b = (13.8 + 11.2, \\; 18.4 - 8.4) = (25, 10)$.", "Last row: $5 x_2 = 10$, so $x_2 = 2$.", "First row: $5 x_1 + 20 = 25$, so $x_1 = 1$. Check: $(3, 4) + 2 \\cdot (10, 5) = (23, 14)$."], slips: [
      s([25, 10, 5, 2], "[25, 10, 5, 2]", "Everything is right up to $x_2$. In the first row, $10 \\cdot 2$ has to be taken away before you divide: $5 x_1 = 25 - 20$."),
      s([25, 26.8, -5.72, 5.36], "[25, 26.8, (25-53.6)/5, 26.8/5]", "You lost the minus in the second column of $Q$: $0.8 \\cdot 23 - 0.6 \\cdot 14$."),
      s([25, 10, 2, 1], "[25, 10, 2, 1]", "The first two are right, and $x_1$ and $x_2$ are swapped. The last row gives $x_2$."),
    ] },
  ],
  "gram-schmidt/check": [
    { id: "la-ck-one-shadow", title: "One shadow was forgotten", level: "Easy", ask: "Two directions are finished: $q_1 = (1, 0, 0)$ and $q_2 = (0, 1, 0)$. Next is $a_3 = (2, 5, 4)$. Somebody takes only its shadow on $q_2$ away and gets $(2, 0, 4)$. What is the dot product of this result with $q_1$? And what are the first and the last number of the correct rest?", fields: [{ label: "Dot product with $q_1$", answer: 2 }, { label: "Correct rest, first", answer: 0 }, { label: "Correct rest, last", answer: 4 }], by: "[2*1, 2-2, 4]", hint: "The rest must be perpendicular to both finished directions.", steps: ["$(2, 0, 4) \\cdot (1, 0, 0) = 2$. That isn’t 0, so a shadow is still there.", "The shadow on $q_1$ is $2 \\cdot (1, 0, 0)$. Take it away as well.", "The correct rest is $(2, 5, 4) - (2, 0, 0) - (0, 5, 0) = (0, 0, 4)$."], slips: [
      s([2, 2, 4], "[2, 2, 4]", "The dot product is right, and it shows that the 2 still has to go. Take the shadow on $q_1$ away too."),
      s([2, 0, 1], "[2, 0, 1]", "The dot product is right. The question asks for the rest before it is scaled to length 1."),
      s([2, 0, 2], "[2, 0, 2]", "The dot product is right. You took 2 away from the last number as well. The shadow on $q_1$ is $(2, 0, 0)$, so only the first number changes."),
    ] },
    { id: "la-ck-read-r", title: "Read the lengths from R", level: "Easy", ask: "A QR decomposition has $R = \\begin{pmatrix} 3 & 6 \\\\ 0 & 2 \\end{pmatrix}$. How long is the first column of $A$, and how long is the second? Two decimals are enough. How large is the area between them?", fields: [{ label: "First column", answer: 3 }, { label: "Second column", answer: 6.325 }, { label: "Area", answer: 6 }], by: "[3, math.hypot(6,2), 3*2]", hint: "$a_1 = 3 q_1$ and $a_2 = 6 q_1 + 2 q_2$, and $q_1$, $q_2$ are perpendicular.", steps: ["$a_1 = 3 q_1$ has the length 3.", "$a_2 = 6 q_1 + 2 q_2$ has the length $\\sqrt{36 + 4} \\approx 6.32$, by Pythagoras.", "$Q$ keeps areas, so the area is $3 \\cdot 2 = 6$."], slips: [
      s([3, 8, 6], "[3, 8, 6]", "The first and the last are right. The two parts are perpendicular, so their lengths don’t add up. Use Pythagoras."),
      s([3, 2, 6], "[3, 2, 6]", "The first and the last are right. 2 is only the rest, without the shadow of 6."),
      s([3, 6.325, 18], "[3, math.hypot(6,2), 18]", "The lengths are right. The height of the area is the rest, 2, and not the shadow, 6."),
    ] },
    { id: "la-ck-rebuild", title: "Back to the old street", level: "Easy", ask: "In a Gram-Schmidt calculation, $q_1 = (0.6, 0.8)$ and $q_2 = (-0.8, 0.6)$. The shadow of $a_2$ on $q_1$ was 4 long, and the rest was 5 long. What was $a_2$?", fields: [{ label: "First number", answer: -1.6 }, { label: "Second number", answer: 6.2 }], by: "[4*0.6-5*0.8, 4*0.8+5*0.6]", hint: "Put the two parts back together: the shadow and the rest.", steps: ["The shadow is $4 \\cdot q_1 = (2.4, 3.2)$.", "The rest is $5 \\cdot q_2 = (-4, 3)$.", "Together: $a_2 = (-1.6, \\; 6.2)$."], slips: [
      s([6.4, 6.2], "[4*0.6+5*0.8, 6.2]", "The second is right. $q_2$ begins with $-0.8$, so 4 is taken away in the first number."),
      s([-0.2, 6.4], "[5*0.6-4*0.8, 5*0.8+4*0.6]", "You swapped the two lengths. 4 belongs to $q_1$, and 5 to $q_2$."),
      s([2.4, 3.2], "[2.4, 3.2]", "That is only the shadow. Add the rest, $5 \\cdot q_2$."),
    ] },
    { id: "la-small-r", title: "Fill in R", level: "Moderate", ask: "Let $a_1 = (0, 2)$ and $a_2 = (3, 4)$ be the columns of $A = QR$. Which three numbers does $R = \\begin{pmatrix} r & s \\\\ 0 & t \\end{pmatrix}$ contain?", fields: [{ label: "$r$", answer: 2 }, { label: "$s$", answer: 4 }, { label: "$t$", answer: 3 }], by: "[2, 0*3+1*4, 3]", hint: "$r$ is the length of $a_1$, $s$ the length of the shadow, and $t$ the length of the rest.", steps: ["$r = 2$, so $q_1 = (0, 1)$.", "$s = q_1 \\cdot a_2 = 4$.", "The rest is $(3, 4) - (0, 4) = (3, 0)$, so $t = 3$."], slips: [
      s([2, 8, 3], "[2, 8, 3]", "You used $a_1 \\cdot a_2$. The number in $R$ uses $q_1$, which has the length 1."),
      s([2, 4, 5], "[2, 4, 5]", "$t$ isn’t the length of $a_2$, but of what is left after the shadow has been taken away."),
      s([2, 3, 4], "[2, 3, 4]", "$s$ and $t$ are swapped. The shadow is the part along $q_1 = (0, 1)$, and that is the second number of $a_2$."),
    ] },
    { id: "la-ck-test-right", title: "Test the right angle", level: "Moderate", ask: "For $a_1 = (2, 2, 1)$ and $a_2 = (3, 0, 3)$, somebody says that $(-3, -6, 0)$ is left of $a_2$. What is the dot product of this rest with $a_1$? It isn’t 0, so there is a mistake. The length of $a_1$ is 3. What are the first and the second number of the correct rest?", fields: [{ label: "Their dot product", answer: -18 }, { label: "Correct rest, first", answer: 1 }, { label: "Correct rest, second", answer: -2 }], by: "[-6-12, 3-9/9*2, 0-9/9*2]", hint: "$c = \\frac{a_1 \\cdot a_2}{a_1 \\cdot a_1}$. Work out both dot products.", steps: ["$(-3, -6, 0) \\cdot (2, 2, 1) = -6 - 12 = -18$. That isn’t a right angle.", "$a_1 \\cdot a_2 = 6 + 0 + 3 = 9$ and $a_1 \\cdot a_1 = 9$, so $c = 1$.", "The rest is $(3, 0, 3) - (2, 2, 1) = (1, -2, 2)$. Check: $2 - 4 + 2 = 0$."], slips: [
      s([-18, -3, -6], "[-18, -3, -6]", "The dot product is right, and it shows that this rest is wrong. They scaled $a_1$ only once. Divide by $a_1 \\cdot a_1$."),
      s([-18, 5, 2], "[-18, 5, 2]", "The dot product is right. Take the shadow away from $a_2$. You added it."),
      s([-18, 1, 2], "[-18, 1, 2]", "Two are right. The second number is $0 - 2$, so it is negative."),
    ] },
    { id: "la-nothing-left", title: "Nothing is left", level: "Moderate", ask: "Let $a_1 = (1, 2, 2)$ and $a_2 = (2, k, 4)$. For which $k$ is nothing left of $a_2$ after its shadow on $a_1$ is taken away? And how long is the shadow then?", fields: [{ label: "$k$", answer: 4 }, { label: "Length of the shadow", answer: 6 }], by: "[4, (2+8+8)/3]", hint: "Nothing is left if $a_2$ lies on the line of $a_1$.", steps: ["The first and the last number of $a_2$ are twice those of $a_1$.", "So $k = 2 \\cdot 2 = 4$. Then $a_2$ is all shadow.", "Its length is $\\sqrt{4 + 16 + 16} = 6$, twice the length of $a_1$."], slips: [
      s([4, 3], "[4, 3]", "$k$ is right. 3 is the length of $a_1$. The shadow is $a_2$ itself, and it is twice as long."),
      s([4, 18], "[4, 18]", "$k$ is right. $a_1 \\cdot a_2 = 18$ still has to be divided by the length of $a_1$."),
      s([-5, 0], "[-5, 0]", "You made $a_2$ perpendicular to $a_1$. Then there is no shadow at all, and everything is left. You need the opposite."),
    ] },
    { id: "la-ck-order", title: "Begin with the other one", level: "Moderate", ask: "Let $a_1 = (1, 0)$ and $a_2 = (3, 4)$. This time, begin with $a_2$, so the first finished vector is $(0.6, 0.8)$. How long is the shadow of $a_1$ on it? And what is the second finished vector?", fields: [{ label: "Length of the shadow", answer: 0.6 }, { label: "First number", answer: 0.8 }, { label: "Second number", answer: -0.6 }], by: "[0.6, 0.64/0.8, -0.48/0.8]", hint: "Take $0.6 \\cdot (0.6, 0.8)$ away from $(1, 0)$. Then scale to length 1.", steps: ["The shadow is $0.6 \\cdot (0.6, 0.8) = (0.36, 0.48)$.", "The rest is $(0.64, -0.48)$, with the length $\\sqrt{0.4096 + 0.2304} = 0.8$.", "Scaled: $(0.8, -0.6)$. If you begin with $a_1$, you get $(1, 0)$ and $(0, 1)$. Both bases are correct."], slips: [
      s([0.6, 0.64, -0.48], "[0.6, 0.64, -0.48]", "That is the rest. It still has to be divided by its length, 0.8."),
      s([3, 0, 1], "[3, 0, 1]", "You began with $a_1$. That gives a correct basis too, but the question begins with $a_2$."),
      s([0.6, 0.8, 0.6], "[0.6, 0.8, 0.6]", "Two are right. The second number of the rest is $0 - 0.48$, so it is negative."),
    ] },
    { id: "la-line-by-shadow", title: "A line from two shadows", level: "Hard", ask: "The columns of a line are $a_1 = (1, 1, 1)$ and $a_2 = (0, 1, 2)$. Take the shadow of $a_2$ on $a_1$ away. What is the first number of the rest $r$? For the data $b = (2, 1, 6)$, the slope is $\\frac{r \\cdot b}{r \\cdot r}$. What is it? And what is the start of the line, if the line goes through the mean point $(1, 3)$?", fields: [{ label: "Rest, first number", answer: -1 }, { label: "Slope", answer: 2 }, { label: "Start", answer: 1 }], by: "[0-1, (-2+6)/2, 3-2*1]", hint: "The shadow of a vector on $(1, 1, 1)$ has the mean of the vector in every place.", steps: ["The mean of $(0, 1, 2)$ is 1, so the rest is $(-1, 0, 1)$.", "Slope: $\\frac{-2 + 0 + 6}{1 + 0 + 1} = 2$.", "Start: $3 - 2 \\cdot 1 = 1$. So Gram-Schmidt centers the weeks, and the line is $1 + 2x$, as before."], slips: [
      s([0, 2.6, 0.4], "[0, 13/5, 3-13/5]", "You used $a_2$ without taking its shadow away. It isn’t perpendicular to the ones yet, so the two weights disturb each other."),
      s([-1, 4, -1], "[-1, 4, -1]", "The rest is right. For the slope, divide by $r \\cdot r = 2$."),
      s([-1, 2, 3], "[-1, 2, 3]", "The slope is right. 3 is the height at the mean week, 1. Go one step back to week 0."),
    ] },
    { id: "la-ck-nearest", title: "The nearest mixture", level: "Hard", ask: "The columns $a_1 = (1, 2, 2)$ and $a_2 = (3, 3, 0)$ have $q_1 = \\frac{1}{3}(1, 2, 2)$, $q_2 = \\frac{1}{3}(2, 1, -2)$ and $R = \\begin{pmatrix} 3 & 3 \\\\ 0 & 3 \\end{pmatrix}$. For $b = (9, 3, 6)$, there is no exact solution. Which amounts $x_1$ and $x_2$ of the columns come closest? And how long is the error?", fields: [{ label: "$x_1$", answer: 2 }, { label: "$x_2$", answer: 1 }, { label: "Length of the error", answer: 6 }], by: "[(9-3)/3, 3/3, math.sqrt(16+16+4)]", hint: "Solve $Rx = Q^T b$. Then work out $b - x_1 a_1 - x_2 a_2$.", steps: ["$Q^T b = \\left(\\frac{9 + 6 + 12}{3}, \\; \\frac{18 + 3 - 12}{3}\\right) = (9, 3)$.", "$3 x_2 = 3$ gives $x_2 = 1$, and $3 x_1 + 3 = 9$ gives $x_1 = 2$.", "The mixture is $(5, 7, 4)$ and the error $(4, -4, 2)$, with the length $\\sqrt{36} = 6$. It is perpendicular to both columns."], slips: [
      s([9, 3, 28.302], "[9, 3, math.sqrt(9**2+24**2+12**2)]", "These are the numbers of $Q^T b$. Solve $Rx = Q^T b$ with back substitution first."),
      s([3, 1, 6.708], "[3, 1, math.sqrt(9+36)]", "$x_2$ is right. In the first row, $3 x_2$ takes part as well: $3 x_1 + 3 = 9$."),
      s([2, 1, 36], "[2, 1, 36]", "The amounts are right. The length of the error needs the root of 36."),
    ] },
  ],
  "similar-matrices/basis": [
    { id: "la-two-addresses", title: "There and back", level: "Moderate", ask: "The streets of a map run along $(1, 2)$ and $(3, 1)$. A well has the address $(1, -1)$ on this map. What are its usual coordinates? A tree has the usual coordinates $(7, 4)$. What is its address on the map?", fields: [{ label: "Well, first", answer: -2 }, { label: "Well, second", answer: 1 }, { label: "Tree, first", answer: 1 }, { label: "Tree, second", answer: 2 }], by: "[1*1+3*(-1), 2*1+1*(-1), (7-3*4)/(1-6), (4-2*7)/(1-6)]", hint: "For the well, multiply by $P = \\begin{pmatrix} 1 & 3 \\\\ 2 & 1 \\end{pmatrix}$. For the tree, solve $P x = (7, 4)$.", steps: ["Well: $1 \\cdot (1, 2) - 1 \\cdot (3, 1) = (-2, 1)$.", "Tree: $x + 3y = 7$ and $2x + y = 4$. Row 2 minus twice row 1: $-5y = -10$, so $y = 2$.", "Then $x = 7 - 6 = 1$. Check: $(1, 2) + 2 \\cdot (3, 1) = (7, 4)$."], slips: [
      s([-1, 2, 1, 2], "[-1, 2, 1, 2]", "The tree is right. For the well, the streets are the **columns** of $P$. You used them as rows."),
      s([-2, 1, 19, 18], "[-2, 1, 19, 18]", "The well is right. For the tree, you multiplied by $P$ as well. But here the usual coordinates are known, so you need the inverse."),
      s([-2, 1, 2, 1], "[-2, 1, 2, 1]", "The well is right. The address of the tree is swapped: $2 \\cdot (1, 2) + 1 \\cdot (3, 1) = (5, 5)$."),
    ] },
  ],
  "similar-matrices/movement": [
    { id: "la-new-matrix", title: "Write it for the new map", level: "Hard", ask: "Let $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ and $P = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$. What is $B = P^{-1} A P$?", fields: [{ label: "Top left", answer: 2 }, { label: "Top right", answer: 0 }, { label: "Bottom left", answer: 2 }, { label: "Bottom right", answer: 5 }], by: "[4-2, 5-5, 2, 5]", hint: "$P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$. Work out $AP$ first.", steps: ["$A P = \\begin{pmatrix} 4 & 5 \\\\ 2 & 5 \\end{pmatrix}$.", "$P^{-1}$ takes the second row away from the first: $\\begin{pmatrix} 2 & 0 \\\\ 2 & 5 \\end{pmatrix}$.", "Check: the trace is 7 and the determinant 10, as for $A$."], slips: [
      s([4, 5, 2, 5], "[4, 5, 2, 5]", "That is $AP$. The step back is missing: multiply by $P^{-1}$ from the left."),
      s([6, -2, 2, 1], "[6, -2, 2, 1]", "That is $P A P^{-1}$, with the two swapped. The trace is right, but it is the matrix for another map."),
      s([6, 10, 2, 5], "[6, 10, 2, 5]", "You multiplied by $P$ on both sides. The left one must be the inverse, so its 1 becomes −1. The trace of 11 shows the mistake."),
    ] },
  ],
  "similar-matrices/stays": [
    { id: "la-missing-entry", title: "Two missing numbers", level: "Moderate", ask: "The matrices $\\begin{pmatrix} 5 & 2 \\\\ 1 & 4 \\end{pmatrix}$ and $\\begin{pmatrix} 8 & 2 \\\\ c & d \\end{pmatrix}$ are similar. What are $d$ and $c$? And what is the larger eigenvalue of both?", fields: [{ label: "$d$", answer: 1 }, { label: "$c$", answer: -5 }, { label: "Larger eigenvalue", answer: 6 }], by: "[9-8, (8*1-18)/2, 6]", hint: "The trace gives you $d$. Then the determinant gives you $c$.", steps: ["The trace is 9, so $d = 9 - 8 = 1$.", "The determinant is 18, so $8 \\cdot 1 - 2c = 18$ and $c = -5$.", "Sum 9 and product 18: the eigenvalues are 6 and 3."], slips: [
      s([1, 5, 6], "[1, 5, 6]", "$d$ is right. $8 - 2c = 18$ means $-2c = 10$, so $c$ is negative."),
      s([4, 1, 6], "[4, 1, 6]", "You copied the entries of the first matrix. Similar matrices share the trace and the determinant, and not their entries."),
      s([1, -5, 8], "[1, -5, 8]", "$c$ and $d$ are right. The eigenvalues aren’t on the diagonal. They have the sum 9 and the product 18."),
    ] },
  ],
  "similar-matrices/equivalent": [
    { id: "la-only-rank", title: "How many kinds are there?", level: "Moderate", ask: "Two matrices of the same shape are equivalent exactly when they have the same rank. How many different kinds of $3 \\times 4$ matrices are there, then, if the zero matrix counts too? And how many ones has the simplest matrix that is equivalent to $\\begin{pmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 0 & 2 \\\\ 0 & 0 & 1 & 1 \\end{pmatrix}$?", fields: [{ label: "Kinds", answer: 4 }, { label: "Ones", answer: 2 }], by: "[min(3,4)+1, 2]", hint: "The rank can be at most 3. And what is the smallest rank?", steps: ["The possible ranks are 0, 1, 2 and 3. That makes 4 kinds.", "In the matrix, row 2 is twice row 1. Rows 1 and 3 are independent, so the rank is 2.", "The simplest matrix has 2 ones on its diagonal."], slips: [
      s([3, 2], "[3, 2]", "The second is right. You left out the zero matrix, with the rank 0."),
      s([5, 2], "[5, 2]", "The second is right. A matrix with 3 rows can’t have the rank 4."),
      s([4, 3], "[4, 3]", "The first is right. Row 2 is twice row 1, so it brings nothing new. Only two independent rows are left."),
    ] },
  ],
  "similar-matrices/check": [
    { id: "la-ck-turned-map", title: "A turned map", level: "Easy", ask: "The streets of a map run along $(0.6, 0.8)$ and $(-0.8, 0.6)$. They are orthonormal. The market is at the usual point $(3, 4)$. What is its address on this map?", fields: [{ label: "First", answer: 5 }, { label: "Second", answer: 0 }], by: "[0.6*3+0.8*4, -0.8*3+0.6*4]", hint: "With orthonormal streets, each number of the address is a dot product.", steps: ["First street: $1.8 + 3.2 = 5$.", "Second street: $-2.4 + 2.4 = 0$.", "The market lies on the first street, 5 steps from the origin. Its length hasn’t changed."], slips: [
      s([-1.4, 4.8], "[0.6*3-0.8*4, 0.8*3+0.6*4]", "You multiplied by $P$. That turns an address into a usual point. Here you need $P^{-1}$, which is $P^T$."),
      s([5, 4.8], "[5, 4.8]", "The first is right. The second street begins with $-0.8$, so the two parts cancel."),
      s([3, 4], "[3, 4]", "Those are the usual coordinates. On the turned map, the numbers are different."),
    ] },
    { id: "la-ck-not-similar", title: "Same trace, and still different", level: "Easy", ask: "Compare $A = \\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$ with $B = \\begin{pmatrix} 6 & 0 \\\\ 0 & k \\end{pmatrix}$. For which $k$ do they have the same trace? What are the determinants of $A$ and of $B$ then? (Can they be similar?)", fields: [{ label: "$k$", answer: 1 }, { label: "Determinant of $A$", answer: 10 }, { label: "Determinant of $B$", answer: 6 }], by: "[7-6, 12-2, 6*1]", hint: "The trace of $A$ is $3 + 4$.", steps: ["The trace of $A$ is 7, so $6 + k = 7$ and $k = 1$.", "The determinant of $A$ is $12 - 2 = 10$.", "The determinant of $B$ is $6 \\cdot 1 = 6$. They differ, so the matrices aren’t similar, although the traces agree."], slips: [
      s([1, 14, 6], "[1, 14, 6]", "$k$ is right. In the determinant of $A$, the second product is subtracted: $12 - 2$."),
      s([1.667, 10, 10], "[10/6, 10, 10]", "You made the determinants equal. The question asks for the same trace."),
      s([1, 10, 7], "[1, 10, 7]", "The first two are right. 7 is the trace of $B$. Its determinant is $6 \\cdot 1$."),
    ] },
    { id: "la-ck-simplest", title: "Ones and zeros", level: "Easy", ask: "A matrix has 5 rows and 7 columns, and its rank is 3. It is equivalent to a matrix that contains only ones and zeros, with the ones on the diagonal. How many ones does this matrix have, and how many zeros?", fields: [{ label: "Ones", answer: 3 }, { label: "Zeros", answer: 32 }], by: "[3, 5*7-3]", hint: "Equivalent matrices share the shape and the rank.", steps: ["The number of ones is the rank, 3.", "The shape stays, so there are $5 \\cdot 7 = 35$ numbers.", "The other $35 - 3 = 32$ are zeros."], slips: [
      s([5, 30], "[5, 30]", "A diagonal with 5 ones has the rank 5. Equivalent matrices have the same rank, 3."),
      s([3, 6], "[3, 6]", "The ones are right. The simplest matrix isn’t cut down to $3 \\times 3$. It keeps the shape $5 \\times 7$."),
      s([3, 4], "[3, 4]", "The ones are right. 4 is the number of columns without a pivot. Count all zeros in the table."),
    ] },
    { id: "la-swap-simple", title: "A better map for a mirror", level: "Moderate", ask: "The matrix $A = \\begin{pmatrix} 0 & 1 \\\\ 1 & 0 \\end{pmatrix}$ exchanges the two coordinates. Choose the streets $(1, 1)$ and $(1, -1)$. What two numbers stand on the diagonal of $B = P^{-1} A P$? And what is the usual point $(5, 1)$ called on this map? Give its first number.", fields: [{ label: "Diagonal, first", answer: 1 }, { label: "Diagonal, second", answer: -1 }, { label: "Address, first number", answer: 3 }], by: "[1, -1, (5+1)/2]", hint: "What does $A$ do to $(1, 1)$, and what to $(1, -1)$?", steps: ["$A$ leaves $(1, 1)$ as it is, so the first number is 1.", "$A$ sends $(1, -1)$ to $(-1, 1)$, so the second is −1.", "$x + y = 5$ and $x - y = 1$ give $x = 3$ and $y = 2$. So the address is $(3, 2)$."], slips: [
      s([0, 0, 3], "[0, 0, 3]", "The address is right. You read the diagonal of $A$. On the new map, the matrix is another one: ask what happens to each street."),
      s([1, 1, 3], "[1, 1, 3]", "The arrow $(1, -1)$ turns around, so its factor is −1. The determinant of $A$ is −1, too."),
      s([1, -1, 6], "[1, -1, 6]", "The diagonal is right. $P \\cdot (5, 1) = (6, 4)$ goes the wrong way. For the address, use $P^{-1}$."),
    ] },
    { id: "la-ck-through-map", title: "Move on the easy map", level: "Moderate", ask: "The streets of a map run along $(1, 1)$ and $(0, 1)$. On this map, a movement is simple: it doubles the first number of an address and triples the second. What is the address of the usual point $(1, 3)$? And to which usual point does the movement send it?", fields: [{ label: "Address, first", answer: 1 }, { label: "Address, second", answer: 2 }, { label: "End, first", answer: 2 }, { label: "End, second", answer: 8 }], by: "[1, 3-1, 2*1, 2*1+3*2]", hint: "Three steps: find the address, move there, and translate back.", steps: ["$(1, 3) = 1 \\cdot (1, 1) + 2 \\cdot (0, 1)$, so the address is $(1, 2)$.", "The movement makes it $(2, 6)$.", "Back to the usual map: $2 \\cdot (1, 1) + 6 \\cdot (0, 1) = (2, 8)$."], slips: [
      s([1, 2, 2, 6], "[1, 2, 2, 6]", "The address is right. $(2, 6)$ is still an address on this map. Translate it back into a usual point."),
      s([1, 3, 2, 9], "[1, 3, 2, 9]", "You stretched the usual coordinates. The simple rule holds only for addresses on the new map."),
      s([1, 4, 2, 14], "[1, 4, 2, 14]", "For the address, you multiplied by $P$. You need the other direction: the first street already goes 1 up, so only 2 are missing."),
    ] },
    { id: "la-cubed", title: "The third power", level: "Moderate", ask: "$B = P^{-1} A P$ with $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$, which has the eigenvalues 5 and 2. What are the trace and the determinant of $B^3$?", fields: [{ label: "Trace", answer: 133 }, { label: "Determinant", answer: 1000 }], by: "[5**3+2**3, 10**3]", hint: "$B^3 = P^{-1} A^3 P$, so $B^3$ is similar to $A^3$. What are the eigenvalues of $A^3$?", steps: ["The eigenvalues of $A^3$ are $5^3 = 125$ and $2^3 = 8$.", "Similar matrices share them, so the trace of $B^3$ is $125 + 8 = 133$.", "The determinant is $125 \\cdot 8 = 1000$."], slips: [
      s([343, 1000], "[343, 1000]", "The determinant is right. The trace isn’t $7^3$. Take the power of each eigenvalue first, then add."),
      s([21, 30], "[21, 30]", "You multiplied by 3. A third power multiplies the eigenvalue three times: $5 \\cdot 5 \\cdot 5$."),
      s([133, 10], "[133, 10]", "The trace is right. The determinant also grows: each of the three movements changes areas by 10."),
    ] },
    { id: "la-ck-half-blocks", title: "A map in half blocks", level: "Moderate", ask: "On a new map, both streets are only half as long: $(0.5, 0)$ and $(0, 0.5)$. What is the address of the usual point $(3, 2)$ on it? A movement has the usual matrix $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$. What stands in the first row of its matrix $B = P^{-1} A P$ on the new map?", fields: [{ label: "Address, first", answer: 6 }, { label: "Address, second", answer: 4 }, { label: "$B$, top left", answer: 4 }, { label: "$B$, top right", answer: 1 }], by: "[3/0.5, 2/0.5, 2*4*0.5, 2*1*0.5]", hint: "Shorter steps mean more steps. And $P$ is 0.5 times the identity matrix. What is $P^{-1}$?", steps: ["With half steps you need twice as many: $(6, 4)$.", "$P = 0.5 \\cdot I$ and $P^{-1} = 2 \\cdot I$.", "$B = 2 \\cdot 0.5 \\cdot A = A$. The addresses change, but this movement has the same matrix on both maps."], slips: [
      s([1.5, 1, 4, 1], "[1.5, 1, 4, 1]", "The matrix is right. You halved the numbers. If the steps are shorter, you need more of them."),
      s([6, 4, 8, 2], "[6, 4, 8, 2]", "The address is right. You used $P^{-1}$, but left out $P$. The factors 2 and 0.5 cancel."),
      s([6, 4, 2, 0.5], "[6, 4, 2, 0.5]", "The address is right. You used $P$, but left out $P^{-1}$. The factors 0.5 and 2 cancel."),
    ] },
    { id: "la-hidden-map", title: "Nobody sees the difference", level: "Hard", ask: "A network without bends has the layers $W_1 = \\begin{pmatrix} 2 & 0 \\\\ 1 & 1 \\end{pmatrix}$ and $W_2 = \\begin{pmatrix} 1 & 2 \\end{pmatrix}$. Put $M = \\begin{pmatrix} 1 & 1 \\\\ 0 & 1 \\end{pmatrix}$ in between: the new layers are $M W_1$ and $W_2 M^{-1}$. What are the two numbers of $W_2 M^{-1}$? And what does the new network give for $x = (1, 1)$?", fields: [{ label: "First number", answer: 1 }, { label: "Second number", answer: 1 }, { label: "Output", answer: 6 }], by: "[1, 1*(-1)+2*1, 1*4+1*2]", hint: "$M^{-1} = \\begin{pmatrix} 1 & -1 \\\\ 0 & 1 \\end{pmatrix}$. The output must be the same as before.", steps: ["$W_2 M^{-1} = (1, \\; -1 + 2) = (1, 1)$.", "$M W_1 = \\begin{pmatrix} 3 & 1 \\\\ 1 & 1 \\end{pmatrix}$, and it sends $(1, 1)$ to $(4, 2)$.", "The output is $4 + 2 = 6$. The old network gives $W_1 x = (2, 2)$ and $2 + 4 = 6$ as well."], slips: [
      s([1, 3, 10], "[1, 3, 10]", "You multiplied by $M$ instead of its inverse. Then the two changes don’t cancel."),
      s([1, 1, 4], "[1, 1, 4]", "The two numbers are right. For the output, the first layer has changed as well: $M W_1 x = (4, 2)$, and not $(2, 2)$."),
      s([1, 2, 8], "[1, 2, 8]", "You left $W_2$ as it was. If the first layer is multiplied by $M$, the second one has to undo it."),
    ] },
    { id: "la-ck-arrow-address", title: "The same arrow, another name", level: "Hard", ask: "The matrix $A = \\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ has the eigenvector $v = (1, -2)$ with the eigenvalue 2. A map has the streets $(2, 1)$ and $(1, 1)$, so $P^{-1} = \\begin{pmatrix} 1 & -1 \\\\ -1 & 2 \\end{pmatrix}$. What is the address of $v$ on this map? And what does $B = P^{-1} A P$ make of this address? You don’t have to work out $B$.", fields: [{ label: "Address, first", answer: 3 }, { label: "Address, second", answer: -5 }, { label: "Result, first", answer: 6 }, { label: "Result, second", answer: -10 }], by: "[1+2, -1-4, 2*3, 2*(-5)]", hint: "Similar matrices share their eigenvalues. The arrow stays the same, and only its address is new.", steps: ["$P^{-1} v = (1 + 2, \\; -1 - 4) = (3, -5)$.", "On the new map, $(3, -5)$ is an eigenvector of $B$ with the same eigenvalue, 2.", "So $B$ sends it to $2 \\cdot (3, -5) = (6, -10)$."], slips: [
      s([0, -1, 0, -2], "[0, -1, 0, -2]", "You multiplied by $P$ and not by $P^{-1}$. $P$ turns addresses into usual coordinates, and here you need the address."),
      s([3, -5, 2, -4], "[3, -5, 2, -4]", "The address is right. $(2, -4)$ is the result in usual coordinates. The question asks for its address: twice $(3, -5)$."),
      s([1, -2, 2, -4], "[1, -2, 2, -4]", "An eigenvector gets new numbers on a new map. Only the eigenvalue stays the same."),
      s([-1, 3, -2, 6], "[-1, 3, -2, 6]", "You lost signs: $1 \\cdot 1 + (-1) \\cdot (-2) = 1 + 2$ and $-1 \\cdot 1 + 2 \\cdot (-2) = -1 - 4$."),
    ] },
  ],
};
