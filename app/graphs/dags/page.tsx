import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { P, Points, Steps, Terms } from "@/components/Text";
import { Backward, Order, Stuck } from "@/components/graphs/dags";
import { askFigs, BothPasses, InLine, Three } from "@/components/diagrams/graphs";
import { exercises } from "@/lib/graphs-exercises";

export const metadata: Metadata = { title: "Graphs: DAGs", description: "Plans that can be carried out, orders that respect every arrow, and why a neural network finds its slopes backward." };

export default function Page() {
  return (
    <Doc book="graphs" at={2} lead="The map is in the computer, the cart knows its way, and still it leaves late every day. Dev has written a plan for the morning, with an arrow for everything that has to be finished before something else. It looks tidy. But at six o’clock, Esha and Gita stand in front of it, and nobody begins.">
      <Topic of={2} id="acyclic">
        <P>{"“I can’t label,” says Esha, “the crates aren’t checked.” – “I can’t check,” says Gita, “they aren’t packed.” – “And nobody can pack them,” says Dev slowly, “because there are no labels on them.” Look at the plan. Can you repair it?"}</P>
        <Stuck />
        <h3>Directed acyclic graph</h3>
        <P>{"A plan with arrows works only if no way leads back to its start. Such a graph has a long name, and everybody uses the short one: **DAG**."}</P>
        <Points of={[["Directed","The edges are arrows. “A before B” isn’t “B before A”."],["Acyclic","There is no cycle. If you follow the arrows, you never come back."],["Graph","Nodes and edges, as always."]]} />
        <Three />
        <P>{"A tree with arrows that lead away from its root is always a DAG. But a DAG doesn’t have to be a tree: several arrows may arrive at one node. In a plan, this is normal. Before you can fill, the bottles have to be washed **and** the tea has to be cool."}</P>
        <h3>Sources and sinks</h3>
        <P>{"In a DAG, there is always at least one node to which no arrow leads, a **source**. Here is why: take any node, and go backward along the arrows. You can never get to the same node twice, and there are only finitely many nodes. So at some point, you can’t go on. There, the plan begins. In the same way, there is always at least one **sink**, from which no arrow leads away."}</P>
        <Note is="Common mistake"><P>{"Looking for cycles without the arrows. In the second picture, the lines A–B–D–C–A form a ring. But along the arrows, you can’t walk around it. So it is no cycle."}</P></Note>
        <Note is="In machine learning"><P>{"Where one thing causes another, scientists draw DAGs as well: rain → fewer guests → fewer cups. Nothing can be its own cause. Such a **causal graph** says what you have to take into account when you compare groups."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["dags/acyclic"]} figs={askFigs(exercises["dags/acyclic"])} />
        <Terms of="dags/acyclic" />
      </Topic>

      <Topic of={2} id="topological">
        <P>{"The circle is gone. On Wednesday, Gita has the day off, and Esha is alone. She can’t do two things at the same time. So the plan, with all its branches, has to become a plain list: first this, then that."}</P>
        <Order />
        <h3>Topological order</h3>
        <P>{"A **topological order** is a list of all nodes in which every arrow points from an earlier node to a later one:"}</P>
        <InLine />
        <P>{"Every DAG has at least one such order, and usually many. This one has 21, because washing and charging can be moved around. A graph with a cycle has none: whichever node of the cycle you put first, an arrow would lead back to it."}</P>
        <h3>Kahn’s algorithm</h3>
        <P>{"What you did by hand works for every plan. Arthur Kahn wrote it down in 1962:"}</P>
        <Steps of={[["Count","For each node, count the arrows that arrive: its in-degree."],["Take","Take any node with 0, and write it down."],["Cross out","Remove its arrows. The nodes at their tips count one less."],["Repeat","Go on until all nodes are on the list. If nodes are left, but none has 0, there is a cycle."]]} />
        <P>{"For the morning, the counts at the beginning are: Brew 0, Wash 0, Charge 0, Cool 1, Label 1, Pack 1, Fill 2 and Go 2. After Brew, Cool drops to 0."}</P>
        <P>{"Each node is taken once, and each arrow is removed once. So even a plan with a million tasks is sorted in a moment."}</P>
        <Note is="Good practice"><P>{"In Python, you don’t have to write this yourself. `graphlib.TopologicalSorter(graph)` is a part of the standard library. `graph` is a dictionary that lists, for each node, the nodes that must come **before** it. `.static_order()` gives the order, and a cycle raises a `CycleError`."}</P></Note>
        <Note is="In machine learning"><P>{"Data pipelines are DAGs: load, clean, train, test. Tools such as Airflow start each step as soon as everything before it is finished, and they refuse a plan with a cycle."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["dags/topological"]} figs={askFigs(exercises["dags/topological"])} />
        <Terms of="dags/topological" />
      </Topic>

      <Topic of={2} id="backward">
        <P>{"In Calculus, you followed a change through a chain of calculations. A real network isn’t a chain. Values are used in several places, thousands of times. In which order can you work out all the slopes? This is a question about a plan. So draw it as a DAG."}</P>
        <P>{"Take a small calculation: $s = a + b$, then $m = s \\cdot b$, and then $L = m + s$. An arrow means “is used for”. With a = 2 and b = 3, the values are s = 5, m = 15 and L = 20."}</P>
        <Backward />
        <h3>Forward and backward</h3>
        <BothPasses />
        <Points of={[["Forward pass","The values are worked out in topological order. Before m, you need s."],["Backward pass","The slopes are worked out in the **reverse** order. Before the slope of s, you need the slopes of m and L, because both use s."]]} />
        <h3>Where a value is used twice</h3>
        <Eq of={"\\frac{\\partial L}{\\partial s} = \\sum_{u} \\frac{\\partial L}{\\partial u} \\cdot \\frac{\\partial u}{\\partial s}"} where={[["$u$","Each node that uses s directly: the tips of its arrows."],["$\\frac{\\partial L}{\\partial u}$","The slope of L with respect to u. It has to be finished already."],["$\\frac{\\partial u}{\\partial s}$","How much u changes if s changes: the slope of one single step."]]} />
        <Steps of={[["Slope of s, part 1","L uses s directly: $1 \\cdot 1 = 1$."],["Slope of s, part 2","m uses s, and $\\frac{\\partial m}{\\partial s} = b = 3$: $1 \\cdot 3 = 3$."],["Together","$1 + 3 = 4$."],["Slope of b","Through s: $4 \\cdot 1 = 4$. Through m: $1 \\cdot s = 5$. Together 9."]]} />
        <P>{"Check it with small numbers: with b = 3.01, $s = 5.01$ and $L = 5.01 \\cdot 3.01 + 5.01 \\approx 20.09$. That is 0.09 more, for a step of 0.01. So the slope is 9."}</P>
        <P>{"This procedure is called **backpropagation**. Each arrow is used only once, no matter how many paths lead through the graph. That is why networks with billions of weights can be trained at all."}</P>
        <Note is="In machine learning"><P>{"PyTorch builds this DAG while your program calculates. `loss.backward()` goes through it in reverse topological order, and **adds** the slope of each weight to its `.grad`. It adds because a weight may be used several times. But it also adds to what is left from the step before. So you have to set the slopes back to zero before each new step."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["dags/backward"]} figs={askFigs(exercises["dags/backward"])} />
        <Terms of="dags/backward" />
      </Topic>

      <Topic of={2} id="check">
        <P>{"Nine exercises. Count the arrows that arrive before you do anything else."}</P>
        <Sums of={exercises["dags/check"]} figs={askFigs(exercises["dags/check"])} />
      </Topic>
    </Doc>
  );
}
