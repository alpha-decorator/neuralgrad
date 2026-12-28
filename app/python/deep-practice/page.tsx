import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Problems } from "@/components/Problems";
import { Shown } from "@/components/Shown";
import { deep } from "@/lib/python-deep-code";
import { shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Deep dive practice", description: "Twenty-four problems about classes, generators and decorators, from an undo button to an engine that finds gradients by itself." };

const moderate = [deep.pdUndo, deep.pdAccount, deep.pdMoving, deep.pdNews, deep.pdVocab, deep.pdScaler, deep.pdMatrix, deep.pdMemo];
const hard = [deep.pdStop, deep.pdPipeline, deep.pdMinStack, deep.pdLimiter, deep.pdLru, deep.pdMerge, deep.pdRetry, deep.pdLinked];
const reallyHard = [deep.pdSheet, deep.pdTree, deep.pdTrie, deep.pdTokens, deep.pdKmeans, deep.pdCalc, deep.pdGame, deep.pdAutograd];

export default function Page() {
  return (
    <Doc book="pythonDeep" at={9} lead="The business runs without you now. These problems are for you: small machines that you can build from an empty page.">
      <Topic of={9} id="moderate">
        <p>Each problem describes something that has to remember a little and do a little. Before you write a line, take a sheet of paper and answer two questions. What does the object need to know? And what changes when each method is called?</p>
        <p>The examples below a task may have several lines. They build an object, use it, and compare the last line with the expected value.</p>
        <p>Two of these come straight from machine learning. One learns a scale from data and uses it on new data, and the other turns words into numbers.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={9} id="hard">
        <p>Now the choice of what to store decides whether the solution becomes simple or complicated. If a method has to search through everything on each call, ask yourself what you could have written down earlier.</p>
        <p>Several of these are known from interviews: the stack with its smallest value, the cache that forgets, the chain of links. Here they are told in our own words, and the reason behind them is always the same. Make the frequent question cheap.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={9} id="really-hard">
        <p>These eight are small versions of large programs: a spreadsheet, the dictionary on a phone, the part of a language model that cuts words, a player that never loses. The last one is the engine inside PyTorch. An evening for each of them is time well spent.</p>
        <p>Many of them contain something that is built like itself: a tree made of trees, or a calculation inside a calculation. There, a function may call itself for the smaller part. This is called <strong>recursion</strong>. Here is an example, a sum over lists inside lists:</p>
        <Shown {...shown.inner} />
        <p>For the number 40, the function adds it. For the list <code>[36, [26]]</code>, it asks itself for the sum of that list, and adds the answer. Each call has its own <code>total</code>. The calls end, because every inner list is smaller than the one around it. So decide first when your function should stop calling itself. If it never does, Python ends it with a RecursionError.</p>
        <Problems of={reallyHard} />
        <h3>Summary</h3>
        <p>“A tree that stays sorted” is a <strong>binary search tree</strong>, and “Finish my word” uses a <strong>trie</strong>. “How a language model cuts words” is <strong>byte-pair encoding</strong> in a simple form. “A player that never loses” uses <strong>minimax</strong>, and “Read a sum like Python does” is a <strong>recursive descent parser</strong>. “An engine that finds gradients” is <strong>reverse-mode automatic differentiation</strong>, better known as backpropagation.</p>
        <p>You began this level with three untidy scripts. You are leaving it with the tools that libraries are made of. Next come NumPy, which makes numbers fast, and then Pandas and Matplotlib, which make them readable.</p>
      </Topic>
    </Doc>
  );
}
