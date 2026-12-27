import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { BinWidth } from "@/components/statistics/data-types";
import { KindTree, WaitBars } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Data and its types", description: "The fourth stand has a season behind it, and the owner wants one honest page about it. Put a box of notes in order." };

export default function Page() {
  return (
    <Doc book="statistics" at={0} lead="The contract for the fourth stand runs out, and the landlord asks: “Another year for the same rent?” Before signing, the owner has one question for you: “How was it? One page, please. Short, and true.” Dev puts a cardboard box on the table. In it are a notebook with 90 days, and a pile of cards on which guests gave a grade. The answer is somewhere in there.">
      <Topic of={0} id="describe">
        <P>{"You open the notebook. Dev has written one line for each day: the date, the weather, the cups of tea and the umbrellas that the shop next door sold. (We made up these numbers for this course, but they behave like real ones.) The first three lines look like this:"}</P>
        <Facts head={["Day","Weather","Cups","Umbrellas"]} rows={[["1","dry","48","1"],["2","dry","55","0"],["3","dry","42","2"]]} />
        <h3>Rows and columns</h3>
        <P>{"Each row is one **observation**, also called a case: here, one day. Each column is a **variable**: something that was noted for every case, and that can differ from case to case. The number of observations is called $n$. The notebook has $n = 90$."}</P>
        <p>Always say aloud what one row is. In the notebook, it is a day. In the pile of cards, it is a guest. If you mix the two up, every later number will be wrong.</p>
        <h3>Two kinds of questions</h3>
        <P>{"While you read, the owner thinks aloud: “How many cups did we sell on a normal day? And will the next season be the same?” These are two different kinds of questions:"}</P>
        <Points of={[["Descriptive statistics","It sums up the data that you **have**. “On 24 of the 90 days, there were fewer than 30 cups.” You can count this, and nobody can doubt it."],["Inferential statistics","It goes from the data to something **larger**: to the next season, or to all guests, although only some filled in a card. Such an answer is never certain, so it has to say how sure it is."]]} />
        <P>{"Everything that you want to speak about is called the **population**. The part that you have seen is a **sample**. For the question “How was this season?”, the 90 days are the whole population. For “How will the next ones be?”, the same 90 days are only a sample."}</P>
        <p>The owner’s page is about the season that is over. So this subject stays with the first kind. The second kind gets a subject of its own later, after probability.</p>
        <Note is="Common mistake"><p>Writing a conclusion as if it were a description. “60 of the 90 days were dry” describes the notebook. “Two thirds of all days are dry” claims something about days that nobody has written down.</p></Note>
        <Note is="In machine learning"><p>A model learns from the rows that it is given, and then it is used on rows that it has never seen. That is the step from a sample to something larger. If all photos of dogs in the data were taken in summer, the model may fail in the snow. So the first look at any new dataset is a description: what is one row, and which cases are missing?</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["data-types/describe"]} />
        <Terms of="data-types/describe" />
      </Topic>

      <Topic of={0} id="kinds">
        <P>{"Esha types the notebook into a table. For the weather, she writes 1 for sun, 2 for clouds and 3 for rain, because that is faster. The computer is happy to work out a mean: “average weather: 1.9”. What does that tell you about the season? Nothing. The number looks like a result, but it has no meaning."}</P>
        <h3>Three types of data</h3>
        <P>{"Before you calculate, ask what kind of thing a column contains. Two questions are enough:"}</P>
        <KindTree />
        <Points of={[["Numeric","A difference is a real amount. From 48 to 55 cups, it is 7 cups. **Discrete** numbers are counted in steps, such as cups. **Continuous** ones are measured and can take any value in between, such as 3.72 minutes of waiting."],["Ordinal","There is an order, but no fixed distance. The grades on the cards are bad, fair, good and great. Great is better than good. By how much? Nobody can say."],["Categorical","Only names, without any order: sun, clouds, rain, or the name of a stand. Another word for it is **nominal**."]]} />
        <h3>What you may do with each type</h3>
        <Facts head={["Type","Count","Sort","Subtract, mean"]} rows={[["Categorical","yes","no","no"],["Ordinal","yes","yes","with care"],["Numeric","yes","yes","yes"]]} />
        <P>{"“With care” is about a habit: people give the grades the numbers 1 to 4 and work out a mean. By doing this, they claim that the step from bad to fair is as large as the step from good to great. If you do it too, say so."}</P>
        <h3>Numbers that are only names</h3>
        <P>{"A digit doesn’t make a column numeric. A phone number, a postal code or “stand 4” are names that happen to be written with digits. Test it with a difference: is stand 4 minus stand 1 equal to three of something?"}</P>
        <P>{"A second trap is the zero. 30 cups are twice as many as 15, because 0 cups means “none”. But 30 °C isn’t twice as warm as 15 °C. The zero of this scale was only an agreement, so differences make sense and ratios don’t."}</P>
        <Note is="In machine learning"><P>{"A model calculates with every number that it gets. Give it 1, 2, 3 for sun, clouds and rain, and it treats rain as three times the sun. So a categorical column is usually turned into several columns with 0 and 1, one for each name. This is called **one-hot encoding**: sun becomes $(1, 0, 0)$, clouds $(0, 1, 0)$ and rain $(0, 0, 1)$."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["data-types/kinds"]} />
        <Terms of="data-types/kinds" />
      </Topic>

      <Topic of={0} id="frequency">
        <P>{"Now the cards. 40 guests gave the fourth stand a grade. Dev reads them out: “good, great, good, fair, good …” After ten cards, you have forgotten the first one. You can’t add up words, but you can count them. That is already enough for a first line on the page."}</P>
        <h3>Frequency table</h3>
        <P>{"The **frequency** of a value is the number of times that it appears. Divide it by the number of all cards, and you get the **relative frequency**, a share:"}</P>
        <Eq of={"\\text{relative frequency} = \\frac{f}{n}"} where={[["$f$","How often the value appears."],["$n$","The number of all observations, here 40 cards."]]} />
        <Facts head={["Grade","$f$","$\\frac{f}{n}$","Running total"]} rows={[["bad","2","0.05","0.05"],["fair","6","0.15","0.20"],["good","20","0.50","0.70"],["great","12","0.30","1.00"]]} />
        <P>{"For “good”: $\\frac{20}{40} = 0.5$, so half of the guests. The shares always add up to 1, or 100%. If they don’t, a card is missing or was counted twice. A small difference such as 0.99 can come from rounding."}</P>
        <h3>Cumulative relative frequency</h3>
        <P>{"The last column is a running total, the **cumulative relative frequency**. Start with the lowest grade and add one share after the other: $0.05$, then $0.05 + 0.15 = 0.20$, and so on. It answers questions such as “How many said fair or worse?” One guest in five. This makes sense only if the values have an order. For sun, clouds and rain, “clouds or less” means nothing."}</P>
        <h3>Why shares?</h3>
        <p>At the Station, 60 guests chose “great”. Is the Station better? You can’t say it yet. If 300 guests filled in a card there, it is only 20%. Groups of different sizes can be compared only by their shares.</p>
        <P>{"All the values together with their frequencies are called the **distribution** of a variable. It is the most important word of this subject. Every number that follows is a short summary of a distribution."}</P>
        <Note is="Common mistake"><P>{"Giving a percentage without $n$. “50% were satisfied” can mean 20 guests of 40, or 1 of 2. Write both: “50% of 40 guests”."}</P></Note>
        <Note is="In machine learning"><p>Count the answers before you train a model that has to choose between them. If 990 of 1,000 payments are honest and 10 are fraud, a program that always says “honest” is right in 99% of the cases, and it finds no fraud at all. Such data is called <strong>imbalanced</strong>, and a frequency table shows it in one glance.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["data-types/frequency"]} />
        <Terms of="data-types/frequency" />
      </Topic>

      <Topic of={0} id="histogram">
        <P>{"Next, the cups. You begin a frequency table: 17 cups on one day, 19 on one day, 20 on one day. In the end, the table has 39 lines, and most of them stand for only one or two days. With grades, there were four lines, and you saw everything at once. You need fewer and larger boxes."}</P>
        <h3>Bins</h3>
        <P>{"Divide the scale into equal steps, for example 20 to 29 cups, 30 to 39 cups, and so on. Such a step is called a **bin**. Count how many days fall into each one, and draw a bar with this height. The picture is a **histogram**."}</P>
        <Steps of={[["Take six days","22, 48, 51, 55, 57, 63"],["Choose the bins","20–29, 30–39, 40–49, 50–59, 60–69: the width is 10"],["Count","1, 0, 1, 3, 1"],["Check","$1 + 0 + 1 + 3 + 1 = 6$, so no day got lost"]]} />
        <P>{"A value on the border goes into the higher bin: 30 cups belong to 30–39. Any rule is fine, as long as you keep it."}</P>
        <h3>How wide should a bin be?</h3>
        <p>Nobody prescribes the width. You decide, and your choice changes what people see. These are all 90 days:</p>
        <BinWidth />
        <P>{"With two hills, the season wasn’t one kind of day, but two. Keep this in mind. And far to the right stands a single day with 135 cups. That was the day of the town festival. Both will cause trouble as soon as you look for one number."}</P>
        <h3>Reading a histogram</h3>
        <Points of={[["Where?","Where are the high bars? Most days had between 45 and 59 cups."],["How wide?","Are the values close together, or spread out?"],["Which shape?","One hill or several? The same on both sides, or with a long tail?"],["Who is alone?","Bars far away from all the others deserve a question."]]} />
        <Note is="Common mistake"><p>Reading each bar as one day. In a histogram, a bar is a <strong>group</strong> of days, and its height says how many there are. The number of cups stands below, on the scale. That is also why the bars touch: there is no gap between 29 and 30.</p></Note>
        <Note is="Good practice"><p>Try three widths before you believe a shape. A hill that appears at only one width may be chance. One that stays is worth a sentence on your page.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["data-types/histogram"]} />
        <Terms of="data-types/histogram" />
      </Topic>

      <Topic of={0} id="check">
        <p>The box is in order. You know what a row is, which columns may be added up, and what the season looks like. Now test it with other boxes.</p>
        <Sums of={exercises["data-types/check"]} figs={{ "ds-c1-read": <WaitBars /> }} />
      </Topic>
    </Doc>
  );
}
