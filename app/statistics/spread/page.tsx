import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { FarDay, Fence, Ruler } from "@/components/statistics/spread";
import { Bands, TwoStands } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Spread", description: "The same mean at two stands, and only one of them can be planned. Measure how much the days differ." };

export default function Page() {
  return (
    <Doc book="statistics" at={3} lead="Esha goes to two stands this week and counts for five days, at the fourth stand and at the Park. Both have a mean of 50 cups, and both have a median of 50. “So they are the same,” says the owner. Meera, who works at the Park, laughs. “Come and try to order milk for my stand.”">
      <Topic of={3} id="range">
        <P>{"Here are the ten days that Esha compares. No center can tell the two stands apart:"}</P>
        <Facts head={["Stand","Cups on five days","Mean"]} rows={[["Fourth stand","47, 49, 50, 51, 53","50"],["Park","35, 45, 50, 55, 65","50"]]} />
        <P>{"At the fourth stand, every day is about the same. At the Park, one day needs almost twice as much milk as another. What you miss is a number for the difference between the days, the **spread**."}</P>
        <h3>Range</h3>
        <P>{"The quickest measure is the distance between the two ends, the **range**:"}</P>
        <Eq of={"\\text{range} = x_{\\max} - x_{\\min}"} where={[["$x_{\\max}$","The highest value."],["$x_{\\min}$","The lowest one."]]} />
        <P>{"Fourth stand: $53 - 47 = 6$ cups. Park: $65 - 35 = 30$ cups."}</P>
        <TwoStands />
        <P>{"But the range knows only two days. For the first nine days of the notebook, it is $135 - 42 = 93$, only because of the festival."}</P>
        <h3>Interquartile range</h3>
        <P>{"So leave the ends out, and measure the middle half. The **interquartile range**, or **IQR**, is the length of the box in a box plot:"}</P>
        <Eq of={"\\text{IQR} = Q_3 - Q_1"} where={[["$Q_1$","The first quartile."],["$Q_3$","The third quartile."]]} />
        <P>{"For the same nine days, $56 - 48 = 8$ cups. The festival could have had 1,000 cups, and the IQR would still be 8. Like the median, it is robust. That is why the two go together: “52 cups, and the middle half of the days lies between 48 and 56.”"}</P>
        <Note is="Common mistake"><P>{"Writing the range as “from 47 to 53”. In statistics, it is one number: 6. The two ends are worth writing down too, but they aren’t called the range."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/range"]} />
        <Terms of="spread/range" />
      </Topic>

      <Topic of={3} id="variance">
        <P>{"The range and the IQR both use only two places of the list. The other days could move a lot, and neither would notice. You want a measure in which every day has a say. The idea: how far is each day from the mean?"}</P>
        <h3>Deviations add up to 0</h3>
        <P>{"For the fourth stand, the mean is 50, and the deviations are $-3, -1, 0, 1, 3$. If you take their mean, you get 0. You know why from the balance board: left and right always cancel out. So the sign has to go."}</P>
        <Points of={[["Leave the sign out","The distances are 3, 1, 0, 1, 3, and their mean is 1.6 cups. This is the **mean absolute deviation**. It is easy to read, but harder to calculate with, because $|x|$ has a corner at 0."],["Square them","The squares are 9, 1, 0, 1, 9. None of them is negative, and $x^2$ has a slope everywhere. This way became the usual one."]]} />
        <h3>Variance</h3>
        <P>{"The mean of the squared deviations is the **variance**:"}</P>
        <Eq of={"\\sigma^2 = \\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2"} where={[["$\\sigma^2$","The variance, read “sigma squared”. This is the small Greek letter sigma."],["$x_i - \\bar{x}$","The deviation of day $i$ from the mean."],["$n$","The number of days."]]} />
        <Steps of={[["Mean","50"],["Deviations","$-3, -1, 0, 1, 3$"],["Squares","$9 + 1 + 0 + 1 + 9 = 20$, the **sum of squares**"],["Divide by $n$","$\\frac{20}{5} = 4$"]]} />
        <P>{"For the Park, the deviations are $-15, -5, 0, 5, 15$. They are 5 times as large, and the variance is $\\frac{500}{5} = 100$. That is 25 times as large, because $5^2 = 25$."}</P>
        <h3>Far values count more</h3>
        <p>A square is a real square: its side is the distance to the mean. The variance is the mean area of all these squares. Watch what one day can do:</p>
        <FarDay />
        <P>{"Twice as far means four times the area. So the variance is as sensitive to extreme values as the mean, and even more."}</P>
        <Note is="In machine learning"><P>{"Training a model often means making the mean of its squared errors small. One single row with a wrong entry, 5,000 instead of 50, has an error that is squared too, and then the model bends toward this row to please it. So look at the far values before the training. If you need to keep them, use a loss that grows more slowly, such as the absolute error."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/variance"]} />
        <Terms of="spread/variance" />
      </Topic>

      <Topic of={3} id="deviation">
        <P>{"“The variance is 4,” you write on the page. “Four what?” asks the owner. Good question. You squared cups, so the result is 4 squared cups. Nobody can drink that, and nobody can compare it with 50 cups."}</P>
        <h3>Standard deviation</h3>
        <P>{"Take the square root, and the unit is back. The result is the **standard deviation**:"}</P>
        <Eq of={"\\sigma = \\sqrt{\\frac{1}{n} \\sum_{i=1}^{n} (x_i - \\bar{x})^2}"} where={[["$\\sigma$","The standard deviation, in the unit of the data."],["$\\sigma^2$","The variance: everything under the root."]]} />
        <Facts head={["Stand","Variance","Standard deviation"]} rows={[["Fourth stand","4","$\\sqrt{4} = 2$ cups"],["Park","100","$\\sqrt{100} = 10$ cups"]]} />
        <P>{"Now it can be read: at the fourth stand, a day typically lies about 2 cups from the mean, and at the Park about 10. It isn’t exactly the mean distance, which was 1.6. Because of the squares, the far days count a bit more. The standard deviation is never negative, and it is 0 only if all values are equal."}</P>
        <h3>How much lies within?</h3>
        <P>{"If a histogram looks like a bell, with one hill and the same on both sides, there is a rule of thumb, the **68–95–99.7 rule**. Test it with the ordinary dry days: 56 days, without the festival and without three days on which Dev was ill. Their mean is 52.3 and their standard deviation 5.1 cups."}</P>
        <Bands />
        <Facts head={["Distance from the mean","In a bell shape","Of the 56 days"]} rows={[["Up to 1 standard deviation","about 68%","38 days, 68%"],["Up to 2","about 95%","52 days, 93%"],["Up to 3","about 99.7%","56 days, 100%"]]} />
        <P>{"For other shapes, the percentages can be quite different. For **every** shape, only this is certain: at least 75% of the data lie within 2 standard deviations, and at least $\\frac{8}{9}$, about 89%, within 3."}</P>
        <h3>If you change the numbers</h3>
        <Facts head={["What you do","Mean","Standard deviation"]} rows={[["Add 10 to each day","grows by 10","stays the same"],["Multiply each day by 15","times 15","times 15"],["Multiply each day by −1","changes its sign","stays the same"]]} />
        <P>{"In rupees and not in cups, with 15 rupees for a tea, the standard deviation of the Park is 150 rupees. The variance grows by $15^2 = 225$ times."}</P>
        <Note is="Good practice"><P>{"Mean and standard deviation belong together, and so do median and IQR. For one hill without a long tail, take the first pair. If the data is skewed or has extreme values, the second pair is more honest."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/deviation"]} />
        <Terms of="spread/deviation" />
      </Topic>

      <Topic of={3} id="sample">
        <P>{"Esha checks your result on the computer. NumPy says that the standard deviation of 47, 49, 50, 51, 53 is 2. Pandas says 2.236. The same five days, two famous programs, two answers. Is one of them broken?"}</P>
        <h3>Two formulas</h3>
        <P>{"No. They divide by different numbers:"}</P>
        <Eq of={"s^2 = \\frac{1}{n - 1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2"} where={[["$s^2$","The **sample variance**. Its root $s$ is the sample standard deviation."],["$n - 1$","One less than the number of values. You need at least two of them."]]} />
        <P>{"The sum of squares is 20. $\\frac{20}{5} = 4$ gives the standard deviation 2, and $\\frac{20}{4} = 5$ gives $\\sqrt{5} \\approx 2.236$."}</P>
        <Facts head={["Divide by","Your data is"]} rows={[["$n$","**Everything** that you want to speak about, such as these five days"],["$n - 1$","**A sample**, and you want to estimate the variance of something larger, such as all days"]]} />
        <h3>Why one less?</h3>
        <P>{"With a sample, you don’t know the true mean. You use the mean of the sample, and this one always lies in the middle of its own values. So the distances come out a bit too small. You can test this with a tiny world. Suppose that on half of all days there are 40 cups, and on the other half 60. The true mean is 50, and the true variance is $10^2 = 100$. Now draw two days by chance. There are four equally likely samples:"}</P>
        <Facts head={["Sample","Divided by $n = 2$","Divided by $n - 1 = 1$"]} rows={[["40, 40","0","0"],["40, 60","100","200"],["60, 40","100","200"],["60, 60","0","0"],["**Mean**","**50**","**100**"]]} />
        <P>{"Dividing by $n$ gives only half of the truth on average. Dividing by $n - 1$ gives exactly 100. This is called **Bessel’s correction**. A single sample can still be far off: it is right on average, and not every time."}</P>
        <h3>In NumPy and Pandas</h3>
        <P>{"Both have a parameter `ddof`, and they divide by $n - \\text{ddof}$:"}</P>
        <Facts head={["Call","Default","Divides by"]} rows={[["`np.std(x)`, `np.var(x)`","`ddof=0`","$n$"],["`s.std()`, `s.var()` in Pandas","`ddof=1`","$n - 1$"]]} />
        <P>{"With `np.std(x, ddof=1)`, NumPy gives 2.236 too. For the 90 days of the season, the two results differ by only about half a percent, so for large data, the question hardly matters."}</P>
        <P>{"**In this course**, “variance” and “standard deviation” mean division by $n$, because we describe the data that we have. If $n - 1$ is meant, we say “sample variance” or “sample standard deviation”."}</P>
        <Note is="Common mistake"><P>{"Comparing a result from NumPy with one from Pandas without looking at `ddof`. If two programs differ by a little, this is the first thing to check."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/sample"]} />
        <Terms of="spread/sample" />
      </Topic>

      <Topic of={3} id="z-scores">
        <P>{"Dev is proud: “56 cups yesterday!” Meera answers: “I had 65.” Whose day was more unusual? Meera sold more. But at the Park, the days jump up and down anyway. At the fourth stand, 56 cups are 6 above the mean, although a typical day is only 2 away from it."}</P>
        <h3>z-score</h3>
        <P>{"Measure the distance from the mean in standard deviations. The result is the **z-score**:"}</P>
        <Eq of={"z = \\frac{x - \\bar{x}}{\\sigma}"} where={[["$x - \\bar{x}$","How far the value lies above or below the mean."],["$\\sigma$","The standard deviation of the same group."],["$z$","The number of standard deviations, without a unit. Negative means below the mean."]]} />
        <Steps of={[["Dev","$z = \\frac{56 - 50}{2} = 3$"],["Meera","$z = \\frac{65 - 50}{10} = 1.5$"]]} />
        <P>{"Dev’s day lies 3 standard deviations above the mean, and Meera’s only 1.5. Dev may be proud. The way back is $x = \\bar{x} + z \\cdot \\sigma$: a day with $z = -2$ at the Park has $50 - 20 = 30$ cups."}</P>
        <h3>A whole column</h3>
        <p>You can turn every value of a column into its z-score. This is called <strong>standardization</strong>. What does it do to the data? Try it with the five days of the Park:</p>
        <Ruler />
        <P>{"After that, the mean is 0 and the standard deviation 1, for every column, whether it was cups, minutes or rupees."}</P>
        <Note is="Common mistake"><p>Hoping that standardization turns any data into a bell. It moves and stretches the scale, but it never changes the shape. Skewed data stays skewed, and two hills stay two hills.</p></Note>
        <Note is="In machine learning"><P>{"Many models compare columns by the size of their numbers. Beside a column with rupees in thousands, one with grades from 1 to 4 would hardly count. So the columns are standardized first. Deep networks go further: between their layers, they bring the numbers back to mean 0 and standard deviation 1 again and again, which keeps the training stable. You will meet this as batch normalization and layer normalization."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/z-scores"]} />
        <Terms of="spread/z-scores" />
      </Topic>

      <Topic of={3} id="outliers">
        <P>{"One day still isn’t settled: the 135 cups. It pulls the mean, and it makes the variance much larger. “Leave it out,” says Dev, “then the numbers look better.” Gita shakes her head. “Then the page isn’t true any more.” Before you argue about it, you need a rule that says which values are unusual at all."}</P>
        <h3>The 1.5 · IQR rule</h3>
        <P>{"A value far away from the others is called an **outlier**. The usual rule measures from the box, with the IQR as the ruler. It draws two limits, the **fences**:"}</P>
        <Eq of={["\\text{lower fence} = Q_1 - 1.5 \\cdot \\text{IQR}","\\text{upper fence} = Q_3 + 1.5 \\cdot \\text{IQR}"]} where={[["$Q_1$, $Q_3$","The two edges of the box."],["$1.5$","A number that people agreed on."]]} />
        <P>{"The nine days have $Q_1 = 48$ and $Q_3 = 56$. The festival day can be moved here. How busy may it be before it counts as unusual?"}</P>
        <Fence />
        <P>{"In the last lesson, the whiskers always reached to the lowest and to the highest value. Most programs draw them as you have just seen it: a whisker ends at the last value inside the fence, and everything outside is a single dot."}</P>
        <P>{"The 1.5 isn’t a law of nature. The statistician John Tukey, who made the box plot popular, proposed it, and it has proved useful. In a bell shape, only about 7 of 1,000 values lie outside. With 3 in place of 1.5, only extreme values are left."}</P>
        <h3>Why not the z-score?</h3>
        <P>{"Another common rule calls a value an outlier if its z-score is above 3. Try it with the nine days. The mean is 60 and the standard deviation 26.9, so the festival has $z = \\frac{75}{26.9} \\approx 2.8$. By this rule, it isn’t an outlier. The festival itself has made the standard deviation so large that it can hide behind it. Quartiles don’t have this problem."}</P>
        <h3>What to do with an outlier</h3>
        <Steps of={[["Look it up","Is it a typing mistake? 520 cups in place of 52 can be repaired."],["Ask for the reason","135 cups were real. There was a festival."],["Decide, and say so","Keep it, or describe it separately. Never remove it silently."]]} />
        <P>{"For the page, you write: “On a typical dry day, 52 cups. Once, on the day of the festival, 135.” It is short, and it is true."}</P>
        <P>{"Whether a value is unusual depends on its group. On three dry days, Dev was ill, and there were only 22, 25 and 28 cups. Among all 90 days, nobody notices them, because they look like rainy days. Among the 60 dry days, the lower fence is 36, and all three are outliers."}</P>
        <Note is="In machine learning"><p>Sometimes the outliers are the whole point. A bank looks for the one payment that is unlike all the others, and a factory for the one machine that sounds different. This task is called anomaly detection. Whoever cleans the unusual rows away first has deleted the answer.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["spread/outliers"]} />
        <Terms of="spread/outliers" />
      </Topic>

      <Topic of={3} id="check">
        <P>{"A center says where the days are, and a spread says how much you can rely on it. Unless a question says “sample”, divide by $n$."}</P>
        <Sums of={exercises["spread/check"]} />
      </Topic>
    </Doc>
  );
}
