import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Terms } from "@/components/Text";
import { Hinge, MapSpot, RushHours } from "@/components/math/coordinates";
import { DayCircle, Sides, TownMap } from "@/components/diagrams/math";
import { exercises } from "@/lib/math-exercises";
import { RoadStand } from "@/components/diagrams/questions";

export const metadata: Metadata = { title: "Basic math: Coordinates and angles", description: "Find the best place on the map, and see why the day goes in waves." };

export default function Page() {
  return (
    <Doc book="math" at={2} lead="The city offers spots all over the center for the same rent. The owner has one wish: “Put it equally far from my three stands, so that none of them loses more customers than the others.” You have a map without numbers. Give it numbers, and the best place can be worked out.">
      <Topic of={2} id="points">
        <p>How do you tell somebody on the phone where a stand is? “Near the big tree” isn’t enough. You need a place where everybody starts, and two directions. Let us start at the Station. One step is 100 meters.</p>
        <h3>Coordinates</h3>
        <P>{"The Station is the **origin**, $(0, 0)$. Two number lines, the **axes**, cross there. A point is a pair $(x, y)$: first how far to the right, then how far up."}</P>
        <Facts head={["Stand","Coordinates and way"]} rows={[["Station","$(0, 0)$. The start."],["Market","$(8, 4)$. 8 steps to the right and 4 up."],["Park","$(-2, 4)$. 2 steps to the left and 4 up."]]} />
        <p>A minus sign means the other direction: left instead of right, down instead of up.</p>
        <h3>Quadrants</h3>
        <P>{"The axes cut the map into four parts, the **quadrants**. They are counted from the top right, against the clock."}</P>
        <Facts head={["Quadrant","Signs"]} rows={[["First, top right","$x$ and $y$ positive, such as the Market"],["Second, top left","$x$ negative, $y$ positive, such as the Park"],["Third, bottom left","both negative"],["Fourth, bottom right","$x$ positive, $y$ negative"]]} />
        <TownMap />
        <h3>More than two axes</h3>
        <P>{"A place on a map needs two numbers. A point with a height needs three. Nothing stops you from going on: a day with 31 degrees, 60 cups of tea and 20 cups of coffee is the point $(31, 60, 20)$. With four numbers, nobody can draw it, but you can still calculate with it."}</P>
        <Note is="Common mistake"><P>{"$(4, 8)$ isn’t the Market. The order counts: across first, then up. This is a pair, and not a set, where the order wouldn’t matter."}</P></Note>
        <Note is="In machine learning"><p>Each row of a table is a point, and each column is an axis. A table with 20 numeric columns is a cloud of points in a space with 20 axes.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["coordinates/points"]} />
        <Terms of="coordinates/points" />
      </Topic>

      <Topic of={2} id="distance">
        <P>{"A new stand at $(3, 2)$ would be close to the Station. But how close, exactly? You can walk 3 steps to the right and 2 up, which makes 5 steps along the streets. The straight line is shorter, and it is the one to compare."}</P>
        <MapSpot />
        <h3>The distance formula</h3>
        <P>{"The way across and the way up are two sides of a right triangle, and the straight line is the third. The **theorem of Pythagoras** connects them:"}</P>
        <Eq of={"d = \\sqrt{(x_2 - x_1)^2 + (y_2 - y_1)^2}"} where={[["$d$","The distance between the two points."],["$x_2 - x_1$","How far they are apart from left to right."],["$y_2 - y_1$","How far they are apart from bottom to top."]]} />
        <P>{"From the Station to $(3, 4)$: $d = \\sqrt{3^2 + 4^2} = \\sqrt{25} = 5$, which is 500 meters. From the Park at $(-2, 4)$, it is $3 - (-2) = 5$ across and 0 up, so 5 again."}</P>
        <h3>Distance with more numbers</h3>
        <P>{"With three or more numbers, one more square is added for each. The points $(1, 2, 3)$ and $(2, 4, 5)$ differ by 1, 2 and 2, so $d = \\sqrt{1 + 4 + 4} = 3$. In general, $d = \\sqrt{\\sum (x_i - y_i)^2}$. You know the Σ from the last lesson."}</P>
        <Note is="Common mistake"><P>{"The root of $3^2 + 4^2$ is not $3 + 4$. That is “everything is additive” again. The shortcut is always shorter than the two sides together, unless one of them is 0."}</P></Note>
        <Note is="In machine learning"><p>The method “k-nearest neighbors” does nothing else. To judge a new row, it looks for the known rows with the smallest distance.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["coordinates/distance"]} />
        <Terms of="coordinates/distance" />
      </Topic>

      <Topic of={2} id="circle">
        <p>The place is fixed. Now the stand needs a roof of cloth. It hangs on an arm that is 1 meter long and turns around a hinge on a post. The steeper the arm, the higher its end, and the less it reaches out over the guests. How high is it at an angle of 30 degrees?</p>
        <Hinge />
        <h3>Sine and cosine</h3>
        <p>Turn a point around a circle with radius 1, starting on the right and going against the clock. Its position has two coordinates, and they have names:</p>
        <Eq of={"(\\cos\\theta, \\; \\sin\\theta)"} where={[["$\\theta$","The angle, the Greek letter theta."],["$\\cos\\theta$","The **cosine**, how far across."],["$\\sin\\theta$","The **sine**, how far up."]]} />
        <p>On this circle, no point is farther than 1 from the center. So both always lie between −1 and 1.</p>
        <Facts head={["Angle","cosine, sine"]} rows={[["0°","1 and 0"],["30°","about 0.87 and 0.5"],["45°","about 0.71 and 0.71"],["60°","0.5 and about 0.87"],["90°","0 and 1"],["180°","−1 and 0"]]} />
        <h3>In a right triangle</h3>
        <P>{"If the arm is longer, everything grows with it. An arm of 2 meters at 30 degrees ends $2 \\cdot 0.5 = 1$ meter up. So sine and cosine say which part of the long side you get:"}</P>
        <Eq of={["\\sin\\theta = \\frac{\\text{opposite}}{\\text{hypotenuse}}", "\\cos\\theta = \\frac{\\text{adjacent}}{\\text{hypotenuse}}", "\\tan\\theta = \\frac{\\text{opposite}}{\\text{adjacent}}"]} where={[["hypotenuse","The longest side, here the arm."],["opposite","The side that doesn’t touch the angle, here the height."],["adjacent","The other side at the angle, here the way across."]]} />
        <Sides />
        <h3>Tangent</h3>
        <P>{"The **tangent** is the way up divided by the way across. That is a slope, as in the lesson on functions. At 45 degrees it is 1. Toward 90 degrees it grows without a limit, and at 90 degrees it doesn’t exist, because you would divide by 0."}</P>
        <Note is="Common mistake"><P>{"$\\sin 30^\\circ + \\sin 60^\\circ$ is about $0.5 + 0.87 = 1.37$. That can’t be $\\sin 90^\\circ$, because no sine is larger than 1. A sine is not additive."}</P></Note>
        <Note is="In machine learning"><p>To compare two texts, a model turns each into an arrow and takes the cosine of the angle between them. It is 1 for the same direction, 0 for a right angle and −1 for opposite directions. This is called cosine similarity.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["coordinates/circle"]} />
        <Terms of="coordinates/circle" />
      </Topic>

      <Topic of={2} id="waves">
        <p>The Station sends you its numbers for an ordinary day. The stand is open for 12 hours, and the customers don’t come evenly. There is a rush in the morning, a quiet time, a second rush, and another quiet time. Up and down, again and again: that is what the height of a point on a circle does.</p>
        <h3>Radians</h3>
        <P>{"Computers measure angles by the way that a point walks along the circle with radius 1. This unit is the **radian**. Once around is $2\\pi \\approx 6.28$."}</P>
        <Eq of={"\\text{radians} = \\text{degrees} \\cdot \\frac{\\pi}{180}"} where={[["$\\pi$","About 3.14, the length of half the circle, which is 180 degrees."]]} />
        <P>{"So 90 degrees are $90 \\cdot \\frac{\\pi}{180} = \\frac{\\pi}{2} \\approx 1.57$ radians. To go back, multiply by $\\frac{180}{\\pi}$."}</P>
        <RushHours />
        <h3>Reading a wave</h3>
        <Points of={[["Amplitude","How far the wave goes up and down from its middle, here 15."],["Frequency","How many waves fit into a period, here 2 a day."],["Period","How long one wave takes, here 6 hours."]]} />
        <h3>The day as a circle</h3>
        <P>{"For a computer, 23 and 1 are far apart: $23 - 1 = 22$. But 23:00 and 1:00 are only two hours apart. So put the 24 hours on a circle, 15 degrees for each hour, and use the cosine and the sine as two new columns. On the circle, 23:00 and 1:00 are neighbors."}</P>
        <DayCircle />
        <Note is="Common mistake"><P>{"In Python, `math.sin(30)` is about −0.99, and not 0.5. It reads 30 as radians. Write `math.sin(math.radians(30))`."}</P></Note>
        <Note is="In machine learning"><p>The first Transformer, the kind of network behind today’s language models, used sine and cosine waves of many frequencies to tell the model at which position each word stands.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["coordinates/waves"]} />
        <Terms of="coordinates/waves" />
      </Topic>

      <Topic of={2} id="check">
        <p>The new stand has a place on the map and a roof. The last questions mix points, distances, angles and waves. Make a small drawing first, wherever you can.</p>
        <Sums of={exercises["coordinates/check"]} figs={{ "co-fair": <RoadStand /> }} />
      </Topic>
    </Doc>
  );
}
