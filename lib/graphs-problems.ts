import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The two practice sets of Graphs. The key is lesson/topic. The really hard ones are situations from machine learning. */
export const problems: Record<string, Problem[]> = {
  "practice/moderate": [
    { id: "gp-league", title: "A small league", ask: "Eight teams play in a league. Each team plays once against every other one. How many matches are there? And how many if each pair plays twice, at home and away?", fields: [{ label: "Once", answer: 28 }, { label: "Twice", answer: 56 }], by: "[28, 56]", hint: "Teams are nodes, and matches are edges.", steps: ["Each team has 7 opponents: $8 \\cdot 7 = 56$.", "Each match was counted for both teams: $56 / 2 = 28$.", "With a return match: $2 \\cdot 28 = 56$."], slips: [
      s([56, 112], "[56, 112]", "A match has two teams, so you counted each one twice."),
      s([32, 64], "[32, 64]", "You calculated with 8 opponents. No team plays against itself."),
      s([28, 28], "[28, 28]", "The first one is right. With a return match, each pair meets twice."),
    ] },
    { id: "gp-regular", title: "Six towns", ask: "Six towns, and exactly 4 railway lines end in each one. How many lines are there? And how many pairs of towns have no direct line?", fields: [{ label: "Lines", answer: 12 }, { label: "Pairs without a line", answer: 3 }], by: "[12, 3]", hint: "How many pairs are there in all?", steps: ["$6 \\cdot 4 = 24$ ends, so 12 lines.", "There are $\\frac{6 \\cdot 5}{2} = 15$ pairs.", "$15 - 12 = 3$ pairs without a line."], slips: [
      s([24, 3], "[24, 3]", "The pairs are right. 24 is the number of ends."),
      s([12, 6], "[12, 6]", "The lines are right. Each town lacks one partner, and that is 6 towns, but only 3 pairs."),
      s([12, 15], "[12, 15]", "The lines are right. 15 are all pairs. Subtract those with a line."),
    ] },
    { id: "gp-forest", title: "A forest", ask: "A graph has 30 nodes, 4 components and no cycle. How many edges does it have?", fields: [{ label: "Edges", answer: 26 }], by: "[26]", hint: "Each component on its own is a tree.", steps: ["A component with k nodes and no cycle has k − 1 edges.", "Over 4 components, one edge is missing each time.", "$30 - 4 = 26$."], slips: [
      s([29], "[29]", "This would be right for one single component."),
      s([30], "[30]", "With as many edges as nodes, there would be a cycle somewhere."),
      s([34], "[34]", "More components mean fewer edges, and not more."),
    ] },
    { id: "gp-matrix", title: "Only the table", ask: "$A = \\begin{pmatrix} 0 & 1 & 1 & 1 \\\\ 1 & 0 & 0 & 1 \\\\ 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\end{pmatrix}$ is the matrix of an undirected graph. How many edges are there? What is the largest degree? And what stands in the upper left corner of $A^2$?", fields: [{ label: "Edges", answer: 4 }, { label: "Largest degree", answer: 3 }, { label: "Corner of A²", answer: 3 }], by: "[4, 3, 3]", hint: "Add up the rows.", steps: ["The rows add up to 3, 2, 1 and 2: together 8. So 4 edges.", "The first node has the largest degree: 3.", "On the diagonal of $A^2$ stands the degree: 3 again."], slips: [
      s([8, 3, 3], "[8, 3, 3]", "Degree and corner are right. In an undirected graph, each edge gives two ones."),
      s([4, 3, 0], "[4, 3, 0]", "Edges and degree are right. 0 stands in the corner of $A$. In $A^2$, walks there and back are counted."),
      s([4, 3, 9], "[4, 3, 9]", "Edges and degree are right. The entries aren’t squared one by one. Row times column gives $0 + 1 + 1 + 1$."),
    ] },
    { id: "gp-rumor", title: "A rumor", ask: "One person tells a rumor to 3 others. Each of them tells it to 3 new people, and so on, 4 rounds in all. How many people know it at the end? Draw an edge between a person and whoever told them. How many edges are there?", fields: [{ label: "People", answer: 121 }, { label: "Edges", answer: 120 }], by: "[121, 120]", hint: "Add up the rounds, and don’t forget the first person.", steps: ["$1 + 3 + 9 + 27 + 81 = 121$ people.", "Everybody but the first one has heard it from exactly one person.", "So there are 120 edges. It is a tree."], slips: [
      s([81, 80], "[81, 80]", "These are only the people of the last round. The others know it as well."),
      s([121, 121], "[121, 121]", "The people are right. Nobody told the first one."),
      s([13, 12], "[13, 12]", "You added 3 in each round. But everybody who is new tells 3 more."),
    ] },
    { id: "gp-reach", title: "One-way town", ask: "All streets are one-way. How many other places can you reach from A? And from how many other places can you reach A?", fields: [{ label: "Reached from A", answer: 4 }, { label: "Reach A", answer: 2 }], by: "[4, 2]", hint: "For the second question, follow the arrows backward.", steps: ["From A to B, C, D and E: 4.", "F can’t be reached, because no arrow leads to it.", "To A leads only C, and to C only B: 2."], slips: [
      s([5, 2], "[5, 2]", "The second one is right. No arrow leads to F."),
      s([1, 1], "[1, 1]", "You counted only the direct neighbors. You may go on along the arrows."),
      s([4, 4], "[4, 4]", "The first one is right. With one-way streets, the way back isn’t guaranteed."),
    ] },
    { id: "gp-grid", title: "Streets of a new quarter", ask: "A new quarter has 4 rows with 5 crossings each. Neighboring crossings in a row and in a column are linked by a street. How many crossings are there, and how many streets?", fields: [{ label: "Crossings", answer: 20 }, { label: "Streets", answer: 31 }], by: "[20, 31]", hint: "Count the streets along the rows first, and then those along the columns.", steps: ["$4 \\cdot 5 = 20$ crossings.", "Along each of the 4 rows are 4 streets: 16. Along each of the 5 columns are 3: 15.", "$16 + 15 = 31$."], slips: [
      s([20, 40], "[20, 40]", "The crossings are right. You gave each crossing two streets, but at the edge of the quarter, some are missing."),
      s([20, 32], "[20, 32]", "The crossings are right. A column has 4 crossings, so only 3 streets."),
      s([20, 62], "[20, 62]", "The crossings are right. You counted each street from both ends."),
    ] },
    { id: "gp-sparse", title: "A road network", ask: "A road network has 3,000 crossings, and 4 roads end at each one. How many roads are there? How many ones does the matrix have? And how many percent of its fields are zeros? Two decimals are enough.", fields: [{ label: "Roads", answer: 6000 }, { label: "Ones", answer: 12000 }, { label: "Zeros, in %", answer: 99.866667 }], by: "[6000, 12000, 100-100*12000/9000000]", hint: "The matrix has $3{,}000 \\cdot 3{,}000$ fields.", steps: ["$3{,}000 \\cdot 4 / 2 = 6{,}000$ roads.", "Two ones for each road: 12,000.", "$1 - \\frac{12{,}000}{9{,}000{,}000} = 0.99867$, so 99.87%."], slips: [
      s([12000, 12000, 99.866667], "[12000, 12000, 100-100*12000/9000000]", "Ones and zeros are right. Each road ends at two crossings, so divide by 2."),
      s([6000, 6000, 99.933333], "[6000, 6000, 100-100*6000/9000000]", "The roads are right. Each road gives two ones."),
      s([6000, 12000, 0.133333], "[6000, 12000, 100*12000/9000000]", "The first two are right. 0.13% is the share of the ones."),
    ] },
  ],
  "practice/hard": [
    { id: "gp-euler", title: "Seven bridges", ask: "In the old city of Königsberg, seven bridges linked four parts of the city. At one part, 5 bridges ended, and at each of the other three, 3. How many parts had an odd degree? In 1736, Leonhard Euler showed: a walk that crosses each bridge exactly once is possible only if at most two parts have an odd degree. How many bridges would have to be added at least, so that such a walk is possible?", fields: [{ label: "Odd parts", answer: 4 }, { label: "New bridges", answer: 1 }], by: "[4, 1]", hint: "A new bridge changes the degree of two parts.", steps: ["5, 3, 3 and 3 are all odd: 4 parts.", "A new bridge between two of them makes both even.", "Two odd parts are left, and that is allowed: 1 bridge. The walk then begins at one of them and ends at the other."], slips: [
      s([4, 2], "[4, 2]", "The first one is right. With 2 bridges, all degrees would be even. But two odd ones are allowed."),
      s([3, 1], "[3, 1]", "The second one is right. 5 is odd as well."),
      s([4, 4], "[4, 4]", "The first one is right. One bridge repairs two parts at once, and not all have to be repaired."),
    ] },
    { id: "gp-words", title: "From CAT to DOG", ask: "Take the words CAT, CAR, COT, COG, DOT and DOG. Two words are linked if they differ in exactly one letter. How many edges are there? How many steps does the shortest way from CAT to DOG have? And how many ways of this length are there?", fields: [{ label: "Edges", answer: 6 }, { label: "Steps", answer: 3 }, { label: "Shortest ways", answer: 2 }], by: "[6, 3, 2]", hint: "Go through all pairs, and compare letter by letter.", steps: ["CAT–CAR, CAT–COT, COT–COG, COT–DOT, COG–DOG and DOT–DOG: 6 edges.", "All three letters have to change, so it takes at least 3 steps.", "CAT–COT–COG–DOG and CAT–COT–DOT–DOG: 2 ways."], slips: [
      s([6, 3, 1], "[6, 3, 1]", "Edges and steps are right. From COT, you can go over COG or over DOT."),
      s([6, 4, 2], "[6, 4, 2]", "Edges and ways are right. Count the steps, and not the words."),
      s([7, 3, 2], "[7, 3, 2]", "Steps and ways are right. CAR and COT differ in two letters, and so do COG and DOT."),
    ] },
    { id: "gp-paradox", title: "Your friends have more friends", ask: "Anna has 4 friends. These four know only Anna, and not each other. How many friends does a person in this group have on average? Now everybody writes down how many friends their friends have on average. What is the mean of these five notes?", fields: [{ label: "Friends on average", answer: 1.6 }, { label: "Mean of the notes", answer: 3.4 }], by: "[1.6, 3.4]", hint: "What does each of the four write down? And Anna?", steps: ["$\\frac{4 + 1 + 1 + 1 + 1}{5} = 1.6$.", "Each of the four has one friend, Anna, with 4 friends: they write 4. Anna’s friends have 1 friend each: she writes 1.", "$\\frac{4 + 4 + 4 + 4 + 1}{5} = 3.4$. Popular people appear in many lists."], slips: [
      s([1.6, 1.6], "[1.6, 1.6]", "The first one is right. Popular people are counted more often in the second mean, because more people have them as a friend."),
      s([0.8, 3.4], "[0.8, 3.4]", "The second one is right. Each of the 4 friendships counts for two people."),
      s([1.6, 4], "[1.6, 4]", "The first one is right. Anna writes something down, too: 1."),
    ] },
    { id: "gp-courses", title: "How many semesters?", ask: "Six courses. An arrow means that one course has to be passed before the other. In one semester, you may take as many courses as you like. How many semesters do you need at least? And how many courses can you take in the first one?", fields: [{ label: "Semesters", answer: 4 }, { label: "In the first one", answer: 2 }], by: "[4, 2]", hint: "The longest chain of arrows decides.", steps: ["No arrow leads to A and B: 2 courses in the first semester.", "The longest chain is A → C → D → F, or the one that starts with B.", "It has 4 courses, and each one needs a semester of its own."], slips: [
      s([3, 2], "[3, 2]", "The second one is right. The longest chain has 3 arrows, but 4 courses."),
      s([6, 2], "[6, 2]", "The second one is right. Some courses can be taken at the same time."),
      s([4, 1], "[4, 1]", "The first one is right. Two courses have no arrow that arrives."),
    ] },
    { id: "gp-rank", title: "Which page is important?", ask: "Three pages link to each other, as the arrows show. Each page starts with the value 1. In each round, a page gives its value away, in equal parts along the arrows that leave it, and gets what arrives. Which values do A, B and C have after two rounds?", fields: [{ label: "A", answer: 1.5 }, { label: "B", answer: 0.5 }, { label: "C", answer: 1 }], by: "[1.5, 0.5, 1]", hint: "A has two arrows, so each one carries half of its value.", steps: ["Round 1: A gets 1 from C. B gets 0.5 from A. C gets $0.5 + 1 = 1.5$.", "Round 2: A gets 1.5. B gets 0.5. C gets $0.5 + 0.5 = 1$.", "The sum stays 3. The first version of Google’s PageRank was built on this idea."], slips: [
      s([1, 0.5, 1.5], "[1, 0.5, 1.5]", "These are the values after one round. Do it once more."),
      s([2, 1, 2], "[2, 1, 2]", "You didn’t divide the value of A between its two arrows."),
      s([1.5, 0.5, 1.5], "[1.5, 0.5, 1.5]", "A and B are right. In the second round, B only has 0.5 to give."),
    ] },
    { id: "gp-rings", title: "Until no ring is left", ask: "A graph has 14 nodes, 20 edges and 3 components. How many edges do you have to remove at least, until there is no cycle any more?", fields: [{ label: "Edges to remove", answer: 9 }], by: "[9]", hint: "How many edges does a graph without cycles have, if it has 14 nodes and 3 components?", steps: ["Without cycles, each component has one edge less than nodes.", "So $14 - 3 = 11$ edges can stay.", "$20 - 11 = 9$."], slips: [
      s([7], "[7]", "This would be right for one component. With three, even fewer edges can stay."),
      s([6], "[6]", "You subtracted the nodes from the edges. A tree has one edge less than nodes, and there are three trees."),
      s([11], "[11]", "So many edges can stay. The question asks for the others."),
    ] },
    { id: "gp-common", title: "Friends in common", ask: "Ben has the friends C, D, E and F. Mia has the friends D, E and G. Ben and Mia don’t know each other. $A$ is the matrix of all friendships. What stands in $A^2$ in the row of Ben and the column of Mia? And what in the row and column of Ben?", fields: [{ label: "Ben, Mia", answer: 2 }, { label: "Ben, Ben", answer: 4 }], by: "[2, 4]", hint: "A walk with two steps from Ben to Mia goes over a person whom both know.", steps: ["Both know D and E: 2 walks.", "From Ben to a friend and back: 4 walks.", "Apps use the first number to suggest new friends."], slips: [
      s([7, 4], "[7, 4]", "The second one is right. You added both lists. Only people who are in both of them count."),
      s([2, 0], "[2, 0]", "The first one is right. The diagonal of $A$ is 0, but in $A^2$, walks there and back are counted."),
      s([0, 4], "[0, 4]", "The second one is right. 0 stands in $A$, because they don’t know each other. $A^2$ counts the ways over others."),
    ] },
    { id: "gp-two", title: "Two helpers", ask: "Five tasks take 10 minutes each. A has to be done before C and D, B before C, and both C and D before E. How long does one helper need? And two helpers?", fields: [{ label: "One helper", answer: 50 }, { label: "Two helpers", answer: 30 }], by: "[50, 30]", hint: "What can be done at the same time?", steps: ["One helper: $5 \\cdot 10 = 50$ minutes.", "Two helpers: first A and B, then C and D, and then E.", "That’s 3 times 10 minutes. A third helper wouldn’t help any more."], slips: [
      s([50, 25], "[50, 25]", "The first one is right. E has to wait until C and D are done, so one helper has nothing to do at the end."),
      s([50, 20], "[50, 20]", "The first one is right. The chain A → C → E alone takes 30 minutes."),
      s([50, 40], "[50, 40]", "The first one is right. A and B can run at the same time, and so can C and D."),
    ] },
  ],
  "practice/really-hard": [
    { id: "gp-molecule", title: "A molecule as a graph", ask: "Networks that predict the effect of medicines read a molecule as a graph: atoms are nodes, and bonds are edges. Ethanol is a chain of two carbon atoms and one oxygen atom. The first carbon atom also has 3 hydrogen atoms, the second one 2, and the oxygen atom 1. How many nodes are there, how many edges, and how many ones in the matrix?", fields: [{ label: "Nodes", answer: 9 }, { label: "Edges", answer: 8 }, { label: "Ones", answer: 16 }], by: "[9, 8, 16]", hint: "Draw the chain first, and then hang the hydrogen atoms on it.", steps: ["$2 + 1 + 6 = 9$ atoms.", "2 bonds in the chain and 6 to the hydrogen atoms: 8. There is no ring, so it is a tree.", "Two ones for each bond: 16."], slips: [
      s([9, 9, 18], "[9, 9, 18]", "The nodes are right. A connected graph without a ring has one edge less than nodes."),
      s([3, 2, 4], "[3, 2, 4]", "You left out the hydrogen atoms. Many programs do that, but the question counts them."),
      s([9, 8, 8], "[9, 8, 8]", "Nodes and edges are right. A bond holds in both directions, so each one gives two ones."),
    ] },
    { id: "gp-gcn", title: "A layer of a graph network", ask: "In a well-known graph network, a node gets the sum of all neighbors and itself, and each value is multiplied by $\\frac{1}{\\sqrt{d_i \\, d_j}}$. Here, $d$ is the degree plus 1. Node A has the value 4 and only one neighbor, B. Node B has the value 10 and 3 neighbors. Which weight does the edge from B to A get? And what is the new value of A? Two decimals are enough.", fields: [{ label: "Weight", answer: 0.353553 }, { label: "New value of A", answer: 5.535534 }], by: "[1/math.sqrt(8), 4/2 + 10/math.sqrt(8)]", hint: "$d_A = 2$ and $d_B = 4$. For A itself, the weight is $\\frac{1}{\\sqrt{2 \\cdot 2}}$.", steps: ["$\\frac{1}{\\sqrt{2 \\cdot 4}} = \\frac{1}{\\sqrt{8}} \\approx 0.35$.", "A itself has the weight $\\frac{1}{2}$.", "$0.5 \\cdot 4 + 0.354 \\cdot 10 \\approx 5.54$."], slips: [
      s([0.57735, 9.773503], "[1/math.sqrt(3), 4 + 10/math.sqrt(3)]", "You used the degrees 1 and 3. The formula adds 1 to each, because a node also counts itself."),
      s([0.125, 2.25], "[1/8, 4/4 + 10/8]", "You forgot the root, for the edge and also for A itself."),
      s([0.353553, 3.535534], "[1/math.sqrt(8), 10/math.sqrt(8)]", "The weight is right. A itself belongs to the sum as well."),
    ] },
    { id: "gp-attention", title: "A sentence as a graph", ask: "In a transformer, each of the 8 words of a text looks at other words. Each look is an arrow, and a word also looks at itself. How many arrows are there if every word sees all words? How many if a word sees only itself and the words before it? And how many if it sees only itself and its direct neighbors on both sides?", fields: [{ label: "All", answer: 64 }, { label: "Only before", answer: 36 }, { label: "Only neighbors", answer: 22 }], by: "[64, 36, 22]", hint: "For the second one, add up 1 + 2 + 3 and so on.", steps: ["$8 \\cdot 8 = 64$.", "The first word sees 1, the second 2, and the eighth 8: together 36. This graph is a DAG, apart from the arrows to itself.", "Six words see 3, and the two at the ends see 2: $18 + 4 = 22$."], slips: [
      s([56, 28, 14], "[56, 28, 14]", "You left out the arrows from a word to itself: 8 each time."),
      s([64, 32, 22], "[64, 32, 22]", "The first and the last one are right. For the second one, half isn’t enough, because the diagonal belongs to it completely."),
      s([64, 36, 24], "[64, 36, 24]", "The first two are right. The first and the last word have only one neighbor."),
    ] },
    { id: "gp-field", title: "How far a node sees", ask: "In a social network, each person has 10 friends, and no two friends know each other or share another friend. A graph network has 2 layers, so it runs 2 rounds. From how many people, the person included, can information arrive? And with 3 layers?", fields: [{ label: "2 layers", answer: 101 }, { label: "3 layers", answer: 911 }], by: "[101, 911]", hint: "One of the 10 friends of a friend is the person you come from.", steps: ["Round 1: 10 friends. Round 2: each brings 9 new ones, 90.", "$1 + 10 + 90 = 101$.", "Round 3: $90 \\cdot 9 = 810$ more, so 911. With more layers, soon everybody sees nearly everything."], slips: [
      s([111, 1111], "[111, 1111]", "Each friend has 10 friends, but one of them is the person you came from."),
      s([100, 910], "[100, 910]", "The person itself belongs to it."),
      s([21, 31], "[21, 31]", "You added 10 for each round. But every new person brings 9 more."),
    ] },
    { id: "gp-skip", title: "A shortcut for the slope", ask: "In a deep network, each of 3 blocks calculates $f(x)$, and the slope of f is 0.1. How large is the slope through all three blocks? Now each block gets a shortcut: it calculates $x + f(x)$. How large is the slope through three blocks now? Three decimals are enough.", fields: [{ label: "Without a shortcut", answer: 0.001 }, { label: "With a shortcut", answer: 1.331 }], by: "[0.001, 1.331]", hint: "Over a sum, two arrows lead back, and their slopes are added.", steps: ["Without: $0.1 \\cdot 0.1 \\cdot 0.1 = 0.001$. Almost nothing arrives.", "With a shortcut, a block has the slope $1 + 0.1 = 1.1$.", "$1.1^3 = 1.331$. That is why very deep networks have such shortcuts. They are called residual connections."], slips: [
      s([0.3, 1.331], "[0.3, 1.331]", "The second one is right. Along a chain, slopes are multiplied, and not added."),
      s([0.001, 1.001], "[0.001, 1.001]", "The first one is right. The shortcut is in each block, and not only once around all three."),
      s([0.001, 3.3], "[0.001, 3.3]", "The first one is right. $1.1$ is multiplied three times, and not added."),
    ] },
    { id: "gp-sample", title: "Only a few neighbors", ask: "A graph with millions of nodes doesn’t fit into the memory. So in each training step, only 64 nodes are used, and for each of them 10 neighbors are drawn, and for each of those 5 more. How many nodes have to be loaded at most in one step?", fields: [{ label: "Nodes", answer: 3904 }], by: "[64*(1+10+50)]", hint: "Work it out for one of the 64 first.", steps: ["One node, 10 neighbors, and $10 \\cdot 5 = 50$ neighbors of neighbors.", "$1 + 10 + 50 = 61$ nodes.", "$64 \\cdot 61 = 3{,}904$. If nodes appear twice, it is even less."], slips: [
      s([3200], "[3200]", "You only counted the outermost nodes. The 64 nodes and their direct neighbors have to be loaded as well."),
      s([1024], "[1024]", "You added 10 and 5. Each of the 10 neighbors brings 5 of its own."),
      s([3840], "[3840]", "You forgot the 64 nodes themselves."),
    ] },
    { id: "gp-rec", title: "Which edge is missing?", ask: "A shop has 200 guests and 50 teas, and 800 ratings. In the graph, each rating is an edge between a guest and a tea. How many such edges are possible? How many percent of them exist? And how many ratings does a tea have on average?", fields: [{ label: "Possible", answer: 10000 }, { label: "Exist, in %", answer: 8 }, { label: "Per tea", answer: 16 }], by: "[10000, 8, 16]", hint: "Guests aren’t linked with guests, and teas aren’t linked with teas.", steps: ["$200 \\cdot 50 = 10{,}000$ possible edges.", "$800 / 10{,}000 = 8\\%$. A recommendation predicts the others.", "$800 / 50 = 16$ ratings per tea."], slips: [
      s([31125, 2.570281, 16], "[31125, 100*800/31125, 16]", "The last one is right. You linked all 250 nodes with each other. But an edge always leads from a guest to a tea."),
      s([10000, 8, 4], "[10000, 8, 4]", "The first two are right. 4 is the number of ratings per guest."),
      s([10000, 8, 32], "[10000, 8, 32]", "The first two are right. Each edge has only one end at a tea, so don’t multiply by 2."),
    ] },
    { id: "gp-layers", title: "A network is a graph", ask: "A neural network has 3 inputs, a layer with 4 neurons, and 2 outputs. Each neuron is linked with all neurons of the next layer. How many weights are there, one for each edge? And how many different paths lead from an input to an output?", fields: [{ label: "Weights", answer: 20 }, { label: "Paths", answer: 24 }], by: "[20, 24]", hint: "Count the edges between two layers, and then add.", steps: ["$3 \\cdot 4 = 12$ edges, then $4 \\cdot 2 = 8$.", "Together 20 weights.", "A path chooses an input, a neuron and an output: $3 \\cdot 4 \\cdot 2 = 24$. With more layers, the paths explode, but backpropagation only visits the edges."], slips: [
      s([24, 20], "[24, 20]", "You mixed up the two answers. Edges are added layer by layer, and possibilities along a path are multiplied."),
      s([9, 24], "[9, 24]", "The paths are right. 9 is the number of neurons."),
      s([20, 9], "[20, 9]", "The weights are right. For the paths, multiply the possibilities."),
    ] },
  ],
  "deep-practice/moderate": [
    { id: "gd-bfs", title: "Two diamonds", ask: "How many edges is G away from A? And how many different paths of this length are there?", fields: [{ label: "Distance", answer: 4 }, { label: "Shortest paths", answer: 4 }], by: "[4, 4]", hint: "Go level by level. Beside each node, write how many shortest ways lead to it.", steps: ["A 0, B and C 1, D 2, E and F 3, G 4.", "To D lead 2 ways, over B or C. To G lead 2 ways from D.", "$2 \\cdot 2 = 4$ shortest paths."], slips: [
      s([4, 2], "[4, 2]", "The distance is right. You can choose twice: before D, and after D."),
      s([4, 8], "[4, 8]", "The distance is right. There are two choices, with 2 possibilities each."),
      s([5, 4], "[5, 4]", "The paths are right. Count the edges, and not the nodes."),
    ] },
    { id: "gd-dfs", title: "The other search", ask: "The same graph. Depth-first search starts at A, and takes neighbors in the order of the alphabet. As which node is G visited, if A is the first? And F?", fields: [{ label: "Place of G", answer: 6 }, { label: "Place of F", answer: 7 }], by: "[6, 7]", hint: "From D, it goes to C first. That’s a dead end.", steps: ["A, B, D, then C. C has no new neighbor: back to D.", "Then E as the fifth, and G as the sixth.", "From G, it goes to F: seventh."], slips: [
      s([7, 6], "[7, 6]", "This is the order of breadth-first search."),
      s([5, 6], "[5, 6]", "You left out C. From D, it comes before E in the alphabet."),
      s([6, 5], "[6, 5]", "G is right. F is a neighbor of D, but E comes first in the alphabet. From E, it goes on to G, and only then to F."),
    ] },
    { id: "gd-dij", title: "Detours", ask: "How long are the shortest ways from A to C, to D and to E?", fields: [{ label: "To C", answer: 5 }, { label: "To D", answer: 6 }, { label: "To E", answer: 10 }], by: "[5, 6, 10]", hint: "After A, B is fixed, with 2.", steps: ["C improves over B: $2 + 3 = 5$ instead of 7.", "D: over C, $5 + 1 = 6$, instead of 10 over B.", "E: over D, $6 + 4 = 10$, instead of 14 over C."], slips: [
      s([7, 8, 12], "[7, 8, 12]", "You went to C directly. Over B, it is only 5, and the others gain 2 as well."),
      s([5, 10, 14], "[5, 10, 14]", "C is right. D improves when C is fixed: $5 + 1$."),
      s([5, 6, 14], "[5, 6, 14]", "C and D are right. From D, only 4 more lead to E."),
    ] },
    { id: "gd-two", title: "Two teams around a table", ask: "Nine people sit around a round table. They are divided into two teams, and as few neighbors as possible should be in the same team. In how many places do two neighbors of the same team sit beside each other? And with 12 people?", fields: [{ label: "9 people", answer: 1 }, { label: "12 people", answer: 0 }], by: "[1, 0]", hint: "Change the team with every step around the table.", steps: ["With 9 people, the last one is in the same team as the first.", "The table is a ring with an odd length, so one place never fits.", "With 12, it works without any: 0."], slips: [
      s([0, 0], "[0, 0]", "The second one is right. Try it with 3 people. An odd ring never works out."),
      s([9, 0], "[9, 0]", "The second one is right. 9 would mean that all are in the same team."),
      s([1, 1], "[1, 1]", "The first one is right. 12 is even, so the last one and the first one are in different teams."),
    ] },
    { id: "gd-kr", title: "Four houses", ask: "What does the minimum spanning tree cost?", fields: [{ label: "Cost", answer: 7 }], by: "[7]", hint: "Four nodes, so three edges.", steps: ["A–B for 1 and C–D for 2.", "A–C for 4 connects both pairs.", "$1 + 2 + 4 = 7$."], slips: [
      s([8], "[8]", "B–D for 5 connects the pairs as well, but A–C is cheaper."),
      s([12], "[12]", "These are the four cheapest edges. The fourth one closes a ring."),
      s([3], "[3]", "Two edges don’t connect four nodes yet."),
    ] },
    { id: "gd-crit", title: "A house", ask: "Digging takes 2 weeks. After that, the foundation takes 4 and the garden 3. After the foundation, the walls take 6, and then the roof 3. When is everything done? And how many weeks can the garden wait without delaying the end?", fields: [{ label: "Everything is done", answer: 15 }, { label: "Spare time of the garden", answer: 10 }], by: "[15, 10]", hint: "Which chain is the longest?", steps: ["$2 + 4 + 6 + 3 = 15$ weeks.", "The garden can be done after $2 + 3 = 5$ weeks.", "$15 - 5 = 10$ weeks to spare."], slips: [
      s([18, 10], "[18, 10]", "The spare time is right. The garden runs beside the other work, so don’t add it."),
      s([15, 13], "[15, 13]", "The end is right. The garden itself takes 3 weeks as well."),
      s([15, 12], "[15, 12]", "The end is right. The garden also has to wait for the digging: 2 weeks."),
    ] },
    { id: "gd-neg", title: "Where Dijkstra is wrong", ask: "What does the cheapest way from A to B cost? And to D? Dijkstra’s algorithm fixes B too early and never changes it. Which cost for D does it give?", fields: [{ label: "To B", answer: 2 }, { label: "To D", answer: 5 }, { label: "Dijkstra’s D", answer: 8 }], by: "[2, 5, 8]", hint: "From A, B gets 5 and C gets 8. Which one does Dijkstra fix first?", steps: ["Over C: $8 - 6 = 2$.", "$2 + 3 = 5$ to D.", "Dijkstra fixes B at 5, because 5 is smaller than 8. So D gets $5 + 3 = 8$."], slips: [
      s([5, 8, 8], "[5, 8, 8]", "The last one is right. The way over C costs more at first, but then it gets 6 back."),
      s([2, 5, 5], "[2, 5, 5]", "The first two are right. Dijkstra doesn’t wait for C. It fixes B at 5."),
      s([2, 11, 8], "[2, 11, 8]", "B and the last one are right. From B, D costs 3 more: $2 + 3$."),
    ] },
    { id: "gd-grid", title: "Along the streets", ask: "A cart goes from the crossing (1, 1) to (6, 4), only along the streets. How many blocks does it need at least? And how many different ways of this length are there?", fields: [{ label: "Blocks", answer: 8 }, { label: "Ways", answer: 56 }], by: "[8, 56]", hint: "Each shortest way consists of 5 steps to the right and 3 steps up, in any order.", steps: ["$5 + 3 = 8$ blocks.", "Choose which 3 of the 8 steps go up.", "$\\binom{8}{3} = \\frac{8 \\cdot 7 \\cdot 6}{6} = 56$."], slips: [
      s([8, 15], "[8, 15]", "The blocks are right. $5 \\cdot 3$ doesn’t count the orders. Choose 3 places out of 8."),
      s([10, 56], "[10, 56]", "The ways are right. From 1 to 6 are 5 blocks, and from 1 to 4 are 3."),
      s([8, 336], "[8, 336]", "The blocks are right. $8 \\cdot 7 \\cdot 6$ counts the order of the three steps up, but they are all the same."),
    ] },
  ],
  "deep-practice/hard": [
    { id: "gd-jugs", title: "Two jugs", ask: "You have a jug for 3 liters, a jug for 5 liters and a tap. A step is: fill a jug, empty it, or pour one into the other until it is full or the other one empty. A state says how many whole liters are in each jug. How many states can be written down? And how many steps does it take at least, from two empty jugs until there are exactly 4 liters in the large one?", fields: [{ label: "States", answer: 24 }, { label: "Steps", answer: 6 }], by: "[24, 6]", hint: "States are nodes, and steps are edges. Begin by filling the large jug.", steps: ["0 to 3 liters and 0 to 5 liters: $4 \\cdot 6 = 24$.", "Fill the large one, pour into the small one (2 left), empty the small one, and pour the 2 over.", "Fill the large one again, and pour 1 into the small one: 4 are left. That’s 6 steps. Breadth-first search shows that it can’t be done with fewer."], slips: [
      s([15, 6], "[15, 6]", "The steps are right. An empty jug is a state as well: 4 possibilities and 6 possibilities."),
      s([24, 8], "[24, 8]", "The states are right. 8 steps are needed if you begin with the small jug."),
      s([24, 5], "[24, 5]", "The states are right. The last step counts as well: pouring 1 liter into the small jug."),
    ] },
    { id: "gd-knight", title: "The knight", ask: "On a chessboard, a knight jumps two squares in one direction and one to the side. The 64 squares are nodes, and the jumps are edges. What is the degree of a corner? And how many edges are there in all?", fields: [{ label: "Degree of a corner", answer: 2 }, { label: "Edges", answer: 168 }], by: "[2, 168]", hint: "Each jump connects two opposite corners of a rectangle with 2 by 3 squares.", steps: ["From a corner, only 2 jumps stay on the board.", "A 2 by 3 rectangle fits into the board in $7 \\cdot 6 = 42$ places, and turned around in 42 more.", "Each of these 84 rectangles holds 2 jumps: 168."], slips: [
      s([2, 336], "[2, 336]", "The corner is right. You counted each jump in both directions."),
      s([2, 256], "[2, 256]", "The corner is right. 8 jumps are possible only in the middle of the board."),
      s([2, 84], "[2, 84]", "The corner is right. In each rectangle, there are two jumps, one for each diagonal."),
    ] },
    { id: "gd-wide", title: "The widest way", ask: "The numbers say how many crates fit through a lane at once. A way can carry only as much as its narrowest lane. How many crates can be brought from A to D on one way at most?", fields: [{ label: "Crates", answer: 6 }], by: "[6]", hint: "For each way, look for its smallest number.", steps: ["A–B–D: the smallest one is 3. A–C–D: 5.", "A–B–C–D: 8, 7 and 6. The smallest one is 6.", "So 6. Dijkstra’s idea works here as well: always fix the place with the widest way."], slips: [
      s([5], "[5]", "This is the way over C. The detour over B and C is wider."),
      s([8], "[8]", "8 is only the first lane. The narrowest one of the whole way counts."),
      s([21], "[21]", "You added the numbers up. All crates have to fit through each lane."),
    ] },
    { id: "gd-stops", title: "At most one stop", ask: "The numbers are the prices of flights. What does the cheapest journey from A to D cost? And the cheapest one with at most one stop?", fields: [{ label: "Cheapest", answer: 300 }, { label: "At most one stop", answer: 600 }], by: "[300, 600]", hint: "One stop means at most two flights.", steps: ["A → B → C → D: $100 + 100 + 100 = 300$, with two stops.", "With one stop: A → B → D costs $100 + 600 = 700$, and A → C → D costs $500 + 100 = 600$.", "So 600. Bellman-Ford can find this in two rounds, if each round only uses the numbers of the round before. Then each round allows one more flight."], slips: [
      s([300, 700], "[300, 700]", "The first one is right. Over C, there is a cheaper journey with one stop."),
      s([300, 300], "[300, 300]", "The first one is right. But that journey stops at B and at C."),
      s([600, 600], "[600, 600]", "The second one is right. Without a limit, three short flights are cheaper."),
    ] },
    { id: "gd-newhouse", title: "A new house", ask: "A minimum spanning tree costs 25. One of its edges links S and P, and it costs 8. Now a new house is built. It can get a cable to S for 2 and a cable to P for 3. What does the new minimum spanning tree cost?", fields: [{ label: "Cost", answer: 22 }], by: "[22]", hint: "If both new cables are laid, a ring appears. What can go then?", steps: ["With both cables, there is the ring S – new house – P – S.", "In a ring, the most expensive edge can go: S–P for 8.", "$25 + 2 + 3 - 8 = 22$. A new node has made the network cheaper."], slips: [
      s([27], "[27]", "This connects the house, but there is something better: with both cables, S–P isn’t needed any more."),
      s([30], "[30]", "Now there is a ring. Remove its most expensive edge."),
      s([19], "[19]", "You forgot one of the two new cables."),
    ] },
    { id: "gd-nearest", title: "The nearest stand", ask: "Ten places lie in a row, and neighbors are one lane apart. There are stands at the places 2 and 8. How far is the place that has the longest way to its nearest stand? How far would it be at most if you were allowed to choose the two places for the stands freely?", fields: [{ label: "Now", answer: 3 }, { label: "At best", answer: 2 }], by: "[3, 2]", hint: "Start a search from both stands at the same time.", steps: ["Place 5 has 3 lanes to both stands. Place 10 has 2, and place 1 has 1.", "So the longest way is 3.", "With stands at 3 and 8, nobody is more than 2 lanes away."], slips: [
      s([3, 3], "[3, 3]", "The first one is right. One stand can serve 5 places with at most 2 lanes: two to the left, and two to the right."),
      s([8, 2], "[8, 2]", "The second one is right. Each place goes to its nearest stand, and not to a certain one."),
      s([3, 1], "[3, 1]", "The first one is right. With at most 1 lane, a stand serves only 3 places, so two serve 6."),
    ] },
    { id: "gd-crash", title: "Two chains", ask: "A plan has two chains that run side by side. One takes 20 days, and the other 18. A task on the long chain is made 5 days shorter. After how many days is the plan done now? And how many days were really saved?", fields: [{ label: "Done after", answer: 18 }, { label: "Saved", answer: 2 }], by: "[18, 2]", hint: "After the change, which chain is the longest one?", steps: ["The long chain now takes 15 days.", "The other one still takes 18, so now it decides.", "$20 - 18 = 2$ days saved. 3 of the 5 were in vain."], slips: [
      s([15, 5], "[15, 5]", "The other chain still takes 18 days."),
      s([20, 0], "[20, 0]", "The long chain has got shorter, so something was saved."),
      s([18, 5], "[18, 5]", "The first one is right. From 20 to 18 are only 2 days."),
    ] },
    { id: "gd-via", title: "Read the table", ask: "Dijkstra’s algorithm has finished, starting at A. It has noted the distance of each node, and from where it was reached: B 4, from A. C 6, from B. D 9, from C. E 13, from C. How many edges does the shortest way from A to E have? And which weight does the edge between C and E have?", fields: [{ label: "Edges", answer: 3 }, { label: "Weight of C–E", answer: 7 }], by: "[3, 7]", hint: "Start at E, and go back.", steps: ["E was reached from C, C from B, and B from A.", "A–B–C–E: 3 edges.", "The edge C–E makes the difference: $13 - 6 = 7$."], slips: [
      s([4, 7], "[4, 7]", "The weight is right. D isn’t on the way: E was reached from C."),
      s([3, 13], "[3, 13]", "The edges are right. 13 is the whole distance from A."),
      s([3, 4], "[3, 4]", "The edges are right. $13 - 9$ would be the edge from D, but E was reached from C."),
    ] },
  ],
  "deep-practice/really-hard": [
    { id: "gd-beam", title: "The best sentence", ask: "A language model writes two words. It starts at S. The numbers on the arrows are probabilities, and those along a way are multiplied. A greedy program always takes the most probable next word. Which probability does its sentence have? And which one does the best sentence have?", fields: [{ label: "Greedy", answer: 0.18 }, { label: "Best", answer: 0.36 }], by: "[0.18, 0.36]", hint: "The sentence is a way from S to T.", steps: ["Greedy takes a with 0.6. Then only 0.3 is left: $0.6 \\cdot 0.3 = 0.18$.", "Over b: $0.4 \\cdot 0.9 = 0.36$.", "The search for the best sentence is a search for the best path. That is why language models can keep several beginnings at the same time (beam search)."], slips: [
      s([0.36, 0.18], "[0.36, 0.18]", "You mixed them up. The greedy program looks only at the first number."),
      s([0.9, 1.3], "[0.9, 1.3]", "You added. Probabilities along a way are multiplied."),
      s([0.18, 0.18], "[0.18, 0.18]", "The first one is right. Now work out the way over b."),
    ] },
    { id: "gd-knn", title: "A graph of neighbors", ask: "Many methods for finding similar data first build a graph: each of 1,000 points gets an arrow to its 5 nearest points. How many arrows are there? How many distances have to be worked out for it, if each pair is measured once?", fields: [{ label: "Arrows", answer: 5000 }, { label: "Distances", answer: 499500 }], by: "[5000, 499500]", hint: "The number of pairs is $\\frac{n(n - 1)}{2}$.", steps: ["$1{,}000 \\cdot 5 = 5{,}000$ arrows.", "$\\frac{1{,}000 \\cdot 999}{2} = 499{,}500$ distances.", "With a million points, there would be about 500 billion. Then methods are used that find almost the nearest ones."], slips: [
      s([2500, 499500], "[2500, 499500]", "The distances are right. Don’t halve the arrows: if B is near A, A doesn’t have to be among the 5 nearest of B."),
      s([5000, 999000], "[5000, 999000]", "The arrows are right. The distance from A to B is the same as from B to A."),
      s([5000, 5000], "[5000, 5000]", "The arrows are right. To find the 5 nearest points, you have to look at the others, too."),
    ] },
    { id: "gd-game", title: "A tree of moves", ask: "In a game, 30 moves are possible each time. A program looks 4 moves ahead. How many sequences of 4 moves are there? Another program keeps only the 10 best positions after each move, and looks at all their next moves. How many positions does it look at in all, over the 4 moves?", fields: [{ label: "All sequences", answer: 810000 }, { label: "Kept to 10", answer: 930 }], by: "[810000, 930]", hint: "The second program looks at 30 positions first, and after that at 10 times 30.", steps: ["$30^4 = 810{,}000$.", "First move: 30 positions, and the 10 best stay. Then $10 \\cdot 30 = 300$ for each of the 3 further moves.", "$30 + 3 \\cdot 300 = 930$."], slips: [
      s([120, 930], "[120, 930]", "The second one is right. For each move, there are 30 possible answers, so multiply."),
      s([810000, 1200], "[810000, 1200]", "The first one is right. At the start, there is only one position, and not 10."),
      s([810000, 300], "[810000, 300]", "The first one is right. 300 is only one of the later moves."),
    ] },
    { id: "gd-cluster", title: "Groups from a tree", ask: "One method of clustering builds the minimum spanning tree of all points, and then removes the longest edges. 200 points should become 4 groups. How many edges are removed? And how many stay?", fields: [{ label: "Removed", answer: 3 }, { label: "Stay", answer: 196 }], by: "[3, 196]", hint: "Before the first cut, all points are in one group.", steps: ["The tree has 199 edges.", "Each cut adds one group. From 1 to 4, it takes 3 cuts.", "$199 - 3 = 196$ edges stay. This is single-linkage clustering."], slips: [
      s([4, 195], "[4, 195]", "Four cuts would give five groups."),
      s([3, 197], "[3, 197]", "The cuts are right. The tree has 199 edges, and not 200."),
      s([4, 196], "[4, 196]", "196 is right. But three cuts are enough: the first group is there from the beginning."),
    ] },
    { id: "gd-pipeline", title: "A faster training", ask: "One step of a training has five tasks in a row: load the data 4 seconds, forward 10, loss 1, backward 20 and update 3. How long does a step take? Now the data for the next step is loaded while the current one is running. How long does a step take after the first one? How many minutes does this save over 1,000 steps? Two decimals are enough, and you may ignore the first step.", fields: [{ label: "In a row", answer: 38 }, { label: "With loading ahead", answer: 34 }, { label: "Saved, in minutes", answer: 66.666667 }], by: "[38, 34, 4000/60]", hint: "Loading now runs beside the longest path.", steps: ["$4 + 10 + 1 + 20 + 3 = 38$ seconds.", "Loading takes 4 seconds, and the rest takes 34. So the data is always ready in time: 34.", "$1{,}000 \\cdot 4 = 4{,}000$ seconds, about 66.67 minutes."], slips: [
      s([38, 34, 4000], "[38, 34, 4000]", "The first two are right. The time is asked for in minutes, so divide by 60."),
      s([38, 20, 300], "[38, 20, 300]", "The first one is right. Only loading runs at the same time. The other four tasks still wait for each other."),
      s([38, 30, 133.333333], "[38, 30, 8000/60]", "The first one is right. Loading takes 4 seconds, and you subtracted it twice."),
    ] },
    { id: "gd-edit", title: "From kitten to sitting", ask: "To compare two words, you may replace, insert or delete a letter, and each costs 1. A program puts this into a grid of nodes: one node for each number of letters used from KITTEN (0 to 6) and from SITTING (0 to 7). The cheapest path through the grid is the edit distance. How many nodes does the grid have? And how large is the distance?", fields: [{ label: "Nodes", answer: 56 }, { label: "Edit distance", answer: 3 }], by: "[56, 3]", hint: "K becomes S. What else has to change?", steps: ["$7 \\cdot 8 = 56$ nodes, because 0 letters is possible as well.", "K → S, E → I, and a G at the end.", "3 changes. The grid is a DAG, so one pass in topological order is enough."], slips: [
      s([42, 3], "[42, 3]", "The distance is right. Zero letters is a state, too: 7 and 8 possibilities."),
      s([56, 2], "[56, 2]", "The nodes are right. Did you think of the G at the end?"),
      s([56, 7], "[56, 7]", "The nodes are right. Most of the letters can stay: the I, both T and the N."),
    ] },
    { id: "gd-value", title: "What a place is worth", ask: "A program learns to walk to a goal. The goal is worth 10. Every other place is worth 0.9 times the value of its best neighbor. How much is a place worth that is 2 steps away from the goal? And one that is 3 steps away? Two decimals are enough.", fields: [{ label: "2 steps", answer: 8.1 }, { label: "3 steps", answer: 7.29 }], by: "[8.1, 7.29]", hint: "Begin at the goal, and go outward.", steps: ["One step away: $0.9 \\cdot 10 = 9$.", "Two steps: $0.9 \\cdot 9 = 8.1$.", "Three steps: $0.9 \\cdot 8.1 = 7.29$. Going through all places again and again until nothing changes is called value iteration. Its rule goes back to Richard Bellman, like the Bellman-Ford algorithm."], slips: [
      s([9, 8.1], "[9, 8.1]", "You are one step too early. The goal itself has 10, and one step away it is 9."),
      s([8, 7], "[8, 7]", "You subtracted 1 for each step. It is multiplied by 0.9."),
      s([8.1, 7.2], "[8.1, 7.2]", "The first one is right. In the last step, multiply 8.1 by 0.9. Don’t subtract 0.9."),
    ] },
    { id: "gd-hops", title: "A search in a few steps", ask: "A program for finding similar pictures keeps a million pictures in a graph, and each one has 30 neighbors. Suppose that each step leads only to new pictures. How many pictures does the third step reach? And what is the smallest number of steps k for which $30^k$ is larger than a million?", fields: [{ label: "3 steps", answer: 27000 }, { label: "Steps for a million", answer: 5 }], by: "[27000, 5]", hint: "Multiply by 30 for each step.", steps: ["$30^3 = 27{,}000$.", "$30^4 = 810{,}000$ isn’t enough yet.", "$30^5 = 24{,}300{,}000$. So 5 steps. That is why such a search can be so fast."], slips: [
      s([90, 5], "[90, 5]", "The second one is right. Each picture has 30 neighbors of its own, so multiply."),
      s([27000, 4], "[27000, 4]", "The first one is right. $30^4$ is 810,000, a little too small."),
      s([27000, 6], "[27000, 6]", "The first one is right. 5 steps are enough: $30^5$ is more than 24 million."),
    ] },
  ],
};
