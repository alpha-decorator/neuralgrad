import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Cables, Cheapest, Growing } from "@/components/graphs/trees";
import { askFigs, Crossing, TreeOrNot } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: Spanning trees", description: "Optional: the cheapest network that connects everything, with the algorithms of Kruskal and Prim." };

export default function Page() {
  return (
    <Doc book="graphsDeep" at={2} lead="This lesson is optional, too. Summer is coming, and the shops want coolers for the bottles. For that, they need electricity, and only the Depot has it. A cable can be laid along each lane, but each one has its price. The owner sighs. “Everybody gets light. But not one rupee too much.”">
      <Topic of={2} id="tree">
        <P>{"Twelve lanes, twelve possible cables. All of them together cost 78 hundred rupees. But the power can pass through one place to the next, so not every lane needs a cable. How many are enough? And which ones?"}</P>
        <Cables />
        <h3>Spanning tree</h3>
        <TreeOrNot />
        <Points of={[["Tree","A connected graph without a cycle. Between two nodes, there is always exactly one path."],["Spanning tree","A tree that uses edges of a given graph and connects **all** its nodes. It always has $n - 1$ edges."],["Minimum spanning tree","The spanning tree with the smallest sum of weights. The short form is **MST**."]]} />
        <Eq of={"w(T) = \\sum_{e \\in T} w(e)"} where={[["$T$","The edges of the tree, here 6 cables."],["$w(e)$","The weight of one edge, here the price of a cable."],["$w(T)$","The cost of the whole tree. We want the smallest one."]]} />
        <h3>Not the same as shortest paths</h3>
        <P>{"An MST saves cable, and not time. In the cheapest network, the power goes from the Depot to the Station over the Market, although there is a direct lane. Each place is connected, but not on its shortest way."}</P>
        <Note is="Common mistake"><P>{"Thinking that the cheapest edges are always enough. The three cheapest cables here are S–M, P–B and D–M. The fourth one, D–S, would close a ring and connect nobody new."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spanning-trees/tree"]} figs={askFigs(exercises["spanning-trees/tree"])} />
        <Terms of="spanning-trees/tree" />
      </Topic>

      <Topic of={2} id="kruskal">
        <P>{"You found the 25 by trying. For 7 places, that works. A graph in which each of 20 nodes is linked with every other one already has more spanning trees than anybody could ever try. In 1956, Joseph Kruskal showed that the greediest idea is right: always take the cheapest one."}</P>
        <Cheapest />
        <h3>Kruskal’s algorithm</h3>
        <Steps of={[["Sort","Write down all edges, from the cheapest to the most expensive one."],["Test","Take the next edge. Are its two ends connected already? Then skip it, because it would close a cycle."],["Take","If not, add it to the tree."],["Stop","After $n - 1$ edges, everything is connected."]]} />
        <Facts head={["Edge","Price","What happens"]} rows={[["S–M","1","taken"],["P–B","2","taken"],["D–M","3","taken"],["D–S","4","skipped: D and S are connected over M"],["M–L","5","taken"],["B–H","6","taken"],["P–H","7","skipped: P and H are connected over B"],["S–P","8","taken, and all are connected"]]} />
        <h3>Why greedy is right here</h3>
        <P>{"An algorithm that always takes what looks best at the moment, and never regrets it, is called **greedy**. Often, that goes wrong. Here, it doesn’t:"}</P>
        <Crossing />
        <P>{"This is the **cut property**: divide the nodes into two sides in any way. The cheapest edge between the two sides belongs to a minimum spanning tree. Each edge that Kruskal takes is the cheapest one between a finished part and the rest."}</P>
        <h3>Connected already?</h3>
        <P>{"The program has to test quickly whether two nodes are in the same part. For this, there is a data structure called **union-find**. Each part has a representative. `find(x)` returns the one of x, and `union(x, y)` joins two parts."}</P>
        <Note is="In machine learning"><P>{"Stop Kruskal’s algorithm a little earlier, and you have a method of clustering: the parts that aren’t connected yet are the groups. It is called **single linkage**, and it finds groups of any shape. But one chain of points between two groups is enough to join them."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spanning-trees/kruskal"]} figs={askFigs(exercises["spanning-trees/kruskal"])} />
        <Terms of="spanning-trees/kruskal" />
      </Topic>

      <Topic of={2} id="prim">
        <P>{"The electrician looks at the plan. “I should begin at the Station, then go to the Park, then to the Depot? No. I start where the electricity is, and I go on from there.” So the network has to stay in one piece the whole time."}</P>
        <Growing />
        <h3>Prim’s algorithm</h3>
        <Steps of={[["Start","Begin with any node. It is the whole tree."],["Look at the rim","Which edges lead from the tree to a new node?"],["Take the cheapest","Add it, and its new node."],["Repeat","Stop when all nodes are in the tree."]]} />
        <P>{"In each step, the two sides are “in the tree” and “not yet in the tree”. Prim takes the cheapest edge between them. So the cut property says again that this choice is safe."}</P>
        <h3>Prim and Dijkstra</h3>
        <P>{"The two algorithms look almost the same, and they are often mixed up. The difference is what they compare:"}</P>
        <Facts head={["","Prim","Dijkstra"]} rows={[["Chooses the node with the smallest","single edge to the tree","whole distance from the start"],["Result","the cheapest network","the shortest ways from one start"],["The start matters","no","yes"]]} />
        <h3>Kruskal or Prim?</h3>
        <P>{"Both find a tree with the same cost. If all weights are different, it is even the same tree. Kruskal is handy for sparse graphs that come as a list of edges. Prim is good for dense graphs, and it never needs the whole list at once."}</P>
        <Note is="Good practice"><P>{"In Python, SciPy has both subjects ready: `minimum_spanning_tree(csgraph)` and `dijkstra(csgraph, directed=True, indices=None)` in `scipy.sparse.csgraph`. `csgraph` is the matrix of the weights, and in an ordinary array, 0 means “no edge”. So an edge that really costs 0 would get lost. `directed=False` lets edges go both ways, and `indices` are the start nodes. Without it, all nodes are taken."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spanning-trees/prim"]} figs={askFigs(exercises["spanning-trees/prim"])} />
        <Terms of="spanning-trees/prim" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"Nine exercises. A tree with n nodes has n − 1 edges: this one sentence solves half of them."}</P>
        <Sums of={exercises["spanning-trees/check"]} figs={askFigs(exercises["spanning-trees/check"])} />
      </Topic>
    </Doc>
  );
}
