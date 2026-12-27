import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { MenuTree, PickThree } from "@/components/math/counting";
import { exercises } from "@/lib/math-exercises";

export const metadata: Metadata = { title: "Basic math: Counting", description: "Five people want to work at the new stand. Count the teams without listing them all." };

export default function Page() {
  return (
    <Doc book="math" at={3} lead="The new stand has a place. Now it needs a menu and people. “How many different orders can there be?” asks the owner. “And five people want the job. How many teams could I make?” You could guess. Or you could learn to count without missing one, and without counting one twice.">
      <Topic of={3} id="rule">
        <p>The new stand will be small. It sells 2 drinks, tea and coffee, in 3 sizes: small, medium and large. How many different orders are there? Write them down, but with a system. Take tea and go through all the sizes. Then take coffee and do the same.</p>
        <h3>Listing with a system</h3>
        <Facts head={["Drink","Orders"]} rows={[["Tea","tea small, tea medium, tea large"],["Coffee","coffee small, coffee medium, coffee large"]]} />
        <P>{"Each drink has the same 3 sizes, so there are $2 \\cdot 3 = 6$ orders. Without a system, people often forget one or write one twice. With a system, you can see that the list is complete."}</P>
        <h3>Tree diagram</h3>
        <P>{"Now the customer also says “with sugar” or “without”. Each of the 6 orders splits into 2. Drawn as branches, the choices form a **tree**, and each path from left to right is one order."}</P>
        <MenuTree />
        <h3>Multiplication rule</h3>
        <p>If you make choices one after another, multiply the numbers of options.</p>
        <Eq of={"N = n_1 \\cdot n_2 \\cdot \\ldots \\cdot n_k"} where={[["$N$","The number of possible results."],["$n_1, n_2, \\ldots$","The number of options for each choice."],["$k$","How many choices you make."]]} />
        <P>{"If each choice has the same $n$ options, this becomes a power: $n^k$. On 5 days, one of 2 helpers opens the stand each day. That makes $2 \\cdot 2 \\cdot 2 \\cdot 2 \\cdot 2 = 2^5 = 32$ plans."}</P>
        <Note is="Common mistake"><P>{"Is it $2^5$ or $5^2$? Ask who makes the choice. Each **day** chooses a helper, so there are 5 choices with 2 options each, and the 2 is multiplied 5 times."}</P></Note>
        <Note is="In machine learning"><P>{"You try 4 learning rates and 3 sizes of a network, and test each pair 5 times. That makes $4 \\cdot 3 \\cdot 5 = 60$ trainings. And with 20 features, each one used or not, there are $2^{20} = 1{,}048{,}576$ possible selections. So nobody tries them all."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counting/rule"]} />
        <Terms of="counting/rule" />
      </Topic>

      <Topic of={3} id="order">
        <p>Dev, Esha, Farid, Gita and Hari want to work at the new stand. Suppose there are three different jobs: one person opens in the morning, one serves, and one closes in the evening. Nobody can have two jobs. How many ways are there to give them out?</p>
        <h3>When the options run out</h3>
        <p>Go through the jobs one by one, and multiply as before. But each person can be chosen only once, so the options become fewer:</p>
        <Steps of={[["Opening","5 people to choose from"],["Serving","4 are left"],["Closing","3 are left"]]} />
        <P>{"That makes $5 \\cdot 4 \\cdot 3 = 60$ ways. Each of them is a **permutation**: a choice in which the order matters. “Dev opens and Esha serves” is another plan than “Esha opens and Dev serves”."}</P>
        <h3>Factorial</h3>
        <P>{"If all five stand in a row, you go on to the end: $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 120$. This product is written $5!$ and is called 5 **factorial**."}</P>
        <Facts head={["Factorial","Value"]} rows={[["$3!$","6"],["$4!$","24"],["$5!$","120"],["$10!$","3,628,800"]]} />
        <P>{"And $0! = 1$. There is exactly one way to arrange nobody: an empty row."}</P>
        <h3>The formula for permutations</h3>
        <Eq of={"P(n, k) = \\frac{n!}{(n - k)!}"} where={[["$n$","How many you can choose from, here 5."],["$k$","How many you choose, here 3."],["$(n - k)!$","The part of the product that you don’t need, here $2! = 2 \\cdot 1$."]]} />
        <P>{"$\\frac{5!}{2!} = \\frac{120}{2} = 60$. The formula only cuts off the end of $5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1$. If you remember “5, then 4, then 3”, you don’t need it."}</P>
        <Note is="Common mistake"><P>{"$5 \\cdot 5 \\cdot 5 = 125$ would let one person do several jobs. Before you count, ask: can the same one be chosen again?"}</P></Note>
        <Note is="In machine learning"><P>{"Before each round of training, the rows are shuffled. For only 10 rows, there are already $10!$ orders, more than three and a half million."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counting/order"]} />
        <Terms of="counting/order" />
      </Topic>

      <Topic of={3} id="groups">
        <p>The owner changes the plan. All three do the same work, so there is only one question: who is in the team? Dev, Esha and Farid are the same team as Farid, Dev and Esha. Are there still 60 possibilities?</p>
        <PickThree />
        <h3>Combination</h3>
        <P>{"A choice in which the order doesn’t matter is a **combination**. Count as if the order mattered. Then divide by the number of orders that each group has:"}</P>
        <Eq of={"\\binom{n}{k} = \\frac{n!}{k! \\, (n - k)!}"} where={[["$\\binom{n}{k}$","Read “n choose k”, the number of groups."],["$n$","How many you can choose from, here 5."],["$k$","The size of the group, here 3."],["$k!$","In how many orders one group can stand, here 6."]]} />
        <P>{"By hand, it is shorter: $\\frac{5 \\cdot 4 \\cdot 3}{3 \\cdot 2 \\cdot 1} = \\frac{60}{6} = 10$."}</P>
        <h3>One question decides</h3>
        <p>Swap two of the chosen ones. Is the result a new one?</p>
        <Facts head={["Situation","Swap two"]} rows={[["Opening, serving, closing","A new plan. Permutation: 60."],["A team of three equal helpers","The same team. Combination: 10."],["The digits of a code","A new code. The order matters."],["Two drinks on one tray","The same tray. The order doesn’t matter."]]} />
        <h3>Pairs</h3>
        <P>{"The most common case is two out of $n$: $\\binom{n}{2} = \\frac{n(n-1)}{2}$. Among 5 people, there are $\\frac{5 \\cdot 4}{2} = 10$ pairs."}</P>
        <Note is="Common mistake"><P>{"Many people stop at $5 \\cdot 4 \\cdot 3$, even when the order doesn’t matter. Test it with small numbers: 2 out of Dev, Esha and Farid are 3 pairs, and not $3 \\cdot 2 = 6$."}</P></Note>
        <Note is="In machine learning"><P>{"A table with 20 columns has $\\frac{20 \\cdot 19}{2} = 190$ pairs of columns to compare. And in probability, $\\binom{n}{k}$ counts in how many ways $k$ of $n$ customers can say yes."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["counting/groups"]} />
        <Terms of="counting/groups" />
      </Topic>

      <Topic of={3} id="check">
        <p>Before you calculate, ask two questions each time: can the same one be chosen again? And does the order matter?</p>
        <Sums of={exercises["counting/check"]} />
      </Topic>
    </Doc>
  );
}
