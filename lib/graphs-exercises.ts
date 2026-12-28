import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Graphs. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const exercises: Record<string, Problem[]> = {
  "graph-basics/nodes": [
    { id: "gb-nodes", title: "Everybody with everybody", level: "Easy", ask: "Five shops. There is a lane from every shop to every other one. How many nodes does this graph have, and how many edges?", fields: [{ label: "Nodes", answer: 5 }, { label: "Edges", answer: 10 }], by: "[5, 5*4/2]", hint: "How many lanes end at one shop? Then see how often each lane was counted.", steps: ["Each shop is a node: 5.", "At each shop, 4 lanes end. That makes $5 \\cdot 4 = 20$ ends.", "Each lane has two ends: $20 / 2 = 10$ edges."], slips: [
      s([5, 20], "[5, 20]", "You counted each lane twice: once from the one shop, and once from the other."),
      s([5, 25], "[5, 25]", "$5 \\cdot 5$ also counts lanes from a shop to itself, and all others twice."),
      s([5, 5], "[5, 5]", "Five lanes form a ring. Then each shop has only two neighbors, and not four."),
    ] },
  ],
  "graph-basics/degree": [
    { id: "gb-degree", title: "Count the ends", level: "Easy", ask: "Look at the picture. What is the degree of D? What do you get if you add up all degrees? And how many edges are there?", fields: [{ label: "Degree of D", answer: 4 }, { label: "Sum of all degrees", answer: 14 }, { label: "Edges", answer: 7 }], by: "[4, 14, 7]", hint: "Count the edges first. Then you know the sum.", steps: ["At D, the edges to A, C, E and F end: degree 4.", "$3 + 2 + 3 + 4 + 1 + 1 = 14$.", "$14 / 2 = 7$ edges."], slips: [
      s([4, 7, 7], "[4, 7, 7]", "The degree and the edges are right. Each edge has two ends, so the degrees add up to twice as much."),
      s([4, 14, 14], "[4, 14, 14]", "The first two are right. Each edge was counted at both of its ends, so divide by 2."),
      s([3, 14, 7], "[3, 14, 7]", "Sum and edges are right. At D, four edges end: to A, C, E and F."),
    ] },
  ],
  "graph-basics/kinds": [
    { id: "gb-kinds", title: "Read the arrows", level: "Easy", ask: "The arrows are one-way streets, and the numbers are minutes. How many arrows arrive at C? How many leave A? And how long does the way A → B → C → D take?", fields: [{ label: "Arrive at C", answer: 2 }, { label: "Leave A", answer: 2 }, { label: "Minutes", answer: 8 }], by: "[2, 2, 3+1+4]", hint: "Look at the tips of the arrows. For the way, add up the three weights.", steps: ["At C, the arrows from A and from B arrive.", "From A, arrows lead to B and to C.", "$3 + 1 + 4 = 8$ minutes."], slips: [
      s([4, 3, 8], "[4, 3, 8]", "The way is right. You counted all arrows that touch C and A. Look at the tips: some only leave C, and one only arrives at A."),
      s([2, 2, 9], "[2, 2, 9]", "The degrees are right. 9 belongs to A → C → D. The question asks for the way over B, and it is even shorter."),
      s([2, 2, 3], "[2, 2, 3]", "The degrees are right. You counted the arrows of the way. Add up their minutes."),
    ] },
  ],
  "graph-basics/connected": [
    { id: "gb-conn", title: "Islands", level: "Easy", ask: "Eight places, A to H. The lanes are A–B, B–C, C–A, D–E, F–G and G–H. How many components does the graph have? How many lanes have to be added at least, so that it is connected? And how many of the six lanes lie on a cycle?", fields: [{ label: "Components", answer: 3 }, { label: "New lanes", answer: 2 }, { label: "Lanes on a cycle", answer: 3 }], by: "[3, 2, 3]", hint: "Make a quick drawing. Each new lane can join two components.", steps: ["The components are A, B, C, then D, E, and then F, G, H.", "One new lane makes two components into one. From 3 to 1, it takes 2.", "Only A–B–C–A is a cycle. It has 3 lanes."], slips: [
      s([3, 3, 3], "[3, 3, 3]", "The first and the last one are right. Three new lanes would close a ring of components. For a connection, one less is enough."),
      s([6, 5, 3], "[6, 5, 3]", "You counted the lanes. A component is a group of places that can be reached from each other."),
      s([3, 2, 6], "[3, 2, 6]", "The first two are right. D–E isn’t on a cycle: whoever goes from D to E can only come back over the same lane. F–G and G–H are the same."),
    ] },
  ],
  "graph-basics/check": [
    { id: "gb-c-hands", title: "Ten people, one party", level: "Easy", ask: "Ten people meet, and everybody shakes hands with everybody once. How many handshakes are there?", fields: [{ label: "Handshakes", answer: 45 }], by: "[10*9/2]", hint: "People are nodes, and handshakes are edges.", steps: ["Each node has degree 9.", "All degrees together: $10 \\cdot 9 = 90$.", "Each handshake was counted twice: $90 / 2 = 45$."], slips: [
      s([90], "[90]", "It takes two people for a handshake, so you counted each one twice."),
      s([100], "[100]", "Nobody shakes their own hand, and each handshake was counted twice."),
      s([9], "[9]", "These are the handshakes of one single person."),
    ] },
    { id: "gb-c-deg", title: "Only the degrees", level: "Easy", ask: "Nobody has the drawing any more. But there is a note with the degrees of the six nodes: 5, 3, 2, 2, 1 and 1. How many edges did the graph have?", fields: [{ label: "Edges", answer: 7 }], by: "[7]", hint: "Each edge adds 2 to the sum of the degrees.", steps: ["$5 + 3 + 2 + 2 + 1 + 1 = 14$.", "Each edge has two ends.", "$14 / 2 = 7$ edges."], slips: [
      s([14], "[14]", "This is the number of ends. An edge has two of them."),
      s([6], "[6]", "That’s the number of nodes. The degrees tell you the edges."),
      s([28], "[28]", "You multiplied by 2. The sum already counts each edge twice, so divide."),
    ] },
    { id: "gb-c-odd", title: "Three lanes for each", level: "Moderate", ask: "Seven shops want exactly three lanes each. How many ends of lanes would that be? It can’t work. What is the next larger number of shops for which it can?", fields: [{ label: "Ends of lanes", answer: 21 }, { label: "Next number of shops", answer: 8 }], by: "[21, 8]", hint: "Each lane has two ends. So what must be true for the number of ends?", steps: ["$7 \\cdot 3 = 21$ ends.", "21 is odd, and lanes always bring two ends. So it is impossible.", "With 8 shops, there are 24 ends, so 12 lanes. That works."], slips: [
      s([10.5, 8], "[10.5, 8]", "The second one is right. 10.5 would be the number of lanes, and half a lane doesn’t exist. The question asks for the ends."),
      s([21, 9], "[21, 9]", "The first one is right. $9 \\cdot 3 = 27$ is odd again. An even number of shops is needed."),
      s([21, 7], "[21, 7]", "The first one is right. But 21 ends can’t be joined in pairs."),
    ] },
    { id: "gb-c-read", title: "Few lanes or few minutes", level: "Moderate", ask: "The numbers are minutes. How many lanes does the way from A to F have that uses the fewest lanes? And how many minutes does the fastest way from A to F take?", fields: [{ label: "Fewest lanes", answer: 2 }, { label: "Fewest minutes", answer: 8 }], by: "[2, 2+3+1+2]", hint: "These may be two different ways. Write down all ways that look good.", steps: ["A–C–F has 2 lanes, but it takes $6 + 5 = 11$ minutes.", "A–B–C–F takes $2 + 3 + 5 = 10$.", "A–B–D–E–F takes $2 + 3 + 1 + 2 = 8$ minutes, with 4 lanes."], slips: [
      s([2, 11], "[2, 11]", "The first one is right. The way with the fewest lanes isn’t the fastest one here."),
      s([4, 8], "[4, 8]", "8 minutes is right. But another way has only 2 lanes. It takes longer."),
      s([2, 10], "[2, 10]", "The first one is right. There is a way over D and E that is still faster."),
    ] },
    { id: "gb-c-comp", title: "How many pieces", level: "Easy", ask: "How many components does this graph have? And how many nodes has the largest one?", fields: [{ label: "Components", answer: 3 }, { label: "Nodes in the largest", answer: 4 }], by: "[3, 4]", hint: "Put your finger on a node, and go wherever the edges lead. Then take a node that you haven’t touched.", steps: ["From A, you reach B, C and D: 4 nodes.", "From E, you reach F and G: 3 nodes.", "H stands alone. It is a component, too. So there are 3."], slips: [
      s([2, 4], "[2, 4]", "The largest one is right. H has no edge, but it counts as a component of its own."),
      s([8, 1], "[8, 1]", "These are the nodes. Nodes that can reach each other belong to the same component."),
      s([3, 3], "[3, 3]", "3 components is right. But one of them has 4 nodes. One of its edges crosses another one."),
    ] },
    { id: "gb-c-tree", title: "Save on lanes", level: "Moderate", ask: "A town with 9 places has 14 lanes and is connected. The town wants to close as many lanes as possible, and it still has to stay connected. How many can be closed?", fields: [{ label: "Lanes to close", answer: 6 }], by: "[14-8]", hint: "How many lanes does it take at least to connect 9 places?", steps: ["To connect 9 places, you need at least 8 lanes: the first lane joins two places, and each further one adds one place.", "As long as there is a cycle, one of its lanes can be closed.", "$14 - 8 = 6$."], slips: [
      s([5], "[5]", "You kept 9 lanes. With 9 lanes, there is still a cycle, and one more can go."),
      s([8], "[8]", "So many lanes have to stay. The question asks how many can go."),
      s([13], "[13]", "One single lane joins only two of the places."),
    ] },
    { id: "gb-c-dir", title: "Who follows whom", level: "Moderate", ask: "In an app, each of 6 people follows exactly 3 of the others. An arrow leads from a person to the one they follow. How many arrows are there? And how many followers does a person have on average?", fields: [{ label: "Arrows", answer: 18 }, { label: "Followers on average", answer: 3 }], by: "[18, 3]", hint: "Each arrow leaves one person and arrives at one person.", steps: ["3 arrows leave each person: $6 \\cdot 3 = 18$.", "All 18 arrows arrive somewhere: $18 / 6 = 3$ on average.", "One person may have 5 followers and another one 1. Only the average is fixed."], slips: [
      s([9, 3], "[9, 3]", "The average is right. Don’t divide by 2: an arrow is counted only at the person where it starts."),
      s([18, 6], "[18, 6]", "The arrows are right. Each arrow has only one tip, so there are 18 followers for 6 people."),
      s([30, 5], "[30, 5]", "This would be if everybody followed everybody."),
    ] },
    { id: "gb-c-most", title: "A full graph", level: "Moderate", ask: "What is the largest number of edges that an undirected graph with 12 nodes can have, if two nodes share at most one edge and no edge leads back to its own node? And how many arrows can a directed graph have, if an arrow in each direction is allowed?", fields: [{ label: "Undirected", answer: 66 }, { label: "Directed", answer: 132 }], by: "[66, 132]", hint: "Each node can be linked with 11 others.", steps: ["$12 \\cdot 11 = 132$ ordered pairs.", "With arrows, A → B and B → A are two different ones: 132.", "Without arrows, they are the same edge: $132 / 2 = 66$."], slips: [
      s([72, 144], "[72, 144]", "$12 \\cdot 12$ contains edges from a node to itself. Each node has only 11 others."),
      s([132, 264], "[132, 264]", "Both are twice as large as they should be. Begin with the arrows: 12 nodes, and 11 targets for each."),
      s([66, 66], "[66, 66]", "The first one is right. With arrows, there are two for each pair."),
    ] },
    { id: "gb-c-sparse", title: "Almost empty", level: "Hard", ask: "An app has 1,000 users and 5,000 friendships. How many friends does a user have on average? And how many percent of all possible friendships exist? Two decimals are enough.", fields: [{ label: "Friends on average", answer: 10 }, { label: "Share, in %", answer: 1.001001 }], by: "[10, 100*5000/(1000*999/2)]", hint: "Each friendship gives a friend to two users.", steps: ["$2 \\cdot 5{,}000 / 1{,}000 = 10$ friends.", "Possible are $\\frac{1{,}000 \\cdot 999}{2} = 499{,}500$ friendships.", "$5{,}000 / 499{,}500 \\approx 1.00\\%$. Such a graph is called sparse."], slips: [
      s([5, 1.001001], "[5, 100*5000/(1000*999/2)]", "The share is right. Each friendship counts for two users, so the average is twice as large."),
      s([10, 0.500501], "[10, 100*5000/(1000*999)]", "The average is right. $1{,}000 \\cdot 999$ counts each possible friendship twice."),
      s([10, 0.01], "[10, 0.01]", "The average is right. 0.01 is the share as a decimal number. In percent, it is 1."),
    ] },
  ],
  "storing/list": [
    { id: "st-list", title: "Read the list", level: "Easy", ask: "An adjacency list says: A: B, C, D. B: A, D. C: A. D: A, B, E. E: D. How many names stand behind the colons? How many edges does the graph have? And what is the degree of D?", fields: [{ label: "Names", answer: 10 }, { label: "Edges", answer: 5 }, { label: "Degree of D", answer: 3 }], by: "[10, 5, 3]", hint: "The graph is undirected. Each edge stands in the list twice.", steps: ["$3 + 2 + 1 + 3 + 1 = 10$ names.", "A–B stands at A and at B. So there are $10 / 2 = 5$ edges.", "Behind D stand A, B and E: degree 3."], slips: [
      s([10, 10, 3], "[10, 10, 3]", "Names and degree are right. Each edge stands there twice, once at each end."),
      s([5, 5, 3], "[5, 5, 3]", "Edges and degree are right. The list itself has twice as many names."),
      s([10, 5, 4], "[10, 5, 4]", "The first two are right. The name before the colon doesn’t count: D is no neighbor of itself."),
    ] },
  ],
  "storing/matrix": [
    { id: "st-matrix", title: "Read the matrix", level: "Easy", ask: "The nodes are A, B, C and D, in this order. A row says where the arrows start, and a column where they arrive. $A = \\begin{pmatrix} 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 \\\\ 0 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\end{pmatrix}$ How many arrows are there? How many leave A? And how many arrive at C?", fields: [{ label: "Arrows", answer: 5 }, { label: "Leave A", answer: 2 }, { label: "Arrive at C", answer: 2 }], by: "[5, 2, 2]", hint: "Leaving: add up the row. Arriving: add up the column.", steps: ["There are five ones, and each one is an arrow.", "The first row has two ones: A → B and A → C.", "The third column has two ones: from A and from B."], slips: [
      s([5, 2, 1], "[5, 2, 1]", "The first two are right. You added up the row of C. It says where the arrows from C lead. For arrivals, take the column."),
      s([2.5, 2, 2], "[2.5, 2, 2]", "Don’t divide by 2. The matrix isn’t a mirror of itself, so each 1 is an arrow of its own."),
      s([5, 1, 2], "[5, 1, 2]", "You took the column of A. It says who points at A. For the arrows that leave, take the row."),
    ] },
  ],
  "storing/walks": [
    { id: "st-walks", title: "Two steps", level: "Moderate", ask: "Look at the picture. How many walks with exactly two steps lead from A back to A? How many from A to D? And how many from C back to C?", fields: [{ label: "A to A", answer: 2 }, { label: "A to D", answer: 1 }, { label: "C to C", answer: 3 }], by: "[2, 1, 3]", hint: "There and back over any neighbor is a walk with two steps.", steps: ["A–B–A and A–C–A: 2.", "Only A–C–D: 1.", "C–A–C, C–B–C and C–D–C: 3. On the diagonal of $A^2$ stand the degrees."], slips: [
      s([0, 1, 0], "[0, 1, 0]", "A to D is right. A walk may turn around: A–B–A counts."),
      s([2, 1, 2], "[2, 1, 2]", "The first two are right. From C, you can also go to D and back."),
      s([1, 1, 1], "[1, 1, 1]", "A to D is right. From A, you can go to B and back, or to C and back."),
    ] },
  ],
  "storing/passing": [
    { id: "st-pass", title: "One evening", level: "Easy", ask: "A shop asks 10 rupees. Its three neighbors ask 20, 30 and 40. In the evening, the shop takes the mean of its own price and those of its neighbors. What is its new price? And what would it be if the shop left out its own price?", fields: [{ label: "With its own price", answer: 25 }, { label: "Without it", answer: 30 }], by: "[25, 30]", hint: "How many numbers go into the mean?", steps: ["With its own price: $\\frac{10 + 20 + 30 + 40}{4} = 25$.", "Without it: $\\frac{20 + 30 + 40}{3} = 30$.", "In the second case, the shop forgets what it had before."], slips: [
      s([30, 25], "[30, 25]", "You mixed up the two answers."),
      s([33.333333, 30], "[100/3, 30]", "The second one is right. With its own price, there are four numbers, so divide by 4."),
      s([25, 25], "[25, 25]", "The first one is right. Without its own price, only three numbers are left: 20, 30 and 40."),
    ] },
  ],
  "storing/check": [
    { id: "st-c-cells", title: "Table or list", level: "Easy", ask: "An undirected graph has 50 nodes and 120 edges. How many fields does its matrix have? How many of them hold a 1? And how many names stand in the adjacency list?", fields: [{ label: "Fields", answer: 2500 }, { label: "Ones", answer: 240 }, { label: "Names", answer: 240 }], by: "[2500, 240, 240]", hint: "Each edge is written down twice, in both forms.", steps: ["$50 \\cdot 50 = 2{,}500$ fields.", "Two ones for each edge: $2 \\cdot 120 = 240$.", "Two names for each edge: 240, too. The list leaves out the 2,260 zeros."], slips: [
      s([2500, 120, 120], "[2500, 120, 120]", "The fields are right. In an undirected graph, each edge is written down at both ends."),
      s([100, 240, 240], "[100, 240, 240]", "Ones and names are right. The table has 50 rows with 50 fields each. Multiply."),
      s([1225, 240, 240], "[1225, 240, 240]", "Ones and names are right. 1,225 is the number of possible edges. The matrix has a field for each ordered pair, and also the diagonal."),
    ] },
    { id: "st-c-rows", title: "Row and column", level: "Moderate", ask: "Write the matrix for this picture in your mind. A row says where an arrow starts. What do you get if you add up row B? What if you add up column B? And how many ones are there in all?", fields: [{ label: "Row B", answer: 2 }, { label: "Column B", answer: 3 }, { label: "All ones", answer: 6 }], by: "[2, 3, 6]", hint: "Row B: the arrows that leave B. Column B: those that arrive.", steps: ["From B, arrows lead to C and to D: 2.", "At B, the arrows from A, C and D arrive: 3.", "6 arrows, so 6 ones."], slips: [
      s([3, 2, 6], "[3, 2, 6]", "The last one is right. You mixed up row and column. The row belongs to the start of the arrow."),
      s([5, 5, 6], "[5, 5, 6]", "The last one is right. You counted all arrows that touch B. Keep leaving and arriving apart."),
      s([2, 3, 12], "[2, 3, 12]", "Row and column are right. An arrow gives only one 1. Two for each edge is the rule for undirected graphs."),
    ] },
    { id: "st-c-diag", title: "The diagonal knows it", level: "Moderate", ask: "An undirected graph has the degrees 3, 3, 2, 2 and 2. What do you get if you add up the diagonal of $A^2$? And how many edges are there?", fields: [{ label: "Sum of the diagonal", answer: 12 }, { label: "Edges", answer: 6 }], by: "[12, 6]", hint: "In $A^2$, the diagonal counts the walks that go one step and come back.", steps: ["From a node, you can go to each neighbor and back. So the entry is the degree.", "$3 + 3 + 2 + 2 + 2 = 12$.", "Half of that: 6 edges."], slips: [
      s([30, 6], "[30, 6]", "The edges are right. You squared the degrees. There and back over the same edge is one walk, and not degree times degree."),
      s([12, 12], "[12, 12]", "The first one is right. Each edge counts for two nodes."),
      s([0, 6], "[0, 6]", "The edges are right. The diagonal of $A$ is 0, but that of $A^2$ isn’t."),
    ] },
    { id: "st-c-path", title: "Three in a row", level: "Moderate", ask: "Three places lie in a row: A–B–C. Work out $A^2$. What stands in row A, column C? What in row B, column B? And what in row A, column B?", fields: [{ label: "Row A, column C", answer: 1 }, { label: "Row B, column B", answer: 2 }, { label: "Row A, column B", answer: 0 }], by: "[1, 2, 0]", hint: "Ask for the walks with exactly two steps.", steps: ["A–B–C is the only walk with two steps from A to C.", "B–A–B and B–C–B: 2.", "From A to B, one step or three steps are possible, but never exactly two: 0."], slips: [
      s([0, 0, 1], "[0, 0, 1]", "These are the entries of $A$, for one step. The question is about $A^2$."),
      s([1, 1, 0], "[1, 1, 0]", "The first and the last one are right. From B, you can turn around at A or at C."),
      s([1, 2, 1], "[1, 2, 1]", "The first two are right. A and B are neighbors, but a walk with two steps goes past B or back to A."),
    ] },
    { id: "st-c-tri", title: "Around the triangle", level: "Hard", ask: "Three places, and each has a lane to both others. How many walks with exactly three steps lead from A back to A? And how many from A to B?", fields: [{ label: "A to A", answer: 2 }, { label: "A to B", answer: 3 }], by: "[2, 3]", hint: "Use $A^2$ first: 2 on the diagonal, and 1 everywhere else.", steps: ["Two steps: from A to A there are 2 walks, to B 1, and to C 1.", "Back to A in the third step, you must stand at B or C: $1 + 1 = 2$. These are the two ways around.", "To B, you must stand at A or C: $2 + 1 = 3$."], slips: [
      s([1, 3], "[1, 3]", "The second one is right. You can go around the triangle in two directions."),
      s([2, 1], "[2, 1]", "The first one is right. For the second one, A–B–A–B, A–C–A–B and A–B–C–B count."),
      s([2, 2], "[2, 2]", "The first one is right. For the second one, there is one more. Did you think of A–B–A–B?"),
    ] },
    { id: "st-c-big", title: "Half a million users", level: "Hard", ask: "A network has 500,000 users with 200 friends each. How many fields does the matrix have, in billions? How many ones, in millions? And how many percent of the fields hold a 1?", fields: [{ label: "Fields, in billions", answer: 250 }, { label: "Ones, in millions", answer: 100 }, { label: "Share, in %", answer: 0.04 }], by: "[500000**2 / 1e9, 500000*200 / 1e6, 100*200/500000]", hint: "$500{,}000 \\cdot 500{,}000$ is a 25 with ten zeros. A billion has nine.", steps: ["$500{,}000 \\cdot 500{,}000 = 250{,}000{,}000{,}000$ fields: 250 billion.", "Each row has 200 ones: $500{,}000 \\cdot 200$ is 100 million.", "$\\frac{200}{500{,}000} = 0.0004 = 0.04\\%$. All others are zeros."], slips: [
      s([250, 50, 0.02], "[250, 50, 0.02]", "The fields are right. You halved the ones. 50 million is the number of friendships, but each one stands in the matrix twice."),
      s([250, 100, 0.0004], "[250, 100, 200/500000]", "The first two are right. The share is asked for in percent, so multiply by 100."),
      s([0.25, 100, 40], "[0.25, 100, 100*100/250]", "The ones are right. Count the zeros of the fields again: 25 with ten zeros is 250 billion."),
    ] },
    { id: "st-c-rounds", title: "Two rounds", level: "Hard", ask: "The numbers in the picture are the values of the nodes. In each round, every node takes the mean of its own value and those of its neighbors, all at the same moment. What is the value of C after one round, and after two? And that of A after two?", fields: [{ label: "C after 1", answer: 4 }, { label: "C after 2", answer: 4.5 }, { label: "A after 2", answer: 3.5 }], by: "[4, 4.5, 3.5]", hint: "Work out all four new values first. Only then begin the second round.", steps: ["Round 1: C = $\\frac{6 + 0 + 0 + 10}{4} = 4$, A = B = $\\frac{0 + 6}{2} = 3$, and D = $\\frac{10 + 6}{2} = 8$.", "Round 2: C = $\\frac{4 + 3 + 3 + 8}{4} = 4.5$.", "A = $\\frac{3 + 4}{2} = 3.5$."], slips: [
      s([4, 3.5, 3.5], "[4, 3.5, 3.5]", "C after 1 and A are right. For C after 2, you used the old values of A, B and D. In the second round, they have changed as well."),
      s([3.333333, 6, 3.333333], "[10/3, 6, 10/3]", "You left out the own value of each node. Here, it belongs to the mean."),
      s([4, 4, 3], "[4, 4, 3]", "C after 1 is right. The other two are also from the first round. Go one more round."),
    ] },
    { id: "st-c-hops", title: "How far does it hear?", level: "Moderate", ask: "Ten nodes stand in a row, and each one is linked with the next. After how many rounds of message passing has the first node heard from the last one? And from how many nodes, itself included, does the fifth node know something after 3 rounds?", fields: [{ label: "Rounds", answer: 9 }, { label: "Nodes", answer: 7 }], by: "[9, 7]", hint: "News travels one edge per round.", steps: ["Between the first and the tenth node lie 9 edges.", "After 3 rounds, the fifth node hears from 3 nodes on each side.", "These are the nodes 2 to 8: 7 in all."], slips: [
      s([10, 7], "[10, 7]", "The second one is right. Count the edges between the nodes, and not the nodes."),
      s([9, 6], "[9, 6]", "The first one is right. The node itself also belongs to it."),
      s([9, 4], "[9, 4]", "The first one is right. News comes from both sides."),
    ] },
    { id: "st-c-perm", title: "Another numbering", level: "Hard", ask: "Six nodes can be written into the rows of a matrix in any order. How many orders are there? An undirected graph with 8 edges is written down in another order. How many ones does its matrix have now?", fields: [{ label: "Orders", answer: 720 }, { label: "Ones", answer: 16 }], by: "[math.factorial(6), 2*8]", hint: "The first row has 6 possibilities, and the second one 5.", steps: ["$6 \\cdot 5 \\cdot 4 \\cdot 3 \\cdot 2 \\cdot 1 = 720$ orders.", "The edges stay the same, only their fields move.", "So there are still $2 \\cdot 8 = 16$ ones."], slips: [
      s([36, 16], "[36, 16]", "The ones are right. 36 is the number of fields. For the orders, multiply 6, 5, 4, 3, 2 and 1."),
      s([720, 8], "[720, 8]", "The orders are right. Each edge gives two ones."),
      s([6, 16], "[6, 16]", "The ones are right. 6 are the choices for the first row. The other rows can change as well."),
    ] },
  ],
  "dags/acyclic": [
    { id: "dg-acyc", title: "Where does it turn?", level: "Easy", ask: "Look at the arrows. To how many nodes does no arrow lead? From how many does none lead away? And how many arrows does the cycle have?", fields: [{ label: "No arrow arrives", answer: 1 }, { label: "No arrow leaves", answer: 1 }, { label: "Arrows in the cycle", answer: 3 }], by: "[1, 1, 3]", hint: "Follow the arrows from A.", steps: ["No arrow leads to A. All others have at least one.", "From F, no arrow leads away.", "B → C → D → B has 3 arrows. So this graph is no DAG."], slips: [
      s([1, 1, 4], "[1, 1, 4]", "The first two are right. A → B isn’t a part of the cycle: nothing leads back to A."),
      s([2, 1, 3], "[2, 1, 3]", "Only at A does no arrow arrive. Look at B again: one comes from A, and one from D."),
      s([1, 2, 3], "[1, 2, 3]", "Only F has no arrow that leaves. D sends one back to B, and E one to F."),
    ] },
  ],
  "dags/topological": [
    { id: "dg-topo", title: "A small kitchen", level: "Moderate", ask: "Wash before Cut, Cut before Cook, Cook before Serve, and Rice before Serve. Rice can start at any time. How many orders for the five tasks are possible, if you do one at a time? And at which place does Serve always stand?", fields: [{ label: "Orders", answer: 4 }, { label: "Place of Serve", answer: 5 }], by: "[4, 5]", hint: "Four of the tasks have a fixed order. Where can Rice go?", steps: ["Wash, Cut, Cook, Serve must stand in this order.", "Rice can stand before Wash, before Cut, before Cook or before Serve: 4 orders.", "Everything has to be ready before Serve, so it is always the fifth."], slips: [
      s([5, 5], "[5, 5]", "The second one is right. Rice can’t stand after Serve."),
      s([120, 5], "[120, 5]", "The second one is right. 120 orders exist without any arrows. The arrows forbid most of them."),
      s([1, 5], "[1, 5]", "The second one is right. Rice isn’t tied to the other tasks, except to Serve."),
    ] },
  ],
  "dags/backward": [
    { id: "dg-back", title: "Used twice", level: "Moderate", ask: "$f = x \\cdot y + x$ with x = 3 and y = 4. What is f? What is the slope of f with respect to x? And with respect to y?", fields: [{ label: "f", answer: 15 }, { label: "Slope for x", answer: 5 }, { label: "Slope for y", answer: 3 }], by: "[15, 5, 3]", hint: "x is used twice: in the product, and in the sum.", steps: ["$3 \\cdot 4 + 3 = 15$.", "Through the product, x has the slope y = 4. Directly, it has the slope 1. Together 5.", "y is used only in the product: slope x = 3."], slips: [
      s([15, 4, 3], "[15, 4, 3]", "f and the slope for y are right. You followed only the arrow through the product. x also goes directly into the sum."),
      s([15, 1, 3], "[15, 1, 3]", "f and the slope for y are right. You followed only the direct arrow. The one through the product adds 4."),
      s([15, 5, 4], "[15, 5, 4]", "f and the slope for x are right. In $x \\cdot y$, the slope for y is the other factor: x = 3."),
    ] },
  ],
  "dags/check": [
    { id: "dg-c-in", title: "Before you begin", level: "Easy", ask: "An arrow means “before”. For how many tasks does E have to wait directly? With how many tasks can you begin? And how many tasks have nothing after them?", fields: [{ label: "Direct tasks before E", answer: 2 }, { label: "Can begin", answer: 2 }, { label: "Nothing after them", answer: 1 }], by: "[2, 2, 1]", hint: "Count the tips at E. Then look for nodes without a tip.", steps: ["At E, the arrows from B and from C arrive.", "A and B have no arrow that arrives.", "Only from F, no arrow leaves."], slips: [
      s([3, 2, 1], "[3, 2, 1]", "The last two are right. A has to be done before E as well, but only through C. The question asks for the direct ones."),
      s([2, 1, 1], "[2, 1, 1]", "The first and the last one are right. Two nodes have no arrow that arrives."),
      s([2, 2, 2], "[2, 2, 2]", "The first two are right. Both D and E have an arrow to F."),
    ] },
    { id: "dg-c-orders", title: "How many plans?", level: "Moderate", ask: "This is the same plan as in the question before. In how many different orders can the six tasks be done, one at a time?", fields: [{ label: "Orders", answer: 4 }], by: "[4]", hint: "Which tasks have to wait for each other, and which don’t?", steps: ["A and B come first, in any order: 2 possibilities.", "Then C. After that D and E, in any order: 2 possibilities. F is last.", "$2 \\cdot 2 = 4$."], slips: [
      s([2], "[2]", "There are two places where you can choose: at A and B, and at D and E."),
      s([720], "[720]", "$6!$ is the number of orders without arrows."),
      s([1], "[1]", "Some tasks don’t depend on each other. A and B can change places."),
    ] },
    { id: "dg-c-max", title: "As many arrows as possible", level: "Hard", ask: "A DAG has 5 nodes. How many arrows can it have at most, if two nodes share at most one arrow in each direction?", fields: [{ label: "Arrows", answer: 10 }], by: "[10]", hint: "Write the nodes in a topological order. Where may arrows lead?", steps: ["In a topological order, all arrows lead to the right.", "From the first node, 4 arrows are possible, then 3, 2, 1 and 0.", "$4 + 3 + 2 + 1 = 10$: one for each pair."], slips: [
      s([20], "[20]", "With arrows in both directions between two nodes, there is a cycle at once."),
      s([4], "[4]", "4 arrows are enough for a chain. But a node may also point to later nodes, past its neighbor."),
      s([25], "[25]", "This is the number of fields in the matrix. An arrow back or to itself closes a cycle."),
    ] },
    { id: "dg-c-paths", title: "Ways through the plan", level: "Hard", ask: "How many different paths lead from A to F along the arrows?", fields: [{ label: "Paths", answer: 5 }], by: "[5]", hint: "Go in topological order. The number of paths to a node is the sum over all nodes that point to it.", steps: ["To A: 1. To B: 1. To C: 1.", "To D: from B and from C, $1 + 1 = 2$. To E: from D, 2.", "To F: from C, D and E, $1 + 2 + 2 = 5$."], slips: [
      s([4], "[4]", "You forgot the arrow from C directly to F."),
      s([3], "[3]", "Three arrows arrive at F. But several paths lead to D and to E."),
      s([2], "[2]", "So many paths lead to D. From there, it goes on in two ways, and C has its own arrow to F."),
    ] },
    { id: "dg-c-time", title: "Alone or together", level: "Moderate", ask: "Task A takes 10 minutes and B 20. C takes 15 and can start only when A and B are done. D takes 5 and comes after A. How long does it take if one person does everything? And if there are enough people?", fields: [{ label: "One person", answer: 50 }, { label: "Enough people", answer: 35 }], by: "[50, 35]", hint: "With enough people, only the slowest chain counts.", steps: ["Alone: $10 + 20 + 15 + 5 = 50$ minutes.", "Together: A and B start at the same time. C can start after 20 minutes.", "C is ready after $20 + 15 = 35$ minutes. D has been ready since minute 15."], slips: [
      s([50, 45], "[50, 45]", "The first one is right. A and B can run at the same time, so C doesn’t have to wait for the sum of both."),
      s([50, 25], "[50, 25]", "The first one is right. C waits for B as well, and B takes longer than A."),
      s([50, 50], "[50, 50]", "The first one is right. With enough people, A and B can run side by side."),
    ] },
    { id: "dg-c-grad", title: "One weight", level: "Moderate", ask: "$L = (w \\cdot x - y)^2$ with w = 2, x = 3 and y = 4. What is L? And what is the slope of L with respect to w?", fields: [{ label: "L", answer: 4 }, { label: "Slope for w", answer: 12 }], by: "[4, 12]", hint: "Go back in steps: first the square, then the difference, then the product.", steps: ["$2 \\cdot 3 - 4 = 2$, and $2^2 = 4$.", "The square has the slope $2 \\cdot 2 = 4$. The subtraction passes it on.", "The product has the slope x = 3: $4 \\cdot 3 = 12$."], slips: [
      s([4, 4], "[4, 4]", "L is right. You stopped at the difference. One step is missing: the product, with the slope x."),
      s([4, 6], "[4, 6]", "L is right. The slope of the square is $2 \\cdot 2 = 4$, and not 2."),
      s([4, 8], "[4, 8]", "L is right. In $w \\cdot x$, the slope for w is x = 3, and not w itself."),
    ] },
    { id: "dg-c-share", title: "One value, two arrows", level: "Hard", ask: "$s = x + 1$ and $f = s \\cdot x$ with x = 4. What is f? And what is its slope with respect to x?", fields: [{ label: "f", answer: 20 }, { label: "Slope for x", answer: 9 }], by: "[20, 9]", hint: "Two arrows leave x: one to s, and one to f.", steps: ["$s = 5$ and $f = 5 \\cdot 4 = 20$.", "Through s: the slope of f for s is x = 4, times 1. That is 4.", "Directly: the slope is s = 5. Together $4 + 5 = 9$."], slips: [
      s([20, 4], "[20, 4]", "f is right. You only followed the arrow through s."),
      s([20, 5], "[20, 5]", "f is right. You only followed the direct arrow."),
      s([20, 20], "[20, 20]", "f is right. You multiplied the two parts. Along a path, slopes are multiplied. Over several paths, they are added."),
    ] },
    { id: "dg-c-stop", title: "The plan gets stuck", level: "Moderate", ask: "You sort this plan topologically: take a node without open arrows, cross it out, and repeat. How many nodes can you cross out before you get stuck? And how many are left?", fields: [{ label: "Crossed out", answer: 2 }, { label: "Left", answer: 4 }], by: "[2, 4]", hint: "Start with A. When you get to the cycle, stop.", steps: ["A has no arrow that arrives. After that, B is free.", "C waits for B and for E. E waits for D, and D for C. Nobody can begin.", "F isn’t on the cycle, but it waits for E. So C, D, E and F are left."], slips: [
      s([3, 3], "[3, 3]", "F isn’t on the cycle, but it can’t be crossed out either: it waits for E."),
      s([0, 6], "[0, 6]", "A can be crossed out at once, and then B."),
      s([2, 3], "[2, 3]", "The first one is right. F is left as well, because it waits for E."),
    ] },
    { id: "dg-c-reuse", title: "Why backward is fast", level: "Hard", ask: "A calculation has 10 steps in a row. Each step uses the value before it twice, so two arrows lead from each value to the next one. How many different paths lead from the first value to the last? And how many values does the backward pass visit, if it handles each of the 11 values once?", fields: [{ label: "Paths", answer: 1024 }, { label: "Values", answer: 11 }], by: "[1024, 11]", hint: "At each step, there are two possibilities.", steps: ["$2 \\cdot 2 \\cdot \\ldots \\cdot 2 = 2^{10} = 1{,}024$ paths.", "The backward pass adds up at each value, and then goes on with one number.", "So it visits 11 values, and not 1,024 paths. That is the reason why it is used."], slips: [
      s([20, 11], "[20, 11]", "The second one is right. 20 is the number of arrows. For the paths, the possibilities are multiplied."),
      s([1024, 1024], "[1024, 1024]", "The first one is right. The backward pass doesn’t follow each path on its own."),
      s([100, 11], "[100, 11]", "The second one is right. You calculated $10^2$. There are 2 possibilities, ten times in a row."),
    ] },
  ],
  "searching/breadth": [
    { id: "sg-bfs", title: "Level by level", level: "Moderate", ask: "Breadth-first search starts at A. Neighbors join the queue in the order of the alphabet. How many edges is G away from A? How many nodes are exactly 2 away? And as which one in the order is E visited, if A is the first?", fields: [{ label: "Distance of G", answer: 3 }, { label: "Nodes at distance 2", answer: 2 }, { label: "Place of E", answer: 5 }], by: "[3, 2, 5]", hint: "Write the distance beside each node, level by level.", steps: ["Distance 1: B and D. Distance 2: C and E.", "Distance 3: F and G.", "The order is A, B, D, C, E, F, G. E is the fifth."], slips: [
      s([4, 2, 5], "[4, 2, 5]", "The last two are right. There is a shorter way to G: A–B–E–G or A–D–E–G."),
      s([3, 4, 5], "[3, 4, 5]", "Distance and place are right. B and D are only 1 away."),
      s([3, 2, 4], "[3, 2, 4]", "The first two are right. C and E both join the queue when B is searched. C comes first in the alphabet, so E is one place later."),
    ] },
  ],
  "searching/depth": [
    { id: "sg-dfs", title: "As deep as it goes", level: "Moderate", ask: "The same graph, but now depth-first search from A. Of several new neighbors, take the first one in the alphabet. As which one is G visited, if A is the first? And D?", fields: [{ label: "Place of G", answer: 5 }, { label: "Place of D", answer: 7 }], by: "[5, 7]", hint: "Go from A to B, from there to C, and then on as far as possible.", steps: ["A, B, C, F, G: from C, only F is new, and then G.", "From G, only E is new: sixth. From E, only D is new: seventh.", "D is a direct neighbor of A, and it still comes last."], slips: [
      s([7, 3], "[7, 3]", "This is the order of breadth-first search. Here, go on from B at once, and don’t look at D yet."),
      s([5, 6], "[5, 6]", "G is right. From G, it goes to E first, and only from there to D."),
      s([4, 6], "[4, 6]", "A counts as the first one, so both are one place later."),
    ] },
  ],
  "searching/bipartite": [
    { id: "sg-bip", title: "Two sides", level: "Moderate", ask: "There are rings with 4, 5, 6, 7 and 8 nodes. How many of these five rings can be colored with two colors, so that neighbors always differ? In another graph, each of 3 dairies has a lane to each of 4 shops, and there are no other lanes. How many lanes are there?", fields: [{ label: "Rings", answer: 3 }, { label: "Lanes", answer: 12 }], by: "[3, 12]", hint: "Walk around a ring, and change the color with every step. What must be true when you come back?", steps: ["Around a ring, the colors change with each step. At the end, it only fits with an even number of nodes.", "4, 6 and 8 work: 3 rings.", "$3 \\cdot 4 = 12$ lanes."], slips: [
      s([2, 12], "[2, 12]", "The lanes are right. 5 and 7 are the rings that don’t work."),
      s([3, 21], "[3, 21]", "The rings are right. 21 lanes would be there if all 7 nodes were linked with each other. Dairies aren’t linked with dairies."),
      s([3, 7], "[3, 7]", "The rings are right. You added 3 and 4. Each dairy has 4 lanes."),
    ] },
  ],
  "searching/check": [
    { id: "sg-c-queue", title: "A look into the queue", level: "Easy", ask: "Breadth-first search starts at A. A and B have been searched. How many nodes are in the queue now? And how many edges is F away from A?", fields: [{ label: "In the queue", answer: 3 }, { label: "Distance of F", answer: 3 }], by: "[3, 3]", hint: "Which nodes have been seen from A or B, but not searched yet?", steps: ["From A, the nodes B, C and D joined the queue. B has left it again.", "B has added E. So C, D and E are waiting: 3.", "A–B–E–F: 3 edges."], slips: [
      s([2, 3], "[2, 3]", "The distance is right. From B, E has joined as well."),
      s([4, 3], "[4, 3]", "The distance is right. B itself has left the queue. F hasn’t been seen by anybody yet."),
      s([3, 4], "[3, 4]", "The queue is right. Count the edges on the way, and not the nodes."),
    ] },
    { id: "sg-c-grid", title: "A town like a chessboard", level: "Moderate", ask: "16 crossings form a square of 4 by 4. Neighbors to the left, right, up and down are linked. How many edges is one corner away from the opposite corner? And how many crossings are exactly 3 edges away from a corner?", fields: [{ label: "Corner to corner", answer: 6 }, { label: "Exactly 3 away", answer: 4 }], by: "[6, 4]", hint: "Call the corner (0, 0). The distance of (x, y) is x + y.", steps: ["The opposite corner is (3, 3): $3 + 3 = 6$.", "x + y = 3 holds for (0, 3), (1, 2), (2, 1) and (3, 0).", "So there are 4 crossings, on a diagonal."], slips: [
      s([8, 4], "[8, 4]", "The second one is right. Between 4 crossings in a row lie only 3 edges."),
      s([6, 3], "[6, 3]", "The first one is right. (0, 3) and (3, 0) both belong to it, and two more."),
      s([3, 4], "[3, 4]", "The second one is right. There are no diagonal lanes, so go 3 to the side and 3 up."),
    ] },
    { id: "sg-c-back", title: "Walking back", level: "Moderate", ask: "Depth-first search starts at A, and takes neighbors in the order of the alphabet. As which one is E visited, if A is the first? And how many steps back were necessary before that?", fields: [{ label: "Place of E", answer: 5 }, { label: "Steps back before E", answer: 3 }], by: "[5, 3]", hint: "Write down every step, also the steps back.", steps: ["A, B, C. C is a dead end: back to B.", "D is a dead end: back to B, and from there back to A.", "Then E, as the fifth. That’s 3 steps back."], slips: [
      s([3, 0], "[3, 0]", "This is breadth-first search. Depth-first finishes everything behind B before it goes to E."),
      s([5, 2], "[5, 2]", "The place is right. After D, two steps back are necessary: to B, and then to A."),
      s([5, 4], "[5, 4]", "The place is right. Going from C to D takes one step back and one step forward."),
    ] },
    { id: "sg-c-memory", title: "Which one needs more memory?", level: "Hard", ask: "In a tree, two edges lead from each node down to new nodes, 10 levels deep. How many nodes are on the last level? They are all in the queue of a breadth-first search at the same time. And how many nodes are on the path from the root to one of them, both ends included? A depth-first search only remembers this path.", fields: [{ label: "Last level", answer: 1024 }, { label: "On the path", answer: 11 }], by: "[1024, 11]", hint: "Level 1 has 2 nodes, and level 2 has 4.", steps: ["The last level has $2^{10} = 1{,}024$ nodes.", "The path has the root and one node on each of the 10 levels: 11.", "On very wide graphs, depth-first search needs far less memory."], slips: [
      s([2047, 11], "[2047, 11]", "The path is right. 2,047 is the number of all nodes on all levels together."),
      s([20, 11], "[20, 11]", "The path is right. On each level, the number doubles. So multiply ten times by 2."),
      s([1024, 10], "[1024, 10]", "The level is right. The root is on the path, too."),
    ] },
    { id: "sg-c-comp", title: "Start again", level: "Moderate", ask: "A graph has 12 nodes and consists of components with 5, 4, 2 and 1 nodes. A search finds only what is connected with its start. How often do you have to start a new search until all nodes are found? And for how many pairs of nodes is there a path between them?", fields: [{ label: "Searches", answer: 4 }, { label: "Connected pairs", answer: 17 }], by: "[4, 10+6+1]", hint: "Within a component with 5 nodes, there are $\\frac{5 \\cdot 4}{2}$ pairs.", steps: ["One search for each component: 4.", "Pairs: 10 in the first, 6 in the second, 1 in the third and 0 in the last.", "$10 + 6 + 1 = 17$."], slips: [
      s([3, 17], "[3, 17]", "The pairs are right. The first start counts as well, and the single node needs a search of its own."),
      s([4, 66], "[4, 66]", "The searches are right. 66 are all pairs of 12 nodes. Between two components, there is no path."),
      s([4, 34], "[4, 34]", "The searches are right. You counted each pair twice."),
    ] },
    { id: "sg-c-odd", title: "One edge too many", level: "Hard", ask: "How many edges does the shortest cycle in this graph have? And how many edges do you have to remove at least, so that two colors are enough?", fields: [{ label: "Shortest cycle", answer: 3 }, { label: "Edges to remove", answer: 1 }], by: "[3, 1]", hint: "Look for a ring with an odd length. Which edge lies on all of them?", steps: ["A, B and E form a triangle: 3 edges.", "A–B–C–D–E–A is odd as well, with 5 edges. B–C–D–E–B has 4 and does no harm.", "Both odd rings contain A–B. Without this edge, only the ring with 4 edges is left. So 1 is enough."], slips: [
      s([4, 1], "[4, 1]", "The second one is right. There is a shorter cycle in the upper part."),
      s([3, 2], "[3, 2]", "The first one is right. One edge lies on both odd cycles. Remove that one."),
      s([5, 1], "[5, 1]", "The second one is right. 5 edges has the ring around the outside. It isn’t the shortest one."),
    ] },
    { id: "sg-c-walk", title: "Hari’s whole walk", level: "Moderate", ask: "On another day, Hari searches the old town by depth-first search again, but this time he starts at E. Of several new neighbors, he takes the first one in the alphabet. How often does he walk a lane back until he has seen all eight places? And how many lanes does he walk in all, forward and back? He stops at the last new place.", fields: [{ label: "Lanes back", answer: 2 }, { label: "Lanes in all", answer: 9 }], by: "[2, 7 + 2]", hint: "He goes forward once for each new place.", steps: ["E, G, D, B, C, A, F: from D he goes to B, and from C to A, because they come first in the alphabet.", "F is a dead end. Back to A, and back to C: that’s 2. Then H.", "2 lanes back and 7 forward: 9."], slips: [
      s([2, 7], "[2, 7]", "The lanes back are right. The question asks for both together."),
      s([1, 8], "[1, 8]", "At D, both B and F are new. He takes B, the first one in the alphabet. Then the way ends at F, and H is two steps back."),
      s([5, 12], "[5, 12]", "This is the walk that starts at A. Now he starts at E."),
    ] },
    { id: "sg-c-cost", title: "List or matrix", level: "Hard", ask: "A graph has 10,000 nodes and 50,000 edges. With a matrix, breadth-first search reads a whole row for each node. How many fields does it read in all, in millions? With a list, it reads each name once. How many times as many fields does the matrix need?", fields: [{ label: "Fields, in millions", answer: 100 }, { label: "Times as many", answer: 1000 }], by: "[100, 1000]", hint: "Each edge stands in the list twice.", steps: ["$10{,}000 \\cdot 10{,}000 = 100$ million fields.", "The list has $2 \\cdot 50{,}000 = 100{,}000$ names.", "$100{,}000{,}000 / 100{,}000 = 1{,}000$ times as many."], slips: [
      s([100, 2000], "[100, 2000]", "The fields are right. Each edge stands in the list twice, so there are 100,000 names."),
      s([1, 10], "[1, 10]", "$10{,}000 \\cdot 10{,}000$ has eight zeros. That’s 100 million."),
      s([50, 500], "[50, 500]", "Breadth-first search reads the whole row of each node, also the half behind the diagonal."),
    ] },
    { id: "sg-c-rec", title: "People and teas", level: "Hard", ask: "In a graph of guests and teas, an edge means “likes”. Dev likes 3 teas. Each of them is liked by 4 other guests, and each of those likes 5 teas that Dev doesn’t know. Suppose that all these guests and teas are different. How many guests are exactly 2 edges away from Dev? And how many teas are exactly 3 edges away?", fields: [{ label: "Guests", answer: 12 }, { label: "New teas", answer: 60 }], by: "[3*4, 3*4*5]", hint: "Go one edge at a time, and see how many new nodes each node brings.", steps: ["One edge: 3 teas.", "Two edges: $3 \\cdot 4 = 12$ guests.", "Three edges: $12 \\cdot 5 = 60$ teas. A recommendation picks from these."], slips: [
      s([7, 12], "[7, 12]", "You added. Each of the 3 teas has 4 other guests, so multiply."),
      s([12, 5], "[12, 5]", "The guests are right. Each of the 12 brings 5 teas."),
      s([4, 20], "[4, 20]", "You followed only one of Dev’s three teas."),
    ] },
  ],
  "shortest-paths/dijkstra": [
    { id: "sp-dij", title: "From A to everywhere", level: "Moderate", ask: "The numbers are minutes. How long does the fastest way from A to B take? And to D? And to E?", fields: [{ label: "To B", answer: 3 }, { label: "To D", answer: 8 }, { label: "To E", answer: 11 }], by: "[3, 8, 11]", hint: "Fix the smallest number first. After A, that is C.", steps: ["C is fixed at 1. From there, B improves from 4 to $1 + 2 = 3$.", "D: over B, $3 + 5 = 8$. Over C, it would be 9.", "E: over D, $8 + 3 = 11$. Over C, it would be 13."], slips: [
      s([4, 9, 13], "[4, 9, 13]", "You took the ways with the fewest edges. The detour over C to B saves a minute, and the others gain from it."),
      s([3, 9, 12], "[3, 9, 12]", "B is right. D improves over B: $3 + 5 = 8$. Then E improves, too."),
      s([3, 8, 13], "[3, 8, 13]", "B and D are right. Over D, E is reached earlier than directly from C."),
    ] },
  ],
  "shortest-paths/bellman-ford": [
    { id: "sp-bf", title: "Below zero", level: "Moderate", ask: "Costs may be negative here. What does the cheapest way from S to A cost? And to T? How many rounds through all edges does Bellman-Ford need at most for 4 nodes?", fields: [{ label: "To A", answer: 1 }, { label: "To T", answer: 3 }, { label: "Rounds", answer: 3 }], by: "[1, 3, 3]", hint: "Test the way to A that goes over B.", steps: ["S → B → A: $4 - 3 = 1$. That beats the direct way with 6.", "S → B → A → T: $1 + 2 = 3$. S → B → T costs 9.", "A path through 4 nodes has at most 3 edges, so 3 rounds are enough."], slips: [
      s([6, 8, 3], "[6, 8, 3]", "The rounds are right. Over B, the way to A costs only $4 - 3$."),
      s([1, 3, 4], "[1, 3, 4]", "The costs are right. A path without a cycle has at most one edge less than there are nodes."),
      s([1, 9, 3], "[1, 9, 3]", "A and the rounds are right. For T, go on from A, and not from B."),
    ] },
  ],
  "shortest-paths/a-star": [
    { id: "sp-astar", title: "Two estimates", level: "Moderate", ask: "A cart stands at the crossing (3, 2) and has gone 6 blocks. The goal is (8, 6). How many blocks are left at least, if it can only go along the streets? What is f, the sum of the way behind and the estimate? And how large is the estimate as a straight line? Two decimals are enough.", fields: [{ label: "Blocks left", answer: 9 }, { label: "f", answer: 15 }, { label: "Straight line", answer: 6.403124 }], by: "[9, 15, math.sqrt(41)]", hint: "Along the streets: the steps to the right plus the steps up.", steps: ["$(8 - 3) + (6 - 2) = 5 + 4 = 9$ blocks.", "$f = 6 + 9 = 15$.", "$\\sqrt{5^2 + 4^2} = \\sqrt{41} \\approx 6.40$. This is smaller, so it is allowed as well, but it helps less."], slips: [
      s([14, 20, 6.403124], "[14, 20, math.sqrt(41)]", "The straight line is right. You added the coordinates of the goal. Take the differences to where the cart is."),
      s([9, 9, 6.403124], "[9, 9, math.sqrt(41)]", "Blocks and straight line are right. For f, add the 6 blocks that lie behind the cart."),
      s([9, 15, 9], "[9, 15, 9]", "The first two are right. The straight line is shorter than the way along the streets: use the theorem of Pythagoras."),
    ] },
  ],
  "shortest-paths/longest": [
    { id: "sp-long", title: "What decides the end", level: "Moderate", ask: "A takes 3 hours and B 5. C takes 6 and comes after A. D takes 2 and comes after A and B. E takes 4 and comes after C and D. After how many hours is everything done, if there are enough people? And by how many hours may D start later without delaying the end?", fields: [{ label: "Everything is done", answer: 13 }, { label: "Spare time of D", answer: 2 }], by: "[13, 2]", hint: "Work out the earliest end of each task, in topological order.", steps: ["A ends at 3, B at 5, C at 9, and D at $5 + 2 = 7$.", "E waits for C: $9 + 4 = 13$.", "D is ready at 7, and it is needed at 9. So it has 2 hours to spare."], slips: [
      s([20, 2], "[20, 2]", "The spare time is right. 20 is the sum of all tasks. Some of them run at the same time."),
      s([11, 0], "[11, 0]", "You followed B, D and E. The path over A, C and E is longer."),
      s([13, 4], "[13, 4]", "The end is right. D can’t start at 3: it also waits for B, which ends at 5."),
    ] },
  ],
  "shortest-paths/check": [
    { id: "sp-c-closed", title: "A lane is closed", level: "Moderate", ask: "This is Hari’s town, but the lane between the Park and the Bakery is closed today. How many minutes does the fastest way from the Depot (D) to the Bakery (B) take now? And to the Harbor (H)?", fields: [{ label: "To the Bakery", answer: 13 }, { label: "To the Harbor", answer: 15 }], by: "[13, 15]", hint: "Up to the Park, nothing has changed: D 0, M 3, S 4, L 7, P 8.", steps: ["To B: over M, $3 + 10 = 13$. Over L, $7 + 6 = 13$ as well.", "To H: over P, $8 + 7 = 15$.", "Over B, it would be $13 + 3 = 16$. So 15."], slips: [
      s([10, 13], "[10, 13]", "These are the times with the lane between P and B. It is closed."),
      s([13, 16], "[13, 16]", "The Bakery is right. The way over the Park reaches the Harbor one minute earlier."),
      s([14, 15], "[14, 15]", "The Harbor is right. To the Bakery, there is a way over the Market that takes 13."),
    ] },
    { id: "sp-c-order", title: "Who is fixed when?", level: "Moderate", ask: "Dijkstra’s algorithm starts at A. How far is B? How far is E? And as which node is B fixed, if A is the first?", fields: [{ label: "To B", answer: 6 }, { label: "To E", answer: 12 }, { label: "Place of B", answer: 4 }], by: "[6, 12, 4]", hint: "After A, C is fixed, with 3.", steps: ["C is fixed at 3, and D at $3 + 2 = 5$.", "B improves from 7 to $5 + 1 = 6$, and is fixed as the fourth node.", "E: over B, $6 + 6 = 12$. Over D, it would be 14."], slips: [
      s([7, 13, 4], "[7, 13, 4]", "You took the direct way to B. Over C and D, it takes $3 + 2 + 1$."),
      s([6, 14, 4], "[6, 14, 4]", "B is right, and so is its place. E improves once more when B is fixed."),
      s([6, 12, 2], "[6, 12, 2]", "The distances are right. B stands at 7 at first. C with 3 and D with 5 are fixed before it."),
    ] },
    { id: "sp-c-ring", title: "Round and round", level: "Easy", ask: "A cycle has the weights 4, −6 and 1. What does one round cost? And what do 10 rounds cost?", fields: [{ label: "One round", answer: -1 }, { label: "Ten rounds", answer: -10 }], by: "[-1, -10]", hint: "Add up the three weights, with their signs.", steps: ["$4 - 6 + 1 = -1$.", "Ten rounds: $10 \\cdot (-1) = -10$.", "With each round, it gets cheaper. So there is no cheapest way at all."], slips: [
      s([11, 110], "[11, 110]", "You lost the minus sign of the 6."),
      s([-1, -1], "[-1, -1]", "The first one is right. Each round costs −1 again."),
      s([1, 10], "[1, 10]", "Check the sign: 4 and 1 together are 5, and 6 is more than that."),
    ] },
    { id: "sp-c-work", title: "How much work?", level: "Moderate", ask: "A graph has 50 nodes and 300 arrows. How many rounds does Bellman-Ford need at most to find all distances? And how many times does it look at an arrow in these rounds?", fields: [{ label: "Rounds", answer: 49 }, { label: "Looks at an arrow", answer: 14700 }], by: "[49, 14700]", hint: "A path without a cycle visits each node at most once.", steps: ["A path through 50 nodes has at most 49 edges.", "In each round, it looks at all 300 arrows.", "$49 \\cdot 300 = 14{,}700$."], slips: [
      s([50, 15000], "[50, 15000]", "Between 50 nodes in a row lie 49 edges. One more round only serves to find negative cycles."),
      s([49, 349], "[49, 349]", "The rounds are right. In each round, all arrows are looked at, so multiply."),
      s([300, 15000], "[300, 15000]", "The number of rounds depends on the nodes, and not on the arrows."),
    ] },
    { id: "sp-c-heur", title: "A bad estimate", level: "Hard", ask: "A* can choose between two ways. On the first one, the cart has gone 4 minutes, and the estimate for the rest is 6. In truth, only 3 are left. On the second one, it has gone 5 minutes, and the estimate is 3. In truth, 4 are left. What is f for the first way? And for the second one? A* follows the smaller f and arrives. By how many minutes is its way too long?", fields: [{ label: "f of the first", answer: 10 }, { label: "f of the second", answer: 8 }, { label: "Too long by", answer: 2 }], by: "[10, 8, 2]", hint: "f uses the estimates. For the last question, compare the true totals.", steps: ["$4 + 6 = 10$ and $5 + 3 = 8$. A* takes the second way.", "It arrives after $5 + 4 = 9$ minutes. 9 is still below 10, so it never looks at the first way.", "The first way would have taken $4 + 3 = 7$. The estimate of 6 was too large, and that costs 2 minutes."], slips: [
      s([7, 9, 2], "[7, 9, 2]", "The last one is right. 7 and 9 are the true totals. A* doesn’t know them, it only has the estimates."),
      s([10, 8, 0], "[10, 8, 0]", "The first two are right. But the second way takes 9 minutes in truth, and the first one 7."),
      s([10, 8, 1], "[10, 8, 1]", "The first two are right. Compare the true totals: $5 + 4$ and $4 + 3$."),
    ] },
    { id: "sp-c-log", title: "The safest way", level: "Hard", ask: "Glass bottles survive the first lane with a probability of 0.9, and the second one with 0.8. The direct lane is bad: 0.7. What is the largest probability that a bottle arrives whole? To use Dijkstra, each lane gets the weight $-\\ln p$. What is the sum of the weights on the better way? Two decimals are enough.", fields: [{ label: "Probability", answer: 0.72 }, { label: "Sum of the weights", answer: 0.328504 }], by: "[0.72, -math.log(0.72)]", hint: "Along a way, probabilities are multiplied. The logarithm turns this into a sum.", steps: ["Over two lanes: $0.9 \\cdot 0.8 = 0.72$. That’s more than 0.7.", "$-\\ln 0.9 - \\ln 0.8 = 0.105 + 0.223$.", "Together 0.33. The shortest way in these weights is the safest one."], slips: [
      s([0.7, 0.356675], "[0.7, -math.log(0.7)]", "The direct lane is a little worse: compare $0.9 \\cdot 0.8$ with 0.7."),
      s([1.7, 0.328504], "[1.7, -math.log(0.72)]", "The sum is right. Probabilities along a way are multiplied, and never above 1."),
      s([0.72, 0.28], "[0.72, 0.28]", "The probability is right. The weight isn’t $1 - p$, but the negative logarithm."),
    ] },
    { id: "sp-c-slack", title: "A late delivery", level: "Moderate", ask: "In a plan, a task has 6 minutes to spare. By how many minutes does the end move if this task takes 10 minutes longer? And if it takes only 5 minutes longer?", fields: [{ label: "10 minutes longer", answer: 4 }, { label: "5 minutes longer", answer: 0 }], by: "[4, 0]", hint: "The spare time is used up first.", steps: ["The first 6 minutes don’t matter to anybody.", "$10 - 6 = 4$ minutes delay.", "5 is less than 6: no delay."], slips: [
      s([10, 5], "[10, 5]", "This would be true for a task without spare time, on the longest path."),
      s([6, 0], "[6, 0]", "The second one is right. 6 minutes are absorbed. The rest is the delay."),
      s([4, 1], "[4, 1]", "The first one is right. 5 minutes fit into the 6 that are free."),
    ] },
    { id: "sp-c-circle", title: "Looking in all directions", level: "Hard", ask: "On an open field, each step goes up, down, left or right. How many squares are at most 3 steps away from the start, with the start itself? Dijkstra may have to search all of them for a goal that is 3 steps away. How many squares lie on a straight way of 3 steps to the goal, both ends included?", fields: [{ label: "At most 3 steps away", answer: 25 }, { label: "On the way", answer: 4 }], by: "[25, 4]", hint: "Exactly 1 step away are 4 squares, and exactly 2 steps away are 8.", steps: ["$1 + 4 + 8 + 12 = 25$ squares.", "On the way lie the start and 3 more: 4.", "With a good estimate, A* searches little more than the way itself."], slips: [
      s([24, 4], "[24, 4]", "The way is right. The start belongs to it, too."),
      s([49, 4], "[49, 4]", "The way is right. $7 \\cdot 7$ is a whole square. Its corners are 6 steps away."),
      s([25, 3], "[25, 3]", "The squares are right. Three steps connect four squares."),
    ] },
    { id: "sp-c-money", title: "Money out of nothing", level: "Hard", ask: "Somebody changes rupees into dollars, then into euros, and back into rupees. In a clumsy bank, the three rates multiply the amount by 0.9, 1.2 and 0.95. By how many percent does the money grow in one round? Each exchange gets the weight $-\\ln$ of its rate. What is the sum around the cycle? Two decimals are enough.", fields: [{ label: "Growth, in %", answer: 2.6 }, { label: "Sum of the weights", answer: -0.025668 }], by: "[2.6, -math.log(1.026)]", hint: "Multiply the three rates first.", steps: ["$0.9 \\cdot 1.2 \\cdot 0.95 = 1.026$: 2.6% more.", "$-\\ln 1.026 \\approx -0.03$.", "A gain is a negative cycle. Bellman-Ford finds it."], slips: [
      s([2.6, 0.025668], "[2.6, -math.log(1/1.026)]", "The growth is right. Check the sign: the logarithm of a number above 1 is positive, and there is a minus before it."),
      s([5, -0.04879], "[5, -math.log(1.05)]", "You added the changes: −10, +20 and −5. Rates have to be multiplied."),
      s([102.6, -0.025668], "[102.6, -math.log(1.026)]", "The sum is right. 102.6% is the whole amount. It has grown by 2.6%."),
    ] },
  ],
  "spanning-trees/tree": [
    { id: "tr-tree", title: "Count the cables", level: "Easy", ask: "Twelve houses should be connected with as few cables as possible. How many does it take? Already, 20 cables have been laid, and all houses are connected. How many can be removed without cutting off anybody?", fields: [{ label: "Cables needed", answer: 11 }, { label: "Can be removed", answer: 9 }], by: "[11, 9]", hint: "The first cable connects two houses, and every other one adds one house.", steps: ["$12 - 1 = 11$ cables.", "As long as there are more, there is a ring.", "$20 - 11 = 9$."], slips: [
      s([12, 8], "[12, 8]", "With 12 cables, there is a ring already. One less is enough."),
      s([11, 8], "[11, 8]", "The first one is right. $20 - 11$ is 9."),
      s([66, 0], "[66, 0]", "66 cables would link each house with every other one. It is enough if the power can pass through a house."),
    ] },
  ],
  "spanning-trees/kruskal": [
    { id: "tr-kruskal", title: "The cheapest one that fits", level: "Moderate", ask: "Use Kruskal’s algorithm. What does the cheapest network cost? And what does the first edge cost that is skipped, because it would close a ring?", fields: [{ label: "Cost", answer: 22 }, { label: "First one skipped", answer: 5 }], by: "[2+3+4+6+7, 5]", hint: "Go through the edges from the cheapest to the most expensive one.", steps: ["D–E for 2, A–B for 3 and B–C for 4 are taken.", "A–C for 5 would close the ring A–B–C. It is skipped.", "D–F for 6 and C–E for 7 complete the tree: 22."], slips: [
      s([20, 7], "[20, 7]", "You took A–C for 5. Then A, B and C form a ring, and the two halves of the graph aren’t connected."),
      s([44, 5], "[44, 5]", "The skipped one is right. 44 is the price of all edges together."),
      s([23, 5], "[23, 5]", "The skipped one is right. You connected the halves with B–D for 8. C–E costs only 7."),
    ] },
  ],
  "spanning-trees/prim": [
    { id: "tr-prim", title: "Start at F", level: "Moderate", ask: "The same graph, but now with Prim’s algorithm, starting at F. What does the third edge cost that is taken? And what does the whole tree cost?", fields: [{ label: "Third edge", answer: 7 }, { label: "Cost", answer: 22 }], by: "[7, 22]", hint: "From F, two edges lead away: 6 and 9.", steps: ["F–D for 6, then D–E for 2.", "Now B–D for 8 and C–E for 7 lead out of the tree, and E–F would close a ring. So 7 is the third one.", "Then B–C for 4 and A–B for 3. Together 22, as with Kruskal."], slips: [
      s([4, 22], "[4, 22]", "The cost is right. B–C for 4 doesn’t touch the tree yet. Prim only takes edges that start in the tree."),
      s([8, 23], "[8, 23]", "B–D for 8 leads out of the tree, but C–E is cheaper."),
      s([7, 20], "[7, 20]", "The third edge is right. Add up all five edges: 6, 2, 7, 4 and 3."),
    ] },
  ],
  "spanning-trees/check": [
    { id: "tr-c-count", title: "Forty villages", level: "Easy", ask: "Forty villages are connected by roads without a single ring. How many roads are there? In the next valley, 40 villages are connected by 45 roads. How many roads would have to be closed there until no ring is left?", fields: [{ label: "Roads", answer: 39 }, { label: "To be closed", answer: 6 }], by: "[39, 6]", hint: "A connected graph without a ring is a tree.", steps: ["A tree with 40 nodes has 39 edges.", "In the next valley, 39 of the 45 roads can stay.", "$45 - 39 = 6$."], slips: [
      s([40, 5], "[40, 5]", "40 roads for 40 villages always contain a ring. A tree has one edge less than nodes."),
      s([39, 5], "[39, 5]", "The first one is right. $45 - 39$ is 6. You subtracted the villages."),
      s([780, 6], "[780, 6]", "The second one is right. 780 roads would link each village with every other one."),
    ] },
    { id: "tr-c-kr", title: "Five houses", level: "Moderate", ask: "What does the minimum spanning tree cost? And what does its most expensive edge cost?", fields: [{ label: "Cost", answer: 11 }, { label: "Most expensive edge", answer: 5 }], by: "[1+2+3+5, 5]", hint: "Four edges are needed. Check each one for a ring.", steps: ["A–C for 1, D–E for 2 and B–E for 3.", "B–D for 4 would close the ring B–D–E. Skip it.", "B–C for 5 connects the two parts. Together 11."], slips: [
      s([10, 4], "[10, 4]", "You took the four cheapest edges. But B–D closes a ring, and A and C stay cut off from the others."),
      s([13, 7], "[13, 7]", "C–E for 7 also connects the parts, but B–C costs only 5."),
      s([36, 8], "[36, 8]", "These are all edges. A tree with 5 nodes has only 4."),
    ] },
    { id: "tr-c-cut", title: "Across the river", level: "Moderate", ask: "A river divides the town. Four cables could cross it, for 9, 4, 6 and 12. The minimum spanning tree uses exactly one of them. What does this one cost? Suppose that this one can’t be built. By how much does the tree get more expensive?", fields: [{ label: "Price", answer: 4 }, { label: "More expensive by", answer: 2 }], by: "[4, 2]", hint: "At least one cable has to cross the river.", steps: ["The two sides have to be connected, and the cheapest crossing does it: 4.", "Without it, both sides stay as they are, and the next cheapest crossing links them: 6.", "$6 - 4 = 2$."], slips: [
      s([4, 6], "[4, 6]", "The price is right. The new cable costs 6, but the 4 are saved."),
      s([31, 0], "[31, 0]", "You took all four. The tree uses exactly one of them, the cheapest."),
      s([9, -5], "[9, -5]", "The order in the list doesn’t matter. Take the cheapest one."),
    ] },
    { id: "tr-c-path", title: "Cheap isn’t short", level: "Moderate", ask: "Three places: A–B costs 3, B–C costs 3, and A–C costs 4. What does the minimum spanning tree cost? How long is the way from A to C inside the tree? And how long is the shortest way in the whole graph?", fields: [{ label: "Tree", answer: 6 }, { label: "Way in the tree", answer: 6 }, { label: "Shortest way", answer: 4 }], by: "[6, 6, 4]", hint: "Which edge does the tree leave out?", steps: ["The tree takes A–B and B–C: $3 + 3 = 6$.", "Inside the tree, A reaches C only over B: 6.", "In the graph, there is the direct edge: 4. The tree saves cable, and not time."], slips: [
      s([7, 4, 4], "[7, 4, 4]", "The shortest way is right. A–B and A–C cost 7. With B–C instead of A–C, it is only 6."),
      s([6, 4, 4], "[6, 4, 4]", "Tree and shortest way are right. The edge A–C doesn’t belong to the tree."),
      s([6, 6, 6], "[6, 6, 6]", "The first two are right. In the whole graph, you may use A–C."),
    ] },
    { id: "tr-c-plus", title: "New prices", level: "Moderate", ask: "A minimum spanning tree with 7 nodes costs 25. Now each cable gets 10 more expensive. What does the tree cost now? And what would it cost if all prices doubled instead?", fields: [{ label: "10 more for each", answer: 85 }, { label: "Doubled", answer: 50 }], by: "[25+6*10, 50]", hint: "How many cables does the tree have?", steps: ["7 nodes, so 6 cables.", "$25 + 6 \\cdot 10 = 85$.", "Doubled: $2 \\cdot 25 = 50$. In both cases, the order of the prices stays the same, and so does the tree."], slips: [
      s([35, 50], "[35, 50]", "The second one is right. Each of the cables gets 10 more expensive, and not the whole tree."),
      s([95, 50], "[95, 50]", "The second one is right. A tree with 7 nodes has 6 cables."),
      s([85, 25], "[85, 25]", "The first one is right. The tree stays the same, but it costs twice as much."),
    ] },
    { id: "tr-c-cluster", title: "Cut the tree", level: "Hard", ask: "The edges of a minimum spanning tree have the lengths 1, 1, 2, 2, 3, 9 and 12. How many points does it connect? You remove the two longest edges. How many groups are left? And how far are the two nearest groups apart?", fields: [{ label: "Points", answer: 8 }, { label: "Groups", answer: 3 }, { label: "Distance", answer: 9 }], by: "[8, 3, 9]", hint: "Each edge that you remove cuts one group into two.", steps: ["7 edges, so 8 points.", "Two cuts make three groups.", "The shorter of the two removed edges says how near groups are: 9."], slips: [
      s([7, 3, 9], "[7, 3, 9]", "Groups and distance are right. A tree has one node more than edges."),
      s([8, 2, 9], "[8, 2, 9]", "Points and distance are right. Start with one group. Each cut adds one."),
      s([8, 3, 3], "[8, 3, 3]", "The first two are right. 3 is the longest edge inside a group. Between the groups, the shortest one is 9."),
    ] },
    { id: "tr-c-max", title: "The other way around", level: "Hard", ask: "This is the graph with the five houses again. The numbers are now the strength of a connection, and you want the spanning tree with the **largest** sum. What is this sum?", fields: [{ label: "Largest sum", answer: 26 }], by: "[8+7+6+5]", hint: "Use Kruskal’s idea, but begin with the largest number.", steps: ["C–D for 8 and C–E for 7 are taken.", "A–B for 6 joins the other two. Nothing closes a ring so far.", "B–C for 5 connects both parts: $8 + 7 + 6 + 5 = 26$."], slips: [
      s([11], "[11]", "This is the smallest sum. Begin with the largest number instead."),
      s([36], "[36]", "These are all eight edges. A tree has four."),
      s([21], "[21]", "You stopped after three edges. Then A and B are still cut off from the others."),
    ] },
    { id: "tr-c-many", title: "How many trees?", level: "Hard", ask: "If each of n nodes is linked with every other one, there are $n^{n-2}$ different spanning trees. How many are there for 4 nodes? And for 6?", fields: [{ label: "4 nodes", answer: 16 }, { label: "6 nodes", answer: 1296 }], by: "[16, 1296]", hint: "First subtract, then work out the power.", steps: ["$4^2 = 16$.", "$6^4 = 1{,}296$.", "For 20 nodes, the number has 24 digits. Nobody can try them all, and Kruskal doesn’t have to."], slips: [
      s([64, 7776], "[64, 7776]", "You took the exponent $n - 1$. The formula says $n - 2$."),
      s([8, 24], "[8, 24]", "You multiplied n by $n - 2$. It is a power: $4 \\cdot 4$, and $6 \\cdot 6 \\cdot 6 \\cdot 6$."),
      s([6, 15], "[6, 15]", "This is the number of edges, and not of trees."),
    ] },
    { id: "tr-c-share", title: "Most edges are useless", level: "Hard", ask: "1,000 points are all linked with each other. How many edges are there, in thousands? And how many percent of them belong to a spanning tree? Two decimals are enough.", fields: [{ label: "Edges, in thousands", answer: 499.5 }, { label: "Share, in %", answer: 0.2 }], by: "[499.5, 100*999/499500]", hint: "Edges: $\\frac{n(n - 1)}{2}$. Tree: $n - 1$.", steps: ["$\\frac{1{,}000 \\cdot 999}{2} = 499{,}500$.", "The tree has 999 edges.", "$999 / 499{,}500 = 0.002 = 0.2\\%$."], slips: [
      s([999, 0.1], "[999, 0.1]", "You counted each edge from both ends. Divide by 2."),
      s([499.5, 0.002], "[499.5, 0.002]", "The edges are right. 0.002 is the share as a decimal number. In percent, it is 0.2."),
      s([499.5, 20], "[499.5, 20]", "The edges are right. $999 / 499{,}500$ is two thousandths, and not a fifth."),
    ] },
  ],
};
