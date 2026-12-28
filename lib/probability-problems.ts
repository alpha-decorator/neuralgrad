import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The two practice sets of Probability. The key is lesson/topic. The really hard ones are situations from machine learning. */
export const problems: Record<string, Problem[]> = {
  "practice/moderate": [
    { id: "pb-pr-word", title: "Letters in a bag", ask: "A bag holds the letters of the word BANANA on six cards. You draw one. What is the probability of an A? And of a letter that is not N? Two decimals are enough.", fields: [{ label: "An A", answer: 0.5 }, { label: "Not N", answer: 0.666667 }], by: "[3/6, 4/6]", hint: "Count cards, and not different letters.", steps: ["The cards: B, A, N, A, N, A.", "A: $\\frac{3}{6} = 0.5$.", "Not N: $1 - \\frac{2}{6} \\approx 0.67$."], slips: [
      s([0.333333, 0.666667], "[1/3, 2/3]", "The second one is right. There are three different letters, but they aren’t on equally many cards."),
      s([0.5, 0.333333], "[0.5, 1/3]", "The first one is right. $\\frac{1}{3}$ is the chance of an N. Take it away from 1."),
      s([0.166667, 0.833333], "[1/6, 5/6]", "Three of the six cards show an A, and two an N."),
    ] },
    { id: "pb-pr-or", title: "Late or cold", ask: "An order comes late with 0.2, cold with 0.15, and both with 0.05. What is the probability that something is wrong? And that it is late, given that it is cold? Two decimals are enough.", fields: [{ label: "Something is wrong", answer: 0.3 }, { label: "P(late | cold)", answer: 0.333333 }], by: "[0.3, 1/3]", hint: "Take the overlap away once.", steps: ["$0.2 + 0.15 - 0.05 = 0.3$.", "$\\frac{0.05}{0.15} \\approx 0.33$."], slips: [
      s([0.35, 0.333333], "[0.35, 1/3]", "The second one is right. For the first, orders that are both late and cold were counted twice."),
      s([0.3, 0.25], "[0.3, 0.25]", "The first one is right. You divided by the late orders. The cold ones are given."),
      s([0.03, 0.333333], "[0.03, 1/3]", "The second one is right. $0.2 \\cdot 0.15$ would be “both” for independent events. The question is “at least one”."),
    ] },
    { id: "pb-pr-keys", title: "Three keys", ask: "Dev has three keys, and only one fits. Dev tries them one after the other, and never the same one twice. What is the probability that the first one fits? And that only the third one fits? Two decimals are enough.", fields: [{ label: "The first fits", answer: 0.333333 }, { label: "Only the third fits", answer: 0.333333 }], by: "[1/3, 2/3*1/2]", hint: "Follow the branch: the first is wrong, then the second is wrong.", steps: ["$\\frac{1}{3} \\approx 0.33$.", "$\\frac{2}{3} \\cdot \\frac{1}{2} = \\frac{1}{3}$. The right key is equally likely in each place."], slips: [
      s([0.333333, 0.444444], "[1/3, 4/9]", "The first one is right. After a wrong key, only two are left. The second is wrong with $\\frac{1}{2}$."),
      s([0.333333, 1], "[1/3, 1]", "The first one is right. If the first two are wrong, the third one fits for sure. But how likely is it that the first two are wrong?"),
      s([0.333333, 1.166667], "[1/3, 2/3+1/2]", "The first one is right. Along a branch, multiply. This is above 1."),
    ] },
    { id: "pb-pr-pmf", title: "Three values", ask: "X has the values 1, 2, 4 with the probabilities 0.5, 0.3 and 0.2. What are P(X ≥ 2), E(X) and Var(X)?", fields: [{ label: "P(X ≥ 2)", answer: 0.5 }, { label: "E(X)", answer: 1.9 }, { label: "Var(X)", answer: 1.29 }], by: "[0.5, 1.9, 0.5+1.2+3.2-1.9**2]", hint: "$\\text{Var}(X) = E(X^2) - E(X)^2$.", steps: ["$0.3 + 0.2 = 0.5$.", "$0.5 + 0.6 + 0.8 = 1.9$.", "$E(X^2) = 0.5 + 1.2 + 3.2 = 4.9$, and $4.9 - 3.61 = 1.29$."], slips: [
      s([0.2, 1.9, 1.29], "[0.2, 1.9, 1.29]", "The last two are right. “At least 2” includes the 2."),
      s([0.5, 2.333333, 1.555556], "[0.5, 7/3, 14/9]", "The first one is right. You used the plain mean. The three values aren’t equally likely."),
      s([0.5, 1.9, 4.9], "[0.5, 1.9, 4.9]", "The first two are right. 4.9 is $E(X^2)$. Take $1.9^2$ away."),
    ] },
    { id: "pb-pr-uniform", title: "A late train", ask: "A train is between 5 and 25 minutes late, evenly. What is the probability of more than 20 minutes? What is the expected delay? And the height of the density?", fields: [{ label: "More than 20 minutes", answer: 0.25 }, { label: "Expected delay", answer: 15 }, { label: "Density", answer: 0.05 }], by: "[0.25, 15, 0.05]", hint: "How wide is the whole range?", steps: ["The width is 20 minutes, so the height is $\\frac{1}{20} = 0.05$.", "$5 \\cdot 0.05 = 0.25$.", "$\\frac{5 + 25}{2} = 15$."], slips: [
      s([0.2, 12.5, 0.04], "[0.2, 12.5, 0.04]", "You measured from 0. The delay begins at 5 minutes."),
      s([0.25, 10, 0.05], "[0.25, 10, 0.05]", "The first and the last are right. 10 is half of the width. The middle lies between 5 and 25."),
      s([0.75, 15, 0.05], "[0.75, 15, 0.05]", "The last two are right. 0.75 is the chance of 20 minutes or less."),
    ] },
    { id: "pb-pr-binom", title: "Six tickets", ask: "Each ticket wins with probability 0.25. You buy 6. What is the probability of exactly 2 wins? Of no win? And the expected number? Two decimals are enough.", fields: [{ label: "Exactly 2", answer: 0.296631 }, { label: "None", answer: 0.177979 }, { label: "Expected number", answer: 1.5 }], by: "[15*0.25**2*0.75**4, 0.75**6, 1.5]", hint: "$\\binom{6}{2} = 15$.", steps: ["$15 \\cdot 0.0625 \\cdot 0.3164 \\approx 0.30$.", "$0.75^6 \\approx 0.18$.", "$6 \\cdot 0.25 = 1.5$."], slips: [
      s([0.0198, 0.178, 1.5], "[0.0198, 0.178, 1.5]", "The last two are right. You left out the 15 ways in which two of six can win."),
      s([0.2966, 0, 1.5], "[0.2966, 0, 1.5]", "The first and the last are right. An expected number of 1.5 doesn’t mean that you always win something."),
      s([0.032959, 0.000244, 1.5], "[15*0.25**4*0.75**2, 0.25**6, 1.5]", "The powers are swapped: 0.25 belongs to the wins, 0.75 to the others."),
    ] },
    { id: "pb-pr-normal", title: "The weight of a samosa", ask: "Samosas weigh 80 grams on average, with σ = 4, and follow a normal distribution. What is z for 90 grams? Using the 68–95–99.7 rule, how many percent weigh between 72 and 88 grams? And how many percent more than 88?", fields: [{ label: "z for 90 grams", answer: 2.5 }, { label: "72 to 88, in %", answer: 95 }, { label: "More than 88, in %", answer: 2.5 }], by: "[2.5, 95, 2.5]", hint: "88 is two σ above the mean. What is left outside is split between two sides.", steps: ["$\\frac{90 - 80}{4} = 2.5$.", "$80 \\pm 2 \\cdot 4$: about 95%.", "5% are outside, half of them above: 2.5%."], slips: [
      s([2.5, 95, 5], "[2.5, 95, 5]", "The first two are right. The 5% lie on both sides. Only half of them are above 88."),
      s([10, 95, 2.5], "[10, 95, 2.5]", "The last two are right. Divide the 10 grams by σ."),
      s([2.5, 68, 16], "[2.5, 68, 16]", "The first one is right. 68% lie within one σ, from 76 to 84."),
    ] },
    { id: "pb-pr-entropy", title: "Traffic lights", ask: "A traffic light is red with $\\frac{1}{2}$, green with $\\frac{1}{4}$ and yellow with $\\frac{1}{4}$. How many bits of information does “green” have? What is the entropy? A friend’s code uses 2 bits for each color. How many bits does it waste per message?", fields: [{ label: "“Green”", answer: 2 }, { label: "Entropy", answer: 1.5 }, { label: "Waste", answer: 0.5 }], by: "[2, 1.5, 0.5]", hint: "Weigh the bits of each color with its probability.", steps: ["$-\\log_2 \\frac{1}{4} = 2$.", "$\\frac{1}{2} \\cdot 1 + \\frac{1}{4} \\cdot 2 + \\frac{1}{4} \\cdot 2 = 1.5$.", "$2 - 1.5 = 0.5$."], slips: [
      s([2, 1.666667, 0.333333], "[2, 5/3, 1/3]", "The first one is right. For the entropy, you took the plain mean. Weigh with the probabilities."),
      s([2, 5, 3], "[2, 5, 3]", "The first one is right. 5 is the sum of the bits, without weights."),
      s([4, 1.5, 0.5], "[4, 1.5, 0.5]", "The last two are right. $\\log_2 4$ is 2: halve twice."),
    ] },
  ],
  "practice/hard": [
    { id: "pb-pr-birthday", title: "The same weekday", ask: "Four people are born on a random weekday each. What is the probability that all four weekdays differ? And that at least two are the same? Two decimals are enough.", fields: [{ label: "All differ", answer: 0.349854 }, { label: "At least two the same", answer: 0.650146 }], by: "[7*6*5*4/7**4, 1-7*6*5*4/7**4]", hint: "The first one is free. How many days are left for the second?", steps: ["$\\frac{7}{7} \\cdot \\frac{6}{7} \\cdot \\frac{5}{7} \\cdot \\frac{4}{7} = \\frac{840}{2401} \\approx 0.35$.", "$1 - 0.35 = 0.65$. With four people, it is already likely."], slips: [
      s([0.428571, 0.571429], "[3/7, 4/7]", "You compared 4 people with 7 days. But every **pair** can match, and there are 6 pairs."),
      s([0.65, 0.35], "[0.65, 0.35]", "The two are swapped."),
      s([0.142857, 0.857143], "[1-6/7, 6/7]", "You added $\\frac{1}{7}$ for each of the 6 pairs. Matches can happen together, so this counts some twice."),
    ] },
    { id: "pb-pr-back", title: "From the posterior to the prior", ask: "A test finds 80% of the broken cups, and wrongly reports 10% of the good ones. Of the reported cups, half are really broken. How many percent of all cups are broken? Two decimals are enough.", fields: [{ label: "Broken, in %", answer: 11.111111 }], by: "[100*0.1/0.9]", hint: "Call the share x. The true alarms $0.8x$ and the false ones $0.1(1 - x)$ are equally many.", steps: ["$0.8x = 0.1(1 - x)$.", "$0.9x = 0.1$, so $x = \\frac{1}{9} \\approx 11.11\\%$."], slips: [
      s([50], "[50]", "Half of the **reported** cups are broken. Reported cups are a special selection."),
      s([12.5], "[12.5]", "You solved $0.8x = 0.1$. The 10% belong only to the good cups, so to $1 - x$."),
      s([10], "[10]", "10% is the rate of false alarms, and not the share of the broken cups."),
    ] },
    { id: "pb-pr-triangle", title: "The later cart", ask: "Two carts arrive independently, each evenly between 0 and 10 minutes. T is the time of the **later** one. What is P(T ≤ 6)? What is the density of T at 6? And P(T > 9)?", fields: [{ label: "P(T ≤ 6)", answer: 0.36 }, { label: "f(6)", answer: 0.12 }, { label: "P(T > 9)", answer: 0.19 }], by: "[0.36, 0.12, 0.19]", hint: "T ≤ t means that both carts are there by t. So $F(t) = \\left(\\frac{t}{10}\\right)^2$.", steps: ["$0.6 \\cdot 0.6 = 0.36$.", "$f(t) = F'(t) = \\frac{2t}{100}$, so $f(6) = 0.12$.", "$1 - 0.81 = 0.19$."], slips: [
      s([0.6, 0.1, 0.1], "[0.6, 0.1, 0.1]", "This holds for a single cart. Both have to be there."),
      s([0.84, 0.08, 0.01], "[0.84, 0.08, 0.01]", "This is the **earlier** cart. The later one needs both to have arrived."),
      s([0.36, 0.36, 0.19], "[0.36, 0.36, 0.19]", "The first and the last are right. F(6) is a probability. The density is its derivative."),
    ] },
    { id: "pb-pr-price", title: "The best price", ask: "At a price of x rupees, a guest buys with probability $1 - \\frac{x}{40}$. What is the expected income from one guest at 10 rupees? At which price is it highest? And how high is it there?", fields: [{ label: "Income at 10", answer: 7.5 }, { label: "Best price", answer: 20 }, { label: "Highest income", answer: 10 }], by: "[7.5, 20, 10]", hint: "The income is $x\\left(1 - \\frac{x}{40}\\right)$. Where is its slope 0?", steps: ["$10 \\cdot 0.75 = 7.5$.", "$1 - \\frac{2x}{40} = 0$, so $x = 20$.", "$20 \\cdot 0.5 = 10$ rupees."], slips: [
      s([7.5, 40, 0], "[7.5, 40, 0]", "The first one is right. At 40 rupees, nobody buys any more."),
      s([10, 20, 20], "[10, 20, 20]", "The best price is right. A guest doesn’t always buy, only with probability $1 - \\frac{x}{40}$. Multiply the price by it."),
      s([7.5, 10, 7.5], "[7.5, 10, 7.5]", "The first one is right. Try 15 rupees: the income still grows."),
    ] },
    { id: "pb-pr-portfolio", title: "Two stands, one risk", ask: "The gains of two stands both have σ = 30. Together, they have σ = 48. What is the covariance? What is the correlation? Three decimals are enough for the correlation.", fields: [{ label: "Covariance", answer: 252 }, { label: "Correlation", answer: 0.28 }], by: "[252, 0.28]", hint: "$48^2 = 30^2 + 30^2 + 2\\,\\text{Cov}$.", steps: ["$2304 = 1800 + 2\\,\\text{Cov}$, so $\\text{Cov} = 252$.", "$\\frac{252}{900} = 0.28$."], slips: [
      s([504, 0.56], "[504, 0.56]", "The covariance counts twice in the sum. Halve 504."),
      s([-6, -0.2], "[-6, -0.2]", "You compared the standard deviations. Square them first."),
      s([252, 8.4], "[252, 8.4]", "The covariance is right. Divide by **both** standard deviations."),
    ] },
    { id: "pb-pr-mle", title: "Two kinds of evenings", ask: "A game is won with probability p on normal evenings, and with 2p on Fridays. On a normal evening, 6 of 20 games were won. On a Friday, 12 of 20. What is the maximum likelihood estimate of p from the normal evening alone? From the Friday alone? And which p do both together suggest?", fields: [{ label: "Normal evening", answer: 0.3 }, { label: "Friday", answer: 0.3 }, { label: "Together", answer: 0.3 }], by: "[0.3, 0.3, 0.3]", hint: "On the Friday, the share estimates 2p.", steps: ["$\\frac{6}{20} = 0.3$.", "$2\\hat{p} = \\frac{12}{20} = 0.6$, so $\\hat{p} = 0.3$.", "Both have their highest point at 0.3, and so has their product."], slips: [
      s([0.3, 0.6, 0.45], "[0.3, 0.6, 0.45]", "The first one is right. On the Friday, 0.6 is the estimate of 2p."),
      s([0.3, 0.3, 0.45], "[0.3, 0.3, 0.45]", "The first two are right. $\\frac{18}{40}$ would treat both evenings alike. The product of two likelihoods with the top at 0.3 has its top there too."),
      s([0.3, 1.2, 0.75], "[0.3, 1.2, 0.75]", "The first one is right. You doubled instead of halving."),
    ] },
    { id: "pb-pr-sample", title: "How exact is a share?", ask: "Of n guests, the share who like a tea is an average of zeros and ones. Suppose p = 0.5. What is the standard deviation of the share for n = 100? And how many guests are needed until it is 0.01?", fields: [{ label: "σ for 100 guests", answer: 0.05 }, { label: "Guests for 0.01", answer: 2500 }], by: "[0.05, 2500]", hint: "One guest has $\\sigma = \\sqrt{0.5 \\cdot 0.5} = 0.5$.", steps: ["$\\frac{0.5}{\\sqrt{100}} = 0.05$.", "$\\frac{0.5}{\\sqrt{n}} = 0.01$, so $\\sqrt{n} = 50$ and $n = 2500$."], slips: [
      s([0.005, 50], "[0.005, 50]", "You divided by n. The spread falls only with the root of n."),
      s([0.05, 500], "[0.05, 500]", "The first one is right. Five times as exact needs 25 times as many guests."),
      s([5, 2500], "[5, 2500]", "The second one is right. 5 is the σ of the **number** of guests. For the share, divide by 100."),
    ] },
    { id: "pb-pr-bernoulli", title: "A mixture of coins", ask: "One coin shows heads with 0.2, the other with 0.8. You pick one at random and toss it twice. What is the probability of heads on the first toss? Of heads twice? And of a second heads, given a first one? Two decimals are enough.", fields: [{ label: "First heads", answer: 0.5 }, { label: "Heads twice", answer: 0.34 }, { label: "Second, given the first", answer: 0.68 }], by: "[0.5, 0.34, 0.68]", hint: "Split by coin. Given the coin, the two tosses are independent.", steps: ["$0.5 \\cdot 0.2 + 0.5 \\cdot 0.8 = 0.5$.", "$0.5 \\cdot 0.04 + 0.5 \\cdot 0.64 = 0.34$.", "$\\frac{0.34}{0.5} = 0.68$. The first heads tells you something about the coin."], slips: [
      s([0.5, 0.25, 0.5], "[0.5, 0.25, 0.5]", "The first one is right. The two tosses are independent only if you know the coin."),
      s([0.5, 0.68, 1.36], "[0.5, 0.68, 1.36]", "The first one is right. Weigh each coin with 0.5. A probability is never above 1."),
      s([0.5, 0.34, 0.34], "[0.5, 0.34, 0.34]", "The first two are right. For the condition, divide by the chance of a first heads."),
    ] },
  ],
  "practice/really-hard": [
    { id: "pb-pr-bayes", title: "Naive Bayes", ask: "40% of all mails are spam. “Free” is in 50% of the spam and 10% of the good mails, “click” in 40% and 5%. Suppose the words are independent inside each class. A mail contains both. What is the score of spam, prior times likelihoods? The score of good? And the probability of spam? Three decimals are enough.", fields: [{ label: "Score of spam", answer: 0.08 }, { label: "Score of good", answer: 0.003 }, { label: "P(spam)", answer: 0.963855 }], by: "[0.08, 0.003, 0.08/0.083]", hint: "$0.4 \\cdot P(\\text{free} \\mid \\text{spam}) \\cdot P(\\text{click} \\mid \\text{spam})$.", steps: ["Spam: $0.4 \\cdot 0.5 \\cdot 0.4 = 0.08$.", "Good: $0.6 \\cdot 0.1 \\cdot 0.05 = 0.003$.", "$\\frac{0.08}{0.083} \\approx 0.964$."], slips: [
      s([0.2, 0.005, 0.97561], "[0.2, 0.005, 0.2/0.205]", "You left out the prior: 0.4 for spam and 0.6 for good mails."),
      s([0.08, 0.003, 0.08], "[0.08, 0.003, 0.08]", "The scores are right. They don’t add up to 1 yet. Divide by their sum."),
      s([0.36, 0.09, 0.8], "[0.36, 0.09, 0.8]", "Multiply the probabilities of the two words. Don’t add them."),
    ] },
    { id: "pb-pr-softmax", title: "Three classes", ask: "A model gives a picture the scores cat 2, dog 1, bird 0. Softmax turns each score s into $\\frac{e^s}{\\sum e^s}$. What is the probability of cat? The picture shows a dog. What is the loss, $-\\ln p$ of the truth? Two decimals are enough.", fields: [{ label: "P(cat)", answer: 0.665241 }, { label: "Loss for dog", answer: 1.407606 }], by: "[math.exp(2)/(math.exp(2)+math.exp(1)+1), -math.log(math.exp(1)/(math.exp(2)+math.exp(1)+1))]", hint: "$e^2 \\approx 7.389$, $e^1 \\approx 2.718$, $e^0 = 1$.", steps: ["The sum is 11.107.", "Cat: $\\frac{7.389}{11.107} \\approx 0.67$.", "Dog: $\\frac{2.718}{11.107} \\approx 0.245$, and $-\\ln 0.245 \\approx 1.41$."], slips: [
      s([0.666667, 1.098612], "[2/3, -math.log(1/3)]", "You divided the scores themselves. Put them into the exponent first. The first number is close only by chance."),
      s([0.6652, 0.4076], "[0.6652, 0.4076]", "The first one is right. 0.41 would be the loss if it were a cat."),
      s([0.6652, 0.2447], "[0.6652, 0.2447]", "The first one is right. 0.24 is the probability of dog. The loss is its negative logarithm."),
    ] },
    { id: "pb-pr-logloss", title: "A yes-or-no loss", ask: "A model says how likely a customer leaves. Three customers: said 0.8 and left, said 0.4 and stayed, said 0.1 and left. What is the loss of each one, with ln? Another model says 0.3 for the third customer. What is its loss there? Two decimals are enough.", fields: [{ label: "Customer 1", answer: 0.223144 }, { label: "Customer 2", answer: 0.510826 }, { label: "Customer 3", answer: 2.302585 }, { label: "Third with 0.3", answer: 1.203973 }], by: "[-math.log(0.8), -math.log(0.6), -math.log(0.1), -math.log(0.3)]", hint: "For the one who stayed, the truth got $1 - 0.4$.", steps: ["$-\\ln 0.8 \\approx 0.22$.", "$-\\ln 0.6 \\approx 0.51$.", "$-\\ln 0.1 \\approx 2.30$: sure, and wrong.", "$-\\ln 0.3 \\approx 1.20$, much less."], slips: [
      s([0.223144, 0.916291, 2.302585, 1.203973], "[-math.log(0.8), -math.log(0.4), -math.log(0.1), -math.log(0.3)]", "All but the second are right. That customer stayed, and the model gave 0.6 to staying."),
      s([0.2, 0.4, 0.9, 0.7], "[0.2, 0.4, 0.9, 0.7]", "This is the distance from the truth. The loss is the negative logarithm."),
      s([1.609438, 0.510826, 0.105361, 0.356675], "[-math.log(0.2), -math.log(0.6), -math.log(0.9), -math.log(0.7)]", "Customers 1 and 3 left. So take the probability of leaving."),
    ] },
    { id: "pb-pr-dropout", title: "Dropout", ask: "During training, dropout switches each of 100 neurons off with probability 0.2, independently. How many stay on, on average? With which standard deviation? The outputs of those left are divided by a number, so that the expected sum stays the same. By which number?", fields: [{ label: "Neurons on", answer: 80 }, { label: "σ", answer: 4 }, { label: "Divide by", answer: 0.8 }], by: "[80, 4, 0.8]", hint: "The number of neurons that stay on is binomial with p = 0.8.", steps: ["$100 \\cdot 0.8 = 80$.", "$\\sqrt{100 \\cdot 0.8 \\cdot 0.2} = 4$.", "On average, 0.8 of the sum is left. Dividing by 0.8 brings it back."], slips: [
      s([20, 4, 0.2], "[20, 4, 0.2]", "The σ is right. 20 is the number of neurons that are switched **off**."),
      s([80, 16, 0.8], "[80, 16, 0.8]", "The first and the last are right. 16 is the variance."),
      s([80, 4, 1.25], "[80, 4, 1.25]", "The first two are right. Multiplying by 1.25 would be the same as dividing by 0.8. Dividing by 1.25 would make the sum even smaller."),
    ] },
    { id: "pb-pr-batch", title: "The noise of a batch", ask: "The slope for a single example has the mean 2 and the standard deviation 6. Mini-batches use the average of 9 independent examples. What are the expected value and the standard deviation of this average? How many examples are needed for a standard deviation of 0.5?", fields: [{ label: "Expected value", answer: 2 }, { label: "σ of the average", answer: 2 }, { label: "Examples for 0.5", answer: 144 }], by: "[2, 2, 144]", hint: "$\\frac{\\sigma}{\\sqrt{n}}$.", steps: ["The average is right on average: 2.", "$\\frac{6}{\\sqrt{9}} = 2$.", "$\\sqrt{n} = \\frac{6}{0.5} = 12$, so $n = 144$."], slips: [
      s([2, 0.6667, 12], "[2, 0.6667, 12]", "The first one is right. Divide by the root of n, and square at the end."),
      s([18, 18, 144], "[18, 18, 144]", "The last one is right. This is the **sum** of 9 examples. The batch takes the average."),
      s([2, 2, 36], "[2, 2, 36]", "The first two are right. A quarter of the spread needs 16 times the examples: $9 \\cdot 16$."),
    ] },
    { id: "pb-pr-lm", title: "A language model", ask: "A language model reads “hot tea please” and gives the right next words the probabilities $\\frac{1}{2}$, $\\frac{1}{8}$ and $\\frac{1}{4}$. What is the cross-entropy per word in bits, so the mean of $-\\log_2 p$? What is the perplexity, 2 to this power? And how probable is the whole sentence? Three decimals are enough.", fields: [{ label: "Bits per word", answer: 2 }, { label: "Perplexity", answer: 4 }, { label: "Whole sentence", answer: 0.015625 }], by: "[2, 4, 1/64]", hint: "The three surprises are whole numbers.", steps: ["$\\frac{1 + 3 + 2}{3} = 2$ bits.", "$2^2 = 4$: as unsure as with four equal words.", "$\\frac{1}{2} \\cdot \\frac{1}{8} \\cdot \\frac{1}{4} = \\frac{1}{64} \\approx 0.016$."], slips: [
      s([6, 64, 0.0156], "[6, 64, 0.0156]", "The last one is right. 6 bits is the sum. Divide by the three words."),
      s([2, 4, 0.2917], "[2, 4, 0.2917]", "The first two are right. For the whole sentence, multiply the probabilities. You took their mean."),
      s([1.7776, 3.4286, 0.0156], "[1.7776, 3.4286, 0.0156]", "The last one is right. You averaged the probabilities first. Take the logarithm of each word, and then the mean."),
    ] },
    { id: "pb-pr-gain", title: "A question for the tree", ask: "Of 8 guests, 4 came back and 4 didn’t. What is the entropy? A decision tree asks “Paid by card?”. Four said yes, and 3 of them came back. Four said no, and 1 came back. What is the mean entropy of the two groups? And how many bits has the question gained? Two decimals are enough.", fields: [{ label: "Entropy before", answer: 1 }, { label: "Mean entropy after", answer: 0.8113 }, { label: "Gain", answer: 0.1887 }], by: "[1, 0.8113, 0.1887]", hint: "Both groups are split 3 to 1. The entropy of $\\left(\\frac{3}{4}, \\frac{1}{4}\\right)$ is about 0.81.", steps: ["Half and half: 1 bit.", "Each group: $\\frac{3}{4} \\cdot 0.415 + \\frac{1}{4} \\cdot 2 \\approx 0.81$, and so is their mean.", "$1 - 0.81 = 0.19$ bits. The tree chooses the question with the largest gain."], slips: [
      s([1, 1.6226, -0.6226], "[1, 1.6226, -0.6226]", "The first one is right. You added the two groups. Each one holds half of the guests, so take the mean."),
      s([1, 0.8113, 0.8113], "[1, 0.8113, 0.8113]", "The first two are right. The gain is what has disappeared: before minus after."),
      s([0.5, 0.75, -0.25], "[0.5, 0.75, -0.25]", "These are shares, and not entropies. Use $-\\sum p \\log_2 p$."),
    ] },
    { id: "pb-pr-threshold", title: "When is a call worth it?", ask: "A model gives the probability p that a customer leaves. A call costs 20 rupees. If the customer would have left, the call saves 100 rupees. From which p on is a call worth it on average? What is the expected gain at p = 0.5?", fields: [{ label: "p from", answer: 0.2 }, { label: "Gain at p = 0.5", answer: 30 }], by: "[0.2, 30]", hint: "Expected gain: $100p - 20$.", steps: ["$100p - 20 = 0$, so $p = 0.2$.", "$50 - 20 = 30$ rupees.", "The best threshold comes from the costs. It isn’t always 0.5."], slips: [
      s([0.5, 30], "[0.5, 30]", "The gain is right. At which p is it 0?"),
      s([0.2, 50], "[0.2, 50]", "The first one is right. The call costs 20 rupees in any case."),
      s([0.25, 30], "[0.25, 30]", "The second one is right. You compared 20 with 80. The 100 rupees are saved with probability p, and the 20 are always paid."),
    ] },
  ],
  "deep-practice/moderate": [
    { id: "pb-dp-zero", title: "No mail tonight", ask: "You get 1.5 mails per hour on average (Poisson). What is the probability of no mail in one hour? In two hours? Two decimals are enough.", fields: [{ label: "One hour", answer: 0.22313 }, { label: "Two hours", answer: 0.049787 }], by: "[math.exp(-1.5), math.exp(-3)]", hint: "For two hours, λ is 3.", steps: ["$e^{-1.5} \\approx 0.22$.", "$e^{-3} \\approx 0.05$, which is $0.22 \\cdot 0.22$."], slips: [
      s([0.2231, 0.4463], "[0.2231, 0.4463]", "The first one is right. A longer time without mail is less likely, and not more."),
      s([0.2231, 0.1116], "[0.2231, 0.1116]", "The first one is right. You halved. Two empty hours in a row: multiply."),
      s([0.7769, 0.9502], "[0.7769, 0.9502]", "These are the chances of at least one mail."),
    ] },
    { id: "pb-dp-two", title: "Two or more", ask: "A page has 1 typo on average (Poisson). What is the probability of exactly one? Of two or more? Two decimals are enough.", fields: [{ label: "Exactly one", answer: 0.367879 }, { label: "Two or more", answer: 0.264241 }], by: "[math.exp(-1), 1-2*math.exp(-1)]", hint: "Two or more is everything but 0 and 1.", steps: ["$\\frac{1 \\cdot e^{-1}}{1} \\approx 0.37$.", "$1 - 0.368 - 0.368 \\approx 0.26$."], slips: [
      s([0.3679, 0.6321], "[0.3679, 0.6321]", "The first one is right. For the second, take away the pages with **one** typo too."),
      s([1, 0], "[1, 0]", "1 is only the average."),
      s([0.3679, 0.1839], "[0.3679, 0.1839]", "The first one is right. 0.18 is exactly two. There can be more."),
    ] },
    { id: "pb-dp-wait", title: "At the counter", ask: "The wait at the counter is exponential with a mean of 4 minutes. What is λ per minute? What is the probability of more than 8 minutes? Two decimals are enough.", fields: [{ label: "λ", answer: 0.25 }, { label: "More than 8 minutes", answer: 0.135335 }], by: "[0.25, math.exp(-2)]", hint: "λ is the reciprocal of the mean.", steps: ["$\\frac{1}{4} = 0.25$.", "$e^{-0.25 \\cdot 8} = e^{-2} \\approx 0.14$."], slips: [
      s([4, 0], "[4, math.exp(-32)]", "4 is the mean wait. The rate is its reciprocal."),
      s([0.25, 0.8647], "[0.25, 0.8647]", "The first one is right. 0.86 is the chance of 8 minutes or less."),
      s([0.25, 0.25], "[0.25, 0.25]", "The first one is right. For a probability, put the rate into $e^{-\\lambda t}$."),
    ] },
    { id: "pb-dp-update", title: "After five tasters", ask: "The prior is Beta(3, 1). Of 5 tasters, 2 like the tea. What are α and β of the posterior? And its mean? Two decimals are enough.", fields: [{ label: "α", answer: 5 }, { label: "β", answer: 4 }, { label: "Mean", answer: 0.555556 }], by: "[5, 4, 5/9]", hint: "Likes go to α, the others to β.", steps: ["$3 + 2 = 5$ and $1 + 3 = 4$.", "$\\frac{5}{9} \\approx 0.56$."], slips: [
      s([5, 6, 0.454545], "[5, 6, 5/11]", "Only the 3 tasters who didn’t like it go to β."),
      s([2, 3, 0.4], "[2, 3, 0.4]", "This is the data alone. Add the counts of the prior."),
      s([5, 4, 0.571429], "[5, 4, 4/7]", "α and β are right. $\\frac{4}{7}$ is the top of the curve. The mean is $\\frac{\\alpha}{\\alpha + \\beta}$."),
    ] },
    { id: "pb-dp-three", title: "Three hypotheses", ask: "A tea has a quality of 0.2, 0.5 or 0.8, each equally likely. That is the chance that a guest likes it. One guest likes it. What are the posteriors of 0.2 and of 0.8? Two decimals are enough.", fields: [{ label: "0.2", answer: 0.133333 }, { label: "0.8", answer: 0.533333 }], by: "[2/15, 8/15]", hint: "The equal prior falls away. Divide each likelihood by the sum of all three.", steps: ["The sum: $0.2 + 0.5 + 0.8 = 1.5$.", "$\\frac{0.2}{1.5} \\approx 0.13$ and $\\frac{0.8}{1.5} \\approx 0.53$."], slips: [
      s([0.2, 0.8], "[0.2, 0.8]", "These are the likelihoods. They don’t add up to 1 yet."),
      s([0.333333, 0.333333], "[1/3, 1/3]", "This is the prior. The guest has changed the belief."),
      s([0.066667, 0.266667], "[2/30, 8/30]", "You halved once too often. The three posteriors must add up to 1."),
    ] },
    { id: "pb-dp-weather", title: "A chain with sun", ask: "After sun, sun follows with 0.7. After rain, sun follows with 0.4. Today the sun shines. What is the probability of sun in two days? And the long-run share of sunny days? Two decimals are enough.", fields: [{ label: "In two days", answer: 0.61 }, { label: "Long run", answer: 0.571429 }], by: "[0.61, 4/7]", hint: "Two days: through sun, or through rain. Long run: $0.3s = 0.4(1 - s)$.", steps: ["$0.7 \\cdot 0.7 + 0.3 \\cdot 0.4 = 0.49 + 0.12 = 0.61$.", "$0.7s = 0.4$, so $s = \\frac{4}{7} \\approx 0.57$."], slips: [
      s([0.49, 0.571429], "[0.49, 4/7]", "The second one is right. A rainy day in between is possible too."),
      s([0.61, 0.55], "[0.61, 0.55]", "The first one is right. 0.55 is the plain mean of 0.7 and 0.4. The two states aren’t equally frequent."),
      s([0.61, 0.7], "[0.61, 0.7]", "The first one is right. 0.7 holds only after a sunny day."),
    ] },
    { id: "pb-dp-column", title: "A missing column", ask: "A chain has the states A, B and C. From A, a walker goes to B with 0.2 and to C with 0.5. From B, always to C. From C, to A with 0.9, otherwise it stays. What is the entry for A to A? For B to B? And for C to C?", fields: [{ label: "A to A", answer: 0.3 }, { label: "B to B", answer: 0 }, { label: "C to C", answer: 0.1 }], by: "[0.3, 0, 0.1]", hint: "Each column adds up to 1.", steps: ["$1 - 0.2 - 0.5 = 0.3$.", "From B, everything goes to C, so 0.", "$1 - 0.9 = 0.1$."], slips: [
      s([0.7, 0, 0.1], "[0.7, 0, 0.1]", "The last two are right. 0.7 is the chance of leaving A."),
      s([0.3, 1, 0.1], "[0.3, 1, 0.1]", "The first and the last are right. B sends everything to C, so nothing stays."),
      s([0.1, 0.8, -0.5], "[0.1, 0.8, -0.5]", "You made the rows add up to 1. Here, a column holds the ways out of one state."),
    ] },
    { id: "pb-dp-steps", title: "Forward and back", ask: "A walker takes 4 steps, each +1 or −1 with 0.5. What is the probability of being back at the start? And of being at +4? Two decimals are enough.", fields: [{ label: "Back at 0", answer: 0.375 }, { label: "At +4", answer: 0.0625 }], by: "[6/16, 1/16]", hint: "Back at 0 needs two steps in each direction.", steps: ["There are $2^4 = 16$ ways, and $\\binom{4}{2} = 6$ of them end at 0: 0.375.", "Only one way leads to +4: $\\frac{1}{16} \\approx 0.06$."], slips: [
      s([1, 0.0625], "[1, 1/16]", "The second one is right. 0 is the expected place, but the walker often ends somewhere else."),
      s([0.2, 0.2], "[0.2, 0.2]", "The walker can end at −4, −2, 0, 2 or 4, but these five places aren’t equally likely."),
      s([0.0625, 0.0625], "[1/16, 1/16]", "The second one is right. Many different ways lead back to 0. Count them."),
    ] },
  ],
  "deep-practice/hard": [
    { id: "pb-dp-thin", title: "Only some of them buy", ask: "Guests come as a Poisson count with 10 per hour, and each one buys cake with probability 0.3, independently. The cake buyers are a Poisson count again. What is its λ? What is the probability that no cake is sold in an hour? Two decimals are enough. And how many minutes pass between two cakes on average?", fields: [{ label: "λ of the cakes", answer: 3 }, { label: "No cake", answer: 0.049787 }, { label: "Minutes between two", answer: 20 }], by: "[3, math.exp(-3), 20]", hint: "On average, three of ten guests buy cake.", steps: ["$10 \\cdot 0.3 = 3$.", "$e^{-3} \\approx 0.05$.", "$\\frac{60}{3} = 20$ minutes."], slips: [
      s([3, 0.028248, 20], "[3, 0.7**10, 20]", "$0.7^{10}$ would be right for exactly 10 guests. Their number is random too."),
      s([10, 0.000045, 6], "[10, math.exp(-10), 6]", "This counts all guests. Only 30% buy cake."),
      s([3, 0.0498, 0.3333], "[3, 0.0498, 0.3333]", "The first two are right. $\\frac{1}{3}$ is in hours."),
    ] },
    { id: "pb-dp-first", title: "The first of two", ask: "Two helpers serve, one with 6 guests per hour, the other with 4, both with exponential times. The time until the **first** of them is free is exponential too, and its rate is the sum. How many minutes does it take on average? What is the probability that it takes longer than 12 minutes? Two decimals are enough.", fields: [{ label: "Mean, in minutes", answer: 6 }, { label: "Longer than 12 minutes", answer: 0.135335 }], by: "[6, math.exp(-2)]", hint: "The rate is 10 per hour.", steps: ["$\\frac{60}{10} = 6$ minutes.", "12 minutes are 0.2 hours: $e^{-10 \\cdot 0.2} = e^{-2} \\approx 0.14$."], slips: [
      s([12.5, 0.382893], "[12.5, math.exp(-0.96)]", "This is the mean of the two mean times. The first of two is faster than each of them alone."),
      s([6, 0.8647], "[6, 0.8647]", "The first one is right. 0.86 is the chance that it takes 12 minutes or less."),
      s([25, 0.6188], "[25, 0.6188]", "You added the mean times. The **rates** add up."),
    ] },
    { id: "pb-dp-mlerate", title: "A rate from waits", ask: "Five waits were 2, 3, 1, 6 and 8 minutes. For the exponential distribution, the likelihood is $L(\\lambda) = \\lambda^5 e^{-20\\lambda}$. What is the maximum likelihood estimate? With it, what is the probability of a wait above 8 minutes? Two decimals are enough.", fields: [{ label: "λ̂", answer: 0.25 }, { label: "Above 8 minutes", answer: 0.135335 }], by: "[0.25, math.exp(-2)]", hint: "Set the derivative of $5\\ln\\lambda - 20\\lambda$ to 0.", steps: ["$\\frac{5}{\\lambda} - 20 = 0$, so $\\hat{\\lambda} = 0.25$, one divided by the mean wait.", "$e^{-0.25 \\cdot 8} \\approx 0.14$."], slips: [
      s([4, 0], "[4, math.exp(-32)]", "4 minutes is the mean wait. The rate is its reciprocal."),
      s([0.25, 0], "[0.25, 0]", "The first one is right. Nobody has waited longer than 8 minutes so far, but it is possible."),
      s([0.05, 0.67032], "[0.05, math.exp(-0.4)]", "You divided 1 by the sum. There were 5 waits: $\\frac{5}{20}$."),
    ] },
    { id: "pb-dp-mapback", title: "How strong was the prior?", ask: "Someone has the prior Beta(a, a), sees 8 likes of 10, and gets the MAP estimate 0.7. What is a? What would the mean of the posterior be? Two decimals are enough.", fields: [{ label: "a", answer: 3.5 }, { label: "Mean of the posterior", answer: 0.676471 }], by: "[3.5, 11.5/17]", hint: "MAP: $\\frac{a + 8 - 1}{2a + 10 - 2} = 0.7$.", steps: ["$a + 7 = 0.7(2a + 8) = 1.4a + 5.6$.", "$0.4a = 1.4$, so $a = 3.5$.", "$\\frac{3.5 + 8}{7 + 10} = \\frac{11.5}{17} \\approx 0.68$."], slips: [
      s([5, 0.65], "[5, 13/20]", "With Beta(5, 5), the MAP estimate would be $\\frac{12}{18} \\approx 0.67$. The prior is weaker than that."),
      s([1, 0.75], "[1, 0.75]", "With Beta(1, 1), the MAP estimate would be 0.8."),
      s([2.5, 0.7], "[2.5, 0.7]", "You used the formula of the mean. For MAP, take 1 away above and 2 below."),
    ] },
    { id: "pb-dp-evidence", title: "Which model does the data prefer?", ask: "Model 1 says p = 0.5. Model 2 says that every p between 0 and 1 is equally likely. Someone sees 3 heads in 3 tosses. What is the probability of this data under model 1? Under model 2, so $\\int_0^1 p^3 \\, dp$? And the posterior of model 2, if both were equally likely before? Three decimals are enough.", fields: [{ label: "Model 1", answer: 0.125 }, { label: "Model 2", answer: 0.25 }, { label: "Posterior of model 2", answer: 0.666667 }], by: "[0.125, 0.25, 2/3]", hint: "Compare the two probabilities of the data.", steps: ["$0.5^3 = 0.125$.", "$\\frac{1}{4} = 0.25$.", "$\\frac{0.25}{0.375} \\approx 0.667$."], slips: [
      s([0.125, 0.125, 0.5], "[0.125, 0.125, 0.5]", "The first one is right. For model 2, take the mean over all p, and not the value for the mean p."),
      s([0.125, 1, 0.8889], "[0.125, 1, 0.8889]", "The first one is right. You used the best p, 1. Model 2 spreads its belief over all p."),
      s([0.125, 0.25, 2], "[0.125, 0.25, 2]", "The first two are right. 2 is the ratio of the two. Divide by the sum instead."),
    ] },
    { id: "pb-dp-return", title: "From the long run to the matrix", ask: "A stand is open or closed, day by day. In the long run, it is open on 75% of the days. After a closed day, it is open again with 0.6. What is the probability that it closes after an open day? And that three days in a row are open, starting in the long run? Two decimals are enough.", fields: [{ label: "Closes after open", answer: 0.2 }, { label: "Three open days", answer: 0.48 }], by: "[0.2, 0.48]", hint: "Balance: $0.75 \\cdot x = 0.25 \\cdot 0.6$.", steps: ["$0.75x = 0.15$, so $x = 0.2$.", "$0.75 \\cdot 0.8 \\cdot 0.8 = 0.48$."], slips: [
      s([0.25, 0.4219], "[0.25, 0.4219]", "0.25 is the share of the closed days. The days depend on each other here."),
      s([0.4, 0.27], "[0.4, 0.27]", "0.4 is the chance of staying closed."),
      s([0.2, 0.64], "[0.2, 0.64]", "The first one is right. The first of the three days has to be open too: multiply by 0.75."),
    ] },
    { id: "pb-dp-ruin", title: "Until 0 or 4", ask: "A player has 1 coin and plays a fair game for one coin at a time, until 0 or 4 coins. Call $w_k$ the chance of ending with 4 if you have k coins. $w_0 = 0$, $w_4 = 1$, and $w_k$ is the mean of its two neighbors. What are $w_1$, $w_2$ and $w_3$?", fields: [{ label: "w₁", answer: 0.25 }, { label: "w₂", answer: 0.5 }, { label: "w₃", answer: 0.75 }], by: "[0.25, 0.5, 0.75]", hint: "Which row of numbers has the property that each one is the mean of its neighbors?", steps: ["A straight line has this property.", "From 0 to 1 in four equal steps: 0.25, 0.5, 0.75.", "With 1 of 4 coins, you win in a quarter of the cases."], slips: [
      s([0.5, 0.5, 0.5], "[0.5, 0.5, 0.5]", "Each single game is fair. But with one coin, a single loss ends everything."),
      s([0.125, 0.25, 0.5], "[0.125, 0.25, 0.5]", "$\\frac{1}{8}$ is the chance of three wins in a row. You can also lose in between and still get there."),
      s([0.75, 0.5, 0.25], "[0.75, 0.5, 0.25]", "This is the chance of ending with 0."),
    ] },
    { id: "pb-dp-lazy", title: "A walk that may rest", ask: "Each step is +1, 0 or −1 with the probabilities 0.25, 0.5 and 0.25. What is the variance of one step? The standard deviation after 50 steps? And after how many steps is it 10?", fields: [{ label: "Variance of a step", answer: 0.5 }, { label: "σ after 50", answer: 5 }, { label: "Steps for σ = 10", answer: 200 }], by: "[0.5, 5, 200]", hint: "$E(S) = 0$, so the variance is $E(S^2)$.", steps: ["$0.25 + 0 + 0.25 = 0.5$.", "$\\sqrt{50 \\cdot 0.5} = 5$.", "$0.5n = 100$, so $n = 200$."], slips: [
      s([1, 7.0711, 100], "[1, 7.0711, 100]", "This is the walk without a rest. In half of the steps, nothing happens."),
      s([0.5, 25, 20], "[0.5, 25, 20]", "The first one is right. 25 is the variance after 50 steps. Take the root."),
      s([0.666667, 5.7735, 150], "[2/3, 5.7735, 150]", "The three steps aren’t equally likely."),
    ] },
  ],
  "deep-practice/really-hard": [
    { id: "pb-dp-smooth", title: "A chatbot that never saw a word", ask: "A model has seen the word “tea” 1,000 times. After it came “cup” 600 times, “time” 400 times, and “dragon” never. The vocabulary holds 1,000 words. With add-one smoothing, what is P(cup | tea)? How many bits would “tea dragon” cost, $-\\log_2 p$? And without smoothing, what is P(dragon | tea)? Two decimals are enough.", fields: [{ label: "P(cup | tea)", answer: 0.3005 }, { label: "Bits for “dragon”", answer: 10.965784 }, { label: "Unsmoothed", answer: 0 }], by: "[601/2000, math.log2(2000), 0]", hint: "Below the line stands 1,000 + one for each word of the vocabulary.", steps: ["$\\frac{601}{2000} \\approx 0.30$.", "$\\frac{1}{2000}$, so $\\log_2 2000 \\approx 10.97$ bits.", "$\\frac{0}{1000} = 0$: infinitely many bits."], slips: [
      s([0.6004, 9.967226, 0], "[601/1001, math.log2(1001), 0]", "The last one is right. Each of the 1,000 words gets one imagined case, so add 1,000 below the line."),
      s([0.6, 10.9658, 0], "[0.6, 10.9658, 0]", "The last two are right. 0.6 is the unsmoothed share."),
      s([0.3005, 0.0005, 0], "[0.3005, 0.0005, 0]", "The first and the last are right. $\\frac{1}{2000}$ is the probability. Take its negative logarithm."),
    ] },
    { id: "pb-dp-thompson", title: "Which picture to show?", ask: "A page tests two pictures. A was clicked 3 times in 10, B 0 times in 1. Both start with Beta(1, 1). What are the means of the posteriors? A plain share would never show B again. The density of the belief about B is $2(1 - p)$. What is the probability that B is clicked in more than half of the cases, so P(p > 0.5)? Two decimals are enough.", fields: [{ label: "Mean of A", answer: 0.333333 }, { label: "Mean of B", answer: 0.333333 }, { label: "P(p > 0.5) for B", answer: 0.25 }], by: "[4/12, 1/3, 0.25]", hint: "Add one click and one non-click to each.", steps: ["A: Beta(4, 8), $\\frac{4}{12} \\approx 0.33$.", "B: Beta(1, 2), $\\frac{1}{3} \\approx 0.33$, the same.", "The triangle from 0.5 to 1 has the width 0.5 and the height 1: $\\frac{0.5 \\cdot 1}{2} = 0.25$. B may still be the better one, so it is worth another try."], slips: [
      s([0.3, 0, 0], "[0.3, 0, 0]", "These are the plain shares. One guest without a click proves nothing."),
      s([0.333333, 0.333333, 0.5], "[4/12, 1/3, 0.5]", "The two means are right. The density falls from 2 to 0, so less than half of the area lies on the right."),
      s([0.25, 0, 0.25], "[3/12, 0, 0.25]", "The last one is right. One imagined click is also added above the line."),
    ] },
    { id: "pb-dp-weight", title: "L2 regularization", ask: "A model without an intercept, $\\hat{y} = wx$, is trained on $\\sum x_i y_i = 20$ and $\\sum x_i^2 = 8$. The MAP estimate with a normal prior around 0 is $w = \\frac{\\sum xy}{\\sum x^2 + \\lambda}$. What is w for λ = 0? For λ = 2? Now there are ten times as many data, with sums ten times as large. What is w for λ = 2? Two decimals are enough.", fields: [{ label: "λ = 0", answer: 2.5 }, { label: "λ = 2", answer: 2 }, { label: "Ten times the data", answer: 2.439024 }], by: "[2.5, 2, 200/82]", hint: "Only the data grows. λ stays.", steps: ["$\\frac{20}{8} = 2.5$.", "$\\frac{20}{10} = 2$.", "$\\frac{200}{82} \\approx 2.44$. With much data, the prior has hardly anything to say."], slips: [
      s([2.5, 2, 2], "[2.5, 2, 2]", "The first two are right. λ doesn’t grow with the data: $80 + 2$."),
      s([2.5, 0.5, 0.5], "[2.5, 0.5, 0.5]", "The first one is right. λ stands below the line, and isn’t subtracted from w."),
      s([0.4, 0.5, 0.41], "[0.4, 0.5, 0.41]", "You turned the fraction around."),
    ] },
    { id: "pb-dp-lasso", title: "A prior with a peak", ask: "A Laplace prior leads to L1 regularization. For one weight, the MAP estimate then minimizes $\\frac{1}{2}(w - a)^2 + \\lambda |w|$. The solution moves a toward 0 by λ, and stops at 0. With λ = 1, what is w for a = 3? For a = 0.6? And for a = −2?", fields: [{ label: "a = 3", answer: 2 }, { label: "a = 0.6", answer: 0 }, { label: "a = −2", answer: -1 }], by: "[2, 0, -1]", hint: "One step of length 1 toward 0. Can it go past 0?", steps: ["$3 - 1 = 2$.", "0.6 is closer to 0 than 1, so it stops at 0. The weight is switched off.", "From −2, one step toward 0: −1."], slips: [
      s([2, -0.4, -3], "[2, -0.4, -3]", "The first one is right. The movement goes toward 0 and stops there."),
      s([1.5, 0.3, -1], "[1.5, 0.3, -1]", "Halving belongs to L2. L1 takes away a fixed amount."),
      s([2, 0, -3], "[2, 0, -3]", "The first two are right. Toward 0 means up, if you start below it."),
    ] },
    { id: "pb-dp-mcmc", title: "Metropolis", ask: "Metropolis sampling builds a chain that visits each state in proportion to its weight. From each state, it suggests one of the two others with equal chances, and accepts it with $\\min\\left(1, \\frac{\\text{new weight}}{\\text{old weight}}\\right)$. The weights: A 4, B 1, C 5. With which probability is a move from A to B accepted? From B to C? And which share of the time does the chain spend at C in the long run?", fields: [{ label: "A to B", answer: 0.25 }, { label: "B to C", answer: 1 }, { label: "Share of C", answer: 0.5 }], by: "[0.25, 1, 0.5]", hint: "Going up is always accepted. Going down only sometimes.", steps: ["$\\frac{1}{4} = 0.25$.", "$\\frac{5}{1}$ is above 1, so it is always accepted: 1.", "$\\frac{5}{4 + 1 + 5} = 0.5$."], slips: [
      s([4, 0.2, 0.5], "[4, 0.2, 0.5]", "The last one is right. The new weight stands above the line. And a probability is never above 1."),
      s([0.25, 5, 0.5], "[0.25, 5, 0.5]", "The first and the last are right. The minimum keeps the number at 1."),
      s([0.25, 1, 0.333333], "[0.25, 1, 1/3]", "The first two are right. The chain visits the states in proportion to their weights."),
    ] },
    { id: "pb-dp-pagerank", title: "A surfer who gets bored", ask: "Two pages: A links to B, and B links to itself only. A surfer follows a link with 0.8, and jumps to a random one of the two pages with 0.2. What is the probability to go from A to A? From B to A? And the long-run share of A?", fields: [{ label: "A to A", answer: 0.1 }, { label: "B to A", answer: 0.1 }, { label: "Share of A", answer: 0.1 }], by: "[0.1, 0.1, 0.1]", hint: "A random jump lands at A with $0.2 \\cdot 0.5$.", steps: ["No link leads to A, so only the jump: $0.2 \\cdot 0.5 = 0.1$.", "The same from B: 0.1.", "From everywhere, A is reached with 0.1, so its share is 0.1. Without the jumps, it would be 0."], slips: [
      s([0, 0, 0], "[0, 0, 0]", "This is the surfer who never jumps. With 0.2, any page can come next."),
      s([0.2, 0.2, 0.2], "[0.2, 0.2, 0.2]", "The jump lands at A only in half of the cases."),
      s([0.1, 0.1, 0.5], "[0.1, 0.1, 0.5]", "The first two are right. Both pages exist, but the links favor B."),
    ] },
    { id: "pb-dp-diffusion", title: "Noise, step by step", ask: "A diffusion model destroys a picture in small steps: $x_{\\text{new}} = 0.6 \\cdot x + 0.8 \\cdot \\varepsilon$, where ε is independent noise with mean 0 and variance 1. A pixel has the value 5. What is its expected value after one step? After two steps? And its variance after two steps? Three decimals are enough.", fields: [{ label: "Mean after 1", answer: 3 }, { label: "Mean after 2", answer: 1.8 }, { label: "Variance after 2", answer: 0.8704 }], by: "[3, 1.8, 0.64*0.36+0.64]", hint: "After one step, the variance is $0.8^2 = 0.64$. What does the factor 0.6 do to it?", steps: ["$0.6 \\cdot 5 = 3$.", "$0.6 \\cdot 3 = 1.8$.", "$0.36 \\cdot 0.64 + 0.64 = 0.8704 \\approx 0.870$. After many steps, the mean is 0 and the variance 1: pure noise."], slips: [
      s([3, 1.8, 1.28], "[3, 1.8, 1.28]", "The means are right. The old noise is also multiplied by 0.6, so its variance by 0.36."),
      s([3.8, 3.08, 0.8704], "[3.8, 3.08, 0.8704]", "The variance is right. The noise has the mean 0, so it adds nothing to the expected value."),
      s([3, 1.8, 1.024], "[3, 1.8, 1.024]", "The means are right. A factor counts squared in the variance: 0.36, and not 0.6."),
    ] },
    { id: "pb-dp-discount", title: "The value of a state", ask: "A learning agent is in one of two states. In “good”, it earns 1 per step, in “bad” 0. From “good” it stays with 0.5, otherwise it goes to “bad”, and there it remains. Future rewards count with the factor 0.8 per step. The value satisfies $V = 1 + 0.8 \\cdot 0.5 \\cdot V$. What is V? What would it be if the agent always stayed in “good”? Two decimals are enough.", fields: [{ label: "V", answer: 1.666667 }, { label: "Always good", answer: 5 }], by: "[5/3, 5]", hint: "Solve for V. For the second one, the 0.5 becomes 1.", steps: ["$V - 0.4V = 1$, so $V = \\frac{1}{0.6} \\approx 1.67$.", "$V = 1 + 0.8V$, so $V = \\frac{1}{0.2} = 5$."], slips: [
      s([1.4, 1.8], "[1.4, 1.8]", "You looked only one step ahead. The value contains all later steps as well."),
      s([2.5, 5], "[2.5, 5]", "The second one is right. You multiplied 5 by 0.5. Put 0.5 into the equation."),
      s([2, 5], "[2, 5]", "The second one is right. This is the value without the factor 0.8."),
    ] },
  ],
};
