import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Problems } from "@/components/Problems";
import { nd } from "@/lib/numpy-deep-code";

export const metadata: Metadata = { title: "NumPy: Deep dive practice set", description: "Twenty-four NumPy problems in three levels, with test cases, from masked means to attention with several heads." };

const moderate = [nd.nqMasked, nd.nqFlip, nd.nqFall, nd.nqStreak, nd.nqCausal, nd.nqDisk, nd.nqWeave, nd.nqFirst];
const hard = [nd.nqBatchNorm, nd.nqCross, nd.nqBox, nd.nqWaves, nd.nqRuns, nd.nqPatches, nd.nqSearch, nd.nqDropout];
const reallyHard = [nd.nqPca, nd.nqRank, nd.nqRidge, nd.nqHeads, nd.nqFilters, nd.nqBackward, nd.nqBoxes, nd.nqTurn];

export default function Page() {
  return (
    <Doc book="numpyDeep" at={6} lead="The night is solved. The same tools are inside the models that you will meet next. Here are 24 problems, many of them parts of real networks, search engines and cameras.">
      <Topic of={6} id="moderate">
        <p>Each of these is two or three lines long. Write down the shape that you have and the shape that you want, and look for the step between them. If a problem seems to need a loop, write the loop first, and then replace it.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={6} id="hard">
        <p>These problems come from the inside of neural networks and from interviews. The text always says exactly what to calculate, so you don’t need to know the networks. If you get stuck, work out the first public example by hand.</p>
        <h3>A formula for the second problem</h3>
        <p>The softmax turns a row of scores into probabilities. The cross-entropy asks how surprised the model is by the right answer:</p>
        <Eq of={[String.raw`p_j = \frac{e^{z_j}}{\sum_k e^{z_k}}`, String.raw`L = -\log p_y`]} where={[["$z_j$", "The score of class j."], ["$p_j$", "Its probability. All of them add up to 1."], ["$y$", "The number of the right class."], ["$L$", "The loss: 0 if the model was completely sure and right, and large if it was sure and wrong."]]} />
        <p>By hand, for the scores 0 and 0: both classes get 1 / (1 + 1) = 0.5, and −log 0.5 ≈ 0.69.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={6} id="really-hard">
        <p>Take your time for these. Print the shape after every line, and compare it with what you expect. A single problem can take an hour, and that is normal. The hint gives you the plan, but the details are yours.</p>
        <h3>A formula for the fourth problem</h3>
        <p>In attention, each word looks at the others, and takes over a little from each. How much it takes is decided by a softmax over the scores:</p>
        <Eq of={[String.raw`S = \frac{H H^T}{\sqrt{k}}`, String.raw`O = \text{softmax}(S) \, H`]} where={[["$H$", "One head: a row for each word, and k columns."], ["$H H^T$", "The dot product of every word with every other. Similar words get a high score."], ["$k$", "The number of columns in a head. The root keeps the scores from growing with it."], ["$O$", "The result: for each word, a weighted mean of the rows of H."]]} />
        <p>By hand, for the two words (1, 0) and (0, 1), with one head, so k = 2. The first word may only look at itself, and stays (1, 0). The second has the scores 0 / √2 = 0 and 1 / √2 ≈ 0.71. The softmax makes 0.33 and 0.67 from them. So its result is 0.33 · (1, 0) + 0.67 · (0, 1) = (0.33, 0.67).</p>
        <h3>Formulas for the sixth problem</h3>
        <p>A <strong>gradient</strong> says, for each weight, how fast the loss grows if you make this weight a little larger. You find it by going backward through the network, one step at a time:</p>
        <Eq of={[String.raw`D_P = \frac{2 \, (P - Y)}{n}`, String.raw`G_2 = H^T D_P`, String.raw`D_H = D_P W_2^T \cdot [H > 0]`, String.raw`G_1 = X^T D_H`]} where={[["$D_P$", "How fast the loss grows with each prediction. n is the number of values in P."], ["$G_2$", "The gradient for W2."], ["$D_H$", "How fast the loss grows with each value of H. The brackets are 1 where H is above 0, and 0 elsewhere, multiplied position by position."], ["$G_1$", "The gradient for W1."]]} />
        <p>By hand, with single numbers: X = 1, W1 = 2, W2 = 3 and Y = 0. Forward, H = 2 and P = 6, so the loss is 36. Backward, 2 · 6 = 12, and the gradient for W2 is 2 · 12 = 24. The error that reaches H is 12 · 3 = 36, and with X = 1, the gradient for W1 is also 36. Check it: with W2 = 3.01, the loss is 6.02² = 36.24. That is 0.24 more for a step of 0.01, so 24 for each whole step.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Principal components and rotations</dt><dd>Two uses of the singular value decomposition: finding what matters, and finding how a camera was turned.</dd></div>
          <div><dt>PageRank</dt><dd>The idea with which Google began: an important page is one that important pages link to.</dd></div>
          <div><dt>Attention with several heads</dt><dd>The heart of a language model, with the rule that no word can see the future.</dd></div>
          <div><dt>Backpropagation</dt><dd>The way in which every network learns, written out without a library.</dd></div>
        </dl>
        <p>In a library such as PyTorch, attention and backpropagation are one line each. Now you know what these lines do.</p>
      </Topic>
    </Doc>
  );
}
