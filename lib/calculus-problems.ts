import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The practice sets of Calculus. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const problems: Record<string, Problem[]> = {
  "practice/moderate": [
    { id: "ca-pr-partials", title: "Two slopes", level: "Moderate", ask: "What are the two partial derivatives of $f(x, y) = 2x^3 y - y^2$ at $(1, 3)$?", fields: [{ label: "$\\frac{\\partial f}{\\partial x}$", answer: 18 }, { label: "$\\frac{\\partial f}{\\partial y}$", answer: -4 }], by: "[6*3, 2-6]", hint: "By $x$, only the first part counts, and $y$ is a factor.", steps: ["By $x$: $6x^2 y$. At $(1, 3)$, this is $6 \\cdot 1 \\cdot 3 = 18$.", "By $y$: $2x^3 - 2y$.", "At $(1, 3)$: $2 - 6 = -4$."], slips: [
      s([6, -4], "[6, -4]", "The second one is right. In the first, the factor $y = 3$ stays."),
      s([12, -4], "[12, -4]", "The second one is right. In the first, the part $y^2$ contains no $x$. It becomes 0."),
      s([18, 0], "[18, 0]", "The first one is right. In the second, $2x^3 y$ has the slope $2x^3 = 2$, without $y$."),
    ] },
    { id: "ca-pr-contour", title: "On the same circle", level: "Moderate", ask: "Let $f(x, y) = x^2 + y^2$. The point $(3, 4)$ lies on a contour line. Which number belongs to this line? And at which positive $x$ does it cross the horizontal axis?", fields: [{ label: "Number of the line", answer: 25 }, { label: "$x$", answer: 5 }], by: "[25, 5]", hint: "Work out $f(3, 4)$. On the axis, $y$ is 0.", steps: ["$f(3, 4) = 9 + 16 = 25$.", "On the axis, $x^2 + 0 = 25$.", "So $x = 5$. The contour line is a circle with this radius."], slips: [
      s([25, 25], "[25, 25]", "The number is right. From $x^2 = 25$ follows $x = 5$."),
      s([7, 2.646], "[7, math.sqrt(7)]", "Square the numbers before you add them: $9 + 16$."),
      s([25, 3], "[25, 3]", "The number is right. If $y$ becomes 0, $x$ has to grow, or the height would change."),
    ] },
    { id: "ca-pr-change", title: "A small change", level: "Moderate", ask: "At some place, $f = 20$ and the gradient is $(3, -5)$. About how large is $f$ after the step $(0.2, 0.1)$?", fields: [{ label: "New value", answer: 20.1 }], by: "[20+0.6-0.5]", hint: "The change is the dot product of the gradient and the step.", steps: ["The change: $3 \\cdot 0.2 + (-5) \\cdot 0.1$.", "That is $0.6 - 0.5 = 0.1$.", "The new value: about $20 + 0.1 = 20.1$."], slips: [
      s([0.1], "[0.1]", "This is the change. Add it to the old value."),
      s([21.1], "[21.1]", "The second slope is negative: $0.6 - 0.5$, and not $0.6 + 0.5$."),
      s([19.9], "[19.9]", "You took the change away. It is $+0.1$, so $f$ grows a little."),
    ] },
    { id: "ca-pr-direction", title: "Straight up the diagonal", level: "Moderate", ask: "The gradient is $(10, 5)$. How steep is it in the direction $(0.8, 0.6)$? And how steep is it in the opposite direction?", fields: [{ label: "Slope", answer: 11 }, { label: "Opposite", answer: -11 }], by: "[11, -11]", hint: "Is the length of $(0.8, 0.6)$ already 1?", steps: ["The length is $\\sqrt{0.64 + 0.36} = 1$, so you can use it as it is.", "$10 \\cdot 0.8 + 5 \\cdot 0.6 = 8 + 3 = 11$.", "The other way round, it goes down as steeply as it went up: −11."], slips: [
      s([15, -15], "[15, -15]", "You added the two slopes. Multiply each one by its part of the direction first."),
      s([11, 11], "[11, 11]", "The first one is right. If you walk back, you go down."),
      s([10, -10], "[10, -10]", "You mixed up the pairs. The first slope belongs to 0.8, and the second one to 0.6."),
    ] },
    { id: "ca-pr-chain", title: "Two links", level: "Moderate", ask: "What is the slope of $h(x) = (4x - 7)^3$ at $x = 2$?", fields: [{ label: "Slope", answer: 12 }], by: "[3*1*4]", hint: "How large is the inside at $x = 2$?", steps: ["The inside is $4 \\cdot 2 - 7 = 1$, and its slope is 4.", "The outside has the slope $3u^2 = 3$.", "Multiply: $3 \\cdot 4 = 12$."], slips: [
      s([3], "[3]", "You forgot the slope of the inside, which is 4."),
      s([48], "[48]", "You put $x$ into the outside. $3u^2$ needs the inside, $u = 1$."),
      s([7], "[7]", "You added the two slopes, 3 and 4. They have to be multiplied."),
    ] },
    { id: "ca-pr-flat", title: "Find the flat place", level: "Moderate", ask: "Where is the gradient of $f(x, y) = x^2 + 3y^2 - 10x + 12y$ zero?", fields: [{ label: "$x$", answer: 5 }, { label: "$y$", answer: -2 }], by: "[5, -2]", hint: "Each slope contains only one of the inputs.", steps: ["$2x - 10 = 0$ gives $x = 5$.", "$6y + 12 = 0$ gives $y = -2$.", "Both second derivatives are positive, and there is no mixed part, so this is a minimum."], slips: [
      s([-5, 2], "[-5, 2]", "The signs are turned around. $2x - 10 = 0$ means $2x = 10$."),
      s([10, -4], "[10, -4]", "The slope of $x^2$ is $2x$, and that of $3y^2$ is $6y$. You left out the 2 of the power rule."),
      s([5, 2], "[5, 2]", "$x$ is right. From $6y + 12 = 0$ follows $6y = -12$."),
    ] },
    { id: "ca-pr-test", title: "Bowl, hill or saddle?", level: "Moderate", ask: "At a critical point, $f_{xx} = 3$, $f_{yy} = 4$ and $f_{xy} = 3$. What is $D$? And which kind of place is it? Type 1 for a minimum, 2 for a maximum, or 3 for a saddle point.", fields: [{ label: "$D$", answer: 3 }, { label: "Kind", answer: 1 }], by: "[12-9, 1]", hint: "$D = f_{xx} f_{yy} - (f_{xy})^2$.", steps: ["$D = 3 \\cdot 4 - 3^2 = 12 - 9 = 3$.", "$D$ is positive, so it is a minimum or a maximum.", "$f_{xx} = 3$ is positive, so the ground bends upward: a minimum."], slips: [
      s([9, 1], "[9, 1]", "The kind is right. In $D$, the mixed part is squared: $3^2 = 9$ is taken away, and not 3."),
      s([21, 1], "[21, 1]", "The kind is right. The square of the mixed part is taken away, and not added."),
      s([3, 2], "[3, 2]", "$D$ is right. $f_{xx}$ is positive, so the ground bends upward."),
    ] },
    { id: "ca-pr-step", title: "One step down", level: "Moderate", ask: "Let $L(a, b) = a^2 + ab + b^2$. You stand at $(2, -1)$ and use the learning rate 0.1. Where are you after one step?", fields: [{ label: "$a$", answer: 1.7 }, { label: "$b$", answer: -1 }], by: "[2-0.3, -1]", hint: "The slopes are $2a + b$ and $a + 2b$.", steps: ["The slope by $a$: $2 \\cdot 2 - 1 = 3$. By $b$: $2 - 2 = 0$.", "$a = 2 - 0.1 \\cdot 3 = 1.7$.", "$b = -1 - 0.1 \\cdot 0 = -1$. This weight stays where it is."], slips: [
      s([1.6, -0.8], "[1.6, -0.8]", "You left out the mixed part. $ab$ has the slope $b$ by $a$, and $a$ by $b$."),
      s([2.3, -1], "[2.3, -1]", "$b$ is right. For $a$, you went uphill."),
      s([-1, -1], "[-1, -1]", "$b$ is right. For $a$, take away only 0.1 times the slope."),
    ] },
  ],
  "practice/hard": [
    { id: "ca-pr-two-ways", title: "A path with a turn", level: "Hard", ask: "The height of a hill is $h(x, y) = 100 - x^2 - 2y^2$. A hiker walks along $x = 2t$ and $y = 5 - t$. How fast does the height change at $t = 1$? And at which $t$ is the hiker at the highest point of this way?", fields: [{ label: "Speed at $t = 1$", answer: 8 }, { label: "$t$", answer: 1.6667 }], by: "[-2*2*2+(-4*4)*-1, 10/6]", hint: "There are two paths from $t$ to the height, and at the highest point of the way, the speed is 0.", steps: ["$\\frac{dh}{dt} = -2x \\cdot 2 - 4y \\cdot (-1) = -4x + 4y$.", "At $t = 1$: $x = 2$ and $y = 4$, so $-8 + 16 = 8$.", "It is 0 if $x = y$: $2t = 5 - t$ gives $t = \\frac{5}{3} \\approx 1.67$."], slips: [
      s([-24, 1.667], "[-24, 5/3]", "The time is right. The hiker’s $y$ becomes smaller, so $\\frac{dy}{dt} = -1$, and the second path brings $+16$."),
      s([8, 2.5], "[8, 2.5]", "The speed is right. For the highest point, you left out that $x$ grows by 2 for each step of $t$. The equation is $-4x + 4y = 0$, so $x = y$."),
      s([12, 1.667], "[12, 5/3]", "The time is right. In the first path, $x$ grows by 2 for each step of $t$, so it brings $-4 \\cdot 2 = -8$, and not −4."),
    ] },
    { id: "ca-pr-level", title: "Stay on the level", level: "Hard", ask: "What is the slope of the contour line of $f(x, y) = x^2 y$ at the point $(2, 1)$? So for a tiny step to the right, how far up or down does the line go, divided by that step?", fields: [{ label: "Slope of the line", answer: -1 }], by: "[-4/4]", hint: "The change has to be 0: $f_x \\, \\Delta x + f_y \\, \\Delta y = 0$.", steps: ["The gradient is $(2xy, x^2) = (4, 4)$.", "Along the line: $4\\,\\Delta x + 4\\,\\Delta y = 0$.", "So $\\frac{\\Delta y}{\\Delta x} = -1$. For a tiny step to the right, you go down equally far."], slips: [
      s([1], "[1]", "That is the direction of the gradient, $(1, 1)$, the steepest way up. The line stands at a right angle to it."),
      s([0], "[0]", "If you only go to the right, $f$ grows by about 4 for each step. You have to go down to make up for it."),
      s([-4], "[-4]", "The slope by $x$ is 4, and the slope by $y$ is 4 as well. How far down brings back 4?"),
    ] },
    { id: "ca-pr-box", title: "The cheapest box", level: "Hard", ask: "A tea box without a lid has a square bottom with the side $s$, and it holds 32 cubic centimeters. So it needs $A(s) = s^2 + \\frac{128}{s}$ square centimeters of cardboard. Which $s$ needs the least? And how much is it? The slope of $\\frac{1}{s}$ is $-\\frac{1}{s^2}$.", fields: [{ label: "$s$", answer: 4 }, { label: "Cardboard", answer: 48 }], by: "[4, 16+32]", hint: "Set $A'(s) = 2s - \\frac{128}{s^2}$ to 0.", steps: ["$2s = \\frac{128}{s^2}$, so $s^3 = 64$.", "$s = 4$ centimeters.", "$A(4) = 16 + 32 = 48$ square centimeters."], slips: [
      s([8, 80], "[8, 80]", "From $2s = \\frac{128}{s^2}$ follows $s^3 = 64$. You took the square root, but it has to be the third root."),
      s([4, 32], "[4, 32]", "$s$ is right. For the cardboard, add the bottom, $s^2 = 16$."),
      s([64, 4098], "[64, 4098]", "You stopped at $s^3 = 64$. What number, multiplied by itself twice, gives 64?"),
    ] },
    { id: "ca-pr-gradient-size", title: "How steep is steepest?", level: "Hard", ask: "Let $f(x, y) = 3x^2 + 2y^2$. You stand at $(2, 4)$. How steep is the steepest way up? And how steep is it if you walk straight toward $(0, 4)$?", fields: [{ label: "Steepest", answer: 20 }, { label: "Toward $(0, 4)$", answer: -12 }], by: "[math.hypot(12, 16), -12]", hint: "For the second one, which unit vector points from $(2, 4)$ to $(0, 4)$?", steps: ["The gradient is $(6x, 4y) = (12, 16)$.", "Its length is $\\sqrt{144 + 256} = 20$.", "The way to $(0, 4)$ has the direction $(-1, 0)$, so the slope is −12."], slips: [
      s([28, -12], "[28, -12]", "The second one is right. The length isn’t the sum, but $\\sqrt{12^2 + 16^2}$."),
      s([20, -24], "[20, -24]", "The first one is right. The way is 2 long. For the slope, you need the direction with the length 1."),
      s([20, 12], "[20, 12]", "The first one is right. You walk to the left, where $f$ becomes smaller."),
    ] },
    { id: "ca-pr-saddle", title: "Down from the saddle", level: "Hard", ask: "The function $f(x, y) = x^2 - 4xy + y^2$ is flat at $(0, 0)$. What is $D$? And how high is $f$ at $(1, 1)$?", fields: [{ label: "$D$", answer: -12 }, { label: "$f(1, 1)$", answer: -2 }], by: "[4-16, -2]", hint: "Turn only one dial, and it goes up. What does the mixed part do?", steps: ["$f_{xx} = 2$, $f_{yy} = 2$ and $f_{xy} = -4$.", "$D = 2 \\cdot 2 - (-4)^2 = -12$, so it is a saddle point.", "$f(1, 1) = 1 - 4 + 1 = -2$, lower than at $(0, 0)$."], slips: [
      s([20, -2], "[20, -2]", "The height is right. $(-4)^2 = 16$ is taken away."),
      s([4, -2], "[4, -2]", "The height is right. In $D$, you left out the mixed part."),
      s([-12, 6], "[-12, 6]", "$D$ is right. The mixed part is $-4 \\cdot 1 \\cdot 1$, so it is taken away."),
    ] },
    { id: "ca-pr-rate", title: "From one step to the rate", level: "Hard", ask: "A loss is $L(w) = 4(w - 3)^2$. After one step from $w = 1$, you are at $w = 2.6$. What was the learning rate? And where are you after the next step?", fields: [{ label: "Learning rate", answer: 0.1 }, { label: "Next place", answer: 2.92 }], by: "[1.6/16, 2.6+0.1*3.2]", hint: "What is the slope at $w = 1$? The step was 1.6 long.", steps: ["The slope is $8(w - 3)$. At 1, it is −16.", "$1 + 16\\eta = 2.6$ gives $\\eta = 0.1$.", "At 2.6, the slope is −3.2: $2.6 + 0.32 = 2.92$."], slips: [
      s([0.2, 2.92], "[0.2, 2.92]", "The place is right. The slope of $4(w - 3)^2$ is $8(w - 3)$. You left out the 2."),
      s([0.1, 4.2], "[0.1, 4.2]", "The rate is right. In the second step, the slope is smaller, only −3.2."),
      s([0.1, 2.28], "[0.1, 2.28]", "The rate is right. The slope is negative, so $w$ grows again."),
    ] },
    { id: "ca-pr-convex-k", title: "How much is needed?", level: "Hard", ask: "Let $f(x) = x^4 - 6x^2 + kx^2$. What is the smallest $k$ for which $f$ is convex? And what is $f''(1)$ for $k = 0$?", fields: [{ label: "$k$", answer: 6 }, { label: "$f''(1)$", answer: 0 }], by: "[6, 12-12]", hint: "$f''(x)$ must not be negative at any place. Where is it smallest?", steps: ["$f''(x) = 12x^2 - 12 + 2k$.", "It is smallest at $x = 0$: $-12 + 2k \\ge 0$ gives $k \\ge 6$.", "For $k = 0$ at $x = 1$: $12 - 12 = 0$. There, the bend changes its direction."], slips: [
      s([12, 0], "[12, 0]", "The second one is right. $kx^2$ brings $2k$, so $2k = 12$."),
      s([0, 0], "[0, 0]", "The second one is right. For $k = 0$, $f''(0) = -12$, so the curve bends downward around 0."),
      s([6, -8], "[6, -8]", "$k$ is right. −8 is $f'(1) = 4 - 12$. Take the derivative once more."),
    ] },
    { id: "ca-pr-three-links", title: "Through an exponential", level: "Hard", ask: "Let $h(x) = e^{(x - 1)^2}$. What is $h'(1)$? And what is $h'(2)$? Use $e \\approx 2.718$.", fields: [{ label: "$h'(1)$", answer: 0 }, { label: "$h'(2)$", answer: 5.436 }], by: "[0, 2*math.e]", hint: "There are three links: subtract, square, and the exponential.", steps: ["$h'(x) = e^{(x - 1)^2} \\cdot 2(x - 1) \\cdot 1$.", "At 1, the middle link has the slope 0, so the whole product is 0.", "At 2: $e^1 \\cdot 2 \\approx 5.436$."], slips: [
      s([1, 5.436], "[1, 5.436]", "The second one is right. At 1, $e^0 = 1$ is the height. The link $2(x - 1)$ is 0."),
      s([0, 2.718], "[0, 2.718]", "The first one is right. At 2, the slope of the inside is $2 \\cdot (2 - 1) = 2$."),
      s([0, 7.389], "[0, 7.389]", "The first one is right. 7.389 is $e^2$. The exponent at 2 is $(2 - 1)^2 = 1$. The 2 is the slope of the inside, and it stands in front of $e$."),
    ] },
  ],
  "practice/really-hard": [
    { id: "ca-pr-neuron", title: "One neuron learns", level: "Really hard", ask: "A neuron computes $z = w x + b$ and then $a = \\sigma(z)$, a number between 0 and 1. The slope of $\\sigma$ is $a(1 - a)$. The loss is $L = (a - y)^2$. Take $x = 2$, $y = 1$, and $w$, $b$ with $z = 0$, so $a = 0.5$. What are $\\frac{\\partial L}{\\partial w}$ and $\\frac{\\partial L}{\\partial b}$?", fields: [{ label: "$\\frac{\\partial L}{\\partial w}$", answer: -0.5 }, { label: "$\\frac{\\partial L}{\\partial b}$", answer: -0.25 }], by: "[2*-0.5*0.25*2, 2*-0.5*0.25]", hint: "Three links lead back from the loss to $z$ and then to the weights.", steps: ["From the loss to $a$: $2 \\cdot (0.5 - 1) = -1$.", "Through $\\sigma$: $0.5 \\cdot 0.5 = 0.25$, so far $-0.25$.", "To $w$, times $x = 2$: $-0.5$. To $b$, times 1: $-0.25$."], slips: [
      s([-2, -1], "[-2, -1]", "You left out the slope of $\\sigma$, $a(1 - a) = 0.25$."),
      s([0.5, 0.25], "[0.5, 0.25]", "The output is too small, $0.5 - 1 = -0.5$, so both slopes are negative."),
      s([-0.25, -0.25], "[-0.25, -0.25]", "$b$ is right. For $w$, the last link has the slope $x = 2$."),
    ] },
    { id: "ca-pr-cross", title: "The friendlier loss", level: "Really hard", ask: "For yes-or-no questions, people use the **cross-entropy**. If the true answer is “yes”, it is $L = -\\ln a$. The slope of $\\ln a$ is $\\frac{1}{a}$. With $a = \\sigma(z)$, the slope of $\\sigma$ is $a(1 - a)$. A model is badly wrong: $a = 0.01$. What is $\\frac{dL}{dz}$? And what would it be with the squared loss $(a - 1)^2$? Give the second one with four decimals.", fields: [{ label: "Cross-entropy", answer: -0.99 }, { label: "Squared loss", answer: -0.0196 }], by: "[-(1-0.01), 2*(0.01-1)*0.01*0.99]", hint: "Multiply the slope of the loss by the slope of $\\sigma$. In the first case, a part cancels out.", steps: ["Cross-entropy: $-\\frac{1}{a} \\cdot a(1 - a) = -(1 - a) = -0.99$.", "Squared: $2(a - 1) \\cdot a(1 - a) = 2 \\cdot (-0.99) \\cdot 0.0099$.", "That is about $-0.0196$. The squared loss hardly learns from a bad mistake, and cross-entropy learns a lot."], slips: [
      s([-100, -1.98], "[-100, -1.98]", "You left out the slope of $\\sigma$, $0.01 \\cdot 0.99 = 0.0099$, in both."),
      s([0.99, 0.02], "[0.99, 0.0196]", "The sizes are right. $z$ has to grow, so both slopes are negative."),
      s([-0.01, -0.02], "[-0.01, -0.0196]", "The second one is right. In the first, $a$ cancels out, and $-(1 - a)$ is left. You gave $-a$."),
    ] },
    { id: "ca-pr-two-layers", title: "Two layers", level: "Really hard", ask: "A tiny network has two weights in a row: $h = w_1 x$ and $p = w_2 h$. The loss is $L = (p - y)^2$. Take $x = 1$, $y = 2$, $w_1 = 3$ and $w_2 = 1$. What are $\\frac{\\partial L}{\\partial w_1}$ and $\\frac{\\partial L}{\\partial w_2}$? And what is $p$ after one step with $\\eta = 0.1$?", fields: [{ label: "$\\frac{\\partial L}{\\partial w_1}$", answer: 2 }, { label: "$\\frac{\\partial L}{\\partial w_2}$", answer: 6 }, { label: "New $p$", answer: 1.12 }], by: "[2, 6, 2.8*0.4]", hint: "Go forward: $h = 3$, $p = 3$. The slope of the loss by $p$ is 2.", steps: ["To $w_2$: $2 \\cdot h = 2 \\cdot 3 = 6$.", "To $w_1$: $2 \\cdot w_2 \\cdot x = 2 \\cdot 1 \\cdot 1 = 2$.", "New weights: $3 - 0.2 = 2.8$ and $1 - 0.6 = 0.4$. So $p = 2.8 \\cdot 0.4 = 1.12$, which is already past the 2."], slips: [
      s([6, 2, 1.92], "[6, 2, 2.4*0.8]", "You swapped the slopes. The slope by $w_2$ contains $h$, and the slope by $w_1$ contains $w_2$."),
      s([2, 6, 5.12], "[2, 6, 3.2*1.6]", "The slopes are right. In the step, you went uphill."),
      s([2, 6, 3.2], "[2, 6, 3.2]", "The slopes are right. For the new $p$, you added the two new weights. Multiply them."),
    ] },
    { id: "ca-pr-ridge", title: "A penalty for large weights", level: "Really hard", ask: "To keep a weight small, people add a penalty to the loss: $J(w) = (w - 4)^2 + \\lambda w^2$. This is called **L2 regularization**. Take $\\lambda = 1$. At which $w$ is $J$ smallest? And where are you after one step from $w = 0$ with $\\eta = 0.1$?", fields: [{ label: "Best $w$", answer: 2 }, { label: "After one step", answer: 0.8 }], by: "[2, 0.8]", hint: "Both parts bring a slope: $2(w - 4)$ and $2\\lambda w$.", steps: ["$J'(w) = 2(w - 4) + 2w = 4w - 8$.", "It is 0 at $w = 2$. Without the penalty, it would be 4.", "At 0, the slope is −8: $0 + 0.1 \\cdot 8 = 0.8$."], slips: [
      s([4, 0.8], "[4, 0.8]", "The step is right. 4 is the best place without the penalty. The part $w^2$ pulls it toward 0."),
      s([2, -0.8], "[2, -0.8]", "The first one is right. The slope at 0 is negative, so $w$ grows."),
      s([2, 8], "[2, 8]", "The first one is right. The step is 0.1 times the slope."),
    ] },
    { id: "ca-pr-softmax", title: "Two scores", level: "Really hard", ask: "A model gives the scores $z_1$ and $z_2$ to two answers. The probability of the first one is $p = \\frac{1}{1 + e^{z_2 - z_1}}$, and the slope of $p$ by $z_1$ is $p(1 - p)$. The first answer is right, so the loss is $L = -\\ln p$, and the slope of $\\ln p$ is $\\frac{1}{p}$. Now $p = 0.8$. What are $\\frac{\\partial L}{\\partial z_1}$ and $\\frac{\\partial L}{\\partial z_2}$?", fields: [{ label: "By $z_1$", answer: -0.2 }, { label: "By $z_2$", answer: 0.2 }], by: "[-0.2, 0.2]", hint: "In $p$, only the difference $z_2 - z_1$ appears. So if $z_2$ grows, the effect is the opposite of what $z_1$ does.", steps: ["By $z_1$: $-\\frac{1}{p} \\cdot p(1 - p) = -(1 - p) = -0.2$.", "By $z_2$, the inside has the opposite sign: $+0.2$.", "So the score of the right answer goes up, and the other one goes down. Each slope is prediction minus truth: $0.8 - 1$ and $0.2 - 0$."], slips: [
      s([0.2, -0.2], "[0.2, -0.2]", "The signs are turned around. If the score of the right answer grows, the loss falls."),
      s([-1.25, 1.25], "[-1.25, 1.25]", "You stopped after the slope of the logarithm. Multiply by the slope of $p$, $0.8 \\cdot 0.2$."),
      s([-0.2, 0], "[-0.2, 0]", "The first one is right. $z_2$ is in the formula too, and it lowers $p$."),
    ] },
    { id: "ca-pr-valley", title: "How many steps?", level: "Really hard", ask: "A loss is $L(x, y) = x^2 + 10y^2$. In each step, $x$ is multiplied by $1 - 2\\eta$ and $y$ by $1 - 20\\eta$. You take $\\eta = 0.05$, so that $y$ is right after one step. By how much is $x$ multiplied in each step? How many steps do you need until $x$ is less than half of its start?", fields: [{ label: "Factor", answer: 0.9 }, { label: "Steps", answer: 7 }], by: "[0.9, next(n for n in range(1, 99) if 0.9**n < 0.5)]", hint: "How often do you have to multiply by the factor until less than 0.5 is left?", steps: ["The factor of $x$: $1 - 0.1 = 0.9$.", "$0.9^6 \\approx 0.53$, which is still too much.", "$0.9^7 \\approx 0.48$. So you need 7 steps, while $y$ was finished after one."], slips: [
      s([0.9, 6], "[0.9, 6]", "The factor is right. After 6 steps, $0.9^6 \\approx 0.53$ is left, still more than half. Each step takes a tenth of what is **left**, and not a tenth of the start."),
      s([0.1, 1], "[0.1, 1]", "0.1 is the part that is lost. The factor is what is left, $1 - 0.1$."),
      s([1.1, 7], "[1.1, 7]", "The steps are right. The factor is $1 - 2 \\cdot 0.05$, and not $1 + 2 \\cdot 0.05$. With 1.1, the distance would grow."),
    ] },
    { id: "ca-pr-scale", title: "Why columns are scaled", level: "Really hard", ask: "A model predicts $w_1 x_1 + w_2 x_2$, without a start value, and the loss for one example is the squared error. In this example, $x_1 = 1$ is a number of rooms, and $x_2 = 100$ is an area. The error is 2, prediction minus true value. What are the slopes for $w_1$ and $w_2$? And what is the slope for $w_2$ if you divide the area by 100 first, and the error is still 2?", fields: [{ label: "For $w_1$", answer: 4 }, { label: "For $w_2$", answer: 400 }, { label: "$w_2$ after scaling", answer: 4 }], by: "[4, 400, 4]", hint: "The slope is 2 times the error, times the input.", steps: ["For $w_1$: $2 \\cdot 2 \\cdot 1 = 4$.", "For $w_2$: $2 \\cdot 2 \\cdot 100 = 400$. One learning rate has to fit both.", "After scaling, $x_2 = 1$, and the slope is 4. Now both weights can take the same step."], slips: [
      s([4, 4, 4], "[4, 4, 4]", "The slope by $w_2$ contains the input $x_2 = 100$."),
      s([2, 200, 2], "[2, 200, 2]", "You left out the 2 from the square."),
      s([4, 400, 0.04], "[4, 400, 0.04]", "The first two are right. After scaling, the input is 1, and not $\\frac{1}{100}$."),
    ] },
    { id: "ca-pr-batchnoise", title: "A wobbling step", level: "Really hard", ask: "At $w = 5$, the slopes of four examples are 8, 4, −2 and 2. With $\\eta = 0.5$, where does batch gradient descent go? And where does SGD go if it happens to draw the third example?", fields: [{ label: "Batch", answer: 3.5 }, { label: "SGD", answer: 6 }], by: "[5-0.5*3, 5+1]", hint: "For the batch, take the mean of the slopes. SGD uses only one of them.", steps: ["The mean: $\\frac{8 + 4 - 2 + 2}{4} = 3$.", "Batch: $5 - 0.5 \\cdot 3 = 3.5$.", "SGD: $5 - 0.5 \\cdot (-2) = 6$. This step goes the wrong way. Over many steps, the others make up for it."], slips: [
      s([-1, 6], "[-1, 6]", "SGD is right. For the batch, you used the sum 12. Take the mean."),
      s([3.5, 4], "[3.5, 4]", "The batch is right. The third slope is negative, so $w$ grows."),
      s([6.5, 4], "[6.5, 4]", "You went uphill. The rule takes the step away."),
    ] },
  ],
  "deep-practice/moderate": [
    { id: "ca-dp-table", title: "Table of slopes", level: "Moderate", ask: "Let $g(x, y) = (x + y^2, \\; xy)$. At $(1, 3)$, what stands at the top right and at the bottom left of the Jacobian? And what is its determinant?", fields: [{ label: "Top right", answer: 6 }, { label: "Bottom left", answer: 3 }, { label: "Determinant", answer: -17 }], by: "[6, 3, 1-18]", hint: "The first row is $1$ and $2y$, the second one $y$ and $x$.", steps: ["$J = \\begin{pmatrix} 1 & 2y \\\\ y & x \\end{pmatrix}$, and at $(1, 3)$ it is $\\begin{pmatrix} 1 & 6 \\\\ 3 & 1 \\end{pmatrix}$.", "Top right is 6, and bottom left is 3.", "$\\det J = 1 \\cdot 1 - 6 \\cdot 3 = -17$."], slips: [
      s([3, 6, -17], "[3, 6, -17]", "Rows and columns are swapped. The first row belongs to the first output, $x + y^2$."),
      s([6, 3, 19], "[6, 3, 19]", "The entries are right. In the determinant, the second product is taken away."),
      s([6, 3, 1], "[6, 3, 1]", "The entries are right. In the determinant, the product $6 \\cdot 3$ is missing."),
    ] },
    { id: "ca-dp-board", title: "Close to the point", level: "Moderate", ask: "Take the tangent plane of $f(x, y) = xy$ at $(2, 5)$. What does it say at $(2.1, 4.8)$? And what is the real value?", fields: [{ label: "Plane", answer: 10.1 }, { label: "Real", answer: 10.08 }], by: "[10+0.5-0.4, 2.1*4.8]", hint: "The slopes are $f_x = y$ and $f_y = x$. The second step is negative.", steps: ["At $(2, 5)$, the height is 10, and the slopes are 5 and 2.", "Plane: $10 + 5 \\cdot 0.1 + 2 \\cdot (-0.2) = 10.1$.", "Real: $2.1 \\cdot 4.8 = 10.08$."], slips: [
      s([10.9, 10.08], "[10.9, 10.08]", "The second step is negative: from 5 down to 4.8."),
      s([9.2, 10.08], "[9.2, 10.08]", "The slopes are swapped. By $x$, the slope of $xy$ is $y = 5$."),
      s([0.1, 10.08], "[0.1, 10.08]", "This is the change. Add the height 10."),
    ] },
    { id: "ca-dp-bends", title: "Bends of a square form", level: "Moderate", ask: "What are $f_{xx}$, $f_{yy}$ and $f_{xy}$ for $f(x, y) = 3x^2 - 4xy + 5y^2$? And what is the determinant of the Hessian?", fields: [{ label: "$f_{xx}$", answer: 6 }, { label: "$f_{yy}$", answer: 10 }, { label: "$f_{xy}$", answer: -4 }, { label: "Determinant", answer: 44 }], by: "[6, 10, -4, 60-16]", hint: "Each square brings twice its number.", steps: ["$f_x = 6x - 4y$ and $f_y = -4x + 10y$.", "So $f_{xx} = 6$, $f_{yy} = 10$ and $f_{xy} = -4$.", "$6 \\cdot 10 - (-4)^2 = 44$. It is positive, and $f_{xx}$ is too, so $f$ is a bowl."], slips: [
      s([3, 5, -4, -1], "[3, 5, -4, -1]", "The slope of the slope of $3x^2$ is 6. You left out the 2 of the power rule."),
      s([6, 10, -4, 76], "[6, 10, -4, 76]", "The bends are right. $(-4)^2 = 16$ is taken away."),
      s([6, 10, -4, 64], "[6, 10, -4, 64]", "The bends are right. The mixed number is squared: $60 - 16$, and not $60 - (-4)$."),
    ] },
    { id: "ca-dp-leap", title: "Slope divided by bend", level: "Moderate", ask: "With one input, you stand at $x = 5$. There, $f'(5) = 8$ and $f''(5) = 4$. Where does a Newton step take you?", fields: [{ label: "New $x$", answer: 3 }], by: "[5-8/4]", hint: "How far do you have to go until the slope is used up, if it changes by 4 for each step?", steps: ["The step is $-\\frac{f'}{f''} = -\\frac{8}{4} = -2$.", "$5 - 2 = 3$.", "There, the slope would be 0 if the bend stayed the same."], slips: [
      s([7], "[7]", "The rule has a minus. The slope is positive, so go to the left."),
      s([-3], "[-3]", "You took away the whole slope. Divide it by the bend first."),
      s([4.5], "[4.5]", "You divided the bend by the slope. It is the other way round."),
    ] },
    { id: "ca-dp-both", title: "Two numbers for one field", level: "Moderate", ask: "Let $F(x, y) = (x^2 - y^2, \\; 2xy)$. What are the divergence and the curl at $(3, 1)$?", fields: [{ label: "Divergence", answer: 12 }, { label: "Curl", answer: 4 }], by: "[12, 4]", hint: "Write down all four slopes first.", steps: ["$\\frac{\\partial P}{\\partial x} = 2x = 6$ and $\\frac{\\partial Q}{\\partial y} = 2x = 6$, so the divergence is 12.", "$\\frac{\\partial Q}{\\partial x} = 2y = 2$ and $\\frac{\\partial P}{\\partial y} = -2y = -2$.", "The curl: $2 - (-2) = 4$."], slips: [
      s([12, 0], "[12, 0]", "The divergence is right. In the curl, a negative slope is taken away, so it is added: $2 - (-2)$."),
      s([4, 12], "[4, 12]", "The two are swapped. For the divergence, take each part by its own direction."),
      s([14, 4], "[14, 4]", "The curl is right. 14 is $8 + 6$, the two parts of $F$ itself. Take their slopes."),
    ] },
    { id: "ca-dp-shear", title: "Upward and faster", level: "Moderate", ask: "Water moves with $F(x, y) = (0, 3x)$. What are its curl and its divergence?", fields: [{ label: "Curl", answer: 3 }, { label: "Divergence", answer: 0 }], by: "[3, 0]", hint: "Only one of the four slopes isn’t 0.", steps: ["$\\frac{\\partial Q}{\\partial x} = 3$, and $\\frac{\\partial P}{\\partial y} = 0$.", "The curl is 3: a wheel turns against the clock.", "The divergence is $0 + 0 = 0$. Nothing comes up or sinks."], slips: [
      s([-3, 0], "[-3, 0]", "The divergence is right. $\\frac{\\partial Q}{\\partial x}$ has a plus."),
      s([0, 3], "[0, 3]", "The two are swapped. $3x$ changes with $x$, but it is the flow **upward**."),
      s([3, 3], "[3, 3]", "The curl is right. For the divergence, take $3x$ by $y$, and that is 0."),
    ] },
    { id: "ca-dp-laplace", title: "Saddle and bowl", level: "Moderate", ask: "What is the Laplacian of $x^2 - y^2$? And what is that of $x^2 + y^2$?", fields: [{ label: "First", answer: 0 }, { label: "Second", answer: 4 }], by: "[0, 4]", hint: "Add the two bends.", steps: ["First: $2 + (-2) = 0$. What one direction rises, the other one falls.", "Second: $2 + 2 = 4$.", "A saddle can have the Laplacian 0, but a bowl like this one is positive."], slips: [
      s([4, 4], "[4, 4]", "The second one is right. In the first, $-y^2$ bends downward, with −2."),
      s([-4, 4], "[-4, 4]", "The second one is right. The bends are added, and not multiplied."),
      s([0, 2], "[0, 2]", "The first one is right. In the second, both directions bring 2."),
    ] },
    { id: "ca-dp-sizes", title: "Shapes in a row", level: "Moderate", ask: "A layer turns 5 numbers into 3, and after it a loss turns these 3 into 1. How many numbers does the Jacobian of the layer have? And how many does the Jacobian of the whole chain have?", fields: [{ label: "Layer", answer: 15 }, { label: "Whole chain", answer: 5 }], by: "[15, 5]", hint: "Rows for outputs, columns for inputs.", steps: ["The layer: $3 \\times 5$, which is 15 numbers.", "The loss: $1 \\times 3$. The product $(1 \\times 3)(3 \\times 5)$ is $1 \\times 5$.", "So 5 numbers are left, one slope for each input. That is the gradient."], slips: [
      s([8, 5], "[8, 5]", "The second one is right. The table has 3 rows with 5 numbers each, so multiply."),
      s([15, 3], "[15, 3]", "The first one is right. The 3 numbers in the middle disappear in the product."),
      s([15, 45], "[15, 45]", "The first one is right. In a matrix product, the inner size disappears: $1 \\times 5$."),
    ] },
  ],
  "deep-practice/hard": [
    { id: "ca-dp-two", title: "Two maps in a row", level: "Hard", ask: "First comes $g$ with $J_g = \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$, then $f$ with $J_f = \\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix}$. What is the first column of the Jacobian of the whole chain? And what is its determinant?", fields: [{ label: "Top left", answer: 3 }, { label: "Bottom left", answer: 2 }, { label: "Determinant", answer: 12 }], by: "[3, 2, 12]", hint: "The function that comes first stands on the right.", steps: ["$J_f \\cdot J_g = \\begin{pmatrix} 1 & 1 \\\\ 0 & 2 \\end{pmatrix} \\begin{pmatrix} 2 & 0 \\\\ 1 & 3 \\end{pmatrix}$.", "First column: $1 \\cdot 2 + 1 \\cdot 1 = 3$ and $0 \\cdot 2 + 2 \\cdot 1 = 2$.", "The determinants are multiplied: $2 \\cdot 6 = 12$."], slips: [
      s([2, 1, 12], "[2, 1, 12]", "The determinant is right. You multiplied in the other order. $J_g$ stands on the right."),
      s([2, 0, 12], "[2, 0, 12]", "The determinant is right. You multiplied the numbers place by place. It is row times column."),
      s([3, 2, 24], "[3, 2, 24]", "The column is right. The whole matrix is $\\begin{pmatrix} 3 & 3 \\\\ 2 & 6 \\end{pmatrix}$, and $18 - 6 = 12$. You added."),
    ] },
    { id: "ca-dp-lost", title: "Where a direction is lost", level: "Hard", ask: "Let $g(x, y) = (x^2 - y, \\; x + y^2)$. What is $\\det J$ at $(1, 1)$? And for which $x$ is it 0 if $y = 1$?", fields: [{ label: "At $(1, 1)$", answer: 5 }, { label: "$x$", answer: -0.25 }], by: "[5, -0.25]", hint: "The slope of $-y$ is −1. Watch the sign in the determinant.", steps: ["$J = \\begin{pmatrix} 2x & -1 \\\\ 1 & 2y \\end{pmatrix}$, so $\\det J = 4xy - (-1) \\cdot 1 = 4xy + 1$.", "At $(1, 1)$: $4 + 1 = 5$.", "With $y = 1$: $4x + 1 = 0$, so $x = -0.25$."], slips: [
      s([3, 0.25], "[3, 0.25]", "Minus times minus is plus: $4xy - (-1) = 4xy + 1$."),
      s([4, 0], "[4, 0]", "The second product is missing: $(-1) \\cdot 1$ is taken away."),
      s([5, 0.25], "[5, 0.25]", "The first one is right. $4x + 1 = 0$ means $4x = -1$."),
    ] },
    { id: "ca-dp-under", title: "Below the bowl", level: "Hard", ask: "Take the tangent plane of $f(x, y) = x^2 + y^2$ at $(1, 1)$. What does it say at $(0, 0)$? And how much higher is the real value?", fields: [{ label: "Plane", answer: -2 }, { label: "Difference", answer: 2 }], by: "[2-2-2, 0-(-2)]", hint: "From $(1, 1)$ to $(0, 0)$, both steps are −1.", steps: ["The height is 2, and both slopes are 2.", "$T(0, 0) = 2 + 2 \\cdot (-1) + 2 \\cdot (-1) = -2$.", "The real value is 0, so it is 2 higher. For a convex function, the board never lies above the ground."], slips: [
      s([6, -6], "[6, -6]", "The steps are negative: from 1 back to 0."),
      s([-4, 4], "[-4, 4]", "This is only the change. Add the height 2 of the point."),
      s([-2, -2], "[-2, -2]", "The plane is right. The difference is real minus plane: $0 - (-2)$."),
    ] },
    { id: "ca-dp-ways", title: "Two ways across a saddle", level: "Hard", ask: "The Hessian is $H = \\begin{pmatrix} 2 & 3 \\\\ 3 & 2 \\end{pmatrix}$. How strongly does the ground bend in a unit direction $u$? It is $u^T H u$. Work it out for $u = \\frac{1}{\\sqrt{2}}(1, 1)$ and for $u = \\frac{1}{\\sqrt{2}}(1, -1)$.", fields: [{ label: "Along $(1, 1)$", answer: 5 }, { label: "Along $(1, -1)$", answer: -1 }], by: "[0.5*(2+6+2), 0.5*(2-6+2)]", hint: "The two factors $\\frac{1}{\\sqrt{2}}$ together are $\\frac{1}{2}$.", steps: ["First: $\\frac{1}{2}(2 + 3 + 3 + 2) = 5$.", "Second: $\\frac{1}{2}(2 - 3 - 3 + 2) = -1$.", "The ground bends upward one way and downward the other way. These are also the two eigenvalues."], slips: [
      s([10, -2], "[10, -2]", "You used $(1, 1)$ and $(1, -1)$ without making them 1 long. Take half."),
      s([2, 2], "[2, 2]", "You used only the diagonal. The mixed number 3 counts twice."),
      s([-1, 5], "[-1, 5]", "The two are swapped. For $(1, 1)$, all four numbers are added."),
    ] },
    { id: "ca-dp-find", title: "From the slopes to the hill", level: "Hard", ask: "The field $F = (2xy + 1, \\; x^2 + 2y)$ is given. What is its curl? And if it has a landscape with $f(0, 0) = 0$, how high is it at $(2, 1)$?", fields: [{ label: "Curl", answer: 0 }, { label: "$f(2, 1)$", answer: 7 }], by: "[0, 4+2+1]", hint: "Which function has the slope $2xy + 1$ by $x$? Then compare its slope by $y$.", steps: ["The curl: $2x - 2x = 0$, so there is a landscape.", "From the first part: $x^2 y + x$. The second part also needs $y^2$.", "$f(2, 1) = 4 + 2 + 1 = 7$."], slips: [
      s([8, 7], "[8, 7]", "The height is right. In the curl, the second slope is taken away: $4 - 4$ at $(2, 1)$."),
      s([0, 11], "[0, 11]", "The curl is right. $x^2 y$ explains a piece of both parts, so it belongs to $f$ only once."),
      s([0, 3], "[0, 3]", "The curl is right. In $f$, the part $x^2 y$ is missing."),
    ] },
    { id: "ca-dp-choose", title: "Make it a gradient", level: "Hard", ask: "For which $k$ is $F = (k\\,xy, \\; 3x^2 + y)$ a gradient field? And what is its divergence at $(1, 2)$ then?", fields: [{ label: "$k$", answer: 6 }, { label: "Divergence", answer: 13 }], by: "[6, 13]", hint: "The curl is $6x - kx$.", steps: ["$6x - kx = 0$ for every $x$, so $k = 6$.", "The divergence is $6y + 1$.", "At $(1, 2)$: $12 + 1 = 13$."], slips: [
      s([3, 7], "[3, 7]", "The slope of $3x^2$ by $x$ is $6x$, so $k$ has to be 6."),
      s([6, 12], "[6, 12]", "$k$ is right. The slope of $3x^2 + y$ by $y$ is 1, and it belongs to the divergence."),
      s([6, 19], "[6, 19]", "$k$ is right. In the second part, only $y$ counts for the divergence. You added the slope of $3x^2$ by $x$."),
    ] },
    { id: "ca-dp-square", title: "Out of the square", level: "Hard", ask: "The field is $F(x, y) = (x, y)$. What is its divergence? And how much more flows out of a square with sides of 2 than in, in each second?", fields: [{ label: "Divergence", answer: 2 }, { label: "Out minus in", answer: 8 }], by: "[2, 8]", hint: "The divergence is the same everywhere. How large is the area?", steps: ["The divergence: $1 + 1 = 2$.", "The area: $2 \\cdot 2 = 4$.", "$2 \\cdot 4 = 8$. It doesn’t matter where the square lies."], slips: [
      s([2, 2], "[2, 2]", "The divergence is right. It is counted for each unit of area, and the square has the area 4."),
      s([2, 4], "[2, 4]", "The divergence is right. You multiplied by the side. Multiply by the area."),
      s([1, 4], "[1, 4]", "Both directions bring a 1 to the divergence."),
    ] },
    { id: "ca-dp-mixed", title: "A leap with a mixed bend", level: "Hard", ask: "You are at $(0, 0)$ with the gradient $(3, 0)$ and the Hessian $\\begin{pmatrix} 2 & 1 \\\\ 1 & 2 \\end{pmatrix}$. Where does a Newton step take you?", fields: [{ label: "First number", answer: -2 }, { label: "Second number", answer: 1 }], by: "[-2, 1]", hint: "Solve the system $H d = -\\nabla f$. Don’t treat the two directions separately.", steps: ["The system: $2a + b = -3$ and $a + 2b = 0$.", "From the second one, $a = -2b$. Then $-3b = -3$, so $b = 1$.", "$a = -2$. The second input moves too, although its slope is 0."], slips: [
      s([2, -1], "[2, -1]", "You solved $H d = \\nabla f$. The right side needs a minus."),
      s([-1.5, 0], "[-1.5, 0]", "You divided by the diagonal only. The mixed bend connects the two directions."),
      s([-6, -3], "[-6, -3]", "You multiplied by $H$. The rule contains the inverse."),
    ] },
  ],
  "deep-practice/really-hard": [
    { id: "ca-dp-softmax", title: "Probabilities share one cake", level: "Really hard", ask: "Softmax turns two scores into two probabilities, here $p = (0.7, 0.3)$. Its slopes are $\\frac{\\partial p_1}{\\partial z_1} = p_1(1 - p_1)$ and $\\frac{\\partial p_1}{\\partial z_2} = -p_1 p_2$, and the same for $p_2$. What is the first row of the Jacobian? And what is its determinant?", fields: [{ label: "Row 1, column 1", answer: 0.21 }, { label: "Row 1, column 2", answer: -0.21 }, { label: "Determinant", answer: 0 }], by: "[0.21, -0.21, 0]", hint: "The second row is $-p_2 p_1$ and $p_2(1 - p_2)$.", steps: ["$0.7 \\cdot 0.3 = 0.21$ and $-0.7 \\cdot 0.3 = -0.21$.", "The second row is $-0.21$ and $0.21$.", "The determinant: $0.21^2 - 0.21^2 = 0$. If you add the same number to both scores, nothing changes, so one direction is lost."], slips: [
      s([0.21, 0.21, 0], "[0.21, 0.21, 0]", "If the second score grows, the first probability falls. This slope is negative."),
      s([0.3, -0.3, 0], "[0.3, -0.3, 0]", "The factor $p_1 = 0.7$ is missing in both slopes."),
      s([0.21, -0.21, 0.088], "[0.21, -0.21, 0.0882]", "The row is right. In the determinant, the second product is taken away."),
    ] },
    { id: "ca-dp-relu", title: "Half of the layer is asleep", level: "Really hard", ask: "A layer computes $z = Wx$ and then $a = \\mathrm{ReLU}(z)$, with $W = \\begin{pmatrix} 1 & 2 \\\\ 3 & -1 \\end{pmatrix}$ and $x = (1, 4)$. The loss has the slopes $(2, 5)$ by $a$. What are its slopes by $x$?", fields: [{ label: "By $x_1$", answer: 2 }, { label: "By $x_2$", answer: 4 }], by: "[2, 4]", hint: "Work out $z$ first. Where $z$ is negative, ReLU has the slope 0.", steps: ["$z = (1 + 8, \\; 3 - 4) = (9, -1)$, so only the first neuron is awake.", "After ReLU, the slopes by $z$ are $(2 \\cdot 1, \\; 5 \\cdot 0) = (2, 0)$.", "Times $W$: $2 \\cdot (1, 2) = (2, 4)$."], slips: [
      s([17, -1], "[17, -1]", "You left out ReLU. The second neuron has $z = -1$, and its slope is 0."),
      s([15, -5], "[15, -5]", "You switched off the wrong neuron. The first one has $z = 9$ and stays awake."),
      s([2, 6], "[2, 6]", "You multiplied $W$ by $(2, 0)$ as a column. The slopes of the loss form a row on the left, so go down the columns of $W$."),
    ] },
    { id: "ca-dp-cost", title: "From the left or from the right", level: "Really hard", ask: "A loss comes after three layers, each with a $10 \\times 10$ Jacobian. The slopes of the loss are a row of 10 numbers. Row times matrix needs $10 \\cdot 10$ multiplications, and matrix times matrix $10 \\cdot 10 \\cdot 10$. How many do you need if you begin with the row? And how many if you first multiply the three matrices, and then the row?", fields: [{ label: "Beginning with the row", answer: 300 }, { label: "Beginning with the matrices", answer: 2100 }], by: "[300, 2100]", hint: "How many products of matrices are there between three matrices?", steps: ["Row first: three times row times matrix, $3 \\cdot 100 = 300$.", "Matrices first: two products, $2 \\cdot 1000 = 2000$.", "Then the row: $2000 + 100 = 2100$. With 1,000 numbers instead of 10, one way needs about 670 times as much work as the other. That is why backpropagation begins at the loss."], slips: [
      s([300, 2000], "[300, 2000]", "The first one is right. In the second, the row still has to be multiplied at the end."),
      s([300, 3100], "[300, 3100]", "The first one is right. Three matrices need only two products."),
      s([100, 2100], "[100, 2100]", "The second one is right. In the first, the row passes three layers."),
    ] },
    { id: "ca-dp-rate", title: "The bend sets the pace", level: "Really hard", ask: "Close to its minimum, a loss has a Hessian with the eigenvalues 1 and 50. In each step, the distance along an eigenvector is multiplied by $1 - \\eta\\lambda$. Which learning rate is the limit above which gradient descent diverges? And what is the factor of the flat direction at $\\eta = 0.02$?", fields: [{ label: "Limit", answer: 0.04 }, { label: "Factor", answer: 0.98 }], by: "[2/50, 1-0.02]", hint: "It diverges if a factor is below −1. Which eigenvalue gets there first?", steps: ["$1 - 50\\eta = -1$ gives $\\eta = 0.04$.", "The flat direction has $\\lambda = 1$: $1 - 0.02 = 0.98$.", "At this rate, the steep direction is finished at once, and the flat one loses only 2 percent in each step."], slips: [
      s([2, 0.98], "[2, 0.98]", "The factor is right. For the limit, you used the flat direction. The steep one, with 50, breaks first."),
      s([0.02, 0.98], "[0.02, 0.98]", "The factor is right. At 0.02, the steep factor is 0, which is perfect. It diverges only below −1."),
      s([0.04, 0], "[0.04, 0]", "The limit is right. 0 is the factor of the steep direction. The flat one has $\\lambda = 1$."),
    ] },
    { id: "ca-dp-mse", title: "The bowl of a line", level: "Really hard", ask: "A line $wx + b$ is fitted to three points with $x = 0, 1, 2$. The loss is the mean squared error. What are its second derivatives $L_{ww}$, $L_{wb}$ and $L_{bb}$?", fields: [{ label: "$L_{ww}$", answer: 3.3333 }, { label: "$L_{wb}$", answer: 2 }, { label: "$L_{bb}$", answer: 2 }], by: "[10/3, 2, 2]", hint: "The slopes are $\\frac{2}{3}\\sum e_i x_i$ and $\\frac{2}{3}\\sum e_i$, with $e_i = w x_i + b - y_i$.", steps: ["By $w$ twice: $\\frac{2}{3}\\sum x_i^2 = \\frac{2}{3} \\cdot 5 \\approx 3.33$.", "Mixed: $\\frac{2}{3}\\sum x_i = \\frac{2}{3} \\cdot 3 = 2$. By $b$ twice: $\\frac{2}{3} \\cdot 3 = 2$.", "The $y_i$ don’t appear at all. The determinant is $\\frac{20}{3} - 4 > 0$, so it is a bowl for any three values."], slips: [
      s([5, 3, 3], "[5, 3, 3]", "These are the sums. The factor $\\frac{2}{n} = \\frac{2}{3}$ is missing."),
      s([1.667, 1, 1], "[5/3, 1, 1]", "You left out the 2 from the square."),
      s([10, 6, 6], "[10, 6, 6]", "You left out the mean. Divide by the 3 points."),
    ] },
    { id: "ca-dp-flow", title: "Points that spread out", level: "Really hard", ask: "A model moves points along the field $F(x, y) = (2x, -0.5y)$. While a point moves, the logarithm of its probability density changes by $-\\operatorname{div} F$ in each second. What is the divergence? And what is the logarithm after 2 seconds if it starts at −1?", fields: [{ label: "Divergence", answer: 1.5 }, { label: "Logarithm", answer: -4 }], by: "[1.5, -4]", hint: "The divergence is the same everywhere, so multiply it by the time.", steps: ["The divergence: $2 - 0.5 = 1.5$.", "In 2 seconds, the logarithm changes by $-1.5 \\cdot 2 = -3$.", "$-1 - 3 = -4$. The points spread out, so each place becomes less likely."], slips: [
      s([1.5, 2], "[1.5, 2]", "The divergence is right. The rule has a minus: spreading out makes a place less likely."),
      s([2.5, -6], "[2.5, -6]", "The second slope is negative: $2 - 0.5$."),
      s([1.5, -2.5], "[1.5, -2.5]", "The divergence is right. You counted only one second."),
    ] },
    { id: "ca-dp-circle", title: "A game without an end", level: "Really hard", ask: "Two players share the number $xy$. In each step, both move at once with $\\eta = 0.1$: $x$ against its slope $y$, and $y$ along its slope $x$. They start at $(3, 4)$. Where are they after one step? And what is the square of their distance to $(0, 0)$, which was 25?", fields: [{ label: "$x$", answer: 2.6 }, { label: "$y$", answer: 4.3 }, { label: "Distance squared", answer: 25.25 }], by: "[2.6, 4.3, 2.6**2+4.3**2]", hint: "Both use the old numbers.", steps: ["$x = 3 - 0.1 \\cdot 4 = 2.6$ and $y = 4 + 0.1 \\cdot 3 = 4.3$.", "$2.6^2 + 4.3^2 = 6.76 + 18.49 = 25.25$.", "They circle around the goal, and each step takes them a bit further away."], slips: [
      s([3.4, 4.3, 30.05], "[3.4, 4.3, 3.4**2+4.3**2]", "The first player goes **against** the slope: $3 - 0.4$."),
      s([2.6, 3.7, 20.45], "[2.6, 3.7, 2.6**2+3.7**2]", "The second player goes **along** the slope, because this one wants a large number: $4 + 0.3$."),
      s([2.6, 4.26, 24.908], "[2.6, 4.26, 2.6**2+4.26**2]", "For $y$, you used the new $x$. Both move at once, from the old place."),
    ] },
    { id: "ca-dp-penalty", title: "Bend it into a bowl", level: "Really hard", ask: "At a saddle point, the Hessian has the eigenvalues −1 and 5. You add the penalty $\\lambda(w_1^2 + w_2^2)$ to the loss. Its Hessian is $2\\lambda$ times the identity matrix. How large must $\\lambda$ be at least so that no eigenvalue is negative? And what is the larger eigenvalue then?", fields: [{ label: "$\\lambda$", answer: 0.5 }, { label: "Larger eigenvalue", answer: 6 }], by: "[0.5, 6]", hint: "Adding a multiple of the identity matrix adds this number to each eigenvalue.", steps: ["Each eigenvalue grows by $2\\lambda$.", "$-1 + 2\\lambda = 0$ gives $\\lambda = 0.5$.", "The larger one becomes $5 + 1 = 6$. So a penalty can remove a saddle, and it also makes every direction a bit steeper."], slips: [
      s([1, 6], "[1, 6]", "The second one is right. The penalty adds $2\\lambda$, and not $\\lambda$, because of the square."),
      s([0.5, 5.5], "[0.5, 5.5]", "$\\lambda$ is right. The eigenvalue grows by $2\\lambda = 1$."),
      s([0.5, 5], "[0.5, 5]", "$\\lambda$ is right. The penalty lifts all eigenvalues, also the one that was already positive."),
    ] },
  ],
};
