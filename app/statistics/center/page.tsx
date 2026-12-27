import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { Balance, OneDay } from "@/components/statistics/center";
import { FourShapes, RainHills } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Center", description: "“How many cups on a normal day?” Three honest answers to one question, and all of them are different." };

export default function Page() {
  return (
    <Doc book="statistics" at={1} lead="The owner looks at your histogram. “Nice. But I want to tell the landlord one number. How many cups do we sell on a normal day?” It sounds like the simplest question of all. Dev says 60, Esha says 52, and both have calculated correctly.">
      <Topic of={1} id="mean">
        <P>{"Take the first nine days of the notebook: 48, 55, 42, 57, 135, 50, 45, 56 and 52 cups. Dev adds them up and divides by nine. That is the mean, which you know from Basic math:"}</P>
        <Eq of={"\\bar{x} = \\frac{1}{n} \\sum_{i=1}^{n} x_i"} where={[["$\\bar{x}$","The mean, read “x bar”."],["$n$","The number of values, here 9."],["$x_i$","The cups of day $i$."]]} />
        <P>{"Here it is $\\frac{540}{9} = 60$ cups. If every day had been the same, with the same total, each one would have had 60 cups."}</P>
        <h3>The balance point</h3>
        <p>There is a second way to see the mean. Think of a board without weight. For each value, a ball of the same weight lies on it. Where do you have to support the board, so that it doesn’t tip over? Five guests waited 2, 3, 3, 4 and 8 minutes:</p>
        <Balance />
        <P>{"The distance of a value from the mean is its **deviation**, $x_i - \\bar{x}$. On the left they are negative, on the right positive, and together they are always 0:"}</P>
        <P>{"$-2 - 1 - 1 + 0 + 4 = 0$"}</P>
        <p>This is why one ball far away can hold several others in balance. It has a long arm.</p>
        <h3>Weighted mean</h3>
        <P>{"The fourth stand got the mean grade 4.0 from 10 guests, and the Station 3.0 from 40 guests. What is the mean grade of all 50? Not 3.5. The Station has four times as many guests, so it has to count four times as much. The size of each group is its **weight**:"}</P>
        <Eq of={"\\bar{x}_w = \\frac{\\sum w_i x_i}{\\sum w_i}"} where={[["$x_i$","The mean of group $i$, here 4.0 and 3.0."],["$w_i$","Its weight, here the number of guests: 10 and 40."],["$\\sum w_i$","All the weights together, here 50."]]} />
        <P>{"$\\frac{10 \\cdot 4 + 40 \\cdot 3}{50} = \\frac{160}{50} = 3.2$. With equal weights, you get the ordinary mean."}</P>
        <Note is="Common mistake"><p>Taking the mean of several means. It is right only if all groups have the same size. Otherwise, go back to the totals, or use the weights.</p></Note>
        <Note is="Good practice"><P>{"In NumPy, `np.mean(x)` takes the mean, and `np.average(x, weights=w)` the weighted one. The mean of a whole population is often written with the Greek letter $\\mu$, read “mu”. The calculation is the same."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["center/mean"]} />
        <Terms of="center/mean" />
      </Topic>

      <Topic of={1} id="median">
        <P>{"“60 cups on a normal day,” says Dev. Esha goes through the nine days once more. Eight of them had **fewer** than 60. Only the festival, with its 135 cups, was above it. A number that is too high on eight of nine days isn’t what the owner means by “normal”."}</P>
        <h3>Median</h3>
        <P>{"Esha does something else. She sorts the days and takes the one in the middle. This value is the **median**:"}</P>
        <Eq of={["42, \\; 45, \\; 48, \\; 50, \\; \\mathbf{52}, \\; 55, \\; 56, \\; 57, \\; 135"]} where={[["four values","42 to 50 lie below it."],["$\\mathbf{52}$","The median."],["four values","55 to 135 lie above it."]]} />
        <Facts head={["Number of values","Median of the sorted list"]} rows={[["$n$ is odd","The value at the position $\\frac{n + 1}{2}$. For 9 values, the fifth one."],["$n$ is even","There are two in the middle. Take their mean: for 2, 4, 6, 20 it is $\\frac{4 + 6}{2} = 5$."]]} />
        <h3>What one extreme day changes</h3>
        <p>Suppose the festival had never taken place. The busiest of these days would have had about 58 cups.</p>
        <OneDay />
        <P>{"The mean needs every value, so one of them can pull it anywhere. The median asks only how many values lie on each side. A measure that a few extreme values hardly change is called **robust**."}</P>
        <h3>Which one belongs on the page?</h3>
        <Points of={[["For a typical day: the median","Half of the days had 52 cups or fewer, and half had 52 or more. That is what the owner asked."],["For a total: the mean","The mean knows the total: $9 \\cdot 60 = 540$ cups. Whoever buys tea for a season needs this one. $9 \\cdot 52 = 468$ would be too little."]]} />
        <p>If the two are far apart, write down both, and say why.</p>
        <Note is="Common mistake"><P>{"Taking the middle of the list without sorting it first. In the order of the notebook, the fifth day was the festival, and 135 is as far from the middle as possible."}</P></Note>
        <Note is="In machine learning"><P>{"Real tables have gaps, and most models can’t work with an empty cell. A common repair is to fill the gaps with the median of the column. With the mean, one single day such as the festival would be enough to put a number into every gap that is too large."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["center/median"]} />
        <Terms of="center/median" />
      </Topic>

      <Topic of={1} id="mode">
        <P>{"The landlord is also curious: “And what do people drink there?” You have a list of 12 orders: tea, chai, tea, coffee, tea, chai, tea, tea, coffee, chai, tea, chai. You can’t add up drinks, so there is no mean. You can’t sort them from small to large either, so there is no middle. But there is a favorite."}</P>
        <h3>Mode</h3>
        <P>{"The value that appears most often is the **mode**. Tea appears 6 times, chai 4 times and coffee twice. So the mode is **tea**."}</P>
        <Points of={[["There can be several","In 3, 3, 5, 5, 8, both 3 and 5 are modes."],["There may be none that helps","If each value appears once, the mode says nothing. With measured numbers such as 3.72 minutes, this is normal. Use a histogram then, and look for the highest bar."]]} />
        <h3>Which center for which data?</h3>
        <Facts head={["Type","Mode","Median","Mean"]} rows={[["Categorical","yes","no","no"],["Ordinal","yes","yes","with care"],["Numeric","yes","yes","yes"]]} />
        <P>{"For the 40 cards with grades, sort them from bad to great. The two in the middle, number 20 and number 21, are both “good”. So the median grade is “good”, and you needed no numbers for it."}</P>
        <Note is="Common mistake"><p>Giving the count and not the value. The mode of the orders is “tea”, and not 6. The 6 is its frequency.</p></Note>
        <Note is="In machine learning"><p>Some models ask many small models and let them vote. A random forest is one: it lets hundreds of decision trees, chains of yes-or-no questions, look at the same case. For the question “which category?”, its answer is the mode of their answers. For “how much?”, it is their mean.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["center/mode"]} />
        <Terms of="center/mode" />
      </Topic>

      <Topic of={1} id="shape">
        <P>{"You try the whole season. The mean of all 90 days is 43.9 cups, and the median is 48. So the owner could say: “About 44 cups on a normal day.” Then Gita looks at the histogram. “Show me a day like that,” she says. You search the notebook. Not one of the 90 days had 43 or 44 cups."}</P>
        <h3>Four shapes</h3>
        <p>What a center is worth depends on the shape of the data. These four come up again and again:</p>
        <FourShapes />
        <Points of={[["Symmetric","Both sides look alike. Mean and median are the same, so it doesn’t matter which one you take."],["Skewed to the right","A long tail toward the large values: incomes, prices of houses, waiting times. The tail pulls the mean to the right, so it is usually larger than the median."],["Skewed to the left","A long tail toward the small values, such as the results of an easy exam. The mean is usually smaller than the median."],["Two peaks","Also called **bimodal**. The center falls between the hills, where hardly anything is."]]} />
        <h3>Two seasons in one</h3>
        <P>{"Two peaks are nearly always a hint: there are two groups in the data. What divides the 90 days? You take the column with the weather and color the bars with it:"}</P>
        <RainHills />
        <Steps of={[["60 dry days","The median is 52 cups."],["30 rainy days","The median is 26 cups."],["All 90 days","The mean of 43.9 belongs to neither of them."]]} />
        <P>{"In Basic math, you worked out that the fourth stand needs 30 cups of tea to pay its rent, if tea alone has to pay for it. (The notebook counts only tea, so masala chai and coffee would come on top.) A typical dry day is far above that. A typical rainy day is below it. Before the owner signed the first contract, there was a question: what happens on a rainy day? Now there is an answer, and one number for the whole season would have hidden it."}</P>
        <Note is="Common mistake"><P>{"Naming the skew after the hill. It is named after the **tail**. If the hill is on the left and the tail goes to the right, the data is skewed to the right."}</P></Note>
        <Note is="In machine learning"><P>{"A model that predicts one number for each case can fall into the same gap. If it can’t see the weather, its best guess with the squared error is the mean, about 44 cups, and that is wrong on every kind of day. Give it the column that separates the two hills, and the error shrinks."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["center/shape"]} />
        <Terms of="center/shape" />
      </Topic>

      <Topic of={1} id="check">
        <p>The first line of the page is done: “A typical dry day has 52 cups, and a typical rainy one 26.” Mean, median and mode answer different questions. In these exercises, you decide which question is asked.</p>
        <Sums of={exercises["center/check"]} />
      </Topic>
    </Doc>
  );
}
