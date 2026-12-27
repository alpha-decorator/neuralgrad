import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Calculus. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const exercises: Record<string, Problem[]> = {
  "many-variables/inputs": [
    { id: "ca-put-in", title: "Dev’s second try", level: "Easy", ask: "The complaints are $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$. How many are there at heat 3 and time 4? And how many at heat 5 and time 3?", fields: [{ label: "At (3, 4)", answer: 10 }, { label: "At (5, 3)", answer: 4 }], by: "[(3-5)**2+2*(4-3)**2+4, 4]", hint: "The first number belongs to $x$ and the second one to $y$. Square each bracket before you multiply.", steps: ["$C(3, 4) = (-2)^2 + 2 \\cdot 1^2 + 4$.", "That is $4 + 2 + 4 = 10$.", "$C(5, 3) = 0 + 0 + 4 = 4$. Fewer isn’t possible, because squares are never negative."], slips: [
      s([5, 16], "[(4-5)**2+2*(3-3)**2+4, (3-5)**2+2*(5-3)**2+4]", "You put the time into $x$ and the heat into $y$. The first number is always the heat."),
      s([12, 4], "[12, 4]", "In the first one, you squared after multiplying: $(2 \\cdot 1)^2 = 4$. The 2 stands in front of the square, so square first: $2 \\cdot 1^2 = 2$."),
      s([6, 0], "[6, 0]", "You left out the 4 at the end. Some people complain about every tea."),
      s([2, 4], "[2, 4]", "$(-2)^2$ is $+4$, and not −4. A square is never negative."),
    ] },
  ],
  "many-variables/surface": [
    { id: "ca-same-ring", title: "On the same ring", level: "Easy", ask: "For the tea machine, $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$. The setting $(8, 3)$ lies on a contour line. Which number belongs to this line? And on the same line there is a setting with heat 4 and a time above 3. What is its time?", fields: [{ label: "Number of the line", answer: 13 }, { label: "Time", answer: 5 }], by: "[(8-5)**2+4, 3+math.sqrt((13-4-1)/2)]", hint: "First work out $C(8, 3)$. Then look for a $y$ with $C(4, y)$ equal to the same number.", steps: ["$C(8, 3) = 9 + 0 + 4 = 13$.", "$C(4, y) = 1 + 2(y - 3)^2 + 4 = 13$, so $(y - 3)^2 = 4$.", "$y - 3 = 2$ gives the time 5."], slips: [
      s([13, 1], "[13, 1]", "The number is right. The time 1 lies on the line as well, but the question asks for a time above 3: $y - 3 = +2$."),
      s([9, 5], "[9, 5]", "The time is right. You left out the 4 at the end of the rule, so the line belongs to 13 complaints."),
      s([13, 7], "[13, 7]", "You have $(y - 3)^2 = 4$. Take the root before you add 3."),
    ] },
  ],
  "many-variables/partial": [
    { id: "ca-two-slopes", title: "One dial at a time", level: "Easy", ask: "For $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$, the partial derivatives are $2(x - 5)$ and $4(y - 3)$. What are they at the setting $(6, 1)$?", fields: [{ label: "$\\frac{\\partial C}{\\partial x}$", answer: 2 }, { label: "$\\frac{\\partial C}{\\partial y}$", answer: -8 }], by: "[2*(6-5), 4*(1-3)]", hint: "The first slope needs only the heat, and the second one only the time.", steps: ["$\\frac{\\partial C}{\\partial x} = 2 \\cdot (6 - 5) = 2$. More heat brings more complaints.", "$\\frac{\\partial C}{\\partial y} = 4 \\cdot (1 - 3) = -8$. More time brings fewer.", "So turn the heat down and the time up."], slips: [
      s([-8, 12], "[-8, 12]", "You swapped the two inputs. The heat is 6 and the time is 1."),
      s([2, 8], "[2, 8]", "Watch the sign: $1 - 3 = -2$. A negative slope says that the complaints fall if the time grows."),
      s([1, 8], "[1, 8]", "You put the numbers into $C$, and not into the slopes: these are the two parts $(x - 5)^2$ and $2(y - 3)^2$."),
      s([2, -4], "[2, -4]", "The factor of the second slope is 4. The 2 in front of the square and the 2 from the power rule are multiplied."),
    ] },
  ],
  "many-variables/rules": [
    { id: "ca-mixed", title: "Mixed inputs", level: "Easy", ask: "Let $f(x, y) = 3x^2 y + 4y$. What are the two partial derivatives at $(1, 2)$?", fields: [{ label: "$\\frac{\\partial f}{\\partial x}$", answer: 12 }, { label: "$\\frac{\\partial f}{\\partial y}$", answer: 7 }], by: "[6*1*2, 3*1+4]", hint: "For the first one, $y$ is a number like 5. Then $4y$ is a number too.", steps: ["By $x$: $6xy$. The part $4y$ contains no $x$ and becomes 0. At $(1, 2)$: $6 \\cdot 1 \\cdot 2 = 12$.", "By $y$: $3x^2 + 4$, because $3x^2$ is the factor of $y$.", "At $(1, 2)$: $3 + 4 = 7$."], slips: [
      s([6, 7], "[6, 7]", "The second one is right. In the first, the factor $y$ stays: $6x \\cdot y$, and $y$ is 2."),
      s([16, 7], "[16, 7]", "In the first one, $4y$ contains no $x$. It is a number on its own, so it becomes 0."),
      s([12, 3], "[12, 3]", "The first one is right. In the second, the part $4y$ has the slope 4."),
      s([12, 10], "[12, 10]", "The first one is right. In the second, $3x^2 y$ has the slope $3x^2$, without $y$."),
    ] },
  ],
  "many-variables/check": [
    { id: "ca-c1-swap", title: "Which is which?", level: "Easy", ask: "For $f(x, y) = x^2 + 3y$, what are $f(2, 5)$ and $f(5, 2)$?", fields: [{ label: "$f(2, 5)$", answer: 19 }, { label: "$f(5, 2)$", answer: 31 }], by: "[4+15, 25+6]", hint: "The first number is squared, and the second one is multiplied by 3.", steps: ["$f(2, 5) = 2^2 + 3 \\cdot 5 = 4 + 15 = 19$.", "$f(5, 2) = 5^2 + 3 \\cdot 2 = 25 + 6 = 31$.", "The same two numbers in another order give another result."], slips: [
      s([31, 19], "[31, 19]", "The two are swapped. In $f(2, 5)$, the 2 is $x$ and gets squared."),
      s([19, 19], "[19, 19]", "The order matters here. In $f(5, 2)$, the 5 is squared."),
      s([19, 16], "[19, 16]", "The first one is right only by chance, because $2 \\cdot 2 = 2^2$. $x^2$ means $x \\cdot x$, so $5^2$ is 25, and not 10."),
    ] },
    { id: "ca-c1-bill", title: "A bill with two inputs", level: "Easy", ask: "A cup of tea costs 15 rupees and a biscuit 10. The bill is $B(t, b) = 15t + 10b$. What is $\\frac{\\partial B}{\\partial t}$? And by how much does the bill grow if you order 3 more biscuits and leave the tea as it is?", fields: [{ label: "$\\frac{\\partial B}{\\partial t}$", answer: 15 }, { label: "Growth", answer: 30 }], by: "[15, 3*10]", hint: "What does one more cup of tea cost, no matter how many biscuits there are?", steps: ["By $t$: $15t$ becomes 15, and $10b$ is held still and becomes 0.", "By $b$, the slope is 10. It is the same everywhere.", "Three more biscuits: $3 \\cdot 10 = 30$ rupees."], slips: [
      s([25, 30], "[25, 30]", "You added both prices. If only the tea changes, the biscuits don’t cost more."),
      s([15, 10], "[15, 10]", "The slope is right. 10 is the price of one biscuit, and there are 3."),
      s([15, 45], "[15, 45]", "The slope is right. The growth is about biscuits, and they cost 10."),
    ] },
    { id: "ca-c1-plane", title: "Along a line", level: "Easy", ask: "Let $f(x, y) = 2x + y$. Which number belongs to the contour line through $(1, 4)$? And at which $x$ does this line reach the horizontal axis, where $y = 0$?", fields: [{ label: "Number of the line", answer: 6 }, { label: "$x$", answer: 3 }], by: "[2*1+4, 6/2]", hint: "On a contour line, $f$ is the same everywhere. So $2x + y$ must keep its value.", steps: ["$f(1, 4) = 2 + 4 = 6$.", "On the whole line, $2x + y = 6$.", "With $y = 0$: $2x = 6$, so $x = 3$."], slips: [
      s([6, 6], "[6, 6]", "The number is right. With $y = 0$, you have $2x = 6$, so divide by 2."),
      s([9, 9], "[9, 9]", "You multiplied the wrong input by 2. It is $2 \\cdot 1 + 4$, and on the axis $2x = 6$."),
      s([5, 5], "[5, 5]", "You left out the factor 2 of the first input: $2 \\cdot 1 + 4 = 6$, and on the axis $2x = 6$."),
    ] },
    { id: "ca-c1-fast", title: "Which dial first?", level: "Moderate", ask: "The complaints change with the slopes $2(x - 5)$ for the heat and $4(y - 3)$ for the time. You stand at $(1, 2)$. About how much do the complaints change if you turn only the heat up by 0.1? And if you turn only the time up by 0.1?", fields: [{ label: "Heat", answer: -0.8 }, { label: "Time", answer: -0.4 }], by: "[2*(1-5)*0.1, 4*(2-3)*0.1]", hint: "The slope tells you the change for one whole step. A tenth of a step brings about a tenth of it.", steps: ["The slopes at $(1, 2)$ are $2 \\cdot (-4) = -8$ and $4 \\cdot (-1) = -4$.", "For the heat: $-8 \\cdot 0.1 = -0.8$.", "For the time: $-4 \\cdot 0.1 = -0.4$. So here, the heat helps more."], slips: [
      s([-8, -4], "[-8, -4]", "These are the slopes, the change for a whole step. You turned only by 0.1."),
      s([0.8, 0.4], "[0.8, 0.4]", "The sizes are right. Both slopes are negative, so the complaints fall."),
      s([-0.4, -0.8], "[-0.4, -0.8]", "The two are swapped. The heat is far from 5, so its slope is the larger one."),
    ] },
    { id: "ca-c1-read", title: "Read the map", level: "Moderate", ask: "The map shows the contour lines of a function $f(x, y)$ with their numbers. The ground is a flat slope, so the lines are straight. How high is it at the point $P$? And what are the two partial derivatives there?", fields: [{ label: "Height at $P$", answer: 30 }, { label: "By $x$", answer: 5 }, { label: "By $y$", answer: 10 }], by: "[30, (40-30)/(4-2), (40-30)/(3-2)]", hint: "Go from $P$ straight to the right until you meet the next line. How much higher is it there, and how far did you go? Then do the same straight up.", steps: ["$P$ lies on the line with the number 30.", "To the right, the next line is met at $(4, 2)$. That is 10 higher after 2 steps: $\\frac{10}{2} = 5$.", "Upward, the next line is met at $(2, 3)$. That is 10 higher after 1 step: $\\frac{10}{1} = 10$."], slips: [
      s([30, 10, 5], "[30, (40-30)/(3-2), (40-30)/(4-2)]", "The height is right, but the two slopes are swapped. For the slope by $x$, go to the right, and leave $y$ as it is."),
      s([30, 10, 10], "[30, 40-30, 40-30]", "The height is right. From one line to the next, it is always 10 higher. Divide that by the distance you walk to get there."),
      s([30, 2, 1], "[30, 4-2, 3-2]", "The height is right. 2 and 1 are the distances to the next line. The slope is the 10 in height divided by them."),
      s([30, 0.2, 0.1], "[30, 2/10, 1/10]", "The height is right. You divided the distance by the height. A slope is the height divided by the distance."),
      s([30, -5, -10], "[30, (30-40)/2, (30-40)/1]", "The height is right. To the right and upward, the numbers on the lines grow. So both slopes are positive."),
    ] },
    { id: "ca-c1-hold", title: "Find the slice", level: "Moderate", ask: "Let $f(x, y) = x^2 + xy + y^2$. Hold $y$ at 4. For which $x$ is the slope of this slice 0? And what is the height of the slice there?", fields: [{ label: "$x$", answer: -2 }, { label: "Height", answer: 12 }], by: "[-2, 4-8+16]", hint: "Put $y = 4$ in first. Then you have a function with one input.", steps: ["With $y = 4$: $x^2 + 4x + 16$, and the slope is $2x + 4$.", "It is 0 for $x = -2$.", "The height: $4 - 8 + 16 = 12$."], slips: [
      s([2, 28], "[2, 28]", "From $2x + 4 = 0$ follows $2x = -4$. Watch the sign."),
      s([0, 16], "[0, 16]", "You left out the mixed part. $xy$ becomes $4x$ and brings the slope 4."),
      s([-2, 28], "[-2, 28]", "$x$ is right. For the height, $x \\cdot y = -2 \\cdot 4 = -8$ is negative."),
    ] },
    { id: "ca-c1-far", title: "A steep place on the map", level: "Moderate", ask: "On a hiking map, there is a contour line for every 20 meters of height. On one slope, two neighboring lines are 50 meters apart, and on another one 200 meters. What is the slope at each place, height divided by distance?", fields: [{ label: "First", answer: 0.4 }, { label: "Second", answer: 0.1 }], by: "[20/50, 20/200]", hint: "From one line to the next, you always climb the same height. Only the distance is different.", steps: ["From line to line, you climb 20 meters.", "First place: $\\frac{20}{50} = 0.4$.", "Second place: $\\frac{20}{200} = 0.1$. Lines close together mean a steep slope."], slips: [
      s([2.5, 10], "[2.5, 10]", "You divided the distance by the height. The slope is the height divided by the distance."),
      s([0.1, 0.4], "[0.1, 0.4]", "The two are swapped. Where the lines are closer, it is steeper."),
      s([50, 200], "[50, 200]", "These are the distances. Divide the 20 meters of height by them."),
    ] },
    { id: "ca-c1-wrong", title: "Find the wrong line", level: "Moderate", ask: "Esha works out $\\frac{\\partial f}{\\partial y}$ for $f(x, y) = x^2 y^3 + 5x$. Line 1: “$x$ is held still.” Line 2: “$x^2 y^3$ becomes $2x \\cdot 3y^2$.” Line 3: “$5x$ becomes 0.” Which line is wrong? And what is the right value at $(3, 1)$?", fields: [{ label: "Wrong line", answer: 2 }, { label: "Right value", answer: 27 }], by: "[2, 9*3]", hint: "Which parts of $x^2 y^3$ may change if only $y$ is turned?", steps: ["Line 1 is right, and so is line 3: $5x$ is a number.", "In line 2, $x^2$ is a factor like 5 and stays as it is: $x^2 \\cdot 3y^2$.", "At $(3, 1)$: $9 \\cdot 3 = 27$."], slips: [
      s([3, 32], "[3, 32]", "$5x$ contains no $y$. If only $y$ is turned, it is a number on its own and becomes 0."),
      s([2, 18], "[2, 18]", "The line is right. But $x^2$ stays $x^2$, and at $x = 3$ this is 9. You used $2x = 6$."),
      s([2, 3], "[2, 3]", "The line is right. The factor $x^2 = 9$ belongs to the result: $9 \\cdot 3 \\cdot 1^2$."),
    ] },
    { id: "ca-c1-three", title: "Three inputs", level: "Hard", ask: "Let $f(x, y, z) = x y^2 + y z$. What are the three partial derivatives at $(2, 3, 4)$?", fields: [{ label: "By $x$", answer: 9 }, { label: "By $y$", answer: 16 }, { label: "By $z$", answer: 3 }], by: "[9, 2*2*3+4, 3]", hint: "The $y$ appears in both parts. The others appear only once.", steps: ["By $x$: only $x y^2$ counts, and the factor is $y^2 = 9$.", "By $y$: $2xy + z = 2 \\cdot 2 \\cdot 3 + 4 = 16$.", "By $z$: only $yz$ counts, and the factor is $y = 3$."], slips: [
      s([9, 12, 3], "[9, 12, 3]", "In the second one, the part $yz$ was forgotten. Its slope by $y$ is $z = 4$."),
      s([9, 16, 12], "[9, 16, 12]", "The first two are right. In the last one, you kept $yz$ itself. Its slope by $z$ is only the factor $y = 3$."),
      s([6, 16, 3], "[6, 16, 3]", "In the first one, $y^2$ is held still. It stays $y^2 = 9$, and doesn’t become $2y$."),
    ] },
    { id: "ca-c1-loss", title: "A model with two dials", level: "Hard", ask: "A model predicts $w x + b$. For one example with $x = 2$ and the true value 7, the loss is $L(w, b) = (2w + b - 7)^2$. What is the loss at $w = 1$, $b = 1$? Test $\\frac{\\partial L}{\\partial b}$ there with a small step: work out $\\frac{L(1, 1.1) - L(1, 1)}{0.1}$.", fields: [{ label: "Loss", answer: 16 }, { label: "Slope with step 0.1", answer: -7.9 }], by: "[16, ((2+1.1-7)**2-16)/0.1]", hint: "Only $b$ changes. First work out both brackets, and then square them.", steps: ["$L(1, 1) = (2 + 1 - 7)^2 = (-4)^2 = 16$.", "$L(1, 1.1) = (2 + 1.1 - 7)^2 = (-3.9)^2 = 15.21$.", "$\\frac{15.21 - 16}{0.1} = \\frac{-0.79}{0.1} = -7.9$. With a smaller step, you would get closer to −8."], slips: [
      s([16, -0.79], "[16, -0.79]", "The loss is right. −0.79 is only the change. Divide it by the step 0.1."),
      s([16, 7.9], "[16, 7.9]", "The loss is right. The new loss is smaller than the old one, so the slope is negative."),
      s([-4, 1], "[-4, 1]", "−4 is the error. The loss is its square."),
    ] },
  ],
  "gradient/vector": [
    { id: "ca-gradient", title: "Another place", level: "Easy", ask: "For $C(x, y) = (x - 5)^2 + 2(y - 3)^2 + 4$, the gradient is $(2(x - 5), 4(y - 3))$. What is it at $(4, 1)$? And about how much does $C$ change with the step $(0.1, 0.1)$?", fields: [{ label: "First number", answer: -2 }, { label: "Second number", answer: -8 }, { label: "Change", answer: -1 }], by: "[2*(4-5), 4*(1-3), -0.2-0.8]", hint: "The change is a dot product: slope times step for each dial, and then add.", steps: ["$\\nabla C(4, 1) = (2 \\cdot (-1), \\; 4 \\cdot (-2)) = (-2, -8)$.", "The dot product with $(0.1, 0.1)$: $-0.2 + (-0.8)$.", "That is −1, so about one complaint fewer."], slips: [
      s([-2, -8, -10], "[-2, -8, -10]", "The gradient is right. For the change, multiply each slope by its step of 0.1."),
      s([-2, -8, 1], "[-2, -8, 1]", "The gradient is right. Both parts are negative, so the complaints fall."),
      s([-8, 4, -0.4], "[-8, 4, -0.4]", "You swapped the inputs. The heat is 4, and the time is 1."),
      s([1, 8, 0.9], "[1, 8, 0.9]", "These are the two parts of $C$ itself. The gradient consists of the slopes $2(x - 5)$ and $4(y - 3)$."),
    ] },
  ],
  "gradient/directional": [
    { id: "ca-direction", title: "A step of length 1", level: "Moderate", ask: "At some place, the gradient is $(2, 6)$. You walk in the direction of $(3, 4)$. What is the unit vector $u$ in this direction? And what is the slope that way?", fields: [{ label: "$u$, first number", answer: 0.6 }, { label: "$u$, second number", answer: 0.8 }, { label: "Slope", answer: 6 }], by: "[0.6, 0.8, 2*0.6+6*0.8]", hint: "How long is $(3, 4)$? Divide by this length first.", steps: ["The length of $(3, 4)$ is 5, so $u = (0.6, 0.8)$.", "The slope: $2 \\cdot 0.6 + 6 \\cdot 0.8$.", "That is $1.2 + 4.8 = 6$."], slips: [
      s([0.6, 0.8, 30], "[0.6, 0.8, 30]", "$u$ is right. For the slope, you used $(3, 4)$ and not $u$. Its length 5 makes the result 5 times too large."),
      s([0.429, 0.571, 4.286], "[3/7, 4/7, 30/7]", "You divided by $3 + 4$. The length is $\\sqrt{9 + 16} = 5$."),
      s([0.6, 0.8, 6.325], "[0.6, 0.8, math.sqrt(40)]", "$u$ is right. $\\sqrt{40}$ is the length of the gradient, the steepest slope. You walk in another direction."),
    ] },
  ],
  "gradient/steepest": [
    { id: "ca-steepest", title: "The fastest way down", level: "Easy", ask: "At some place, the gradient is $(3, -4)$. In which direction does the function fall fastest? Give a unit vector. And how steep is it that way?", fields: [{ label: "First number", answer: -0.6 }, { label: "Second number", answer: 0.8 }, { label: "Slope", answer: -5 }], by: "[-0.6, 0.8, -5]", hint: "Turn the gradient around, and then make it as long as 1.", steps: ["Downhill is against the gradient: $(-3, 4)$.", "Its length is 5, so the unit vector is $(-0.6, 0.8)$.", "The slope is minus the length of the gradient: −5."], slips: [
      s([0.6, -0.8, 5], "[0.6, -0.8, 5]", "This is the steepest way up. The gradient points uphill, so change both signs."),
      s([-3, 4, -5], "[-3, 4, -5]", "The direction is right, but it is 5 long. A unit vector has the length 1."),
      s([-0.6, 0.8, 5], "[-0.6, 0.8, 5]", "The direction is right. You walk downhill, so the slope is negative."),
      s([-0.6, -0.8, -5], "[-0.6, -0.8, -5]", "Change **both** signs: the −4 becomes +4."),
    ] },
  ],
  "gradient/check": [
    { id: "ca-c2-list", title: "Collect the slopes", level: "Easy", ask: "What is the gradient of $f(x, y) = x^2 + 5xy$ at $(1, 2)$?", fields: [{ label: "First number", answer: 12 }, { label: "Second number", answer: 5 }], by: "[2*1+5*2, 5*1]", hint: "By $x$, both parts count. By $y$, only one of them does.", steps: ["By $x$: $2x + 5y = 2 + 10 = 12$.", "By $y$: $5x = 5$.", "So $\\nabla f(1, 2) = (12, 5)$."], slips: [
      s([2, 5], "[2, 5]", "By $x$, the part $5xy$ counts as well. Its slope is $5y = 10$."),
      s([5, 12], "[5, 12]", "The two are swapped. The first number is the slope by $x$."),
      s([12, 10], "[12, 10]", "The first number is right. By $y$, the slope of $5xy$ is $5x$, and $x$ is 1."),
    ] },
    { id: "ca-c2-down", title: "Which way to turn?", level: "Easy", ask: "The gradient of a loss is $(-2, 5)$. You take a step of 0.1 times the gradient, but downhill. By how much does each of the two weights change?", fields: [{ label: "First weight", answer: 0.2 }, { label: "Second weight", answer: -0.5 }], by: "[0.2, -0.5]", hint: "Downhill means minus the gradient.", steps: ["Downhill is $-(-2, 5) = (2, -5)$.", "Times 0.1: $(0.2, -0.5)$.", "The first weight grows, and the second one shrinks."], slips: [
      s([-0.2, 0.5], "[-0.2, 0.5]", "This is the step uphill. Take minus the gradient."),
      s([2, -5], "[2, -5]", "The direction is right. But you take only 0.1 times this arrow."),
      s([0.2, 0.5], "[0.2, 0.5]", "Change both signs. The slope of the second weight is positive, so this weight has to shrink."),
    ] },
    { id: "ca-c2-flat", title: "No slope at all", level: "Easy", ask: "The gradient of $f$ is $(2x - 6, \\; 2y + 4)$. At which place is it $(0, 0)$?", fields: [{ label: "$x$", answer: 3 }, { label: "$y$", answer: -2 }], by: "[3, -2]", hint: "Both numbers have to be 0 at the same place.", steps: ["$2x - 6 = 0$ gives $x = 3$.", "$2y + 4 = 0$ gives $y = -2$.", "At $(3, -2)$, the ground is flat in every direction."], slips: [
      s([-3, 2], "[-3, 2]", "You have the wrong signs. $2x - 6 = 0$ means $2x = 6$."),
      s([6, -4], "[6, -4]", "You found $2x = 6$ and $2y = -4$. Divide both by 2."),
      s([3, 2], "[3, 2]", "$x$ is right. From $2y + 4 = 0$ follows $2y = -4$."),
    ] },
    { id: "ca-c2-small", title: "A small step", level: "Moderate", ask: "For $f(x, y) = xy$, you are at $(3, 4)$ and take the step $(0.1, -0.1)$. What change does the gradient predict? And what is the real change?", fields: [{ label: "Predicted", answer: 0.1 }, { label: "Real", answer: 0.09 }], by: "[4*0.1-3*0.1, 3.1*3.9-12]", hint: "The gradient of $xy$ is $(y, x)$. For the real change, multiply out both places.", steps: ["$\\nabla f(3, 4) = (4, 3)$, and $4 \\cdot 0.1 + 3 \\cdot (-0.1) = 0.1$.", "Really: $3.1 \\cdot 3.9 = 12.09$, and before it was 12.", "So the change is 0.09. The prediction is close, but not exact."], slips: [
      s([-0.1, 0.09], "[-0.1, 0.09]", "The gradient of $xy$ is $(y, x) = (4, 3)$, and not $(3, 4)$."),
      s([0.7, 0.09], "[0.7, 0.09]", "The second step is negative: $4 \\cdot 0.1 - 3 \\cdot 0.1$."),
      s([0.1, 12.09], "[0.1, 12.09]", "The prediction is right. 12.09 is the new height. Take the old one, 12, away."),
    ] },
    { id: "ca-c2-back", title: "Walk back", level: "Moderate", ask: "In the direction $u$, a function has the slope 7. What is the slope in the opposite direction? And what is the slope at a right angle to the **gradient**?", fields: [{ label: "Opposite", answer: -7 }, { label: "At a right angle", answer: 0 }], by: "[-7, 0]", hint: "If the way up has the slope 7, how does it feel to walk back?", steps: ["The opposite direction is $-u$, and $\\nabla f \\cdot (-u) = -7$.", "At a right angle to the gradient, the cosine is 0.", "So the slope is 0: you walk along a contour line."], slips: [
      s([7, 0], "[7, 0]", "On the way back, you go down what you came up. The sign changes."),
      s([0, -7], "[0, -7]", "The two are swapped. Turning around gives −7, and a right angle gives 0."),
      s([-7, 7], "[-7, 7]", "The first one is right. At a right angle to the gradient, $\\cos\\theta = 0$, so nothing changes."),
    ] },
    { id: "ca-c2-side", title: "Right angle to the line", level: "Moderate", ask: "At a point of the map, the contour line runs in the direction $(4, 3)$. The gradient there has the length 10, and its second number is positive. What is the gradient?", fields: [{ label: "First number", answer: -6 }, { label: "Second number", answer: 8 }], by: "[-6, 8]", hint: "The gradient stands at a right angle to the line, so the dot product with $(4, 3)$ is 0.", steps: ["A vector at a right angle to $(4, 3)$ is $(-3, 4)$, because $-12 + 12 = 0$.", "Its length is 5, and you need 10: $2 \\cdot (-3, 4)$.", "So the gradient is $(-6, 8)$. The second number is positive, as it should be."], slips: [
      s([8, 6], "[8, 6]", "This arrow points along the contour line. The gradient stands at a right angle to it."),
      s([-3, 4], "[-3, 4]", "The direction is right, but this arrow has the length 5. It should be 10."),
      s([6, -8], "[6, -8]", "This one is at a right angle too, but its second number is negative. Turn it around."),
    ] },
    { id: "ca-c2-unit", title: "Find the wrong line", level: "Moderate", ask: "Gita looks for the slope of $f$ in the direction $(0, 3)$. The gradient is $(5, 2)$. Line 1: “The slope is a dot product.” Line 2: “$5 \\cdot 0 + 2 \\cdot 3 = 6$.” Line 3: “So the slope is 6.” In which line does the mistake happen first? And what is the right slope?", fields: [{ label: "Line", answer: 2 }, { label: "Right slope", answer: 2 }], by: "[2, 2]", hint: "How long is $(0, 3)$?", steps: ["Line 1 is right.", "In line 2, the direction must have the length 1: $\\frac{1}{3}(0, 3) = (0, 1)$.", "So the slope is $5 \\cdot 0 + 2 \\cdot 1 = 2$."], slips: [
      s([1, 2], "[1, 2]", "Line 1 is right: the slope in a direction is the gradient times $u$. Look at the vector in line 2."),
      s([2, 6], "[2, 6]", "The line is right. Gita’s result is 3 times too large, because $(0, 3)$ has the length 3."),
      s([2, 5], "[2, 5]", "The line is right. The direction $(0, 1)$ picks the second number of the gradient."),
    ] },
    { id: "ca-c2-missing", title: "Two measurements", level: "Hard", ask: "You don’t know the gradient $(a, b)$ at your place. But you measure: in the direction $(1, 0)$ the slope is 3, and in the direction $(0.6, 0.8)$ it is 5. What are $a$ and $b$? And how steep is the steepest way up?", fields: [{ label: "$a$", answer: 3 }, { label: "$b$", answer: 4 }, { label: "Steepest slope", answer: 5 }], by: "[3, (5-1.8)/0.8, 5]", hint: "Each measurement is an equation: $a \\cdot u_1 + b \\cdot u_2$ is the slope.", steps: ["The first one says $a = 3$.", "The second: $0.6 \\cdot 3 + 0.8\\,b = 5$, so $0.8\\,b = 3.2$ and $b = 4$.", "The steepest slope is $\\sqrt{9 + 16} = 5$. You had already measured it: $(0.6, 0.8)$ is the direction of the gradient."], slips: [
      s([3, 5, 5.831], "[3, 5, math.sqrt(34)]", "The second direction isn’t $(0, 1)$. It mixes both numbers: $0.6a + 0.8b = 5$."),
      s([3, 6.25, 6.933], "[3, 6.25, math.sqrt(9+6.25**2)]", "You left out the part with $a$. Take $0.6 \\cdot 3 = 1.8$ away from 5 first."),
      s([3, 4, 7], "[3, 4, 7]", "$a$ and $b$ are right. The length is $\\sqrt{a^2 + b^2}$, and not $a + b$."),
    ] },
    { id: "ca-c2-weights", title: "A step for three weights", level: "Hard", ask: "The loss of a small model is 2.5, and its gradient is $(4, -2, 4)$. You move the weights by $-0.05$ times the gradient. About how large is the loss afterward? And what is the length of the gradient?", fields: [{ label: "New loss", answer: 0.7 }, { label: "Length", answer: 6 }], by: "[2.5-0.05*36, 6]", hint: "The change is the dot product of the gradient and the step. The step is a multiple of the gradient itself.", steps: ["The length: $\\sqrt{16 + 4 + 16} = 6$.", "The change: $\\nabla L \\cdot (-0.05\\,\\nabla L) = -0.05 \\cdot 36 = -1.8$.", "So the loss is about $2.5 - 1.8 = 0.7$."], slips: [
      s([4.3, 6], "[4.3, 6]", "The length is right. You moved downhill, so the loss becomes smaller."),
      s([2.2, 6], "[2.2, 6]", "The length is right. The dot product of the gradient with itself is $6^2 = 36$, and not 6."),
      s([0.7, 10], "[0.7, 10]", "The loss is right. The length isn’t the sum of the sizes. It is $\\sqrt{16 + 4 + 16}$."),
    ] },
  ],
  "chain-rule/one": [
    { id: "ca-links", title: "Another position", level: "Easy", ask: "The water has $T = 60 + 5x$ degrees, and the complaints react with $\\frac{dK}{dT} = \\frac{2(T - 85)}{25}$. The dial stands at $x = 6$. What is $\\frac{dK}{dT}$ there? And what is $\\frac{dK}{dx}$?", fields: [{ label: "$\\frac{dK}{dT}$", answer: 0.4 }, { label: "$\\frac{dK}{dx}$", answer: 2 }], by: "[2*(90-85)/25, 2*(90-85)/25*5]", hint: "First find the temperature that belongs to $x = 6$.", steps: ["At $x = 6$: $T = 60 + 30 = 90$ degrees.", "$\\frac{dK}{dT} = \\frac{2 \\cdot 5}{25} = 0.4$ complaints for each degree.", "One step of the dial brings 5 degrees: $0.4 \\cdot 5 = 2$."], slips: [
      s([-6.32, -31.6], "[2*(6-85)/25, 2*(6-85)/25*5]", "You put $x = 6$ in the place of $T$. This slope needs the temperature, which is 90 degrees."),
      s([0.4, 5.4], "[0.4, 5.4]", "The first one is right. The slopes of the links are multiplied, and not added."),
      s([0.4, 0.08], "[0.4, 0.08]", "The first one is right. One step of the dial brings 5 degrees, so multiply by 5. You divided."),
    ] },
  ],
  "chain-rule/inside": [
    { id: "ca-inner", title: "Name the inside", level: "Easy", ask: "What is the slope of $h(x) = (2x - 3)^2$ at $x = 4$? And what is the slope of $(x^2 + 1)^3$ at $x = 1$?", fields: [{ label: "First", answer: 20 }, { label: "Second", answer: 24 }], by: "[2*(8-3)*2, 3*(2)**2*2]", hint: "The inside of the first one is $2x - 3$. How fast does it change?", steps: ["First: $2(2x - 3) \\cdot 2$. At $x = 4$: $2 \\cdot 5 \\cdot 2 = 20$.", "Second: $3(x^2 + 1)^2 \\cdot 2x$.", "At $x = 1$: $3 \\cdot 2^2 \\cdot 2 = 24$."], slips: [
      s([10, 12], "[10, 12]", "You stopped too early. Multiply by the slope of the inside: 2 in the first one, and $2x$ in the second."),
      s([16, 6], "[16, 6]", "You put $x$ itself into the slope of the outside. It needs the whole inside: $2x - 3 = 5$ in the first one, and $x^2 + 1 = 2$ in the second."),
      s([20, 48], "[20, 48]", "The first one is right. In the second, $3(x^2 + 1)^2$ has the power 2, and not 3, because the power rule takes 1 away."),
    ] },
  ],
  "chain-rule/paths": [
    { id: "ca-two-paths", title: "Another valve", level: "Moderate", ask: "The slopes of the complaints are $\\frac{\\partial C}{\\partial x} = -4$ and $\\frac{\\partial C}{\\partial y} = 6$. A wheel $t$ moves both dials: $x = 3t$ and $y = 1 + 2t$. What does the path through $x$ bring? And what is $\\frac{dC}{dt}$ in all?", fields: [{ label: "Through $x$", answer: -12 }, { label: "In all", answer: 0 }], by: "[-4*3, -4*3+6*2]", hint: "How fast does each dial move if $t$ grows by 1?", steps: ["$\\frac{dx}{dt} = 3$, so the first path brings $-4 \\cdot 3 = -12$.", "$\\frac{dy}{dt} = 2$, so the second path brings $6 \\cdot 2 = 12$.", "Together: $-12 + 12 = 0$. The two effects cancel each other."], slips: [
      s([-12, -144], "[-12, -144]", "The first path is right. Between paths, you add. You multiply only along a path."),
      s([-12, -6], "[-12, -6]", "The first path is right. In the second one, a link is missing: $y$ grows by 2 for each step of $t$, so it brings $6 \\cdot 2$."),
      s([-4, 2], "[-4, 2]", "You added the slopes of the complaints. Each one has to be multiplied by the speed of its dial."),
    ] },
  ],
  "chain-rule/backward": [
    { id: "ca-back", title: "One more example", level: "Moderate", ask: "A model predicts $p = w x + b$, and the loss is $L = (p - y)^2$. Take $w = 2$, $b = 1$, $x = 3$ and the true value $y = 5$. What are $\\frac{\\partial L}{\\partial w}$ and $\\frac{\\partial L}{\\partial b}$?", fields: [{ label: "$\\frac{\\partial L}{\\partial w}$", answer: 12 }, { label: "$\\frac{\\partial L}{\\partial b}$", answer: 4 }], by: "[2*(7-5)*3, 2*(7-5)]", hint: "Go forward first: prediction, error, loss. Then come back.", steps: ["Forward: $p = 2 \\cdot 3 + 1 = 7$ and $e = 7 - 5 = 2$.", "Back: $\\frac{dL}{de} = 2 \\cdot 2 = 4$. The next link has the slope 1.", "For $w$, multiply by $x = 3$: 12. For $b$, multiply by 1: 4."], slips: [
      s([4, 4], "[4, 4]", "For $w$, one link is missing. The prediction reacts to $w$ with the slope $x = 3$."),
      s([-12, -4], "[-12, -4]", "The error is $p - y = 7 - 5$, which is positive. The model says too much, so both slopes are positive."),
      s([6, 2], "[6, 2]", "You left out the 2 from the square: $\\frac{dL}{de} = 2e$."),
      s([8, 4], "[8, 4]", "In the last link, the slope of $w x$ by $w$ is $x = 3$. You multiplied by $w$."),
    ] },
  ],
  "chain-rule/check": [
    { id: "ca-c3-taxi", title: "From fuel to money", level: "Easy", ask: "A generator burns 0.5 liters of fuel for each kilowatt-hour. A liter of fuel costs 90 rupees. How much does one more kilowatt-hour cost? And how much do 4 more cost?", fields: [{ label: "One", answer: 45 }, { label: "Four", answer: 180 }], by: "[0.5*90, 0.5*90*4]", hint: "Which two links lead from energy to money?", steps: ["Energy to fuel: 0.5 liters for each kilowatt-hour.", "Fuel to money: 90 rupees for each liter. So $0.5 \\cdot 90 = 45$ rupees.", "Four of them: $4 \\cdot 45 = 180$ rupees."], slips: [
      s([90.5, 362], "[90.5, 362]", "The links are multiplied, and not added."),
      s([180, 720], "[180, 720]", "You divided 90 by 0.5. Half a liter costs half of 90 rupees."),
      s([45, 45], "[45, 45]", "The first one is right. The second question asks for 4 kilowatt-hours."),
    ] },
    { id: "ca-c3-power", title: "A square around a square", level: "Easy", ask: "What is the slope of $h(x) = (x^2 - 3)^2$ at $x = 2$?", fields: [{ label: "Slope", answer: 8 }], by: "[2*(4-3)*2*2]", hint: "Call the inside $u = x^2 - 3$. What is its slope?", steps: ["The outside: $2u = 2(x^2 - 3)$. At $x = 2$, this is $2 \\cdot 1 = 2$.", "The inside: $2x = 4$.", "Multiply: $2 \\cdot 4 = 8$."], slips: [
      s([2], "[2]", "This is only the slope of the outside. Multiply it by the slope of the inside, $2x = 4$."),
      s([6], "[6]", "You added the two slopes, 2 and 4. They have to be multiplied."),
      s([16], "[16]", "You put $x$ into the outside. $2u$ needs $u = x^2 - 3 = 1$: $2 \\cdot 1 \\cdot 4$, and not $2 \\cdot 2 \\cdot 4$."),
    ] },
    { id: "ca-c3-exp", title: "A cup cools down", level: "Easy", ask: "A cup of tea is $D(t) = 60e^{-0.1t}$ degrees warmer than the room, after $t$ minutes. How fast does this difference change at $t = 0$? Give degrees per minute.", fields: [{ label: "Speed", answer: -6 }], by: "[60*-0.1]", hint: "The inside is $-0.1t$. And $e^0 = 1$.", steps: ["The outside keeps its form: $60e^{-0.1t}$.", "The inside has the slope $-0.1$, so $D'(t) = -6e^{-0.1t}$.", "At $t = 0$: $-6 \\cdot 1 = -6$ degrees per minute. The tea cools down."], slips: [
      s([60], "[60]", "You left out the slope of the inside. $-0.1t$ changes by $-0.1$ per minute."),
      s([6], "[6]", "The size is right. The tea cools down, so the difference becomes smaller."),
      s([0], "[0]", "$e^0$ is 1, and not 0."),
    ] },
    { id: "ca-c3-inside", title: "Three times as fast", level: "Moderate", ask: "You know nothing about a function $f$ except $f'(6) = 5$. Now let $h(x) = f(3x)$. At which $x$ can you work out $h'(x)$? And what is it?", fields: [{ label: "$x$", answer: 2 }, { label: "$h'(x)$", answer: 15 }], by: "[6/3, 5*3]", hint: "$f'$ is known only at the place 6. So the inside has to be 6.", steps: ["$h'(x) = f'(3x) \\cdot 3$.", "You know $f'$ only at 6, so $3x = 6$ and $x = 2$.", "$h'(2) = f'(6) \\cdot 3 = 5 \\cdot 3 = 15$."], slips: [
      s([2, 5], "[2, 5]", "$x$ is right. The inside runs 3 times as fast as $x$, so multiply by 3."),
      s([6, 15], "[6, 15]", "The slope is right. But at $x = 6$, the inside is 18, and there you know nothing about $f$."),
      s([18, 15], "[18, 15]", "The slope is right. For $x$, ask when $3x$ is 6. You multiplied 6 by 3."),
    ] },
    { id: "ca-c3-three", title: "A long chain", level: "Moderate", ask: "Let $u = 2x$, $v = u + 1$ and $z = v^2$. What is $z$ at $x = 1$? And what is $\\frac{dz}{dx}$ there?", fields: [{ label: "$z$", answer: 9 }, { label: "$\\frac{dz}{dx}$", answer: 12 }], by: "[9, 2*3*1*2]", hint: "Go forward with numbers first. Then multiply three slopes.", steps: ["Forward: $u = 2$, $v = 3$, $z = 9$.", "The slopes: $\\frac{dz}{dv} = 2v = 6$, $\\frac{dv}{du} = 1$ and $\\frac{du}{dx} = 2$.", "Multiply: $6 \\cdot 1 \\cdot 2 = 12$."], slips: [
      s([9, 6], "[9, 6]", "$z$ is right. You stopped at $v$. The link from $x$ to $u$ has the slope 2."),
      s([9, 9], "[9, 9]", "$z$ is right. You added the slopes $6 + 1 + 2$. Multiply them."),
      s([9, 0], "[9, 0]", "$z$ is right. The link $v = u + 1$ has the slope 1, and not 0. The 1 at the end moves $v$, but $v$ still follows $u$."),
    ] },
    { id: "ca-c3-wheel", title: "A rectangle that changes", level: "Moderate", ask: "A rectangle has the sides $a = 2 + t$ and $b = 5 - t$, and the area $A = a \\cdot b$. How fast does the area change at $t = 0$? And at $t = 4$?", fields: [{ label: "At $t = 0$", answer: 3 }, { label: "At $t = 4$", answer: -5 }], by: "[5-2, 1-6]", hint: "One path leads through $a$, and the other one through $b$. The slope of $a \\cdot b$ by $a$ is $b$.", steps: ["$\\frac{dA}{dt} = b \\cdot 1 + a \\cdot (-1) = b - a$.", "At $t = 0$: $5 - 2 = 3$.", "At $t = 4$, $a = 6$ and $b = 1$: $1 - 6 = -5$. Now the area shrinks."], slips: [
      s([7, 7], "[7, 7]", "$b$ shrinks, so its path has a minus: $\\frac{db}{dt} = -1$."),
      s([-1, -1], "[-1, -1]", "You multiplied the two speeds, $1 \\cdot (-1)$. Each path needs the slope of the area too."),
      s([-3, 5], "[-3, 5]", "The signs are turned around. The path through $a$ brings $+b$, and the path through $b$ brings $-a$."),
    ] },
    { id: "ca-c3-wrong", title: "Find the wrong line", level: "Moderate", ask: "Dev looks for the slope of $h(x) = (5x + 2)^3$ at $x = 0$. Line 1: “The inside is $5x + 2$, with the slope 5.” Line 2: “The slope of the outside is $3 \\cdot 5^2$.” Line 3: “So I multiply the two slopes.” Which line is wrong? And what is the right slope?", fields: [{ label: "Wrong line", answer: 2 }, { label: "Right slope", answer: 60 }], by: "[2, 3*4*5]", hint: "The slope of the outside is $3u^2$. What is $u$ at $x = 0$?", steps: ["Line 1 is right, and multiplying in line 3 is right as well.", "In line 2, Dev put in the slope of the inside. The outside needs its **value**: $u = 2$, so $3 \\cdot 2^2 = 12$.", "Multiply: $12 \\cdot 5 = 60$."], slips: [
      s([3, 80], "[3, 80]", "The slopes of a chain are multiplied, so line 3 is right. Look at what was put into $3u^2$."),
      s([2, 12], "[2, 12]", "The line is right. Multiply 12 by the slope of the inside, 5."),
      s([2, 375], "[2, 375]", "The line is right. But you still used Dev’s number. The value of the inside at $x = 0$ is 2."),
    ] },
    { id: "ca-c3-share", title: "One weight, two places", level: "Hard", ask: "A weight $w$ is used twice: first $h = w \\cdot 2$, and then $p = w \\cdot h$. Take $w = 3$. What is $\\frac{\\partial p}{\\partial h}$? And what is the whole slope $\\frac{dp}{dw}$?", fields: [{ label: "$\\frac{\\partial p}{\\partial h}$", answer: 3 }, { label: "$\\frac{dp}{dw}$", answer: 12 }], by: "[3, 6+3*2]", hint: "$w$ reaches $p$ on two paths: directly, and through $h$.", steps: ["Forward: $h = 6$ and $p = 18$.", "Directly, the slope is $h = 6$. Through $h$, it is $w \\cdot 2 = 6$.", "Add the paths: $6 + 6 = 12$. Check: $p = 2w^2$ has the slope $4w = 12$."], slips: [
      s([3, 6], "[3, 6]", "The first one is right. You followed only one of the two paths."),
      s([3, 36], "[3, 36]", "The first one is right. Between the paths, you add."),
      s([6, 12], "[6, 12]", "The whole slope is right. $\\frac{\\partial p}{\\partial h}$ is the factor of $h$, and that is $w = 3$."),
    ] },
    { id: "ca-c3-relu", title: "A link that is switched off", level: "Hard", ask: "A small network computes $z = w x + b$, then $a = \\mathrm{ReLU}(z)$, and the loss $L = (a - 4)^2$. ReLU has the slope 1 for positive inputs and 0 for negative ones. Take $x = 2$ and $b = 1$. What is $\\frac{\\partial L}{\\partial w}$ at $w = 1$? And at $w = -1$?", fields: [{ label: "At $w = 1$", answer: -4 }, { label: "At $w = -1$", answer: 0 }], by: "[2*(3-4)*1*2, 0]", hint: "Work out $z$ first. Its sign decides whether anything can pass.", steps: ["At $w = 1$: $z = 3$, $a = 3$, and $2 \\cdot (3 - 4) = -2$.", "Back to $w$: $-2 \\cdot 1 \\cdot 2 = -4$.", "At $w = -1$: $z = -1$. The slope of ReLU is 0, so the whole product is 0, although the loss is 16."], slips: [
      s([-4, -16], "[-4, -16]", "The first one is right. At $w = -1$, the ReLU link has the slope 0, and it stops everything."),
      s([-2, 0], "[-2, 0]", "The second one is right. In the first, the last link is missing: $z$ reacts to $w$ with the slope $x = 2$."),
      s([4, 0], "[4, 0]", "The second one is right. In the first, the error is $3 - 4 = -1$. The output is too small."),
    ] },
  ],
  "critical-points/flat": [
    { id: "ca-critical", title: "Both slopes at once", level: "Easy", ask: "Let $f(x, y) = x^2 + xy + 3y$. At which place are both slopes 0?", fields: [{ label: "$x$", answer: -3 }, { label: "$y$", answer: 6 }], by: "[-3, 6]", hint: "The slope by $y$ contains only $x$. Begin with it.", steps: ["The slopes are $2x + y$ and $x + 3$.", "$x + 3 = 0$ gives $x = -3$.", "$2 \\cdot (-3) + y = 0$ gives $y = 6$."], slips: [
      s([-3, 3], "[-3, 3]", "$x$ is right. The slope of $x^2$ is $2x$, and not $x$: $2 \\cdot (-3) + y = 0$."),
      s([3, -6], "[3, -6]", "From $x + 3 = 0$ follows $x = -3$. The signs are turned around."),
      s([-3, -6], "[-3, -6]", "$x$ is right. $2 \\cdot (-3) + y = 0$ means $y = +6$."),
    ] },
  ],
  "critical-points/kinds": [
    { id: "ca-kind", title: "Which kind is it?", level: "Moderate", ask: "Let $f(x, y) = x^2 - 6xy + 4y^2$. It is flat at $(0, 0)$. What is $D$ there? And which kind of place is it? Type 1 for a minimum, 2 for a maximum, or 3 for a saddle point.", fields: [{ label: "$D$", answer: -20 }, { label: "Kind", answer: 3 }], by: "[2*8-36, 3]", hint: "You need $f_{xx}$, $f_{yy}$ and $f_{xy}$. All three are plain numbers here.", steps: ["$f_{xx} = 2$, $f_{yy} = 8$ and $f_{xy} = -6$.", "$D = 2 \\cdot 8 - (-6)^2 = 16 - 36 = -20$.", "$D$ is negative, so it is a saddle point. Both dials alone go up, but $f(1, 1) = -1$."], slips: [
      s([16, 1], "[16, 1]", "You left out the mixed part. $(f_{xy})^2 = 36$ has to be taken away."),
      s([52, 1], "[52, 1]", "$(-6)^2$ is $+36$, and it is taken away: $16 - 36$."),
      s([-20, 2], "[-20, 2]", "$D$ is right. A negative $D$ always means a saddle point."),
      s([22, 1], "[22, 1]", "You forgot to square the mixed part: $(-6)^2 = 36$."),
    ] },
  ],
  "critical-points/convex": [
    { id: "ca-rope", title: "Curve and rope", level: "Easy", ask: "Take $f(x) = x^2 + 1$, with $a = 0$, $b = 4$ and $t = 0.5$. How high is the curve at the place in the middle? And how high is the rope there?", fields: [{ label: "Curve", answer: 5 }, { label: "Rope", answer: 9 }], by: "[4+1, 0.5*1+0.5*17]", hint: "The curve needs the place in the middle. The rope needs the two heights at the ends.", steps: ["The middle of 0 and 4 is 2, and $f(2) = 5$.", "The ends have the heights $f(0) = 1$ and $f(4) = 17$.", "The rope: $0.5 \\cdot 1 + 0.5 \\cdot 17 = 9$. It is above the curve."], slips: [
      s([9, 5], "[9, 5]", "The two are swapped. For the curve, first find the middle place, and then its height."),
      s([5, 18], "[5, 18]", "The curve is right. For the rope, take half of each height."),
      s([5, 8.5], "[5, 8.5]", "The curve is right. At $a = 0$, the height isn’t 0, but $f(0) = 1$."),
    ] },
  ],
  "critical-points/check": [
    { id: "ca-c4-find", title: "One flat place", level: "Easy", ask: "Where is $f(x, y) = x^2 - 4x + y^2 + 2y + 9$ flat? And how high is it there?", fields: [{ label: "$x$", answer: 2 }, { label: "$y$", answer: -1 }, { label: "Height", answer: 4 }], by: "[2, -1, 4-8+1-2+9]", hint: "Set $2x - 4$ and $2y + 2$ to 0.", steps: ["$2x - 4 = 0$ gives $x = 2$, and $2y + 2 = 0$ gives $y = -1$.", "The height: $4 - 8 + 1 - 2 + 9$.", "That is 4."], slips: [
      s([-2, 1, 24], "[-2, 1, 24]", "The signs are turned around: $2x - 4 = 0$ means $2x = 4$."),
      s([2, -1, 0], "[2, -1, 0]", "The place is right. There, the **slopes** are 0. The height is what $f$ gives at $(2, -1)$."),
      s([2, -1, 9], "[2, -1, 9]", "The place is right. 9 is the height at $(0, 0)$."),
    ] },
    { id: "ca-c4-letter", title: "Count the flat places", level: "Easy", ask: "How many critical points does $f(x, y) = x^3 - 12x + y^2$ have? And what is the smallest $x$ among them?", fields: [{ label: "How many", answer: 2 }, { label: "Smallest $x$", answer: -2 }], by: "[2, -2]", hint: "Solve each equation on its own. Then count the pairs.", steps: ["$3x^2 - 12 = 0$ gives $x^2 = 4$, so $x = 2$ or $x = -2$.", "$2y = 0$ gives only $y = 0$.", "That makes two points: $(2, 0)$ and $(-2, 0)$."], slips: [
      s([1, 2], "[1, 2]", "$x^2 = 4$ has two solutions. −2 is one as well."),
      s([4, -2], "[4, -2]", "There are two values for $x$, but only one for $y$. So there are $2 \\cdot 1$ pairs."),
      s([2, -4], "[2, -4]", "The number is right. From $x^2 = 4$ follows $x = 2$ or $x = -2$."),
    ] },
    { id: "ca-c4-second", title: "The slope of the slope", level: "Easy", ask: "Let $f(x, y) = x^2 y + y^3$. What are $f_{xx}$, $f_{yy}$ and $f_{xy}$ at $(1, 2)$?", fields: [{ label: "$f_{xx}$", answer: 4 }, { label: "$f_{yy}$", answer: 12 }, { label: "$f_{xy}$", answer: 2 }], by: "[2*2, 6*2, 2*1]", hint: "First write down $f_x$ and $f_y$. Then take each derivative once more.", steps: ["$f_x = 2xy$ and $f_y = x^2 + 3y^2$.", "$f_{xx} = 2y = 4$ and $f_{yy} = 6y = 12$.", "$f_{xy}$: take $2xy$ by $y$. That is $2x = 2$."], slips: [
      s([4, 13, 2], "[4, 13, 2]", "In $f_{yy}$, the part $x^2$ contains no $y$. It becomes 0."),
      s([2, 12, 4], "[2, 12, 4]", "Two are swapped. For $f_{xx}$, you take $2xy$ by $x$, which gives $2y$."),
      s([4, 13, 4], "[4, 13, 4]", "These are $f_x$ and $f_y$, so you took the derivative only once, and in the last field you repeated $f_x$."),
    ] },
    { id: "ca-c4-value", title: "Minimum or not?", level: "Moderate", ask: "The function $f(x, y) = x^2 + xy + y^2 - 6y$ has one critical point. Where is it? And what is $D$?", fields: [{ label: "$x$", answer: -2 }, { label: "$y$", answer: 4 }, { label: "$D$", answer: 3 }], by: "[-2, 4, 2*2-1]", hint: "The slopes are $2x + y$ and $x + 2y - 6$. That is a system of two equations.", steps: ["From $2x + y = 0$ follows $y = -2x$.", "Put it into the second one: $x - 4x - 6 = 0$, so $x = -2$ and $y = 4$.", "$D = 2 \\cdot 2 - 1^2 = 3$. It is positive, and $f_{xx} = 2$ too, so this is a minimum."], slips: [
      s([0, 3, 4], "[0, 3, 4]", "You left out the mixed part. $xy$ brings $y$ to the first slope and $x$ to the second, and $f_{xy} = 1$ belongs to $D$."),
      s([-2, 4, 4], "[-2, 4, 4]", "The place is right. The mixed part is $f_{xy} = 1$, and its square is taken away."),
      s([2, -4, 3], "[2, -4, 3]", "$D$ is right. From $-3x = 6$ follows $x = -2$."),
    ] },
    { id: "ca-c4-middle", title: "Not in the middle", level: "Moderate", ask: "A rope is stretched over $f(x) = x^2$, from $a = 0$ to $b = 10$. You look at the place that belongs to $t = 0.3$. Which place is it? And how high is the rope there?", fields: [{ label: "Place", answer: 7 }, { label: "Rope", answer: 70 }], by: "[0.3*0+0.7*10, 0.3*0+0.7*100]", hint: "$t$ belongs to $a$, and $1 - t$ belongs to $b$.", steps: ["The place: $0.3 \\cdot 0 + 0.7 \\cdot 10 = 7$.", "The rope: $0.3 \\cdot 0 + 0.7 \\cdot 100 = 70$.", "The curve has the height 49 there, so the rope is above it."], slips: [
      s([3, 30], "[3, 30]", "You gave the 0.3 to $b$. In the formula, $t$ belongs to $a$."),
      s([7, 49], "[7, 49]", "The place is right. 49 is the height of the curve. The rope mixes the heights of its ends."),
      s([7, 50], "[7, 50]", "The place is right. 50 is the height of the rope in the middle, for $t = 0.5$."),
    ] },
    { id: "ca-c4-edge", title: "The end of the dial", level: "Moderate", ask: "The complaints for one dial are $f(x) = x^2 - 8x + 30$, and the dial goes only from 0 to 3. Where are the fewest complaints? And how many are there?", fields: [{ label: "Dial", answer: 3 }, { label: "Complaints", answer: 15 }], by: "[3, 9-24+30]", hint: "Where is the slope 0? Can the dial reach this place?", steps: ["$2x - 8 = 0$ gives $x = 4$. The dial can’t get there.", "From 0 to 3, the slope is negative, so the complaints fall all the way.", "The best place is the end: $f(3) = 9 - 24 + 30 = 15$."], slips: [
      s([4, 14], "[4, 14]", "There the slope is 0, but the dial ends at 3."),
      s([0, 30], "[0, 30]", "This is the other end. The slope is negative, so the complaints fall if $x$ grows."),
      s([3, 14], "[3, 14]", "The place is right. 14 is the height at $x = 4$. Put in 3."),
    ] },
    { id: "ca-c4-wrong", title: "Find the wrong line", level: "Moderate", ask: "Esha studies $f(x, y) = -x^2 - 3y^2 + 5$. Line 1: “It is flat at $(0, 0)$.” Line 2: “$D = (-2) \\cdot (-6) - 0 = 12$.” Line 3: “$D$ is positive, so this is a minimum.” Which line is wrong? And what is the highest value of $f$?", fields: [{ label: "Wrong line", answer: 3 }, { label: "Highest value", answer: 5 }], by: "[3, 5]", hint: "$D > 0$ allows two answers. What decides between them?", steps: ["Lines 1 and 2 are right.", "For $D > 0$, look at $f_{xx} = -2$. It is negative, so the ground bends downward.", "So this is a maximum, with the value $f(0, 0) = 5$."], slips: [
      s([2, 5], "[2, 5]", "The value is right. Line 2 is right too: minus times minus is plus."),
      s([3, 0], "[3, 0]", "The line is right. 0 is the slope at the top. The value there is $f(0, 0)$."),
      s([3, 12], "[3, 12]", "The line is right. 12 is $D$, which tells you the kind of place, and not its height."),
    ] },
    { id: "ca-c4-tip", title: "When does the bowl tip over?", level: "Hard", ask: "Let $f(x, y) = x^2 + k\\,xy + 9y^2$ with a positive number $k$. For small $k$, there is a minimum at $(0, 0)$, and for large $k$ a saddle point. At which $k$ does it change? And what is $D$ for $k = 4$?", fields: [{ label: "$k$", answer: 6 }, { label: "$D$", answer: 20 }], by: "[math.sqrt(36), 36-16]", hint: "Write $D$ with the letter $k$. Where is it 0?", steps: ["$f_{xx} = 2$, $f_{yy} = 18$ and $f_{xy} = k$, so $D = 36 - k^2$.", "$D = 0$ for $k = 6$.", "For $k = 4$: $36 - 16 = 20$, which is still a minimum."], slips: [
      s([36, 20], "[36, 20]", "$D$ is right. From $k^2 = 36$ follows $k = 6$."),
      s([3, -7], "[3, -7]", "You worked with 1 and 9, the numbers in front of the squares. The second derivatives are 2 and 18."),
      s([6, 32], "[6, 32]", "$k$ is right. In $D$, the mixed part is squared: $4^2 = 16$."),
    ] },
    { id: "ca-c4-mean", title: "Why the mean?", level: "Hard", ask: "A model gives the same answer $m$ for every day. The real values are 2, 3 and 10. The loss is $L(m) = (m - 2)^2 + (m - 3)^2 + (m - 10)^2$. Which $m$ is the best? And what is $L''(m)$?", fields: [{ label: "$m$", answer: 5 }, { label: "$L''(m)$", answer: 6 }], by: "[15/3, 6]", hint: "Each bracket brings $2(m - \\ldots)$ to the slope.", steps: ["$L'(m) = 2(m - 2) + 2(m - 3) + 2(m - 10) = 6m - 30$.", "It is 0 for $m = 5$, and that is the mean of the three values.", "$L''(m) = 6$ is positive everywhere. So $L$ is convex, and this is the lowest place of all."], slips: [
      s([3, 6], "[3, 6]", "$L''$ is right. 3 is the value in the middle, the median. The slope is 0 at the mean."),
      s([5, 2], "[5, 2]", "$m$ is right. There are three brackets, and each one brings 2."),
      s([15, 6], "[15, 6]", "$L''$ is right. From $6m = 30$ follows $m = 5$. You took the sum of the values."),
      s([5, 0], "[5, 0]", "$m$ is right. There, the **first** derivative is 0. The second one is the slope of $6m - 30$."),
    ] },
  ],
  "gradient-descent/idea": [
    { id: "ca-fog", title: "Which way in the fog?", level: "Easy", ask: "You stand in the fog. If you walk east, the ground falls by 3 meters for each 10 meters you go. If you walk north, it rises by 4 for each 10. What is the gradient, with east first and north second?", fields: [{ label: "East", answer: -0.3 }, { label: "North", answer: 0.4 }], by: "[-3/10, 4/10]", hint: "A slope is the change of the height divided by the distance. Falling is negative.", steps: ["East: $\\frac{-3}{10} = -0.3$.", "North: $\\frac{4}{10} = 0.4$.", "Gradient descent goes against it, along $(0.3, -0.4)$: to the east and to the south."], slips: [
      s([0.3, -0.4], "[0.3, -0.4]", "This is the way down that you should walk. The gradient itself points uphill."),
      s([-3, 4], "[-3, 4]", "These are the changes over 10 meters. Divide them by 10."),
      s([0.3, 0.4], "[0.3, 0.4]", "To the east, the ground falls. This slope is negative."),
    ] },
  ],
  "gradient-descent/math": [
    { id: "ca-step", title: "One step by hand", level: "Easy", ask: "Let $L(w, b) = w^2 + 3b^2$. You are at $(5, 2)$, and the learning rate is 0.1. Where are you after one step?", fields: [{ label: "$w$", answer: 4 }, { label: "$b$", answer: 0.8 }], by: "[5-0.1*10, 2-0.1*12]", hint: "The gradient is $(2w, 6b)$. Multiply it by 0.1, and take it away.", steps: ["The gradient at $(5, 2)$ is $(10, 12)$.", "$w$: $5 - 0.1 \\cdot 10 = 4$.", "$b$: $2 - 0.1 \\cdot 12 = 0.8$."], slips: [
      s([6, 3.2], "[6, 3.2]", "You went uphill. The rule has a minus."),
      s([-5, -10], "[-5, -10]", "You left out the learning rate. Take away only a tenth of the gradient."),
      s([1, 1.2], "[1, 1.2]", "This is the step itself, $0.1 \\cdot (10, 12)$. Take it away from your old place."),
      s([4, 1.4], "[4, 1.4]", "$w$ is right. The slope by $b$ is $6b$, and not $3b$."),
    ] },
  ],
  "gradient-descent/rate": [
    { id: "ca-rate", title: "Closer or further away?", level: "Moderate", ask: "A loss has the slope $10(w - 2)$. So in each step, the distance to 2 is multiplied by $1 - 10\\eta$. What is this factor for $\\eta = 0.15$? And at which learning rate do you begin to jump back and forth forever?", fields: [{ label: "Factor", answer: -0.5 }, { label: "Learning rate", answer: 0.2 }], by: "[1-1.5, 2/10]", hint: "Jumping forever means that the distance keeps its size and only changes its sign.", steps: ["$1 - 10 \\cdot 0.15 = -0.5$. You jump over the goal, but you come closer.", "Jumping forever: the factor is $-1$.", "$1 - 10\\eta = -1$ gives $\\eta = 0.2$. Any rate above it diverges."], slips: [
      s([0.5, 0.2], "[0.5, 0.2]", "The rate is right. The factor is $1 - 1.5$, which is negative: you land on the other side."),
      s([-0.5, 0.1], "[-0.5, 0.1]", "The factor is right. With $\\eta = 0.1$, the factor is 0, and you land exactly on the goal."),
      s([-1.5, 0.2], "[-1.5, 0.2]", "The rate is right. In the factor, the 1 is missing: $1 - 1.5$."),
    ] },
  ],
  "gradient-descent/drawbacks": [
    { id: "ca-epoch", title: "Counting the steps", level: "Easy", ask: "There are 12,000 examples, and the batch size is 100. How many steps are in one epoch? And how many steps are there in 5 epochs?", fields: [{ label: "One epoch", answer: 120 }, { label: "Five epochs", answer: 600 }], by: "[12000/100, 5*12000/100]", hint: "In an epoch, each example is used once. How many batches are that?", steps: ["One step uses 100 examples.", "$\\frac{12000}{100} = 120$ steps for one epoch.", "Five epochs: $5 \\cdot 120 = 600$ steps."], slips: [
      s([100, 500], "[100, 500]", "100 is the size of a batch. The question is how many batches fit into the data."),
      s([12000, 60000], "[12000, 60000]", "That would be SGD, with one example for each step."),
      s([120, 120], "[120, 120]", "The first one is right. In 5 epochs, the data is used 5 times."),
    ] },
  ],
  "gradient-descent/check": [
    { id: "ca-c5-one", title: "One weight, one step", level: "Easy", ask: "A loss has the slope 6 at your place $w = 2$. The learning rate is 0.05. What is the new $w$? And would it be larger or smaller if the slope were $-6$? Work it out.", fields: [{ label: "With slope 6", answer: 1.7 }, { label: "With slope −6", answer: 2.3 }], by: "[2-0.05*6, 2+0.05*6]", hint: "The step is learning rate times slope. The minus belongs to the rule.", steps: ["The step: $0.05 \\cdot 6 = 0.3$.", "With slope 6: $2 - 0.3 = 1.7$.", "With slope −6: $2 + 0.3 = 2.3$. The weight always moves against the slope."], slips: [
      s([2.3, 1.7], "[2.3, 1.7]", "Both go uphill. The rule takes the step away."),
      s([-4, 8], "[-4, 8]", "You left out the learning rate of 0.05."),
      s([1.7, 1.7], "[1.7, 1.7]", "The first one is right. With a negative slope, minus times minus is plus."),
    ] },
    { id: "ca-c5-two", title: "Two steps in a row", level: "Easy", ask: "Let $L(w) = (w - 10)^2$. You start at $w = 0$ with $\\eta = 0.25$. Where are you after one step, and after two?", fields: [{ label: "After one", answer: 5 }, { label: "After two", answer: 7.5 }], by: "[0+0.25*20, 5+0.25*10]", hint: "The slope is $2(w - 10)$. It is a different one in the second step.", steps: ["At 0, the slope is −20: $0 + 0.25 \\cdot 20 = 5$.", "At 5, the slope is −10: $5 + 0.25 \\cdot 10 = 7.5$.", "The distance to 10 is halved in each step."], slips: [
      s([5, 10], "[5, 10]", "The first step is right. For the second one, work out the slope again. It is only −10 now."),
      s([2.5, 4.375], "[2.5, 4.375]", "The slope of the square is $2(w - 10)$. You left out the 2."),
      s([-5, -12.5], "[-5, -12.5]", "You went uphill. Minus a negative slope is plus."),
    ] },
    { id: "ca-c5-again", title: "Is it getting better?", level: "Easy", ask: "For $L(w, b) = w^2 + b^2$, you go from $(3, 4)$ one step with $\\eta = 0.2$. What is the loss before the step, and after it?", fields: [{ label: "Before", answer: 25 }, { label: "After", answer: 9 }], by: "[25, 1.8**2+2.4**2]", hint: "Find the new place first. Then put it into $L$.", steps: ["Before: $9 + 16 = 25$.", "The gradient is $(6, 8)$, so the new place is $(3 - 1.2, \\; 4 - 1.6) = (1.8, 2.4)$.", "After: $3.24 + 5.76 = 9$."], slips: [
      s([25, 16], "[25, 16]", "Before is right. The gradient is $(2w, 2b) = (6, 8)$. You left out the 2."),
      s([25, 49], "[25, 49]", "Before is right. You went uphill, to $(4.2, 5.6)$."),
      s([7, 4.2], "[7, 4.2]", "You added the numbers without squaring them."),
    ] },
    { id: "ca-c5-loss", title: "A loss for three examples", level: "Moderate", ask: "A model with one weight predicts $w x$. The examples are $x = 1, 2, 3$ with the true values $2, 4, 9$. With $w = 2$, what is the mean squared error? And what is its slope $\\frac{2}{n} \\sum e_i x_i$?", fields: [{ label: "Loss", answer: 3 }, { label: "Slope", answer: -6 }], by: "[9/3, 2/3*(-3*3)]", hint: "Write down the three errors first: prediction minus true value.", steps: ["The errors: $2 - 2 = 0$, $4 - 4 = 0$ and $6 - 9 = -3$.", "The loss: $\\frac{0 + 0 + 9}{3} = 3$.", "The slope: $\\frac{2}{3}(0 + 0 - 3 \\cdot 3) = -6$. The weight should grow."], slips: [
      s([3, 6], "[3, 6]", "The loss is right. The error is $6 - 9 = -3$, so the slope is negative."),
      s([9, -18], "[9, -18]", "You left out the mean. Divide by the 3 examples."),
      s([3, -2], "[3, -2]", "The loss is right. In the slope, each error is multiplied by its $x$, and here this is 3."),
    ] },
    { id: "ca-c5-batch", title: "Two estimates", level: "Moderate", ask: "The slopes of four examples are 2, 6, −1 and 5. What is the exact slope over all of them? And what do you get from a mini-batch with the first two?", fields: [{ label: "Exact", answer: 3 }, { label: "Mini-batch", answer: 4 }], by: "[12/4, 8/2]", hint: "Both are means, over different numbers of examples.", steps: ["All four: $\\frac{2 + 6 - 1 + 5}{4} = \\frac{12}{4} = 3$.", "The first two: $\\frac{2 + 6}{2} = 4$.", "The estimate isn’t exact, but it has the right sign and took half of the work."], slips: [
      s([12, 8], "[12, 8]", "These are the sums. Divide by the number of examples."),
      s([3, 2], "[3, 2]", "The exact one is right. In the mini-batch, there are only two examples, so divide by 2."),
      s([3.5, 4], "[3.5, 4]", "The mini-batch is right. In the exact one, −1 is taken away: the sum is 12, and not 14."),
    ] },
    { id: "ca-c5-wrong", title: "Find the wrong line", level: "Moderate", ask: "For $L(w, b) = (w + b - 6)^2$, Gita takes a step from $(1, 1)$ with $\\eta = 0.1$. Line 1: “The slope of $w$ is $2 \\cdot (1 + 1 - 6) = -8$, so $w$ becomes 1.8.” Line 2: “With the new $w$, the slope of $b$ is $2 \\cdot (1.8 + 1 - 6) = -6.4$.” Line 3: “A step is the learning rate times the slope, so I multiply the slope by 0.1.” Which line is wrong? And what is the right new $b$?", fields: [{ label: "Wrong line", answer: 2 }, { label: "New $b$", answer: 1.8 }], by: "[2, 1+0.8]", hint: "Which place does the gradient belong to?", steps: ["Line 1 is right.", "In line 2, Gita mixed the new $w$ with the old $b$. All slopes belong to the old place: $2 \\cdot (1 + 1 - 6) = -8$.", "So $b$ becomes $1 + 0.8 = 1.8$. The idea in line 3 is right."], slips: [
      s([2, 1.64], "[2, 1.64]", "The line is right. 1.64 comes from Gita’s slope −6.4. With the slope of the old place, you get another number."),
      s([1, 1.8], "[1, 1.8]", "The new $b$ is right. Line 1 is right too: slope −8, and a step of 0.8 upward."),
      s([2, 0.2], "[2, 0.2]", "The line is right. The slope is negative, so $b$ grows."),
    ] },
    { id: "ca-c5-factor", title: "A rate for two directions", level: "Hard", ask: "A loss is $L(x, y) = x^2 + 25y^2$. In each step, $x$ is multiplied by $1 - 2\\eta$ and $y$ by $1 - 50\\eta$. Below which learning rate do both come closer to 0? And what is the factor of $x$ at $\\eta = 0.03$?", fields: [{ label: "Limit", answer: 0.04 }, { label: "Factor of $x$", answer: 0.94 }], by: "[2/50, 1-0.06]", hint: "The factor may go down to $-1$, but not further. Which direction reaches it first?", steps: ["For $y$: $1 - 50\\eta = -1$ gives $\\eta = 0.04$.", "For $x$, the limit would be 1. So the steep direction decides: below 0.04.", "At 0.03, $x$ is multiplied by $1 - 0.06 = 0.94$. It loses only 6 percent in each step, and this is slow."], slips: [
      s([1, 0.94], "[1, 0.94]", "The factor is right. With a rate of 1, $y$ would be multiplied by −49. The steep direction sets the limit."),
      s([0.02, 0.94], "[0.02, 0.94]", "The factor is right. At 0.02, $y$ lands exactly on 0. It still comes closer until the factor is −1."),
      s([0.04, -0.5], "[0.04, -0.5]", "The limit is right. −0.5 is the factor of $y$."),
    ] },
    { id: "ca-c5-line", title: "A step for a line", level: "Hard", ask: "A line $w x + b$ should fit two examples: $x = 1$ with the value 4, and $x = 3$ with the value 8. You start at $w = 0$, $b = 0$ with $\\eta = 0.1$. What are $w$ and $b$ after one step? The loss is the mean squared error.", fields: [{ label: "$w$", answer: 2.8 }, { label: "$b$", answer: 1.2 }], by: "[0.1*(4*1+8*3), 0.1*(4+8)]", hint: "With $n = 2$, the factor $\\frac{2}{n}$ is 1.", steps: ["The errors are $-4$ and $-8$.", "The slopes: for $w$, $-4 \\cdot 1 - 8 \\cdot 3 = -28$. For $b$, $-4 - 8 = -12$.", "The step: $w = 0.1 \\cdot 28 = 2.8$ and $b = 0.1 \\cdot 12 = 1.2$."], slips: [
      s([1.2, 1.2], "[1.2, 1.2]", "$b$ is right. For $w$, each error is multiplied by its $x$."),
      s([5.6, 2.4], "[5.6, 2.4]", "You left out the mean. The factor is $\\frac{2}{n} = \\frac{2}{2} = 1$."),
      s([-2.8, -1.2], "[-2.8, -1.2]", "The errors are negative, so both slopes are negative. The rule takes them away, and both numbers grow."),
    ] },
    { id: "ca-c5-valleys", title: "It depends on the start", level: "Hard", ask: "Let $L(w) = w^4 - 8w^2$, with the slope $4w^3 - 16w$. You use $\\eta = 0.05$. Where do you land after one step from $w = 1$? And from $w = -1$?", fields: [{ label: "From 1", answer: 1.6 }, { label: "From −1", answer: -1.6 }], by: "[1+0.05*12, -1-0.05*12]", hint: "Work out the slope at both places. They have different signs.", steps: ["At 1, the slope is $4 - 16 = -12$: $1 + 0.6 = 1.6$.", "At −1, the slope is $-4 + 16 = 12$: $-1 - 0.6 = -1.6$.", "The two walks go to different valleys, at 2 and at −2. The start decides."], slips: [
      s([0.4, -0.4], "[0.4, -0.4]", "You went uphill, toward the hill at 0. The rule has a minus."),
      s([1.6, 1.6], "[1.6, 1.6]", "The first one is right. At −1, the slope is $+12$, so you go to the left."),
      s([13, -13], "[13, -13]", "You left out the learning rate of 0.05."),
    ] },
  ],
  "jacobian-hessian/first": [
    { id: "ca-jac", title: "Four slopes", level: "Easy", ask: "Let $g(x, y) = (x^2 y, \\; 5x + 3y)$. What is the Jacobian matrix at $(1, 3)$?", fields: [{ label: "Row 1, column 1", answer: 6 }, { label: "Row 1, column 2", answer: 1 }, { label: "Row 2, column 1", answer: 5 }, { label: "Row 2, column 2", answer: 3 }], by: "[2*1*3, 1, 5, 3]", hint: "The first row belongs to $x^2 y$: first its slope by $x$, then its slope by $y$.", steps: ["Row 1: $2xy$ and $x^2$.", "At $(1, 3)$: $2 \\cdot 1 \\cdot 3 = 6$ and $1$.", "Row 2: 5 and 3, at every point."], slips: [
      s([6, 5, 1, 3], "[6, 5, 1, 3]", "Rows and columns are swapped. A row belongs to one output."),
      s([2, 1, 5, 3], "[2, 1, 5, 3]", "In the first slope, the factor $y = 3$ stays: $2xy$."),
      s([6, 2, 5, 3], "[6, 2, 5, 3]", "By $y$, the factor $x^2$ is held still. It stays $x^2 = 1$ and doesn’t become $2x$."),
    ] },
  ],
  "jacobian-hessian/chain": [
    { id: "ca-jchain", title: "A row times a matrix", level: "Moderate", ask: "The loss reacts to two meters with the slopes $(1, -2)$. The meters react to two dials with $J = \\begin{pmatrix} 3 & 0 \\\\ 1 & 4 \\end{pmatrix}$. How does the loss react to each dial?", fields: [{ label: "First dial", answer: 1 }, { label: "Second dial", answer: -8 }], by: "[1*3-2*1, 1*0-2*4]", hint: "The loss comes last, so its row stands on the left.", steps: ["The row $(1, -2)$ times the first column: $1 \\cdot 3 - 2 \\cdot 1 = 1$.", "Times the second column: $1 \\cdot 0 - 2 \\cdot 4 = -8$.", "The gradient for the dials is $(1, -8)$."], slips: [
      s([3, -7], "[3, -7]", "You calculated $J$ times the vector. The row of the loss stands on the left, so go down the **columns** of $J$."),
      s([5, 8], "[5, 8]", "The second slope of the loss is −2. You used +2."),
      s([3, -8], "[3, -8]", "For the first dial, a path is missing: through the second meter, $-2 \\cdot 1$."),
    ] },
  ],
  "jacobian-hessian/plane": [
    { id: "ca-plane", title: "Board and ground", level: "Easy", ask: "For $f(x, y) = x^2 + y^2$, take the tangent plane at $(1, 2)$. What does it say at $(1.5, 2.5)$? And what is the real height there?", fields: [{ label: "Plane", answer: 8 }, { label: "Real", answer: 8.5 }], by: "[5+2*0.5+4*0.5, 1.5**2+2.5**2]", hint: "At $(1, 2)$, the height is 5 and the slopes are 2 and 4.", steps: ["$T = 5 + 2(x - 1) + 4(y - 2)$.", "At $(1.5, 2.5)$: $5 + 1 + 2 = 8$.", "Really: $2.25 + 6.25 = 8.5$. The ground bends upward, so it is above the board."], slips: [
      s([3, 8.5], "[3, 8.5]", "This is only the change. Add the height 5 of the point where the board touches."),
      s([18, 8.5], "[18, 8.5]", "You multiplied the slopes by $x$ and $y$. Use the distances $x - 1$ and $y - 2$."),
      s([8.5, 8], "[8.5, 8]", "The two are swapped. The board is flat, and the ground bends away above it."),
    ] },
  ],
  "jacobian-hessian/second": [
    { id: "ca-hess", title: "Three bends", level: "Moderate", ask: "Let $f(x, y) = x^3 + 2xy^2$. What are the second derivatives at $(1, 2)$? And what is the determinant of the Hessian?", fields: [{ label: "$f_{xx}$", answer: 6 }, { label: "$f_{yy}$", answer: 4 }, { label: "$f_{xy}$", answer: 8 }, { label: "Determinant", answer: -40 }], by: "[6, 4, 8, 24-64]", hint: "First $f_x = 3x^2 + 2y^2$ and $f_y = 4xy$. Then take each derivative once more.", steps: ["$f_{xx} = 6x = 6$ and $f_{yy} = 4x = 4$.", "$f_{xy}$: take $3x^2 + 2y^2$ by $y$. That is $4y = 8$.", "The determinant: $6 \\cdot 4 - 8^2 = -40$. The ground bends upward one way and downward another."], slips: [
      s([6, 4, 8, 24], "[6, 4, 8, 24]", "The three bends are right. In the determinant, $f_{xy} \\cdot f_{yx} = 64$ is taken away."),
      s([6, 4, 8, 16], "[6, 4, 8, 16]", "The three bends are right. The mixed number stands in the matrix twice, so take away $8 \\cdot 8$."),
      s([6, 8, 4, 32], "[6, 8, 4, 32]", "$f_{yy}$ and $f_{xy}$ are swapped. For $f_{yy}$, take $4xy$ by $y$, which gives $4x$."),
    ] },
  ],
  "jacobian-hessian/newton": [
    { id: "ca-newton", title: "One leap", level: "Easy", ask: "You are at $(1, 1)$. The gradient is $(4, -6)$, and the Hessian is $\\begin{pmatrix} 2 & 0 \\\\ 0 & 3 \\end{pmatrix}$. Where does one Newton step take you?", fields: [{ label: "$x$", answer: -1 }, { label: "$y$", answer: 3 }], by: "[1-4/2, 1+6/3]", hint: "The matrix is diagonal, so each direction can be worked out on its own: slope divided by bend.", steps: ["$d_1 = -\\frac{4}{2} = -2$ and $d_2 = -\\frac{-6}{3} = 2$.", "$x = 1 - 2 = -1$.", "$y = 1 + 2 = 3$."], slips: [
      s([3, -1], "[3, -1]", "You forgot the minus of the rule. This leads away from the flat place."),
      s([-3, 7], "[-3, 7]", "You took away the whole gradient. Divide each slope by its bend first."),
      s([-2, 2], "[-2, 2]", "This is the step $d$. Add it to your place $(1, 1)$."),
    ] },
  ],
  "jacobian-hessian/check": [
    { id: "ca-d1-shape", title: "Rows and columns", level: "Easy", ask: "A function takes 3 inputs and gives 2 outputs. How many rows and how many columns does its Jacobian have?", fields: [{ label: "Rows", answer: 2 }, { label: "Columns", answer: 3 }], by: "[2, 3]", hint: "What does a row belong to?", steps: ["Each output has a row: 2 rows.", "Each input has a column: 3 columns.", "So it can be multiplied by a step with 3 numbers, and it gives a change with 2."], slips: [
      s([3, 2], "[3, 2]", "Rows and columns are swapped. A row belongs to an output."),
      s([3, 3], "[3, 3]", "Only the Hessian is always square. A Jacobian has as many rows as there are outputs."),
      s([1, 3], "[1, 3]", "With one output, it would be a single row, the gradient. Here there are 2 outputs."),
    ] },
    { id: "ca-d1-column", title: "Only one dial", level: "Easy", ask: "The Jacobian is $\\begin{pmatrix} 2 & 5 \\\\ -1 & 3 \\end{pmatrix}$. You change only the second input, by 0.2. How much do the two outputs change, approximately?", fields: [{ label: "First output", answer: 1 }, { label: "Second output", answer: 0.6 }], by: "[5*0.2, 3*0.2]", hint: "What one input does stands in its column.", steps: ["The second column is $(5, 3)$.", "$5 \\cdot 0.2 = 1$.", "$3 \\cdot 0.2 = 0.6$."], slips: [
      s([0.4, -0.2], "[0.4, -0.2]", "This is the effect of the first input. The second one has the second column."),
      s([-0.2, 0.6], "[-0.2, 0.6]", "You used the second row. A row belongs to one output, and a column to one input."),
      s([5, 3], "[5, 3]", "This is the change for a whole step. You go only 0.2."),
    ] },
    { id: "ca-d1-chain", title: "From the loss to the dials", level: "Moderate", ask: "Let $g(x, y) = (xy, \\; x + y)$. A loss reacts to these two outputs with the slopes $(3, 1)$. What are the slopes of the loss by $x$ and by $y$ at $(2, 1)$?", fields: [{ label: "By $x$", answer: 4 }, { label: "By $y$", answer: 7 }], by: "[3*1+1*1, 3*2+1*1]", hint: "First write down the Jacobian of $g$. The row of the loss stands on its left.", steps: ["$J_g = \\begin{pmatrix} y & x \\\\ 1 & 1 \\end{pmatrix}$, and at $(2, 1)$ it is $\\begin{pmatrix} 1 & 2 \\\\ 1 & 1 \\end{pmatrix}$.", "By $x$: $3 \\cdot 1 + 1 \\cdot 1 = 4$.", "By $y$: $3 \\cdot 2 + 1 \\cdot 1 = 7$."], slips: [
      s([5, 4], "[5, 4]", "You multiplied $J_g$ by the slopes as a column. The row of the loss stands on the left, so go down the columns."),
      s([3, 6], "[3, 6]", "The path through the second output is missing. It adds $1 \\cdot 1$ to each slope."),
      s([7, 4], "[7, 4]", "$x$ and $y$ are swapped in the first row. The slope of $xy$ by $x$ is $y = 1$."),
    ] },
    { id: "ca-d1-area", title: "How much larger?", level: "Easy", ask: "At some point, the Jacobian is $\\begin{pmatrix} 3 & 1 \\\\ 2 & 4 \\end{pmatrix}$. What is its determinant? And how large, approximately, does a tiny square with the area 0.01 become?", fields: [{ label: "Determinant", answer: 10 }, { label: "New area", answer: 0.1 }], by: "[10, 0.1]", hint: "The determinant is the factor for areas.", steps: ["$\\det J = 3 \\cdot 4 - 1 \\cdot 2 = 10$.", "Each tiny area becomes about 10 times as large.", "$0.01 \\cdot 10 = 0.1$."], slips: [
      s([14, 0.14], "[14, 0.14]", "In the determinant, the second product is taken away: $12 - 2$."),
      s([10, 10], "[10, 10]", "The determinant is right. It is a factor. Multiply the old area by it."),
      s([10, 0.001], "[10, 0.001]", "The determinant is right. The area becomes larger, so multiply by 10. You divided."),
    ] },
    { id: "ca-d1-flat", title: "Where does it become flat?", level: "Moderate", ask: "Let $g(x, y) = (x^2 + y, \\; x + y)$. For which $x$ is the determinant of the Jacobian 0? And what is the determinant at $x = 3$?", fields: [{ label: "$x$", answer: 0.5 }, { label: "Determinant at 3", answer: 5 }], by: "[0.5, 5]", hint: "The matrix is $\\begin{pmatrix} 2x & 1 \\\\ 1 & 1 \\end{pmatrix}$.", steps: ["The determinant is $2x \\cdot 1 - 1 \\cdot 1 = 2x - 1$.", "It is 0 for $x = 0.5$. There, both inputs push in the same direction.", "At $x = 3$: $6 - 1 = 5$."], slips: [
      s([-0.5, 7], "[-0.5, 7]", "You added the second product. The determinant is $2x - 1$."),
      s([1, 2], "[1, 2]", "The slope of $x^2$ is $2x$, and not $x$."),
      s([0.5, 6], "[0.5, 6]", "The first one is right. At $x = 3$, take the 1 away: $2 \\cdot 3 - 1$."),
    ] },
    { id: "ca-d1-linear", title: "A function that is already straight", level: "Moderate", ask: "Let $g(x) = Wx + b$ with $W = \\begin{pmatrix} 1 & 2 \\\\ 3 & 4 \\end{pmatrix}$. What stands in row 2, column 1 of its Jacobian at the point $(5, 6)$? And at $(0, 0)$?", fields: [{ label: "At $(5, 6)$", answer: 3 }, { label: "At $(0, 0)$", answer: 3 }], by: "[3, 3]", hint: "The second output is $3x_1 + 4x_2 + b_2$. What is its slope by $x_1$?", steps: ["Row 2, column 1: the second output by the first input.", "The slope of $3x_1 + 4x_2 + b_2$ by $x_1$ is 3.", "It is the same everywhere. The Jacobian of a linear function is its matrix $W$."], slips: [
      s([39, 0], "[39, 0]", "This is $3x_1 + 4x_2$, a value. The Jacobian contains slopes, and they are the same at every point."),
      s([2, 2], "[2, 2]", "This is row 1, column 2: the first output by the second input."),
      s([3, 0], "[3, 0]", "The first one is right. The slope doesn’t depend on the point."),
    ] },
    { id: "ca-d1-quad", title: "With and without the bend", level: "Moderate", ask: "At a point, $f = 10$, the gradient is $(1, -2)$ and the Hessian is $\\begin{pmatrix} 2 & 1 \\\\ 1 & 4 \\end{pmatrix}$. You take the step $d = (1, 1)$. What does the tangent plane say? And what does the quadratic approximation say?", fields: [{ label: "Plane", answer: 9 }, { label: "With the bend", answer: 13 }], by: "[10+1-2, 10-1+0.5*(2+2+4)]", hint: "For the bend, add all four numbers of $H$, because both parts of the step are 1. Then take half.", steps: ["Plane: $10 + 1 - 2 = 9$.", "Bend: $\\frac{1}{2}(2 + 2 \\cdot 1 + 4) = 4$.", "Together: $9 + 4 = 13$."], slips: [
      s([9, 17], "[9, 17]", "The plane is right. The bend counts only by half: $\\frac{1}{2} \\cdot 8$."),
      s([9, 12.5], "[9, 12.5]", "The plane is right. The mixed part stands in the matrix twice, so it is $2 f_{xy} d_1 d_2$."),
      s([9, 4], "[9, 4]", "The plane is right. 4 is only the bend. Add it to what the plane says."),
    ] },
    { id: "ca-d1-eig", title: "Read the eigenvalues", level: "Moderate", ask: "At a critical point, the Hessian is $\\begin{pmatrix} 3 & 1 \\\\ 1 & 3 \\end{pmatrix}$. What are its eigenvalues? And which kind of place is it? Type 1 for a minimum, 2 for a maximum, or 3 for a saddle point.", fields: [{ label: "Smaller eigenvalue", answer: 2 }, { label: "Larger eigenvalue", answer: 4 }, { label: "Kind", answer: 1 }], by: "[2, 4, 1]", hint: "The eigenvalues have the sum 6, the trace, and the product 8, the determinant.", steps: ["$\\lambda_1 + \\lambda_2 = 6$ and $\\lambda_1 \\cdot \\lambda_2 = 9 - 1 = 8$.", "That gives 2 and 4.", "Both are positive, so the ground bends upward in all directions: a minimum."], slips: [
      s([3, 3, 1], "[3, 3, 1]", "The numbers on the diagonal are the eigenvalues only if the others are 0."),
      s([2, 4, 3], "[2, 4, 3]", "The eigenvalues are right. For a saddle point, they would need different signs."),
      s([2, 4, 2], "[2, 4, 2]", "The eigenvalues are right. Positive ones mean that the ground bends upward, as in a bowl."),
    ] },
    { id: "ca-d1-wrong", title: "Find the wrong line", level: "Moderate", ask: "Dev takes a Newton step for $f(x, y) = x^2 + 8y^2$ from $(4, 1)$. Line 1: “The gradient is $(8, 16)$.” Line 2: “The Hessian is $\\begin{pmatrix} 2 & 0 \\\\ 0 & 16 \\end{pmatrix}$.” Line 3: “So the step is $-(8 \\cdot 2, \\; 16 \\cdot 16)$.” Which line is wrong? And what is the right new $x$?", fields: [{ label: "Wrong line", answer: 3 }, { label: "New $x$", answer: 0 }], by: "[3, 4-8/2]", hint: "The rule contains $H^{-1}$. What does the inverse of a diagonal matrix do?", steps: ["Lines 1 and 2 are right.", "In line 3, the slopes have to be **divided** by the bends: $-(\\frac{8}{2}, \\frac{16}{16}) = (-4, -1)$.", "So you land on $(0, 0)$, the lowest place."], slips: [
      s([2, 0], "[2, 0]", "The new $x$ is right. The slope by $y$ is $16y$, and its slope is 16. So line 2 is right."),
      s([3, -4], "[3, -4]", "The line is right. You took away the whole slope 8. Divide it by the bend 2 first."),
      s([3, -12], "[3, -12]", "The line is right. This number follows from Dev’s step. Divide by 2, and don’t multiply."),
    ] },
    { id: "ca-d1-size", title: "Too many numbers", level: "Hard", ask: "A small model has 100 weights. How many numbers does its Hessian have? And how many of them can be different, if you use that it is symmetric?", fields: [{ label: "All numbers", answer: 10000 }, { label: "Different ones", answer: 5050 }], by: "[100*100, 100*101/2]", hint: "Count the diagonal once. Of the rest, one half is enough.", steps: ["$100 \\cdot 100 = 10000$ numbers.", "100 of them are on the diagonal, and 9900 are beside it. Half of these is 4950.", "$100 + 4950 = 5050$. The gradient has only 100."], slips: [
      s([10000, 5000], "[10000, 5000]", "The first one is right. The diagonal has no twin. Only the numbers beside it come in pairs."),
      s([100, 100], "[100, 100]", "This is the size of the gradient. The Hessian has a number for each **pair** of weights."),
      s([10000, 4950], "[10000, 4950]", "The first one is right. You left out the 100 numbers on the diagonal."),
    ] },
  ],
  "divergence-curl/field": [
    { id: "ca-field", title: "An arrow in the pot", level: "Easy", ask: "Let $F(x, y) = (x - y, \\; xy)$. Which arrow belongs to the point $(3, 1)$?", fields: [{ label: "First number", answer: 2 }, { label: "Second number", answer: 3 }], by: "[3-1, 3*1]", hint: "Put $x = 3$ and $y = 1$ into both formulas.", steps: ["First number: $3 - 1 = 2$.", "Second number: $3 \\cdot 1 = 3$.", "So at $(3, 1)$, the water moves to the right and upward."], slips: [
      s([-2, 3], "[-2, 3]", "You swapped $x$ and $y$. The first number of the point is $x = 3$."),
      s([5, 4], "[5, 4]", "This is the tip of the arrow, the start plus the arrow. The question asks only for the arrow."),
      s([2, 4], "[2, 4]", "The first one is right. $xy$ means $3 \\cdot 1$, and not $3 + 1$."),
    ] },
  ],
  "divergence-curl/divergence": [
    { id: "ca-div", title: "Source or sink?", level: "Easy", ask: "Let $F(x, y) = (x^2 y, \\; y^2 + x)$. What is the divergence at $(1, 3)$?", fields: [{ label: "Divergence", answer: 12 }], by: "[2*1*3+2*3]", hint: "Take the first part by $x$ and the second part by $y$.", steps: ["$\\frac{\\partial P}{\\partial x} = 2xy = 6$.", "$\\frac{\\partial Q}{\\partial y} = 2y = 6$.", "$6 + 6 = 12$. It is positive, so this is a source."], slips: [
      s([6], "[6]", "Only one of the two slopes. Both directions can let something out."),
      s([2], "[2]", "You took the first part by $y$ and the second one by $x$. For the divergence, each part goes with its own direction."),
      s([13], "[13]", "You added the two parts of $F$ itself, $3 + 10$. The divergence consists of slopes."),
    ] },
  ],
  "divergence-curl/curl": [
    { id: "ca-curl", title: "Does it turn?", level: "Easy", ask: "Let $F(x, y) = (xy, \\; x^2)$. What is the curl at $(3, 1)$?", fields: [{ label: "Curl", answer: 3 }], by: "[2*3-3]", hint: "Take the second part by $x$, and then the first part by $y$.", steps: ["$\\frac{\\partial Q}{\\partial x} = 2x = 6$.", "$\\frac{\\partial P}{\\partial y} = x = 3$.", "$6 - 3 = 3$. It is positive, so the wheel turns against the clock."], slips: [
      s([9], "[9]", "You added the two slopes. The second one has a minus."),
      s([-3], "[-3]", "The order is turned around. $\\frac{\\partial Q}{\\partial x}$ comes first."),
      s([1], "[1]", "This is the divergence, $\\frac{\\partial P}{\\partial x} + \\frac{\\partial Q}{\\partial y} = y + 0$. For the curl, take each part by the **other** direction."),
    ] },
  ],
  "divergence-curl/slopes": [
    { id: "ca-pot", title: "Is there a landscape?", level: "Moderate", ask: "For which $a$ is $F = (2x + ay, \\; 3x + 4y)$ the gradient of a landscape $f$? With $f(0, 0) = 0$, how high is $f$ at $(1, 1)$?", fields: [{ label: "$a$", answer: 3 }, { label: "$f(1, 1)$", answer: 6 }], by: "[3, 1+3+2]", hint: "The curl has to be 0. Then look for $f$, beginning with $x^2$.", steps: ["The curl is $3 - a$, so $a = 3$.", "$f = x^2 + 3xy + 2y^2$ has the slopes $2x + 3y$ and $3x + 4y$.", "$f(1, 1) = 1 + 3 + 2 = 6$."], slips: [
      s([3, 12], "[3, 12]", "$a$ is right. 12 is $5 + 7$, the sum of the two slopes at $(1, 1)$. Look for the function that has these slopes."),
      s([3, 9], "[3, 9]", "$a$ is right. The part $3xy$ gives both $3y$ and $3x$. It belongs to $f$ only once."),
      s([-3, 0], "[-3, 0]", "The curl is $3 - a$, so the signs have to be equal."),
    ] },
  ],
  "divergence-curl/check": [
    { id: "ca-d2-arrow", title: "How fast is it?", level: "Easy", ask: "The field is $F(x, y) = (y, -x)$. Which arrow belongs to $(3, 4)$? And how long is it?", fields: [{ label: "First number", answer: 4 }, { label: "Second number", answer: -3 }, { label: "Length", answer: 5 }], by: "[4, -3, 5]", hint: "Put the point into both parts. The length is the root of the sum of the squares.", steps: ["First number: $y = 4$.", "Second number: $-x = -3$.", "Length: $\\sqrt{16 + 9} = 5$."], slips: [
      s([-4, 3, 5], "[-4, 3, 5]", "The length is right. The minus belongs to $x$, and not to $y$."),
      s([4, -3, 7], "[4, -3, 7]", "The arrow is right. For the length, square the numbers, add them, and take the root."),
      s([3, -4, 5], "[3, -4, 5]", "The length is right. The first number of the arrow is $y$, and that is 4."),
    ] },
    { id: "ca-d2-spread", title: "Two easy slopes", level: "Easy", ask: "Let $F(x, y) = (3x, -y)$. What are its divergence and its curl?", fields: [{ label: "Divergence", answer: 2 }, { label: "Curl", answer: 0 }], by: "[3-1, 0]", hint: "Four slopes are possible. Two of them are 0.", steps: ["Divergence: $3 + (-1) = 2$.", "Curl: $3x$ contains no $y$, and $-y$ contains no $x$.", "So the curl is $0 - 0 = 0$."], slips: [
      s([4, 0], "[4, 0]", "The curl is right. The slope of $-y$ is −1."),
      s([0, 2], "[0, 2]", "The two are swapped. The divergence takes each part by its own direction."),
      s([-3, 0], "[-3, 0]", "The curl is right. The two slopes are added, and not multiplied."),
    ] },
    { id: "ca-d2-balance", title: "As much in as out", level: "Moderate", ask: "Water flows with $F(x, y) = (2x + y, \\; ky)$. For which $k$ is there no source and no sink? And what is the curl?", fields: [{ label: "$k$", answer: -2 }, { label: "Curl", answer: -1 }], by: "[-2, -1]", hint: "The divergence has to be 0. For the curl, look at the $y$ in the first part.", steps: ["The divergence is $2 + k$, so $k = -2$.", "$\\frac{\\partial Q}{\\partial x} = 0$ and $\\frac{\\partial P}{\\partial y} = 1$.", "The curl is $0 - 1 = -1$. A wheel turns with the clock."], slips: [
      s([2, -1], "[2, -1]", "The curl is right. The two slopes are added, so they need opposite signs: $2 + k = 0$."),
      s([-2, 1], "[-2, 1]", "$k$ is right. $\\frac{\\partial P}{\\partial y}$ has a minus in the curl."),
      s([-3, -1], "[-3, -1]", "The curl is right. The slope of $2x + y$ by $x$ is only 2. The $y$ is held still."),
    ] },
    { id: "ca-d2-box", title: "Four sides", level: "Moderate", ask: "Water flows through a small box with the area 0.5. Each second, 5 flow in on the left, 8 flow out on the right, 2 flow in at the top, and nothing flows at the bottom. How much more flows out than in? And what is the divergence?", fields: [{ label: "Out minus in", answer: 1 }, { label: "Divergence", answer: 2 }], by: "[8-5-2, 1/0.5]", hint: "The divergence is counted for each unit of area.", steps: ["Out: 8. In: $5 + 2 = 7$.", "$8 - 7 = 1$.", "Divided by the area: $\\frac{1}{0.5} = 2$. So there is a source in the box."], slips: [
      s([1, 0.5], "[1, 0.5]", "The first one is right. Divide by the area 0.5. You multiplied."),
      s([5, 10], "[5, 10]", "At the top, water flows **in**, so take it away."),
      s([-1, -2], "[-1, -2]", "The signs are turned around. It is out minus in."),
    ] },
    { id: "ca-d2-wheel", title: "Straight, and still turning", level: "Moderate", ask: "In a river, the water moves with $F(x, y) = (2y, 0)$, for $y > 0$. What is the curl? And with which number does a tiny wheel turn, half of the curl?", fields: [{ label: "Curl", answer: -2 }, { label: "Wheel", answer: -1 }], by: "[-2, -1]", hint: "At the top, the water is faster than at the bottom. In which direction does it push the wheel?", steps: ["$\\frac{\\partial Q}{\\partial x} = 0$ and $\\frac{\\partial P}{\\partial y} = 2$.", "The curl: $0 - 2 = -2$.", "The wheel turns with −1, so with the clock."], slips: [
      s([2, 1], "[2, 1]", "The slope by $y$ has a minus. The faster water at the top pushes the wheel to the right, with the clock."),
      s([0, 0], "[0, 0]", "The arrows are straight, but they aren’t equally long. The wheel feels the difference."),
      s([-2, -2], "[-2, -2]", "The curl is right. The wheel turns with half of it."),
    ] },
    { id: "ca-d2-laplace", title: "The sum of the bends", level: "Moderate", ask: "What is the Laplacian of $f(x, y) = x^3 + x y^2$ at $(1, 2)$?", fields: [{ label: "Laplacian", answer: 8 }], by: "[6+2]", hint: "You need $f_{xx}$ and $f_{yy}$. The mixed one isn’t used.", steps: ["$f_x = 3x^2 + y^2$, so $f_{xx} = 6x = 6$.", "$f_y = 2xy$, so $f_{yy} = 2x = 2$.", "$6 + 2 = 8$."], slips: [
      s([11], "[11]", "You added the first derivatives, $7 + 4$. Take each one once more."),
      s([12], "[12]", "The two bends are added, and not multiplied."),
      s([6], "[6]", "One bend is missing: $f_{yy} = 2x = 2$."),
    ] },
    { id: "ca-d2-wrong", title: "Find the wrong line", level: "Moderate", ask: "Esha tests whether $F = (y^2, \\; 2xy)$ has a landscape. Line 1: “$\\frac{\\partial Q}{\\partial x} = 2y$.” Line 2: “$\\frac{\\partial P}{\\partial y} = 2y$.” Line 3: “The curl is $2y + 2y = 4y$, so there is none.” Which line is wrong? And what is the right curl at $(1, 3)$?", fields: [{ label: "Wrong line", answer: 3 }, { label: "Right curl", answer: 0 }], by: "[3, 0]", hint: "Compare the curl with the divergence. Which one adds?", steps: ["Lines 1 and 2 are right.", "The curl subtracts the slopes: $2y - 2y = 0$, everywhere.", "So there is a landscape: $f = xy^2$."], slips: [
      s([1, 0], "[1, 0]", "The curl is right. Line 1 is right too: in $2xy$, the factor $y$ stays."),
      s([3, 12], "[3, 12]", "The line is right. 12 is what Esha gets. The second slope has a minus."),
      s([3, 6], "[3, 6]", "The line is right. 6 is only one of the two slopes."),
    ] },
    { id: "ca-d2-three", title: "In space", level: "Hard", ask: "Let $F(x, y, z) = (x^2, \\; yz, \\; z)$. What is the divergence at $(1, 2, 3)$? And what is the first number of the curl, $\\frac{\\partial R}{\\partial y} - \\frac{\\partial Q}{\\partial z}$?", fields: [{ label: "Divergence", answer: 6 }, { label: "First number of the curl", answer: -2 }], by: "[2+3+1, 0-2]", hint: "$P = x^2$, $Q = yz$ and $R = z$.", steps: ["Divergence: $2x + z + 1 = 2 + 3 + 1 = 6$.", "$\\frac{\\partial R}{\\partial y} = 0$, because $z$ is held still, and $\\frac{\\partial Q}{\\partial z} = y = 2$.", "The first number of the curl: $0 - 2 = -2$."], slips: [
      s([5, -2], "[5, -2]", "The curl is right. In the divergence, the third part is missing: $z$ has the slope 1."),
      s([6, 2], "[6, 2]", "The divergence is right. $\\frac{\\partial Q}{\\partial z}$ is taken away."),
      s([10, -2], "[10, -2]", "The curl is right. 10 is $1 + 6 + 3$, the sum of the parts themselves. Take their slopes."),
    ] },
    { id: "ca-d2-game", title: "Two players", level: "Hard", ask: "Two players share the number $2xy$. The first one moves $x$ against the slope, to make it smaller. The second one moves $y$ with the slope, to make it larger. So they follow the field $(-2y, 2x)$. What are its curl and its divergence?", fields: [{ label: "Curl", answer: 4 }, { label: "Divergence", answer: 0 }], by: "[4, 0]", hint: "Compare it with the stirred pot, $(-y, x)$.", steps: ["$\\frac{\\partial Q}{\\partial x} = 2$ and $\\frac{\\partial P}{\\partial y} = -2$.", "The curl: $2 - (-2) = 4$.", "The divergence: $0 + 0 = 0$. The field is twice the stirred pot, so the two run in circles and don’t come closer to the middle."], slips: [
      s([0, 0], "[0, 0]", "The divergence is right. In the curl, minus times minus is plus: $2 - (-2)$."),
      s([-4, 0], "[-4, 0]", "The divergence is right. The curl begins with $\\frac{\\partial Q}{\\partial x} = 2$, and the −2 is taken away."),
      s([0, 4], "[0, 4]", "The two are swapped. $-2y$ doesn’t change with $x$, so it brings nothing to the divergence."),
    ] },
  ],
};
