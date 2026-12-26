import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { plt } from "@/lib/matplotlib-code";

export const metadata: Metadata = { title: "Matplotlib: Advanced charts", description: "Optional: confusion matrix, ROC curve, learning curves, decision boundary, picture grid, attention map and more in Matplotlib, explained for beginners." };

export default function Page() {
  return (
    <Doc book="matplotlib" at={3} lead="This lesson is optional. If you like, go straight to the practice set, and come back when you train your first model. After the meeting, the owner has a wish: “Every evening we pour tea away. Could a program tell us how much to make tomorrow?” These are the eight charts that show whether such a program is any good.">
      <Topic of={3} id="predicted">
        <p>The program below learns a straight line from the first 20 days of July: this temperature, that many cups. Then it predicts the last 10 days, which it has never seen. Did it do well?</p>
        <Code {...plt.mlAgainst} />
        <h3>The diagonal</h3>
        <p>Each dot is one day. To the right is what was sold, and upward what was predicted. If both are equal, the dot lies on the diagonal. Above it, the model promised too much, and below it too little.</p>
        <p>Most dots lie close to the line. One lies clearly below it: 102 cups were sold, and the model expected about 93. Such a day is worth a question. Was there a festival? A model can’t know what isn’t in its table.</p>
        <Note is="In machine learning">
          <p>This is the first chart to draw for any model that predicts a number. A single score, such as the mean error, can’t tell you whether a model is always a little wrong, or nearly always right and sometimes far off.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpAgainst} />
      </Topic>

      <Topic of={3} id="confusion">
        <p>The next idea: a camera at the counter counts the drinks by itself. For each picture, a program answers with a name: tea, coffee or lassi. To test it, somebody has labeled 150 pictures by hand. How many are right is one question. Which ones are mixed up is a better one.</p>
        <Code {...plt.mlConfusion} />
        <h3>Rows and columns</h3>
        <p>Each row is what the drink really was, and each column what the program said. On the diagonal, the two agree. Every other cell is a mistake with a name: 7 coffees were taken for tea, and 4 teas for coffee. Lassi and tea were never confused.</p>
        <p>That tells you what to do: the program needs more pictures of tea and coffee. The accuracy, 134 out of 150, or 89 percent, would never have told you so.</p>
        <Note is="Common mistake">
          <p>Some books and libraries swap the two axes. Always label them, and always read the labels before you read the numbers.</p>
        </Note>
        <h3>Exercise</h3>
        <p>So far, the matrix was given. Now build it from the answers.</p>
        <Code {...plt.mpMixups} />
      </Topic>

      <Topic of={3} id="roc">
        <p>The owner wants to send a voucher to customers who will probably come back. For each of 200 customers, a model gives a score: the higher, the more likely. But a score isn’t a decision. From which score on do you send a voucher? If you ask for a high score, you miss many. If you accept a low one, you waste vouchers.</p>
        <p>The program makes up its customers and scores with random numbers, so that you can see the method.</p>
        <Code {...plt.mlRoc} />
        <h3>The ROC curve</h3>
        <p>Begin with nobody, at the lower left. Then add one customer after another, the highest score first. If the customer does come back, the line goes up. If not, it goes to the right. A good model goes up steeply at first, toward the upper left corner. The dashed diagonal is what you would get by tossing a coin.</p>
        <h3>The precision–recall curve</h3>
        <p>It asks something else. Of all the vouchers you sent, how many went to the right people? At the left, you choose only a few customers, and nearly all of them are right. The more you want to find, the more often you are wrong.</p>
        <table className="facts">
          <tbody>
            <tr><th>Both groups are about equally large</th><td>The ROC curve is a good choice.</td></tr>
            <tr><th>What you look for is rare</th><td>Use precision and recall. In a ROC curve, thousands of easy cases hide the errors.</td></tr>
          </tbody>
        </table>
        <Note is="In machine learning">
          <p>The <strong>AUC</strong> sums up a ROC curve in one number, the area under it. 1 is perfect, and 0.5 is a coin toss. It is useful for comparing models, but the curve tells you which limit to choose.</p>
        </Note>
      </Topic>

      <Topic of={3} id="importance">
        <p>The tea model has grown. It now uses the temperature, the weekday, the rain and the stand. The owner asks a fair question: “And what does it go by?” Many models can answer that with a number for each feature. These four are made up.</p>
        <Code {...plt.mlImportance} />
        <h3>What the bars say</h3>
        <p>They say how much the model relies on each feature. It’s worth a look for two reasons. If a feature hardly counts, you may be able to leave it out. And if a strange feature is at the top, something is wrong with the data. A model that recognizes customers by their row number has learned nothing.</p>
        <Note is="Common mistake">
          <p>“Important for the model” doesn’t mean “the cause”. And if two features say nearly the same, as day and temperature did, they share their importance, and both can look small.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpImportant} />
      </Topic>

      <Topic of={3} id="loss">
        <p>Remember the coffee for 2.5 rupees? Somebody typed a number wrongly. So the owner’s second wish is a program that reads the paper notebooks by itself. That is a job for a neural network.</p>
        <p>A network learns in small steps. It looks at some pictures of digits, guesses, and is corrected. This is repeated for hours or days. How do you know whether it is still learning anything? You write down its error, the <strong>loss</strong>, and draw it.</p>
        <p>The numbers in this file are made up, but the shape of the curves is one that you will meet often.</p>
        <Code {...plt.dlLoss} />
        <h3>Two lines, one message</h3>
        <p>The error on the training pictures falls to the end. The error on new pictures falls too, until about epoch 16. Then it rises again. From there on, the network learns its training pictures by heart, with every stain and every blot. This is called <strong>overfitting</strong>.</p>
        <h3>What the shape tells you</h3>
        <table className="facts">
          <tbody>
            <tr><th>Both lines fall</th><td>It is still learning. Go on.</td></tr>
            <tr><th>Training falls, validation rises</th><td>Overfitting. Stop at the lowest point, or collect more data.</td></tr>
            <tr><th>Both stay high</th><td>The network is too small, or it learns too slowly.</td></tr>
            <tr><th>The line jumps wildly</th><td>The steps are too large. Lower the learning rate.</td></tr>
          </tbody>
        </table>
        <Note is="In machine learning">
          <p>This is the chart you will look at most. Tools such as TensorBoard draw it while the network is training, so that you can stop a hopeless run early.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Usually the accuracy, the share of right answers, stands beside the loss.</p>
        <Code {...plt.mpCurves} />
      </Topic>

      <Topic of={3} id="boundary">
        <p>What does it look like when a model learns by heart? With only two inputs, you can see it. Each point below has an x, a y and one of two kinds. Ask the model for its answer at 10,000 places, and color each place by the answer.</p>
        <Code {...plt.dlBoundary} />
        <h3>Reading the border</h3>
        <p>With <code>k = 1</code>, the border winds around single points and makes small islands. Every training point is right, and still you wouldn’t trust it. With <code>k = 15</code>, a few points are on the wrong side, but the border is simple. It will probably do better with new points.</p>
        <p>The model here isn’t a network. It asks the nearest neighbors, as in the Python lessons. The chart works for any model, because it needs nothing but the answers.</p>
        <h3>How it is made</h3>
        <dl className="steps">
          <div><dt><code>np.meshgrid</code></dt><dd>Makes a fine grid of places.</dd></div>
          <div><dt>The model</dt><dd>Gives an answer for each of them.</dd></div>
          <div><dt><code>ax.contourf</code></dt><dd>Fills the areas with the color of their answer.</dd></div>
          <div><dt><code>ax.scatter</code></dt><dd>Puts the real points on top.</dd></div>
        </dl>
        <h3>Exercise</h3>
        <p>A single neuron, the smallest part of a network, always draws a straight border. You can work it out with a formula.</p>
        <Code {...plt.mpBoundary} />
      </Topic>

      <Topic of={3} id="pictures">
        <p>Back to the notebooks. The network now reads digits, and its accuracy seems good. Before you trust the number, look at the pictures. Here are twelve digits, drawn for this lesson, very small and a little dirty.</p>
        <Code {...plt.dlPictures} />
        <h3>What you see that no number tells you</h3>
        <p>A 7 was read as a 1, and a 9 as a 4. Look closely, and you will understand why: their shapes are close, and the pictures are poor. Sometimes a grid like this also shows a different problem: the label itself is wrong, and the network was right.</p>
        <h3>Pictures as charts</h3>
        <p><code>ax.imshow</code> draws a grid of numbers as a picture. <code>cmap=&quot;gray_r&quot;</code> makes large numbers dark, like ink on paper. The r stands for “reversed”. <code>ax.axis(&quot;off&quot;)</code> removes the scales, which mean nothing here.</p>
        <Note is="Good practice">
          <p>Draw a batch before you train, exactly as the network gets it. Upside-down pictures, mixed-up colors and shifted labels show themselves at once. Finding them afterward can take days.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpPictures} />
      </Topic>

      <Topic of={3} id="attention">
        <p>Beside the numbers, the notebooks hold remarks, such as “the cup fell because it was wet”. What was wet? You know it at once. A language model has to work it out, and it does so by looking at the other words. How strongly it looks at each one is its <strong>attention</strong>.</p>
        <p>The numbers below were made up for this example. A real model has many such grids at the same time.</p>
        <Code {...plt.dlAttention} />
        <h3>Reading an attention map</h3>
        <p>Choose a word at the left, and follow its row. The dark cells are the words that it takes into account. In the row “it”, the darkest cell is “cup”. So for this model, “it” means the cup.</p>
        <p>It is the same kind of chart as the correlation heatmap. But the colors begin at 0 here, and there is only one kind of color, because a share can’t be negative.</p>
        <Note is="Common mistake">
          <p>An attention map shows where a model looked. It doesn’t prove why it gave its answer. Take it as a hint, and test your idea in another way.</p>
        </Note>
      </Topic>

      <Topic of={3} id="check">
        <p>Two exercises, both harder than usual. In the first, you build a precision–recall curve step by step. Do the first example on paper before you write.</p>
        <Code {...plt.mpPrecision} />
        <p>In the second, raw scores become an attention map, with the softmax that every language model uses.</p>
        <Code {...plt.mpAttention} />
        <h3>Which chart answers what</h3>
        <table className="facts">
          <tbody>
            <tr><th>Predicted against actual</th><td>How close are the predicted numbers?</td></tr>
            <tr><th>Confusion matrix</th><td>Which categories are mixed up?</td></tr>
            <tr><th>ROC and precision–recall curves</th><td>Which limit should I choose?</td></tr>
            <tr><th>Feature importance</th><td>What does the model go by?</td></tr>
            <tr><th>Learning curves</th><td>Is it still learning?</td></tr>
            <tr><th>Decision boundary</th><td>Where does the answer change?</td></tr>
            <tr><th>Picture grid</th><td>What do the examples look like?</td></tr>
            <tr><th>Attention map</th><td>Which parts of the input count?</td></tr>
          </tbody>
        </table>
      </Topic>
    </Doc>
  );
}
