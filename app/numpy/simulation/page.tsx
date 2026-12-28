import type { Metadata } from "next";
import { Code } from "@/components/Code";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Shown } from "@/components/Shown";
import { Luck, RootOfN } from "@/components/diagrams/numpy";
import { nd } from "@/lib/numpy-deep-code";
import { shown } from "@/lib/numpy-deep-shown";

export const metadata: Metadata = { title: "NumPy: Randomness and simulation", description: "Distributions, sampling, the square root of n, simulation and the bootstrap in NumPy, with code you run on the page." };

export default function Page() {
  return (
    <Doc book="numpyDeep" at={3} lead="Sixteen pictures contain a point that is brighter than 60. Before you tell anybody, you need an answer to the question that every scientist fears: couldn’t that be chance?">
      <Topic of={3} id="distributions">
        <p>To judge chance, you have to be able to produce it. Begin with the camera. Light arrives in tiny portions, called <strong>photons</strong>, and the camera counts them. They don’t arrive evenly, but like raindrops on a stone. So even a lamp that never changes gives another number each time.</p>
        <Code {...nd.ndPhotons} />
        <h3>The Poisson distribution</h3>
        <p>A <strong>distribution</strong> says which values are possible, and how often each occurs. Counts of things that arrive on their own, one by one, follow the Poisson distribution. It needs one number, the average, and this also decides how much the counts vary:</p>
        <Eq of={String.raw`\sigma = \sqrt{\lambda}`} where={[["$\\sigma$", "The standard deviation, said “sigma”: how far a count usually lies from the average."], ["$\\lambda$", "The average count, said “lambda”."]]} />
        <p>By hand: for λ = 100, σ = 10, which is 10 percent. For λ = 400, σ = 20, which is only 5 percent. More light means more noise in total, but less compared with the light. “Usually” means about two times out of three: nearly 70 percent of the counts in the program lie from 90 to 110.</p>
        <h3>Which distribution fits?</h3>
        <table className="facts">
          <thead><tr><th>What you describe</th><th>Distribution</th><th>In NumPy</th></tr></thead>
          <tbody>
            <tr><th>Measuring errors, many small influences</th><td>Normal</td><td><code>rng.normal(0, 12, size)</code></td></tr>
            <tr><th>Counts in a fixed time</th><td>Poisson</td><td><code>rng.poisson(100, size)</code></td></tr>
            <tr><th>Successes in n attempts</th><td>Binomial</td><td><code>rng.binomial(10, 0.5, size)</code></td></tr>
            <tr><th>All values equally likely</th><td>Uniform</td><td><code>rng.uniform(0, 5, size)</code></td></tr>
            <tr><th>Waiting time until the next event</th><td>Exponential</td><td><code>rng.exponential(3, size)</code></td></tr>
          </tbody>
        </table>
        <Shown {...shown.throws} />
        <p>The first line is six rounds of ten coin tosses, and each number says how often heads came up. The last argument is always the size: one number, or a shape.</p>
        <Note is="In machine learning">
          <p>The choice of a distribution is a claim about the world. Normal noise can be negative, and a count can’t. If you predict counts, such as visitors or orders, a model that knows about Poisson often fits better.</p>
        </Note>
      </Topic>

      <Topic of={3} id="sampling">
        <p>The generator doesn’t only invent numbers. It can also draw from the data that you have, like tickets from a hat. Then you have to decide: does a ticket go back into the hat?</p>
        <Code {...nd.ndDraw} />
        <h3>With or without putting back</h3>
        <dl className="points">
          <div><dt><code>replace=True</code></dt><dd>The ticket goes back. The same one can come again, and you can draw more tickets than there are. This is the default.</dd></div>
          <div><dt><code>replace=False</code></dt><dd>Each ticket comes at most once. Use it to choose examples for a test, or questions for an exam.</dd></div>
        </dl>
        <h3>Three ways to shuffle</h3>
        <p>For a table, it matters what stays together. A row usually belongs to one example, and must not be torn apart:</p>
        <Shown {...shown.rows} />
        <ol className="steps">
          <li><strong>permutation</strong><span>Returns a copy with the rows in a new order. Each row stays whole.</span></li>
          <li><strong>permuted</strong><span>With <code>axis=1</code>, each row is shuffled for itself.</span></li>
          <li><strong>shuffle</strong><span>Shuffles the array itself, in place, and returns None. That is why the last line shows None.</span></li>
        </ol>
        <Note is="Common mistake">
          <p><code>table = rng.shuffle(table)</code> loses your data: <code>shuffle</code> returns None, and None is what you then keep. Use <code>permutation</code> if you want a result.</p>
        </Note>
      </Topic>

      <Topic of={3} id="average">
        <p>In the first lesson, forty noisy pictures became one clear one. Averaging looks like magic, but it follows a simple law. You can discover it with a simulation: take noise with a known size, average it, and measure what is left.</p>
        <Code {...nd.ndRoot} />
        <h3>The law</h3>
        <Eq of={String.raw`\sigma_{\text{mean}} = \frac{\sigma}{\sqrt{n}}`} where={[["$\\sigma_{\\text{mean}}$", "The noise that is left in the average. Its name is standard error."], ["$\\sigma$", "The noise of a single measurement, here 12."], ["$n$", "How many measurements you average, here 16."]]} />
        <p>By hand for our film: 12 / √40 ≈ 12 / 6.32 ≈ 1.9. So a star that is 20 brighter than the sky is lost in one picture, and in the average it stands more than ten times above the noise.</p>
        <RootOfN />
        <p>The law has one condition: the errors must be <strong>independent</strong>, so that one of them says nothing about the next. If the camera adds the same 5 to every picture, this error is also in the average, however many pictures you take.</p>
        <h3>The price</h3>
        <p>Because of the square root, twice as good costs four times as much. From 1 to 4 pictures, the noise falls by 6. From 16 to 64, it falls only by 1.5, and you had to take 48 more pictures.</p>
        <Note is="In machine learning">
          <p>The gradient of a batch is an average as well. A batch of four times the size gives a gradient with half the noise, and costs four times the work. This is why nobody uses the largest possible batch without a reason.</p>
        </Note>
        <h3>Exercise</h3>
        <p>Solve the law for n first. Square both sides of target = σ / √n, and you get n = (σ / target)².</p>
        <Code {...nd.ndNeeded} />
      </Topic>

      <Topic of={3} id="chance">
        <p>Back to the sixteen bright points. How large is the noise in the film? After the stars and the glow are gone, take a picture without a bright point, such as number 0, and ask <code>quiet[0].std()</code>. The answer is about 12, and it is the same in the others. So 60 is five standard deviations. For one single point, this would be extremely rare. But you didn’t look at one point. You looked at 768, and took the highest. How high does the highest of 768 accidents get?</p>
        <p>You could look for a formula. Or you could take five thousand pictures of an empty sky. The computer needs less than a second for it.</p>
        <Code {...nd.ndLuck} />
        <h3>A world without a discovery</h3>
        <p>The program builds a world in which there is nothing but noise. In this world, you know that every bright point is an accident. Then you ask: how often do accidents look like my data?</p>
        <Luck />
        <p>The best point of an empty picture usually lies near 38. Values like that say nothing, although they look bright. A height of 60 came up once in 5000 empty pictures. You have 40 pictures, and 16 of them are above it. Chance is not a good explanation any more.</p>
        <h3>The threshold now has a reason</h3>
        <p>A limit of 60 gives a <strong>false alarm</strong>, noise that looks like a discovery, about once in 5000 pictures. A limit of 50 would give one in a hundred. That sounds rare, but look at picture 7 in your table: its highest point is 54, and it lies far away from the line of the others. A limit of 50 would have let it in. And with a million empty pictures, you would get ten thousand false alarms.</p>
        <Note is="Common mistake">
          <p>The more places you search, the higher the best accident gets. The same happens if you try 200 models and praise the best one. Some of its success is luck. Simulate the whole search, and not only one attempt.</p>
        </Note>
        <h3>The p-value</h3>
        <p>The share of the empty worlds that look at least as extreme as your data has a name: the <strong>p-value</strong>. For a height of 60 it is 1 / 5000 = 0.0002. Read it with care. It says how often pure noise would do this. It doesn’t say how probable it is that your discovery is noise.</p>
        <h3>Exercise</h3>
        <Code {...nd.ndShare} />
      </Topic>

      <Topic of={3} id="bootstrap">
        <p>How bright is it, on average? Take eight of your bright pictures, and work out the mean: 86. But with eight others, you would have got another number. How far can you trust the 86? You have no other pictures. The trick is to pretend.</p>
        <Code {...nd.ndBoot} />
        <h3>Drawing from your own data</h3>
        <p>Your eight values are the best picture of the world that you have. So draw a new sample of eight from them, with putting back. Some values come twice, others are missing, and the mean is a little different. Do it ten thousand times, and you see how much the mean varies. This is the <strong>bootstrap</strong>.</p>
        <ol className="steps">
          <li><strong>Draw</strong><span><code>picks</code> holds 10,000 rows of 8 positions. <code>light[picks]</code> turns them all into values at once.</span></li>
          <li><strong>Summarize</strong><span>One mean for each row. It could also be the median, or anything else.</span></li>
          <li><strong>Read off</strong><span>95 percent of the means lie between the 2.5th and the 97.5th percentile. This range is a <strong>confidence interval</strong>.</span></li>
        </ol>
        <h3>Compare it with the law</h3>
        <p>For a mean, the formula of the last topic gives nearly the same answer. The standard deviation of the eight values is about 9.7, and 9.7 / √8 ≈ 3.4. The bootstrap found 3.4 without any formula. That is its strength: it also works for numbers that have no formula, such as a median or the score of a model.</p>
        <Note is="Common mistake">
          <p>The bootstrap can’t repair a bad sample. If your eight pictures all come from a cloudy hour, so do all the ten thousand samples. And with very few values, the interval comes out too narrow.</p>
        </Note>
        <h3>Exercise</h3>
        <Code {...nd.ndInterval} />
      </Topic>

      <Topic of={3} id="streams">
        <p>Somebody wants to check your result, runs your program, and gets other numbers. You both used a seed. What went wrong? Often, a function made its own generator without a seed somewhere in the middle, or two parts of the program used the same one in another order.</p>
        <Code {...nd.ndSeeds} />
        <h3>One generator, handed over</h3>
        <p>Make one generator at the very beginning, with a seed that you write down. Hand it to every function that needs random numbers, as an ordinary parameter called <code>rng</code>. Then everybody can see where randomness comes in, and the whole program can be repeated. Write down the version of NumPy as well, because a newer one may draw other numbers from the same seed.</p>
        <h3>Never the same seed inside a function</h3>
        <p>If <code>noise</code> made its own <code>default_rng(7)</code>, every picture would get exactly the same noise. The average of forty equal errors is the same error, and nothing would get better.</p>
        <h3>Several programs at the same time</h3>
        <p>For four programs that run side by side, don’t invent four seeds. <code>spawn</code> makes independent generators from one:</p>
        <Shown {...shown.spawn} />
        <Note is="Good practice">
          <p>In older programs, you will find <code>np.random.seed(7)</code> and <code>np.random.rand(3)</code>. They use one hidden generator for the whole program, and any library can change it without your knowledge. It still works, but new code should use <code>default_rng</code>.</p>
        </Note>
      </Topic>

      <Topic of={3} id="check">
        <p>Two classic experiments. In both, the random numbers are given to your function, so that the tests are the same for everyone. Your job is the question: what exactly do you count?</p>
        <Code {...nd.ndWalk} />
        <h3>Pi from rain</h3>
        <p>Let rain fall evenly onto a square, and count the drops inside a quarter of a circle. The area of the square is 1, and the area of the quarter circle is π / 4. So the share of the drops is about π / 4, and four times this share is about π.</p>
        <Code {...nd.ndPi} />
        <Note is="In machine learning">
          <p>Finding an area by counting random points is called a <strong>Monte Carlo</strong> method. For two dimensions, there are better ways. With hundreds of dimensions, it is often the only one.</p>
        </Note>
      </Topic>
    </Doc>
  );
}
