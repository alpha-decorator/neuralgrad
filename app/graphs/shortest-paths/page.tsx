import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Field, Fixing, Helpers, Relax } from "@/components/graphs/paths";
import { askFigs, Endless, Estimate, Timeline, WhyFixed } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: Shortest paths", description: "Optional: Dijkstra, Bellman-Ford, A* and the longest path in a plan, each played by hand." };

export default function Page() {
  return (
    <Doc book="graphsDeep" at={1} lead="This lesson is optional. The crate lay at the Harbor, and Hari wants to go there at once, because the tea is getting warm. Esha counts lanes on the map: three are enough. Hari shakes his head. “Lanes don’t matter. Minutes do.” He takes a way with five lanes, and he is there first.">
      <Topic of={1} id="dijkstra">
        <P>{"With minutes on the lanes, breadth-first search isn’t enough any more, because it only counts edges. You could try all ways, but in a large town, there are more ways than atoms in the universe. In 1956, Edsger Dijkstra needed about twenty minutes in a café to find something better. He told this story himself."}</P>
        <Fixing />
        <h3>Dijkstra’s algorithm</h3>
        <Steps of={[["Start","The start gets the distance 0, and all others ∞."],["Fix","Take the open node with the **smallest** distance. From now on, it is fixed."],["Improve","For each open neighbor, test whether the way over the new node is shorter. If so, write down the smaller number, and where it came from."],["Repeat","Go on until the goal is fixed."]]} />
        <Eq of={"d(v) \\leftarrow \\min \\big( d(v), \\; d(u) + w(u, v) \\big)"} where={[["$d(v)$","The best distance to v that is known so far."],["$u$","The node that has just been fixed."],["$w(u, v)$","The weight of the edge from u to v."],["$\\leftarrow$","“is replaced by”."]]} />
        <Steps of={[["First D, then M","D is 0. M gets 3, S gets 5 and L gets 8. The smallest is M: fixed at 3."],["From M","S: $3 + 1 = 4$ is better than 5. L: $3 + 4 = 7$ is better than 8. P: 10. B: 13."],["Then S","Fixed at 4. P: $4 + 4 = 8$ is better than 10. And so on, until H is fixed at 13."]]} />
        <h3>Why it is right</h3>
        <WhyFixed />
        <P>{"The smallest open number can’t improve, because each detour goes over another open node, and that one is already at least as far away. This argument needs one condition: **no weight is negative**. Otherwise a detour could win time back."}</P>
        <P>{"To read off the way itself, start at the goal and follow the notes backward: H came from B, B from P, P from S, S from M and M from D."}</P>
        <Note is="Common mistake"><P>{"Fixing a node as soon as it has a number. S had 5 first, and that wasn’t its last word. Only the smallest open one is safe."}</P></Note>
        <Note is="Good practice"><P>{"Keep the open nodes in a **priority queue**, which always gives you the smallest one quickly. In Python, it is `heapq`: `heappush(q, (distance, node))` adds a pair, and `heappop(q)` takes out the one with the smallest distance. If a number gets better, add the node again with the new number. The old pair stays in the queue, so skip a node that is fixed already."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["shortest-paths/dijkstra"]} figs={askFigs(exercises["shortest-paths/dijkstra"])} />
        <Terms of="shortest-paths/dijkstra" />
      </Topic>

      <Topic of={1} id="bellman-ford">
        <P>{"On one lane, the cart brings back empty bottles, and each round trip earns money there. So the cost of this lane is **below** zero. Dijkstra’s promise breaks: a way that looks expensive can become cheap later on."}</P>
        <P>{"Here is another idea. Don’t fix anything. Improve, wherever something can be improved, until nothing changes any more:"}</P>
        <Relax />
        <h3>Bellman-Ford algorithm</h3>
        <P>{"Testing an edge and improving its target is called **relaxing** the edge. If you do it for all edges, again and again, you have the algorithm of Richard Bellman and Lester Ford:"}</P>
        <Steps of={[["Start","The start gets 0, all others ∞."],["One round","Relax every edge once, in any order."],["Repeat","Do $n - 1$ rounds. You may stop earlier if nothing has changed in a round."],["Test","Do one more round. If something still improves, there is a negative cycle."]]} />
        <P>{"Why $n - 1$ rounds? A path without a cycle has at most $n - 1$ edges. After the first round, all shortest paths with one edge are right, after the second one those with two edges, and so on."}</P>
        <P>{"What would Dijkstra have done here? A has 4 and B has 5. So Dijkstra fixes A at 4, too early: over B, it costs only $5 - 3 = 2$. In the end, it would say that T costs 9, and not 7."}</P>
        <h3>Negative cycles</h3>
        <Endless />
        <Facts head={["","Dijkstra","Bellman-Ford"]} rows={[["Negative weights","not allowed","allowed"],["Finds negative cycles","no","yes"],["Work","little: each node is fixed once","more: up to $n - 1$ times all edges"]]} />
        <Note is="In machine learning"><P>{"The same rule carries reinforcement learning, where a program learns by trying. “The value of a place is the best of: reward for the next step, plus the value of the place where it leads.” This is the **Bellman equation**, and it is improved in rounds until nothing changes any more."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["shortest-paths/bellman-ford"]} figs={askFigs(exercises["shortest-paths/bellman-ford"])} />
        <Terms of="shortest-paths/bellman-ford" />
      </Topic>

      <Topic of={1} id="a-star">
        <P>{"Dijkstra’s search spreads in all directions. If the goal lies in the east, it searches the west just as carefully. Hari would never do that: he knows roughly where the Harbor is. Can you give an algorithm this feeling?"}</P>
        <Field />
        <h3>A* search</h3>
        <P>{"A* (read “A star”) sorts the open nodes by another number. It isn’t enough to ask how far a node is from the start. It also estimates how far it still is to the goal:"}</P>
        <Eq of={"f(n) = g(n) + h(n)"} where={[["$g(n)$","The length of the way from the start to n. It is known."],["$h(n)$","The **heuristic**: an estimate of the way from n to the goal."],["$f(n)$","The estimated length of the whole way, if it goes over n. The smallest f is next."]]} />
        <Estimate />
        <h3>Two estimates for a map</h3>
        <Eq of={["h_{\\text{streets}} = |x_n - x_g| + |y_n - y_g|","h_{\\text{line}} = \\sqrt{(x_n - x_g)^2 + (y_n - y_g)^2}"]} where={[["$(x_n, y_n)$","The position of n."],["$(x_g, y_g)$","The position of the goal."]]} />
        <P>{"The first one is called the **Manhattan distance**, because in Manhattan, you walk along the blocks. It fits if there are only four directions. The second one is the straight line, and it fits if you can go in every direction."}</P>
        <h3>When is the way still the shortest?</h3>
        <Points of={[["The estimate is never too large","Then A* finds a shortest way for certain. Such a heuristic is called **admissible**."],["h = 0 everywhere","Then A* knows nothing, and it is Dijkstra’s algorithm."],["The estimate is too large","A* gets faster, but it may miss the shortest way."]]} />
        <P>{"If a node can be reached again on a better way, A* has to look at it again. With the two estimates above, this never happens, as long as the weights are the real lengths of the streets."}</P>
        <Note is="In machine learning"><P>{"A language model that writes a text also looks for a good path: each word is a step, and a probability is its weight. There is no good and safe estimate for the rest of the sentence. So one usually keeps only the few best beginnings, and gives up the guarantee. This is called **beam search**."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["shortest-paths/a-star"]} figs={askFigs(exercises["shortest-paths/a-star"])} />
        <Terms of="shortest-paths/a-star" />
      </Topic>

      <Topic of={1} id="longest">
        <P>{"Back to the morning plan. Each task now has a time in minutes. If enough people help, tasks can run side by side. When can the cart leave? Here, nobody asks for the shortest way. The cart has to wait for the **last** task."}</P>
        <Helpers />
        <h3>Critical path</h3>
        <Timeline />
        <P>{"The longest path through a plan is called the **critical path**. A delay on it delays everything. All other tasks have some time to spare, their **slack**."}</P>
        <h3>How to find it</h3>
        <P>{"Go through the tasks in topological order. Then everything that you need is always finished already:"}</P>
        <Eq of={"\\text{end}(v) = t(v) + \\max_{u \\to v} \\, \\text{end}(u)"} where={[["$\\text{end}(v)$","The earliest moment at which the task v is done."],["$t(v)$","How long v takes."],["$\\max_{u \\to v}$","The largest value over all tasks u with an arrow to v. If there are none, take 0."]]} />
        <Steps of={[["Brew and Cool","$15$, and then $15 + 40 = 55$."],["Fill","Wash is done at 45, and Cool at 55. The larger one counts: $55 + 25 = 80$."],["Label and Pack","$80 + 10 = 90$, and $90 + 15 = 105$."],["Go","Charge is done at 60, and Pack at 105. So the cart leaves after 105 minutes."]]} />
        <h3>Why only in a DAG?</h3>
        <P>{"In a graph with cycles, the longest path is a very hard problem: nobody knows a fast method that always works. In a DAG, one pass is enough, because a topological order exists. This way of working, with small results that are used again, is called **dynamic programming**."}</P>
        <Note is="Common mistake"><P>{"Speeding up the longest task instead of the critical path. Charging takes 60 minutes, longer than anything else. But it has 45 minutes to spare, so a faster charger saves nothing."}</P></Note>
        <Note is="In machine learning"><P>{"If training is slow, the same question helps: which chain of steps decides the time? Often it isn’t the calculation, but loading the data. Then a faster graphics card doesn’t help at all."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["shortest-paths/longest"]} figs={askFigs(exercises["shortest-paths/longest"])} />
        <Terms of="shortest-paths/longest" />
      </Topic>

      <Topic of={1} id="check">
        <P>{"Nine exercises. Keep a small table with the best number for each node, and cross out what gets better."}</P>
        <Sums of={exercises["shortest-paths/check"]} figs={askFigs(exercises["shortest-paths/check"])} />
      </Topic>
    </Doc>
  );
}
