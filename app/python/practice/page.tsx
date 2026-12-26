import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Problems } from "@/components/Problems";
import { code } from "@/lib/python-code";

export const metadata: Metadata = { title: "Python: Practice set", description: "Twenty-four Python problems in three levels, with test cases, from counting orders to writing small learning algorithms." };

const moderate = [code.countItems, code.summary, code.pair, code.bothWays, code.running, code.zerosLast, code.sameLetters, code.onlyOnce];
const hard = [code.load, code.median, code.balanced, code.bestTrade, code.merge, code.topItems, code.noRepeat, code.allBut];
const reallyHard = [code.neighbors, code.fit, code.nextWord, code.bestStretch, code.fewestCoins, code.rain, code.typos, code.islands];

export default function Page() {
  return (
    <Doc book="python" at={6} lead="No new ideas here, only bigger problems. They need everything you have learned, and nobody tells you which part.">
      <Topic of={6} id="moderate">
        <p>A month has gone by. The stall is doing well, and you have questions that no single line of Python can answer.</p>
        <p>Before you type, say in plain words how you would do it with pen and paper. Then turn each sentence into a line. If you get stuck, print what you have so far, or open the hint.</p>
        <p>Several of these are well-known interview problems. You will meet them again on sites such as LeetCode, usually with less tea.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={6} id="hard">
        <p>Your helpers now write the orders down themselves, each in their own way. And a festival has turned your averages upside down. This is what real data does.</p>
        <p>Each problem has more than one correct solution. The tests only look at what your function returns, so choose the way that you find clearest.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={6} id="really-hard">
        <p>In Section 1 you watched machines learn. The first three problems here build such machines, using only what is in these lessons. The other five are famous for needing one good idea. Take your time. An evening for each would be nothing to be ashamed of.</p>
        <Problems of={reallyHard} />
        <h3>Summary</h3>
        <p>The first is called <strong>k-nearest neighbors</strong>, a classifier. The second is <strong>linear regression</strong>, trained with <strong>gradient descent</strong>. The third is a <strong>bigram model</strong>, the simplest language model. Libraries run them faster and with more features, but the idea inside is the one you wrote.</p>
        <p>“As few coins as possible” and “How bad is the typo?” use <strong>dynamic programming</strong>: solve the small cases first, and build the large one from them.</p>
        <p>You know enough Python to move on. The Deep dive is there when you want more, and it ends with a small PyTorch of your own.</p>
      </Topic>
    </Doc>
  );
}
