import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Closed, Lanes, OneWay, Untangle } from "@/components/graphs/basics";
import { askFigs, HariTown, Kinds, PathCycle } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: What a graph is", description: "Places and lanes, friends and friendships, atoms and bonds. How to draw what is connected with what, and what the drawing tells you." };

export default function Page() {
  return (
    <Doc book="graphs" at={0} lead="The machine is running, and the bottles have to reach the shops. Hari drives the cart. He needs no map: the whole town is in his head. But on Monday morning, he is in bed with a fever. The cart is loaded, and Esha is holding the reins. “Where to?” Nobody knows. So the owner calls Hari and takes a pencil.">
      <Topic of={0} id="nodes">
        <P>{"“There are seven places,” says Hari with a hoarse voice. “From the Depot, you can go to the Station, to the Market and to the Library. From the Station to the Market and to the Park …” The owner draws a dot for each place, and a line for each lane:"}</P>
        <HariTown />
        <h3>Nodes and edges</h3>
        <P>{"This drawing is a **graph**. It has only two ingredients:"}</P>
        <Points of={[["Node","A thing: a place, a person, an atom, a word. It is drawn as a dot. It is also called a **vertex**."],["Edge","A connection between two nodes: a lane, a friendship, a bond. It is drawn as a line."]]} />
        <Eq of={"G = (V, E)"} where={[["$G$","The graph."],["$V$","The set of its nodes, here 7: D, S, M, L, P, B and H."],["$E$","The set of its edges, here 12, such as D–S."]]} />
        <P>{"The word **graph** has a second meaning. In the lesson Functions, the graph of a function was a curve on a coordinate plane. The two have nothing to do with each other, except for the name."}</P>
        <h3>What the drawing doesn’t say</h3>
        <P>{"The owner is no artist. Is the Park really north of the Bakery? Is the lane to the Harbor straight? To find out how much that matters, tidy up a drawing yourself:"}</P>
        <Untangle />
        <P>{"Two drawings show the same graph if the same nodes are connected. Lengths, angles and crossings mean nothing. So you may always draw a graph in the way that is easiest to read."}</P>
        <h3>The same idea everywhere</h3>
        <Facts head={["What","Nodes","Edges"]} rows={[["Town","Places","Lanes"],["Social network","People","Friendships"],["Molecule","Atoms","Bonds"],["World Wide Web","Pages","Links"],["Family","People","“is a child of”"]]} />
        <Note is="Common mistake"><P>{"Beginning to draw before it is clear what an edge means. “Esha and Dev” could mean that they are friends, that they work together, or that they live in the same street. Each one gives another graph."}</P></Note>
        <Note is="In machine learning"><P>{"Many kinds of data are graphs by nature: molecules, networks of friends, road maps. A **graph neural network** learns from them directly. It predicts, for example, whether a molecule works as a medicine."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["graph-basics/nodes"]} figs={askFigs(exercises["graph-basics/nodes"])} />
        <Terms of="graph-basics/nodes" />
      </Topic>

      <Topic of={0} id="degree">
        <P>{"“If one of the lanes is closed, which place is hit hardest?” asks Esha. Look at the town once more. Two lanes end at the Harbor. Five end at the Market. Whoever stands there has the most choices."}</P>
        <h3>Degree</h3>
        <P>{"The **degree** of a node is the number of edges that end there. Here are all seven:"}</P>
        <Facts head={["Place","D","S","M","L","P","B","H"]} rows={[["Degree","3","3","5","3","4","4","2"]]} />
        <P>{"Two nodes that share an edge are **neighbors**. So the degree is also the number of neighbors: the Harbor has the Park and the Bakery."}</P>
        <P>{"Now turn it around. You know the degrees that you want, and you build the lanes:"}</P>
        <Lanes />
        <h3>Handshaking lemma</h3>
        <Eq of={"\\sum_{v \\in V} \\deg(v) = 2 \\, |E|"} where={[["$\\sum_{v \\in V}$","Go through all nodes, and add up."],["$\\deg(v)$","The degree of the node v."],["$|E|$","The number of edges."]]} />
        <P>{"The name comes from a party. If you ask all guests how often they have shaken hands, and add up the answers, every handshake is counted twice. It takes two hands."}</P>
        <Steps of={[["Add up the degrees of the town","$3 + 3 + 5 + 3 + 4 + 4 + 2 = 24$."],["Divide by 2","$24 / 2 = 12$ lanes. So many are on the map."],["Use it as a check","If the sum is odd, something was counted wrong. An odd number of ends can’t be paired."]]} />
        <h3>How many edges are possible?</h3>
        <P>{"In a town with n places, each place could have a lane to $n - 1$ others. Such a graph is called **complete**:"}</P>
        <Eq of={"|E| \\le \\frac{n \\, (n - 1)}{2}"} where={[["$n$","The number of nodes."],["$n - 1$","The neighbors that a node can have at most."],["2","Each edge was counted from both of its ends."]]} />
        <P>{"For the 7 places, $\\frac{7 \\cdot 6}{2} = 21$ lanes would be possible, and there are 12. If only a small part of the possible edges exists, the graph is called **sparse**. Large graphs nearly always are."}</P>
        <Note is="In machine learning"><P>{"In a network of friends, most people have few edges, and a few have very many. Such a node is called a **hub**. A model that averages over neighbors has to deal with both: with somebody who has two friends, and with somebody who has two million."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["graph-basics/degree"]} figs={askFigs(exercises["graph-basics/degree"])} />
        <Terms of="graph-basics/degree" />
      </Topic>

      <Topic of={0} id="kinds">
        <P>{"“And don’t take the new street along the river,” Hari calls into the phone. “That one is one-way.” – “Is it long?” – “Seven minutes with a full cart.” The lines of the drawing can’t say either of these things yet."}</P>
        <h3>Direction and weight</h3>
        <Kinds />
        <Points of={[["Undirected graph","An edge has no direction. If you can go from A to B, you can also go back. A friendship is like that."],["Directed graph","An edge is an arrow, from one node to another. A → B says nothing about B → A. “Follows” in an app is like that."],["Weighted graph","Each edge has a number, the **weight**: minutes, meters, a price, a probability."]]} />
        <P>{"The two can be combined. A map with one-way streets and minutes is a directed, weighted graph."}</P>
        <h3>In-degree and out-degree</h3>
        <P>{"With arrows, a node has two degrees. The **in-degree** counts the arrows that arrive, and the **out-degree** those that leave. In the second picture, one arrow arrives at A, from B, and two leave, to B and C."}</P>
        <Eq of={"\\sum_{v} \\deg_{\\text{in}}(v) = \\sum_{v} \\deg_{\\text{out}}(v) = |E|"} where={[["$\\deg_{\\text{in}}(v)$","The number of arrows that arrive at v."],["$\\deg_{\\text{out}}(v)$","The number of arrows that leave v."],["$|E|$","The number of arrows. Each one leaves once and arrives once."]]} />
        <h3>What a direction changes</h3>
        <P>{"The town council wants to make all streets one-way. Can the cart still get everywhere?"}</P>
        <OneWay />
        <P>{"If each node can be reached from every other one along the arrows, the graph is called **strongly connected**."}</P>
        <Note is="Common mistake"><P>{"Drawing a line although the relation has a direction. “Dev follows Esha” isn’t “Dev and Esha are friends”. If you lose the arrow, you can’t get it back later."}</P></Note>
        <Note is="In machine learning"><P>{"In a neural network, the edges are directed and weighted: values flow from one layer to the next, and the weight says how much of a value is passed on. Training means changing these weights."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["graph-basics/kinds"]} figs={askFigs(exercises["graph-basics/kinds"])} />
        <Terms of="graph-basics/kinds" />
      </Topic>

      <Topic of={0} id="connected">
        <P>{"On Tuesday, there are road works in the old town. One lane will be closed, and nobody knows yet which one. The old town has eight places. Will the cart still get to all of them?"}</P>
        <h3>Path and cycle</h3>
        <PathCycle />
        <Points of={[["Path","A way along edges that visits no node twice. Its **length** is the number of its edges. A–C–B–D–G has the length 4."],["Cycle","A way that comes back to its start, without using an edge or another node twice. A–C–B–D–F–A has the length 5."],["Component","All nodes that can reach each other, and nobody else. A graph with only one component is **connected**."]]} />
        <P>{"A **walk** is more general than a path: it may visit places again and turn around. You will need this word in the next lesson."}</P>
        <h3>Which lane can’t be missed?</h3>
        <Closed />
        <P>{"An edge whose removal cuts the graph is called a **bridge**. The rule is short: an edge is a bridge exactly if it lies on **no** cycle."}</P>
        <h3>How many edges does it take?</h3>
        <P>{"Start with n places and no lane at all. That’s n components. Each new lane can join two of them into one. To get from n down to 1, you need at least"}</P>
        <Eq of={"|E| \\ge n - 1"} where={[["$n$","The number of nodes."],["$n - 1$","The smallest number of edges with which a graph can be connected."]]} />
        <P>{"A connected graph with exactly $n - 1$ edges has no cycle, and each of its edges is a bridge. Such a graph is called a **tree**. A family tree and the folders on your computer have this form."}</P>
        <Note is="Good practice"><P>{"Before you calculate anything on a graph, count its components. Two nodes in different components have no distance at all, and many programs then return infinity or an error."}</P></Note>
        <Note is="In machine learning"><P>{"In a network of customers and the devices they use, a component often is one household. Banks look for unusually large components of accounts that share a phone number or an address, because fraud often comes in groups."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["graph-basics/connected"]} figs={askFigs(exercises["graph-basics/connected"])} />
        <Terms of="graph-basics/connected" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"Nine exercises. A quick drawing on paper helps with nearly all of them, and it doesn’t have to be pretty."}</P>
        <Sums of={exercises["graph-basics/check"]} figs={askFigs(exercises["graph-basics/check"])} />
      </Topic>
    </Doc>
  );
}
