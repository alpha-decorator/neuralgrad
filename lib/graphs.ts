import type { Lesson } from "./course";

/** Section 2, Math: Graphs. One story runs through both levels: Hari drives the bottles through the town and keeps every lane in his head. One morning he is ill, and what he knows has to be written down. */
export const graphs: Lesson[] = [
  { name: "What a graph is", short: "Graphs", href: "/graphs/graph-basics", about: "Hari delivers the bottles and knows every lane by heart. One morning he is ill, and nobody else knows the way.",
    goals: ["Draw a situation as nodes and edges", "Work out degrees, and count edges with them", "Tell directed, undirected and weighted graphs apart", "Find paths, cycles and the parts of a graph"],
    topics: [
      { id: "nodes", name: "Nodes and edges", keep: "A graph says what is connected with what. Where the nodes stand on the paper means nothing.", then: "Seven places, twelve lanes. Which place is the most important one?" },
      { id: "degree", name: "Degree", keep: "The degree of a node is the number of its edges. All degrees together are twice the number of edges.", then: "A lane goes both ways. But what about a one-way street, and what about a long lane?" },
      { id: "kinds", name: "Directed and weighted graphs", keep: "An arrow has a direction, and a weight has a unit. Ask for both before you draw.", then: "Tomorrow, one lane will be closed for repairs. Can the cart still reach every shop?" },
      { id: "connected", name: "Paths, cycles and components", keep: "A graph is connected if a path leads from each node to every other. An edge on a cycle can be missed.", then: "Can you read a drawing like this one without Hari?" },
      { id: "check", name: "Check yourself", keep: "First say what a node is, and what an edge is. Then count.", then: "The drawing hangs on the wall. “Nice,” Dev says. “But my computer can’t see walls.”" },
    ] },
  { name: "Storing a graph", short: "Storing", href: "/graphs/storing", about: "A computer can’t look at a drawing. It needs lists or a table, and the table can do more than anybody expected.",
    goals: ["Write a graph as an adjacency list", "Write a graph as an adjacency matrix", "Count walks with powers of the matrix", "Let the nodes pass on what they know"],
    topics: [
      { id: "list", name: "Adjacency list", keep: "Write down the neighbors of each node. It needs no more room than there are edges.", then: "A list has to be read from the start. Is there a form that answers “Is there a lane?” at one glance?" },
      { id: "matrix", name: "Adjacency matrix", keep: "One row and one column for each node, and a 1 for each edge. Another numbering moves the ones to other fields, but the graph stays the same.", then: "A matrix can be multiplied. Does that mean anything here?" },
      { id: "walks", name: "Powers of the matrix", keep: "Multiply the matrix by itself, k factors in all, and its entries count the walks with exactly k steps.", then: "The matrix moves something along the lanes. What if it carries numbers, such as prices?" },
      { id: "passing", name: "Message passing", keep: "In each round, a node hears from its neighbors. After k rounds, it knows what lies within k steps.", then: "Can you turn drawings into tables, and tables into drawings?" },
      { id: "check", name: "Check yourself", keep: "Row, column, neighbor: the same edge in three forms.", then: "The map is stored. But the cart still leaves late, because Dev’s morning plan goes in circles." },
    ] },
  { name: "DAGs", short: "DAGs", href: "/graphs/dags", about: "Label before you pack, pack before you check, check before you label. A plan that nobody can begin.",
    goals: ["Recognize a graph in which no way leads back", "Put tasks into an order that respects every arrow", "Say why a neural network learns backward"],
    topics: [
      { id: "acyclic", name: "Directed acyclic graphs", keep: "A plan can be carried out only if its arrows never lead back. Such a graph is a DAG.", then: "The circle is gone. But with which task do you start, and what comes next?" },
      { id: "topological", name: "Topological sorting", keep: "Take a node without open arrows, cross it out, and repeat. If you get stuck, there is a cycle.", then: "A calculation is a plan, too. In which order does a network find its slopes?" },
      { id: "backward", name: "Backpropagation on a graph", keep: "Values go forward in topological order, and slopes come back in the reverse order. Where a value is used twice, its slopes add up.", then: "Can you see at once whether a plan works?" },
      { id: "check", name: "Check yourself", keep: "Count the arrows that arrive at each node. Where there are none, you can begin.", then: "Hari is back, and he studies the wall for a long time. “Not bad. Let me see whether you can also use it.”" },
    ] },
  { name: "Practice set", short: "Practice", href: "/graphs/practice", about: "Twenty-four problems, from handshakes to graph neural networks and transformers.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Draw it, even if nobody asks you to.", then: "What if the graph is hidden in the question?" },
      { id: "hard", name: "Hard", keep: "Say what a node is and what an edge is, and half of the problem is solved.", then: "Where are graphs inside the models themselves?" },
      { id: "really-hard", name: "Really hard", keep: "Molecules, sentences, networks: whatever consists of parts and links is a graph." },
    ] },
];

