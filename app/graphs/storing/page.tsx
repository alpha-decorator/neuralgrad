import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Evenings, Fill, Walks } from "@/components/graphs/storing";
import { askFigs, ListForm, Message, TwoOrders, TwoSteps } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: Storing a graph", description: "Adjacency list and adjacency matrix, what the powers of the matrix count, and how nodes pass on what they know." };

export default function Page() {
  return (
    <Doc book="graphs" at={1} lead="The drawing has worked. Every shop got its bottles, although Esha turned the wrong way twice. Now Dev wants to write a program that plans the round. “A program can’t look at a drawing,” Dev says. “It can read lists, and it can read tables.” So how do you write down a drawing?">
      <Topic of={1} id="list">
        <P>{"Dev begins with a small part of the town: five stops with six lanes. The first idea comes directly from the phone call. Hari didn’t describe a picture. He said: “From the Depot, you can go to …”"}</P>
        <ListForm />
        <h3>Adjacency list</h3>
        <P>{"For each node, write down its neighbors. This is the **adjacency list**. Two nodes are **adjacent** if they share an edge, and that’s where the name comes from."}</P>
        <P>{"In Python, a dictionary fits perfectly. The keys are the nodes, and each value is a list of neighbors:"}</P>
        <Facts head={["Question","Code","Answer"]} rows={[["The whole graph","`g = {\"A\": [\"B\", \"C\"], \"B\": [\"A\", \"C\", \"D\"], …}`",""],["Neighbors of A","`g[\"A\"]`","`[\"B\", \"C\"]`"],["Degree of B","`len(g[\"B\"])`","3"],["Is there a lane A–D?","`\"D\" in g[\"A\"]`","`False`"]]} />
        <P>{"If the graph has weights, store pairs: `(\"B\", 5)` means that a lane with 5 minutes leads to B."}</P>
        <h3>How much room does it take?</h3>
        <P>{"In an undirected graph, each edge stands in the list twice, once for each end. So there are $2 \\, |E|$ names, here 12. In a directed graph, each arrow stands there once: at the node where it starts."}</P>
        <h3>Edge list</h3>
        <P>{"Even shorter is the **edge list**: only the pairs, such as `[(\"A\", \"B\"), (\"A\", \"C\"), …]`. Files with graphs often look like this. But to find the neighbors of A, you have to go through the whole list."}</P>
        <Note is="Common mistake"><P>{"Writing an undirected edge only once. Then you can go from A to B, but not back. Always add both: `g[a].append(b)` and `g[b].append(a)`."}</P></Note>
        <Note is="In machine learning"><P>{"PyTorch Geometric, a well-known library for graph neural networks, stores a graph as an edge list. It is called `edge_index`, and it has two rows: where each edge starts, and where it ends. An undirected edge is a pair of arrows there, so it stands in it twice."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["storing/list"]} figs={askFigs(exercises["storing/list"])} />
        <Terms of="storing/list" />
      </Topic>

      <Topic of={1} id="matrix">
        <P>{"“Is there a lane between C and D?” With a list, Dev has to read the neighbors of C one after the other. With five stops, nobody notices. With five million, somebody does. Is there a form in which the answer is right there?"}</P>
        <P>{"Think of the table of distances on the back of a road map. It has a row for each town, and a column for each town. Here, the fields only say yes or no:"}</P>
        <Fill />
        <h3>Adjacency matrix</h3>
        <Eq of={"A_{ij} = \\begin{cases} 1 & \\text{if an edge leads from } i \\text{ to } j \\\\ 0 & \\text{if not} \\end{cases}"} where={[["$A$","The **adjacency matrix**. It has n rows and n columns."],["$i$","The number of the row: where the edge starts."],["$j$","The number of the column: where it ends."]]} />
        <Points of={[["Undirected graph","The matrix is **symmetric**: $A = A^T$. Row A, column B is the same as row B, column A."],["Directed graph","Each arrow gives only one 1. The row adds up to the out-degree, and the column to the in-degree."],["Weighted graph","Write the weight instead of the 1. Then a missing edge needs a sign of its own, such as ∞, because 0 could be a real weight."]]} />
        <h3>List or matrix?</h3>
        <Facts head={["","List","Matrix"]} rows={[["Room","$n + 2|E|$ entries","$n^2$ fields"],["Is there an edge between i and j?","read the neighbors","look at one field"],["All neighbors of i","right there","read the whole row"],["Good for","sparse graphs","small or full graphs, and for calculating"]]} />
        <P>{"A million users with 200 friends each would need a matrix with a thousand billion fields, and 99.98% of them would be zeros. So for large graphs, only the ones are stored. This is called a **sparse matrix**, and it is a list in disguise."}</P>
        <h3>The order is up to you</h3>
        <TwoOrders />
        <P>{"Who says that A has to stand in the first row? Any order is allowed. With 5 nodes, there are $5! = 120$ orders. They lead to 60 different matrices, because B and C have the same place in this graph: if they swap their rows and columns, nothing changes. In most large graphs, each order gives a matrix of its own. The graph is always the same."}</P>
        <Note is="In machine learning"><P>{"This is the main difficulty with graphs in machine learning. If you gave the matrix to an ordinary network, it would see 60 different inputs for the same five stops. A graph network is built so that the numbering makes no difference. This property is called **permutation invariance**."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["storing/matrix"]} figs={askFigs(exercises["storing/matrix"])} />
        <Terms of="storing/matrix" />
      </Topic>

      <Topic of={1} id="walks">
        <P>{"Dev has the matrix in the computer and plays with it. What happens if you multiply it by itself? Before you find out, go for a walk through the five stops with Hari:"}</P>
        <Walks />
        <h3>Two steps</h3>
        <P>{"How many walks lead from A to D in exactly two steps? You need a place in the middle, with a lane from A **and** a lane to D. Row times column asks exactly this question for each place:"}</P>
        <TwoSteps />
        <Eq of={"(A^2)_{ij} = \\sum_{k} A_{ik} \\, A_{kj}"} where={[["$A_{ik}$","1 if an edge leads from i to k."],["$A_{kj}$","1 if an edge leads from k to j."],["$\\sum_k$","Add up over all possible places in the middle. The product is 1 only if both edges exist."]]} />
        <h3>Powers of the matrix</h3>
        <P>{"The same thought works again for the third step, and for every further one:"}</P>
        <Eq of={["(A^k)_{ij} = \\text{number of walks}","\\text{from } i \\text{ to } j \\text{ with } k \\text{ steps}"]} where={[["$A^k$","The matrix A, multiplied k times: $A \\cdot A \\cdot \\ldots \\cdot A$."],["$k$","The number of steps, exactly."]]} />
        <Eq of={["A^2 = \\begin{pmatrix} 2 & 1 & 1 & 2 & 0 \\\\ 1 & 3 & 2 & 1 & 1 \\\\ 1 & 2 & 3 & 1 & 1 \\\\ 2 & 1 & 1 & 3 & 0 \\\\ 0 & 1 & 1 & 0 & 1 \\end{pmatrix}","A^3 = \\begin{pmatrix} 2 & 5 & 5 & 2 & 2 \\\\ 5 & 4 & 5 & 6 & 1 \\\\ 5 & 5 & 4 & 6 & 1 \\\\ 2 & 6 & 6 & 2 & 3 \\\\ 2 & 1 & 1 & 3 & 0 \\end{pmatrix}"]} where={[["Row A, column B of $A^3$","5: the walks that you have found."],["Diagonal of $A^2$","2, 3, 3, 3 and 1: the degrees. You can go to each neighbor and come back."]]} />
        <P>{"The first power with a number above 0 in a field also tells you the shortest distance. From A to E, there is a 0 in $A$ and in $A^2$, and a 2 in $A^3$. So E is three lanes away."}</P>
        <Note is="Common mistake"><P>{"Reading the entries of $A^3$ as paths. They are walks, so turning around counts as well: A–B–A–B is one of the five."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["storing/walks"]} figs={askFigs(exercises["storing/walks"])} />
        <Terms of="storing/walks" />
      </Topic>

      <Topic of={1} id="passing">
        <P>{"The matrix can do still more. On Monday, the Harbor raises the price of a bottle from 20 to 100 rupees, because the ships pay anything. The shops talk to each other. Every evening, each one looks at the prices of its neighbors and moves a little toward them."}</P>
        <Evenings />
        <h3>One round, seen from one node</h3>
        <Message />
        <Eq of={"h_v^{\\text{new}} = \\frac{1}{\\deg(v) + 1} \\Big( h_v + \\sum_{u \\in N(v)} h_u \\Big)"} where={[["$h_v$","The number that node v holds, here its price."],["$N(v)$","The set of neighbors of v."],["$\\sum_{u \\in N(v)}$","Add up the numbers of all neighbors."],["$\\deg(v) + 1$","How many numbers go into the mean: all neighbors, and the node itself."]]} />
        <Steps of={[["The Park listens","Its neighbors ask 20 (S), 20 (M), 20 (B) and 100 (H). It asks 20 itself."],["Add","$20 + 20 + 20 + 20 + 100 = 180$."],["Divide by 4 + 1","$180 / 5 = 36$ rupees."]]} />
        <P>{"All nodes do this at the same moment, with the old numbers. The matrix does most of the work: $A$ times the list of all numbers gives each node the sum of its neighbors. Then only its own number is added, and the sum is divided."}</P>
        <h3>Rounds and distance</h3>
        <Points of={[["After 1 round","a node has heard from its direct neighbors."],["After k rounds","it has heard from everything within k steps, and from nothing beyond."],["After very many rounds","all nodes of a component hold nearly the same number. Nobody is special any more."]]} />
        <h3>Message passing</h3>
        <P>{"“Collect from the neighbors, combine, repeat” is called **message passing**. Instead of one price, each node can hold a whole vector, and instead of the mean, any calculation that doesn’t depend on the order of the neighbors is possible."}</P>
        <Note is="In machine learning"><P>{"A graph neural network is message passing with weights that are learned: $h_v$ is a vector, and each round is a layer. Three layers mean that each node sees three steps far. Too many layers make all nodes alike, as with the prices. This is called **oversmoothing**, and it is why such networks often have only a few layers."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["storing/passing"]} figs={askFigs(exercises["storing/passing"])} />
        <Terms of="storing/passing" />
      </Topic>

      <Topic of={1} id="check">
        <P>{"Nine exercises. If you get stuck, ask what one single 1 in the matrix means, and go on from there."}</P>
        <Sums of={exercises["storing/check"]} figs={askFigs(exercises["storing/check"])} />
      </Topic>
    </Doc>
  );
}
