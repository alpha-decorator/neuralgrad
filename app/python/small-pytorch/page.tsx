import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Bend, Cycle, Slopes } from "@/components/diagrams/python";
import { Eq } from "@/components/Eq";
import { deep } from "@/lib/python-deep-code";
import { listed, shown } from "@/lib/python-deep-shown";

export const metadata: Metadata = { title: "Python: Your own small PyTorch", description: "Build a small deep learning library in plain Python: layers, models, loss, gradients, an optimizer, a data loader and the training loop." };

export default function Page() {
  return (
    <Doc book="pythonDeep" at={8} lead="“And one day, I want it to tell me a number for tomorrow.” The owner said this on the first evening. Today you build a machine that can do it, out of everything you have learned.">
      <Topic of={8} id="layer">
        <p>How much tea will the Station sell tomorrow? Ravi has two hunches. On hot days, people drink less hot tea, about 4 cups less for each degree. And on Sundays, there are about 10 more. On an ordinary day at 20 degrees, it is about 160 cups.</p>
        <p>That is already a complete recipe: begin with 160, and correct it for each thing you know. In a program, such a recipe is a <strong>layer</strong>.</p>
        <Code {...deep.dpLayer} />
        <h3>The formula</h3>
        <Eq of={String.raw`\hat{y} = w_1 x_1 + w_2 x_2 + b`} where={[["$\\hat{y}$", "The prediction, said “y hat”: the cups for tomorrow."], ["$x_1, x_2$", "The inputs: degrees above 20, and 1 for a Sunday or 0 otherwise."], ["$w_1, w_2$", "The weights: −4 and 10. Each says how much its input changes the result."], ["$b$", "The bias: 160, the result if both inputs are 0."]]} />
        <p>By hand, for 25 degrees on a Sunday: −4 · 5 + 10 · 1 + 160 = −20 + 10 + 160 = 150. The program does the same with a loop. <code>zip</code> puts each weight beside its input.</p>
        <h3>Several outputs</h3>
        <p>If you want a number for two stands at once, each of them needs its own weights and its own bias. The weights then form a table, with one row for each output:</p>
        <Shown {...shown.rows} />
        <p>Every layer in this lesson works like this. A large language model has layers of the same kind. Only the tables are much larger.</p>
      </Topic>

      <Topic of={8} id="module">
        <p>The numbers −4, 10 and 160 are guesses. Training should improve them. For this, it has to find every such number, in every layer, and next to each number it needs a place for a note: in which direction should this one move?</p>
        <Code {...deep.dpModuleClass} />
        <h3>Parameter</h3>
        <p>A plain number can’t carry a note. So the class <code>Parameter</code> holds two values: <code>value</code> is the number itself, and <code>grad</code> is the note, which begins at 0. The word has a second meaning here. In machine learning, a parameter is a number that training changes.</p>
        <h3>Module</h3>
        <p>All layers have something in common, and you know where that belongs: in a base class. Look at how many old friends are in it.</p>
        <dl className="points">
          <div><dt><code>__call__</code></dt><dd>So that you can write <code>line(10)</code>. It hands the input on to <code>forward</code>.</dd></div>
          <div><dt><code>forward</code></dt><dd>What the layer works out. Every child has to write it.</dd></div>
          <div><dt><code>parameters</code></dt><dd>A list of everything that can be trained. A layer without weights keeps the empty list of the parent.</dd></div>
        </dl>
        <p>If a child forgets <code>forward</code>, it hears about it at the first call:</p>
        <Shown {...shown.missingForward} />
        <Note is="In machine learning">
          <p>In PyTorch, the base class is called <code>nn.Module</code>, and you write <code>forward</code> as well. It also finds the parameters by itself, as soon as you store a layer in <code>self</code>.</p>
        </Note>
      </Topic>

      <Topic of={8} id="model">
        <p>Asha reads the forecast for the Market and shakes her head. There, people buy more tea as it gets warmer, because more of them come to town. But when it gets really hot, they stay at home. The curve goes up, and then down. No straight line can do that. In this step, the heat is counted in steps of 5 degrees above 20: the input 1 means 25 degrees, 2 means 30, and 3 means 35.</p>
        <p>Your idea: use two layers, one after the other. But look at what happens if you put one line into another:</p>
        <Shown {...shown.straight} />
        <p>Both rows are the same. Two straight lines in a row are only another straight line. Something has to stand between them that bends.</p>
        <h3>ReLU</h3>
        <p>The simplest bend is this rule: keep positive numbers, and turn negative ones into 0. It is called <strong>ReLU</strong>, and such a step between layers is an <strong>activation function</strong>.</p>
        <Eq of={String.raw`\text{ReLU}(x) = \max(0, x)`} where={[["$x$", "One value that comes out of the layer before."], ["$\\max(0, x)$", "The larger of the two. For 3 it is 3, and for −2 it is 0."]]} />
        <Code {...deep.dpModel} />
        <h3>One number on its way</h3>
        <p>Open the tab <code>tiny.py</code>. It holds the classes of this lesson, and is your small library. Its <code>Linear</code> can have several outputs, with one row of weights and one bias for each of them. Follow the input 3 through the model:</p>
        <ol className="steps">
          <li><strong>First layer</strong><p>1 · 3 + 0 = 3, and 1 · 3 − 2 = 1.</p></li>
          <li><strong>ReLU</strong><p>Both are positive, so they stay: 3 and 1.</p></li>
          <li><strong>Second layer</strong><p>10 · 3 − 20 · 1 + 50 = 60.</p></li>
        </ol>
        <Bend />
        <p>For small inputs, the second value inside is negative, and ReLU switches it off. From 2 on it takes part, and pulls the curve down. With more such values, a model can follow almost any curve.</p>
        <h3>Sequential</h3>
        <p><code>Sequential</code> is itself a <code>Module</code>, and it contains modules. That is composition and inheritance in one class. Its <code>forward</code> hands the output of each layer to the next one, and its <code>parameters</code> collects those of all layers. Here there are 7: two weights and two biases in the first layer, and two weights and one bias in the second.</p>
        <h3>Exercise</h3>
        <Code {...deep.dtLeaky} />
      </Topic>

      <Topic of={8} id="loss">
        <p>In the last step, somebody had chosen the weights by hand. From now on, the model should find them itself. For this it needs to know two things: how wrong am I? And would a slightly larger weight make it better or worse?</p>
        <Code {...deep.dpLoss} />
        <h3>The mean squared error</h3>
        <Eq of={String.raw`L = \frac{1}{n} \sum_{i=1}^{n} (\hat{y}_i - y_i)^2`} where={[["$L$", "The loss, one number for the whole model. 0 is perfect."], ["$n$", "How many examples there are, here 2."], ["$\\hat{y}_i$", "The prediction for example i, here 2 and 4."], ["$y_i$", "The right answer, here 3 and 6."], ["$\\sum$", "Add this up for all the examples."]]} />
        <p>By hand: (2 − 3)² = 1 and (4 − 6)² = 4. The sum is 5, and the mean 2.5. The squares make sure that errors in both directions count, and that large ones count more.</p>
        <h3>The gradient, by trying it out</h3>
        <p>Make the weight a tiny bit larger, and work out the loss again. By how much did it change, compared with the nudge?</p>
        <Eq of={String.raw`\text{slope} \approx \frac{L(w + h) - L(w)}{h}`} where={[["$w$", "The weight, here 2."], ["$h$", "The nudge, here 0.0001."], ["$L(w)$", "The loss for this weight, here 2.5."], ["$L(w + h)$", "The loss after the nudge, here about 2.4995."], ["$\\approx$", "Nearly equal. The smaller the nudge, the closer it gets."]]} />
        <p>By hand: (2.4995 − 2.5) / 0.0001 = −0.0005 / 0.0001 = −5. The minus says: if the weight grows, the loss falls. This number is the <strong>gradient</strong> for this weight. A model with many weights has one such number for each of them.</p>
        <Slopes />
        <h3>The exact way</h3>
        <p>Nudging is clear, but slow. For each weight, the whole loss has to be worked out again. Calculus gives a formula for the same slope: for each example, 2 times the error times the input, and then the mean of these.</p>
        <Shown {...shown.exact} />
        <p>Again −5. If you haven’t read the lessons about calculus, you can go on without them. Our library nudges. PyTorch uses the exact way, and finds all the slopes in one single pass.</p>
        <h3>Exercise</h3>
        <Code {...deep.dtMae} />
      </Topic>

      <Topic of={8} id="optimizer">
        <p>The gradient for the weight is −5. So the weight should grow. But by how much? If you walk down a hill in fog, you take a step in the direction in which the ground falls, and then you feel again.</p>
        <Code {...deep.dpOptimizer} />
        <h3>What comes from the library</h3>
        <p><code>mse</code> and <code>find_gradients</code> are in the tab <code>tiny.py</code>. <code>find_gradients</code> does what you did in the last step, for every parameter of the model. It nudges the value, measures the loss, adds the slope to <code>grad</code>, and takes the nudge back.</p>
        <p>The examples look different now: <code>([1], [3])</code> in place of <code>(1, 3)</code>. A layer takes a list of inputs and gives a list of outputs, so each side is a list, even with one number in it. <code>model.weights[0][0]</code> is the weight in the first row, for the first input. Only this weight is trained here, and the bias stays 0.</p>
        <h3>The update rule</h3>
        <Eq of={String.raw`w \leftarrow w - \eta \cdot g`} where={[["$w$", "A parameter, here 2."], ["$\\eta$", "The learning rate, said “eta”, here 0.1. In code it is lr."], ["$g$", "The gradient of this parameter, here −5."], ["$\\leftarrow$", "The new value replaces the old one."]]} />
        <p>By hand: 2 − 0.1 · (−5) = 2.5. The minus in the formula is there because the gradient points uphill, and you want to go down.</p>
        <h3>The learning rate</h3>
        <p>It decides how far you go in each step. Here are five steps from the weight 2, with three learning rates. The best weight is 3:</p>
        <Shown {...shown.rates} />
        <p>With 0.01, the weight has hardly moved. With 0.1, it has nearly arrived. With 0.5, each step jumps over the valley, and lands further away on the other side.</p>
        <h3>Clear the old notes</h3>
        <p><code>find_gradients</code> adds to <code>grad</code>. PyTorch does the same, because some large models collect the gradients of several batches before they take a step. So the notes have to be cleared before each new measurement. Otherwise they pile up:</p>
        <Shown {...shown.piling} />
        <p>The optimizer in the library therefore has a second method, <code>zero_grad</code>, which sets all gradients back to 0.</p>
        <Note is="Common mistake">
          <p>A forgotten <code>zero_grad()</code> gives no error. But the old gradients take part in every step, so the weights shoot past the best values, and the loss jumps up and down. If a training behaves strangely, look for this line first.</p>
        </Note>
        <h3>Exercise</h3>
        <p>A single strange day can make a gradient huge, and one step then throws the weights far away. Libraries therefore put a limit on the gradients. The exact term is <strong>gradient clipping</strong>.</p>
        <Code {...deep.dtCareful} />
      </Topic>

      <Topic of={8} id="data">
        <p>So far, two examples were enough. The Station has written down a whole season: the heat of each day, and the cups. You need them in small groups, in a random order, and with numbers of a friendly size.</p>
        <Code {...deep.dpLoader} />
        <h3>The dataset</h3>
        <p><code>Season</code> has only <code>__len__</code> and <code>__getitem__</code>. It hands out one example by its number, as a pair of input and right answer. And while it does so, it <strong>scales</strong> the numbers. 30 degrees become 1.0, and 120 cups become 1.2.</p>
        <p>Without scaling, an input such as 38 makes the gradient of the weight huge, while that of the bias stays small. No learning rate fits both. If all numbers are about the size of 1, one learning rate does.</p>
        <h3>The loader</h3>
        <p><code>DataLoader</code> has <code>__iter__</code> with a <code>yield</code> in it, like the countdown in the lesson about generators. So every <code>for</code> loop starts a new generator, with a new order. It doesn’t mix the data itself, but only a list of positions:</p>
        <Shown {...shown.shuffled} />
        <h3>Why shuffle?</h3>
        <p>In the notebook, the days stand in order, from spring to summer. Without shuffling, a batch would contain only cool days, and the next one only hot ones. Each step would pull the model in another direction. A mixed batch gives a fair picture of the whole season.</p>
        <h3>Epoch, batch, step</h3>
        <dl className="points">
          <div><dt>Batch</dt><dd>One group of examples, here 2 days.</dd></div>
          <div><dt>Step</dt><dd>One change of the weights, made with one batch.</dd></div>
          <div><dt>Epoch</dt><dd>Once through all the examples, here 3 steps.</dd></div>
        </dl>
      </Topic>

      <Topic of={8} id="loop">
        <p>All the pieces are on the table: a model, a loss, gradients, an optimizer, a dataset and a loader. This is the evening on which the owner’s wish comes true. The weather report says 31 degrees for tomorrow.</p>
        <Code {...deep.dpLoop} />
        <h3>One turn of the loop</h3>
        <Cycle />
        <p>In our library, <code>find_gradients</code> does three of these jobs at once: it predicts, measures and finds the slopes. The three lines in the inner loop are the heart of all deep learning. Everything else in the program prepares them, or reports on them.</p>
        <h3>Reading the output</h3>
        <p>The model begins with a weight and a bias of 0, so its first predictions are 0 cups. The loss falls quickly during the first epochs, and after 50 of them there is hardly any change. The rest of the loss doesn’t disappear, because real days never lie exactly on a line.</p>
        <p>What does 0.0001 mean in cups? The loss is a mean of squares, so take the root: 0.01. The cups were divided by 100, so this stands for about 1 cup. That is how far the model is from the truth on a typical day.</p>
        <h3>What the model has found</h3>
        <p>At the end, the weight is about −0.40 and the bias about 1.60. Undo the scaling. An input of 1 stands for 10 degrees, and an output of 1 for 100 cups. So 10 degrees more mean 40 cups less, which is 4 cups for each degree. And at 20 degrees, it is 160 cups. These are the numbers that Ravi guessed at the beginning. Nobody gave them to the model. It found them in eight days of notes.</p>
        <p>By hand, for 31 degrees: (31 − 20) / 10 = 1.1, and −0.40 · 1.1 + 1.60 = 1.16. Times 100, that is 116 cups.</p>
        <p>The answer for tomorrow is a number of cups for a day that isn’t in the notebook. Using a trained model on new data is called <strong>inference</strong>.</p>
        <h3>An honest answer</h3>
        <p>You tell the owner: about 116 cups. And you add what the model doesn’t know. It has only seen days between 20 and 38 degrees. It has never heard of the festival. For a day in winter, it would still give a number, and that number would be worth nothing.</p>
        <Note is="Good practice">
          <p>Print the loss from time to time. If it falls, the training works. If it stays the same, look for a missing step. If it grows, make the learning rate smaller.</p>
        </Note>
      </Topic>

      <Topic of={8} id="real">
        <p>Your library has about 130 lines. PyTorch has millions. And yet, you can now read this program, which solves the same problem with the real library. Read it line by line, and look for what you know.</p>
        <Shown {...listed.torch} />
        <p>PyTorch is too large to run in this page. You can install it on your own computer, as you have learned in the last lesson.</p>
        <h3>Side by side</h3>
        <table className="facts">
          <thead><tr><th>Yours</th><th>PyTorch</th><th>What is different</th></tr></thead>
          <tbody>
            <tr><th><code>Module</code></th><td><code>nn.Module</code></td><td>Finds the parameters by itself</td></tr>
            <tr><th><code>Linear</code></th><td><code>nn.Linear(1, 1)</code></td><td>You give the sizes, and it begins with random weights</td></tr>
            <tr><th><code>mse</code></th><td><code>nn.MSELoss()</code></td><td>An object that you call</td></tr>
            <tr><th><code>find_gradients</code></th><td><code>loss.backward()</code></td><td>Exact, and in one pass</td></tr>
            <tr><th><code>SGD</code></th><td><code>torch.optim.SGD</code></td><td>More settings</td></tr>
            <tr><th><code>DataLoader</code></th><td><code>DataLoader</code></td><td>Can load with several processes</td></tr>
          </tbody>
        </table>
        <h3>Tensors</h3>
        <p>You worked with lists of numbers. PyTorch works with <strong>tensors</strong>, tables of numbers with any number of dimensions. The model gets a whole batch at once, as a table with one row for each example. A graphics card can calculate all of its rows at the same time.</p>
        <h3>The backward pass</h3>
        <p>While your model calculates, PyTorch keeps a record of each step. <code>loss.backward()</code> goes through this record from the end to the beginning, and works out the slope for each parameter with the chain rule. Ours has to work out the loss once more for each parameter. For a model with a billion parameters, that would be a billion times.</p>
        <h3>A model of your own</h3>
        <p>In PyTorch, you write a model as a class. You can explain every word in it now: inheritance, <code>super().__init__()</code>, objects inside an object, and <code>forward</code>, which is called through <code>__call__</code>.</p>
        <Shown {...listed.network} />
        <p>PyTorch begins with random weights, and in a model with several layers, this is necessary. If all of them were 0, the layers would hand on only zeros, and no gradient could tell the weights apart. Your library can do the same: <code>Linear.random(1, 8)</code> makes a layer with one input, eight outputs and random weights.</p>
      </Topic>

      <Topic of={8} id="check">
        <p>The last task is the loop itself. Write it once without looking back. If the losses don’t fall, go through the five boxes of the ring one by one.</p>
        <Code {...deep.dtTrain} />
        <h3>What you have built</h3>
        <p>On the first evening, there were three copies of a script, and a wish. Now there is one program that the whole business uses, and it has an opinion about tomorrow. On the way, you have written the main kinds of classes that stand inside a deep learning library.</p>
      </Topic>
    </Doc>
  );
}