/** Deep dive is a run of its own, so that nobody lands in it by accident. Nothing in Move on depends on it. */
export const graphsDeep: Lesson[] = [
  { name: "Searching a graph", short: "Searching", href: "/graphs/searching", about: "A crate has fallen off the cart somewhere in the old town. There are two good ways to look for it, and they differ in one small thing.",
    goals: ["Search a graph level by level, and lane by lane", "Say what a queue and a stack have to do with it", "Find out whether two colors are enough"],
    topics: [
      { id: "breadth", name: "Breadth-first search", keep: "First everything that is one step away, then two steps. A queue does it, and it finds the paths with the fewest edges.", then: "Hari would never search like that. He follows one lane until it ends." },
      { id: "depth", name: "Depth-first search", keep: "Go on as far as you can, and then back to the last crossing. A stack remembers the way.", then: "Both visit every place once. What else can you find out on the way?" },
      { id: "bipartite", name: "Bipartite graphs", keep: "Two colors are enough exactly if no cycle has an odd length.", then: "Can you predict where a search goes next?" },
      { id: "check", name: "Check yourself", keep: "Queue: the oldest one first. Stack: the newest one first.", then: "The crate turns up at last, and not in the old town: it is at the Harbor. What is the shortest way there? But shortest in lanes, or in minutes?" },
    ] },
  { name: "Shortest paths", short: "Shortest paths", href: "/graphs/shortest-paths", about: "Three lanes can take longer than five. How do you find the fastest way without trying every one?",
    goals: ["Find shortest paths with Dijkstra’s algorithm", "Say when it fails, and repair it", "Steer a search toward its goal with A*", "Find the tasks that decide when a plan ends"],
    topics: [
      { id: "dijkstra", name: "Dijkstra’s algorithm", keep: "Always fix the open node with the smallest distance. It can’t get any smaller, as long as no weight is negative.", then: "On one lane, the cart earns money. What does a negative weight do to this promise?" },
      { id: "bellman-ford", name: "Bellman-Ford algorithm", keep: "Go through all edges, n − 1 times, and improve whatever can be improved. If something still improves after that, there is a negative cycle.", then: "Dijkstra looks in all directions, also in the wrong one. Can a search know where the goal is?" },
      { id: "a-star", name: "A* search", keep: "Add an estimate of the rest of the way. As long as it is never too large, the path stays the shortest.", then: "Shortest paths are found. When would anybody want the longest one?" },
      { id: "longest", name: "Longest path in a DAG", keep: "The longest path through a plan decides when it ends. Only its tasks are worth speeding up.", then: "Which algorithm fits which question?" },
      { id: "check", name: "Check yourself", keep: "Equal weights: breadth-first. Positive weights: Dijkstra. Negative ones: Bellman-Ford. A goal and a good estimate: A*.", then: "The coolers of the shops need electricity. Every cable costs money. Which lanes get one?" },
    ] },
  { name: "Spanning trees", short: "Spanning trees", href: "/graphs/spanning-trees", about: "Seven places need electricity, and every cable costs money. Connect them all, and pay as little as possible.",
    goals: ["Recognize a tree, and count its edges", "Find the cheapest network with Kruskal’s algorithm", "Find it with Prim’s algorithm, and say why both are right"],
    topics: [
      { id: "tree", name: "Minimum spanning tree", keep: "To connect n nodes, you need n − 1 edges and no cycle. The cheapest such network is the minimum spanning tree.", then: "You found it by trying. Is there a rule that always finds it?" },
      { id: "kruskal", name: "Kruskal’s algorithm", keep: "Take the cheapest edge of all, unless it closes a cycle. Repeat.", then: "Kruskal lays cables all over the town. What if the work has to start at the Depot and grow from there?" },
      { id: "prim", name: "Prim’s algorithm", keep: "Start anywhere, and always add the cheapest edge that leads out of the tree.", then: "Do you still know which edge comes next?" },
      { id: "check", name: "Check yourself", keep: "The cheapest edge between two sides is always safe. Both algorithms live from that.", then: "Can you also do it with graphs that you have never seen?" },
    ] },
  { name: "Deep dive practice", short: "Deep practice", href: "/graphs/deep-practice", about: "Twenty-four more problems for the optional lessons. Nothing later needs them.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Keep a table beside the graph, and change one line at a time.", then: "What if nobody tells you which algorithm it is?" },
      { id: "hard", name: "Hard", keep: "Look at the weights first. They choose the algorithm.", then: "And where do people who build models use these algorithms?" },
      { id: "really-hard", name: "Really hard", keep: "Search, shortest path, tree: three questions that return under many names." },
    ] },
];
