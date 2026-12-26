import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Problems } from "@/components/Problems";
import { np } from "@/lib/numpy-code";

export const metadata: Metadata = { title: "NumPy: Practice set", description: "Twenty-four NumPy problems in three levels, with test cases, from scaling data to writing attention." };

const moderate = [np.npUnit, np.npClosest, np.npRises, np.npAccuracy, np.npChecker, np.npBorder, np.npSortRows, np.npSplit];
const hard = [np.npStandard, np.npOneHot, np.npMoving, np.npImpute, np.npConfusion, np.npPool, np.npRotate, np.npTop];
const reallyHard = [np.npSoftmax, np.npDistance, np.npKnn, np.npTrain, np.npConvolve, np.npMeans, np.npLife, np.npAttention];

export default function Page() {
  return (
    <Doc book="numpy" at={4} lead="The transmission is over. The same handful of operations is enough for the data and the models that come next. These problems prove it.">
      <Topic of={4} id="moderate">
        <p>Each of these takes only a few lines. Before you write them, note the shape you start with and the shape you want to end with. Then look for the operation that leads from one to the other.</p>
        <p>The tests check your results, not your method. A loop is allowed. If you use one, solve the problem, and then try to get rid of it.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={4} id="hard">
        <p>Raw data is never ready for a model. Columns differ in scale, values are missing, and classes are words or numbers without an order. These are the steps that prepare it, and the ones that check the result.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={4} id="really-hard">
        <p>In Python, you wrote the nearest neighbors and a straight-line fit with loops. Here they come back without them. The others are parts of real networks, and one famous game. Expect to spend some time on each.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Softmax</dt><dd>The last step of nearly every classifier. It turns scores into probabilities.</dd></div>
          <div><dt>Convolution and pooling</dt><dd>The building blocks of networks that recognize pictures.</dd></div>
          <div><dt>Gradient descent</dt><dd>The way almost every modern model is trained.</dd></div>
          <div><dt>Attention</dt><dd>The operation at the center of large language models.</dd></div>
        </dl>
        <p>PyTorch provides all of them, ready-made and faster. When you meet them there, you will know what is inside.</p>
      </Topic>
    </Doc>
  );
}
