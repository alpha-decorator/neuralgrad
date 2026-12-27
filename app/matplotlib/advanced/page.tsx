import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { plt } from "@/lib/matplotlib-code";
import { shown } from "@/lib/matplotlib-shown";

export const metadata: Metadata = { title: "Matplotlib: Advanced charts", description: "Optional: confusion matrix, ROC curve, learning curves, decision boundary, picture grid, attention map and more in Matplotlib, explained for beginners." };

export default function Page() {
  return (
    <Doc book="matplotlib" at={4} lead="This lesson is optional. Nothing after it depends on it, so you can also come back when you train your first model. After the meeting, the owner has a wish: “Every evening we pour tea away. Could a program tell us how much to make tomorrow?” These are the eight charts that show whether such a program is any good.">
      <Topic of={4} id="predicted">
        <p>The program below learns a straight line from the first 20 days of July: this temperature, that many cups. Then it predicts the last 10 days, which it has never seen. Did it do well?</p>
        <Code {...plt.mlAgainst} />
        <h3>The diagonal</h3>
        <p>Each dot is one day. To the right is what was sold, and upward what was predicted. If both are equal, the dot lies on the diagonal. Above it, the model promised too much, and below it too little.</p>
        <h3>The line and its errors</h3>
        <Eq of={["\\hat{y} = \\text{start} + \\text{slope} \\cdot x", "\\text{residual} = y - \\hat{y}"]} where={[["$x$", "What the model knows: the temperature."], ["$\\hat{y}$", "What it predicts. The hat means “estimated”."], ["$y$", "What really happened."], ["slope", "How much the prediction changes for one degree more."]]} />
        <p><code>np.polyfit</code> finds the start and the slope. It tries to make the squares of all the residuals, added up, as small as possible. To sum up the errors in one number, two formulas are common:</p>
        <Eq of={["\\text{MAE} = \\frac{1}{n} \\sum |y_i - \\hat{y}_i|", "\\text{RMSE} = \\sqrt{\\frac{1}{n} \\sum (y_i - \\hat{y}_i)^2}"]} where={[["MAE", "“Mean absolute error”: by how many cups the model is wrong on average."], ["RMSE", "“Root mean squared error”: also in cups, but one large error counts more than several small ones."]]} />
        <h3>What to look for</h3>
        <p>Most dots lie close to the line. One lies clearly below it: 102 cups were sold, and the model expected about 93. Such a day is worth a question. Was there a festival? A model can’t know what isn’t in its table.</p>
        <Note is="In machine learning">
          <p>This is the first chart to draw for any model that predicts a number. A single score, such as the mean error, can’t tell you whether a model is always a little wrong, or nearly always right and sometimes far off.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpAgainst} />
      </Topic>

      <Topic of={4} id="confusion">
        <p>The next idea: a camera at the counter counts the drinks by itself. For each picture, a program answers with a name: tea, coffee or lassi. To test it, somebody has labeled 150 pictures by hand. How many are right is one question. Which ones are mixed up is a better one.</p>
        <Code {...plt.mlConfusion} />
        <h3>Rows and columns</h3>
        <p>Each row is what the drink really was, and each column what the program said. On the diagonal, the two agree. Every other cell is a mistake with a name: 7 coffees were taken for tea, and 4 teas for coffee. Lassi and tea were never confused.</p>
        <h3>Four kinds of answers</h3>
        <p>Choose one class, such as coffee, and ask only: is it coffee, or not? Then each of the 150 pictures falls into one of four groups. “Positive” means that the program said “coffee”, and “true” means that it was right.</p>
        <table className="facts">
          <thead><tr><th>Group</th><th>What it means</th><th>For coffee</th></tr></thead>
          <tbody>
            <tr><th>TP, true positive</th><td>Coffee, and recognized</td><td>41</td></tr>
            <tr><th>FP, false positive</th><td>Something else, but called coffee</td><td>4 + 3 = 7</td></tr>
            <tr><th>FN, false negative</th><td>Coffee, but missed</td><td>7 + 2 = 9</td></tr>
            <tr><th>TN, true negative</th><td>Something else, and not called coffee</td><td>93</td></tr>
          </tbody>
        </table>
        <p>In the matrix, TP is the cell on the diagonal. FP is the rest of its column, and FN the rest of its row. TN is everything else.</p>
        <h3>From the matrix to the scores</h3>
        <Eq of={["\\text{accuracy} = \\frac{\\text{diagonal}}{\\text{all}}", "\\text{precision} = \\frac{TP}{TP + FP}", "\\text{recall} = \\frac{TP}{TP + FN}", "F_1 = 2 \\cdot \\frac{\\text{precision} \\cdot \\text{recall}}{\\text{precision} + \\text{recall}}"]} where={[["Accuracy", "How many of all the answers are right?"], ["Precision", "When the program says “coffee”, how often is that true?"], ["Recall", "How many of the real coffees did it find?"], ["$F_1$", "Both in one number. It is high only if both are high."]]} />
        <Shown {...shown.scores} />
        <p>Precision and recall answer different questions. A program that says “coffee” only when it is very sure has a high precision and a low recall. One that says “coffee” all the time has a recall of 1, and a poor precision.</p>
        <h3>What to do with it</h3>
        <p>That tells you what to do: the program needs more pictures of tea and coffee. The accuracy, 134 out of 150, or 89 percent, would never have told you so.</p>
        <Note is="Common mistake">
          <p>Some books and libraries swap the two axes. Always label them, and always read the labels before you read the numbers.</p>
        </Note>
        <h3>Exercise</h3>
        <p>So far, the matrix was given. Now build it from the answers.</p>
        <Code {...plt.mpMixups} />
      </Topic>

      <Topic of={4} id="roc">
        <p>The owner wants to send a voucher to customers who will probably come back. For each of 200 customers, a model gives a score: the higher, the more likely. But a score isn’t a decision. From which score on do you send a voucher? If you ask for a high score, you miss many. If you accept a low one, you waste vouchers.</p>
        <p>The program makes up its customers and scores with random numbers, so that you can see the method.</p>
        <Code {...plt.mlRoc} />
        <h3>What the two axes measure</h3>
        <p>Choose a limit, and send a voucher to everyone whose score is at least as high. The four groups from the last topic appear again: TP are the returning customers who got one, FP the others who got one, FN the returning ones you missed, and TN the others you rightly left out. A ROC curve compares two shares:</p>
        <Eq of={["\\text{TPR} = \\frac{TP}{TP + FN}", "\\text{FPR} = \\frac{FP}{FP + TN}"]} where={[["TPR", "“True positive rate”, going up: the share of the returning customers that you found. It is the same as recall."], ["FPR", "“False positive rate”, going right: the share of the others that you flagged by mistake."]]} />
        <h3>By hand, with five customers</h3>
        <p>Their scores are 0.9, 0.8, 0.6, 0.4 and 0.2. The first, the second and the fourth came back, so there are 3 returning customers and 2 others. Now lower the limit step by step:</p>
        <table className="facts">
          <thead><tr><th>Limit</th><th>TPR</th><th>FPR</th></tr></thead>
          <tbody>
            <tr><th>0.9</th><td>1/3 = 0.33</td><td>0/2 = 0</td></tr>
            <tr><th>0.8</th><td>2/3 = 0.67</td><td>0/2 = 0</td></tr>
            <tr><th>0.6</th><td>2/3 = 0.67</td><td>1/2 = 0.5</td></tr>
            <tr><th>0.4</th><td>3/3 = 1</td><td>1/2 = 0.5</td></tr>
            <tr><th>0.2</th><td>3/3 = 1</td><td>2/2 = 1</td></tr>
          </tbody>
        </table>
        <p>Each row is one point of the curve. The program above does the same for 200 customers. There, <code>recall</code> is the TPR, and <code>alarms</code> is the FPR.</p>
        <h3>The ROC curve</h3>
        <p>Begin with nobody, at the lower left. Then add one customer after another, the highest score first. If the customer does come back, the line goes up. If not, it goes to the right. A good model goes up steeply at first, toward the upper left corner. The dashed diagonal is what you would get by tossing a coin.</p>
        <h3>The area under the curve</h3>
        <p>The <strong>AUC</strong> sums up the curve in one number: the area below it. 1 is perfect, and 0.5 is a coin toss. There is a second way to read it. Take one returning customer and one other at random. The AUC is the chance that the returning one has the higher score:</p>
        <Eq of={"\\text{AUC} = \\frac{\\text{pairs in the right order}}{\\text{all pairs}}"} where={[["A pair", "One returning customer and one other. If their scores are equal, it counts as half."]]} />
        <Shown {...shown.auc} />
        <p>There are 3 · 2 = 6 pairs, and only one is in the wrong order: 0.4 came back, and 0.6 didn’t. So the AUC is 5/6. The area says the same: a height of 2/3 over the first half and of 1 over the second gives 0.33 + 0.5 = 0.83.</p>
        <h3>The precision–recall curve</h3>
        <p>It asks something else. Of all the vouchers you sent, how many went to the right people? At the left, you choose only a few customers, and nearly all of them are right. The more you want to find, the more often you are wrong.</p>
        <table className="facts">
          <tbody>
            <tr><th>Both groups are about equally large</th><td>The ROC curve is a good choice.</td></tr>
            <tr><th>What you look for is rare</th><td>Use precision and recall. In a ROC curve, thousands of easy cases hide the errors.</td></tr>
          </tbody>
        </table>
        <Note is="In machine learning">
          <p>The AUC is useful for comparing models, because it doesn’t depend on a limit. But in the end you need one, and only the curve helps you to choose it. In the library scikit-learn, <code>roc_curve(y_true, y_score)</code> gives you the points: first the true answers, then the scores.</p>
        </Note>
      </Topic>

      <Topic of={4} id="importance">
        <p>The tea model has grown. It now uses the temperature, the weekday, the rain and the stand. The owner asks a fair question: “And what does it go by?” Many models can answer that with a number for each feature. These four are made up.</p>
        <Code {...plt.mlImportance} />
        <h3>What the bars say</h3>
        <p>They say how much the model relies on each feature. It’s worth a look for two reasons. If a feature hardly counts, you may be able to leave it out. And if a strange feature is at the top, something is wrong with the data. A model that recognizes customers by their row number has learned nothing.</p>
        <h3>Where the numbers come from</h3>
        <p>One method works for every model. Mix up the values of a single column, and measure how much worse the predictions become. This is called <strong>permutation importance</strong>:</p>
        <Eq of={"\\text{importance}_j = s - s_j"} where={[["$s$", "The score of the model on data it hasn’t learned from."], ["$s_j$", "The score after column j was mixed up."]]} />
        <p>Suppose the model is right in 90 percent of the cases, and only in 60 percent once the temperatures are mixed up. Then the importance of the temperature is 0.90 − 0.60 = 0.30. If nothing changes, the importance is 0. Often all the numbers are then divided by their sum, so that they add up to 1, as they do here.</p>
        <Note is="Common mistake">
          <p>“Important for the model” doesn’t mean “the cause”. And if two features say nearly the same, as day and temperature did, they share their importance, and both can look small.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...plt.mpImportant} />
      </Topic>

      <Topic of={4} id="loss">
        <p>Remember the coffee for 2.5 rupees? Somebody typed a number wrongly. So the owner’s second wish is a program that reads the paper notebooks by itself. That is a job for a neural network.</p>
        <p>A network learns in small steps. It looks at some pictures of digits, guesses, and is corrected. This is repeated for hours or days. How do you know whether it is still learning anything? You write down its error, the <strong>loss</strong>, and draw it.</p>
        <p>The numbers in this file are made up, but the shape of the curves is one that you will meet often.</p>
        <Code {...plt.dlLoss} />
        <h3>What the loss measures</h3>
        <p>For each picture, the network gives a probability to every digit. The loss looks only at the probability of the right one. The usual formula is called <strong>cross-entropy</strong>:</p>
        <Eq of={"L = -\\frac{1}{n} \\sum_{i=1}^{n} \\ln(p_i)"} where={[["$p_i$", "The probability that the network gave to the right digit of picture i."], ["$\\ln$", "The natural logarithm. It is 0 for a probability of 1, and falls quickly as the probability comes close to 0."], ["$n$", "How many pictures there are."]]} />
        <Shown {...shown.surprise} />
        <p>Whoever is sure and right pays almost nothing. Whoever is sure and wrong pays a lot.</p>
        <h3>The words of training</h3>
        <dl className="points">
          <div><dt>Batch size</dt><dd>How many pictures the network sees before it is corrected once. In the question above: 50.</dd></div>
          <div><dt>Step</dt><dd>One such correction.</dd></div>
          <div><dt>Epoch</dt><dd>One pass through all the training pictures.</dd></div>
          <div><dt>Learning rate</dt><dd>How large each correction is.</dd></div>
        </dl>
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

      <Topic of={4} id="boundary">
        <p>What does it look like when a model learns by heart? With only two inputs, you can see it. Each point below has an x, a y and one of two kinds. Ask the model for its answer at 10,000 places, and color each place by the answer.</p>
        <Code {...plt.dlBoundary} />
        <h3>Reading the border</h3>
        <p>With <code>k = 1</code>, the border winds around single points and makes small islands. Every training point is right, and still you wouldn’t trust it. With <code>k = 15</code>, a few points are on the wrong side, but the border is simple. It will probably do better with new points.</p>
        <p>The model here isn’t a network. It asks the nearest neighbors, as in the Python lessons. The chart works for any model, because it needs nothing but the answers.</p>
        <h3>What k means</h3>
        <p>The model measures the distance from a place to every point, and takes the nearest ones. Then they vote.</p>
        <Eq of={"d = \\sqrt{(x_1 - x_2)^2 + (y_1 - y_2)^2}"} where={[["$d$", "The straight distance between two points."], ["$k$", "How many of the nearest points may vote. An odd number avoids a tie between two kinds."]]} />
        <p>The program leaves out the square root. It doesn’t change which point is nearest, and it saves time.</p>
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

      <Topic of={4} id="pictures">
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

      <Topic of={4} id="attention">
        <p>Beside the numbers, the notebooks hold remarks, such as “the cup fell because it was wet”. What was wet? You know it at once. A language model has to work it out, and it does so by looking at the other words. How strongly it looks at each one is its <strong>attention</strong>.</p>
        <p>The numbers below were made up for this example. A real model has many such grids at the same time.</p>
        <Code {...plt.dlAttention} />
        <h3>Reading an attention map</h3>
        <p>Choose a word at the left, and follow its row. The dark cells are the words that it takes into account. In the row “it”, the darkest cell is “cup”. So for this model, “it” means the cup.</p>
        <h3>From scores to shares</h3>
        <p>First, the model gives each pair of words a score, which can be any number. A <strong>softmax</strong> then turns the scores of one row into shares:</p>
        <Eq of={"a_j = \\frac{e^{s_j}}{\\sum_k e^{s_k}}"} where={[["$s_j$", "The score for word j."], ["$e$", "About 2.718. The power makes every score positive, and large scores stand out."], ["$a_j$", "The share of attention for word j. The shares of a row add up to 1."]]} />
        <Shown {...shown.shares} />
        <h3>The colors</h3>
        <p>It is the same kind of chart as the correlation heatmap. But the colors begin at 0 here, and there is only one kind of color, because a share can’t be negative.</p>
        <Note is="Common mistake">
          <p>An attention map shows where a model looked. It doesn’t prove why it gave its answer. Take it as a hint, and test your idea in another way.</p>
        </Note>
      </Topic>

      <Topic of={4} id="check">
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
