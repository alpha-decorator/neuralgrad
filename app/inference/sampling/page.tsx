import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { TwoSurveys } from "@/components/inference/sampling";
import { ThreeWays, Town } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Sampling", description: "20,000 people can’t all be asked. How 100 of them can speak for a whole town, and how a million can fail." };

export default function Page() {
  return (
    <Doc book="inference" at={0} lead="The festival is over, and guests keep asking: “Can I buy your tea in bottles?” For that, the owner needs a machine, and for the machine a loan. At the bank sits Nila, who reads every number twice. “How many people in the town would buy a bottle every week?” The town has 20,000 adults. Nobody can ask them all.">
      <Topic of={0} id="population">
        <P>{"Esha has an idea: “We don’t have to ask everyone. When you taste a soup, you don’t eat the whole pot. One spoon is enough.” That is true, if the soup was stirred. Let us first give the pot and the spoon their names."}</P>
        <h3>Population and sample</h3>
        <Points of={[["Population","Everyone the question is about: the 20,000 adults of the town. It doesn’t have to be people. All bottles of a machine are a population too, also those that it will fill next year."],["Sample","The part that you really look at: the people whom Esha asks."]]} />
        <h3>Parameter and statistic</h3>
        <P>{"Nila wants to know the share of buyers in the whole town. This number exists, but nobody knows it. Esha will get another number: the share in the sample. Both are shares, so they need two different signs:"}</P>
        <Facts head={["","Population","Sample"]} rows={[["Name","**Parameter**","**Statistic**"],["Known?","no","yes, you calculate it"],["Does it change?","no, it is fixed","yes, with each sample"],["Share","$p$","$\\hat{p}$, read “p hat”"],["Mean","$\\mu$","$\\bar{x}$, read “x bar”"],["Standard deviation","$\\sigma$","$s$"]]} />
        <P>{"If 25 of 40 people say yes, then $\\hat{p} = \\frac{25}{40} = 0.625$. This statistic is Esha’s **estimate** of p. The hat means “estimated”, as in the lesson Estimation."}</P>
        <h3>Inference</h3>
        <P>{"Descriptive statistics stops at the 40 people. **Inferential statistics** goes on, from the statistic to the parameter, and says how far off it may be. It needs probability for this. That is why it comes last."}</P>
        <Note is="Common mistake"><P>{"Forgetting that there are two numbers. “62.5% of the town would buy” is not what Esha has found. She has found that 62.5% of 40 people say so."}</P></Note>
        <Note is="In machine learning"><P>{"The population is every input that a model will ever see. The training data is a sample of it, and the test set another one. The accuracy on the test set is a statistic. What you want to know is the parameter: the accuracy in real life."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sampling/population"]} />
        <Terms of="sampling/population" />
      </Topic>

      <Topic of={0} id="bias">
        <P>{"Esha asks 40 people on Saturday, next to the tea stand. 25 of them would buy a bottle every week. “62.5% of the town,” Esha reports. Nila looks at the paper. “Whom did you ask?” – “The people at the stand.” – “And who stands at a tea stand?”"}</P>
        <h3>What Esha could see</h3>
        <P>{"This map is a small model of the town. Look at the circle, and then at everything outside of it:"}</P>
        <Town />
        <P>{"In our made-up town, we may look behind the curtain. A quarter of the people often come to the stand, and 60% of them would buy. Of the other three quarters, only 20% would. For the whole town, the law of total probability gives:"}</P>
        <Eq of={"p = 0.25 \\cdot 0.6 + 0.75 \\cdot 0.2 = 0.30"} where={[["0.25 and 0.75","The shares of the two groups in the town."],["0.6 and 0.2","The share of buyers in each group."]]} />
        <P>{"The truth is 30%. Esha’s survey aims at 60%, and it would do so on every Saturday. An error that always points in the same direction is called **bias**."}</P>
        <h3>How a sample gets biased</h3>
        <Points of={[["Convenience sample","You ask those who are nearest. This was Esha’s mistake."],["Nonresponse","You ask fairly, but not everyone answers. People with a strong opinion write back more often."],["Undercoverage","Some have no chance to be asked: a telephone survey never reaches people without a phone."],["Survivorship","You only see what is left. If you ask your regular guests what they think of the tea, those who hated it aren’t there any more."]]} />
        <h3>A famous failure</h3>
        <P>{"In 1936, the American magazine Literary Digest sent out about 10 million cards to find out who would become president. More than 2 million came back. The magazine expected a clear victory for Landon, with 57% of the votes. Roosevelt won, with about 61%. Many addresses came from lists of car and telephone owners, and in those years, that meant people with money. In addition, those who were against Roosevelt seem to have answered more often. Over 2 million answers couldn’t repair that."}</P>
        <Note is="Good practice"><P>{"Before you believe a number, ask two questions. Who had no chance to be in this sample? And who was asked, but stayed silent?"}</P></Note>
        <Note is="In machine learning"><P>{"Face recognition trained mostly on light-skinned faces makes more mistakes with others. Nothing is broken in the algorithm. The sample was biased, and the model has learned it faithfully."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sampling/bias"]} />
        <Terms of="sampling/bias" />
      </Topic>

      <Topic of={0} id="random">
        <P>{"“Then I will choose better,” Esha says, “some young, some old, some who look like coffee drinkers.” But now she chooses by eye. She will avoid people in a hurry, and she won’t even notice. The way out sounds strange: nobody chooses."}</P>
        <h3>Simple random sample</h3>
        <P>{"The town hall has a list of all adults. Esha gives each name a number, and a computer draws 100 of them. Now each person, and each group of 100 people, has the same chance. This is a **simple random sample**. Chance knows nobody, so it can’t prefer anybody."}</P>
        <P>{"The list is called the **sampling frame**. If somebody is missing on it, chance can’t repair that either."}</P>
        <h3>Three ways to draw</h3>
        <P>{"Sometimes you know something about the population, or the way to each single person is too long. Then there are two relatives of the simple random sample:"}</P>
        <ThreeWays />
        <Facts head={["Way","How it works","Good for"]} rows={[["Simple random","Draw n people from the whole list","The normal case"],["Stratified","Divide into groups (strata), and draw from **every** group","Small groups that must not be missing"],["Cluster","Divide into blocks (clusters), draw a few blocks, and ask **everyone** in them","Saving long ways"]]} />
        <Steps of={[["The groups","In a stratified sample of 40 people, regulars are 25% and others 75%, as in the town."],["The numbers","$0.25 \\cdot 40 = 10$ regulars and $0.75 \\cdot 40 = 30$ others, drawn by lot inside each group."],["What it brings","A simple random sample of 40 could contain 4 regulars or 17. Here, it is always 10, so the estimate varies less."]]} />
        <P>{"Clusters have a price: neighbors are often alike. Ten people from one house tell you less than ten people from ten houses."}</P>
        <Note is="Common mistake"><P>{"Calling something random because nobody planned it. Whoever happens to walk past the stand isn’t a random sample. Random means that a real lottery has decided."}</P></Note>
        <Note is="In machine learning"><P>{"When you split data into a training and a test set, you draw a random sample. If one class is rare, draw it stratified, so that the test set gets its share: `train_test_split(X, y, test_size=0.2, stratify=y)` in scikit-learn. X holds the features, y the labels, and `test_size` is the share of the test set."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sampling/random"]} />
        <Terms of="sampling/random" />
      </Topic>

      <Topic of={0} id="large">
        <P>{"Drawing names is laborious. Esha has another suggestion: “Forty people at the stand were too few. I’ll ask 2,000 there. With so many answers, the number must be right.” Try both ways side by side:"}</P>
        <TwoSurveys />
        <h3>Law of large numbers</h3>
        <P>{"You know this law from the dice: with more and more independent tries, the share comes close to the probability. For means, it says the same:"}</P>
        <Eq of={"\\bar{x} = \\frac{x_1 + x_2 + \\dots + x_n}{n} \\;\\longrightarrow\\; \\mu \\quad \\text{for } n \\to \\infty"} where={[["$\\bar{x}$","The mean of the sample. A share is a mean too: of ones for yes and zeros for no."],["$\\mu$","The expected value of **the place you draw from**."],["$n \\to \\infty$","The sample becomes larger and larger."]]} />
        <P>{"The important symbol is μ. At the stand, you draw from the people at the stand, so the law leads you to 60%. It keeps its promise. It was only the wrong promise."}</P>
        <h3>Two kinds of error</h3>
        <Facts head={["","Random error","Bias"]} rows={[["What happens","Each sample misses a little, sometimes up and sometimes down","Every sample misses in the same direction"],["More people","make it smaller","change nothing"],["The cure","a larger sample","a fair choice"]]} />
        <Note is="Common mistake"><P>{"Believing that chance makes up for the past. After ten people who said yes, the next one isn’t more likely to say no. The surplus stays. It only weighs less and less, because n grows. This belief is called the **gambler’s fallacy**."}</P></Note>
        <Note is="In machine learning"><P>{"More data of the same kind doesn’t help a model that sees the wrong kind of data. A million photos taken by day teach nothing about the night."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sampling/large"]} />
        <Terms of="sampling/large" />
      </Topic>

      <Topic of={0} id="estimator">
        <P>{"Esha draws names now, and shares and means are fine. But Nila asks a second question: “How much do households differ in what they buy?” So σ has to be estimated too. In Descriptive statistics, you met two formulas, one with n and one with $n - 1$. Now you can find out which one is right here."}</P>
        <h3>What a good estimator does</h3>
        <P>{"A rule that turns a sample into an estimate is called an **estimator**. It gives another result for each sample. You can’t ask that it always hits. But you can ask that it is right **on average**:"}</P>
        <Eq of={"\\text{Bias}(\\hat{\\theta}) = E(\\hat{\\theta}) - \\theta"} where={[["$\\theta$","The parameter, whatever it is: p, μ or σ². Read “theta”."],["$\\hat{\\theta}$","The estimator for it."],["$E(\\hat{\\theta})$","Its mean over all samples that you could draw."]]} />
        <P>{"If the bias is 0, the estimator is **unbiased**. $\\bar{x}$ and $\\hat{p}$ are, by the linearity of the expected value."}</P>
        <h3>The variance, tested on a tiny town</h3>
        <P>{"Take a town with two households. One buys 0 bottles and the other 2. The mean is 1, and the variance is 1. Now draw two times with replacement. There are only four samples, all equally likely:"}</P>
        <Facts head={["Sample","Divided by n","Divided by n − 1"]} rows={[["0, 0","0","0"],["0, 2","1","2"],["2, 0","1","2"],["2, 2","0","0"],["**Average**","**0.5**","**1**"]]} />
        <P>{"The truth is 1. Dividing by n gives only half of it on average, and dividing by $n - 1$ hits. This is no accident of the small town: as long as the draws are independent, it holds for every population and every n."}</P>
        <Eq of={"s^2 = \\frac{1}{n - 1} \\sum_{i=1}^{n} (x_i - \\bar{x})^2"} where={[["$s^2$","The **sample variance**, an unbiased estimator of σ²."],["$\\bar{x}$","The mean of the same sample."],["$n - 1$","The degrees of freedom: if you know the mean and all deviations but one, the last one is fixed."]]} />
        <h3>Why it is too small otherwise</h3>
        <P>{"The distances should be measured from μ. But you don’t know μ, so you take $\\bar{x}$, and $\\bar{x}$ always lies in the middle of its own sample. So taken together, the values are closer to it than to the true mean. In the sample 2, 2, both distances are 0, although each value is 1 away from the truth. Dividing by a little less makes up for that."}</P>
        <Note is="Good practice"><P>{"From now on, σ is estimated with $n - 1$. In NumPy, write `np.std(x, ddof=1)`. `ddof` is subtracted from n, and without it, NumPy divides by n. In Pandas, `s.std()` divides by $n - 1$ already."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["sampling/estimator"]} />
        <Terms of="sampling/estimator" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"Nine exercises about choosing, counting and guessing. In each one, ask first how the numbers were collected. Take your time with the last ones."}</P>
        <Sums of={exercises["sampling/check"]} />
      </Topic>
    </Doc>
  );
}
