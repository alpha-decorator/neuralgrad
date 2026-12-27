import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { SameMix } from "@/components/statistics/two-categories";
import { OneCell } from "@/components/diagrams/statistics";
import { exercises } from "@/lib/statistics-exercises";

export const metadata: Metadata = { title: "Descriptive statistics: Two categories", description: "Do rainy days pay the rent? And are the guests of the fourth stand really less satisfied?" };

export default function Page() {
  return (
    <Doc book="statistics" at={4} lead="Until now, you have looked at one column at a time. But the owner’s questions have two parts: “Do we lose money when it rains? Are the guests of the fourth stand as satisfied as those of the Station?” Weather and paid or not paid, stand and satisfied or not: each question connects two categories.">
      <Topic of={4} id="table">
        <P>{"The rent is 300 rupees a day, and a cup of tea brings 10 rupees after its ingredients. The notebook counts only tea, so tea alone has to pay the rent here, as in the first lesson of Basic math. A day then pays its rent if there are at least 30 cups. You go through the notebook and mark each day twice: dry or rainy, and paid or not paid."}</P>
        <h3>Contingency table</h3>
        <p>Two marks with two values each make four combinations. Count how many days fall into each one, and write the counts into a table:</p>
        <Facts head={["","Paid","Not paid","Total"]} rows={[["Rainy","9","21","**30**"],["Dry","57","3","**60**"],["Total","**66**","**24**","**90**"]]} />
        <P>{"This is a **contingency table**, also called a two-way table. Each day stands in exactly one of the four cells. It isn’t counted twice, and none is missing."}</P>
        <Points of={[["Joint frequency","The number in a cell. 21 days were rainy **and** didn’t pay."],["Marginal total","The sum of a row or of a column. It stands at the edge, in the margin. 30 days were rainy, whether they paid or not."],["Grand total","The number in the corner, $n = 90$. Rows and columns must both add up to it."]]} />
        <P>{"The totals are a good check. They also help with a gap. If you know the totals of a table with two rows and two columns, a single cell is enough to find the other three."}</P>
        <h3>What does a cell mean?</h3>
        <P>{"Read each cell with the word “and”: rainy and paid, 9 days. “Rainy or not paid” is something else: $30 + 24 - 21 = 33$ days. The 21 days in both groups would be counted twice otherwise. You know this from the lesson on sets."}</P>
        <Note is="In machine learning"><P>{"If a model sorts cases into two categories, the first thing that people look at is such a table: the truth in the rows, the answer of the model in the columns. It is called a **confusion matrix**, because it shows which categories the model confuses. A spam filter has four cells as well: spam that was caught, spam that slipped through, good mail that arrived, and good mail that was lost."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-categories/table"]} />
        <Terms of="two-categories/table" />
      </Topic>

      <Topic of={4} id="shares">
        <P>{"You want to write on the page how bad the rain is. The number is 21: that many rainy days didn’t pay. Dev writes “23%”. Esha writes “70%”. Gita writes “88%”. All three have divided the same 21."}</P>
        <h3>A share of whom?</h3>
        <P>{"The top of the fraction is the same each time. The bottom is different, and with it the question:"}</P>
        <OneCell />
        <Points of={[["Dev: of all days","$\\frac{21}{90} \\approx 0.23$. This is a **joint share**: how often do both happen together?"],["Esha: of the rainy days","$\\frac{21}{30} = 0.7$. A **share of the row**: if it rains, how often is the rent not paid?"],["Gita: of the days that didn’t pay","$\\frac{21}{24} = 0.875$. A **share of the column**: if a day didn’t pay, how often was it rainy?"]]} />
        <P>{"The owner asked: “What happens **if it rains**?” What stands after “if” is the whole. So Esha’s number belongs on the page. Shares like hers and Gita’s are called **conditional**, because they hold under a condition."}</P>
        <h3>Are the two connected?</h3>
        <P>{"Compare the shares of the rows. On rainy days, 70% didn’t pay, and on dry days $\\frac{3}{60} = 5\\%$. If the weather had nothing to do with it, both would be about the same. The larger the difference, the stronger the **association**."}</P>
        <P>{"You can also work out what the table would look like without any connection. Of all days, $\\frac{24}{90}$ didn’t pay. The same share of the 30 rainy days would be:"}</P>
        <Eq of={"E = \\frac{\\text{row total} \\cdot \\text{column total}}{n} = \\frac{30 \\cdot 24}{90} = 8"} where={[["$E$","The **expected count** of the cell, if the two were not connected."],["row total","Here the 30 rainy days."],["column total","Here the 24 days that didn’t pay."]]} />
        <p>Expected were 8 days, and there were 21. That is a clear difference. How much of it chance alone could cause is a question for inferential statistics.</p>
        <Note is="Common mistake"><P>{"Turning the condition around. “70% of the rainy days didn’t pay” isn’t “70% of the days that didn’t pay were rainy”. The second share is 87.5%. In the news, these two are mixed up again and again."}</P></Note>
        <Note is="In machine learning"><P>{"Two well-known scores of a spam filter are exactly these two shares. Of all spam, how much was caught? This is the **recall**. Of everything that the filter called spam, how much really was spam? This is the **precision**. The same cell stands on top, and the whole is another one, so a filter can be good at one and bad at the other."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-categories/shares"]} />
        <Terms of="two-categories/shares" />
      </Topic>

      <Topic of={4} id="third">
        <P>{"Now the guests. The owner wants to compare the fourth stand with the Station. At each of them, 100 guests answered one question: are you satisfied? At the Station, 74 said yes. At the fourth stand, only 66. “So we are worse there,” says the owner. Dev is hurt. “You should see what is going on there in the morning rush.”"}</P>
        <h3>Look inside the groups</h3>
        <p>Every card has the time of day on it. So you count the guests of the rush and of the quiet hours separately:</p>
        <Facts head={["Satisfied","Fourth stand","Station"]} rows={[["In the rush","48 of 80 = 60%","10 of 20 = 50%"],["Quiet hours","18 of 20 = 90%","64 of 80 = 80%"],["**All together**","**66 of 100 = 66%**","**74 of 100 = 74%**"]]} />
        <P>{"Read the table line by line. In the rush, the fourth stand is better. In the quiet hours, it is better too. And all together, it is worse. Every number is right."}</P>
        <h3>Where does it come from?</h3>
        <P>{"In a rush, people wait, and fewer are satisfied, no matter where. At the fourth stand, 80 of the 100 cards come from the rush, and at the Station only 20. The total is a weighted mean, and the weights are different:"}</P>
        <Eq of={["\\text{fourth stand: } 0.8 \\cdot 60 + 0.2 \\cdot 90 = 66","\\text{Station: } 0.2 \\cdot 50 + 0.8 \\cdot 80 = 74"]} where={[["$0.8$ and $0.2$","The share of guests from the rush at the two stands."],["$60$ and $50$","The percentage of satisfied guests in the rush."],["$90$ and $80$","The same in the quiet hours."]]} />
        <SameMix />
        <h3>Simpson’s paradox</h3>
        <P>{"A comparison that turns around when the groups are taken together is called **Simpson’s paradox**. The thing that is mixed differently is a **confounder**: here, the time of day. It is connected with the stand and also with the satisfaction."}</P>
        <P>{"This really happens. In a well-known medical study from 1986, one treatment for kidney stones was better for small stones and also for large ones, and still worse in total. The doctors had mostly given it to the patients with large stones, who are harder to treat."}</P>
        <Steps of={[["Ask what else differs","Are the groups made up in the same way: time of day, age, difficulty?"],["Compare within equal groups","Rush with rush, and quiet with quiet."],["Then choose","Which comparison answers your question? For “which stand treats its guests better?”, it is the one within the groups."]]} />
        <Note is="In machine learning"><p>One score for a whole test can hide the same thing. A model for skin diseases can be right in 95% of all photos and still fail on dark skin, if there were only a few such photos. So good reports give the score for each group, and not only the total.</p></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["two-categories/third"]} />
        <Terms of="two-categories/third" />
      </Topic>

      <Topic of={4} id="check">
        <p>The page has two new lines: “Of 30 rainy days, 21 didn’t pay their rent. In the rush and in the quiet hours, our guests are more satisfied than at the Station.” Before each calculation, say which group is the whole.</p>
        <Sums of={exercises["two-categories/check"]} />
      </Topic>
    </Doc>
  );
}
