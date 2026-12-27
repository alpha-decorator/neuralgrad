/** The problems of the math practice sets. Text between $ signs is a formula.
    `by` works out the same numbers in Python, so that `npm run check-code` can prove every answer and every typical mistake. */
export type Slip = { got: number[]; by: string; teach: string };
export type Problem = { id: string; title: string; level?: string; ask: string; fields: { label?: string; answer: number }[]; by: string; slips: Slip[]; hint: string; steps: string[] };

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

export const problems = {
  moderate: [
    { id: "taxi", title: "A taxi ride", ask: "A taxi costs 40 to get in and 12 for each kilometer, so $f(x) = 40 + 12x$. What does a ride of 5 kilometers cost?", fields: [{ answer: 100 }], by: "[40+12*5]", hint: "$f(5)$ means: put 5 wherever there is an $x$.", steps: ["Put 5 in place of $x$: $f(5) = 40 + 12 \\cdot 5$.", "Multiply first: $12 \\cdot 5 = 60$.", "Then add: $40 + 60 = 100$."], slips: [
      s([260], "[(40+12)*5]", "You added 40 and 12 first, so the starting fee is paid for every kilometer. Multiplying comes before adding, and the 40 is paid once."),
      s([60], "[12*5]", "That is the price of the kilometers. The 40 for getting in is still missing."),
      s([57], "[40+12+5]", "$12x$ means 12 times $x$, not 12 plus $x$."),
    ] },
    { id: "taxi-back", title: "The same taxi, backward", ask: "You paid 148 for a ride in that taxi, with $f(x) = 40 + 12x$. How many kilometers was it?", fields: [{ answer: 9 }], by: "[(148-40)/12]", hint: "Undo the steps in the opposite order: first the 40, then the 12.", steps: ["You know the result: $40 + 12x = 148$.", "Take the starting fee away: $12x = 108$.", "Divide by 12: $x = 9$."], slips: [
      s([12.33], "[148/12]", "You divided the whole bill by 12, but 40 of it was for getting in. Subtract that first."),
      s([1816], "[40+12*148]", "You put 148 in for $x$. But 148 is the price, which is the result, and $x$ is what you are looking for."),
      s([108], "[148-40]", "That is the money for the kilometers. Each one costs 12, so one step is left."),
      s([15.67], "[(148+40)/12]", "To undo “plus 40”, you subtract 40. You added it once more."),
    ] },
    { id: "log", title: "How many doublings?", ask: "A video is seen by 1 person, then 2, then 4, doubling every hour. After how many hours is it 32? In other words, what is $\\log_2 32$?", fields: [{ answer: 5 }], by: "[math.log2(32)]", hint: "$\\log_2 32$ asks: to which power do I raise 2 to get 32?", steps: ["Write it as a power: $2^x = 32$.", "Double until you are there: 2, 4, 8, 16, 32.", "That took 5 doublings, so $\\log_2 32 = 5$."], slips: [
      s([16], "[32/2]", "You divided by 2 once. A logarithm asks how many times you can divide by 2 until you reach 1."),
      s([1024], "[32**2]", "That is 32 squared. A logarithm goes the other way: 32 is the result, and you want the power."),
      s([6], "[len([1,2,4,8,16,32])]", "You counted the 1 at the start as well. That is hour 0. Count the doublings, not the numbers."),
      s([1.51], "[math.log10(32)]", "That is the logarithm with base 10. Here the base is 2: how many times do you double?"),
    ] },
    { id: "sigma", title: "Reading Σ", ask: "What is $\\sum_{i=1}^{4} i^2$?", fields: [{ answer: 30 }], by: "[sum(i**2 for i in range(1,5))]", hint: "Σ is a for loop. Let $i$ be 1, 2, 3 and 4, work out $i^2$ each time, and add up the results.", steps: ["Write out the terms: $1^2 + 2^2 + 3^2 + 4^2$.", "Square each one: $1 + 4 + 9 + 16$.", "Add them up: 30."], slips: [
      s([100], "[sum(range(1,5))**2]", "You added first and then squared the total. The square belongs to each $i$, so square first and add afterward."),
      s([10], "[sum(range(1,5))]", "You added 1, 2, 3 and 4, but forgot to square them."),
      s([14], "[sum(i**2 for i in range(1,4))]", "You stopped at 3. Python’s range leaves its end out, but Σ includes the number on top."),
      s([16], "[4**2]", "That is only the last term. Σ asks for the sum of all of them, from 1 to 4."),
      s([20], "[sum(i*2 for i in range(1,5))]", "You worked out $2i$. $i^2$ means $i$ times $i$."),
    ] },
    { id: "distance", title: "As the crow flies", ask: "Two houses are on a map at $(1, 2)$ and $(4, 6)$. How far apart are they in a straight line?", fields: [{ answer: 5 }], by: "[math.dist((1,2),(4,6))]", hint: "How far is it to the right, and how far up? Those are two sides of a right triangle. The distance is the third.", steps: ["To the right: $4 - 1 = 3$. Up: $6 - 2 = 4$.", "Pythagoras: $d^2 = 3^2 + 4^2 = 25$.", "Take the root: $d = 5$."], slips: [
      s([7], "[3+4]", "That is the way along the streets: 3 to the right and 4 up. The straight line is shorter. Use Pythagoras."),
      s([25], "[3**2+4**2]", "That is the distance squared. One step is missing: the square root."),
      s([9.43], "[math.hypot(1+4,2+6)]", "You added the coordinates. How far apart they are is the difference."),
      s([2.65], "[math.sqrt(3+4)]", "Square 3 and 4 before you add them, and take the root after that."),
    ] },
    { id: "choose", title: "Two out of five", ask: "You choose 2 of your 5 friends to help at the stall. The order doesn’t matter. How many different pairs are there?", fields: [{ answer: 10 }], by: "[math.comb(5,2)]", hint: "How many choices are there for the first, and then for the second? Now think of Asha and Ravi, and of Ravi and Asha.", steps: ["There are 5 choices for the first friend and 4 for the second: $5 \\cdot 4 = 20$.", "Every pair was counted twice, once in each order.", "So there are $\\frac{20}{2} = 10$ pairs."], slips: [
      s([20], "[math.perm(5,2)]", "You counted Asha and Ravi, and also Ravi and Asha. It is the same pair, so divide by 2."),
      s([25], "[5**2]", "That lets you choose the same friend twice. After the first choice, only 4 are left, and the order doesn’t count."),
      s([7], "[5+2]", "Choices one after the other are multiplied, not added."),
      s([120], "[math.factorial(5)]", "That is the number of ways to put all five in a row. You need only two, in no particular order."),
    ] },
    { id: "either", title: "Tea or coffee", ask: "On one morning, 20 customers buy tea and 15 buy coffee. 8 of them buy both. How many customers buy at least one of the two? In the language of sets: how large is $T \\cup C$?", fields: [{ answer: 27 }], by: "[20+15-8]", hint: "Add the two groups. Who has been counted twice?", steps: ["Together, the two groups have $20 + 15 = 35$ entries.", "The 8 customers with both drinks are in each group, so they were counted twice.", "Take them away once: $35 - 8 = 27$."], slips: [
      s([35], "[20+15]", "You counted the 8 customers with both drinks twice, once in each group. Take them away once."),
      s([19], "[20+15-2*8]", "You took the 8 away twice, so they are missing completely. They did buy something, so they count once."),
      s([43], "[20+15+8]", "You added the 8. They are already in both groups, so there are too many of them, and not too few."),
      s([8], "[8]", "That is the overlap, $T \\cap C$: customers with both drinks. The question is about at least one."),
    ] },
    { id: "arrows", title: "Two steps on a map", ask: "Let $a = (1, 3)$ and $b = (4, -1)$. Work out the vector $2a + b$.", fields: [{ label: "First number", answer: 6 }, { label: "Second number", answer: 5 }], by: "[2*1+4, 2*3-1]", hint: "Multiply both numbers of $a$ by 2. Then add the first to the first, and the second to the second.", steps: ["Scale $a$: $2a = (2, 6)$.", "Add the first numbers: $2 + 4 = 6$.", "Add the second numbers: $6 + (-1) = 5$. The result is $(6, 5)$."], slips: [
      s([5, 2], "[1+4, 3-1]", "That is $a + b$. The 2 in front of $a$ is missing."),
      s([10, 4], "[2*(1+4), 2*(3-1)]", "You doubled both vectors. The 2 belongs only to $a$."),
      s([6, 7], "[2*1+4, 2*3+1]", "The first number is right. In the second, adding $-1$ makes it smaller."),
      s([6, 2], "[2*1+4, 3-1]", "You doubled only the first number of $a$. A number in front of a vector multiplies all of it."),
    ] },
  ],
  hard: [
    { id: "slope", title: "How steep is it?", ask: "Let $f(x) = x^3 - 4x$. What is the slope of $f$ at $x = 2$?", fields: [{ answer: 8 }], by: "[3*2**2-4]", hint: "The slope is the derivative. $x^3$ becomes $3x^2$. What does $4x$ become?", steps: ["Take the derivative of each part: $f'(x) = 3x^2 - 4$.", "Put in 2: $f'(2) = 3 \\cdot 4 - 4$.", "That is 8. The curve climbs steeply there."], slips: [
      s([0], "[2**3-4*2]", "That is $f(2)$, the height of the curve. The slope is $f'(2)$, so take the derivative first."),
      s([12], "[3*2**2]", "You have $3x^2$, but $-4x$ also has a slope: it goes down by 4 for every step. Don’t lose it."),
      s([4], "[3*2**2-4*2]", "The derivative of $4x$ is 4. The $x$ is gone, because the slope of a straight line is the same everywhere."),
      s([32], "[(3*2)**2-4]", "In $3x^2$, only the $x$ is squared, not the 3. So it is 3 times 4."),
    ] },
    { id: "lowest", title: "The lowest point", ask: "Where is $f(x) = x^2 - 6x + 11$ at its lowest, and how low is it there?", fields: [{ label: "$x$", answer: 3 }, { label: "$f(x)$", answer: 2 }], by: "[3, 3**2-6*3+11]", hint: "At the lowest point, the curve is flat. So the derivative is zero there.", steps: ["The derivative is $f'(x) = 2x - 6$.", "Flat means zero: $2x - 6 = 0$, so $x = 3$.", "Put it into $f$: $9 - 18 + 11 = 2$."], slips: [
      s([3, 0], "[3, 2*3-6]", "You put 3 into the derivative, which is 0 there by design. For the height, put it into $f$ itself."),
      s([-3, 38], "[-3, 9+18+11]", "Look at the sign: from $2x - 6 = 0$ follows $2x = 6$, so $x$ is positive."),
      s([0, 11], "[0, 11]", "That is where the curve crosses the vertical axis. At $x = 0$ the slope is still $-6$, so it goes on falling."),
      s([6, 11], "[6, 36-36+11]", "From $2x = 6$, divide by 2. You are twice as far along as the lowest point."),
    ] },
    { id: "product", title: "Row times column", ask: "Work out the product $\\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix} \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$.", fields: [{ label: "Top left", answer: 4 }, { label: "Top right", answer: 6 }, { label: "Bottom left", answer: 10 }, { label: "Bottom right", answer: 12 }], by: "[1*2+2*1, 1*0+2*3, 3*2+4*1, 3*0+4*3]", hint: "For the top left number, take the first row of the left matrix and the first column of the right one. Multiply in pairs, and add.", steps: ["Top left is row 1 times column 1: $1 \\cdot 2 + 2 \\cdot 1 = 4$.", "Top right is row 1 times column 2: $1 \\cdot 0 + 2 \\cdot 3 = 6$.", "Bottom left is $3 \\cdot 2 + 4 \\cdot 1 = 10$, and bottom right is $3 \\cdot 0 + 4 \\cdot 3 = 12$."], slips: [
      s([2, 0, 3, 12], "[1*2, 2*0, 3*1, 4*3]", "You multiplied the numbers in the same places. NumPy does that with *, but the matrix product, @, takes rows times columns."),
      s([2, 4, 10, 14], "[2*1+0*3, 2*2+0*4, 1*1+3*3, 1*2+3*4]", "Your sums are right, but for the matrices the other way round. The order matters: rows come from the left matrix."),
      s([3, 2, 4, 7], "[1+2, 2+0, 3+1, 4+3]", "That is the sum of the two matrices. For the product, go along a row and down a column."),
      s([2, 7, 6, 15], "[1*2+2*0, 1*1+2*3, 3*2+4*0, 3*1+4*3]", "You used the rows of the right matrix. Take its columns: the first one is 2 and 1."),
    ] },
    { id: "determinant", title: "Stretched by how much?", ask: "What is the determinant of $\\begin{pmatrix} 3 & 1 \\\\ 4 & 2 \\end{pmatrix}$?", fields: [{ answer: 2 }], by: "[3*2-1*4]", hint: "Multiply along the diagonal from top left to bottom right. Then subtract the product of the other two.", steps: ["The main diagonal: $3 \\cdot 2 = 6$.", "The other diagonal: $1 \\cdot 4 = 4$.", "Subtract: $6 - 4 = 2$. This matrix makes every area twice as large."], slips: [
      s([10], "[3*2+1*4]", "The two products are right, but they are subtracted, not added."),
      s([-2], "[1*4-3*2]", "The size is right. The main diagonal, top left to bottom right, comes first."),
      s([-5], "[3*1-4*2]", "You multiplied along the rows. Multiply along the diagonals."),
    ] },
    { id: "area", title: "Under the curve", ask: "How large is the area under $x^2$ between 0 and 3? That is $\\int_0^3 x^2 \\, dx$.", fields: [{ answer: 9 }], by: "[3**3/3]", hint: "Which function has $x^2$ as its derivative? Start with $x^3$, and see what has to be corrected.", steps: ["The derivative of $\\frac{x^3}{3}$ is $x^2$, so that is the function you need.", "Put in the upper end: $\\frac{27}{3} = 9$.", "Take away the lower end, which is 0. The area is 9."], slips: [
      s([27], "[3**3]", "The derivative of $x^3$ is $3x^2$, three times too much. So divide by 3."),
      s([6], "[2*3]", "You took the derivative, $2x$. An integral goes the other way."),
      s([13.5], "[3*9/2]", "That is a triangle with the same corners. The curve hangs below the straight line, so the area is smaller."),
      s([4.5], "[3**2/2]", "That is the integral of $x$. For $x^2$, the power goes up to 3, and you divide by 3."),
    ] },
    { id: "angle", title: "Which way do they point?", ask: "What is the angle between the vectors $(1, 0)$ and $(1, 1)$, in degrees?", fields: [{ answer: 45 }], by: "[math.degrees(math.acos(1/math.sqrt(2)))]", hint: "Draw them. Or use $\\cos\\theta = \\frac{a \\cdot b}{|a|\\,|b|}$.", steps: ["The dot product is $1 \\cdot 1 + 0 \\cdot 1 = 1$.", "The lengths are 1 and $\\sqrt{2}$, so $\\cos\\theta = \\frac{1}{\\sqrt{2}} \\approx 0.707$.", "The angle with that cosine is 45 degrees."], slips: [
      s([0.707], "[1/math.sqrt(2)]", "That is the cosine of the angle. Now find the angle that has this cosine."),
      s([0.785], "[math.pi/4]", "Quite right, in radians. In degrees, multiply by $\\frac{180}{\\pi}$."),
      s([1], "[1*1+0*1]", "That is the dot product. Divide it by both lengths, and you have the cosine of the angle."),
      s([90], "[90]", "At 90 degrees, the dot product would be 0. Here it is 1."),
    ] },
    { id: "inverse", title: "Undo a matrix", ask: "What is the inverse of $\\begin{pmatrix} 4 & 2 \\\\ 1 & 1 \\end{pmatrix}$?", fields: [{ label: "Top left", answer: 0.5 }, { label: "Top right", answer: -1 }, { label: "Bottom left", answer: -0.5 }, { label: "Bottom right", answer: 2 }], by: "[1/2, -2/2, -1/2, 4/2]", hint: "For $\\begin{pmatrix} a & b \\\\ c & d \\end{pmatrix}$, swap $a$ and $d$, change the signs of $b$ and $c$, and divide everything by the determinant.", steps: ["The determinant is $4 \\cdot 1 - 2 \\cdot 1 = 2$.", "Swap the main diagonal and change the other two signs: $\\begin{pmatrix} 1 & -2 \\\\ -1 & 4 \\end{pmatrix}$.", "Divide each number by 2: $\\begin{pmatrix} 0.5 & -1 \\\\ -0.5 & 2 \\end{pmatrix}$. Multiplied by the first matrix, it gives the identity matrix."], slips: [
      s([1, -2, -1, 4], "[1, -2, -1, 4]", "One step is missing: divide every number by the determinant, which is 2."),
      s([2, -1, -0.5, 0.5], "[4/2, -2/2, -1/2, 1/2]", "The signs and the division are right, but the 4 and the 1 on the main diagonal have to change places."),
      s([0.5, 1, 0.5, 2], "[1/2, 2/2, 1/2, 4/2]", "Almost. The two numbers that are not on the main diagonal change their signs."),
      s([0.25, 0.5, 1, 1], "[1/4, 1/2, 1/1, 1/1]", "You took one divided by each number. That undoes a number, but not a matrix. Use the determinant."),
    ] },
    { id: "ramp", title: "How high is the ramp?", ask: "A ramp is 10 meters long and rises at an angle of 30 degrees. How many meters higher is its upper end?", fields: [{ answer: 5 }], by: "[10*math.sin(math.radians(30))]", hint: "The ramp is the longest side of a right triangle, and the height is the side opposite the angle. Which of sine, cosine and tangent connects these two?", steps: ["Sine is the opposite side divided by the longest side: $\\sin 30^\\circ = \\frac{h}{10}$.", "So $h = 10 \\cdot \\sin 30^\\circ$.", "$\\sin 30^\\circ = 0.5$, and the height is 5 meters."], slips: [
      s([8.66], "[10*math.cos(math.radians(30))]", "That is how far the ramp reaches along the ground. The cosine belongs to the side next to the angle, and the height is opposite it."),
      s([5.774], "[10*math.tan(math.radians(30))]", "The tangent compares the height with the ground. The 10 meters are the ramp itself, so you need the sine."),
      s([20], "[10/math.sin(math.radians(30))]", "The end can’t be higher than the ramp is long. Multiply by the sine instead of dividing."),
      s([-9.88], "[10*math.sin(30)]", "Your calculator is set to radians. It took 30 as an angle in radians, and not in degrees."),
    ] },
  ],
  "really-hard": [
    { id: "descent", title: "Two steps downhill", ask: "A model has one number, $w$, and its loss is $L(w) = (w - 4)^2$. It starts at $w = 0$. On each step, $w$ becomes $w - 0.1 \\cdot L'(w)$. What is $w$ after the first step, and after the second?", fields: [{ label: "After one step", answer: 0.8 }, { label: "After two steps", answer: 1.44 }], by: "[0.8, 0.8-0.1*2*(0.8-4)]", hint: "The derivative is $L'(w) = 2(w - 4)$. Work it out again for the second step, because $w$ has moved.", steps: ["At $w = 0$ the slope is $2(0 - 4) = -8$.", "First step: $0 - 0.1 \\cdot (-8) = 0.8$.", "Now the slope is $2(0.8 - 4) = -6.4$, so the second step gives $0.8 + 0.64 = 1.44$. The steps get smaller as $w$ comes closer to 4."], slips: [
      s([-0.8, -1.76], "[0+0.1*-8, -0.8+0.1*2*(-0.8-4)]", "You went uphill. The slope is $-8$, and minus $0.1 \\cdot (-8)$ is plus 0.8. Two minus signs make a plus."),
      s([0.8, 1.6], "[0.8, 1.6]", "Your first step is right. For the second you used the old slope again. It has changed, because $w$ has: work out $2(0.8 - 4)$."),
      s([8, 0], "[0+8, 8-2*(8-4)]", "You left out the 0.1, so you jump right over the lowest point and back again. This is what too high a learning rate does."),
      s([0.4, 0.76], "[0.4, 0.4+0.1*(4-0.4)]", "The derivative of $(w-4)^2$ is $2(w-4)$. You lost the 2 in front."),
      s([-1.6, -4.736], "[-1.6, -1.6-0.1*(1.6+4)**2]", "You used the loss itself, $(w-4)^2$. The step depends on its slope, $2(w-4)$."),
    ] },
    { id: "sigmoid", title: "The slope of an S", ask: "The sigmoid $\\sigma(x) = \\frac{1}{1 + e^{-x}}$ turns any number into something between 0 and 1. What is its slope at $x = 0$?", fields: [{ answer: 0.25 }], by: "[math.exp(0)/(1+math.exp(0))**2]", hint: "Use the chain rule on $(1 + e^{-x})^{-1}$. Or use the known result $\\sigma'(x) = \\sigma(x)(1 - \\sigma(x))$.", steps: ["The chain rule gives $\\sigma'(x) = \\frac{e^{-x}}{(1 + e^{-x})^2}$.", "At 0, $e^{0} = 1$, so this is $\\frac{1}{(1+1)^2}$.", "That is $\\frac{1}{4}$. The slope is never larger than this, which is one reason why deep networks with sigmoids learn slowly."], slips: [
      s([0.5], "[1/(1+1)]", "That is $\\sigma(0)$, the height. You need the slope there: $\\sigma(0)(1 - \\sigma(0))$."),
      s([-0.25], "[-0.25]", "The size is right. There are two minus signs, one from the power and one from $e^{-x}$, and together they make a plus."),
      s([0], "[0]", "$e^{0}$ is 1, not 0. And an S-shaped curve is steepest in the middle, not flat."),
      s([1], "[1]", "Watch the bottom of the fraction: at 0 it is $(1 + 1)^2$, which is 4."),
    ] },
    { id: "least", title: "The best line through zero", ask: "Three points are given: $(1, 2)$, $(2, 3)$ and $(3, 5)$. For which $w$ is $L(w) = \\sum (w x_i - y_i)^2$ as small as possible? Two decimals are enough.", fields: [{ answer: 1.643 }], by: "[(1*2+2*3+3*5)/(1+4+9)]", hint: "Take the derivative with respect to $w$, set it to zero, and solve for $w$. The $x_i$ and $y_i$ are only numbers.", steps: ["The derivative is $\\sum 2(w x_i - y_i)\\,x_i$.", "Set to zero, this gives $w \\sum x_i^2 = \\sum x_i y_i$.", "$\\sum x_i y_i = 2 + 6 + 15 = 23$ and $\\sum x_i^2 = 14$, so $w = \\frac{23}{14} \\approx 1.64$."], slips: [
      s([1.722], "[(2/1+3/2+5/3)/3]", "You took the average of the three slopes. Squared misses give points farther out more weight, so set the derivative of $L$ to zero instead."),
      s([1.667], "[(2+3+5)/(1+2+3)]", "You divided the sum of $y$ by the sum of $x$. When you take the derivative, the chain rule brings out another $x_i$ in every term."),
      s([1.5], "[(5-2)/(3-1)]", "That is the slope from the first point to the last. The line here has to go through zero, and the middle point counts too."),
      s([0.609], "[14/23]", "Upside down. From $14w = 23$, divide by 14."),
    ] },
    { id: "coin", title: "The most likely coin", ask: "A bent coin shows heads in 7 of 10 throws. If heads has the probability $p$, the chance of such a row is $p^7 (1-p)^3$. Which $p$ makes it as large as possible?", fields: [{ answer: 0.7 }], by: "[max(range(1001), key=lambda k: (k/1000)**7*(1-k/1000)**3)/1000]", hint: "Take the logarithm first. It turns the product into $7 \\ln p + 3 \\ln(1-p)$ and has its highest point at the same $p$.", steps: ["The logarithm is $7 \\ln p + 3 \\ln(1-p)$.", "Its derivative is $\\frac{7}{p} - \\frac{3}{1-p}$. At the highest point it is zero, so $7(1-p) = 3p$.", "That gives $7 = 10p$, so $p = 0.7$. This is called maximum likelihood, and most models are trained this way."], slips: [
      s([0.5], "[0.5]", "That would be a fair coin. The question is which coin explains these throws best, and they lean toward heads."),
      s([0.3], "[3/10]", "That is the probability of tails. $p$ belongs to heads."),
      s([1], "[1]", "With $p = 1$, tails could never happen, but it did three times. Then $(1-p)^3$ is 0, the smallest value possible."),
      s([2.333], "[7/3]", "That is heads compared with tails. A probability compares heads with all the throws, and it can’t be more than 1."),
    ] },
    { id: "surprise", title: "The price of doubt", ask: "A model has to name a picture. It gives the right answer a probability of only 0.25. Its loss is $L = -\\ln p$, where $p$ is the probability of the right answer. How large is the loss? Two decimals are enough.", fields: [{ answer: 1.386 }], by: "[-math.log(0.25)]", hint: "Put 0.25 in place of $p$. The logarithm of a number below 1 is negative, and there is a minus in front.", steps: ["Put in the probability: $L = -\\ln 0.25$.", "$0.25 = \\frac{1}{4}$, so $\\ln 0.25 = -\\ln 4 \\approx -1.386$.", "With the minus in front, the loss is about 1.39. A model that is sure, and right, has $p = 1$ and a loss of 0. This is called cross-entropy."], slips: [
      s([-1.386], "[math.log(0.25)]", "You lost the minus in front. The loss is never negative: it is 0 for a perfect answer, and grows from there."),
      s([0.602], "[-math.log10(0.25)]", "That is the logarithm to the base 10. $\\ln$ is the natural logarithm, to the base $e$."),
      s([2], "[-math.log2(0.25)]", "That is the logarithm to the base 2, which measures in bits. $\\ln$ has the base $e$."),
      s([0.75], "[1-0.25]", "That is how much is missing to 1. The logarithm punishes a small probability much harder than that."),
    ] },
    { id: "softmax", title: "From scores to probabilities", ask: "A model gives two classes the scores $z_1 = 0$ and $z_2 = \\ln 3$. Softmax turns them into probabilities: $p_i = \\frac{e^{z_i}}{e^{z_1} + e^{z_2}}$. What are they?", fields: [{ label: "$p_1$", answer: 0.25 }, { label: "$p_2$", answer: 0.75 }], by: "[1/(1+3), 3/(1+3)]", hint: "Work out $e^{0}$ and $e^{\\ln 3}$ first. The exponential and the logarithm undo each other.", steps: ["$e^{0} = 1$ and $e^{\\ln 3} = 3$.", "Their sum is $1 + 3 = 4$.", "So $p_1 = \\frac{1}{4}$ and $p_2 = \\frac{3}{4}$. Together they make 1, as probabilities must."], slips: [
      s([0, 1], "[0, math.log(3)/math.log(3)]", "You divided the scores themselves by their sum. Softmax takes $e$ to the power of each score first, so no class ever gets exactly 0."),
      s([0.75, 0.25], "[3/4, 1/4]", "The two are swapped. The higher score gets the higher probability."),
      s([1, 3], "[1, 3]", "Those are $e^{z_1}$ and $e^{z_2}$. Divide each by their sum, so that they add up to 1."),
      s([0.333, 3], "[1/3, 3/1]", "You divided each by the other. The bottom of the fraction is the sum of both."),
    ] },
    { id: "eigen", title: "A direction that stays", ask: "The matrix $\\begin{pmatrix} 4 & 1 \\\\ 2 & 3 \\end{pmatrix}$ stretches some directions without turning them. By how much does it stretch at most? In other words, what is its larger eigenvalue?", fields: [{ answer: 5 }], by: "[(7+math.sqrt(7**2-4*10))/2]", hint: "An eigenvalue $\\lambda$ solves $(4 - \\lambda)(3 - \\lambda) - 1 \\cdot 2 = 0$.", steps: ["Set the determinant of the matrix minus $\\lambda$ on its diagonal to zero: $(4 - \\lambda)(3 - \\lambda) - 2 = 0$.", "Multiply out: $\\lambda^2 - 7\\lambda + 10 = 0$, which is $(\\lambda - 5)(\\lambda - 2) = 0$.", "The solutions are 5 and 2, and the larger one is 5. Test it: the matrix turns $(1, 1)$ into $(5, 5)$."], slips: [
      s([2], "[(7-math.sqrt(7**2-4*10))/2]", "That is the smaller eigenvalue. The question is about the larger one."),
      s([7], "[4+3]", "That is the sum of both eigenvalues, which is always the sum of the main diagonal. You need them one by one."),
      s([10], "[4*3-1*2]", "That is the determinant, the product of both eigenvalues. Now find two numbers with the product 10 and the sum 7."),
      s([4], "[4]", "The numbers on the diagonal are the eigenvalues only if there is a triangle of zeros above or below them. Here, the 1 and the 2 change the result."),
    ] },
    { id: "backward", title: "Back through two layers", ask: "A tiny network has two weights: $\\hat{y} = w_2 \\cdot (w_1 \\cdot x)$. Let $x = 4$, $w_1 = 3$, $w_2 = 0.5$, and the true value $y = 5$. The loss is $L = (\\hat{y} - y)^2$. What is the slope of $L$ with respect to $w_1$?", fields: [{ answer: 4 }], by: "[2*(0.5*3*4-5)*0.5*4]", hint: "Go backward: how does $L$ change with $\\hat{y}$, and how does $\\hat{y}$ change with $w_1$? Multiply the two.", steps: ["First go forward: $\\hat{y} = 0.5 \\cdot 3 \\cdot 4 = 6$.", "The loss changes with $\\hat{y}$ by $2(\\hat{y} - y) = 2(6 - 5) = 2$.", "$\\hat{y}$ changes with $w_1$ by $w_2 \\cdot x = 0.5 \\cdot 4 = 2$. The chain rule multiplies them: $2 \\cdot 2 = 4$. Networks of any size are trained like this, and it is called backpropagation."], slips: [
      s([2], "[2*(6-5)]", "You are one step short. That is the slope with respect to $\\hat{y}$. Go on to $w_1$: multiply by $w_2 \\cdot x$. If you did, check the 2 that comes from the square."),
      s([8], "[2*(6-5)*4]", "You left out $w_2$. The signal goes through the second weight as well, so it belongs in the product."),
      s([1], "[2*(6-5)*0.5]", "You left out $x$. How much $w_1$ matters depends on what it is multiplied by."),
      s([24], "[2*(6-5)*3*4]", "That is the slope with respect to $w_2$. For $w_1$, multiply by $w_2 \\cdot x$."),
    ] },
  ],
} satisfies Record<string, Problem[]>;
