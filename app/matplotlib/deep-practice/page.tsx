import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Problems } from "@/components/Problems";
import { pltx } from "@/lib/matplotlib-deep-code";

export const metadata: Metadata = { title: "Matplotlib: Deep dive practice set", description: "Twenty-four charts in three levels, with test cases: lollipops, slopes, calibration, a biplot, margins and a training dashboard." };

const moderate = [pltx.myLollipop, pltx.mySlope, pltx.myDumbbell, pltx.myPrice, pltx.myLayers, pltx.myPlan, pltx.myHoliday, pltx.myCategories];
const hard = [pltx.myPareto, pltx.myMargins, pltx.myTrust, pltx.myNormal, pltx.myRidges, pltx.myCalendar, pltx.myZoomBox, pltx.myForest];
const reallyHard = [pltx.myElbow, pltx.mySchedule, pltx.myMargin, pltx.myBiplot, pltx.myRuns, pltx.myFits, pltx.mySankey, pltx.myDashboard];

export default function Page() {
  return (
    <Doc book="matplotlibDeep" at={5} lead="The stand stays, and people now ask you for charts. Here are 24 of them. Some you know from newspapers, some from scientific papers, and the last ones are hidden inside the libraries of machine learning.">
      <Topic of={5} id="moderate">
        <p>None of these has a method with its own name in Matplotlib. You build them out of lines, dots, bars and areas. Look at the picture of the goal first, and name its parts: “a gray line, a blue dot, an orange dot, and that for each name”. Then you nearly have the program.</p>
        <Problems of={moderate} />
      </Topic>

      <Topic of={5} id="hard">
        <p>Here, the numbers have to be worked out before you can draw. Do it in two steps: print the numbers for the first example, and check them by hand. Only then draw them.</p>
        <h3>An idea for the third problem</h3>
        <p>If a weather forecast says “80 percent rain” on 100 days, it should rain on about 80 of them. A model whose numbers can be taken at their word like this is called <strong>calibrated</strong>. In the chart, its points lie on the diagonal. If they lie below it, the model promises too much.</p>
        <h3>A formula for the fourth problem</h3>
        <p>If values follow a bell curve, each of them is the mean plus a number of standard deviations:</p>
        <Eq of={String.raw`x_i \approx \bar{x} + s \cdot z_i`} where={[["$x_i$", "The value at position i, in order."], ["$\\bar{x}$", "The mean of the values."], ["$s$", "Their standard deviation."], ["$z_i$", "Where this position lies in a perfect bell curve with mean 0 and standard deviation 1."]]} />
        <p>By hand, with a mean of 10 and s = 2: the place z = −1.5 belongs to the value 10 − 3 = 7. This is a straight line, so bell-shaped values lie on a line. The chart is called a QQ plot.</p>
        <Problems of={hard} />
      </Topic>

      <Topic of={5} id="really-hard">
        <p>You will find all of these charts in papers and libraries of machine learning. Draw them in layers: first the background, then the data, then the marks. After each layer, run the program and look at it.</p>
        <h3>A formula for the first problem</h3>
        <p>Both axes are scaled to go from 0 to 1. The line from the first point (0, 1) to the last one (1, 0) contains all the points with x + y = 1. So the distance from it is, up to a constant factor:</p>
        <Eq of={String.raw`d = |x + y - 1|`} where={[["$x, y$", "The scaled number of groups, and the scaled error."], ["$d$", "How far the point lies from the line. The elbow has the largest one."]]} />
        <p>By hand: the errors 900, 480, 190 and 115 for 1, 2, 3 and 4 groups. The third point has x = 2/3 = 0.67 and y = (190 − 115) / 785 = 0.10, so d = |0.67 + 0.10 − 1| = 0.24. The second has x = 0.33 and y = 0.46, so d = 0.20. The elbow is at 3.</p>
        <h3>A formula for the second problem</h3>
        <Eq of={[String.raw`p = \frac{t - w}{T - w}`, String.raw`r = r_{\max} \cdot \frac{1 + \cos(\pi p)}{2}`]} where={[["$t$", "The step."], ["$w$", "The last step of the warm-up (warm)."], ["$T$", "The number of steps (steps)."], ["$p$", "How much of the way down is done, from 0 to 1."], ["$r$", "The learning rate."], ["$r_{\\max}$", "Its highest value (top)."]]} />
        <p>By hand, for the middle of the way, p = 0.5: cos(π / 2) = 0, so r is half of its highest value. At the end, cos(π) = −1, and r is 0.</p>
        <h3>A formula for the third problem</h3>
        <p>The street of a support vector machine is described by three numbers. They give each point a score:</p>
        <Eq of={String.raw`s = w_1 x + w_2 y + b`} where={[["$x, y$", "The place of the point."], ["$w_1, w_2$", "The weights: how much each direction counts."], ["$b$", "A number that moves the street."], ["$s$", "The score. It is 0 in the middle of the street, and 1 and −1 at its two edges."]]} />
        <p>By hand, with both weights 0.25 and b = −2.5: the point (7, 7) gets 1.75 + 1.75 − 2.5 = 1, so it stands exactly on the edge. The point (9, 9) gets 2, and stands behind it. Points on the edge are called support vectors, because they alone hold the street in place. For the group −1, multiply the score by the label, and the edge is at 1 again.</p>
        <h3>An idea for the fourth problem</h3>
        <p>A table with many columns can’t be drawn directly. So look for the direction in which the customers differ most, and then for the second one, at a right angle to it. Draw the customers along these two directions. This is called <strong>principal component analysis</strong>, PCA. Each arrow shows in which direction one column grows: customers who lie far along the arrow for “cups” tend to drink many cups.</p>
        <Problems of={reallyHard} />
        <h3>What you have built</h3>
        <dl className="points">
          <div><dt>Elbow, margins and biplot</dt><dd>The pictures with which clustering, support vector machines and PCA are explained.</dd></div>
          <div><dt>Schedules and runs</dt><dd>What people look at while a network learns.</dd></div>
          <div><dt>Fits, waterfall and the page about a training</dt><dd>What they look at afterward, to understand it.</dd></div>
        </dl>
        <h3>The end of the foundations</h3>
        <p>You can program, calculate, clean data and show it. You have all the tools to understand how a machine learns.</p>
      </Topic>
    </Doc>
  );
}
