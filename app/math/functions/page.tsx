import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Terms } from "@/components/Text";
import { Growth, ParkLine, SlideRule } from "@/components/math/functions";
import { OneOutput, Shapes } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";

export const metadata: Metadata = { title: "Basic math: Functions", description: "A fourth tea stand would cost 300 rupees a day. Find out when it pays." };

export default function Page() {
  return (
    <Doc book="math" at={0} lead="The owner of the tea business has three stands: at the Station, at the Market and in the Park. The city offers spots for a fourth one, for 300 rupees a day. “Will it pay?” the owner asks. You can’t know the future, but you can write down how the money depends on the cups. (The business and its numbers are made up.)">
      <Topic of={0} id="what">
        <p>The three stands share one price list. Tea costs 15 rupees, masala chai 20 and coffee 25. You name a drink, and the list gives you a price. Ask ten times for tea, and you hear 15 ten times. Without that promise, nobody could plan anything.</p>
        <p>The new stand needs a second rule of this kind. The spot costs 300 rupees a day, and the ingredients for one cup of tea cost 5. You name the number of cups, and the rule gives you the costs of the day.</p>
        <h3>Function</h3>
        <P>{"A **function** is a rule that gives exactly one output for each input. The price list is one, although it has no formula. The daily costs are one too, and here a formula is shorter than a list:"}</P>
        <Eq of={"f(x) = 300 + 5x"} where={[["$f$","The name of the function, here the costs of one day in rupees."],["$x$","The input, the number of cups."],["$f(x)$","The output for that input. Read it as “f of x”. It doesn’t mean $f$ times $x$."]]} />
        <h3>Function notation</h3>
        <P>{"$f(40)$ means: put 40 in place of every $x$. So $f(40) = 300 + 5 \\cdot 40 = 500$. The input can also be a longer expression: $f(x + 1) = 300 + 5(x + 1) = 305 + 5x$. One more cup costs 5 more."}</P>
        <h3>What counts as a function</h3>
        <Facts head={["Rule","Is it a function?"]} rows={[["Drink → price, as a list","Yes. It needs no formula."],["Any number of cups → rent of 300","Yes. All inputs may share one output."],["Parcel weight → postage, which jumps at certain weights","Yes. The graph may have steps."],["Price → drink, if two drinks cost the same","No. One input would have two outputs."]]} />
        <OneOutput />
        <h3>Graph of a function</h3>
        <P>{"Go right to the input $x$, then up to the output $f(x)$, and draw a dot. All the dots together are the **graph**. Above each $x$ there is at most one dot, because each input has only one output."}</P>
        <h3>One function after another</h3>
        <P>{"The output of one function can be the input of the next. First $f$ takes 10 rupees off a bill, then $g$ halves what is left. For 60 rupees, $f(60) = 50$ and $g(50) = 25$. This is written $g(f(60)) = 25$, and the inner function goes first."}</P>
        <Note is="Common mistake"><P>{"Two days with 10 and 20 cups cost $f(10) + f(20) = 350 + 400 = 750$. One day with 30 cups costs $f(30) = 450$. So $f(10 + 20)$ is not $f(10) + f(20)$: on two days, you pay the rent twice. Let us call this error “**everything is additive**”. It will return in several lessons. The cure is always the same: test the rule with small numbers."}</P></Note>
        <Note is="In machine learning"><p>A trained model is a function. The input is what you know, such as the weather and the weekday, and the output is a prediction. A neural network is many functions, one after another.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["functions/what"]} />
        <Terms of="functions/what" />
      </Topic>

      <Topic of={0} id="types">
        <p>Nobody has ever written down what the Park costs. You find only three notes: a day with 20 cups cost 300 rupees, one with 60 cups cost 540, and one with 100 cups cost 780. Is there one rule behind all three?</p>
        <ParkLine />
        <h3>Linear function</h3>
        <P>{"A **linear function** adds the same amount for each step to the right. Its graph is a straight line."}</P>
        <Eq of={"f(x) = m x + b"} where={[["$m$","The slope, how much the output changes when $x$ grows by 1."],["$b$","The intercept, the output at $x = 0$."]]} />
        <h3>Slope</h3>
        <P>{"You don’t have to try. Two points are enough to work out the **slope**: divide the way up by the way to the right."}</P>
        <Eq of={"m = \\frac{y_2 - y_1}{x_2 - x_1}"} where={[["$(x_1, y_1)$","The first point, here $(20, 300)$."],["$(x_2, y_2)$","The second point, here $(60, 540)$."]]} />
        <P>{"So $m = \\frac{540 - 300}{60 - 20} = \\frac{240}{40} = 6$. For the intercept, go back from the first point: 20 cups cost $20 \\cdot 6 = 120$, and $300 - 120 = 180$ is left. A positive slope climbs, a negative one falls, and a slope of 0 is flat."}</P>
        <h3>Other shapes</h3>
        <Facts head={["Type","How it behaves"]} rows={[["Constant, $f(x) = 300$","Always the same. A flat line."],["Linear, $f(x) = 6x + 180$","Adds the same amount each time."],["Quadratic, $f(x) = x^2$","1, 4, 9, 16: the steps grow by themselves. A curve with one turning point, called a parabola."],["Polynomial, $f(x) = 2x^3 - x + 4$","Powers of $x$, multiplied by numbers and added. It can turn several times."],["Step function","Flat, then a jump. If one cart holds 50 cups, then 51 cups need 2 carts."],["Exponential, $f(x) = 2^x$","Multiplies by the same factor each time. That is the next topic."]]} />
        <Shapes />
        <Note is="Common mistake"><P>{"The slope is not $\\frac{y}{x}$. In the Park, 20 cups cost 300 rupees, and $\\frac{300}{20} = 15$. That is the cost per cup with the rent spread over it. Only the difference between two days tells you what one more cup costs."}</P></Note>
        <Note is="In machine learning"><P>{"Linear regression looks for exactly this line. There, the slope is called the weight, $w$, and the intercept the bias, $b$. The function ReLU, used in many networks, has two pieces: it is 0 for negative inputs and $x$ for the others."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["functions/types"]} />
        <Terms of="functions/types" />
      </Topic>

      <Topic of={0} id="powers">
        <p>The costs are clear. Now the customers. Suppose the new stand begins with 40 cups a day, and two friends of the owner have a plan for more. The first hands out flyers: 20 more cups every week. The second counts on people who tell others: every week, 1.2 times as many cups as the week before. After one week, the flyers are ahead, with 60 cups against 48.</p>
        <Growth />
        <h3>Exponential function</h3>
        <Eq of={"f(n) = a \\cdot b^n"} where={[["$a$","The starting value, here 40 cups."],["$b$","The **base**, the factor for each step, here 1.2."],["$n$","The **exponent**, the number of steps, here weeks."]]} />
        <P>{"After two weeks: $40 \\cdot 1.2^2 = 40 \\cdot 1.44 = 57.6$ cups. If $b$ is above 1, it grows. If $b$ is between 0 and 1, it shrinks toward 0."}</P>
        <h3>Exponent rules</h3>
        <P>{"An exponent counts how often a factor appears. $2^3 = 2 \\cdot 2 \\cdot 2 = 8$, and not $2 \\cdot 3$. All the rules follow from counting factors."}</P>
        <Facts head={["Rule","Example"]} rows={[["$b^m \\cdot b^n = b^{m+n}$","$2^3 \\cdot 2^2 = 8 \\cdot 4 = 32 = 2^5$"],["$\\frac{b^m}{b^n} = b^{m-n}$","$\\frac{2^5}{2^2} = \\frac{32}{4} = 8 = 2^3$"],["$(b^m)^n = b^{m \\cdot n}$","$(2^3)^2 = 8^2 = 64 = 2^6$"],["$b^0 = 1$","$2^0 = 1$"],["$b^{-n} = \\frac{1}{b^n}$","$2^{-3} = \\frac{1}{8}$"]]} />
        <P>{"Why is $2^0$ equal to 1, and not 0? Walk down: $2^3 = 8$, $2^2 = 4$, $2^1 = 2$. Each step halves, so the next one is 1, and then come $\\frac{1}{2}$ and $\\frac{1}{4}$. In week 0 nothing has been multiplied yet, and the stand sells $40 \\cdot 1 = 40$ cups."}</P>
        <h3>The number e</h3>
        <P>{"One base appears everywhere. Put 1 rupee into a bank that pays 100% a year. Paid once, it becomes 2 rupees. Paid in two halves, it becomes $1.5^2 = 2.25$, because the second half also counts the first. Paid monthly, it is about 2.61, and daily about 2.71. It doesn’t grow forever. It settles at $e \\approx 2.718$, the base of growth that happens at every moment."}</P>
        <Note is="In machine learning"><P>{"The sigmoid, $\\frac{1}{1 + e^{-z}}$, turns any score $z$ into a number between 0 and 1. For $z = 0$ it gives $\\frac{1}{1 + 1} = 0.5$, because $e^0 = 1$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["functions/powers"]} />
        <Terms of="functions/powers" />
      </Topic>

      <Topic of={0} id="logs">
        <P>{"The owner turns the question around. “I don’t want to know how many cups we sell in week 10. I want to know **when** we reach my number.” Suppose the cups double every month, from 40 to 80, 160 and 320. When are there 320? That is 8 times as many as at the start, and $2 \\cdot 2 \\cdot 2 = 8$. So it takes 3 months."}</P>
        <h3>Logarithm</h3>
        <P>{"You looked for an exponent. The **logarithm** is the name of that answer."}</P>
        <Eq of={"\\log_b y = x \\quad \\text{means} \\quad b^x = y"} where={[["$b$","The base, the factor of each step, here 2."],["$y$","The number that you want to reach, here 8."],["$x$","How many times you multiply by $b$ to get there, here 3."]]} />
        <P>{"So $\\log_2 8 = 3$. Read it as a question: “2 to which power is 8?”"}</P>
        <Facts head={["Question","Answer"]} rows={[["$\\log_{10} 1000$","3, because $10^3 = 1000$"],["$\\log_{10} 1$","0, because $10^0 = 1$"],["$\\log_{10} 0.1$","−1, because $10^{-1} = 0.1$"],["$\\log_{10} 0$","Doesn’t exist. No power of 10 is 0."]]} />
        <h3>Multiplying by adding</h3>
        <p>Before pocket calculators, people multiplied by sliding two rulers along each other. The marks on these rulers stand at their logarithms, so the way from 1 to 10 is as long as the way from 10 to 100.</p>
        <SlideRule />
        <h3>Logarithm rules</h3>
        <Facts head={["Rule","Example with base 2"]} rows={[["$\\log(u \\cdot v) = \\log u + \\log v$","$\\log_2 (4 \\cdot 8) = 2 + 3 = 5$"],["$\\log \\frac{u}{v} = \\log u - \\log v$","$\\log_2 \\frac{8}{4} = 3 - 2 = 1$"],["$\\log(u^n) = n \\cdot \\log u$","$\\log_2 (8^2) = 2 \\cdot 3 = 6$"]]} />
        <P>{"The multiplication is **inside** the logarithm, and the addition is outside. The last rule finds exponents that aren’t whole numbers. When does $1.2^x$ reach 2? Take the logarithm of both sides: $x \\cdot \\ln 1.2 = \\ln 2$, so $x = \\frac{0.693}{0.182} \\approx 3.8$ weeks. Here $\\ln$ is the **natural logarithm**, the one with base $e$. Any base gives the same $x$."}</P>
        <Note is="Common mistake"><P>{"$\\log(u + v)$ is not $\\log u + \\log v$. That is “everything is additive” again. Test it: $\\log_{10}(10 + 10) = \\log_{10} 20 \\approx 1.3$, but $\\log_{10} 10 + \\log_{10} 10 = 2$."}</P></Note>
        <Note is="In machine learning"><P>{"If a model gives 100 right answers a probability of 0.9 each, their product is $0.9^{100} \\approx 0.0000266$. With more answers, a computer soon rounds such a product to 0. The logarithm turns it into a sum: $100 \\cdot \\ln 0.9 \\approx -10.5$. That is why losses are written with logarithms."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["functions/logs"]} />
        <Terms of="functions/logs" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"You can now answer the owner’s first question. Each cup of tea brings 15 rupees. The day costs $300 + 5x$. From which number of cups does the new stand pay, and when could it get there? The exercises begin easy and mix everything from this lesson, so first ask which kind of function you need."}</P>
        <Sums of={exercises["functions/check"]} />
      </Topic>
    </Doc>
  );
}
