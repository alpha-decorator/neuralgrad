import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Inferential statistics. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const exercises: Record<string, Problem[]> = {
  "sampling/population": [
    { id: "is-parts", title: "The new bus line", level: "Easy", ask: "A town has 12,000 adults. The mayor wants to know which share of them would use a new bus line. 200 drawn adults get a letter, and all of them answer: 90 say yes. How large is the population? How large is the sample? And what is the statistic $\\hat{p}$?", fields: [{ label: "Population", answer: 12000 }, { label: "Sample", answer: 200 }, { label: "Statistic", answer: 0.45 }], by: "[12000, 200, 90/200]", hint: "The population is everyone that the question is about.", steps: ["The question is about all adults of the town: 12,000.", "200 of them were asked.", "$\\hat{p} = \\frac{90}{200} = 0.45$."], slips: [
      s([200, 90, 0.45], "[200, 90, 0.45]", "The share is right. But 200 is the sample, and the 90 are only a part of it. The mayor wants to know something about 12,000 people."),
      s([12000, 200, 0.0075], "[12000, 200, 90/12000]", "The first two are right. A statistic is calculated inside the sample, so divide by 200. Nobody asked the other 11,800."),
      s([12000, 90, 0.45], "[12000, 90, 0.45]", "The first and the last are right. Those who say no belong to the sample too."),
    ] },
  ],
  "sampling/bias": [
    { id: "is-gym", title: "A question at the gym", level: "Moderate", ask: "In a town, 10% of the people go to the gym. Of them, 80% would buy a sports drink. Of all the others, only 30% would. What is the true share in the whole town? Which share would a survey at the gym find on average? And by how much is it too high?", fields: [{ label: "True share", answer: 0.35 }, { label: "At the gym", answer: 0.8 }, { label: "Too high by", answer: 0.45 }], by: "[0.1*0.8+0.9*0.3, 0.8, 0.8-0.35]", hint: "For the whole town, weigh both groups with their size.", steps: ["$0.1 \\cdot 0.8 + 0.9 \\cdot 0.3 = 0.08 + 0.27 = 0.35$.", "At the gym, there is only the first group: 0.8.", "$0.8 - 0.35 = 0.45$. No sample size makes this smaller."], slips: [
      s([0.55, 0.8, 0.25], "[0.55, 0.8, 0.25]", "You took the plain mean of 0.8 and 0.3. The two groups aren’t equally large: 10% and 90%."),
      s([0.35, 0.08, -0.27], "[0.35, 0.08, -0.27]", "The first one is right. 0.08 is the share of all people who go to the gym **and** would buy. A survey at the gym asks only people from the gym."),
      s([0.35, 0.8, 2.285714], "[0.35, 0.8, 0.8/0.35]", "The first two are right. The bias is a difference, and not a ratio."),
    ] },
  ],
  "sampling/random": [
    { id: "is-strata", title: "Three grades", level: "Easy", ask: "A school has 800 pupils in grade 1, 700 in grade 2 and 500 in grade 3. You want a stratified sample of 100 in which each grade has the same share as in the school. How many do you draw from each grade?", fields: [{ label: "Grade 1", answer: 40 }, { label: "Grade 2", answer: 35 }, { label: "Grade 3", answer: 25 }], by: "[40, 35, 25]", hint: "Which share of the school is 100?", steps: ["The school has 2,000 pupils, so you draw 5% of them.", "$0.05 \\cdot 800 = 40$ and $0.05 \\cdot 700 = 35$.", "$0.05 \\cdot 500 = 25$. Together 100."], slips: [
      s([33.333333, 33.333333, 33.333333], "[100/3, 100/3, 100/3]", "You took equally many from each grade. Then the small grade 3 would count too much."),
      s([80, 70, 50], "[80, 70, 50]", "The proportions are right, but this makes 200 pupils. You need 5% of each grade, and not 10%."),
      s([8, 7, 5], "[8, 7, 5]", "The proportions are right, but this makes only 20 pupils. Multiply by 5."),
    ] },
  ],
  "sampling/large": [
    { id: "is-surplus", title: "A lucky start", level: "Moderate", ask: "In the town, 30% would buy. By chance, 40 of the first 100 drawn people say yes. Suppose that exactly 30% of the next 900 say yes. What is the share after all 1,000? And how many more yes answers than 30% are there after 100, and after 1,000?", fields: [{ label: "Share after 1,000", answer: 0.31 }, { label: "Surplus after 100", answer: 10 }, { label: "Surplus after 1,000", answer: 10 }], by: "[(40+270)/1000, 10, 310-300]", hint: "Does anybody take the 10 extra answers away?", steps: ["The next 900 bring 270. Together: $\\frac{40 + 270}{1000} = 0.31$.", "After 100: $40 - 30 = 10$ too many.", "After 1,000: $310 - 300 = 10$. The surplus is still there. It only weighs less, because it is divided by more."], slips: [
      s([0.3, 10, 0], "[0.3, 10, 0]", "You expected chance to make up for the lucky start. It has no memory. The 10 extra answers stay, and they weigh less among 1,000."),
      s([0.35, 10, 50], "[0.35, 10, 50]", "You took the mean of 0.4 and 0.3. The second part is nine times as large, so count the answers."),
      s([0.31, 0.1, 0.01], "[0.31, 0.1, 0.01]", "The first one is right. For the surplus, count answers, and not shares: 40 instead of 30."),
    ] },
  ],
  "sampling/estimator": [
    { id: "is-nminus", title: "Three values", level: "Easy", ask: "A sample has the values 4, 6 and 11. What is its mean? What is the variance if you divide by n? And what is the sample variance $s^2$? Two decimals are enough.", fields: [{ label: "Mean", answer: 7 }, { label: "Divided by n", answer: 8.666667 }, { label: "Sample variance", answer: 13 }], by: "[7, 26/3, 13]", hint: "Square the distances from the mean and add them. This sum is used twice.", steps: ["$\\bar{x} = \\frac{21}{3} = 7$.", "The squared distances are 9, 1 and 16, together 26. $\\frac{26}{3} \\approx 8.67$.", "$s^2 = \\frac{26}{3 - 1} = 13$."], slips: [
      s([7, 8.666667, 8.666667], "[7, 8.666667, 8.666667]", "The first two are right. The sample variance divides by $n - 1 = 2$."),
      s([7, 13, 8.666667], "[7, 13, 26/3]", "You swapped them. Dividing by the smaller number, 2, gives the larger result."),
      s([7, 2.666667, 4], "[7, 8/3, 4]", "The mean is right. You added the distances 3, 1 and 4 without squaring them."),
    ] },
  ],
  "sampling/check": [
    { id: "is-c1-apples", title: "Spots on apples", level: "Easy", ask: "An orchard has 5,000 apples. Of 200 that were drawn by lot, 12 have spots. Which share is that? And about how many apples in the orchard have spots, if the sample is a good picture?", fields: [{ label: "Share", answer: 0.06 }, { label: "In the orchard", answer: 300 }], by: "[0.06, 300]", hint: "Use the share of the sample for the whole orchard.", steps: ["$\\frac{12}{200} = 0.06$.", "$0.06 \\cdot 5{,}000 = 300$."], slips: [
      s([0.06, 12], "[0.06, 12]", "The share is right. 12 apples have spots in the sample only."),
      s([0.0024, 12], "[12/5000, 12]", "Divide by the apples that you looked at. The other 4,800 may have spots too."),
      s([0.06, 30], "[0.06, 30]", "The share is right. $0.06 \\cdot 5{,}000$ is 300. A zero got lost."),
    ] },
    { id: "is-c1-list", title: "Every 500th name", level: "Easy", ask: "A list has 20,000 names. Esha starts at a random place among the first 500 and then takes every 500th name. The start is 137. How many people are in the sample? And which place on the list has the third person?", fields: [{ label: "People", answer: 40 }, { label: "Third place", answer: 1137 }], by: "[40, 1137]", hint: "The second person stands at 137 + 500.", steps: ["$\\frac{20{,}000}{500} = 40$ people.", "The places are 137, 637, 1,137 and so on. This is called a systematic sample."], slips: [
      s([40, 1637], "[40, 1637]", "The first one is right. You took three steps. The first person already stands at 137, so two steps are enough."),
      s([40, 1500], "[40, 1500]", "The first one is right. The list doesn’t begin at 0 here. Add the steps to 137."),
      s([500, 1137], "[500, 1137]", "The second one is right. 500 is the length of a step, and not the number of steps."),
    ] },
    { id: "is-c1-letters", title: "Who writes back?", level: "Moderate", ask: "Of 1,000 people who get a letter, 600 are for a new park and 400 are against it. Those in favor answer with 50%, the others only with 10%. How many letters come back? And which share of them is in favor? Two decimals are enough.", fields: [{ label: "Letters", answer: 340 }, { label: "Share in favor", answer: 0.882353 }], by: "[340, 300/340]", hint: "Count the answers of each group.", steps: ["In favor: $0.5 \\cdot 600 = 300$. Against: $0.1 \\cdot 400 = 40$. Together 340.", "$\\frac{300}{340} \\approx 0.88$, although the truth is 0.6. This is nonresponse bias."], slips: [
      s([340, 0.6], "[340, 0.6]", "The first one is right. 0.6 is the truth, but the letters don’t show it, because the groups don’t answer equally often."),
      s([600, 0.5], "[600, 0.5]", "You added 50% and 10% to 60%. Each percentage belongs to its own group."),
      s([340, 0.3], "[340, 0.3]", "The first one is right. Divide the 300 by the letters that came back, and not by all that were sent."),
    ] },
    { id: "is-c1-weights", title: "Put it back together", level: "Moderate", ask: "25% of the town are regulars. Esha asks 50 regulars, and 30 would buy. She also asks 50 of the others, and 10 would buy. What do you get if you throw all 100 answers together? And what is the better estimate for the town?", fields: [{ label: "Thrown together", answer: 0.4 }, { label: "For the town", answer: 0.3 }], by: "[0.4, 0.25*0.6+0.75*0.2]", hint: "In the sample, half of the people are regulars. In the town, a quarter are.", steps: ["Together: $\\frac{30 + 10}{100} = 0.4$.", "The groups: $\\frac{30}{50} = 0.6$ and $\\frac{10}{50} = 0.2$.", "With the weights of the town: $0.25 \\cdot 0.6 + 0.75 \\cdot 0.2 = 0.3$."], slips: [
      s([0.4, 0.4], "[0.4, 0.4]", "The first one is right. But the regulars are half of the sample and only a quarter of the town. Weigh the groups with their real size."),
      s([0.4, 0.5], "[0.4, 0.5]", "The first one is right. For the second, you swapped the weights. The regulars are the 25%."),
      s([0.8, 0.3], "[0.8, 0.3]", "The second one is right. For the first, you added the two shares. Divide all 40 yes answers by all 100 people."),
    ] },
    { id: "is-c1-phone", title: "Only those with a phone", level: "Moderate", ask: "A survey calls people. 80% of the town have a phone, and 35% of them would buy. Of those without a phone, 10% would. Which share does the survey find on average? What is the truth? And how large is the bias?", fields: [{ label: "Survey", answer: 0.35 }, { label: "Truth", answer: 0.3 }, { label: "Bias", answer: 0.05 }], by: "[0.35, 0.8*0.35+0.2*0.1, 0.05]", hint: "People without a phone have no chance to be asked.", steps: ["The survey sees only people with a phone: 0.35.", "$0.8 \\cdot 0.35 + 0.2 \\cdot 0.1 = 0.28 + 0.02 = 0.30$.", "$0.35 - 0.30 = 0.05$."], slips: [
      s([0.28, 0.3, -0.02], "[0.28, 0.3, -0.02]", "The truth is right. But the survey divides by the people it has called, and all of them have a phone: 0.35."),
      s([0.35, 0.225, 0.125], "[0.35, 0.225, 0.125]", "The first one is right. The two groups have different sizes, so weigh them with 0.8 and 0.2."),
      s([0.3, 0.3, 0], "[0.3, 0.3, 0]", "The truth is right. The survey would find it only if people without a phone could be called."),
    ] },
    { id: "is-c1-steady", title: "After ten answers", level: "Easy", ask: "8 of the first 10 people say yes. In the town, it is 50%. Suppose that exactly half of the next 90 say yes. What is the share after 100? And how many yes answers above one half remain?", fields: [{ label: "Share after 100", answer: 0.53 }, { label: "Above one half", answer: 3 }], by: "[0.53, 3]", hint: "Count the yes answers: 8, and then 45 more.", steps: ["$8 + 45 = 53$ of 100, so 0.53.", "After 10, there were $8 - 5 = 3$ too many. After 100, there are $53 - 50 = 3$. They haven’t gone away."], slips: [
      s([0.5, 0], "[0.5, 0]", "Chance doesn’t pay anything back. The lucky start is still inside the count."),
      s([0.65, 15], "[0.65, 15]", "You took the mean of 0.8 and 0.5. The second part holds nine times as many people."),
      s([0.53, 0.03], "[0.53, 0.03]", "The share is right. The question asks for a number of answers: $53 - 50$."),
    ] },
    { id: "is-c1-max", title: "The largest of two", level: "Hard", ask: "A box holds a 1 and a 3. You want to know the largest number in the box, and you only draw twice, with replacement. Your estimator is the larger of the two draws. What is its expected value? And its bias?", fields: [{ label: "Expected value", answer: 2.5 }, { label: "Bias", answer: -0.5 }], by: "[2.5, -0.5]", hint: "List the four equally likely samples.", steps: ["The samples are (1, 1), (1, 3), (3, 1) and (3, 3). Their larger values are 1, 3, 3 and 3.", "The mean is $\\frac{10}{4} = 2.5$.", "The truth is 3, so the bias is $2.5 - 3 = -0.5$. The largest value of a sample is never too large, but often too small."], slips: [
      s([2, -1], "[2, -1]", "2 is the mean of the numbers in the box. The estimator takes the **larger** of two draws."),
      s([2.5, 0.5], "[2.5, 0.5]", "The expected value is right. The bias is the expected value minus the truth, and here it is negative."),
      s([3, 0], "[3, 0]", "3 is the most frequent result, but with one of four samples you only see 1s."),
    ] },
    { id: "is-c1-s2", title: "Eight waits", level: "Easy", ask: "Eight guests were timed. The squared distances from their mean wait add up to 56. What is the variance if you divide by n? And what is the unbiased estimate for all guests?", fields: [{ label: "Divided by n", answer: 7 }, { label: "Unbiased", answer: 8 }], by: "[7, 8]", hint: "Which division corrects for the fact that the mean came from the same data?", steps: ["$\\frac{56}{8} = 7$.", "$s^2 = \\frac{56}{7} = 8$."], slips: [
      s([8, 7], "[8, 7]", "You swapped them. Dividing by the smaller 7 gives the larger value, 8."),
      s([7, 7], "[7, 7]", "The first one is right. The distances were measured from the mean of the same eight guests, so they are a little too small. Divide by 7."),
      s([7, 6.222222], "[7, 56/9]", "The first one is right. For the second, you divided by $n + 1$. That makes the estimate even smaller."),
    ] },
    { id: "is-c1-cats", title: "Cats and dogs", level: "Hard", ask: "A model names 95% of all cats and 55% of all dogs correctly. Its test set has 900 cats and 100 dogs. What accuracy does the test show? What will it be in an app whose users send as many dogs as cats?", fields: [{ label: "On the test set", answer: 0.91 }, { label: "In the app", answer: 0.75 }], by: "[0.91, 0.75]", hint: "The model stays the same. Only the mixture changes.", steps: ["Test set: $0.9 \\cdot 0.95 + 0.1 \\cdot 0.55 = 0.855 + 0.055 = 0.91$.", "App: $0.5 \\cdot 0.95 + 0.5 \\cdot 0.55 = 0.75$.", "The test set was a biased sample of what the app will see."], slips: [
      s([0.91, 0.91], "[0.91, 0.91]", "The first one is right. The app has another mixture, with many more of the difficult dogs."),
      s([0.75, 0.75], "[0.75, 0.75]", "The second one is right. In the test set, the two animals aren’t equally frequent: 900 and 100."),
      s([0.59, 0.75], "[0.59, 0.75]", "The second one is right. For the first, you swapped the weights. The cats are the 90%."),
    ] },
  ],
  "central-limit/repeat": [
    { id: "is-enum", title: "Three households", level: "Moderate", ask: "A street has three households. They buy 0, 3 and 6 bottles. You draw two times with replacement and take the mean. How many of the 9 equally likely samples have the mean 3? What is the mean of all nine means? And how many different means are possible?", fields: [{ label: "Samples with mean 3", answer: 3 }, { label: "Mean of the means", answer: 3 }, { label: "Different means", answer: 5 }], by: "[3, 3, 5]", hint: "Make a table with three rows and three columns.", steps: ["The mean is 3 for (3, 3), (0, 6) and (6, 0): 3 samples.", "The nine means are 0, 1.5, 3, 1.5, 3, 4.5, 3, 4.5 and 6. They add up to 27, and $\\frac{27}{9} = 3$.", "0, 1.5, 3, 4.5 and 6: five different ones."], slips: [
      s([1, 3, 5], "[1, 3, 5]", "The last two are right. The mean 3 also comes from a 0 and a 6, in either order."),
      s([2, 3, 5], "[2, 3, 5]", "The last two are right. (0, 6) and (6, 0) are two different samples. Together with (3, 3), there are 3."),
      s([3, 3, 9], "[3, 3, 9]", "The first two are right. There are 9 samples, but several of them share the same mean."),
    ] },
  ],
  "central-limit/standard-error": [
    { id: "is-se", title: "Minutes in the queue", level: "Easy", ask: "The waiting times have $\\sigma = 12$ minutes. What is the standard error of the mean of 36 guests? How many guests do you need for a standard error of 1 minute? And what is the standard error of a share of 0.2, measured with 400 people?", fields: [{ label: "SE with 36 guests", answer: 2 }, { label: "Guests for SE = 1", answer: 144 }, { label: "SE of the share", answer: 0.02 }], by: "[2, 144, math.sqrt(0.2*0.8/400)]", hint: "For the share, use $\\sqrt{\\frac{p(1 - p)}{n}}$.", steps: ["$\\frac{12}{\\sqrt{36}} = \\frac{12}{6} = 2$.", "$\\frac{12}{\\sqrt{n}} = 1$ means $\\sqrt{n} = 12$, so $n = 144$.", "$\\sqrt{\\frac{0.2 \\cdot 0.8}{400}} = \\sqrt{0.0004} = 0.02$."], slips: [
      s([0.333333, 12, 0.02], "[12/36, 12, 0.02]", "The share is right. For the mean, you divided by n. Divide by the root of n."),
      s([2, 72, 0.02], "[2, 72, 0.02]", "The first and the last are right. Half the standard error needs four times as many guests, and not twice as many."),
      s([2, 144, 0.4], "[2, 144, 0.4]", "The first two are right. 0.4 is $\\sqrt{p(1 - p)}$, the spread of a single answer. Divide it by $\\sqrt{400} = 20$."),
    ] },
  ],
  "central-limit/clt": [
    { id: "is-clt", title: "A hundred deliveries", level: "Moderate", ask: "A single delivery takes 30 minutes on average, with $\\sigma = 20$. The distribution has a long tail to the right. You take the mean of 100 deliveries. What is its standard error? What is the z of a mean of 34 minutes? And how many percent of all such means lie above 34, by the 68–95–99.7 rule?", fields: [{ label: "Standard error", answer: 2 }, { label: "z", answer: 2 }, { label: "Above 34, in %", answer: 2.5 }], by: "[2, 2, 2.5]", hint: "95% lie within 2 standard errors. How much is left on one side?", steps: ["$\\frac{20}{\\sqrt{100}} = 2$ minutes.", "$z = \\frac{34 - 30}{2} = 2$.", "5% lie outside of 2 standard errors, and half of them above: 2.5%. The tail of the single deliveries doesn’t matter much any more."], slips: [
      s([20, 0.2, 42], "[20, 0.2, 42]", "You used the spread of a single delivery. The mean of 100 varies ten times less."),
      s([2, 2, 5], "[2, 2, 5]", "The first two are right. 5% lie outside on both sides together."),
      s([0.2, 20, 0], "[0.2, 20, 0]", "You divided by 100. The root of 100 is 10."),
    ] },
  ],
  "central-limit/check": [
    { id: "is-c2-two", title: "Four times as many", level: "Easy", ask: "A mean is taken from 16 values with $\\sigma = 8$. What is its standard error? And with 64 values?", fields: [{ label: "16 values", answer: 2 }, { label: "64 values", answer: 1 }], by: "[2, 1]", hint: "The root of 16 is 4.", steps: ["$\\frac{8}{4} = 2$.", "$\\frac{8}{8} = 1$. Four times as many values halve the error."], slips: [
      s([0.5, 0.125], "[0.5, 0.125]", "You divided by n. Take the root of n first."),
      s([2, 0.5], "[2, 0.5]", "The first one is right. Four times as many values make the error half as large, and not a quarter."),
      s([8, 8], "[8, 8]", "8 is the spread of single values. A mean varies less."),
    ] },
    { id: "is-c2-poll", title: "Two polls", level: "Easy", ask: "In truth, half of a town says yes. What is the standard error of a poll with 100 people, in percentage points? And with 10,000 people?", fields: [{ label: "100 people", answer: 5 }, { label: "10,000 people", answer: 0.5 }], by: "[5, 0.5]", hint: "$\\sqrt{0.5 \\cdot 0.5} = 0.5$. Multiply by 100 at the end.", steps: ["$\\frac{0.5}{\\sqrt{100}} = 0.05$, so 5 points.", "$\\frac{0.5}{\\sqrt{10{,}000}} = 0.005$, so half a point. A hundred times the work makes it ten times as exact."], slips: [
      s([0.05, 0.005], "[0.05, 0.005]", "The numbers are right as shares. The question asks for percentage points, so multiply by 100."),
      s([5, 0.05], "[5, 0.05]", "The first one is right. A hundred times as many people make the error 10 times smaller, and not 100 times."),
      s([0.5, 0.005], "[0.5, 0.005]", "You divided by n. Divide by its root: 10 and 100."),
    ] },
    { id: "is-c2-which", title: "Three hills", level: "Moderate", ask: "One of these pictures shows single households, one the means of samples of 4, and one the means of samples of 25. Which n belongs to which picture? A single household is n = 1.", fields: [{ label: "A", answer: 4 }, { label: "B", answer: 1 }, { label: "C", answer: 25 }], by: "[4, 1, 25]", hint: "The larger the sample, the narrower the hill.", steps: ["B has the widest spread and no hill at all: single households, n = 1.", "C is the narrowest one and looks like a bell: n = 25.", "A lies between them, and its tail to the right is still visible: n = 4."], slips: [
      s([1, 4, 25], "[1, 4, 25]", "C is right. Look at B: its highest bars are at 0 and 1, and nothing gathers around 2. That is the town itself."),
      s([25, 1, 4], "[25, 1, 4]", "B is right. The means of 25 vary less than those of 4, so they belong to the narrower hill."),
      s([4, 25, 1], "[4, 25, 1]", "A is right. A larger sample makes the picture narrower, and B is the widest one."),
    ] },
    { id: "is-c2-total", title: "Bottles for 400", level: "Moderate", ask: "A household buys 2 bottles on average, with $\\sigma = 2$. 400 drawn households order. What total do you expect? What is the standard deviation of this total? And how many bottles are enough with about 97.5% (two standard deviations above)?", fields: [{ label: "Expected total", answer: 800 }, { label: "σ of the total", answer: 40 }, { label: "Enough", answer: 880 }], by: "[800, 40, 880]", hint: "Variances add up, and then you take the root.", steps: ["$400 \\cdot 2 = 800$.", "The variance is $400 \\cdot 4 = 1{,}600$, and its root is 40.", "$800 + 2 \\cdot 40 = 880$."], slips: [
      s([800, 800, 2400], "[800, 800, 2400]", "The first one is right. Standard deviations don’t add up. Variances do: $400 \\cdot 4$, and then the root."),
      s([800, 0.1, 800.2], "[800, 0.1, 800.2]", "The first one is right. 0.1 is the standard error of the **mean**. The total is 400 times as large, and so is its spread."),
      s([800, 1600, 4000], "[800, 1600, 4000]", "The first one is right. 1,600 is the variance. Take the root."),
    ] },
    { id: "is-c2-fill", title: "A machine that is off?", level: "Moderate", ask: "A machine should fill 500 ml, with $\\sigma = 6$ ml. The mean of 36 bottles is 498 ml. What is the standard error? How many standard errors is this mean away from 500? Use a minus sign if it is below.", fields: [{ label: "Standard error", answer: 1 }, { label: "z", answer: -2 }], by: "[1, -2]", hint: "Compare the 2 ml with the spread of a mean, and not with that of a single bottle.", steps: ["$\\frac{6}{\\sqrt{36}} = 1$ ml.", "$z = \\frac{498 - 500}{1} = -2$."], slips: [
      s([6, -0.333333], "[6, -1/3]", "You used σ of a single bottle. For one bottle, 2 ml would be nothing. For a mean of 36, they are much."),
      s([1, 2], "[1, 2]", "The first one is right. The mean lies below 500, so z is negative."),
      s([0.166667, -12], "[1/6, -12]", "You divided by 36. Divide by its root, 6."),
    ] },
    { id: "is-c2-plan", title: "As exact as you want", level: "Moderate", ask: "One household has $\\sigma = 2$ bottles. How many households do you need for a standard error of 0.1? And how many for 0.05?", fields: [{ label: "For 0.1", answer: 400 }, { label: "For 0.05", answer: 1600 }], by: "[400, 1600]", hint: "Solve $\\frac{2}{\\sqrt{n}} = 0.1$ for the root first.", steps: ["$\\sqrt{n} = \\frac{2}{0.1} = 20$, so $n = 400$.", "$\\sqrt{n} = 40$, so $n = 1{,}600$: four times as many."], slips: [
      s([20, 40], "[20, 40]", "These are the roots. Square them to get n."),
      s([400, 800], "[400, 800]", "The first one is right. Half the error needs four times the sample."),
      s([40, 80], "[40, 80]", "You solved $\\frac{4}{n} = 0.1$. The standard error is $\\frac{2}{\\sqrt{n}}$: root first, then square."),
    ] },
    { id: "is-c2-rare", title: "Too rare for a bell", level: "Moderate", ask: "2% of all bottles leak. For shares, a bell is a good picture if you expect at least 10 of each kind. In 300 bottles, how many leaking ones do you expect? How many bottles do you need, so that you expect 10 of them?", fields: [{ label: "In 300 bottles", answer: 6 }, { label: "Bottles needed", answer: 500 }], by: "[6, 500]", hint: "$n \\cdot 0.02 = 10$.", steps: ["$300 \\cdot 0.02 = 6$. That is too few.", "$n = \\frac{10}{0.02} = 500$."], slips: [
      s([6, 10], "[6, 10]", "The first one is right. You need 10 **leaking** bottles, and only 2 of 100 leak."),
      s([60, 50], "[60, 50]", "2% is 0.02, and not 0.2."),
      s([6, 490], "[6, 490]", "The first one is right. $490 \\cdot 0.02$ is only 9.8."),
    ] },
    { id: "is-c2-s", title: "Two kinds of spread", level: "Easy", ask: "64 guests spend 90 rupees on average, with s = 24. By how much does a single guest typically differ from the mean? And by how much does the mean of 64 guests typically differ from the true mean?", fields: [{ label: "A single guest", answer: 24 }, { label: "The mean", answer: 3 }], by: "[24, 3]", hint: "One of them is a standard deviation, and the other one a standard error.", steps: ["A single guest: s = 24 rupees.", "The mean: $\\frac{24}{\\sqrt{64}} = 3$ rupees."], slips: [
      s([3, 24], "[3, 24]", "You swapped them. Single guests vary more than means."),
      s([24, 24], "[24, 24]", "The first one is right. In a mean of 64 guests, high and low amounts balance each other."),
      s([24, 0.375], "[24, 0.375]", "The first one is right. Divide by the root of 64, which is 8."),
    ] },
    { id: "is-c2-batch", title: "The noise of a batch", level: "Hard", ask: "A model estimates its gradient from a batch of examples. With a single example, the estimate has a standard deviation of 3. What is it for a batch of 9? How large must the batch be for 0.5? And how many times the work of a batch of 9 is that?", fields: [{ label: "Batch of 9", answer: 1 }, { label: "Batch size for 0.5", answer: 36 }, { label: "Times the work", answer: 4 }], by: "[1, 36, 4]", hint: "The gradient of a batch is a mean.", steps: ["$\\frac{3}{\\sqrt{9}} = 1$.", "$\\sqrt{n} = \\frac{3}{0.5} = 6$, so $n = 36$.", "$\\frac{36}{9} = 4$ times the work, for half the noise."], slips: [
      s([0.333333, 6, 0.666667], "[1/3, 6, 2/3]", "You divided by n. The noise of a mean falls with the root of n."),
      s([1, 18, 2], "[1, 18, 2]", "The first one is right. Twice the batch doesn’t halve the noise. That takes four times as many examples."),
      s([1, 6, 0.666667], "[1, 6, 2/3]", "The first one is right. 6 is the root of n. Square it."),
    ] },
  ],
  "confidence/interval": [
    { id: "is-ci", title: "144 of 400", level: "Easy", ask: "Of 400 drawn people, 144 would take the bus. What is $\\hat{p}$? What is its standard error? And what are the ends of the 95% interval? Write shares with three decimals.", fields: [{ label: "Share", answer: 0.36 }, { label: "SE", answer: 0.024 }, { label: "Lower end", answer: 0.31296 }, { label: "Upper end", answer: 0.40704 }], by: "[0.36, 0.024, 0.36-1.96*0.024, 0.36+1.96*0.024]", hint: "$0.36 \\cdot 0.64 = 0.2304$, and its root is 0.48.", steps: ["$\\hat{p} = \\frac{144}{400} = 0.36$.", "$\\text{SE} = \\frac{0.48}{20} = 0.024$.", "$1.96 \\cdot 0.024 \\approx 0.047$, so from 0.313 to 0.407."], slips: [
      s([0.36, 0.48, -0.5808, 1.3008], "[0.36, 0.48, 0.36-1.96*0.48, 0.36+1.96*0.48]", "The share is right. 0.48 is the spread of a single answer. Divide it by $\\sqrt{400} = 20$. A share below 0 would be a warning anyway."),
      s([0.36, 0.024, 0.336, 0.384], "[0.36, 0.024, 0.336, 0.384]", "Share and SE are right. You went only one standard error to each side. That is about 68%. For 95%, take 1.96 of them."),
      s([0.36, 0.0012, 0.357648, 0.362352], "[0.36, 0.0012, 0.36-1.96*0.0012, 0.36+1.96*0.0012]", "The share is right. You divided by 400 instead of its root."),
    ] },
  ],
  "confidence/reading": [
    { id: "is-read", title: "Two hundred surveys", level: "Moderate", ask: "An institute makes 200 surveys a year and gives a 95% interval for each. About how many of these intervals miss the truth? And how likely is it that two independent intervals both hit? Write the second answer in percent, with two decimals.", fields: [{ label: "Misses in a year", answer: 10 }, { label: "Both hit, in %", answer: 90.25 }], by: "[10, 90.25]", hint: "Each interval hits with 0.95. For “both”, multiply.", steps: ["$200 \\cdot 0.05 = 10$ intervals miss.", "$0.95 \\cdot 0.95 = 0.9025$, so 90.25%."], slips: [
      s([5, 90.25], "[5, 90.25]", "The second one is right. 5 of 100 miss, so among 200 it is twice as many."),
      s([10, 95], "[10, 95]", "The first one is right. That both hit is less likely than that one hits."),
      s([10, 90], "[10, 90]", "The first one is right. You subtracted 5% twice. The surveys in which both miss were then taken away twice. Multiply instead."),
    ] },
  ],
  "confidence/t": [
    { id: "is-t", title: "Twenty-five waits", level: "Moderate", ask: "25 drawn guests waited 62 seconds on average, with s = 10. For 24 degrees of freedom, $t^*$ is 2.064. What is the standard error? What is the margin? And where does the 95% interval begin? Two decimals are enough.", fields: [{ label: "SE", answer: 2 }, { label: "Margin", answer: 4.128 }, { label: "Lower end", answer: 57.872 }], by: "[2, 4.128, 57.872]", hint: "The margin is $t^* \\cdot \\text{SE}$.", steps: ["$\\frac{10}{\\sqrt{25}} = 2$ seconds.", "$2.064 \\cdot 2 \\approx 4.13$.", "$62 - 4.13 = 57.87$ seconds."], slips: [
      s([2, 3.92, 58.08], "[2, 3.92, 58.08]", "The SE is right. You used 1.96. σ isn’t known here, so take 2.064."),
      s([10, 20.64, 41.36], "[10, 20.64, 41.36]", "You used s as the standard error. Divide it by $\\sqrt{25}$."),
      s([2.041241, 4.213122, 57.786878], "[10/math.sqrt(24), 2.064*10/math.sqrt(24), 62-2.064*10/math.sqrt(24)]", "The 24 has done its work already, inside s and in $t^*$. The standard error divides by the root of n = 25."),
    ] },
  ],
  "confidence/size": [
    { id: "is-size", title: "Within 4 points", level: "Moderate", ask: "A share has to be known within 4 percentage points, with 95%. You know nothing about p, so take 0.5. How many people do you need at least? And how many for 2 points?", fields: [{ label: "For 4 points", answer: 601 }, { label: "For 2 points", answer: 2401 }], by: "[601, 2401]", hint: "$n = \\left( \\frac{1.96}{E} \\right)^2 \\cdot 0.25$, and then round up.", steps: ["$\\left( \\frac{1.96}{0.04} \\right)^2 \\cdot 0.25 = 49^2 \\cdot 0.25 = 600.25$. Round up: 601.", "$\\left( \\frac{1.96}{0.02} \\right)^2 \\cdot 0.25 = 98^2 \\cdot 0.25 = 2{,}401$."], slips: [
      s([600, 2401], "[600, 2401]", "The second one is right. With 600 people, the margin is still a little above 4 points. Always round up."),
      s([601, 1202], "[601, 1202]", "The first one is right. Half the margin needs four times as many people."),
      s([24.5, 49], "[24.5, 49]", "You multiplied $\\frac{1.96}{E}$ by 0.5, the root of $p(1 - p)$. That gives the root of n. The last step is missing: square it."),
    ] },
  ],
  "confidence/bootstrap": [
    { id: "is-boot", title: "Resampling three values", level: "Moderate", ask: "A sample has the values 2, 4 and 9. A resample draws three times, with replacement. How many ordered resamples are there? What is the probability that the 9 is missing? And that all three are the 9? Two decimals are enough.", fields: [{ label: "Resamples", answer: 27 }, { label: "No 9", answer: 0.296296 }, { label: "Three times 9", answer: 0.037037 }], by: "[27, 8/27, 1/27]", hint: "Each draw has three possibilities.", steps: ["$3 \\cdot 3 \\cdot 3 = 27$.", "Three draws without the 9: $\\left( \\frac{2}{3} \\right)^3 = \\frac{8}{27} \\approx 0.30$.", "$\\left( \\frac{1}{3} \\right)^3 = \\frac{1}{27} \\approx 0.04$."], slips: [
      s([6, 0, 0], "[6, 0, 0]", "You drew without replacement. Then you would only change the order, and each resample would have the same mean."),
      s([9, 0.444444, 0.111111], "[9, 4/9, 1/9]", "You drew twice. A resample is as large as the sample: three values."),
      s([27, 0.666667, 0.333333], "[27, 2/3, 1/3]", "The first one is right. These are the chances of a single draw. It has to happen three times."),
    ] },
  ],
  "confidence/check": [
    { id: "is-c3-mean", title: "A mean with its error", level: "Easy", ask: "A mean is 40, and its standard error 1.5. The sample is large. Where does the 95% interval begin, and where does it end?", fields: [{ label: "Lower end", answer: 37.06 }, { label: "Upper end", answer: 42.94 }], by: "[37.06, 42.94]", hint: "$1.96 \\cdot 1.5$.", steps: ["The margin is $1.96 \\cdot 1.5 = 2.94$.", "$40 - 2.94 = 37.06$.", "$40 + 2.94 = 42.94$."], slips: [
      s([38.5, 41.5], "[38.5, 41.5]", "You went one standard error to each side. For 95%, take 1.96 of them."),
      s([38.04, 41.96], "[38.04, 41.96]", "You added and subtracted 1.96 itself. It counts standard errors, so multiply it by 1.5."),
      s([38.53, 41.47], "[38.53, 41.47]", "This interval is only half as wide. The margin of 2.94 goes to **each** side."),
    ] },
    { id: "is-c3-back", title: "Read it backwards", level: "Moderate", ask: "A newspaper gives a 95% interval from 42% to 50%. What was the estimate? What is the margin of error? And the standard error? Write all three in percentage points, with two decimals if necessary.", fields: [{ label: "Estimate", answer: 46 }, { label: "Margin", answer: 4 }, { label: "SE", answer: 2.040816 }], by: "[46, 4, 4/1.96]", hint: "The estimate lies in the middle.", steps: ["$\\frac{42 + 50}{2} = 46$.", "From the middle to one end: 4.", "$\\frac{4}{1.96} \\approx 2.04$."], slips: [
      s([46, 8, 4.081633], "[46, 8, 8/1.96]", "The estimate is right. 8 is the whole width. The margin is the half of it."),
      s([46, 4, 7.84], "[46, 4, 7.84]", "The first two are right. The margin is 1.96 times the SE, so divide."),
      s([46, 4, 4], "[46, 4, 4]", "The first two are right. The margin holds 1.96 standard errors, and not one."),
    ] },
    { id: "is-c3-level", title: "More certain, less exact", level: "Easy", ask: "A mean of a large sample has a standard error of 2. How wide is the 90% interval from end to end, with $z^* = 1.645$? And the 99% interval, with $z^* = 2.576$? Two decimals are enough.", fields: [{ label: "90%", answer: 6.58 }, { label: "99%", answer: 10.304 }], by: "[6.58, 10.304]", hint: "The margin goes to both sides.", steps: ["$2 \\cdot 1.645 \\cdot 2 = 6.58$.", "$2 \\cdot 2.576 \\cdot 2 \\approx 10.30$. More confidence costs width."], slips: [
      s([3.29, 5.152], "[3.29, 5.152]", "These are the margins. The width counts both sides."),
      s([10.304, 6.58], "[10.304, 6.58]", "You swapped them. To hit more often, the net has to be wider."),
      s([7.84, 7.84], "[7.84, 7.84]", "You took 1.96 both times. That is the factor for 95%. Each level has its own $z^*$."),
    ] },
    { id: "is-c3-forest", title: "Eight surveys", level: "Easy", ask: "Each line is the 95% interval of one survey about the same question. Suppose that the true share is 30%, at the dashed line. How many of the eight intervals miss it? And how many of 100 would you expect to miss?", fields: [{ label: "Miss here", answer: 2 }, { label: "Of 100", answer: 5 }], by: "[2, 5]", hint: "An interval misses if the dashed line doesn’t cross it.", steps: ["One interval lies completely to the right of 30%, and one completely to the left: 2 misses.", "With 95%, about 5 of 100 miss. In a small group such as this one, it can be more or fewer."], slips: [
      s([1, 5], "[1, 5]", "The second one is right. An interval can miss on either side. Look to the left of the line as well."),
      s([6, 95], "[6, 95]", "You counted the hits. The question asks for the misses."),
      s([2, 25], "[2, 25]", "The first one is right. 2 of 8 is 25%, but that is this small group. In the long run, the level decides: 5%."),
    ] },
    { id: "is-c3-margin", title: "A smaller margin", level: "Moderate", ask: "A survey with 250 people has a margin of 6 points. The bank wants 3 points, and then even 2. How many people does each of them need?", fields: [{ label: "3 points", answer: 1000 }, { label: "2 points", answer: 2250 }], by: "[1000, 2250]", hint: "By which factor does the margin shrink? Square it.", steps: ["Half the margin: $2^2 = 4$ times as many, so 1,000.", "A third of the margin: $3^2 = 9$ times as many, so 2,250."], slips: [
      s([500, 750], "[500, 750]", "You multiplied by 2 and 3. The margin falls with the root of n, so square the factors."),
      s([1000, 4000], "[1000, 4000]", "The first one is right. From 6 to 2, the factor is 3, and not 4."),
      s([1000, 1500], "[1000, 1500]", "The first one is right. For 2 points, start again from 250: the factor is $3^2 = 9$."),
    ] },
    { id: "is-c3-four", title: "Four bottles", level: "Hard", ask: "Four drawn values are 10, 12, 14 and 16. What is s? What is the standard error? And what is the margin for 95%, with $t^* = 3.182$ for 3 degrees of freedom? Two decimals are enough.", fields: [{ label: "s", answer: 2.581989 }, { label: "SE", answer: 1.290994 }, { label: "Margin", answer: 4.107944 }], by: "[math.sqrt(20/3), math.sqrt(20/3)/2, 3.182*math.sqrt(20/3)/2]", hint: "The mean is 13. Divide the sum of squares by 3.", steps: ["The squared distances are 9, 1, 1 and 9, together 20. $s = \\sqrt{\\frac{20}{3}} \\approx 2.58$.", "$\\frac{2.58}{\\sqrt{4}} \\approx 1.29$.", "$3.182 \\cdot 1.29 \\approx 4.11$."], slips: [
      s([2.236068, 1.118034, 3.557584], "[math.sqrt(5), math.sqrt(5)/2, 3.182*math.sqrt(5)/2]", "You divided by 4. For an estimate from a sample, divide by $n - 1 = 3$."),
      s([2.581989, 1.290994, 2.530349], "[math.sqrt(20/3), math.sqrt(20/3)/2, 1.96*math.sqrt(20/3)/2]", "s and SE are right. With only 4 values, 1.96 is far too small. Take 3.182."),
      s([6.666667, 3.333333, 10.606667], "[20/3, 10/3, 3.182*10/3]", "You forgot the root. $\\frac{20}{3}$ is $s^2$."),
    ] },
    { id: "is-c3-model", title: "How good is the model?", level: "Moderate", ask: "A model names 180 of 200 test images correctly. What is its accuracy in percent? And where does the 95% interval begin and end, in percent? Two decimals are enough.", fields: [{ label: "Accuracy", answer: 90 }, { label: "Lower end", answer: 85.842212 }, { label: "Upper end", answer: 94.157788 }], by: "[90, 90-196*math.sqrt(0.9*0.1/200), 90+196*math.sqrt(0.9*0.1/200)]", hint: "Accuracy is a share: use $\\sqrt{\\frac{p(1 - p)}{n}}$.", steps: ["$\\frac{180}{200} = 90\\%$.", "$\\text{SE} = \\sqrt{\\frac{0.09}{200}} \\approx 0.0212$, so the margin is $1.96 \\cdot 2.12 \\approx 4.16$ points.", "From 85.84% to 94.16%. A second model with 91% isn’t clearly better."], slips: [
      s([90, 87.87868, 92.12132], "[90, 90-212.132/100, 90+212.132/100]", "The accuracy is right. You went only one standard error to each side."),
      s([90, 89.706, 90.294], "[90, 90-196*0.3/200, 90+196*0.3/200]", "The accuracy is right. Divide by the root of 200, and not by 200."),
      s([90, 88.04, 91.96], "[90, 88.04, 91.96]", "The accuracy is right. 1.96 counts standard errors. It isn’t a number of percentage points."),
    ] },
    { id: "is-c3-places", title: "The middle of the pile", level: "Moderate", ask: "You have drawn 2,000 bootstrap resamples and sorted their medians. How many of them lie below the 95% percentile interval? And how many lie below a 90% interval?", fields: [{ label: "Below, for 95%", answer: 50 }, { label: "Below, for 90%", answer: 100 }], by: "[50, 100]", hint: "For 95%, 5% stay outside, on two sides.", steps: ["2.5% of 2,000 lie below: 50.", "For 90%, 5% lie below: 100."], slips: [
      s([100, 200], "[100, 200]", "You cut off the whole rest on one side. It is shared by both ends."),
      s([1900, 1800], "[1900, 1800]", "These lie **inside**. The question asks how many are below."),
      s([25, 50], "[25, 50]", "These would be the numbers for 1,000 resamples."),
    ] },
    { id: "is-c3-zero", title: "No mistake in 100", level: "Hard", ask: "A model made no mistake in 100 tests. Is its error rate 0? Look for the largest rate p at which 100 tests without a mistake still have a probability of 5%: $(1 - p)^{100} = 0.05$. What is p in percent? And what does the rule of thumb $\\frac{3}{n}$ give, in percent? Two decimals are enough.", fields: [{ label: "Exact", answer: 2.951305 }, { label: "Rule of thumb", answer: 3 }], by: "[100*(1-0.05**(1/100)), 3]", hint: "Take the 100th root of 0.05 on both sides.", steps: ["$1 - p = 0.05^{0.01} \\approx 0.9705$.", "$p \\approx 0.0295$, so 2.95%.", "$\\frac{3}{100} = 3\\%$. Error rates up to 3% fit the result. The usual interval would have had a width of 0, which is nonsense."], slips: [
      s([0, 3], "[0, 3]", "The second one is right. With a rate of 1%, 100 tests without a mistake still happen in 37% of all cases. So 0 isn’t proven."),
      s([0.05, 3], "[0.05, 3]", "The second one is right. $\\frac{5\\%}{100}$ would be a sum. Here, 100 successes are multiplied."),
      s([97.05, 3], "[97.05, 3]", "The second one is right. 97.05% is $1 - p$, the rate of success."),
    ] },
  ],
  "testing/null": [
    { id: "is-null", title: "Which cup is different?", level: "Easy", ask: "Three cups stand on a tray, and one of them holds another tea. A guest has to find it, and does this 4 times. If the guest only guesses, how many right answers do you expect? And what is the probability of 4 right answers, in percent? Two decimals are enough.", fields: [{ label: "Expected", answer: 1.333333 }, { label: "4 right, in %", answer: 1.234568 }], by: "[4/3, 100/81]", hint: "Under $H_0$, each round is right with $\\frac{1}{3}$.", steps: ["$H_0$: $p = \\frac{1}{3}$ in each round.", "Expected: $4 \\cdot \\frac{1}{3} \\approx 1.33$.", "$\\left( \\frac{1}{3} \\right)^4 = \\frac{1}{81} \\approx 1.23\\%$."], slips: [
      s([2, 6.25], "[2, 6.25]", "You used one half. With three cups, a guess is right with one third."),
      s([1.333333, 133.333333], "[4/3, 400/3]", "The first one is right. For “all four”, multiply the chances. A sum above 100% can’t be."),
      s([1.333333, 33.333333], "[4/3, 100/3]", "The first one is right. $\\frac{1}{3}$ is the chance in one round. It has to work four times."),
    ] },
  ],
  "testing/p-value": [
    { id: "is-p", title: "Six cups", level: "Moderate", ask: "Dev tries it with 6 cups, and each one was decided by a coin. Dev is right with 5. If Dev only guesses, what is the probability of exactly 5? And what is the p-value? Write both in percent, with two decimals.", fields: [{ label: "Exactly 5, in %", answer: 9.375 }, { label: "p-value, in %", answer: 10.9375 }], by: "[600/64, 700/64]", hint: "There are 64 rows of right and wrong. The p-value also counts what is even more extreme.", steps: ["5 of 6: $\\binom{6}{5} = 6$ rows of 64, so 9.38%.", "6 of 6: 1 more row.", "The p-value is $\\frac{7}{64} \\approx 10.94\\%$. A guesser does this well in every ninth test."], slips: [
      s([9.375, 9.375], "[9.375, 9.375]", "The first one is right. The p-value asks for “at least as extreme”, so add the row with 6 right cups."),
      s([1.5625, 3.125], "[100/64, 200/64]", "There are 6 ways to be wrong exactly once: with the first cup, the second, and so on."),
      s([9.375, 1.5625], "[9.375, 1.5625]", "The first one is right. You counted only the case with 6. The observed 5 belongs to the p-value too."),
    ] },
  ],
  "testing/level": [
    { id: "is-level", title: "A limit for eight cups", level: "Moderate", ask: "Somebody tastes 8 cups. A pure guesser gets all 8 right in 1 of 256 rows, exactly 7 in 8 rows, and exactly 6 in 28 rows. Which is the smallest number of right cups that is significant at 5%? And what is its p-value, in percent? Two decimals are enough.", fields: [{ label: "Right cups", answer: 7 }, { label: "p-value, in %", answer: 3.515625 }], by: "[7, 900/256]", hint: "Add from the top: 8, then 7, then 6.", steps: ["8 right: $\\frac{1}{256} \\approx 0.39\\%$.", "7 or more: $\\frac{9}{256} \\approx 3.52\\%$. This is still below 5%.", "6 or more: $\\frac{37}{256} \\approx 14.45\\%$. Too much. So the limit is 7."], slips: [
      s([8, 0.390625], "[8, 100/256]", "8 is significant, but it isn’t the smallest number. 7 or more has 3.52%."),
      s([7, 3.125], "[7, 800/256]", "The 7 is right. Its p-value includes the row with 8 right cups."),
      s([6, 14.453125], "[6, 3700/256]", "14.45% is above 5%. A guesser would pass far too often."),
    ] },
  ],
  "testing/errors": [
    { id: "is-errors", title: "Two hundred ideas", level: "Moderate", ask: "Dev collects 200 ideas, and 20 of them really work. Each one is tested with α = 5% and a power of 80%. How many working ideas are found? How many useless ones look significant? And which share of all significant results is wrong? Two decimals are enough.", fields: [{ label: "Found", answer: 16 }, { label: "False alarms", answer: 9 }, { label: "Wrong share", answer: 0.36 }], by: "[16, 9, 9/25]", hint: "The power belongs to the 20, and α to the other 180.", steps: ["$0.8 \\cdot 20 = 16$ are found.", "$0.05 \\cdot 180 = 9$ false alarms.", "$\\frac{9}{16 + 9} = 0.36$. So more than a third of the “discoveries” are none, although α is only 5%."], slips: [
      s([16, 10, 0.384615], "[16, 10, 10/26]", "The first one is right. α holds only for ideas that don’t work, and these are 180, not 200."),
      s([16, 9, 0.05], "[16, 9, 0.05]", "The first two are right. α is the share of false alarms among the **useless** ideas. The question asks for the share among the significant results."),
      s([20, 9, 0.310345], "[20, 9, 9/29]", "The false alarms are right. With a power of 80%, you find only 80% of the 20 working ideas."),
    ] },
  ],
  "testing/check": [
    { id: "is-c4-coin", title: "Five heads", level: "Easy", ask: "A coin shows heads five times in a row. If it is fair, what is the probability of five heads, in percent? And what is the two-sided p-value, which also counts five tails? Two decimals are enough.", fields: [{ label: "Five heads, in %", answer: 3.125 }, { label: "Two-sided, in %", answer: 6.25 }], by: "[100/32, 200/32]", hint: "There are 32 rows of five tosses.", steps: ["$\\left( \\frac{1}{2} \\right)^5 = \\frac{1}{32} \\approx 3.13\\%$.", "Five tails are as extreme: $\\frac{2}{32} = 6.25\\%$. At 5%, this isn’t significant yet."], slips: [
      s([10, 20], "[10, 20]", "You divided one half by 5. Independent tosses are multiplied: $\\left( \\frac{1}{2} \\right)^5$."),
      s([3.125, 3.125], "[3.125, 3.125]", "The first one is right. Two-sided means that the other direction counts too."),
      s([3.125, 1.5625], "[3.125, 1.5625]", "The first one is right. For two sides, the p-value doubles. You halved it."),
    ] },
    { id: "is-c4-count", title: "Which are significant?", level: "Easy", ask: "Four tests have the p-values 0.03, 0.07, 0.004 and 0.2. How many are significant at α = 5%? And how many at α = 1%?", fields: [{ label: "At 5%", answer: 2 }, { label: "At 1%", answer: 1 }], by: "[2, 1]", hint: "Reject if the p-value isn’t above α.", steps: ["At 5%: 0.03 and 0.004, so 2.", "At 1%: only 0.004, so 1."], slips: [
      s([2, 3], "[2, 3]", "The first one is right. A lower α is stricter, so fewer results pass. You counted those that don’t."),
      s([3, 1], "[3, 1]", "The second one is right. 0.07 is above 0.05. “Almost” doesn’t count, because the limit was fixed before."),
      s([2, 2], "[2, 2]", "The first one is right. 0.03 is above 0.01."),
    ] },
    { id: "is-c4-bars", title: "Broken bottles", level: "Easy", ask: "If the machine works well, the number of broken bottles in a box has the distribution in the picture. Today, there are 4 broken ones. What is the p-value for “too many”, in percent? And what would it be for 5 broken ones?", fields: [{ label: "For 4, in %", answer: 15 }, { label: "For 5, in %", answer: 5 }], by: "[15, 5]", hint: "Add the bar itself and all bars to the right of it.", steps: ["4 or more: $10 + 4 + 1 = 15\\%$.", "5 or more: $4 + 1 = 5\\%$."], slips: [
      s([10, 4], "[10, 4]", "These are single bars. “At least as extreme” also counts the bars to the right."),
      s([5, 1], "[5, 1]", "You left out the observed value. It belongs to its own p-value."),
      s([95, 99], "[95, 99]", "You added from the left. “Too many” means the right side."),
    ] },
    { id: "is-c4-sides", title: "From one side to two", level: "Moderate", ask: "A test statistic is z = 2.5. The area above 2.5 is 0.62%. What is the two-sided p-value, in percent? And what is it for z = −2.5?", fields: [{ label: "For 2.5, in %", answer: 1.24 }, { label: "For −2.5, in %", answer: 1.24 }], by: "[1.24, 1.24]", hint: "A two-sided test only asks how far, and not in which direction.", steps: ["Both tails: $2 \\cdot 0.62 = 1.24\\%$.", "−2.5 is equally far from 0, so it is 1.24% again."], slips: [
      s([0.62, 0.62], "[0.62, 0.62]", "This is one tail. Two-sided means both."),
      s([1.24, 98.76], "[1.24, 98.76]", "The first one is right. For a two-sided test, −2.5 is as extreme as 2.5."),
      s([0.31, 0.31], "[0.31, 0.31]", "You halved the area. Both tails together are twice as large."),
    ] },
    { id: "is-c4-alarm", title: "An alarm for bad batches", level: "Easy", ask: "An alarm stops 40 of 1,000 good batches, and it misses 10 of 50 bad ones. $H_0$ is “the batch is good”. What are the rates of the type I and of the type II error, in percent? And the power, in percent?", fields: [{ label: "Type I, in %", answer: 4 }, { label: "Type II, in %", answer: 20 }, { label: "Power, in %", answer: 80 }], by: "[4, 20, 80]", hint: "Each rate divides by its own group.", steps: ["Type I, a false alarm: $\\frac{40}{1000} = 4\\%$.", "Type II, a missed one: $\\frac{10}{50} = 20\\%$.", "Power: $1 - 0.2 = 80\\%$."], slips: [
      s([20, 4, 96], "[20, 4, 96]", "You swapped the two types. Type I stops something good, and type II misses something bad."),
      s([4, 1, 99], "[4, 1, 99]", "The first one is right. The 10 missed batches belong to the 50 bad ones, and not to 1,000."),
      s([4, 20, 96], "[4, 20, 96]", "The first two are right. The power belongs to the bad batches: $1 - \\beta$, and not $1 - \\alpha$."),
    ] },
    { id: "is-c4-power", title: "If Gita really can", level: "Moderate", ask: "Suppose that Gita recognizes each cup with 90%. She passes with at least 9 of 10 right cups. $0.9^{10} \\approx 0.3487$ and $0.9^9 \\approx 0.3874$. What is the power of this test, in percent? And the probability of a type II error, in percent? Two decimals are enough.", fields: [{ label: "Power, in %", answer: 73.609893 }, { label: "Type II, in %", answer: 26.390107 }], by: "[100*(0.9**10+10*0.9**9*0.1), 100-100*(0.9**10+10*0.9**9*0.1)]", hint: "Exactly 9 right: there are 10 places for the one mistake.", steps: ["All 10: 34.87%.", "Exactly 9: $10 \\cdot 0.3874 \\cdot 0.1 \\approx 38.74\\%$.", "Power: about 73.61%. So even with this talent, Gita fails in 26.39% of all tests."], slips: [
      s([34.867844, 65.132156], "[100*0.9**10, 100-100*0.9**10]", "You only counted 10 of 10. She may make one mistake."),
      s([90, 10], "[90, 10]", "90% holds for a single cup, and not for the whole test."),
      s([38.742049, 61.257951], "[100*(0.9**10+0.9**9*0.1), 100-100*(0.9**10+0.9**9*0.1)]", "The one mistake can happen with any of the 10 cups. Multiply by 10."),
    ] },
    { id: "is-c4-interval", title: "From an interval to a test", level: "Hard", ask: "The 95% interval for a difference goes from 1.2 to 4.8. What is the estimate? What is the standard error? And what is z, if $H_0$ says that the difference is 0? Two decimals are enough.", fields: [{ label: "Estimate", answer: 3 }, { label: "SE", answer: 0.918367 }, { label: "z", answer: 3.266667 }], by: "[3, 1.8/1.96, 3*1.96/1.8]", hint: "Half the width is 1.96 standard errors.", steps: ["The middle: 3.", "The margin is 1.8, so $\\text{SE} = \\frac{1.8}{1.96} \\approx 0.92$.", "$z = \\frac{3 - 0}{0.92} \\approx 3.27$. The interval doesn’t contain 0, and the test rejects it: both say the same."], slips: [
      s([3, 1.836735, 1.633333], "[3, 3.6/1.96, 3*1.96/3.6]", "The estimate is right. 3.6 is the whole width. The margin is 1.8."),
      s([3, 1.8, 1.666667], "[3, 1.8, 3/1.8]", "The estimate is right. 1.8 is the margin, which holds 1.96 standard errors."),
      s([3, 0.918367, 1.306667], "[3, 1.8/1.96, 1.2*1.96/1.8]", "The first two are right. Measure the distance from 0 to the estimate, and not to the end of the interval."),
    ] },
    { id: "is-c4-grow", title: "The same effect, more data", level: "Moderate", ask: "A new recipe brings 2 cups a day more, with σ = 10 for a single day. What is z after 25 days, after 100 days and after 400 days, if the measured difference is exactly 2 each time?", fields: [{ label: "25 days", answer: 1 }, { label: "100 days", answer: 2 }, { label: "400 days", answer: 4 }], by: "[1, 2, 4]", hint: "Work out the standard error for each number of days.", steps: ["25 days: $\\frac{10}{5} = 2$, so $z = 1$.", "100 days: SE = 1, so $z = 2$.", "400 days: SE = 0.5, so $z = 4$. The effect is the same. Only the certainty grows."], slips: [
      s([1, 4, 16], "[1, 4, 16]", "The first one is right. z grows with the root of n. Four times the days double it."),
      s([0.2, 0.2, 0.2], "[0.2, 0.2, 0.2]", "You divided by σ of one day. The mean of many days varies less."),
      s([1, 1, 1], "[1, 1, 1]", "The first one is right. The standard error gets smaller with more days, so z grows."),
    ] },
    { id: "is-c4-strict", title: "A stricter lab", level: "Hard", ask: "Of 1,000 ideas for a model, 100 really help. The power is 50%. How large is the share of wrong results among the significant ones for α = 5%? And for α = 1%, if the power stays the same? Two decimals are enough.", fields: [{ label: "α = 5%", answer: 0.473684 }, { label: "α = 1%", answer: 0.152542 }], by: "[45/95, 9/59]", hint: "Count found ideas and false alarms, as with the 1,000 bank notes.", steps: ["Found: $0.5 \\cdot 100 = 50$, in both cases.", "α = 5%: $0.05 \\cdot 900 = 45$ false alarms, and $\\frac{45}{95} \\approx 0.47$.", "α = 1%: 9 false alarms, and $\\frac{9}{59} \\approx 0.15$. In reality, a stricter α also lowers the power."], slips: [
      s([0.05, 0.01], "[0.05, 0.01]", "α counts false alarms among useless ideas. You need their share among all significant results."),
      s([0.310345, 0.082569], "[45/145, 9/109]", "You counted all 100 helpful ideas as found. With a power of 50%, it is only half of them."),
      s([0.526316, 0.847458], "[50/95, 50/59]", "These are the shares of results that are right. The question asks for the wrong ones, the false alarms."),
    ] },
  ],
  "comparing/ab": [
    { id: "is-ab", title: "The weather in the numbers", level: "Moderate", ask: "On a rainy day, a stand sells 18 bottles, on a dry one 27. Suppose that the label does nothing. The plain label had 4 rainy and 2 dry days, the picture label 1 rainy and 5 dry ones. What mean do you measure for each label? And how large is the difference that the weather alone has made?", fields: [{ label: "Plain", answer: 21 }, { label: "Picture", answer: 25.5 }, { label: "Difference", answer: 4.5 }], by: "[21, 25.5, 4.5]", hint: "Each mean is taken over 6 days.", steps: ["Plain: $\\frac{4 \\cdot 18 + 2 \\cdot 27}{6} = \\frac{126}{6} = 21$.", "Picture: $\\frac{18 + 5 \\cdot 27}{6} = \\frac{153}{6} = 25.5$.", "$25.5 - 21 = 4.5$ bottles, and the label had no part in it."], slips: [
      s([22.5, 22.5, 0], "[22.5, 22.5, 0]", "You took the mean of 18 and 27 for both. The two labels had different numbers of rainy days."),
      s([21, 25.5, 9], "[21, 25.5, 9]", "The means are right. 9 is the difference between a dry and a rainy day. Subtract the two means."),
      s([24, 19.5, -4.5], "[24, 19.5, -4.5]", "You swapped rainy and dry days. The plain label had 4 rainy ones, with 18 bottles."),
    ] },
  ],
  "comparing/shuffle": [
    { id: "is-shuffle", title: "Shuffle by hand", level: "Moderate", ask: "Two plain days sold 1 and 2 bottles, two picture days 5 and 8. What is the difference of the means? How many ways are there to choose which two of the four days get the picture? And in how many of them is the difference at least as far from 0 as the real one, in either direction?", fields: [{ label: "Difference", answer: 5 }, { label: "Ways", answer: 6 }, { label: "As extreme", answer: 2 }], by: "[5, 6, 2]", hint: "Write down all pairs for the picture label, and take the difference each time.", steps: ["$\\frac{5 + 8}{2} - \\frac{1 + 2}{2} = 6.5 - 1.5 = 5$.", "$\\binom{4}{2} = 6$ ways.", "Only {5, 8} gives 5, and {1, 2} gives −5. The two-sided p-value is $\\frac{2}{6} \\approx 0.33$. With four days, no result could be significant."], slips: [
      s([5, 6, 1], "[5, 6, 1]", "The first two are right. “In either direction” also counts −5, when the picture gets the days with 1 and 2."),
      s([5, 24, 2], "[5, 24, 2]", "The first and the last are right. The order of the two days doesn’t matter, so take $\\binom{4}{2}$."),
      s([10, 6, 2], "[10, 6, 2]", "The last two are right. You subtracted the sums, 13 and 3. Take the means."),
    ] },
  ],
  "comparing/effect": [
    { id: "is-effect", title: "Small or large?", level: "Moderate", ask: "Two groups with 64 guests each spend 52 and 50 rupees on average. In both groups, s is 8. What is the standard error of the difference? What is z? And Cohen’s d? Two decimals are enough.", fields: [{ label: "SE", answer: 1.414214 }, { label: "z", answer: 1.414214 }, { label: "d", answer: 0.25 }], by: "[math.sqrt(2), 2/math.sqrt(2), 0.25]", hint: "Each group adds $\\frac{64}{64} = 1$ below the root.", steps: ["$\\sqrt{\\frac{64}{64} + \\frac{64}{64}} = \\sqrt{2} \\approx 1.41$.", "$z = \\frac{2}{1.41} \\approx 1.41$. Not significant.", "$d = \\frac{2}{8} = 0.25$: a small effect. Its size doesn’t depend on n."], slips: [
      s([2, 1, 0.25], "[2, 1, 0.25]", "d is right. Standard errors don’t add up. Add the variances, and then take the root."),
      s([1.414214, 1.414214, 1.414214], "[1.414214, 1.414214, 1.414214]", "The first two are right. d divides by the standard deviation of single guests, 8."),
      s([1, 2, 0.25], "[1, 2, 0.25]", "d is right. 1 is the standard error of one group. Both groups are uncertain."),
    ] },
  ],
  "comparing/many": [
    { id: "is-many", title: "Ten colors", level: "Moderate", ask: "Dev tests 10 colors of the lid, each at α = 5%. In truth, none of them does anything. How likely is at least one significant result, in percent? And which α for each test does the Bonferroni correction give, in percent? Two decimals are enough.", fields: [{ label: "At least one, in %", answer: 40.126306 }, { label: "α for each, in %", answer: 0.5 }], by: "[100*(1-0.95**10), 0.5]", hint: "Begin with “none”. $0.95^{10} \\approx 0.5987$.", steps: ["No false alarm in 10 tests: $0.95^{10} \\approx 0.599$.", "At least one: about 40.13%.", "Bonferroni: $\\frac{5\\%}{10} = 0.5\\%$."], slips: [
      s([50, 0.5], "[50, 0.5]", "The second one is right. You added $10 \\cdot 5\\%$. Then cases with two false alarms are counted twice."),
      s([59.87, 0.5], "[59.87, 0.5]", "The second one is right. 59.87% is the chance of **no** false alarm."),
      s([5, 5], "[5, 5]", "5% holds for a single test. With 10 tests, there are 10 chances to be fooled."),
    ] },
  ],
  "comparing/check": [
    { id: "is-c5-diff", title: "Two means", level: "Easy", ask: "Group A has a mean of 30 with SE 1.5, and group B a mean of 34 with SE 2. The groups are independent. What is the difference B − A? What is its standard error? And z?", fields: [{ label: "Difference", answer: 4 }, { label: "SE", answer: 2.5 }, { label: "z", answer: 1.6 }], by: "[4, 2.5, 1.6]", hint: "$1.5^2 + 2^2$, and then the root.", steps: ["$34 - 30 = 4$.", "$\\sqrt{2.25 + 4} = 2.5$.", "$z = \\frac{4}{2.5} = 1.6$. This is below 1.96."], slips: [
      s([4, 3.5, 1.142857], "[4, 3.5, 4/3.5]", "The difference is right. Add the squares of the two errors, and not the errors."),
      s([4, 0.5, 8], "[4, 0.5, 8]", "The difference is right. The errors don’t cancel each other. Both groups make the result less certain."),
      s([4, 6.25, 0.64], "[4, 6.25, 0.64]", "The difference is right. 6.25 is the variance. Take the root."),
    ] },
    { id: "is-c5-lady", title: "The lady and the eight cups", level: "Moderate", ask: "In a famous experiment, a lady gets 8 cups. In 4 of them, the milk went in first. She has to find these 4. In how many ways can one choose 4 of 8 cups? And how likely is it to find all four by guessing, in percent? Two decimals are enough.", fields: [{ label: "Ways", answer: 70 }, { label: "All right, in %", answer: 1.428571 }], by: "[70, 100/70]", hint: "The order of the chosen cups doesn’t matter.", steps: ["$\\binom{8}{4} = \\frac{8 \\cdot 7 \\cdot 6 \\cdot 5}{4 \\cdot 3 \\cdot 2 \\cdot 1} = 70$.", "Only one of these choices is right: $\\frac{1}{70} \\approx 1.43\\%$."], slips: [
      s([1680, 0.059524], "[1680, 100/1680]", "You counted the order as well. The same four cups in another order are the same choice."),
      s([256, 0.390625], "[256, 100/256]", "That would be 8 coin flips. Here, she knows that there are exactly 4 of each kind."),
      s([70, 0.357143], "[70, 25/70]", "The first one is right. Only one of the 70 choices is completely right."),
    ] },
    { id: "is-c5-hundred", title: "A hundred shuffles", level: "Easy", ask: "The labels were shuffled 100 times, and the picture shows the differences. The real difference is 4. How many shuffles reach 4 or more? And how many are at least 4 away from 0, in either direction?", fields: [{ label: "4 or more", answer: 12 }, { label: "In either direction", answer: 23 }], by: "[12, 23]", hint: "Add the bars. Which ones are as far to the left?", steps: ["4 or more: $9 + 3 = 12$.", "−4 or less: $9 + 2 = 11$. Together 23.", "So the two-sided p-value is about 0.23. Chance does this often."], slips: [
      s([9, 18], "[9, 18]", "You left out the bars at 6 and −6. “At least” includes them."),
      s([12, 24], "[12, 24]", "The first one is right. For the second, you doubled it. The picture isn’t quite symmetric, so count both sides."),
      s([3, 5], "[3, 5]", "You counted only what lies beyond 4. A difference of 4 counts too."),
    ] },
    { id: "is-c5-shares", title: "Two shares", level: "Moderate", ask: "Of 500 visitors who saw the old page, 60 ordered. Of 500 who saw the new one, 80 did. How large is the difference in percentage points? What is its standard error, in points? And z? Two decimals are enough. Take the variances of the two shares separately.", fields: [{ label: "Difference", answer: 4 }, { label: "SE", answer: 2.19089 }, { label: "z", answer: 1.825742 }], by: "[4, 100*math.sqrt(0.12*0.88/500+0.16*0.84/500), 0.04/math.sqrt(0.12*0.88/500+0.16*0.84/500)]", hint: "The shares are 0.12 and 0.16. Each one adds $\\frac{p(1 - p)}{n}$.", steps: ["$16\\% - 12\\% = 4$ points.", "$\\sqrt{\\frac{0.1056}{500} + \\frac{0.1344}{500}} = \\sqrt{0.00048} \\approx 0.0219$, so 2.19 points.", "$z = \\frac{4}{2.19} \\approx 1.83$."], slips: [
      s([20, 2.19089, 9.12871], "[20, 100*math.sqrt(0.00048), 20/2.19089]", "The SE is right. 20 is the difference in orders. Divide by the 500 visitors of each page."),
      s([4, 3.092784, 1.293333], "[4, 100*(math.sqrt(0.1056/500)+math.sqrt(0.1344/500)), 0.04/(math.sqrt(0.1056/500)+math.sqrt(0.1344/500))]", "The difference is right. You added the two standard errors. Add their squares, and take the root."),
      s([4, 1.453272, 2.752409], "[4, 100*math.sqrt(0.1056/500), 0.04/math.sqrt(0.1056/500)]", "The difference is right. You used only the old page. The new one is uncertain too."),
    ] },
    { id: "is-c5-bonf", title: "After the correction", level: "Easy", ask: "Four tests gave the p-values 0.001, 0.012, 0.03 and 0.2. How many are below 0.05? What limit does the Bonferroni correction give for each test, in percent? And how many are significant then?", fields: [{ label: "Below 0.05", answer: 3 }, { label: "New limit, in %", answer: 1.25 }, { label: "Significant then", answer: 2 }], by: "[3, 1.25, 2]", hint: "Divide 5% by the number of tests.", steps: ["0.001, 0.012 and 0.03 are below 0.05: 3.", "$\\frac{5\\%}{4} = 1.25\\%$.", "0.001 and 0.012 are below 0.0125: 2."], slips: [
      s([3, 5, 3], "[3, 5, 3]", "The first one is right. You kept the old limit. Four tests share the 5%."),
      s([3, 20, 4], "[3, 20, 4]", "The first one is right. You multiplied by 4. The correction makes the limit stricter."),
      s([3, 1.25, 1], "[3, 1.25, 1]", "The first two are right. 0.012 is below 0.0125."),
    ] },
    { id: "is-c5-three", title: "Three looks", level: "Moderate", ask: "You make three independent tests at α = 5%, and nothing is going on. How likely is no false alarm, in percent? And at least one? Two decimals are enough.", fields: [{ label: "None, in %", answer: 85.7375 }, { label: "At least one, in %", answer: 14.2625 }], by: "[100*0.95**3, 100-100*0.95**3]", hint: "Three times “no alarm”.", steps: ["$0.95^3 \\approx 0.8574$, so 85.74%.", "$100 - 85.74 = 14.26\\%$. Almost three times α."], slips: [
      s([85, 15], "[85, 15]", "You added $3 \\cdot 5\\%$. That is close, but independent events are multiplied."),
      s([95, 5], "[95, 5]", "This holds for one test. Here, all three have to stay quiet."),
      s([14.26, 85.74], "[14.26, 85.74]", "You swapped the two answers."),
    ] },
    { id: "is-c5-d", title: "Plan with d", level: "Hard", ask: "You expect a difference of 3 points, with s = 12 in each of two equally large groups. What is Cohen’s d? The standard error of the difference is $\\sqrt{\\frac{2 s^2}{n}}$. How large must n be in each group, so that it is 1 point?", fields: [{ label: "d", answer: 0.25 }, { label: "n in each group", answer: 288 }], by: "[0.25, 288]", hint: "Set $\\frac{2 \\cdot 144}{n}$ equal to 1.", steps: ["$d = \\frac{3}{12} = 0.25$.", "$\\frac{2 \\cdot 144}{n} = 1$, so $n = 288$."], slips: [
      s([4, 288], "[4, 288]", "The second one is right. d is the difference divided by s, and not the other way round."),
      s([0.25, 144], "[0.25, 144]", "d is right. Both groups are uncertain, so the 2 below the root belongs there."),
      s([0.25, 24], "[0.25, 24]", "d is right. You didn’t square s: $2 \\cdot 12^2 = 288$."),
    ] },
    { id: "is-c5-paired", title: "The same 200 images", level: "Hard", ask: "Two models see the same 200 images. On 20 images, only A is right, and on 8 only B. On all the others, they agree. If both were equally good, each of these 28 images would be a coin toss. How many would you expect for A? What is the standard deviation? And z for the 20? Two decimals are enough.", fields: [{ label: "Expected", answer: 14 }, { label: "σ", answer: 2.645751 }, { label: "z", answer: 2.267787 }], by: "[14, math.sqrt(7), 6/math.sqrt(7)]", hint: "A binomial distribution with n = 28 and p = 0.5.", steps: ["$28 \\cdot 0.5 = 14$.", "$\\sigma = \\sqrt{28 \\cdot 0.5 \\cdot 0.5} = \\sqrt{7} \\approx 2.65$.", "$z = \\frac{20 - 14}{2.65} \\approx 2.27$. Significant at 5%. This idea is called McNemar’s test."], slips: [
      s([100, 7.071068, -11.313708], "[100, math.sqrt(50), -80/math.sqrt(50)]", "You used all 200 images. Where both are right or both are wrong, nothing speaks for either model."),
      s([14, 7, 0.857143], "[14, 7, 6/7]", "The first one is right. 7 is the variance. Take the root."),
      s([14, 2.645751, 4.535574], "[14, math.sqrt(7), 12/math.sqrt(7)]", "The first two are right. Compare the 20 with the expected 14, and not with the 8 of the other model."),
    ] },
    { id: "is-c5-best", title: "The winner of twenty", level: "Hard", ask: "20 models only guess, with p = 0.5. Each one is tested on 100 questions, so the standard error is 5 points. The bell gives a chance of 2.28% that a guesser reaches 60% or more. How many of the 20 do you expect to reach it? And how likely is it that at least one does, in percent? Two decimals are enough.", fields: [{ label: "Expected", answer: 0.456 }, { label: "At least one, in %", answer: 36.952312 }], by: "[0.456, 100*(1-0.9772**20)]", hint: "$0.9772^{20} \\approx 0.6305$.", steps: ["$20 \\cdot 0.0228 \\approx 0.46$ models.", "None reaches it with $0.9772^{20} \\approx 0.63$.", "At least one: about 36.95%. If you only report the best one, you report luck."], slips: [
      s([0.456, 2.28], "[0.456, 2.28]", "The first one is right. 2.28% holds for one model. There are 20 chances."),
      s([0.456, 45.6], "[0.456, 45.6]", "The first one is right. You added the 20 chances. Then cases with two winners are counted twice."),
      s([1, 64.151408], "[1, 100*(1-0.95**20)]", "You used 5%. The chance of a guesser to reach 60% is given: 2.28%."),
    ] },
  ],
  "common-tests/z-test": [
    { id: "is-d-z", title: "A claim about buyers", level: "Moderate", ask: "A magazine claims that half of all adults drink tea in the morning. Of 400 drawn people, 224 do. What share is that? What is the standard error if the claim is true? What is z? And is $H_0$ rejected at 5%, two-sided? Type 1 for yes and 0 for no.", fields: [{ label: "Share", answer: 0.56 }, { label: "SE", answer: 0.025 }, { label: "z", answer: 2.4 }, { label: "Rejected?", answer: 1 }], by: "[0.56, 0.025, 2.4, 1]", hint: "Below the root stands the claimed share, 0.5.", steps: ["$\\frac{224}{400} = 0.56$.", "$\\sqrt{\\frac{0.5 \\cdot 0.5}{400}} = 0.025$.", "$z = \\frac{0.56 - 0.5}{0.025} = 2.4$. This is above 1.96, so $H_0$ is rejected."], slips: [
      s([0.56, 0.025, 2.4, 0], "[0.56, 0.025, 2.4, 0]", "The numbers are right. 2.4 lies beyond 1.96, so the claim is rejected."),
      s([0.56, 0.5, 0.12, 0], "[0.56, 0.5, 0.12, 0]", "The share is right. 0.5 is the spread of a single answer. Divide it by $\\sqrt{400}$."),
      s([0.56, 0.00125, 48, 1], "[0.56, 0.00125, 48, 1]", "The share is right. You divided by 400. Divide by its root, 20."),
    ] },
  ],
  "common-tests/t-test": [
    { id: "is-d-t", title: "Do the bags weigh enough?", level: "Moderate", ask: "A bag should hold 250 g. 16 drawn bags have a mean of 247 g with s = 6 g. What is the standard error? What is t? How many degrees of freedom are there? The limit for 5%, two-sided, is 2.131. Is $H_0$ rejected? Type 1 for yes and 0 for no.", fields: [{ label: "SE", answer: 1.5 }, { label: "t", answer: -2 }, { label: "df", answer: 15 }, { label: "Rejected?", answer: 0 }], by: "[1.5, -2, 15, 0]", hint: "t is the distance from 250, counted in standard errors.", steps: ["$\\frac{6}{\\sqrt{16}} = 1.5$.", "$t = \\frac{247 - 250}{1.5} = -2$, with $16 - 1 = 15$ degrees of freedom.", "2 is smaller than 2.131, so $H_0$ stays. That isn’t a proof that the bags are fine."], slips: [
      s([1.5, -2, 15, 1], "[1.5, -2, 15, 1]", "The numbers are right. For the normal curve, 2 would be enough. With 15 degrees of freedom, the limit is 2.131."),
      s([6, -0.5, 15, 0], "[6, -0.5, 15, 0]", "df is right. You used s of a single bag. Divide it by $\\sqrt{16}$."),
      s([1.5, -2, 16, 0], "[1.5, -2, 16, 0]", "Almost. The mean came from the same 16 bags, so only 15 deviations are free."),
    ] },
  ],
  "common-tests/chi-square": [
    { id: "is-d-chi", title: "Four flavors", level: "Moderate", ask: "100 guests choose one of four flavors: 32, 28, 22 and 18 times. $H_0$ says that all four are equally popular. How many of each do you expect? What is $\\chi^2$? How many degrees of freedom are there? The limit for 5% is 7.81. Is $H_0$ rejected? Type 1 for yes and 0 for no.", fields: [{ label: "Expected", answer: 25 }, { label: "χ²", answer: 4.64 }, { label: "df", answer: 3 }, { label: "Rejected?", answer: 0 }], by: "[25, 116/25, 3, 0]", hint: "Square each difference and divide it by 25.", steps: ["$\\frac{100}{4} = 25$ of each.", "The differences are 7, 3, −3 and −7. $\\chi^2 = \\frac{49 + 9 + 9 + 49}{25} = 4.64$.", "df is $4 - 1 = 3$, because the last count follows from the total. 4.64 is below 7.81, so $H_0$ stays."], slips: [
      s([25, 116, 3, 1], "[25, 116, 3, 1]", "The first and the third are right. Divide each square by the expected count, 25."),
      s([25, 4.64, 4, 0], "[25, 4.64, 4, 0]", "Almost. If you know three counts and the total, the fourth one is fixed. So there are 3 degrees of freedom."),
      s([25, 0, 3, 0], "[25, 0, 3, 0]", "You added the differences without squaring. They always cancel each other."),
    ] },
  ],
  "common-tests/check": [
    { id: "is-d1-lids", title: "Leaking lids", level: "Easy", ask: "The maker of the lids promises that at most 10% leak. Of 100 drawn lids, 16 leak. What is the standard error if exactly 10% leak? And what is z?", fields: [{ label: "SE", answer: 0.03 }, { label: "z", answer: 2 }], by: "[0.03, 2]", hint: "$0.1 \\cdot 0.9 = 0.09$, and its root is 0.3.", steps: ["$\\sqrt{\\frac{0.09}{100}} = 0.03$.", "$z = \\frac{0.16 - 0.10}{0.03} = 2$."], slips: [
      s([0.036661, 1.636634], "[math.sqrt(0.16*0.84/100), 0.06/math.sqrt(0.16*0.84/100)]", "You used the measured share for the error. A test calculates inside $H_0$, so take 10%."),
      s([0.3, 0.2], "[0.3, 0.2]", "0.3 is the spread of a single lid. Divide it by $\\sqrt{100}$."),
      s([0.03, 6], "[0.03, 6]", "The first one is right. z is the difference 0.06 divided by 0.03."),
    ] },
    { id: "is-d1-one", title: "One sample, by hand", level: "Moderate", ask: "Five bottles hold 498, 502, 495, 499 and 496 ml. What are the mean and s? And what is t for the claim of 500 ml? Two decimals are enough.", fields: [{ label: "Mean", answer: 498 }, { label: "s", answer: 2.738613 }, { label: "t", answer: -1.632993 }], by: "[498, math.sqrt(7.5), -2/math.sqrt(1.5)]", hint: "The squared distances from the mean add up to 30.", steps: ["The mean is 498.", "The squares are 0, 16, 9, 1 and 4, together 30. $s = \\sqrt{\\frac{30}{4}} \\approx 2.74$.", "$\\text{SE} = \\frac{2.74}{\\sqrt{5}} \\approx 1.22$, and $t = \\frac{-2}{1.22} \\approx -1.63$."], slips: [
      s([498, 2.44949, -1.825742], "[498, math.sqrt(6), -2/math.sqrt(1.2)]", "The mean is right. You divided by 5. For s, divide by $n - 1 = 4$."),
      s([498, 7.5, -0.596285], "[498, 7.5, -2/(7.5/math.sqrt(5))]", "The mean is right. 7.5 is $s^2$. Take the root."),
      s([498, 2.738613, -0.730297], "[498, math.sqrt(7.5), -2/math.sqrt(7.5)]", "The first two are right. t divides by the standard error, and not by s."),
    ] },
    { id: "is-d1-welch", title: "Two machines", level: "Moderate", ask: "Machine A fills 25 bottles with a mean of 503 and s = 5. Machine B fills 16 bottles with a mean of 499 and $s = 4$. What is the standard error of the difference by Welch’s formula? And t? Two decimals are enough.", fields: [{ label: "SE", answer: 1.414214 }, { label: "t", answer: 2.828427 }], by: "[math.sqrt(2), 4/math.sqrt(2)]", hint: "$\\frac{25}{25} + \\frac{16}{16}$.", steps: ["$\\sqrt{\\frac{5^2}{25} + \\frac{4^2}{16}} = \\sqrt{1 + 1} \\approx 1.41$.", "$t = \\frac{503 - 499}{1.41} \\approx 2.83$."], slips: [
      s([2, 2], "[2, 2]", "You added the two standard errors, 1 and 1. Add their squares, and then take the root."),
      s([0.67082, 5.962848], "[math.sqrt(5/25+4/16), 4/math.sqrt(5/25+4/16)]", "Below the root stand the variances, $s^2$, and not s."),
      s([6.403124, 0.624695], "[math.sqrt(41), 4/math.sqrt(41)]", "Each variance is divided by the size of its own group."),
    ] },
    { id: "is-d1-pairs", title: "Before and after", level: "Moderate", ask: "Four stands sold 10, 40, 25 and 30 cups before a change, and 14, 42, 29 and 32 after it. What is the mean of the four differences? What is their s? And t for the pairs? Two decimals are enough.", fields: [{ label: "Mean difference", answer: 3 }, { label: "s of the differences", answer: 1.154701 }, { label: "t", answer: 5.196152 }], by: "[3, math.sqrt(4/3), 3/math.sqrt(1/3)]", hint: "Forget the eight numbers, and work only with the four differences.", steps: ["The differences are 4, 2, 4 and 2, with the mean 3.", "Their squared distances add up to 4. $s = \\sqrt{\\frac{4}{3}} \\approx 1.15$.", "$t = \\frac{3}{1.15 / \\sqrt{4}} \\approx 5.20$, with 3 degrees of freedom."], slips: [
      s([3, 1, 6], "[3, 1, 6]", "The first one is right. You divided by 4 inside s. Divide by $n - 1 = 3$."),
      s([3, 1.154701, 2.598076], "[3, math.sqrt(4/3), 3/math.sqrt(4/3)]", "The first two are right. Divide s by $\\sqrt{4}$ to get the standard error."),
      s([12, 1.154701, 20.78461], "[12, math.sqrt(4/3), 12/math.sqrt(1/3)]", "12 is the sum of the differences. Divide it by 4."),
    ] },
    { id: "is-d1-table", title: "What would you expect?", level: "Easy", ask: "200 guests: 80 are children, and 120 are adults. 50 of all guests want lemonade. If age and drink were independent, how many children would want lemonade? And how many adults wouldn’t?", fields: [{ label: "Children with lemonade", answer: 20 }, { label: "Adults without", answer: 90 }], by: "[20, 90]", hint: "Total of the row times total of the column, divided by all.", steps: ["$\\frac{80 \\cdot 50}{200} = 20$.", "150 guests don’t want lemonade: $\\frac{120 \\cdot 150}{200} = 90$."], slips: [
      s([25, 75], "[25, 75]", "You split the drinks evenly. There are more adults than children, so weigh with the totals."),
      s([20, 30], "[20, 30]", "The first one is right. 30 is the number of adults **with** lemonade."),
      s([33.333333, 90], "[80*50/120, 90]", "The second one is right. Divide by all 200 guests, and not by the adults."),
    ] },
    { id: "is-d1-df", title: "Degrees of freedom", level: "Easy", ask: "How many degrees of freedom do these tests have? A t-test for one mean with 30 values. A paired t-test with 12 pairs. A chi-square test of independence for a table with 3 rows and 4 columns.", fields: [{ label: "One mean", answer: 29 }, { label: "Pairs", answer: 11 }, { label: "Table", answer: 6 }], by: "[29, 11, 6]", hint: "A pair counts as one value, its difference.", steps: ["$30 - 1 = 29$.", "12 differences: $12 - 1 = 11$.", "$(3 - 1) \\cdot (4 - 1) = 6$."], slips: [
      s([29, 23, 6], "[29, 23, 6]", "The first and the last are right. 12 pairs give 12 differences, and not 24 free values."),
      s([29, 11, 11], "[29, 11, 11]", "The first two are right. In a table, the totals of all rows and columns are fixed: $(r - 1)(c - 1)$."),
      s([30, 12, 12], "[30, 12, 12]", "Each time, something was estimated from the data and is fixed. So some freedom is lost."),
    ] },
    { id: "is-d1-square", title: "Two tests, one answer", level: "Hard", ask: "At one stand, 30 of 100 guests take sugar, at another one 50 of 100. What is the pooled share? What is z for the difference? And what is $\\chi^2$ for the same table? Two decimals are enough.", fields: [{ label: "Pooled share", answer: 0.4 }, { label: "z", answer: 2.886751 }, { label: "χ²", answer: 8.333333 }], by: "[0.4, 0.2/math.sqrt(0.4*0.6*0.02), 0.04/(0.4*0.6*0.02)]", hint: "For a table with two rows and two columns, $\\chi^2 = z^2$.", steps: ["$\\frac{30 + 50}{200} = 0.4$.", "$\\text{SE} = \\sqrt{0.4 \\cdot 0.6 \\cdot \\left( \\frac{1}{100} + \\frac{1}{100} \\right)} \\approx 0.0693$, so $z = \\frac{0.2}{0.0693} \\approx 2.89$.", "Expected are 40 and 60 at each stand: $\\frac{100}{40} + \\frac{100}{40} + \\frac{100}{60} + \\frac{100}{60} \\approx 8.33 = z^2$."], slips: [
      s([0.4, 5.773503, 33.333333], "[0.4, 0.2/math.sqrt(0.4*0.6/200), 0.04/(0.4*0.6/200)]", "The share is right. There are two groups of 100, so the error holds $\\frac{1}{100} + \\frac{1}{100}$, and not $\\frac{1}{200}$."),
      s([0.4, 2.886751, 2.886751], "[0.4, 2.886751, 2.886751]", "The first two are right. $\\chi^2$ is the square of z."),
      s([0.8, 0.5, 0.25], "[0.8, 0.5, 0.25]", "The pooled share divides all 80 by all 200 guests."),
    ] },
    { id: "is-d1-small", title: "Too few for the test", level: "Moderate", ask: "A table has 40 guests. 8 of them are children, and 10 of all guests take the new drink. What is the expected number of children with the new drink? By the rule of thumb, how large must this number be at least for a chi-square test? And how many guests in the same proportions would be needed?", fields: [{ label: "Expected", answer: 2 }, { label: "At least", answer: 5 }, { label: "Guests", answer: 100 }], by: "[2, 5, 100]", hint: "The expected count grows in the same way as the number of guests.", steps: ["$\\frac{8 \\cdot 10}{40} = 2$.", "The rule of thumb asks for 5 in every field.", "$\\frac{5}{2} = 2.5$ times as many: 100 guests."], slips: [
      s([2, 10, 200], "[2, 10, 200]", "The first one is right. The usual rule for this test asks for 5."),
      s([2, 5, 43], "[2, 5, 43]", "The first two are right. Three more guests don’t bring three more children with the new drink. Everything has to grow by the factor 2.5."),
      s([8, 5, 40], "[8, 5, 40]", "You used all 8 children. If the two things are independent, only a quarter of them takes the new drink."),
    ] },
    { id: "is-d1-seeds", title: "Two ways to train", level: "Hard", ask: "The training of a model begins with random numbers, and a **seed** fixes which ones. Two ways of training are compared with the same 5 seeds. The differences in accuracy are 1, 2, 0, 2 and 0 points. What is their mean? What is s? What is t? The limit for 4 degrees of freedom is 2.776. Is the difference significant? Type 1 for yes and 0 for no. Two decimals are enough.", fields: [{ label: "Mean", answer: 1 }, { label: "s", answer: 1 }, { label: "t", answer: 2.236068 }, { label: "Significant?", answer: 0 }], by: "[1, 1, math.sqrt(5), 0]", hint: "The same seed makes a pair.", steps: ["$\\frac{5}{5} = 1$ point.", "The squares are 0, 1, 1, 1 and 1, together 4. $s = \\sqrt{\\frac{4}{4}} = 1$.", "$t = \\frac{1}{1 / \\sqrt{5}} \\approx 2.24$. Below 2.776: five seeds aren’t enough here."], slips: [
      s([1, 1, 2.236068, 1], "[1, 1, 2.236068, 1]", "The numbers are right. 2.24 is above 1.96, but with 4 degrees of freedom the limit is 2.776."),
      s([1, 1, 1, 0], "[1, 1, 1, 0]", "Almost. Divide by the standard error, $\\frac{1}{\\sqrt{5}}$, and not by s."),
      s([1, 0.894427, 2.5, 0], "[1, math.sqrt(0.8), 2.5, 0]", "The mean is right. For s, divide by $n - 1 = 4$."),
    ] },
  ],
};
