import type { Metadata } from "next";
import { Doc, Topic } from "@/components/Doc";
import { Eq } from "@/components/Eq";
import { Note } from "@/components/Note";
import { Sums } from "@/components/Sums";
import { Facts, P, Points, Steps, Terms } from "@/components/Text";
import { TwoStands } from "@/components/inference/common-tests";
import { ChiCurve, Pairs } from "@/components/diagrams/inference";
import { exercises } from "@/lib/inference-exercises";

export const metadata: Metadata = { title: "Inferential statistics: Common tests", description: "Optional: the z-test, the t-test in its three forms, and the chi-square test, each with its formula, an example by hand and the call in Python." };

export default function Page() {
  return (
    <Doc book="inferenceDeep" at={0} lead="This lesson is optional, and nothing later depends on it. The machine is running. Every morning, Gita writes three questions on the board. Do too many lids leak? Is there enough tea in the bottles? And do the three stands like the same flavors? She could shuffle labels for hours. But these questions are so frequent that there are finished tests for them, with formulas.">
      <Topic of={0} id="z-test">
        <P>{"The maker of the lids promises that at most 5% leak. Gita draws 400 lids and finds 30 that do: 7.5%. Is the promise broken, or was that a bad handful?"}</P>
        <h3>z-test for one share</h3>
        <P>{"A test calculates inside the world of $H_0$. There, p is 0.05, and the bell of the central limit theorem says how far $\\hat{p}$ may stray. Count the distance in standard errors:"}</P>
        <Eq of={"z = \\frac{\\hat{p} - p_0}{\\sqrt{\\frac{p_0 \\, (1 - p_0)}{n}}}"} where={[["$\\hat{p}$","The share in the sample, 0.075."],["$p_0$","The share that $H_0$ claims, 0.05. It also stands below the root, because we calculate inside $H_0$."],["$n$","The size of the sample, 400."]]} />
        <Steps of={[["Standard error","$\\sqrt{\\frac{0.05 \\cdot 0.95}{400}} \\approx 0.0109$."],["Distance","$z = \\frac{0.075 - 0.05}{0.0109} \\approx 2.29$."],["p-value","Above 2.29 lies 1.1% of the bell. Gita only asks for “too many”, so the test is one-sided: p ≈ 0.011."]]} />
        <P>{"0.011 is below 0.05. The maker gets a letter. For a two-sided test, the limit is 1.96 on either side, and for a one-sided one 1.645."}</P>
        <h3>z-test for two shares</h3>
        <P>{"Are the lids of a second maker better? Of 400 lids from each, 30 and 18 leak. $H_0$ says that both have the same share, so throw them together to estimate it:"}</P>
        <Eq of={"z = \\frac{\\hat{p}_1 - \\hat{p}_2}{\\sqrt{\\hat{p} \\, (1 - \\hat{p}) \\left( \\frac{1}{n_1} + \\frac{1}{n_2} \\right)}}"} where={[["$\\hat{p}_1$, $\\hat{p}_2$","The two shares, 0.075 and 0.045."],["$\\hat{p}$","The **pooled share** of both groups, $\\frac{48}{800} = 0.06$."],["$n_1$, $n_2$","The sizes of the groups."]]} />
        <P>{"The standard error is $\\sqrt{0.06 \\cdot 0.94 \\cdot \\frac{2}{400}} \\approx 0.0168$, and $z = \\frac{0.03}{0.0168} \\approx 1.79$. That is below 1.96. The difference isn’t significant, although 30 and 18 look so different."}</P>
        <h3>Conditions</h3>
        <Points of={[["Drawn by chance","And independent of each other."],["Enough of both kinds","At least 10 expected with and without the property: here $400 \\cdot 0.05 = 20$ and 380."]]} />
        <Note is="Good practice"><P>{"If the numbers are small, you don’t need the bell. `stats.binomtest(k, n, p=0.5, alternative='two-sided')` calculates the binomial distribution exactly. `stats` comes from the library SciPy: `from scipy import stats`. `k` is the count, `n` the size of the sample, `p` the claimed share, and `alternative` can also be `'greater'` or `'less'`."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["common-tests/z-test"]} />
        <Terms of="common-tests/z-test" />
      </Topic>

      <Topic of={0} id="t-test">
        <P>{"Then the bottles. You remember the nine from the trial machine: a mean of 497 ml, s = 3, and 500 ml on the label. There, you built an interval. The test for it is the same idea from the other side."}</P>
        <h3>One-sample t-test</h3>
        <Eq of={"t = \\frac{\\bar{x} - \\mu_0}{s / \\sqrt{n}} \\qquad \\text{df} = n - 1"} where={[["$\\bar{x}$","The mean of the sample, 497."],["$\\mu_0$","The mean that $H_0$ claims, 500."],["$s / \\sqrt{n}$","The standard error, 1 ml."]]} />
        <P>{"$t = \\frac{497 - 500}{1} = -3$, with 8 degrees of freedom. The two-sided limit for 5% is 2.306, and 3 lies beyond it. The p-value is 0.017. The machine fills too little."}</P>
        <h3>Two-sample t-test</h3>
        <P>{"For the two labels from the lesson Comparing groups, the difference was 5 with a standard error of 1.88:"}</P>
        <Eq of={"t = \\frac{\\bar{x}_1 - \\bar{x}_2}{\\sqrt{\\frac{s_1^2}{n_1} + \\frac{s_2^2}{n_2}}}"} where={[["$s_1^2$, $s_2^2$","The two sample variances, 12.8 and 8.4."],["$n_1$, $n_2$","6 days each."]]} />
        <P>{"$t = \\frac{5}{1.88} \\approx 2.66$. This form is called **Welch’s t-test**. It doesn’t demand that both groups vary equally. Its degrees of freedom have a long formula, which a program works out: here 9.6. The p-value is 0.025. The permutation test said 0.032. Both ask the same question, and they agree quite well."}</P>
        <h3>Paired t-test</h3>
        <P>{"Five shops sold the tea before and after a new shelf was put up. Before: 20, 35, 28, 41, 26. After: 23, 37, 33, 43, 29. The means are 30 and 33. As two groups, the difference is lost, because the shops themselves are so different:"}</P>
        <Pairs />
        <P>{"But each shop has **two** values. So work with the difference inside each shop: 3, 2, 5, 2 and 3."}</P>
        <Steps of={[["Mean of the differences","3 bottles."],["Their s","The squared deviations 0, 1, 4, 1 and 0 add up to 6: $s = \\sqrt{\\frac{6}{4}} \\approx 1.22$."],["t","$\\frac{3}{1.22 / \\sqrt{5}} \\approx 5.48$, with 4 degrees of freedom. The p-value is 0.005. As two groups, t would be only 0.60."]]} />
        <P>{"Every shop is compared with itself, so the differences between the shops drop out. Whenever values belong together in pairs, use that."}</P>
        <h3>In Python</h3>
        <Facts head={["Call","What it tests"]} rows={[["`stats.ttest_1samp(a, popmean)`","One mean against a claim. `a` is the data, `popmean` the claimed mean."],["`stats.ttest_ind(a, b, equal_var=True)`","Two separate groups. Write `equal_var=False` for Welch’s test, which is usually the better choice."],["`stats.ttest_rel(a, b)`","Pairs. Both lists have the same length and the same order."]]} />
        <P>{"All three also take `alternative`, which is `'two-sided'` if you leave it out. They return the statistic and the p-value."}</P>
        <Note is="Common mistake"><P>{"Using many t-tests to compare several groups. With four groups, there are already six pairs, and so six chances for a false alarm. One test for all groups at once is the **F-test** of the analysis of variance, called ANOVA."}</P></Note>
        <Note is="In machine learning"><P>{"Two models are usually tested on the **same** examples, or trained several times, each time from the same random start. That makes pairs. Whoever compares only the two means gives away most of the evidence."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["common-tests/t-test"]} />
        <Terms of="common-tests/t-test" />
      </Topic>

      <Topic of={0} id="chi-square">
        <P>{"The third question isn’t about one number. 200 guests at three stands chose between sweet and unsweet tea. Does the taste depend on the stand? If not, one recipe is enough for all."}</P>
        <Facts head={["","Station","Market","Park","All"]} rows={[["Sweet","30","45","45","120"],["Unsweet","30","35","15","80"],["All","60","80","60","200"]]} />
        <h3>Expected counts</h3>
        <P>{"$H_0$ says that taste and stand are independent. Then the 60% who like it sweet would be found at each stand. You did this in Descriptive statistics:"}</P>
        <Eq of={"E = \\frac{\\text{row total} \\cdot \\text{column total}}{n}"} where={[["$E$","The **expected** count of a field under $H_0$."],["$n$","All guests, 200."]]} />
        <P>{"Sweet at the Station: $\\frac{120 \\cdot 60}{200} = 36$. All six: 36, 48 and 36 in the first row, and 24, 32 and 24 in the second."}</P>
        <h3>Chi-square statistic</h3>
        <P>{"Now compare each field with its expectation, and add everything up:"}</P>
        <Eq of={"\\chi^2 = \\sum \\frac{(O - E)^2}{E}"} where={[["$\\chi^2$","The test statistic, read “kai square”. It is written with the Greek letter chi."],["$O$","The **observed** count."],["$E$","The expected count. Dividing by it makes sense: 6 guests too many are a lot where you expect 24, and next to nothing where you expect 2,400."]]} />
        <Steps of={[["First row","$\\frac{(30 - 36)^2}{36} + \\frac{(45 - 48)^2}{48} + \\frac{(45 - 36)^2}{36} = 1.00 + 0.19 + 2.25$."],["Second row","$\\frac{36}{24} + \\frac{9}{32} + \\frac{81}{24} = 1.50 + 0.28 + 3.38$."],["Sum","$\\chi^2 \\approx 8.59$."]]} />
        <P>{"The degrees of freedom are $(r - 1)(c - 1)$ for r rows and c columns, because the totals are fixed: here $1 \\cdot 2 = 2$. The limit for 5% depends on them:"}</P>
        <Facts head={["df","Limit for 5%"]} rows={[["1","3.84"],["2","5.99"],["3","7.81"],["4","9.49"],["6","12.59"]]} />
        <ChiCurve />
        <P>{"8.59 lies beyond 5.99, and the p-value is 0.014. So the taste does depend on the stand. The largest parts of the sum come from the Park: more people like it sweet there. Only large values speak against $H_0$, so this test has no second side."}</P>
        <h3>How large must a difference be?</h3>
        <TwoStands />
        <h3>Goodness of fit</h3>
        <P>{"The same sum also tests **one** variable against a claim, for example “all four flavors are equally popular”. Then E is the claimed share times n, and the degrees of freedom are the number of categories minus 1. This is called a test of **goodness of fit**."}</P>
        <h3>In Python</h3>
        <P>{"Both functions come from `stats` in SciPy, like the t-tests. So you write `stats.chi2_contingency(…)`."}</P>
        <Facts head={["Call","What it does"]} rows={[["`chi2_contingency(observed, correction=True)`","Tests a table for independence. It returns $\\chi^2$, the p-value, the degrees of freedom and the expected counts. `correction` only matters for tables with 2 rows and 2 columns, and makes the test there a little more careful."],["`chisquare(f_obs, f_exp=None)`","Goodness of fit. Without `f_exp`, all categories are expected to be equally frequent."]]} />
        <Note is="Common mistake"><P>{"Using percentages instead of counts. 60% of 10 guests and 60% of 10,000 guests are the same percentage, but not the same evidence. Also check the expected counts: each should be at least 5."}</P></Note>
        <Note is="In machine learning"><P>{"With many categorical features, χ² helps to sort out the useless ones: a feature that is independent of the label can’t help to predict it. The same test can also show that the customers of today are other people than those in the training data."}</P></Note>
        <h3>Exercise</h3>
        <Sums of={exercises["common-tests/chi-square"]} />
        <Terms of="common-tests/chi-square" />
      </Topic>

      <Topic of={0} id="check">
        <P>{"Nine exercises. Ask first what kind of data you have: a share, a mean, pairs or a table of counts. Keep more decimals while you calculate, and round only the result."}</P>
        <Sums of={exercises["common-tests/check"]} />
      </Topic>
    </Doc>
  );
}
