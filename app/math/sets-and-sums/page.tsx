import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Overlap, SumSteps } from "@/components/math/sets-and-sums";
import { LeftOver } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";

export const metadata: Metadata = { title: "Basic math: Sets and sums", description: "Are the customers of a new stand really new? And how do you write a year of sales in one line?" };

export default function Page() {
  return (
    <Doc book="math" at={1} lead="From 30 cups a day, the new stand pays. But the owner has a doubt. “Many people buy at the Station in the morning and at the Market in the afternoon. If they only change their stand, I gain nothing.” So you need to know how many different customers there are. After that, you add up a month without filling a page.">
      <Topic of={1} id="sets">
        <p>Regular customers have a card with a number. Yesterday, the scanner at the Station wrote down 3, 1, 3, 5, 2, 3. That is six scans. How many customers were there? Card 3 came three times, and it is still one person. For this question, neither the order nor the repeats matter.</p>
        <h3>Set</h3>
        <P>{"A **set** is a collection of different things. You write it in braces: $S = \\{1, 2, 3, 5\\}$. The things in it are its **elements**. Two rules follow from the idea:"}</P>
        <Points of={[["Repeats don’t count","$\\{3, 1, 3, 5, 2, 3\\}$ is the same set as $\\{1, 2, 3, 5\\}$. The number of elements, its **size**, is $|S| = 4$."],["Order doesn’t count","$\\{5, 1\\}$ and $\\{1, 5\\}$ are the same set."]]} />
        <P>{"In Python, `len({3, 1, 3, 5, 2, 3})` gives 4 as well."}</P>
        <h3>Element and subset</h3>
        <Facts head={["Notation","Meaning"]} rows={[["$3 \\in S$","3 is an element of $S$. Card 3 was there."],["$4 \\notin S$","4 is not an element of $S$."],["$\\{1, 3\\} \\subseteq S$","$\\{1, 3\\}$ is a **subset**: each of its elements is in $S$ too."],["$\\emptyset$","The **empty set**, with no elements. Its size is 0."]]} />
        <h3>Difference and complement</h3>
        <P>{"$S \\setminus T$ is the **difference**: everything in $S$ that is not in $T$. With $T = \\{3, 9\\}$, $S \\setminus T = \\{1, 2, 5\\}$. If all cards run from 1 to 10, then the cards that are not in $S$ are its **complement**, here $\\{4, 6, 7, 8, 9, 10\\}$."}</P>
        <LeftOver />
        <h3>Sets of numbers</h3>
        <P>{"$\\mathbb{R}$ is the set of all real numbers, the whole number line. $\\mathbb{R}^3$ is the set of all lists of 3 numbers. So $x \\in \\mathbb{R}^3$ is a short way to say “$x$ is a list of 3 numbers”."}</P>
        <Note is="Common mistake"><P>{"$\\in$ is for one element, and $\\subseteq$ is for a set. $2 \\in S$ is right, and so is $\\{2\\} \\subseteq S$. But $2 \\subseteq S$ makes no sense, because 2 is a card and not a set of cards."}</P></Note>
        <Note is="In machine learning"><P>{"Papers write “$x \\in \\mathbb{R}^{20}$” for one row of a table with 20 numeric columns. You can read it now."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sets-and-sums/sets"]} />
        <Terms of="sets-and-sums/sets" />
      </Topic>

      <Topic of={1} id="overlap">
        <p>Over a whole week, the Station saw 30 different cards, and the Market 20. “Fifty regulars,” says the owner. But the card list of the whole business has only 38 numbers for these two stands. Where are the other 12?</p>
        <Overlap />
        <h3>Union and intersection</h3>
        <Facts head={["Notation","Meaning"]} rows={[["$A \\cup B$, the **union**","Everything in $A$, in $B$, or in both. At least one of the two."],["$A \\cap B$, the **intersection**","Only what is in $A$ and in $B$ at the same time."]]} />
        <P>{"With $A = \\{1, 2, 3, 5\\}$ and $B = \\{3, 5, 8\\}$, the union is $\\{1, 2, 3, 5, 8\\}$ and the intersection $\\{3, 5\\}$. If the intersection is empty, the sets are called **disjoint**."}</P>
        <h3>The size of a union</h3>
        <Eq of={"|A \\cup B| = |A| + |B| - |A \\cap B|"} where={[["$|A|, |B|$","The sizes of the two sets, here 30 and 20."],["$|A \\cap B|$","The number of elements in both, here 12."],["$|A \\cup B|$","The number of different elements together, here 38."]]} />
        <P>{"If you know three of these numbers, you can work out the fourth: $30 + 20 - 38 = 12$."}</P>
        <h3>How similar are two sets?</h3>
        <P>{"The **Jaccard similarity** divides what two sets share by everything they have together."}</P>
        <Eq of={"J(A, B) = \\frac{|A \\cap B|}{|A \\cup B|}"} where={[["$J(A, B)$","A number from 0 (nothing in common) to 1 (the same set)."]]} />
        <P>{"For the two stands it is $\\frac{12}{38} \\approx 0.32$. About a third of all these customers know both."}</P>
        <Note is="Common mistake"><P>{"In everyday language, “tea and coffee drinkers” often means both groups together. In mathematics, that group is the **or**: the union. “And” is the overlap."}</P></Note>
        <Note is="In machine learning"><p>The data for learning and the data for testing must be disjoint. If a row is in both, the model has seen the question before the exam. This is called data leakage. The Jaccard similarity returns as IoU, which measures how well a predicted box in a photo covers the real one.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sets-and-sums/overlap"]} />
        <Terms of="sets-and-sums/overlap" />
      </Topic>

      <Topic of={1} id="sigma">
        <P>{"Two thirds of these customers go to only one stand, the one that is close to them. That speaks for a stand in a new place, and the owner is satisfied. Next, the cups. The Station’s first days were $40 + 55 + 50 + 65 + 90 + 80 + 60 + 30$. That is still short. For a year, you would write 365 numbers. Mathematics has one sign for “add up all of these”."}</P>
        <h3>Sigma notation</h3>
        <P>{"First, give the days numbers: $x_1 = 40$, $x_2 = 55$, and so on up to $x_8 = 30$. The small number is the **index**. Now the sum of the first three days is:"}</P>
        <Eq of={["\\sum_{i=1}^{3} x_i = x_1 + x_2 + x_3", "= 40 + 55 + 50 = 145"]} where={[["$\\sum$","The Greek letter sigma, an S for “sum”."],["$i$","The index, a counter that goes up by 1 each time."],["$1$ and $3$","The lower and the upper limit, the first and the last value of $i$."],["$x_i$","What is added in each round."]]} />
        <p>Euler used this sign for sums in a book of 1755, and it has stayed.</p>
        <SumSteps />
        <h3>Any expression can be added</h3>
        <P>{"What stands after the sigma is worked out again for each $i$, and then everything is added:"}</P>
        <P>{"$\\sum_{i=1}^{3} (2i + 1) = 3 + 5 + 7 = 15$"}</P>
        <Steps of={[["Write down the values of $i$","1, 2, 3"],["Put each into the expression","$2 \\cdot 1 + 1 = 3$, then 5, then 7"],["Add the results","$3 + 5 + 7 = 15$"]]} />
        <h3>Sigma as a loop</h3>
        <P>{"If you know Python, you know sigma already. It is a `for` loop with a running total: `sum(2*i + 1 for i in range(1, 4))`. Be careful with the end. `range(1, 4)` stops before 4, but $\\sum_{i=1}^{3}$ includes its upper limit."}</P>
        <h3>The same with multiplication</h3>
        <P>{"A capital pi multiplies instead: $\\prod_{i=1}^{3} (i + 1) = 2 \\cdot 3 \\cdot 4 = 24$. You will meet it in probability."}</P>
        <Note is="Common mistake"><P>{"From $i = 3$ to $7$, there are 5 terms: 3, 4, 5, 6, 7. The number on top is where you stop, and not how many terms there are."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sets-and-sums/sigma"]} />
        <Terms of="sets-and-sums/sigma" />
      </Topic>

      <Topic of={1} id="mean">
        <p>The owner looks at the eight days. “470 cups in total. But what is a normal day?” The sum alone doesn’t say it. You have to share it out over the days.</p>
        <h3>Mean</h3>
        <Eq of={"\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i"} where={[["$\\bar{x}$","The mean, read “x bar”."],["$n$","The number of values, here 8."],["$\\sum_{i=1}^{n} x_i$","All the values added, here 470."]]} />
        <P>{"So $\\bar{x} = \\frac{470}{8} = 58.75$ cups."}</P>
        <h3>Rules for sums</h3>
        <P>{"A sum is a long addition, so you may change its order, and you may take out a common factor. The examples use $x = (1, 2, 3)$ and $y = (4, 5, 6)$."}</P>
        <Facts head={["Rule","Example"]} rows={[["$\\sum c\\,x_i = c \\sum x_i$","$10 + 20 + 30 = 10 \\cdot 6 = 60$"],["$\\sum (x_i + y_i) = \\sum x_i + \\sum y_i$","$5 + 7 + 9 = 6 + 15 = 21$"],["$\\sum_{i=1}^{n} c = n \\cdot c$","$5 + 5 + 5 = 3 \\cdot 5 = 15$"]]} />
        <h3>What does not work</h3>
        <Facts head={["Not equal","Example"]} rows={[["$\\sum x_i^2$ and $\\left(\\sum x_i\\right)^2$","$1 + 4 + 9 = 14$, but $6^2 = 36$"],["$\\sum x_i y_i$ and $\\sum x_i \\cdot \\sum y_i$","$4 + 10 + 18 = 32$, but $6 \\cdot 15 = 90$"]]} />
        <p>The first is “everything is additive” from the lesson on functions: squaring a sum isn’t the same as adding squares.</p>
        <h3>Mean squared error</h3>
        <p>Suppose you predicted 50, 60 and 70 cups for three days, and the stand sold 52, 56 and 74. How wrong were you? The differences are 2, −4 and 4. Added up, they make only 2, because misses in both directions cancel out. So square them first:</p>
        <Eq of={"\\text{MSE} = \\frac{1}{n} \\sum_{i=1}^{n} (y_i - \\hat{y}_i)^2"} where={[["$y_i$","The true value of day $i$."],["$\\hat{y}_i$","The predicted value, read “y hat”."],["$n$","The number of days."]]} />
        <P>{"Here it is $\\frac{1}{3}(4 + 16 + 16) = 12$."}</P>
        <Note is="In machine learning"><P>{"Linear regression is trained by making exactly this number small. And each neuron of a network works out a sum too: $\\sum w_i x_i$, where each input $x_i$ is multiplied by its weight $w_i$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sets-and-sums/mean"]} />
        <Terms of="sets-and-sums/mean" />
      </Topic>

      <Topic of={1} id="check">
        <p>Sets tell you who is counted, and sums tell you how much there is. The exercises mix both, from an ordinary bill to the errors of a forecast.</p>
        <Sums of={exercises["sets-and-sums/check"]} />
      </Topic>
    </Doc>
  );
}
