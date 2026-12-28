import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Steps, Terms } from "@/components/Text";
import { Breadth, Depth, Flavors } from "@/components/graphs/searching";
import { askFigs, Levels, QueueStack, Rings, TwoSides, TwoTrees } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: Searching a graph", description: "Optional: breadth-first and depth-first search, queue and stack, and graphs that need only two colors." };

export default function Page() {
  return (
    <Doc book="graphsDeep" at={0} lead="This lesson is optional, and nothing in the next sections depends on it. On Thursday evening, a crate is missing. It must have fallen off the cart somewhere in the old town. Esha and Hari both go to look for it, each in their own way, and they argue about who is right.">
      <Topic of={0} id="breadth">
        <P>{"“It can’t be far,” says Esha. “First, I look at all places next to A. If it isn’t there, at all places one lane farther.” She keeps a list of the places that she has seen but not searched yet. New ones go to its end."}</P>
        <Breadth />
        <h3>Breadth-first search</h3>
        <P>{"This is **breadth-first search**, or BFS. It works like water that spreads from A: always one step farther, in all directions at the same time."}</P>
        <Levels />
        <Steps of={[["Start","Put the start into the queue, and mark it as seen."],["Take","Take the **oldest** node out of the queue, and search it."],["Add","Put all its neighbors that nobody has seen yet at the end of the queue, and mark them."],["Repeat","Go on until the queue is empty."]]} />
        <h3>Queue</h3>
        <P>{"The list in which the oldest one leaves first is called a **queue**. In Python, use `deque` from `collections`: `q.append(x)` adds at the end, and `q.popleft()` takes from the front."}</P>
        <h3>What you get for free</h3>
        <P>{"BFS finds each node on a path with the **fewest edges**. Why? When the search comes to a node with distance 3, all nodes with distance 2 have been searched. So if there were a shorter way, the node would have been found earlier."}</P>
        <P>{"BFS looks at each node once, and at each edge at most twice. It needs about $|V| + |E|$ steps. In computer science, this is written as $O(|V| + |E|)$."}</P>
        <Note is="Common mistake"><P>{"Marking a node only when it is searched, and not when it joins the queue. Then the same node can get into the queue several times, and in a large graph, that can fill the whole memory."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["searching/breadth"]} figs={askFigs(exercises["searching/breadth"])} />
        <Terms of="searching/breadth" />
      </Topic>

      <Topic of={0} id="depth">
        <P>{"“Too complicated,” says Hari. “I take the first lane and go on until it ends. Then I go back to the last crossing where something is still open.” He needs no list. He only has to know the way that he came."}</P>
        <Depth />
        <h3>Depth-first search</h3>
        <P>{"This is **depth-first search**, or DFS. Going back is called **backtracking**."}</P>
        <QueueStack />
        <P>{"The way back is a **stack**: the last one that was added leaves first. Exchange the queue for a stack, and the search dives instead of spreading. There is one more difference: in DFS, a place is marked only when you get there, and not when you first see it from afar."}</P>
        <TwoTrees />
        <h3>Which one when?</h3>
        <Facts head={["","Breadth-first","Depth-first"]} rows={[["Remembers in a","queue","stack"],["Finds the fewest edges","yes","no"],["Memory","a whole level at once","only one path"],["Good for","shortest ways, what is near","finding cycles, exploring all possibilities, very wide graphs"]]} />
        <P>{"In Python, DFS is often written as a function that calls itself for each new neighbor. Python then keeps the stack for you. After about 1,000 calls inside each other, it stops with a `RecursionError`. For deep graphs, use a list as your own stack."}</P>
        <h3>Finding a cycle</h3>
        <P>{"In an undirected graph: if DFS meets a neighbor that it has seen before, and it isn’t the one from which it just came, there is a cycle. Hari noticed it at F. From there, he saw A again, where he had started."}</P>
        <Note is="In machine learning"><P>{"An agent that solves a task by trying steps, and goes back when a step leads nowhere, does a depth-first search. If it keeps several beginnings at once and looks one step farther in each, that is close to a breadth-first search."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["searching/depth"]} figs={askFigs(exercises["searching/depth"])} />
        <Terms of="searching/depth" />
      </Topic>

      <Topic of={0} id="bipartite">
        <P>{"The crate is still missing, but the shops have to open. Seven neighboring shops get new bottles, with mint tea or with lemon tea. The owner has only one wish: two shops on the same lane shouldn’t sell the same."}</P>
        <Flavors />
        <h3>Bipartite graph</h3>
        <P>{"If the nodes can be divided into two groups, so that every edge leads from one group to the other, the graph is **bipartite**. There are never edges inside a group."}</P>
        <h3>Odd cycles</h3>
        <Rings />
        <P>{"One ring with an odd length spoils everything. And the other way around: if there is no odd cycle, two colors are always enough. So BFS can test it. Give the start one color, its neighbors the other one, and so on, level by level. If an edge ever links two nodes of the same level, there is an odd cycle."}</P>
        <h3>Two kinds of things</h3>
        <P>{"Many graphs are bipartite from the start, because they link two different kinds of things:"}</P>
        <TwoSides />
        <Note is="In machine learning"><P>{"Recommendations work on such graphs: users on the one side, films or products on the other. An edge is a rating or a purchase. The question “What will this user like?” becomes “Which edge is missing?” This task is called **link prediction**."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["searching/bipartite"]} figs={askFigs(exercises["searching/bipartite"])} />
        <Terms of="searching/bipartite" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"Nine exercises. Write the queue or the stack beside the picture, and cross out what has left it."}</P>
        <Sums of={exercises["searching/check"]} figs={askFigs(exercises["searching/check"])} />
      </Topic>
    </Doc>
  );
}
