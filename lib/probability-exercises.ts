import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Probability. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. */
export const exercises: Record<string, Problem[]> = {
  "events/sample-space": [
    { id: "pb-coins", title: "Two coins", level: "Easy", ask: "You toss a coin twice and write down both results in order, such as heads, tails. How many outcomes does the sample space have? In how many of them do you see exactly one head? And in how many at least one?", fields: [{ label: "Outcomes", answer: 4 }, { label: "Exactly one head", answer: 2 }, { label: "At least one head", answer: 3 }], by: "[4, 2, 3]", hint: "Write the outcomes down as a list. Is heads, tails the same as tails, heads?", steps: ["The list: HH, HT, TH, TT. That is 4.", "Exactly one head: HT and TH, so 2.", "At least one: HH, HT and TH, so 3."], slips: [
      s([3, 1, 2], "[3, 1, 2]", "You treated HT and TH as one outcome. The first coin and the second coin are different coins, so these are two outcomes."),
      s([4, 3, 3], "[4, 3, 3]", "The sample space is right. In HH, there are two heads, so it doesn’t belong to “exactly one”."),
      s([4, 2, 2], "[4, 2, 2]", "The first two are right. “At least one” also includes two heads."),
    ] },
  ],
  "events/chance": [
    { id: "pb-ten", title: "A sum of ten", level: "Easy", ask: "Dev thinks about another winning sum: 10. What is the probability of a 10 with two dice? Two decimals are enough. And about how many winners would you expect in 360 games?", fields: [{ label: "Probability", answer: 0.083333 }, { label: "Winners in 360 games", answer: 30 }], by: "[3/36, 360*3/36]", hint: "Which pairs give 10? Don’t forget that the first die can show the larger or the smaller number.", steps: ["The pairs are (4, 6), (5, 5) and (6, 4): 3 outcomes.", "$\\frac{3}{36} \\approx 0.08$.", "$360 \\cdot \\frac{3}{36} = 30$ winners."], slips: [
      s([0.055556, 20], "[2/36, 20]", "You counted 4 and 6 only once. (4, 6) and (6, 4) are two outcomes, but (5, 5) is one."),
      s([0.090909, 32.727273], "[1/11, 360/11]", "You divided by the 11 possible sums. They aren’t equally likely. Count pairs instead: there are 36."),
      s([0.111111, 40], "[4/36, 40]", "(5, 5) is a single outcome. Both dice show a 5, and swapping them changes nothing."),
      s([0.083333, 28.8], "[3/36, 360*0.08]", "The probability is right. For the winners, you used the rounded 0.08. Keep the fraction until the end: $360 \\cdot \\frac{3}{36}$."),
    ] },
  ],
  "events/rules": [
    { id: "pb-first-last", title: "A one or a two", level: "Easy", ask: "A guest rolls one die twice. What is the probability that at least one of the two rolls is a 1 or a 2? And what is the probability that both rolls are? Two decimals are enough.", fields: [{ label: "At least one", answer: 0.555556 }, { label: "Both", answer: 0.111111 }], by: "[1-(4/6)**2, 4/36]", hint: "“At least one” is the opposite of “none”. What has to happen in both rolls for none?", steps: ["None: both rolls show 3, 4, 5 or 6. These are $4 \\cdot 4 = 16$ of 36 outcomes.", "At least one: $1 - \\frac{16}{36} = \\frac{20}{36} \\approx 0.56$.", "Both: $2 \\cdot 2 = 4$ outcomes, and $\\frac{4}{36} \\approx 0.11$."], slips: [
      s([0.666667, 0.111111], "[2/3, 1/9]", "The second one is right. For the first, you added $\\frac{1}{3} + \\frac{1}{3}$. The outcomes in which both rolls fit are then counted twice."),
      s([0.444444, 0.111111], "[4/9, 1/9]", "The second one is right. $\\frac{16}{36}$ is the probability of **none**. Take it away from 1."),
      s([0.555556, 0.333333], "[5/9, 1/3]", "The first one is right. $\\frac{1}{3}$ holds for a single roll. For both, count the pairs: 4 of 36."),
    ] },
  ],
  "events/check": [
    { id: "pb-c1-space", title: "A drink and a size", level: "Easy", ask: "A guest orders tea, chai or coffee, in a small or a large cup. Suppose that each combination is equally likely. How many outcomes are there? What is the probability of a large chai? And of anything large?", fields: [{ label: "Outcomes", answer: 6 }, { label: "Large chai", answer: 0.166667 }, { label: "Anything large", answer: 0.5 }], by: "[6, 1/6, 3/6]", hint: "Combine each drink with each size.", steps: ["$3 \\cdot 2 = 6$ outcomes.", "A large chai is one of them: $\\frac{1}{6} \\approx 0.17$.", "Large tea, large chai, large coffee: $\\frac{3}{6} = 0.5$."], slips: [
      s([5, 0.2, 0.6], "[5, 1/5, 3/5]", "You added drinks and sizes. Each drink comes in each size, so multiply."),
      s([6, 0.333333, 0.5], "[6, 1/3, 0.5]", "$\\frac{1}{3}$ is the probability of a chai of any size. Only one of the 6 outcomes is a large chai."),
      s([6, 0.166667, 0.166667], "[6, 1/6, 1/6]", "The first two are right. Three of the outcomes are large, one for each drink."),
    ] },
    { id: "pb-c1-complement", title: "No rain", level: "Easy", ask: "The forecast gives 35% for rain. With 10%, there is a storm, and it never comes without rain. What is the probability of a dry day? And of rain without a storm? Write both as numbers from 0 to 1.", fields: [{ label: "Dry", answer: 0.65 }, { label: "Rain without a storm", answer: 0.25 }], by: "[1-0.35, 0.35-0.1]", hint: "The storm days are a part of the rainy days.", steps: ["Dry is the complement: $1 - 0.35 = 0.65$.", "The storm lies inside the rain: $0.35 - 0.1 = 0.25$."], slips: [
      s([0.55, 0.25], "[0.55, 0.25]", "The second one is right. For the first, you also took the storm away. It is already counted in the 35%."),
      s([0.65, 0.9], "[0.65, 0.9]", "The first one is right. 0.9 is “no storm”, and that includes all dry days."),
      s([0.65, 0.45], "[0.65, 0.45]", "The first one is right. For the second, you added. The storm is a part of the rain, so take it away."),
    ] },
    { id: "pb-c1-sums", title: "Large or small", level: "Easy", ask: "Two dice are rolled. What is the probability that the sum is 4 or less? And that it is more than 4? Two decimals are enough.", fields: [{ label: "4 or less", answer: 0.166667 }, { label: "More than 4", answer: 0.833333 }], by: "[6/36, 30/36]", hint: "Count the pairs with the sums 2, 3 and 4.", steps: ["Sum 2: 1 pair. Sum 3: 2 pairs. Sum 4: 3 pairs. Together 6.", "$\\frac{6}{36} \\approx 0.17$.", "The rest: $1 - \\frac{1}{6} \\approx 0.83$."], slips: [
      s([0.272727, 0.727273], "[3/11, 8/11]", "You counted sums instead of pairs. The 11 sums aren’t equally likely."),
      s([0.083333, 0.916667], "[3/36, 33/36]", "You left out the sum 4 itself. “4 or less” includes it."),
      s([0.111111, 0.888889], "[4/36, 32/36]", "Order matters: (1, 2) and (2, 1) are two outcomes, and so are (1, 3) and (3, 1)."),
    ] },
    { id: "pb-c1-long", title: "A strange die", level: "Moderate", ask: "Gita rolls an old die 600 times and sees 150 sixes. How many would you expect from a fair die? What probability of a six would you estimate for this die? And how many sixes do you then expect in the next 200 rolls?", fields: [{ label: "Fair: sixes in 600", answer: 100 }, { label: "Estimated probability", answer: 0.25 }, { label: "Sixes in the next 200", answer: 50 }], by: "[100, 150/600, 200*150/600]", hint: "If you can’t trust the symmetry, use the share that was seen.", steps: ["A fair die: $\\frac{600}{6} = 100$.", "Seen: $\\frac{150}{600} = 0.25$.", "Next: $200 \\cdot 0.25 = 50$."], slips: [
      s([100, 0.166667, 33.333333], "[100, 1/6, 200/6]", "The first one is right. With 150 instead of 100 sixes in 600 rolls, the die is probably not fair. Use what was seen."),
      s([100, 0.25, 0], "[100, 0.25, 0]", "The die doesn’t have to make up for its many sixes. It doesn’t remember them."),
      s([150, 0.25, 50], "[150, 0.25, 50]", "The last two are right. 150 is what Gita saw. A fair die would show a six in one of six rolls."),
    ] },
    { id: "pb-c1-union", title: "Tea or cake", level: "Moderate", ask: "Of all guests, 70% order tea, 40% order cake, and 25% order both. What is the probability that a guest orders tea or cake? That they order neither? And that they order exactly one of the two?", fields: [{ label: "Tea or cake", answer: 0.85 }, { label: "Neither", answer: 0.15 }, { label: "Exactly one", answer: 0.6 }], by: "[0.7+0.4-0.25, 1-0.85, 0.45+0.15]", hint: "Whoever orders both is in the 70% and in the 40%.", steps: ["Or: $0.7 + 0.4 - 0.25 = 0.85$.", "Neither: $1 - 0.85 = 0.15$.", "Only tea is $0.7 - 0.25 = 0.45$, only cake $0.4 - 0.25 = 0.15$. Together 0.6."], slips: [
      s([1.1, -0.1, 0.85], "[1.1, -0.1, 0.85]", "You added without taking the overlap away. A probability above 1 always shows that something was counted twice."),
      s([0.85, 0.15, 0.85], "[0.85, 0.15, 0.85]", "The first two are right. “Exactly one” leaves out the guests who order both, and 0.85 still contains them."),
      s([0.85, 0.75, 0.6], "[0.85, 0.75, 0.6]", "“Neither” is the opposite of “tea or cake”. You used the opposite of “both”."),
    ] },
    { id: "pb-c1-exclusive", title: "Can both happen?", level: "Moderate", ask: "One die is rolled. A: the number is even. B: the number is 5. C: the number is larger than 3. What are P(A or B), P(A or C), and P(A and C)? Two decimals are enough.", fields: [{ label: "A or B", answer: 0.666667 }, { label: "A or C", answer: 0.666667 }, { label: "A and C", answer: 0.333333 }], by: "[4/6, 4/6, 2/6]", hint: "Write the three events down as sets.", steps: ["$A = \\{2, 4, 6\\}$, $B = \\{5\\}$, $C = \\{4, 5, 6\\}$.", "A or B: $\\{2, 4, 5, 6\\}$, so $\\frac{4}{6} \\approx 0.67$. They exclude each other.", "A or C: also $\\{2, 4, 5, 6\\}$, so 0.67. A and C: $\\{4, 6\\}$, so 0.33."], slips: [
      s([0.666667, 1, 0.333333], "[4/6, 1, 2/6]", "A and C share the 4 and the 6. If you add $\\frac{3}{6} + \\frac{3}{6}$, both are counted twice."),
      s([0.666667, 0.666667, 0.25], "[4/6, 4/6, 1/4]", "The first two are right. For “and”, count the numbers in both sets: 4 and 6."),
      s([0, 0.666667, 0.333333], "[0, 4/6, 2/6]", "The last two are right. No number is even and a 5, but the question for A and B says “or”."),
    ] },
    { id: "pb-c1-least", title: "At least one winner", level: "Moderate", ask: "Each game is won with probability $\\frac{1}{6}$. Four guests play. What is the probability that nobody wins? And that at least one wins? Two decimals are enough.", fields: [{ label: "Nobody wins", answer: 0.482253 }, { label: "At least one wins", answer: 0.517747 }], by: "[(5/6)**4, 1-(5/6)**4]", hint: "Each guest loses in 5 of 6 games. What do you do with this number for four guests in a row?", steps: ["One guest loses with $\\frac{5}{6}$.", "All four lose: $\\left(\\frac{5}{6}\\right)^4 \\approx 0.48$.", "At least one wins: $1 - 0.48 \\approx 0.52$."], slips: [
      s([0.333333, 0.666667], "[2/6, 4/6]", "You added $\\frac{1}{6}$ four times. With seven guests, that would be more than 1. Multiply the chances of losing instead."),
      s([0.999228, 0.000772], "[1-(1/6)**4, (1/6)**4]", "$\\left(\\frac{1}{6}\\right)^4$ is the chance that **all four** win. “At least one” is the opposite of “none”."),
      s([0.482253, 0.166667], "[(5/6)**4, 1/6]", "The first one is right. The second one is its complement."),
    ] },
    { id: "pb-c1-order", title: "Two of five helpers", level: "Hard", ask: "From five helpers, two are drawn by lot for the evening shift. Meera and Dev are among the five. What is the probability that both are drawn? And that at least one of them is?", fields: [{ label: "Both", answer: 0.1 }, { label: "At least one", answer: 0.7 }], by: "[1/10, 1-3/10]", hint: "How many pairs can be drawn from five people? You know this number from Counting.", steps: ["There are $\\binom{5}{2} = 10$ pairs, all equally likely.", "One of them is Meera and Dev: $\\frac{1}{10} = 0.1$.", "Neither of them: pairs from the other three, $\\binom{3}{2} = 3$. So at least one: $1 - 0.3 = 0.7$."], slips: [
      s([0.05, 0.7], "[1/20, 0.7]", "The second one is right. You counted 20 ordered pairs. Then Meera and Dev appear twice, so it is $\\frac{2}{20}$."),
      s([0.1, 0.4], "[0.1, 0.4]", "The first one is right. $\\frac{4}{10}$ is the chance that Meera is drawn. The pairs with Dev belong to it too."),
      s([0.1, 0.8], "[0.1, 0.8]", "The first one is right. For the second, you added $\\frac{4}{10} + \\frac{4}{10}$, and the pair of both is counted twice."),
      s([0.1, 0.9], "[0.1, 0.9]", "The first one is right. 0.9 is “not both”. “At least one” is the opposite of “neither”."),
    ] },
    { id: "pb-c1-design", title: "Design a game", level: "Hard", ask: "The owner wants a game with one roll of two dice. A guest wins if the sum is at least $k$. The chance of winning should be as large as possible, but not above 20%. Which $k$ do you choose? And what is the chance then? Two decimals are enough.", fields: [{ label: "k", answer: 10 }, { label: "Chance", answer: 0.166667 }], by: "[10, 6/36]", hint: "Start with 12, and add the pairs of the next smaller sum.", steps: ["12: 1 pair. 11: 2 pairs. 10: 3 pairs. 9: 4 pairs.", "At least 10: $\\frac{1 + 2 + 3}{36} = \\frac{6}{36} \\approx 0.17$.", "At least 9: $\\frac{10}{36} \\approx 0.28$. That is too much, so $k = 10$."], slips: [
      s([9, 0.277778], "[9, 10/36]", "$\\frac{10}{36}$ is about 28%, and that is above the limit. Go one step up."),
      s([10, 0.083333], "[10, 3/36]", "The $k$ is right. “At least 10” also includes the 11 and the 12."),
      s([11, 0.083333], "[11, 3/36]", "This stays below the limit, but it isn’t the largest possible chance. What happens if the 10 wins too?"),
    ] },
  ],
  "conditional/given": [
    { id: "pb-samosa", title: "Tea and samosas", level: "Easy", ask: "Of 80 guests, 50 order tea. Of these 50, 20 also order a samosa. Of the 30 others, 15 order a samosa. What is the probability of a samosa? Of a samosa, given tea? And of tea, given a samosa? Two decimals are enough.", fields: [{ label: "P(samosa)", answer: 0.4375 }, { label: "P(samosa | tea)", answer: 0.4 }, { label: "P(tea | samosa)", answer: 0.571429 }], by: "[35/80, 20/50, 20/35]", hint: "For each question, first ask: which guests are the whole?", steps: ["Samosas: $20 + 15 = 35$ of 80 guests, about 0.44.", "Among the 50 with tea: $\\frac{20}{50} = 0.4$.", "Among the 35 with a samosa: $\\frac{20}{35} \\approx 0.57$."], slips: [
      s([0.4375, 0.571429, 0.4], "[35/80, 20/35, 20/50]", "The first one is right. The other two are swapped. The guests after the bar “|” are the whole."),
      s([0.4375, 0.25, 0.25], "[35/80, 20/80, 20/80]", "The first one is right. $\\frac{20}{80}$ is the probability of both together. With a condition, divide by the smaller group."),
      s([0.25, 0.4, 0.571429], "[20/80, 0.4, 20/35]", "The last two are right. For all samosas, also count the 15 without tea."),
    ] },
  ],
  "conditional/product": [
    { id: "pb-bulbs", title: "Two lamps", level: "Easy", ask: "In a box are 6 lamps, and 2 of them are broken. You take two, one after the other, and don’t put the first one back. What is the probability that both work? That both are broken? And that exactly one works? Two decimals are enough.", fields: [{ label: "Both work", answer: 0.4 }, { label: "Both broken", answer: 0.066667 }, { label: "Exactly one works", answer: 0.533333 }], by: "[4/6*3/5, 2/6*1/5, 2*4/6*2/5]", hint: "After the first lamp, only 5 are left. Draw the tree.", steps: ["Both work: $\\frac{4}{6} \\cdot \\frac{3}{5} = \\frac{12}{30} = 0.4$.", "Both broken: $\\frac{2}{6} \\cdot \\frac{1}{5} = \\frac{2}{30} \\approx 0.07$.", "Exactly one: two branches, $\\frac{4}{6} \\cdot \\frac{2}{5} + \\frac{2}{6} \\cdot \\frac{4}{5} = \\frac{16}{30} \\approx 0.53$."], slips: [
      s([0.444444, 0.111111, 0.444444], "[16/36, 4/36, 16/36]", "This would be right if you put the first lamp back. After the first one, 5 lamps are left."),
      s([0.4, 0.066667, 0.266667], "[0.4, 2/30, 8/30]", "The first two are right. “Exactly one works” has two branches: the first lamp works, or the second one."),
      s([1.266667, 0.533333, 2.2], "[4/6+3/5, 2/6+1/5, 4/6+2/5+2/6+4/5]", "You added along the branches. For “first this **and** then that”, multiply."),
    ] },
  ],
  "conditional/independence": [
    { id: "pb-music", title: "Music and sales", level: "Moderate", ask: "On 40% of the evenings, there is music. On 50%, more than 60 cups are sold. On 30%, both happen. Which probability would “both” have if the two were independent? What is the probability of more than 60 cups, given music?", fields: [{ label: "If independent", answer: 0.2 }, { label: "P(more than 60 | music)", answer: 0.75 }], by: "[0.4*0.5, 0.3/0.4]", hint: "Independent means: the product of the two. Compare it with what was seen.", steps: ["Independent: $0.4 \\cdot 0.5 = 0.2$.", "Seen: 0.3, so they aren’t independent.", "$\\frac{0.3}{0.4} = 0.75$, much more than 0.5."], slips: [
      s([0.9, 0.75], "[0.9, 0.75]", "The second one is right. For “and” with independent events, multiply. Don’t add."),
      s([0.2, 0.6], "[0.2, 0.6]", "The first one is right. You divided by the 50% of the good evenings. The condition is the music."),
      s([0.2, 0.5], "[0.2, 0.5]", "The first one is right. 0.5 would be right for independent events. But both happen on 30% of the evenings, and not on 20%."),
    ] },
  ],
  "conditional/total": [
    { id: "pb-bakers", title: "Two bakers", level: "Moderate", ask: "Baker A delivers 70% of the samosas, and 2% of them are burnt. Baker B delivers the other 30%, and 10% of them are burnt. What percentage of all samosas is burnt? Write the answer in percent.", fields: [{ label: "Burnt, in %", answer: 4.4 }], by: "[(0.7*0.02+0.3*0.1)*100]", hint: "Split into two cases. Each case has its own weight.", steps: ["A: $0.7 \\cdot 0.02 = 0.014$.", "B: $0.3 \\cdot 0.1 = 0.03$.", "Together 0.044, so 4.4%."], slips: [
      s([6], "[6]", "This is the plain mean of 2% and 10%. Baker A delivers more, so A must have more weight."),
      s([12], "[12]", "You added the two percentages. Each one holds only for a part of the samosas."),
      s([7.6], "[7.6]", "You swapped the weights. 70% belongs to baker A with 2%."),
    ] },
  ],
  "conditional/bayes": [
    { id: "pb-alarm", title: "The smoke alarm", level: "Moderate", ask: "On 1% of the evenings, something really burns. Then the smoke alarm rings with 95%. On the other evenings, it still rings with 4%, because of the steam. Think of 10,000 evenings. On how many does it ring with a fire? On how many without one? And how many percent of the alarms are real? Two decimals are enough.", fields: [{ label: "Rings with fire", answer: 95 }, { label: "Rings without fire", answer: 396 }, { label: "Real alarms, in %", answer: 19.348269 }], by: "[95, 9900*0.04, 95/(95+396)*100]", hint: "Of 10,000 evenings, 100 have a fire. What happens on the other 9,900?", steps: ["With fire: $100 \\cdot 0.95 = 95$.", "Without: $9900 \\cdot 0.04 = 396$.", "Real: $\\frac{95}{95 + 396} = \\frac{95}{491} \\approx 19.35\\%$."], slips: [
      s([95, 396, 95], "[95, 396, 95]", "The two numbers are right. 95% is the chance of an alarm **if** there is a fire. The question asks the other way round: compare 95 with all 491 alarms."),
      s([95, 400, 19.191919], "[95, 400, 95/495*100]", "Almost. The 4% belong to the 9,900 evenings without a fire, and not to all 10,000."),
      s([95, 396, 23.989899], "[95, 396, 95/396*100]", "The two numbers are right. All alarms are the real ones **and** the false ones: $95 + 396$."),
    ] },
  ],
  "conditional/check": [
    { id: "pb-c2-tree", title: "Read the tree", level: "Easy", ask: "The tree shows how guests of the Park order. First they choose a drink, then perhaps cake. What is the probability of coffee with cake? Of cake at all? And of coffee, given cake? Two decimals are enough.", fields: [{ label: "Coffee and cake", answer: 0.2 }, { label: "Cake", answer: 0.32 }, { label: "P(coffee | cake)", answer: 0.625 }], by: "[0.4*0.5, 0.6*0.2+0.4*0.5, 0.2/0.32]", hint: "Multiply along a branch. Then add the branches that end with cake.", steps: ["Coffee and cake: $0.4 \\cdot 0.5 = 0.2$.", "Cake: $0.6 \\cdot 0.2 + 0.2 = 0.32$.", "Coffee, given cake: $\\frac{0.2}{0.32} = 0.625$."], slips: [
      s([0.5, 0.7, 0.71], "[0.5, 0.7, 0.71]", "You read only the second branches. How likely is it to get to coffee in the first place? Multiply along the way."),
      s([0.2, 0.32, 0.5], "[0.2, 0.32, 0.5]", "The first two are right. 0.5 is cake, given coffee. Now the cake is known, so divide by 0.32."),
      s([0.2, 0.35, 0.571429], "[0.2, 0.35, 0.2/0.35]", "The first one is right. For all cake, weigh the two branches: tea has 0.6 and coffee 0.4."),
    ] },
    { id: "pb-c2-cards", title: "Two winners", level: "Easy", ask: "In a bowl are 8 tickets, and 3 of them win. You draw two without putting the first one back. What is the probability that the second ticket wins, given that the first one won? And that both win? Two decimals are enough.", fields: [{ label: "Second, given the first", answer: 0.285714 }, { label: "Both", answer: 0.107143 }], by: "[2/7, 3/8*2/7]", hint: "After a first win, how many tickets and how many winning tickets are left?", steps: ["7 tickets are left, and 2 of them win: $\\frac{2}{7} \\approx 0.29$.", "Both: $\\frac{3}{8} \\cdot \\frac{2}{7} = \\frac{6}{56} \\approx 0.11$."], slips: [
      s([0.375, 0.140625], "[3/8, 9/64]", "This would be right if the first ticket went back into the bowl."),
      s([0.428571, 0.160714], "[3/7, 9/56]", "One ticket is missing, but it was a winning one. So only 2 winning tickets are left."),
      s([0.285714, 0.285714], "[2/7, 2/7]", "The first one is right. For both, the first ticket has to win too: multiply by $\\frac{3}{8}$."),
    ] },
    { id: "pb-c2-table", title: "Rush and complaints", level: "Easy", ask: "Of 200 guests, 120 came in the rush. 36 of them complained. Of the 80 others, 8 complained. What is the probability of a complaint in the rush? In the quiet hours? And what is the probability that a complaint came from the rush? Two decimals are enough.", fields: [{ label: "Rush", answer: 0.3 }, { label: "Quiet hours", answer: 0.1 }, { label: "P(rush | complaint)", answer: 0.818182 }], by: "[36/120, 8/80, 36/44]", hint: "The third question has another whole: the complaints.", steps: ["Rush: $\\frac{36}{120} = 0.3$.", "Quiet hours: $\\frac{8}{80} = 0.1$.", "There were $36 + 8 = 44$ complaints, and $\\frac{36}{44} \\approx 0.82$ came from the rush."], slips: [
      s([0.18, 0.04, 0.818182], "[36/200, 8/200, 36/44]", "The last one is right. For the first two, the whole is only the guests of that time: 120 and 80."),
      s([0.3, 0.1, 0.3], "[0.3, 0.1, 0.3]", "The first two are right. The third one turns the condition around: of 44 complaints, how many came from the rush?"),
      s([0.3, 0.1, 0.75], "[0.3, 0.1, 0.75]", "The first two are right. You compared 0.3 with 0.1, but the two groups aren’t equally large. Count the complaints instead."),
    ] },
    { id: "pb-c2-backup", title: "Two coolers", level: "Moderate", ask: "The milk needs cooling. A cooler fails on a day with 10%. The owner has two, and they fail independently of each other. What is the probability that both fail? That at least one works? Now suppose that both hang on one cable, so they always fail together. What is the probability of both failing then?", fields: [{ label: "Both fail", answer: 0.01 }, { label: "At least one works", answer: 0.99 }, { label: "Both fail, one cable", answer: 0.1 }], by: "[0.01, 0.99, 0.1]", hint: "Independent: multiply. If one cable decides for both, what does the second cooler add?", steps: ["$0.1 \\cdot 0.1 = 0.01$.", "$1 - 0.01 = 0.99$.", "On one cable, the second one fails whenever the first does: 0.1."], slips: [
      s([0.2, 0.8, 0.1], "[0.2, 0.8, 0.1]", "You added the two probabilities. For “both”, multiply them."),
      s([0.01, 0.99, 0.01], "[0.01, 0.99, 0.01]", "The first two are right. On one cable, they aren’t independent: if one fails, the other one fails too."),
      s([0.01, 0.81, 0.1], "[0.01, 0.81, 0.1]", "0.81 is the chance that **both** work. “At least one works” is the opposite of “both fail”."),
    ] },
    { id: "pb-c2-disjoint", title: "Exclusive or independent?", level: "Moderate", ask: "A and B have the probabilities 0.3 and 0.4. What is P(A or B) if they exclude each other? What is it if they are independent? And what is P(B | A) if they exclude each other?", fields: [{ label: "Or, exclusive", answer: 0.7 }, { label: "Or, independent", answer: 0.58 }, { label: "P(B | A), exclusive", answer: 0 }], by: "[0.7, 0.3+0.4-0.12, 0]", hint: "How large is the overlap in each case?", steps: ["Exclusive: there is no overlap, so $0.3 + 0.4 = 0.7$.", "Independent: the overlap is $0.3 \\cdot 0.4 = 0.12$, so $0.7 - 0.12 = 0.58$.", "If they exclude each other and A happens, B is impossible: 0."], slips: [
      s([0.7, 0.7, 0], "[0.7, 0.7, 0]", "Independent events can happen together. Their overlap is $0.3 \\cdot 0.4$."),
      s([0.7, 0.58, 0.4], "[0.7, 0.58, 0.4]", "The first two are right. If A happens and excludes B, then B can’t happen any more."),
      s([0.58, 0.7, 0], "[0.58, 0.7, 0]", "The first two are swapped. Which of the two has no overlap?"),
    ] },
    { id: "pb-c2-total", title: "Three suppliers", level: "Moderate", ask: "Three farms deliver milk: 50%, 30% and 20% of the bottles. Of their bottles, 1%, 2% and 6% are sour. How many percent of all bottles are sour? And how many percent of the sour ones come from the third farm? Two decimals are enough.", fields: [{ label: "Sour, in %", answer: 2.3 }, { label: "From farm 3, in %", answer: 52.173913 }], by: "[2.3, 1.2/2.3*100]", hint: "Think of 1,000 bottles. How many sour ones does each farm deliver?", steps: ["Of 1,000 bottles: 5, 6 and 12 sour ones. Together 23, so 2.3%.", "From farm 3: $\\frac{12}{23} \\approx 52.17\\%$.", "A fifth of the milk brings more than half of the trouble."], slips: [
      s([3, 52.17], "[3, 52.17]", "3% is the plain mean of the three. Weigh each farm by its share of the bottles."),
      s([2.3, 20], "[2.3, 20]", "The first one is right. 20% is the share of farm 3 in all bottles. Here, only the sour ones count."),
      s([2.3, 66.666667], "[2.3, 6/9*100]", "The first one is right. You compared the percentages 1, 2 and 6 directly. The farms deliver different amounts."),
    ] },
    { id: "pb-c2-spam", title: "Is it spam?", level: "Hard", ask: "40% of all mails are spam. The word “prize” is in 25% of the spam and in 1% of the good mails. A mail contains “prize”. What is the probability that it is spam? Two decimals are enough.", fields: [{ label: "P(spam | prize)", answer: 0.943396 }], by: "[0.1/(0.1+0.006)]", hint: "Take 1,000 mails and count those with the word.", steps: ["Of 1,000 mails, 400 are spam, and 100 of them contain the word.", "Of the 600 good ones, 6 contain it.", "$\\frac{100}{106} \\approx 0.94$."], slips: [
      s([0.25], "[0.25]", "This is the chance of the word, given spam. You need the other direction."),
      s([0.961538], "[25/26]", "You compared 25% with 1% directly. There are also more good mails than spam: 600 against 400."),
      s([0.1], "[0.1]", "This is the chance that a mail is spam **and** contains the word. Divide it by the chance of the word."),
    ] },
    { id: "pb-c2-retest", title: "Test it twice", level: "Hard", ask: "2% of the notes are fake. The machine beeps for 90% of the fake notes and for 5% of the real ones. A note is tested twice, and suppose the two results are independent for each note. It beeps both times. What is the probability that the note is fake? Two decimals are enough.", fields: [{ label: "P(fake | two beeps)", answer: 0.868633 }], by: "[0.02*0.81/(0.02*0.81+0.98*0.0025)]", hint: "How many of 10,000 notes beep twice: how many fake ones, and how many real ones?", steps: ["Of 10,000 notes, 200 are fake, and $200 \\cdot 0.9 \\cdot 0.9 = 162$ of them beep twice.", "Of the 9,800 real ones: $9800 \\cdot 0.05 \\cdot 0.05 = 24.5$.", "$\\frac{162}{162 + 24.5} \\approx 0.87$. After one beep, it was only about 0.27."], slips: [
      s([0.268657], "[18/67]", "This is the answer after **one** beep. With the second one, both groups shrink again."),
      s([0.81], "[0.81]", "This is the chance of two beeps, given a fake note. Compare it with the real notes that beep twice."),
      s([0.996923], "[0.81/(0.81+0.0025)]", "You forgot that fake notes are rare: 200 against 9,800."),
    ] },
    { id: "pb-c2-doors", title: "Three cups", level: "Hard", ask: "A game at the festival: a coin lies under one of three cups. You choose one. Then the host, who knows where the coin is, lifts one of the **other** cups, always an empty one, and offers you to change. What is the probability of winning if you stay? And if you change? Two decimals are enough.", fields: [{ label: "Stay", answer: 0.333333 }, { label: "Change", answer: 0.666667 }], by: "[1/3, 2/3]", hint: "When you chose, how likely was it that the coin was **not** under your cup? What does the host do in that case?", steps: ["Your first choice is right with $\\frac{1}{3}$. The host can always lift an empty cup, so this tells you nothing about your own.", "With $\\frac{2}{3}$, the coin is under one of the two others.", "The host shows you which of them is empty, so changing wins with $\\frac{2}{3} \\approx 0.67$."], slips: [
      s([0.5, 0.5], "[1/2, 1/2]", "Two cups are left, but they aren’t equally likely. The host never lifts your cup, and never the one with the coin."),
      s([0.666667, 0.333333], "[2/3, 1/3]", "The two are swapped. Your first choice was one of three equal cups."),
      s([0.333333, 0.333333], "[1/3, 1/3]", "One of the two remaining cups hides the coin, so the two chances have to add up to 1."),
    ] },
  ],
  "random-variables/variable": [
    { id: "pb-diff", title: "The difference of two dice", level: "Easy", ask: "D is the difference between the larger and the smaller number of two dice, and 0 if they are equal. Which value does D give the outcome (2, 5)? How many different values can D take? And how many of the 36 outcomes give D = 5?", fields: [{ label: "D of (2, 5)", answer: 3 }, { label: "Different values", answer: 6 }, { label: "Outcomes with D = 5", answer: 2 }], by: "[3, 6, 2]", hint: "The largest difference is between a 1 and a 6.", steps: ["$5 - 2 = 3$.", "D can be 0, 1, 2, 3, 4 or 5. That is 6 values.", "Only (1, 6) and (6, 1) give 5."], slips: [
      s([3, 5, 2], "[3, 5, 2]", "The value 0 is missing. Two equal dice have the difference 0."),
      s([3, 6, 1], "[3, 6, 1]", "The first two are right. (1, 6) and (6, 1) are two outcomes with the same value."),
      s([7, 11, 4], "[7, 11, 4]", "These answers fit the sum of the dice. D is the difference."),
    ] },
  ],
  "random-variables/pmf": [
    { id: "pb-missing", title: "The missing entry", level: "Easy", ask: "The number X of children at a table has this PMF: P(0) = 0.4, P(1) = 0.25, P(2) = c, P(3) = 0.1. What is c? What is the probability of at least one child? And of at most one?", fields: [{ label: "c", answer: 0.25 }, { label: "At least one", answer: 0.6 }, { label: "At most one", answer: 0.65 }], by: "[0.25, 0.6, 0.65]", hint: "All the values of a PMF add up to 1.", steps: ["$c = 1 - 0.4 - 0.25 - 0.1 = 0.25$.", "At least one: $1 - 0.4 = 0.6$.", "At most one: $0.4 + 0.25 = 0.65$."], slips: [
      s([0.25, 0.35, 0.65], "[0.25, 0.35, 0.65]", "c is right. “At least one” begins with 1, and you began with 2."),
      s([0.25, 0.65, 0.6], "[0.25, 0.65, 0.6]", "c is right. The other two are swapped. “At least” goes up, “at most” goes down."),
      s([0.25, 0.6, 0.25], "[0.25, 0.6, 0.25]", "The first two are right. “At most one” also includes no child at all."),
    ] },
  ],
  "random-variables/pdf": [
    { id: "pb-flat", title: "A flat density", level: "Moderate", ask: "The time until a kettle boils lies between 4 and 9 minutes, and its density is flat there. How high is it? What is the probability of less than 6 minutes? And of exactly 6 minutes?", fields: [{ label: "Height", answer: 0.2 }, { label: "Less than 6 minutes", answer: 0.4 }, { label: "Exactly 6 minutes", answer: 0 }], by: "[1/5, 2/5, 0]", hint: "The whole area is 1. How wide is it?", steps: ["The width is $9 - 4 = 5$, so the height is $\\frac{1}{5} = 0.2$.", "From 4 to 6: $2 \\cdot 0.2 = 0.4$.", "Exactly 6 has no width, so its area is 0."], slips: [
      s([0.111111, 0.666667, 0], "[1/9, 6/9, 0]", "The density begins at 4, and not at 0. The width is 5."),
      s([0.2, 0.4, 0.2], "[0.2, 0.4, 0.2]", "The first two are right. 0.2 is the height at 6. A probability is an area, and a single point has no width."),
      s([0.2, 1.2, 0], "[0.2, 1.2, 0]", "You measured from 0. Before 4 minutes, there is no density. And a probability is never above 1."),
    ] },
  ],
  "random-variables/cdf": [
    { id: "pb-steps", title: "From F to a probability", level: "Moderate", ask: "For the milk cart, F(6) = 0.36, F(12) = 0.64 and F(18) = 0.84. What is the probability that it is between 6 and 18 minutes late? More than 12 minutes late?", fields: [{ label: "Between 6 and 18", answer: 0.48 }, { label: "More than 12", answer: 0.36 }], by: "[0.84-0.36, 1-0.64]", hint: "F(t) is the chance of t minutes or less.", steps: ["Between: $F(18) - F(6) = 0.84 - 0.36 = 0.48$.", "More than 12: $1 - F(12) = 0.36$."], slips: [
      s([0.84, 0.36], "[0.84, 0.36]", "The second one is right. 0.84 also contains the first 6 minutes. Take F(6) away."),
      s([0.48, 0.64], "[0.48, 0.64]", "The first one is right. F(12) is the chance of 12 minutes **or less**."),
      s([1.2, 0.36], "[1.2, 0.36]", "The second one is right. For the part between, subtract. A sum above 1 can’t be a probability."),
    ] },
  ],
  "random-variables/check": [
    { id: "pb-c3-kinds", title: "Counted or measured?", level: "Easy", ask: "Six random variables: (1) the number of guests in an hour, (2) the weight of a samosa, (3) the sum of two dice, (4) the temperature of the tea, (5) the number of empty cups, (6) the time between two guests. How many are discrete? How many are continuous?", fields: [{ label: "Discrete", answer: 3 }, { label: "Continuous", answer: 3 }], by: "[3, 3]", hint: "Is there always another value between two values?", steps: ["Counted: guests, sum of the dice, empty cups.", "Measured: weight, temperature, time."], slips: [
      s([4, 2], "[4, 2]", "One measured variable is among the counted ones. A scale or a watch may show whole numbers, but there are values between them."),
      s([6, 0], "[6, 0]", "Three of them are measured. Their values can have as many decimals as you like."),
      s([2, 4], "[2, 4]", "One counted variable is among the measured ones. Can there be a value between two neighbors?"),
    ] },
    { id: "pb-c3-stairs", title: "Read the stairs", level: "Easy", ask: "The picture shows the CDF of X, the number of cups that a guest drinks. What is P(X ≤ 2)? P(X = 2)? And P(X > 1)?", fields: [{ label: "P(X ≤ 2)", answer: 0.9 }, { label: "P(X = 2)", answer: 0.4 }, { label: "P(X > 1)", answer: 0.5 }], by: "[0.9, 0.4, 0.5]", hint: "The height of a step is the probability of that value.", steps: ["At 2, the stairs reach 0.9.", "The step at 2 goes from 0.5 to 0.9, so it is 0.4 high.", "$1 - F(1) = 1 - 0.5 = 0.5$."], slips: [
      s([0.9, 0.9, 0.5], "[0.9, 0.9, 0.5]", "The first and the last are right. 0.9 belongs to all values up to 2. For 2 alone, take the height of the step."),
      s([0.9, 0.4, 0.1], "[0.9, 0.4, 0.1]", "The first two are right. 0.1 is what lies above 2. “More than 1” includes the 2."),
      s([0.5, 0.4, 0.5], "[0.5, 0.4, 0.5]", "At the step itself, the new height counts already: F(2) includes the 2."),
    ] },
    { id: "pb-c3-winners", title: "Winners among three", level: "Moderate", ask: "Three guests play, and each wins with probability $\\frac{1}{6}$, independently. W is the number of winners. What are P(W = 0), P(W = 3) and P(W ≥ 1), in percent? Two decimals are enough.", fields: [{ label: "W = 0, in %", answer: 57.87037 }, { label: "W = 3, in %", answer: 0.462963 }, { label: "W ≥ 1, in %", answer: 42.12963 }], by: "[(5/6)**3*100, (1/6)**3*100, (1-(5/6)**3)*100]", hint: "Multiply for “all lose” and for “all win”.", steps: ["$\\left(\\frac{5}{6}\\right)^3 = \\frac{125}{216} \\approx 57.87\\%$.", "$\\left(\\frac{1}{6}\\right)^3 = \\frac{1}{216} \\approx 0.46\\%$.", "$100\\% - 57.87\\% = 42.13\\%$."], slips: [
      s([50, 0.46, 50], "[50, 0.46, 50]", "You took $3 \\cdot \\frac{1}{6}$ for at least one winner. Cases with two winners are then counted twice."),
      s([57.87, 50, 42.13], "[57.87, 50, 42.13]", "The first and the last are right. For “all three win”, multiply the three chances."),
      s([57.87, 0.46, 99.54], "[57.87, 0.46, 99.54]", "The first two are right. “At least one” is the opposite of W = 0, and not of W = 3."),
    ] },
    { id: "pb-c3-table", title: "A price as a variable", level: "Moderate", ask: "A guest pays R rupees: 15 with probability 0.5, 20 with 0.3 and 25 with 0.2. What is P(R ≥ 20)? What is F(20)? And P(R = 17)?", fields: [{ label: "P(R ≥ 20)", answer: 0.5 }, { label: "F(20)", answer: 0.8 }, { label: "P(R = 17)", answer: 0 }], by: "[0.5, 0.8, 0]", hint: "F(20) means 20 rupees or less.", steps: ["$0.3 + 0.2 = 0.5$.", "$F(20) = 0.5 + 0.3 = 0.8$.", "Nothing costs 17 rupees, so the probability is 0."], slips: [
      s([0.5, 0.5, 0], "[0.5, 0.5, 0]", "F(20) includes the 20 itself."),
      s([0.2, 0.8, 0], "[0.2, 0.8, 0]", "“At least 20” includes the 20. You counted only what lies above."),
      s([0.5, 0.8, 0.4], "[0.5, 0.8, 0.4]", "The first two are right. A PMF gives nothing to values between its entries."),
    ] },
    { id: "pb-c3-hours", title: "A height above 1", level: "Moderate", ask: "A bus comes in the next quarter of an hour, and every moment is equally likely. Measure the time in hours. How high is the density? What is the probability that it comes within the first 0.1 hours?", fields: [{ label: "Height", answer: 4 }, { label: "Within 0.1 hours", answer: 0.4 }], by: "[4, 0.4]", hint: "A quarter of an hour is 0.25 hours. The area has to be 1.", steps: ["$\\frac{1}{0.25} = 4$. A density may be larger than 1.", "Area: $4 \\cdot 0.1 = 0.4$."], slips: [
      s([0.25, 0.025], "[0.25, 0.025]", "0.25 is the width. The height times the width has to be 1."),
      s([1, 0.1], "[1, 0.1]", "With the height 1, the area would be only 0.25. A density may be higher than 1."),
      s([4, 4], "[4, 4]", "The height is right. For the probability, multiply it by the width 0.1."),
    ] },
    { id: "pb-c3-triangle", title: "A rising density", level: "Moderate", ask: "The density of X rises in a straight line from 0 at x = 0 to its highest value at x = 4, and it is 0 elsewhere. How high is it at x = 4? And what is P(X ≤ 2)?", fields: [{ label: "Height at 4", answer: 0.5 }, { label: "P(X ≤ 2)", answer: 0.25 }], by: "[0.5, 0.25]", hint: "The area is a triangle. How high is the line at 2?", steps: ["$\\frac{4 \\cdot h}{2} = 1$, so $h = 0.5$.", "At 2, the line is at 0.25.", "The small triangle: $\\frac{2 \\cdot 0.25}{2} = 0.25$."], slips: [
      s([0.25, 0.125], "[0.25, 0.125]", "You worked with a rectangle. A triangle has only half of its area, so it has to be twice as high. Then the second answer doubles too."),
      s([0.5, 0.5], "[0.5, 0.5]", "The height is right. Up to 2 is half of the width, but the density is low there. Work out the small triangle."),
      s([0.5, 0.125], "[0.5, 0.125]", "The height is right. You multiplied $\\frac{2 \\cdot 0.25}{2}$ by one half too often."),
    ] },
    { id: "pb-c3-formula", title: "A CDF as a formula", level: "Hard", ask: "For $0 \\le x \\le 10$, $F(x) = \\frac{x^2}{100}$. What is P(X ≤ 5)? What is the density at x = 5? And below which x lie 81% of all values?", fields: [{ label: "P(X ≤ 5)", answer: 0.25 }, { label: "f(5)", answer: 0.1 }, { label: "81% lie below", answer: 9 }], by: "[0.25, 0.1, 9]", hint: "The density is the slope of F.", steps: ["$F(5) = \\frac{25}{100} = 0.25$.", "$f(x) = \\frac{2x}{100}$, so $f(5) = 0.1$.", "$\\frac{x^2}{100} = 0.81$, so $x = 9$."], slips: [
      s([0.5, 0.1, 9], "[0.5, 0.1, 9]", "The last two are right. Put 5 into the formula: it is squared."),
      s([0.25, 0.25, 9], "[0.25, 0.25, 9]", "F(5) is a probability. The density is the derivative of F at 5."),
      s([0.25, 0.1, 8.1], "[0.25, 0.1, 8.1]", "The first two are right. For the last one, solve $\\frac{x^2}{100} = 0.81$. It needs a root."),
    ] },
    { id: "pb-c3-constant", title: "Find the constant", level: "Hard", ask: "A density is $f(x) = c \\cdot x^2$ for x from 0 to 3, and 0 elsewhere. What is c? And what is P(X ≤ 1)? Two decimals are enough.", fields: [{ label: "c", answer: 0.111111 }, { label: "P(X ≤ 1)", answer: 0.037037 }], by: "[1/9, 1/27]", hint: "The integral of $x^2$ is $\\frac{x^3}{3}$.", steps: ["$c \\cdot \\frac{3^3}{3} = 9c = 1$, so $c = \\frac{1}{9} \\approx 0.11$.", "$\\frac{1}{9} \\cdot \\frac{1^3}{3} = \\frac{1}{27} \\approx 0.04$."], slips: [
      s([0.111111, 0.111111], "[1/9, 1/9]", "c is right. $\\frac{1}{9}$ is the height at 1. You need the area from 0 to 1."),
      s([0.333333, 0.111111], "[1/3, 1/9]", "You made the height or the width fit. The whole **area** has to be 1: $c \\cdot 9$."),
      s([0.111111, 0.333333], "[1/9, 1/3]", "c is right. The first third of the width isn’t a third of the area, because the curve is low there."),
    ] },
    { id: "pb-c3-max", title: "The larger of two dice", level: "Hard", ask: "M is the larger number of two dice, or the common number if they are equal. What is P(M ≤ 4)? And P(M = 4)? Two decimals are enough.", fields: [{ label: "P(M ≤ 4)", answer: 0.444444 }, { label: "P(M = 4)", answer: 0.194444 }], by: "[16/36, 7/36]", hint: "M ≤ 4 means that both dice show at most 4. Then use F(4) and F(3).", steps: ["Both at most 4: $4 \\cdot 4 = 16$ of 36, about 0.44.", "Both at most 3: $\\frac{9}{36}$.", "$P(M = 4) = \\frac{16}{36} - \\frac{9}{36} = \\frac{7}{36} \\approx 0.19$."], slips: [
      s([0.666667, 0.166667], "[4/6, 1/6]", "This would be right for a single die. Here, **both** have to stay at 4 or below."),
      s([0.444444, 0.222222], "[16/36, 8/36]", "The first one is right. With a 4 on one of the dice, (4, 4) is counted twice in $4 + 4$."),
      s([0.444444, 0.25], "[16/36, 9/36]", "The first one is right. $\\frac{9}{36}$ is P(M ≤ 3). Take it away from P(M ≤ 4)."),
    ] },
  ],
  "expectation/mean": [
    { id: "pb-wheel", title: "A wheel of fortune", level: "Easy", ask: "A wheel pays 0 rupees with probability 0.5, 10 rupees with 0.3 and 40 rupees with 0.2. What is the expected prize? What does the owner earn on average per game if a game costs 15 rupees?", fields: [{ label: "Expected prize", answer: 11 }, { label: "Gain per game", answer: 4 }], by: "[11, 4]", hint: "Multiply each prize by its probability. The 0 counts too.", steps: ["$0 \\cdot 0.5 + 10 \\cdot 0.3 + 40 \\cdot 0.2 = 0 + 3 + 8 = 11$.", "$15 - 11 = 4$ rupees."], slips: [
      s([16.666667, -1.666667], "[50/3, 15-50/3]", "You took the plain mean of the three prizes. They aren’t equally likely."),
      s([11, 11], "[11, 11]", "The prize is right. The owner takes 15 rupees and pays 11 on average."),
      s([25, -10], "[25, -10]", "You added 10 and 40 and halved the sum. Give each prize its own probability."),
    ] },
  ],
  "expectation/linear": [
    { id: "pb-bill", title: "An average bill", level: "Easy", ask: "A guest drinks X cups with E(X) = 1.4 and eats Y samosas with E(Y) = 0.9. A cup costs 15 rupees, a samosa 10, and each guest pays 2 rupees for the music. What is the expected bill? And that of 100 guests together?", fields: [{ label: "One guest", answer: 32 }, { label: "100 guests", answer: 3200 }], by: "[15*1.4+10*0.9+2, 100*32]", hint: "The bill is $15X + 10Y + 2$. Take the expected value of each part.", steps: ["$15 \\cdot 1.4 = 21$ and $10 \\cdot 0.9 = 9$.", "$21 + 9 + 2 = 32$ rupees.", "100 guests: $100 \\cdot 32 = 3200$."], slips: [
      s([30, 3000], "[30, 3000]", "You forgot the 2 rupees for the music. A fixed amount is added to the expected value."),
      s([59.5, 5950], "[25*2.3+2, 100*(25*2.3+2)]", "You multiplied the sum of the prices by the sum of the expected values. Each price belongs to its own variable."),
      s([32, 3002], "[32, 3002]", "The first one is right. The 2 rupees are paid by each guest, so they count 100 times."),
    ] },
  ],
  "expectation/variance": [
    { id: "pb-two-values", title: "Two values", level: "Moderate", ask: "X is 2 or 8, each with probability 0.5. What are the expected value, the variance and the standard deviation?", fields: [{ label: "E(X)", answer: 5 }, { label: "Var(X)", answer: 9 }, { label: "σ", answer: 3 }], by: "[5, 9, 3]", hint: "How far is each value from the expected value?", steps: ["$E(X) = 0.5 \\cdot 2 + 0.5 \\cdot 8 = 5$.", "Both values are 3 away: $\\text{Var}(X) = 0.5 \\cdot 9 + 0.5 \\cdot 9 = 9$.", "$\\sigma = \\sqrt{9} = 3$."], slips: [
      s([5, 34, 5.830952], "[5, 34, 34**0.5]", "34 is $E(X^2)$. Take the square of the expected value away: $34 - 25$."),
      s([5, 18, 4.242641], "[5, 18, 18**0.5]", "You added the squares. Each one has the probability 0.5."),
      s([5, 3, 1.732051], "[5, 3, 3**0.5]", "3 is the distance. The variance uses the **squared** distance."),
    ] },
  ],
  "expectation/many": [
    { id: "pb-shifts", title: "Nine evenings", level: "Moderate", ask: "An evening brings 200 rupees on average, with a standard deviation of 30. Nine evenings are independent. What is the expected total? What is the standard deviation of the total? And that of the average per evening?", fields: [{ label: "Expected total", answer: 1800 }, { label: "σ of the total", answer: 90 }, { label: "σ of the average", answer: 10 }], by: "[1800, 90, 10]", hint: "Variances add up, standard deviations don’t.", steps: ["$9 \\cdot 200 = 1800$.", "Variance of the total: $9 \\cdot 900 = 8100$, so $\\sigma = 90$.", "Average: $\\frac{30}{\\sqrt{9}} = 10$."], slips: [
      s([1800, 270, 30], "[1800, 270, 30]", "You multiplied the standard deviation by 9. Good and bad evenings balance each other in part, so it grows only by $\\sqrt{9} = 3$."),
      s([1800, 90, 30], "[1800, 90, 30]", "The first two are right. The average is the total divided by 9, and so is its spread."),
      s([1800, 8100, 10], "[1800, 8100, 10]", "8100 is the variance of the total. Take the root."),
    ] },
  ],
  "expectation/check": [
    { id: "pb-c4-die", title: "An odd die", level: "Easy", ask: "A die has the numbers 1, 1, 1, 2, 2 and 5 on its six sides. What is the expected value of one roll? And of the sum of three rolls?", fields: [{ label: "One roll", answer: 2 }, { label: "Three rolls", answer: 6 }], by: "[2, 6]", hint: "How likely is a 1? And a 5?", steps: ["$1 \\cdot \\frac{3}{6} + 2 \\cdot \\frac{2}{6} + 5 \\cdot \\frac{1}{6} = \\frac{12}{6} = 2$.", "Three rolls: $3 \\cdot 2 = 6$."], slips: [
      s([2.666667, 8], "[8/3, 8]", "You took the mean of 1, 2 and 5. The 1 is on three sides, and the 5 only on one."),
      s([2, 8], "[2, 8]", "The first one is right. $2^3$ would be a product. The expected values of a sum add up."),
      s([3.5, 10.5], "[3.5, 10.5]", "This holds for an ordinary die. Use the numbers of this one."),
    ] },
    { id: "pb-c4-insure", title: "An insurance", level: "Easy", ask: "On 3% of the festival days, a storm destroys the tent, which costs 20,000 rupees. What is the expected damage? An insurance costs 900 rupees. How much more is this than the expected damage?", fields: [{ label: "Expected damage", answer: 600 }, { label: "More, in rupees", answer: 300 }], by: "[600, 300]", hint: "With 97%, the damage is 0.", steps: ["$0.03 \\cdot 20000 + 0.97 \\cdot 0 = 600$ rupees.", "$900 - 600 = 300$. The owner pays 300 rupees on average to be rid of the risk."], slips: [
      s([20000, -19100], "[20000, -19100]", "20,000 is the worst case. The expected value also counts the 97% without damage."),
      s([6000, -5100], "[6000, -5100]", "3% is 0.03, and not 0.3."),
      s([600, 1500], "[600, 1500]", "The damage is right. For the difference, subtract."),
    ] },
    { id: "pb-c4-shift", title: "Another unit", level: "Easy", ask: "X has the expected value 20 and the standard deviation 4. Y = 3X + 5. What are the expected value, the standard deviation and the variance of Y?", fields: [{ label: "E(Y)", answer: 65 }, { label: "σ of Y", answer: 12 }, { label: "Var(Y)", answer: 144 }], by: "[65, 12, 144]", hint: "What does adding 5 do to the spread?", steps: ["$E(Y) = 3 \\cdot 20 + 5 = 65$.", "Adding 5 moves everything and changes no distance. The factor 3 stays: $\\sigma = 12$.", "$12^2 = 144$."], slips: [
      s([65, 17, 289], "[65, 17, 289]", "The expected value is right. Adding 5 moves all values equally, so the spread doesn’t grow."),
      s([65, 12, 48], "[65, 12, 48]", "The first two are right. The variance grows by the **square** of the factor: $9 \\cdot 16$."),
      s([60, 12, 144], "[60, 12, 144]", "The last two are right. The 5 is added to the expected value."),
    ] },
    { id: "pb-c4-square", title: "Mean of the squares", level: "Moderate", ask: "X is 0, 1 or 3 with the probabilities 0.5, 0.25 and 0.25. What are E(X), E(X²) and Var(X)?", fields: [{ label: "E(X)", answer: 1 }, { label: "E(X²)", answer: 2.5 }, { label: "Var(X)", answer: 1.5 }], by: "[1, 2.5, 1.5]", hint: "For E(X²), square the values and keep the probabilities.", steps: ["$E(X) = 0.25 + 0.75 = 1$.", "$E(X^2) = 0.25 \\cdot 1 + 0.25 \\cdot 9 = 2.5$.", "$2.5 - 1^2 = 1.5$."], slips: [
      s([1, 1, 0], "[1, 1, 0]", "$E(X^2)$ isn’t the square of $E(X)$. If it were, every variance would be 0."),
      s([1, 2.5, 2.5], "[1, 2.5, 2.5]", "The first two are right. Take $E(X)^2 = 1$ away."),
      s([1, 0.625, -0.375], "[1, 0.625, -0.375]", "You squared the probabilities as well. They stay as they are. And a variance is never negative."),
    ] },
    { id: "pb-c4-games", title: "Which game?", level: "Moderate", ask: "Game A pays 10 rupees for sure. Game B pays 100 rupees with probability 0.1, otherwise nothing. What is the expected value of B? What are the variances of A and of B?", fields: [{ label: "E(B)", answer: 10 }, { label: "Var(A)", answer: 0 }, { label: "Var(B)", answer: 900 }], by: "[10, 0, 900]", hint: "A has only one possible value. How far is it from its mean?", steps: ["$E(B) = 0.1 \\cdot 100 = 10$, as in game A.", "A never differs from 10, so its variance is 0.", "$E(B^2) = 0.1 \\cdot 10000 = 1000$, and $1000 - 100 = 900$."], slips: [
      s([10, 0, 1000], "[10, 0, 1000]", "1000 is $E(B^2)$. Take $10^2$ away."),
      s([10, 10, 900], "[10, 10, 900]", "A pays 10 every time. Without any difference, there is no spread."),
      s([10, 0, 30], "[10, 0, 30]", "30 is the standard deviation of B. The question asks for the variance."),
    ] },
    { id: "pb-c4-average", title: "How many are enough?", level: "Moderate", ask: "The time per order has a standard deviation of 24 seconds. How large is the standard deviation of the average of 16 independent orders? And how many orders do you need to get it down to 3 seconds?", fields: [{ label: "σ of the average of 16", answer: 6 }, { label: "Orders for 3 seconds", answer: 64 }], by: "[6, 64]", hint: "The spread falls with the root of n.", steps: ["$\\frac{24}{\\sqrt{16}} = 6$ seconds.", "$\\frac{24}{\\sqrt{n}} = 3$, so $\\sqrt{n} = 8$ and $n = 64$."], slips: [
      s([1.5, 8], "[1.5, 8]", "You divided by n itself. Divide by its root."),
      s([6, 8], "[6, 8]", "The first one is right. 8 is the root of n. Square it."),
      s([6, 32], "[6, 32]", "The first one is right. Half the spread needs four times as many orders, and not twice as many."),
    ] },
    { id: "pb-c4-choose", title: "Cook how many?", level: "Hard", ask: "A cook makes 1, 2 or 3 trays of samosas. The guests want 1, 2 or 3 trays, each with probability $\\frac{1}{3}$. A tray costs 100 rupees to make and brings 250 if it is sold. Unsold trays are lost. What is the expected gain with 1 tray, with 2 and with 3? Two decimals are enough.", fields: [{ label: "1 tray", answer: 150 }, { label: "2 trays", answer: 216.666667 }, { label: "3 trays", answer: 200 }], by: "[150, 250*(1+2+2)/3-200, 250*2-300]", hint: "With 2 trays, how many are sold if the guests want 1, 2 or 3?", steps: ["1 tray: always sold, $250 - 100 = 150$.", "2 trays: sold 1, 2, 2, on average $\\frac{5}{3}$. $250 \\cdot \\frac{5}{3} - 200 \\approx 216.67$.", "3 trays: sold 2 on average. $500 - 300 = 200$. So 2 trays are best."], slips: [
      s([150, 300, 450], "[150, 300, 450]", "You assumed that everything is sold. If only 1 tray is wanted, the others are lost."),
      s([150, 300, 200], "[150, 300, 200]", "1 and 3 trays are right. With 2 trays and a demand of 1, one tray is lost."),
      s([250, 416.666667, 500], "[250, 1250/3, 500]", "This is the income. Take the cost of the trays away, also of the unsold ones."),
    ] },
    { id: "pb-c4-minus", title: "A difference", level: "Hard", ask: "X and Y are independent. X has the variance 9, Y the variance 16. What is the standard deviation of X + Y? Of X − Y? And of 2X?", fields: [{ label: "σ of X + Y", answer: 5 }, { label: "σ of X − Y", answer: 5 }, { label: "σ of 2X", answer: 6 }], by: "[5, 5, 6]", hint: "Subtracting Y is adding −Y. What is the variance of −Y?", steps: ["$9 + 16 = 25$, so $\\sigma = 5$.", "$(-1)^2 \\cdot 16 = 16$, so the variances add up again: 5.", "$2 \\cdot 3 = 6$."], slips: [
      s([7, 1, 6], "[7, 1, 6]", "You added and subtracted the standard deviations 3 and 4. Add the variances, then take the root."),
      s([5, 5, 4.242641], "[5, 5, 18**0.5]", "The first two are right. 2X isn’t the sum of two independent variables. It is the same X twice, so the factor 2 stays whole."),
      s([5, 2.645751, 6], "[5, 7**0.5, 6]", "The first and the last are right. You subtracted the variances. But also in a difference, both variables scatter, so the variances add up."),
    ] },
    { id: "pb-c4-until", title: "Until the first winner", level: "Hard", ask: "A guest plays until the first win, but at most three times. Each game is won with probability 0.5 and costs 10 rupees. N is the number of games. What is P(N = 3)? What is E(N)? And how many rupees does the guest pay on average?", fields: [{ label: "P(N = 3)", answer: 0.25 }, { label: "E(N)", answer: 1.75 }, { label: "Rupees on average", answer: 17.5 }], by: "[0.25, 1.75, 17.5]", hint: "N is 3 whenever the first two games are lost, no matter how the third ends.", steps: ["Two losses first: $0.5 \\cdot 0.5 = 0.25$.", "$1 \\cdot 0.5 + 2 \\cdot 0.25 + 3 \\cdot 0.25 = 1.75$ games.", "$1.75 \\cdot 10 = 17.5$ rupees."], slips: [
      s([0.125, 1.375, 13.75], "[0.125, 1.375, 13.75]", "You counted only a win in the third game. After three games, it ends in any case."),
      s([0.25, 2, 20], "[0.25, 2, 20]", "The first one is right. 2 is the plain mean of 1, 2 and 3. Weigh them with their probabilities."),
      s([0.25, 1.75, 1.75], "[0.25, 1.75, 1.75]", "The first two are right. Each game costs 10 rupees."),
    ] },
  ],
  "distributions/bernoulli": [
    { id: "pb-yesno", title: "A single table", level: "Easy", ask: "A reserved table is taken with probability 0.9. X is 1 if the guests come, and 0 if not. What are the expected value and the variance of X? And for which p would the variance be largest?", fields: [{ label: "E(X)", answer: 0.9 }, { label: "Var(X)", answer: 0.09 }, { label: "p with the largest variance", answer: 0.5 }], by: "[0.9, 0.9*0.1, 0.5]", hint: "Put $p = 0.9$ into the two formulas. For the last one, ask when you are least sure.", steps: ["$E(X) = p = 0.9$.", "$\\text{Var}(X) = 0.9 \\cdot 0.1 = 0.09$.", "$p(1 - p)$ is largest in the middle, at 0.5."], slips: [
      s([0.9, 0.3, 0.5], "[0.9, 0.3, 0.5]", "0.3 is the standard deviation. The variance is $p(1 - p)$, without the root."),
      s([0.9, 0.09, 0.9], "[0.9, 0.09, 0.9]", "The first two are right. At 0.9, the result is almost sure. A large variance means that you hardly know what comes."),
      s([0.9, 0.81, 0.5], "[0.9, 0.81, 0.5]", "You worked out $p^2$. The second factor is the probability of the 0: $1 - p$."),
    ] },
  ],
  "distributions/binomial": [
    { id: "pb-three-of-five", title: "Three of five", level: "Moderate", ask: "Five guests are asked, and each one wants sugar with probability 0.6, independently. What is the probability that exactly three want sugar? What is the expected number? Two decimals are enough.", fields: [{ label: "Exactly 3", answer: 0.3456 }, { label: "Expected number", answer: 3 }], by: "[10*0.6**3*0.4**2, 3]", hint: "$\\binom{5}{3} = 10$ ways. How likely is one of them?", steps: ["One way: $0.6^3 \\cdot 0.4^2 = 0.216 \\cdot 0.16 = 0.03456$.", "10 ways: $0.3456 \\approx 0.35$.", "$np = 5 \\cdot 0.6 = 3$."], slips: [
      s([0.03456, 3], "[0.6**3*0.4**2, 3]", "This is the probability of one particular order. The three can be any of the five, so there are 10 ways."),
      s([2.16, 3], "[10*0.6**3, 3]", "The two others have to say no. Multiply by $0.4^2$ as well."),
      s([0.6, 3], "[0.6, 3]", "The expected number is right. But even the most likely number comes only in about a third of the cases."),
    ] },
  ],
  "distributions/uniform": [
    { id: "pb-bus", title: "The next bus", level: "Easy", ask: "A bus arrives between 0 and 12 minutes from now, and every moment is equally likely. What is the probability that you wait more than 9 minutes? What is the expected wait? And what is its standard deviation? Two decimals are enough.", fields: [{ label: "More than 9 minutes", answer: 0.25 }, { label: "Expected wait", answer: 6 }, { label: "σ", answer: 3.464102 }], by: "[3/12, 6, 12/math.sqrt(12)]", hint: "The density is $\\frac{1}{12}$ everywhere.", steps: ["From 9 to 12 are 3 of 12 minutes: 0.25.", "The middle: $\\frac{0 + 12}{2} = 6$.", "$\\sigma = \\sqrt{\\frac{12^2}{12}} = \\sqrt{12} \\approx 3.46$."], slips: [
      s([0.75, 6, 3.464102], "[0.75, 6, 12/math.sqrt(12)]", "The last two are right. 0.75 is the chance of 9 minutes **or less**."),
      s([0.25, 6, 12], "[0.25, 6, 12]", "The first two are right. 12 is the variance, $\\frac{12^2}{12}$. Take the root."),
      s([0.25, 6, 1], "[0.25, 6, 1]", "The first two are right. The width is squared before you divide by 12."),
    ] },
  ],
  "distributions/normal": [
    { id: "pb-bell", title: "Water in the kettle", level: "Moderate", ask: "The kettle holds water for 57 cups. The number of cups on a dry day follows a normal distribution with $\\mu = 52$ and $\\sigma = 5$. What is z? What is the probability that the water is enough? And with what probability are there between 47 and 57 cups? Use the table, and give two decimals.", fields: [{ label: "z", answer: 1 }, { label: "Enough", answer: 0.8413 }, { label: "Between 47 and 57", answer: 0.6827 }], by: "[1, 0.8413, 0.6827]", hint: "How many σ is 57 away from 52?", steps: ["$z = \\frac{57 - 52}{5} = 1$.", "$\\Phi(1) \\approx 0.84$.", "$\\Phi(1) - \\Phi(-1) \\approx 0.84 - 0.16 = 0.68$."], slips: [
      s([1, 0.6827, 0.6827], "[1, 0.6827, 0.6827]", "0.68 is the part within one σ on **both** sides. The water is enough on all quiet days too."),
      s([5, 0.8413, 0.6827], "[5, 0.8413, 0.6827]", "The last two are right. For z, divide the distance of 5 cups by σ."),
      s([1, 0.1587, 0.6827], "[1, 0.1587, 0.6827]", "0.16 is the chance that it is **not** enough."),
    ] },
  ],
  "distributions/check": [
    { id: "pb-c5-which", title: "Which pattern?", level: "Easy", ask: "Four situations: (1) the number of heads in 20 tosses, (2) the second at which a clock stops, any second being equally likely, (3) the heights of all grown men in a town, (4) one mail: spam or not. The patterns are Bernoulli = 1, binomial = 2, uniform = 3, normal = 4. Write the number of the pattern for each situation.", fields: [{ label: "Heads", answer: 2 }, { label: "Clock", answer: 3 }, { label: "Heights", answer: 4 }, { label: "Mail", answer: 1 }], by: "[2, 3, 4, 1]", hint: "One try? Many tries, counted? No preference? A hill around a middle?", steps: ["20 equal tries with yes or no, counted: binomial, 2.", "No second is preferred: uniform, 3.", "Many small influences around a middle: normal, 4. One yes or no: Bernoulli, 1."], slips: [
      s([1, 3, 4, 2], "[1, 3, 4, 2]", "Bernoulli and binomial are swapped. A single yes or no is Bernoulli."),
      s([4, 3, 4, 1], "[4, 3, 4, 1]", "The picture of 20 tosses does look like a bell. But the pattern with a fixed number of equal tries has its own name."),
      s([2, 4, 3, 1], "[2, 4, 3, 1]", "Uniform and normal are swapped. Uniform means that nothing is preferred, and heights do have a middle."),
    ] },
    { id: "pb-c5-moments", title: "Forty guests", level: "Easy", ask: "Each of 40 guests takes milk with probability 0.2, independently. What are the expected number, the variance, and the standard deviation? Two decimals are enough.", fields: [{ label: "Expected number", answer: 8 }, { label: "Variance", answer: 6.4 }, { label: "σ", answer: 2.529822 }], by: "[8, 6.4, math.sqrt(6.4)]", hint: "$np$ and $np(1 - p)$.", steps: ["$40 \\cdot 0.2 = 8$.", "$40 \\cdot 0.2 \\cdot 0.8 = 6.4$.", "$\\sqrt{6.4} \\approx 2.53$."], slips: [
      s([8, 8, 2.828427], "[8, 8, math.sqrt(8)]", "The variance has one more factor: $1 - p = 0.8$."),
      s([8, 1.6, 1.264911], "[8, 1.6, math.sqrt(1.6)]", "You used $np^2$. The second factor is $1 - p$."),
      s([32, 6.4, 2.529822], "[32, 6.4, math.sqrt(6.4)]", "The last two are right. 32 is the expected number of guests **without** milk."),
    ] },
    { id: "pb-c5-none", title: "No complaint at all", level: "Easy", ask: "Each of 10 orders goes wrong with probability 0.1, independently. What is the probability that none goes wrong? And that exactly one does? Two decimals are enough.", fields: [{ label: "None", answer: 0.348678 }, { label: "Exactly one", answer: 0.38742 }], by: "[0.9**10, 10*0.1*0.9**9]", hint: "$\\binom{10}{0} = 1$ and $\\binom{10}{1} = 10$.", steps: ["$0.9^{10} \\approx 0.35$.", "$10 \\cdot 0.1 \\cdot 0.9^9 \\approx 0.39$."], slips: [
      s([0, 1], "[0, 1]", "You expect 1 mistake on average. That doesn’t mean that there is always exactly one."),
      s([0.348678, 0.038742], "[0.9**10, 0.1*0.9**9]", "The first one is right. The wrong order can be any of the ten."),
      s([0.348678, 0.651322], "[0.9**10, 1-0.9**10]", "The first one is right. The second one is “at least one”."),
    ] },
    { id: "pb-c5-least", title: "At least four of five", level: "Moderate", ask: "Each of five helpers can come with probability 0.8, independently. The shift needs at least four. What is the probability that enough come? And that all five come? Two decimals are enough.", fields: [{ label: "At least 4", answer: 0.73728 }, { label: "All 5", answer: 0.32768 }], by: "[5*0.8**4*0.2+0.8**5, 0.8**5]", hint: "“At least 4” means 4 or 5. Add the two.", steps: ["4: $5 \\cdot 0.8^4 \\cdot 0.2 = 0.4096$.", "5: $0.8^5 = 0.32768 \\approx 0.33$.", "Together about 0.74."], slips: [
      s([0.4096, 0.32768], "[0.4096, 0.32768]", "The second one is right. With five helpers, there are enough too."),
      s([0.8, 0.32768], "[0.8, 0.32768]", "The second one is right. 0.8 holds for one helper, and here four must come."),
      s([2.37568, 0.32768], "[5*0.8**4+0.8**5, 0.8**5]", "The second one is right. If exactly four come, the fifth one stays away: multiply by 0.2 as well. A probability is never above 1."),
    ] },
    { id: "pb-c5-random", title: "Numbers from a computer", level: "Moderate", ask: "A program draws u evenly between 0 and 1. A model needs a random learning rate between 0.2 and 0.7, so you use $x = 0.2 + 0.5u$. What is x if u = 0.3? What is the expected value of x? And the probability that x is below 0.3?", fields: [{ label: "x for u = 0.3", answer: 0.35 }, { label: "E(x)", answer: 0.45 }, { label: "P(x < 0.3)", answer: 0.2 }], by: "[0.35, 0.45, 0.2]", hint: "x is uniform between 0.2 and 0.7.", steps: ["$0.2 + 0.5 \\cdot 0.3 = 0.35$.", "The middle: $\\frac{0.2 + 0.7}{2} = 0.45$.", "$\\frac{0.3 - 0.2}{0.5} = 0.2$."], slips: [
      s([0.35, 0.45, 0.1], "[0.35, 0.45, 0.1]", "The first two are right. The length 0.1 has to be divided by the whole width, 0.5."),
      s([0.35, 0.5, 0.2], "[0.35, 0.5, 0.2]", "0.5 is the expected value of u. Put it into the formula of x."),
      s([0.35, 0.45, 0.3], "[0.35, 0.45, 0.3]", "The first two are right. The numbers begin at 0.2, so the part below 0.3 is only 0.1 long."),
    ] },
    { id: "pb-c5-z", title: "Two kinds of days", level: "Moderate", ask: "Dry days: $\\mu = 52$, $\\sigma = 5$. Rainy days: $\\mu = 25$, $\\sigma = 4$. A dry day brings 42 cups, and a rainy day 31. What is z for each? Which is more unusual, the dry day (1) or the rainy day (2)?", fields: [{ label: "z, dry day", answer: -2 }, { label: "z, rainy day", answer: 1.5 }, { label: "More unusual", answer: 1 }], by: "[-2, 1.5, 1]", hint: "Distance from the mean, divided by σ. For “unusual”, the sign doesn’t matter.", steps: ["Dry: $\\frac{42 - 52}{5} = -2$.", "Rainy: $\\frac{31 - 25}{4} = 1.5$.", "2 is farther from 0 than 1.5, so the dry day."], slips: [
      s([-2, 1.5, 2], "[-2, 1.5, 2]", "The two values are right. −2 is smaller than 1.5, but it is farther from the middle."),
      s([2, 1.5, 1], "[2, 1.5, 1]", "42 lies **below** the mean of 52, so its z is negative."),
      s([-10, 6, 1], "[-10, 6, 1]", "These are the distances in cups. Divide them by the σ of each kind of day."),
    ] },
    { id: "pb-c5-milk", title: "How much milk?", level: "Hard", ask: "On rainy days, the cups follow a normal distribution with $\\mu = 25$ and $\\sigma = 4$. The milk should be enough with a probability of 97.7%, so $\\Phi(z) = 0.977$ and $z = 2$. For how many cups does Dev need milk? With what probability is milk for 29 cups enough? Two decimals are enough.", fields: [{ label: "Cups", answer: 33 }, { label: "Milk for 29 is enough", answer: 0.8413 }], by: "[33, 0.8413]", hint: "Turn the formula for z around: $x = \\mu + z\\sigma$.", steps: ["$25 + 2 \\cdot 4 = 33$ cups.", "$z = \\frac{29 - 25}{4} = 1$.", "$\\Phi(1) \\approx 0.84$."], slips: [
      s([27, 0.8413], "[27, 0.8413]", "The second one is right. z counts in σ, so 2 means $2 \\cdot 4$ cups."),
      s([33, 0.6827], "[33, 0.6827]", "The first one is right. 0.68 leaves out the very quiet days. The milk is enough on them too."),
      s([17, 0.8413], "[17, 0.8413]", "The second one is right. You went 2σ down. More safety needs more milk."),
    ] },
    { id: "pb-c5-overbook", title: "One table too many", level: "Hard", ask: "There are 4 tables, and each group shows up with probability 0.9, independently. The owner takes 5 reservations. With what probability do all five come? What is the expected number of groups? And how many tables are used on average, if at most 4 can be? Two decimals are enough.", fields: [{ label: "All 5 come", answer: 0.59049 }, { label: "Expected groups", answer: 4.5 }, { label: "Expected used tables", answer: 3.90951 }], by: "[0.9**5, 4.5, 4.5-0.9**5]", hint: "If all five come, one group has to stand. In all other cases, everybody gets a table.", steps: ["$0.9^5 = 0.59049 \\approx 0.59$.", "$5 \\cdot 0.9 = 4.5$.", "With 0.59, one group is too many. $4.5 - 0.59 = 3.91$ tables."], slips: [
      s([0.59049, 4.5, 4], "[0.59049, 4.5, 4]", "The first two are right. Sometimes only 3 groups come, so the average is below 4."),
      s([0.59049, 4.5, 4.5], "[0.59049, 4.5, 4.5]", "The first two are right. 4.5 tables on average isn’t possible with 4 tables."),
      s([0.9, 4.5, 3.6], "[0.9, 4.5, 3.6]", "0.9 holds for one group. For all five, multiply."),
    ] },
    { id: "pb-c5-approx", title: "A bell instead of a sum", level: "Hard", ask: "Of 400 guests, each one buys a sweet with probability 0.5, independently. What are the expected number and the standard deviation? The binomial distribution looks like a bell here. About how many percent of such evenings bring between 180 and 220 sweets? Use the 68–95–99.7 rule.", fields: [{ label: "Expected number", answer: 200 }, { label: "σ", answer: 10 }, { label: "Percent", answer: 95 }], by: "[200, 10, 95]", hint: "$\\sigma = \\sqrt{np(1 - p)}$. How many σ is 220 away?", steps: ["$400 \\cdot 0.5 = 200$.", "$\\sqrt{400 \\cdot 0.5 \\cdot 0.5} = \\sqrt{100} = 10$.", "180 and 220 are 2σ away, so about 95%."], slips: [
      s([200, 100, 95], "[200, 100, 95]", "100 is the variance. Take the root."),
      s([200, 10, 68], "[200, 10, 68]", "The first two are right. 68% lie within **one** σ, from 190 to 210."),
      s([200, 10, 10], "[200, 10, 10]", "The first two are right. 180 to 220 is 10% of the mean on each side, but what counts is the distance in σ."),
    ] },
  ],
  "several/joint": [
    { id: "pb-cells", title: "Read the table", level: "Easy", ask: "Look at the table of teas and samosas again. What is P(X = 2, Y = 1)? What is the probability that a guest orders 3 things or more, so X + Y ≥ 3? And of as many samosas as teas?", fields: [{ label: "P(X = 2, Y = 1)", answer: 0.15 }, { label: "P(X + Y ≥ 3)", answer: 0.4 }, { label: "P(X = Y)", answer: 0.45 }], by: "[0.15, 0.4, 0.45]", hint: "Mark the cells that fit, and add them.", steps: ["The cell in row 2 and column 1: 0.15.", "$X + Y \\ge 3$: (1, 2), (2, 1) and (2, 2), so $0.05 + 0.15 + 0.2 = 0.4$.", "X = Y: (1, 1) and (2, 2), so $0.25 + 0.2 = 0.45$."], slips: [
      s([0.05, 0.4, 0.45], "[0.05, 0.4, 0.45]", "The last two are right. You read (1, 2): one tea and two samosas. X counts the teas."),
      s([0.15, 0.2, 0.45], "[0.15, 0.2, 0.45]", "“3 or more” also includes exactly 3. Two cells have the sum 3."),
      s([0.15, 0.35, 0.45], "[0.15, 0.35, 0.45]", "The first and the last are right. One tea and two samosas also make 3."),
    ] },
  ],
  "several/marginal": [
    { id: "pb-margins", title: "The totals", level: "Easy", ask: "A joint distribution of X (0 or 1) and Y (0 or 1): P(0, 0) = 0.1, P(0, 1) = 0.3, P(1, 0) = 0.2, P(1, 1) = 0.4. What are P(X = 1), P(Y = 1) and E(X + Y)?", fields: [{ label: "P(X = 1)", answer: 0.6 }, { label: "P(Y = 1)", answer: 0.7 }, { label: "E(X + Y)", answer: 1.3 }], by: "[0.6, 0.7, 1.3]", hint: "Write the four numbers into a table, and add the rows and the columns.", steps: ["$P(X = 1) = 0.2 + 0.4 = 0.6$.", "$P(Y = 1) = 0.3 + 0.4 = 0.7$.", "$E(X + Y) = 0.6 + 0.7 = 1.3$. For that, you need only the margins."], slips: [
      s([0.7, 0.6, 1.3], "[0.7, 0.6, 1.3]", "The first two are swapped. In P(x, y), X stands first."),
      s([0.4, 0.4, 0.8], "[0.4, 0.4, 0.8]", "0.4 is the chance that **both** are 1. For X = 1 alone, Y may be anything."),
      s([0.6, 0.7, 0.42], "[0.6, 0.7, 0.42]", "The first two are right. You multiplied them. For the expected value of a sum, add."),
    ] },
  ],
  "several/conditional": [
    { id: "pb-row", title: "One row only", level: "Moderate", ask: "X is the weather (0 dry, 1 rainy), and Y the number of umbrellas a guest brings (0 or 1). P(0, 0) = 0.54, P(0, 1) = 0.06, P(1, 0) = 0.08, P(1, 1) = 0.32. What is P(Y = 1 | X = 1)? P(Y = 1 | X = 0)? And P(X = 1 | Y = 1)? Two decimals are enough.", fields: [{ label: "P(Y = 1 | X = 1)", answer: 0.8 }, { label: "P(Y = 1 | X = 0)", answer: 0.1 }, { label: "P(X = 1 | Y = 1)", answer: 0.842105 }], by: "[0.32/0.4, 0.06/0.6, 0.32/0.38]", hint: "Divide by the total of what stands after the bar.", steps: ["Rainy: $0.08 + 0.32 = 0.4$, and $\\frac{0.32}{0.4} = 0.8$.", "Dry: $\\frac{0.06}{0.6} = 0.1$.", "Umbrella: $0.06 + 0.32 = 0.38$, and $\\frac{0.32}{0.38} \\approx 0.84$."], slips: [
      s([0.32, 0.06, 0.32], "[0.32, 0.06, 0.32]", "These are the cells. For a condition, divide by the total of its row or column."),
      s([0.842105, 0.157895, 0.8], "[0.32/0.38, 0.06/0.38, 0.8]", "You divided by the total of the wrong direction. After the bar stands what is known."),
      s([0.8, 0.1, 0.8], "[0.8, 0.1, 0.8]", "The first two are right. For the last one, the umbrella is known: divide by $0.06 + 0.32$."),
    ] },
  ],
  "several/covariance": [
    { id: "pb-cov", title: "Umbrellas and rain", level: "Moderate", ask: "Take the same table: P(0, 0) = 0.54, P(0, 1) = 0.06, P(1, 0) = 0.08, P(1, 1) = 0.32. What are E(XY), Cov(X, Y) and the correlation ρ? Two decimals are enough for ρ, but keep three for the covariance.", fields: [{ label: "E(XY)", answer: 0.32 }, { label: "Cov(X, Y)", answer: 0.168 }, { label: "ρ", answer: 0.706506 }], by: "[0.32, 0.32-0.4*0.38, 0.168/math.sqrt(0.24*0.2356)]", hint: "XY is 1 only if both are 1. For a variable with 0 and 1, the variance is $p(1 - p)$.", steps: ["$E(XY) = 1 \\cdot 0.32 = 0.32$.", "$\\text{Cov} = 0.32 - 0.4 \\cdot 0.38 = 0.168$.", "$\\rho = \\frac{0.168}{\\sqrt{0.4 \\cdot 0.6 \\cdot 0.38 \\cdot 0.62}} \\approx 0.71$."], slips: [
      s([0.32, 0.32, 1], "[0.32, 0.32, 1]", "The first one is right. For the covariance, take $E(X) \\cdot E(Y)$ away."),
      s([0.152, 0, 0], "[0.152, 0, 0]", "$0.4 \\cdot 0.38$ would be E(XY) if the two were independent. Take it from the table."),
      s([0.32, 0.168, 2.971138], "[0.32, 0.168, 0.168/(0.24*0.2356)]", "The first two are right. Divide by the product of the **standard deviations**. The variances are $0.24$ and $0.2356$, so take the root. A correlation is never above 1."),
    ] },
  ],
  "several/check": [
    { id: "pb-c6-missing", title: "The empty cell", level: "Easy", ask: "In a joint distribution of X (0, 1) and Y (0, 1, 2), row X = 0 holds 0.1, 0.2, 0.1, and row X = 1 holds 0.25, 0.05 and c. What is c? What is P(X = 1)? And P(Y = 2)?", fields: [{ label: "c", answer: 0.3 }, { label: "P(X = 1)", answer: 0.6 }, { label: "P(Y = 2)", answer: 0.4 }], by: "[0.3, 0.6, 0.4]", hint: "All six cells together are 1.", steps: ["$1 - 0.7 = 0.3$.", "$0.25 + 0.05 + 0.3 = 0.6$.", "$0.1 + 0.3 = 0.4$."], slips: [
      s([0.7, 1, 0.8], "[0.7, 1, 0.8]", "0.7 is the sum of the known cells. c is what is missing to 1."),
      s([0.3, 0.6, 0.3], "[0.3, 0.6, 0.3]", "The first two are right. The column Y = 2 has two cells."),
      s([0.3, 0.3, 0.4], "[0.3, 0.3, 0.4]", "c is right, but P(X = 1) is the whole row."),
    ] },
    { id: "pb-c6-expect", title: "Cups and sweets", level: "Easy", ask: "X is the number of cups and Y the number of sweets of a guest. E(X) = 1.5, E(Y) = 0.8 and E(XY) = 1.5. A cup costs 15 rupees and a sweet 5. What is the expected bill? And what is Cov(X, Y)?", fields: [{ label: "Expected bill", answer: 26.5 }, { label: "Cov(X, Y)", answer: 0.3 }], by: "[26.5, 0.3]", hint: "For the bill, you need only the two expected values.", steps: ["$15 \\cdot 1.5 + 5 \\cdot 0.8 = 22.5 + 4 = 26.5$ rupees.", "$1.5 - 1.5 \\cdot 0.8 = 1.5 - 1.2 = 0.3$."], slips: [
      s([26.5, 1.5], "[26.5, 1.5]", "The bill is right. For the covariance, take $E(X) \\cdot E(Y)$ away."),
      s([46, 0.3], "[46, 0.3]", "The covariance is right. For the bill, multiply each price by its own expected value."),
      s([26.5, -0.3], "[26.5, -0.3]", "The bill is right. The order matters: first the mean of the product, then minus the product of the means."),
    ] },
    { id: "pb-c6-heat", title: "Read a heat map", level: "Easy", ask: "The picture shows how many of 100 guests came with X children (0, 1, 2) and ordered Y cakes (0, 1, 2). What is P(X = 1, Y = 1)? P(Y = 2)? And P(Y = 2 | X = 2)? Two decimals are enough.", fields: [{ label: "P(X = 1, Y = 1)", answer: 0.15 }, { label: "P(Y = 2)", answer: 0.25 }, { label: "P(Y = 2 | X = 2)", answer: 0.75 }], by: "[0.15, 0.25, 0.75]", hint: "The rows are the cakes, and the columns the children. For the last one, look only at one column.", steps: ["The cell for 1 child and 1 cake: 15 of 100, so 0.15.", "The row for 2 cakes: $2 + 8 + 15 = 25$, so 0.25.", "The column for 2 children: $1 + 4 + 15 = 20$. $\\frac{15}{20} = 0.75$."], slips: [
      s([0.15, 0.25, 0.15], "[0.15, 0.25, 0.15]", "The first two are right. 0.15 is the cell. Divide it by the 0.20 of all guests with 2 children."),
      s([0.15, 0.25, 0.6], "[0.15, 0.25, 0.6]", "The first two are right. You divided by the row. The condition is X = 2, a column."),
      s([0.15, 0.2, 0.75], "[0.15, 0.2, 0.75]", "The first and the last are right. For P(Y = 2), you added the column of 2 children. Y = 2 is a row."),
    ] },
    { id: "pb-c6-indep", title: "Independent or not?", level: "Moderate", ask: "P(X = 1) = 0.5 and P(Y = 1) = 0.4. What must the cell P(1, 1) be if X and Y are independent? And P(0, 0)? In reality, P(1, 1) = 0.1. What is Cov(X, Y) then?", fields: [{ label: "P(1, 1), independent", answer: 0.2 }, { label: "P(0, 0), independent", answer: 0.3 }, { label: "Cov, in reality", answer: -0.1 }], by: "[0.2, 0.3, -0.1]", hint: "Independent: each cell is the product of its two margins.", steps: ["$0.5 \\cdot 0.4 = 0.2$.", "$0.5 \\cdot 0.6 = 0.3$.", "$0.1 - 0.2 = -0.1$. They avoid each other."], slips: [
      s([0.9, 0.1, -0.1], "[0.9, 0.1, -0.1]", "The covariance is right. For the cells, multiply the margins. Don’t add them."),
      s([0.2, 0.3, 0.1], "[0.2, 0.3, 0.1]", "The first two are right. The covariance is $E(XY) - E(X)E(Y) = 0.1 - 0.2$, and that is negative."),
      s([0.2, 0.8, -0.1], "[0.2, 0.8, -0.1]", "0.8 is everything but the cell (1, 1). (0, 0) is a single cell: $0.5 \\cdot 0.6$."),
    ] },
    { id: "pb-c6-var", title: "Two stands on one day", level: "Moderate", ask: "X and Y are the cups of two stands. Var(X) = 25, Var(Y) = 16 and Cov(X, Y) = 10. What are Var(X + Y) and the correlation ρ? And what would Var(X + Y) be if the two were independent?", fields: [{ label: "Var(X + Y)", answer: 61 }, { label: "ρ", answer: 0.5 }, { label: "If independent", answer: 41 }], by: "[61, 0.5, 41]", hint: "$\\text{Var}(X + Y) = \\text{Var}(X) + \\text{Var}(Y) + 2\\,\\text{Cov}(X, Y)$.", steps: ["$25 + 16 + 20 = 61$.", "$\\frac{10}{5 \\cdot 4} = 0.5$.", "Without the covariance: $25 + 16 = 41$."], slips: [
      s([51, 0.5, 41], "[51, 0.5, 41]", "The last two are right. The covariance counts twice."),
      s([61, 0.025, 41], "[61, 0.025, 41]", "For ρ, divide by the standard deviations 5 and 4, and not by the variances."),
      s([41, 0.5, 41], "[41, 0.5, 41]", "Good and bad days come together at both stands here, so the sum scatters more."),
    ] },
    { id: "pb-c6-tower", title: "The mean of the means", level: "Moderate", ask: "On rainy days, a guest orders 1.2 cups on average, and on dry days 1.7. 40% of the guests come on rainy days. What is the average over all guests? Now compare a rainy and a dry day with 100 guests each. How many more cups do the guests drink on the dry day?", fields: [{ label: "All guests", answer: 1.5 }, { label: "More on the dry day", answer: 50 }], by: "[1.5, 50]", hint: "Weigh each conditional mean by the share of its guests.", steps: ["$0.4 \\cdot 1.2 + 0.6 \\cdot 1.7 = 0.48 + 1.02 = 1.5$.", "$100 \\cdot (1.7 - 1.2) = 50$."], slips: [
      s([1.45, 50], "[1.45, 50]", "The second one is right. The two kinds of guests aren’t equally many, so the plain mean is wrong."),
      s([1.4, 50], "[1.4, 50]", "The second one is right. You swapped the weights: 40% belongs to 1.2."),
      s([2.9, 50], "[2.9, 50]", "The second one is right. An average lies between 1.2 and 1.7."),
    ] },
    { id: "pb-c6-zero", title: "Zero covariance", level: "Hard", ask: "X is −1, 0 or 1, each with probability $\\frac{1}{3}$, and Y = X². What are E(XY) and Cov(X, Y)? What is P(Y = 1)? And P(Y = 1 | X = 0)? Two decimals are enough.", fields: [{ label: "E(XY)", answer: 0 }, { label: "Cov(X, Y)", answer: 0 }, { label: "P(Y = 1)", answer: 0.666667 }, { label: "P(Y = 1 | X = 0)", answer: 0 }], by: "[0, 0, 2/3, 0]", hint: "XY is X³ here.", steps: ["$E(X^3) = \\frac{-1 + 0 + 1}{3} = 0$, and $E(X) = 0$, so the covariance is 0.", "$P(Y = 1) = \\frac{2}{3} \\approx 0.67$.", "If X = 0, then Y = 0 for sure. So they are **not** independent, although the covariance is 0."], slips: [
      s([0, 0, 0.666667, 0.666667], "[0, 0, 2/3, 2/3]", "You used independence. But the covariance 0 doesn’t mean that. If X is 0, what is X²?"),
      s([0.666667, 0.666667, 0.666667, 0], "[2/3, 2/3, 2/3, 0]", "For E(XY), the signs matter: $(-1) \\cdot 1 = -1$."),
      s([0, 0, 0.333333, 0], "[0, 0, 1/3, 0]", "Y is 1 for X = 1 **and** for X = −1."),
    ] },
    { id: "pb-c6-chain", title: "Three things in a row", level: "Hard", ask: "It rains with 0.3. If it rains, the cart is late with 0.5. If it rains and the cart is late, the milk runs out with 0.8. What is the probability that all three happen? And if it rains, what is the probability that the cart is late and the milk runs out?", fields: [{ label: "All three", answer: 0.12 }, { label: "Both, given rain", answer: 0.4 }], by: "[0.3*0.5*0.8, 0.4]", hint: "Go along the branch. For the second question, the rain has already happened.", steps: ["$0.3 \\cdot 0.5 \\cdot 0.8 = 0.12$.", "$0.5 \\cdot 0.8 = 0.4$.", "Check: $\\frac{0.12}{0.3} = 0.4$."], slips: [
      s([1.6, 1.3], "[1.6, 1.3]", "You added. Along a branch, multiply."),
      s([0.12, 0.12], "[0.12, 0.12]", "The first one is right. For the second, the rain is known, so its 0.3 falls away."),
      s([0.12, 0.8], "[0.12, 0.8]", "The first one is right. 0.8 already takes the late cart as known."),
    ] },
    { id: "pb-c6-mix", title: "Half in each stand", level: "Hard", ask: "You put half of your money into each of two stands. The gains X and Y both have the variance 4. What is the variance of $\\frac{X + Y}{2}$ if Cov(X, Y) = 4? If it is 0? And if it is −4?", fields: [{ label: "Cov = 4", answer: 4 }, { label: "Cov = 0", answer: 2 }, { label: "Cov = −4", answer: 0 }], by: "[4, 2, 0]", hint: "First the variance of X + Y. Then the factor $\\frac{1}{2}$, squared.", steps: ["$\\frac{4 + 4 + 2 \\cdot 4}{4} = 4$: they always move together, and nothing is gained.", "$\\frac{8}{4} = 2$: half the variance.", "$\\frac{8 - 8}{4} = 0$: each loss is balanced by a gain."], slips: [
      s([8, 4, 0], "[8, 4, 0]", "The factor $\\frac{1}{2}$ counts squared in a variance. Divide by 4."),
      s([3, 2, 1], "[3, 2, 1]", "The covariance counts twice in the variance of a sum."),
      s([4, 4, 4], "[4, 4, 4]", "Only the first one is right. If the two don’t move together, a loss and a gain partly balance each other."),
    ] },
  ],
  "estimation/likelihood": [
    { id: "pb-like", title: "Which p explains it best?", level: "Moderate", ask: "Three of four tasters like a tea. The likelihood is $L(p) = p^3(1 - p)$. What is L(0.5)? L(0.75)? And L(0.9)? Give four decimals.", fields: [{ label: "L(0.5)", answer: 0.0625 }, { label: "L(0.75)", answer: 0.105469 }, { label: "L(0.9)", answer: 0.0729 }], by: "[0.0625, 0.75**3*0.25, 0.9**3*0.1]", hint: "Put each p into both factors.", steps: ["$0.125 \\cdot 0.5 = 0.0625$.", "$0.4219 \\cdot 0.25 \\approx 0.1055$.", "$0.729 \\cdot 0.1 = 0.0729$. The value 0.75 explains the data best."], slips: [
      s([0.125, 0.421875, 0.729], "[0.125, 0.421875, 0.729]", "You left out the taster who didn’t like it. Multiply by $1 - p$."),
      s([0.25, 0.421875, 0.2916], "[0.25, 0.421875, 0.2916]", "You multiplied by the 4 possible orders. That changes no comparison, but L was given without them."),
      s([0.0625, 0.011719, 0.0009], "[0.5*0.5**3, 0.75*0.25**3, 0.9*0.1**3]", "The powers are swapped: three people like the tea, so p stands there three times. At 0.5, this makes no difference."),
    ] },
  ],
  "estimation/log": [
    { id: "pb-mle", title: "Twelve of forty", level: "Moderate", ask: "Of 40 guests, 12 take the sweet tea. What is the maximum likelihood estimate of p? What is the slope of the log-likelihood, $\\frac{k}{p} - \\frac{n - k}{1 - p}$, at p = 0.2? And at p = 0.3?", fields: [{ label: "Estimate", answer: 0.3 }, { label: "Slope at 0.2", answer: 25 }, { label: "Slope at 0.3", answer: 0 }], by: "[0.3, 12/0.2-28/0.8, 0]", hint: "k = 12 and n − k = 28.", steps: ["$\\hat{p} = \\frac{12}{40} = 0.3$.", "At 0.2: $\\frac{12}{0.2} - \\frac{28}{0.8} = 60 - 35 = 25$. It goes up, so the top lies farther to the right.", "At 0.3: $\\frac{12}{0.3} - \\frac{28}{0.7} = 40 - 40 = 0$."], slips: [
      s([0.3, 95, 80], "[0.3, 95, 80]", "The estimate is right. The second fraction has a minus in front."),
      s([0.428571, 25, 0], "[12/28, 25, 0]", "The slopes are right. Divide by all 40 guests, and not by those who said no."),
      s([0.3, 25, 25], "[0.3, 25, 25]", "The first two are right. At the top of a hill, the slope is 0."),
    ] },
  ],
  "estimation/bell": [
    { id: "pb-fit", title: "Four evenings", level: "Moderate", ask: "Four evenings brought 50, 54, 56 and 60 cups. Fit a normal distribution. What are $\\hat{\\mu}$ and $\\hat{\\sigma}^2$ by maximum likelihood? And what would you get for the variance with n − 1? Two decimals are enough.", fields: [{ label: "μ̂", answer: 55 }, { label: "σ̂²", answer: 13 }, { label: "With n − 1", answer: 17.333333 }], by: "[55, 52/4, 52/3]", hint: "First the mean, then the squared distances from it.", steps: ["$\\hat{\\mu} = \\frac{220}{4} = 55$.", "Squared distances: $25 + 1 + 1 + 25 = 52$, and $\\frac{52}{4} = 13$.", "$\\frac{52}{3} \\approx 17.33$."], slips: [
      s([55, 17.333333, 13], "[55, 52/3, 13]", "The last two are swapped. Maximum likelihood divides by n."),
      s([55, 52, 17.333333], "[55, 52, 52/3]", "52 is the sum of the squared distances. Divide it by 4."),
      s([55, 3.605551, 17.333333], "[55, 13**0.5, 52/3]", "You gave the standard deviation. The question asks for $\\hat{\\sigma}^2$."),
    ] },
  ],
  "estimation/loss": [
    { id: "pb-nll", title: "The loss of a model", level: "Moderate", ask: "Three guests: the first two came back, the third didn’t. A model gave them 0.9, 0.8 and 0.3 for “comes back”. Which probability did it give to what really happened to guest 3? What is the likelihood of all three? And the mean loss, $-\\frac{1}{3}\\ln L$? Two decimals are enough.", fields: [{ label: "Guest 3", answer: 0.7 }, { label: "Likelihood", answer: 0.504 }, { label: "Mean loss", answer: 0.228393 }], by: "[0.7, 0.9*0.8*0.7, -math.log(0.504)/3]", hint: "Guest 3 didn’t come back. What did the model give to **that**?", steps: ["$1 - 0.3 = 0.7$.", "$0.9 \\cdot 0.8 \\cdot 0.7 = 0.504 \\approx 0.50$.", "$-\\frac{\\ln 0.504}{3} \\approx 0.23$."], slips: [
      s([0.3, 0.216, 0.510826], "[0.3, 0.216, -math.log(0.216)/3]", "0.3 was the chance of coming back, and guest 3 didn’t. Use $1 - 0.3$."),
      s([0.7, 0.504, 0.685179], "[0.7, 0.504, -math.log(0.504)]", "The first two are right. This is the sum of the losses. Divide it by 3."),
      s([0.7, 0.8, 0.223144], "[0.7, 0.8, -math.log(0.8)]", "You took the mean of the three probabilities. The likelihood multiplies them."),
    ] },
  ],
  "estimation/check": [
    { id: "pb-c7-plain", title: "The plain estimate", level: "Easy", ask: "Of 250 samosas, 15 are burnt. What is the maximum likelihood estimate for the probability of a burnt one? How many do you expect among the next 1,000?", fields: [{ label: "Estimate", answer: 0.06 }, { label: "Among 1,000", answer: 60 }], by: "[0.06, 60]", hint: "The estimate is the share that you saw.", steps: ["$\\frac{15}{250} = 0.06$.", "$1000 \\cdot 0.06 = 60$."], slips: [
      s([0.06383, 63.829787], "[15/235, 1000*15/235]", "You divided by the good samosas. Divide by all 250."),
      s([0.06, 15], "[0.06, 15]", "The first one is right. The next tray is four times as large, so expect more."),
      s([0.6, 600], "[0.6, 600]", "$\\frac{15}{250}$ is 0.06. Move the decimal point."),
    ] },
    { id: "pb-c7-curve", title: "Read the likelihood", level: "Easy", ask: "The picture shows the likelihood of p after 10 tasters. At which p is it highest? How many of the 10 liked the tea?", fields: [{ label: "Best p", answer: 0.4 }, { label: "Tasters who liked it", answer: 4 }], by: "[0.4, 4]", hint: "The best p is the share of the yeses.", steps: ["The top is above 0.4.", "$\\hat{p} = \\frac{k}{10} = 0.4$, so $k = 4$."], slips: [
      s([0.4, 6], "[0.4, 6]", "The first one is right. 6 is the number of those who did **not** like it."),
      s([1, 10], "[1, 10]", "The best p isn’t at the right end. Look for the highest point of the curve."),
      s([0.4, 0.4], "[0.4, 0.4]", "The first one is right. For the number of people, multiply by 10."),
    ] },
    { id: "pb-c7-log", title: "Products become sums", level: "Easy", ask: "A model gives the right answers the probabilities 0.5, 0.25 and 0.125. What is the likelihood? And what is its logarithm with the base 2? Give four decimals.", fields: [{ label: "Likelihood", answer: 0.015625 }, { label: "log₂", answer: -6 }], by: "[1/64, -6]", hint: "$\\log_2 0.5 = -1$. What are the other two?", steps: ["$\\frac{1}{2} \\cdot \\frac{1}{4} \\cdot \\frac{1}{8} = \\frac{1}{64} \\approx 0.0156$.", "$-1 - 2 - 3 = -6$."], slips: [
      s([0.875, -6], "[0.875, -6]", "The logarithm is right. The likelihood multiplies the probabilities."),
      s([0.015625, 6], "[1/64, 6]", "The first one is right. The logarithm of a number below 1 is negative."),
      s([0.015625, -2], "[1/64, -2]", "The first one is right. −2 is the mean of the three logarithms. The question asks for their sum."),
    ] },
    { id: "pb-c7-compare", title: "Two candidates", level: "Moderate", ask: "A game was won 2 times in 5. Compare p = 0.4 and p = 0.5 with $L(p) = p^2(1 - p)^3$. What is L(0.4)? What is L(0.5)? How many times as large is the first one? Give four decimals.", fields: [{ label: "L(0.4)", answer: 0.03456 }, { label: "L(0.5)", answer: 0.03125 }, { label: "Ratio", answer: 1.10592 }], by: "[0.16*0.216, 0.03125, 0.03456/0.03125]", hint: "Two wins and three losses.", steps: ["$0.4^2 \\cdot 0.6^3 = 0.16 \\cdot 0.216 = 0.0346$.", "$0.5^5 = 0.03125 \\approx 0.0313$.", "$\\frac{0.03456}{0.03125} \\approx 1.1059$. With only five games, 0.5 is almost as plausible."], slips: [
      s([0.02304, 0.03125, 0.73728], "[0.064*0.36, 0.03125, 0.02304/0.03125]", "The powers are swapped: p belongs to the 2 wins, and 1 − p to the 3 losses."),
      s([0.3456, 0.3125, 1.1059], "[0.3456, 0.3125, 1.1059]", "The ratio is right. You multiplied by the 10 orders, and L was given without them."),
      s([0.03456, 0.03125, 0.0033], "[0.03456, 0.03125, 0.0033]", "The first two are right. “How many times as large” asks for a quotient, and not for a difference."),
    ] },
    { id: "pb-c7-bell", title: "The filling machine", level: "Moderate", ask: "A machine fills cups. Five cups hold 198, 200, 201, 203 and 198 milliliters. What are the maximum likelihood estimates of μ and σ²? And what is $\\hat{\\sigma}$? Two decimals are enough.", fields: [{ label: "μ̂", answer: 200 }, { label: "σ̂²", answer: 3.6 }, { label: "σ̂", answer: 1.897367 }], by: "[200, 3.6, math.sqrt(3.6)]", hint: "The distances from 200 are −2, 0, 1, 3 and −2.", steps: ["$\\hat{\\mu} = \\frac{1000}{5} = 200$.", "$\\frac{4 + 0 + 1 + 9 + 4}{5} = \\frac{18}{5} = 3.6$.", "$\\sqrt{3.6} \\approx 1.90$."], slips: [
      s([200, 4.5, 2.12132], "[200, 4.5, math.sqrt(4.5)]", "You divided by n − 1. Maximum likelihood divides by n."),
      s([200, 18, 4.242641], "[200, 18, math.sqrt(18)]", "18 is the sum of the squares. Divide by the 5 cups."),
      s([200, 0, 0], "[200, 0, 0]", "The mean is right. The plain distances always balance out to 0. Square them first."),
    ] },
    { id: "pb-c7-loss", title: "The price of being sure", level: "Moderate", ask: "The loss of one answer is $-\\ln p$, where p is the probability that the model gave to the truth. What is the loss for p = 0.9? For p = 0.5? For p = 0.01? Two decimals are enough.", fields: [{ label: "p = 0.9", answer: 0.105361 }, { label: "p = 0.5", answer: 0.693147 }, { label: "p = 0.01", answer: 4.60517 }], by: "[-math.log(0.9), -math.log(0.5), -math.log(0.01)]", hint: "Use the natural logarithm of your calculator, and change the sign.", steps: ["$-\\ln 0.9 \\approx 0.11$.", "$-\\ln 0.5 \\approx 0.69$.", "$-\\ln 0.01 \\approx 4.61$. Being sure and wrong is expensive."], slips: [
      s([0.1, 0.5, 0.99], "[0.1, 0.5, 0.99]", "This is $1 - p$. The logarithm punishes a very wrong answer much harder."),
      s([-0.105361, -0.693147, -4.60517], "[math.log(0.9), math.log(0.5), math.log(0.01)]", "You lost the minus in front. A loss is never negative."),
      s([0.045757, 0.30103, 2], "[-math.log10(0.9), -math.log10(0.5), 2]", "You used the logarithm with the base 10. ln has the base e."),
    ] },
    { id: "pb-c7-wait", title: "Another formula, same way", level: "Hard", ask: "A guest plays until the first win. The probability that this takes k games is $(1 - p)^{k-1}p$. Three guests needed 2, 5 and 8 games. So $L(p) = p^3(1 - p)^{12}$. What is the maximum likelihood estimate? It is also the number of all wins divided by the number of all games. How many wins are that, and how many games?", fields: [{ label: "p̂", answer: 0.2 }, { label: "Wins", answer: 3 }, { label: "Games", answer: 15 }], by: "[0.2, 3, 15]", hint: "Take the logarithm, $3\\ln p + 12\\ln(1 - p)$, and set its derivative to 0.", steps: ["$\\frac{3}{p} - \\frac{12}{1 - p} = 0$, so $3(1 - p) = 12p$.", "$3 = 15p$, so $\\hat{p} = 0.2$.", "That is 3 wins in $2 + 5 + 8 = 15$ games."], slips: [
      s([0.25, 3, 12], "[0.25, 3, 12]", "12 is the number of **lost** games. The three wins belong to all games too."),
      s([0.6, 3, 5], "[0.6, 3, 5]", "5 is the mean number of games for one win. Three guests won, in 15 games together."),
      s([5, 3, 15], "[5, 3, 15]", "The last two are right. 5 is the mean number of games per win. A probability is never above 1."),
    ] },
    { id: "pb-c7-line", title: "Least squares again", level: "Hard", ask: "A line without an intercept, $\\hat{y} = wx$, misses by errors that follow a normal distribution. Then the maximum likelihood estimate minimizes $\\sum (y_i - wx_i)^2$. The data: (1, 2), (2, 5), (3, 7). What is w? And what is the sum of the squared errors for this w? Two decimals are enough.", fields: [{ label: "w", answer: 2.357143 }, { label: "Sum of squared errors", answer: 0.214286 }], by: "[33/14, 78-33**2/14]", hint: "Set the derivative to 0: $w = \\frac{\\sum x_i y_i}{\\sum x_i^2}$.", steps: ["$\\sum x_i y_i = 2 + 10 + 21 = 33$, and $\\sum x_i^2 = 1 + 4 + 9 = 14$.", "$w = \\frac{33}{14} \\approx 2.36$.", "The errors are −0.36, 0.29 and −0.07. Squared and added: about 0.21."], slips: [
      s([2.333333, 0.222222], "[14/6, 2/9]", "You divided the sum of the y by the sum of the x. Large x must count more: use $\\frac{\\sum xy}{\\sum x^2}$."),
      s([2.357143, 0], "[33/14, 0]", "The first one is right. The plain errors nearly balance, but the squares don’t."),
      s([2.5, 0.5], "[2.5, 0.5]", "You drew the line through a single point, the one in the middle. All three have a say."),
    ] },
    { id: "pb-c7-uniform", title: "The highest ticket", level: "Hard", ask: "Tickets are numbered from 1 to N, and N is unknown. Someone draws the numbers 14, 30 and 22, and puts each ticket back. For a given N ≥ 30, the likelihood is $\\left(\\frac{1}{N}\\right)^3$. What is the maximum likelihood estimate of N? How many times as plausible is it as N = 60?", fields: [{ label: "Estimate of N", answer: 30 }, { label: "Times as plausible as 60", answer: 8 }], by: "[30, 8]", hint: "Does $\\frac{1}{N^3}$ grow or fall with N?", steps: ["With fewer than 30 tickets, nobody could draw the 30.", "$\\frac{1}{N^3}$ falls with N, so take the smallest N that is allowed: 30.", "$\\frac{60^3}{30^3} = 2^3 = 8$."], slips: [
      s([44, 2.535687], "[44, (60/44)**3]", "Twice the mean is a clever estimate, but not the one with the highest likelihood. $\\frac{1}{N^3}$ is larger for 30 than for 44."),
      s([22, 8], "[22, 8]", "22 is the mean of the draws. But the 30 was drawn, so N can’t be smaller."),
      s([30, 2], "[30, 2]", "The first one is right. Three tickets were drawn, so the factor 2 counts three times."),
    ] },
  ],
  "information/surprise": [
    { id: "pb-bits", title: "Three messages", level: "Easy", ask: "How many bits of information are in a message with the probability $\\frac{1}{4}$? With $\\frac{1}{16}$? And with 1?", fields: [{ label: "1/4", answer: 2 }, { label: "1/16", answer: 4 }, { label: "1", answer: 0 }], by: "[2, 4, 0]", hint: "How often do you have to halve 1 until you get there?", steps: ["$\\frac{1}{4} = \\left(\\frac{1}{2}\\right)^2$: 2 bits.", "$\\frac{1}{16} = \\left(\\frac{1}{2}\\right)^4$: 4 bits.", "What is certain tells you nothing: $\\log_2 1 = 0$."], slips: [
      s([4, 16, 1], "[4, 16, 1]", "You turned the fractions around. Now take the logarithm: how many times do you double to get 4?"),
      s([-2, -4, 0], "[-2, -4, 0]", "The numbers are right, but the minus in $-\\log_2 p$ makes them positive."),
      s([2, 8, 0], "[2, 8, 0]", "$\\log_2 16$ is 4. $2 \\cdot 2 \\cdot 2 \\cdot 2 = 16$."),
    ] },
  ],
  "information/entropy": [
    { id: "pb-ent", title: "Four equal drinks", level: "Easy", ask: "At the Park, tea, chai, coffee and lassi are ordered equally often. What is the entropy in bits? Another stand sells only two drinks, with $\\frac{3}{4}$ and $\\frac{1}{4}$. What is its entropy? Two decimals are enough.", fields: [{ label: "Four equal drinks", answer: 2 }, { label: "3/4 and 1/4", answer: 0.811278 }], by: "[2, 0.75*math.log2(4/3)+0.5]", hint: "Weigh each surprise by its probability.", steps: ["Each drink has $\\log_2 4 = 2$ bits, and so has the average.", "$\\frac{3}{4} \\cdot \\log_2 \\frac{4}{3} \\approx 0.31$, and $\\frac{1}{4} \\cdot 2 = 0.5$.", "Together about 0.81 bits."], slips: [
      s([8, 2.415], "[8, 2.415]", "You added the surprises. Each one counts only with its probability."),
      s([2, 1.2075], "[2, 1.2075]", "The first one is right. For the second, you took the plain mean of the surprises 0.415 and 2. Weigh them with $\\frac{3}{4}$ and $\\frac{1}{4}$."),
      s([2, 1], "[2, 1]", "The first one is right. 1 bit would be right for two **equal** drinks. Here you can often guess."),
    ] },
  ],
  "information/cross": [
    { id: "pb-cross", title: "The wrong code", level: "Moderate", ask: "In reality, tea has $\\frac{1}{4}$ and coffee $\\frac{3}{4}$. The model believes tea $\\frac{3}{4}$ and coffee $\\frac{1}{4}$. What is the cross-entropy H(P, Q) in bits? What is the entropy H(P)? Two decimals are enough.", fields: [{ label: "H(P, Q)", answer: 1.603759 }, { label: "H(P)", answer: 0.811278 }], by: "[0.25*math.log2(4/3)+0.75*2, 0.75*math.log2(4/3)+0.25*2]", hint: "The weight comes from reality, the logarithm from the model.", steps: ["Tea: $\\frac{1}{4} \\cdot \\log_2 \\frac{4}{3} \\approx 0.10$. Coffee: $\\frac{3}{4} \\cdot \\log_2 4 = 1.5$.", "Together: about 1.60.", "With its own logarithms: $\\frac{1}{4} \\cdot 2 + \\frac{3}{4} \\cdot 0.415 \\approx 0.81$."], slips: [
      s([0.8113, 1.6038], "[0.8113, 1.6038]", "The two are swapped. The wrong code always costs more."),
      s([0.8113, 0.8113], "[0.8113, 0.8113]", "The second one is right. For the first, you used the same distribution twice. The logarithm must come from the model."),
      s([1.2075, 0.8113], "[1.2075, 0.8113]", "The second one is right. For the first, you took the plain mean of the lengths. Reality decides how often each one is sent."),
    ] },
  ],
  "information/kl": [
    { id: "pb-kl", title: "What is wasted?", level: "Moderate", ask: "A code costs 2.4 bits per order on average, and the entropy of the orders is 1.9 bits. What is the KL divergence? How many bits are wasted in 200 orders? And what would the KL divergence be with a perfect model?", fields: [{ label: "KL divergence", answer: 0.5 }, { label: "Wasted in 200 orders", answer: 100 }, { label: "Perfect model", answer: 0 }], by: "[0.5, 100, 0]", hint: "Price = what can’t be avoided + waste.", steps: ["$2.4 - 1.9 = 0.5$ bits.", "$200 \\cdot 0.5 = 100$ bits.", "A perfect model wastes nothing: 0."], slips: [
      s([0.5, 480, 0], "[0.5, 480, 0]", "480 bits is the whole price. The waste is only the part above the entropy."),
      s([0.5, 100, 1.9], "[0.5, 100, 1.9]", "The first two are right. 1.9 is what even the best code costs. The KL divergence is the waste."),
      s([-0.5, -100, 0], "[-0.5, -100, 0]", "Take the entropy away from the cross-entropy, and not the other way round."),
    ] },
  ],
  "information/check": [
    { id: "pb-c8-coin", title: "Coins and dice", level: "Easy", ask: "How many bits does it take to tell the result of one fair coin? Of three fair coins? And of one die with 8 equal sides?", fields: [{ label: "One coin", answer: 1 }, { label: "Three coins", answer: 3 }, { label: "8 sides", answer: 3 }], by: "[1, 3, 3]", hint: "Three coins have 8 equally likely results.", steps: ["$\\log_2 2 = 1$.", "$1 + 1 + 1 = 3$: the bits of independent messages add up.", "$\\log_2 8 = 3$, the same as three coins."], slips: [
      s([1, 8, 8], "[1, 8, 8]", "8 is the number of results. With 3 bits, you can already tell 8 apart."),
      s([1, 1, 3], "[1, 1, 3]", "Each coin is news of its own, so the bits add up."),
      s([1, 3, 4], "[1, 3, 4]", "The first two are right. $2^3 = 8$."),
    ] },
    { id: "pb-c8-code", title: "Read the code tree", level: "Easy", ask: "The tree shows a code for five messages. Left is 0 and right is 1. How many bits does the message C have? The probabilities are A $\\frac{1}{2}$, B $\\frac{1}{4}$, C $\\frac{1}{8}$, D $\\frac{1}{16}$ and E $\\frac{1}{16}$. What is the average length?", fields: [{ label: "Length of C", answer: 3 }, { label: "Average length", answer: 1.875 }], by: "[3, 1.875]", hint: "Count the steps from the top to each message.", steps: ["From the top to C, there are 3 steps.", "The lengths are 1, 2, 3, 4 and 4.", "$\\frac{1}{2} + \\frac{2}{4} + \\frac{3}{8} + \\frac{4}{16} + \\frac{4}{16} = 1.875$ bits."], slips: [
      s([3, 2.8], "[3, 2.8]", "The first one is right. 2.8 is the plain mean. Weigh each length by its probability."),
      s([2, 0.875], "[2, 0.875]", "Every length is one too short. Also count the first step."),
      s([3, 14], "[3, 14]", "The first one is right. 14 is the sum of the lengths."),
    ] },
    { id: "pb-c8-order", title: "Most to least uncertain", level: "Easy", ask: "Two drinks. Stand A sells them with 0.5 and 0.5, stand B with 0.9 and 0.1, stand C with 1 and 0. What is the entropy of A, of B and of C, in bits? Two decimals are enough.", fields: [{ label: "A", answer: 1 }, { label: "B", answer: 0.468996 }, { label: "C", answer: 0 }], by: "[1, -0.9*math.log2(0.9)-0.1*math.log2(0.1), 0]", hint: "For 0.9: $-\\log_2 0.9 \\approx 0.152$. For 0.1: $-\\log_2 0.1 \\approx 3.322$.", steps: ["A: 1 bit.", "B: $0.9 \\cdot 0.152 + 0.1 \\cdot 3.322 \\approx 0.47$.", "C: nothing is open, so 0."], slips: [
      s([1, 3.474, 0], "[1, 3.474, 0]", "For B, you added the surprises without their weights."),
      s([1, 1.737, 0], "[1, 1.737, 0]", "For B, you took the plain mean. The rare drink comes only in one of ten cases."),
      s([0, 0.469, 1], "[0, 0.469, 1]", "A and C are swapped. If the result is certain, there is no surprise."),
    ] },
    { id: "pb-c8-one", title: "A label is certain", level: "Moderate", ask: "A picture shows a cat. The model gives cat 0.6, dog 0.3 and bird 0.1. The truth is a distribution too: 1 for cat, 0 for the others. What is the cross-entropy in nats, so with ln? What is the entropy of the truth? And the KL divergence? Two decimals are enough.", fields: [{ label: "Cross-entropy", answer: 0.510826 }, { label: "Entropy of the truth", answer: 0 }, { label: "KL divergence", answer: 0.510826 }], by: "[-math.log(0.6), 0, -math.log(0.6)]", hint: "Only one term has a weight above 0.", steps: ["$-1 \\cdot \\ln 0.6 \\approx 0.51$.", "The truth is certain: 0.", "$0.51 - 0 = 0.51$. With certain labels, cross-entropy and KL divergence are the same."], slips: [
      s([0.897946, 0, 0.8979], "[-0.6*math.log(0.6)-0.3*math.log(0.3)-0.1*math.log(0.1), 0, 0.8979]", "The weights come from the truth, and not from the model. Cat has the weight 1."),
      s([0.736966, 0, 0.736966], "[-math.log2(0.6), 0, -math.log2(0.6)]", "This is right in bits. The question asks for nats, so use ln."),
      s([4.017384, 0, 4.0174], "[-math.log(0.6)-math.log(0.3)-math.log(0.1), 0, 4.0174]", "Dog and bird have the weight 0 in the truth, so their terms fall away."),
    ] },
    { id: "pb-c8-questions", title: "How many questions?", level: "Moderate", ask: "Someone thinks of a number from 1 to 32, all equally likely. You ask yes-or-no questions. How many do you need at least, to be sure? How many bits do you learn from a question whose two answers are equally likely? And how many from “Is it 7?”, on average? Two decimals are enough.", fields: [{ label: "Questions", answer: 5 }, { label: "Good question", answer: 1 }, { label: "“Is it 7?”", answer: 0.200622 }], by: "[5, 1, math.log2(32)/32-31/32*math.log2(31/32)]", hint: "The third one is the entropy of an answer with $\\frac{1}{32}$ and $\\frac{31}{32}$.", steps: ["$\\log_2 32 = 5$.", "Two equal answers: 1 bit.", "$\\frac{1}{32} \\cdot 5 + \\frac{31}{32} \\cdot 0.046 \\approx 0.20$ bits. It almost always says no."], slips: [
      s([5, 1, 5], "[5, 1, 5]", "The first two are right. You learn 5 bits only if the answer is yes. That is rare."),
      s([16, 1, 0.2], "[16, 1, 0.2]", "The last two are right. After one good question, 16 numbers are left. Go on halving."),
      s([31, 1, 0.2], "[31, 1, 0.2]", "The last two are right. 31 questions are needed if you ask for one number after the other. Halve instead."),
    ] },
    { id: "pb-c8-swap", title: "KL in both directions", level: "Moderate", ask: "P is (0.5, 0.5) and Q is (0.25, 0.75). What is KL(P ‖ Q) in bits? And KL(Q ‖ P)? Two decimals are enough.", fields: [{ label: "KL(P ‖ Q)", answer: 0.207519 }, { label: "KL(Q ‖ P)", answer: 0.188722 }], by: "[0.5*1+0.5*math.log2(0.5/0.75), 0.25*math.log2(0.5)+0.75*math.log2(1.5)]", hint: "$\\sum P(x)\\log_2\\frac{P(x)}{Q(x)}$. The first name gives the weights.", steps: ["$0.5 \\cdot \\log_2 2 + 0.5 \\cdot \\log_2 \\frac{2}{3} \\approx 0.5 - 0.29 = 0.21$.", "$0.25 \\cdot \\log_2 0.5 + 0.75 \\cdot \\log_2 1.5 \\approx -0.25 + 0.44 = 0.19$.", "The two directions aren’t equal."], slips: [
      s([0.2075, 0.2075], "[0.2075, 0.2075]", "The first one is right. The KL divergence isn’t a distance: with other weights, the result is another one."),
      s([1.2075, 1], "[1.2075, 1]", "These are the cross-entropies. Take the entropy of the first distribution away."),
      s([-0.2075, -0.1887], "[-0.2075, -0.1887]", "You turned the fractions around. The KL divergence is never negative."),
    ] },
    { id: "pb-c8-perplex", title: "As unsure as a die", level: "Hard", ask: "$2^H$ says with how many equal choices a source is comparable. It is called the perplexity. What is it for the orders with $\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{8}, \\frac{1}{8}$, whose entropy is 1.75 bits? For four equal drinks? And for a drink that is certain? Two decimals are enough.", fields: [{ label: "1.75 bits", answer: 3.363586 }, { label: "Four equal", answer: 4 }, { label: "Certain", answer: 1 }], by: "[2**1.75, 4, 1]", hint: "The entropy goes into the exponent.", steps: ["$2^{1.75} \\approx 3.36$.", "$2^2 = 4$.", "$2^0 = 1$: only one choice."], slips: [
      s([3.5, 4, 0], "[3.5, 4, 0]", "$2^{1.75}$ isn’t $2 \\cdot 1.75$. And $2^0$ is 1."),
      s([1.75, 2, 0], "[1.75, 2, 0]", "These are the entropies. Put them into the exponent of 2."),
      s([3.3636, 4, 0], "[3.3636, 4, 0]", "The first two are right. $2^0 = 1$."),
    ] },
    { id: "pb-c8-model", title: "Which model wastes less?", level: "Hard", ask: "Reality: $P = \\left(\\frac{1}{2}, \\frac{1}{4}, \\frac{1}{4}\\right)$. Model A says $\\left(\\frac{1}{4}, \\frac{1}{4}, \\frac{1}{2}\\right)$, model B $\\left(\\frac{1}{2}, \\frac{1}{8}, \\frac{3}{8}\\right)$. What is the cross-entropy of A? Of B? And the entropy of P? Two decimals are enough.", fields: [{ label: "Model A", answer: 1.75 }, { label: "Model B", answer: 1.603759 }, { label: "Entropy of P", answer: 1.5 }], by: "[1.75, 0.5+0.75+0.25*math.log2(8/3), 1.5]", hint: "Weights from P, code lengths from the model.", steps: ["A: $\\frac{1}{2} \\cdot 2 + \\frac{1}{4} \\cdot 2 + \\frac{1}{4} \\cdot 1 = 1.75$.", "B: $\\frac{1}{2} \\cdot 1 + \\frac{1}{4} \\cdot 3 + \\frac{1}{4} \\cdot 1.415 \\approx 1.60$.", "P: $\\frac{1}{2} \\cdot 1 + \\frac{1}{4} \\cdot 2 + \\frac{1}{4} \\cdot 2 = 1.5$. B wastes less."], slips: [
      s([1.5, 1.4056, 1.5], "[1.5, 1.4056, 1.5]", "You used the weights of the models. Reality decides how often a message comes."),
      s([0.25, 0.1038, 1.5], "[0.25, 0.1038, 1.5]", "These are the KL divergences. The cross-entropy also contains the 1.5 bits of the entropy."),
      s([1.666667, 1.805, 1.666667], "[5/3, 1.805, 5/3]", "You took the plain mean of the lengths. Weigh them with P."),
    ] },
    { id: "pb-c8-zero", title: "Never say never", level: "Hard", ask: "A model gives a drink the probability 0.001, but it is ordered in 1 of 10 cases. How many bits does each of these orders cost? How many bits per order is that on average, over all orders? With the probability 0.1, how many would it be on average? Two decimals are enough.", fields: [{ label: "Bits for one", answer: 9.965784 }, { label: "Average with 0.001", answer: 0.996578 }, { label: "Average with 0.1", answer: 0.332193 }], by: "[math.log2(1000), 0.1*math.log2(1000), 0.1*math.log2(10)]", hint: "$-\\log_2 0.001 = \\log_2 1000$.", steps: ["$\\log_2 1000 \\approx 9.97$ bits.", "$0.1 \\cdot 9.97 \\approx 1.00$ bit.", "$0.1 \\cdot \\log_2 10 \\approx 0.33$. With the probability 0, the price would be infinite."], slips: [
      s([9.9658, 9.9658, 3.3219], "[9.9658, 9.9658, 3.3219]", "The first one is right. For the average, these orders count only with the weight 0.1."),
      s([9.9658, 0.01, 0.3322], "[9.9658, 0.01, 0.3322]", "You weighed with the belief of the model, 0.001. Reality gives the weight: 0.1."),
      s([6.9078, 0.6908, 0.2303], "[6.9078, 0.6908, 0.2303]", "You used ln. That gives nats. For bits, use $\\log_2$."),
    ] },
  ],
  "counts-and-waits/poisson": [
    { id: "pb-pois", title: "A quiet minute", level: "Moderate", ask: "At noon, 2 guests per minute come to the gate on average, following a Poisson distribution. What is the probability that nobody comes in a minute? That exactly 2 come? What is the standard deviation of the number? Two decimals are enough.", fields: [{ label: "Nobody", answer: 0.135335 }, { label: "Exactly 2", answer: 0.270671 }, { label: "σ", answer: 1.414214 }], by: "[math.exp(-2), 2*math.exp(-2), math.sqrt(2)]", hint: "$P(X = k) = \\frac{\\lambda^k e^{-\\lambda}}{k!}$ with $\\lambda = 2$, and $e^{-2} \\approx 0.1353$.", steps: ["$k = 0$: $\\frac{1 \\cdot 0.1353}{1} \\approx 0.14$.", "$k = 2$: $\\frac{4 \\cdot 0.1353}{2} \\approx 0.27$.", "The variance is $\\lambda = 2$, so $\\sigma = \\sqrt{2} \\approx 1.41$."], slips: [
      s([0.1353, 0.5413, 1.4142], "[0.1353, 0.5413, 1.4142]", "The first and the last are right. You forgot to divide by $2! = 2$."),
      s([0.1353, 0.2707, 2], "[0.1353, 0.2707, 2]", "The first two are right. 2 is the variance. Take the root."),
      s([0, 1, 0], "[0, 1, 0]", "2 is only the average. Single minutes scatter around it."),
    ] },
  ],
  "counts-and-waits/exponential": [
    { id: "pb-expo", title: "The next guest", level: "Moderate", ask: "At noon, $\\lambda = 2$ guests come per minute. What is the expected wait for the next one, in minutes? What is the probability of waiting longer than 1 minute? And at most half a minute? Two decimals are enough.", fields: [{ label: "Expected wait", answer: 0.5 }, { label: "Longer than 1 minute", answer: 0.135335 }, { label: "At most 0.5 minutes", answer: 0.632121 }], by: "[0.5, math.exp(-2), 1-math.exp(-1)]", hint: "$P(T > t) = e^{-\\lambda t}$.", steps: ["$\\frac{1}{\\lambda} = 0.5$ minutes.", "$e^{-2} \\approx 0.14$.", "$1 - e^{-2 \\cdot 0.5} = 1 - e^{-1} \\approx 0.63$."], slips: [
      s([2, 0.1353, 0.6321], "[2, 0.1353, 0.6321]", "The last two are right. 2 is the number of guests per minute. The wait is its reciprocal."),
      s([0.5, 0.8647, 0.3679], "[0.5, 0.8647, 0.3679]", "The first one is right. You swapped “longer” and “at most”."),
      s([0.5, 0.1353, 0.5], "[0.5, 0.1353, 0.5]", "The first two are right. About 63% of the waits are shorter than the mean, and not half: a few long ones pull the mean up."),
    ] },
  ],
  "counts-and-waits/memory": [
    { id: "pb-memory", title: "Still waiting", level: "Moderate", ask: "Guests come at a rate of 3 per minute. You have waited for 1 minute, and nobody has come. What is the probability that you wait for at least another 0.5 minutes? How long is the expected wait from now on, in minutes? Two decimals are enough.", fields: [{ label: "At least 0.5 more", answer: 0.22313 }, { label: "Expected from now", answer: 0.333333 }], by: "[math.exp(-1.5), 1/3]", hint: "What does the past minute change?", steps: ["Nothing: the wait has no memory. $e^{-3 \\cdot 0.5} = e^{-1.5} \\approx 0.22$.", "$\\frac{1}{3} \\approx 0.33$ minutes, as at the beginning."], slips: [
      s([0.011109, 0.333333], "[math.exp(-4.5), 1/3]", "The second one is right. $e^{-4.5}$ is the chance of waiting 1.5 minutes from the **start**. The first minute has already happened."),
      s([0.2231, 0], "[0.2231, 0]", "The first one is right. Nobody is “due”. The next guest doesn’t know how long you have waited."),
      s([0.7769, 0.333333], "[0.7769, 1/3]", "The second one is right. 0.78 is the chance that somebody comes **within** the half minute."),
    ] },
  ],
  "counts-and-waits/check": [
    { id: "pb-d1-rate", title: "Change the time", level: "Easy", ask: "6 orders come per hour on average. What is λ for 10 minutes? For 3 hours? And how many minutes pass between two orders on average?", fields: [{ label: "λ for 10 minutes", answer: 1 }, { label: "λ for 3 hours", answer: 18 }, { label: "Minutes between two", answer: 10 }], by: "[1, 18, 10]", hint: "λ grows with the length of the time.", steps: ["$6 \\cdot \\frac{10}{60} = 1$.", "$6 \\cdot 3 = 18$.", "$\\frac{60}{6} = 10$ minutes."], slips: [
      s([6, 6, 10], "[6, 6, 10]", "The last one is right. λ belongs to one length of time. For another stretch, it changes."),
      s([1, 18, 6], "[1, 18, 6]", "The first two are right. 6 is the number per hour. Between two orders lies the sixth part of an hour."),
      s([60, 2, 10], "[60, 2, 10]", "The last one is right. A shorter time has fewer orders. Multiply 6 by the time in hours."),
    ] },
    { id: "pb-d1-kind", title: "Count or wait?", level: "Easy", ask: "Write 1 for Poisson and 2 for exponential: (a) the number of typos on a page, (b) the time until the phone rings, (c) the number of accidents in a month, (d) the distance to the next pothole on a road.", fields: [{ label: "a", answer: 1 }, { label: "b", answer: 2 }, { label: "c", answer: 1 }, { label: "d", answer: 2 }], by: "[1, 2, 1, 2]", hint: "Is it a whole number, or can it be 2.7 as well?", steps: ["Typos and accidents are counted: 1.", "The time and the distance until the next event are measured: 2."], slips: [
      s([2, 1, 2, 1], "[2, 1, 2, 1]", "The two are swapped. Poisson counts, and exponential measures a wait."),
      s([1, 2, 1, 1], "[1, 2, 1, 1]", "The first three are right. A distance is measured. It is a “wait” along the road."),
      s([1, 2, 2, 2], "[1, 2, 2, 2]", "Accidents in a month are counted, so they are whole numbers."),
    ] },
    { id: "pb-d1-one", title: "At least one", level: "Easy", ask: "A machine breaks down 0.5 times a month on average (Poisson). What is the probability of no breakdown in a month? And of at least one? Two decimals are enough.", fields: [{ label: "None", answer: 0.606531 }, { label: "At least one", answer: 0.393469 }], by: "[math.exp(-0.5), 1-math.exp(-0.5)]", hint: "“At least one” is the opposite of “none”.", steps: ["$e^{-0.5} \\approx 0.61$.", "$1 - 0.61 \\approx 0.39$."], slips: [
      s([0.5, 0.5], "[0.5, 0.5]", "0.5 is the expected number, and not a probability."),
      s([0.6065, 0.3033], "[0.6065, 0.3033]", "The first one is right. 0.30 is the chance of **exactly** one."),
      s([0.3935, 0.6065], "[0.3935, 0.6065]", "The two are swapped."),
    ] },
    { id: "pb-d1-sum", title: "Two gates", level: "Moderate", ask: "At gate A, 2 guests come per minute, at gate B 1, independently, both as Poisson counts. Together they are a Poisson count again. What is its λ? What is the probability that nobody comes at either gate in a minute? And that exactly 3 come together? Two decimals are enough.", fields: [{ label: "λ together", answer: 3 }, { label: "Nobody", answer: 0.049787 }, { label: "Exactly 3", answer: 0.224042 }], by: "[3, math.exp(-3), 4.5*math.exp(-3)]", hint: "The rates add up. $e^{-3} \\approx 0.0498$.", steps: ["$2 + 1 = 3$.", "$e^{-3} \\approx 0.05$, which is also $e^{-2} \\cdot e^{-1}$.", "$\\frac{27 \\cdot 0.0498}{6} \\approx 0.22$."], slips: [
      s([1.5, 0.22313, 0.125511], "[1.5, math.exp(-1.5), 0.5625*math.exp(-1.5)]", "You took the mean of the two rates. All guests of both gates count."),
      s([3, 0.0498, 1.344251], "[3, 0.0498, 27*math.exp(-3)]", "The first two are right. Divide by $3! = 6$. A probability is never above 1."),
      s([3, 0.503215, 0.224], "[3, math.exp(-2)+math.exp(-1), 0.224]", "For “nobody at A **and** nobody at B”, multiply the two chances."),
    ] },
    { id: "pb-d1-approx", title: "Many small chances", level: "Moderate", ask: "1,000 people walk by, and each one buys with probability 0.002, independently. What is λ? What is the probability that nobody buys, by the Poisson formula? And how large is the exact value, $0.998^{1000}$? Give four decimals.", fields: [{ label: "λ", answer: 2 }, { label: "Nobody, Poisson", answer: 0.135335 }, { label: "Nobody, exact", answer: 0.135065 }], by: "[2, math.exp(-2), 0.998**1000]", hint: "$\\lambda = np$.", steps: ["$1000 \\cdot 0.002 = 2$.", "$e^{-2} \\approx 0.1353$.", "$0.998^{1000} \\approx 0.1351$. The approximation is very close."], slips: [
      s([2, 0.5, 0.1351], "[2, 0.5, 0.1351]", "The first and the last are right. The formula for $k = 0$ is $e^{-\\lambda}$."),
      s([0.2, 0.818731, 0.1351], "[0.2, math.exp(-0.2), 0.1351]", "$1000 \\cdot 0.002$ is 2."),
      s([2, 0.8647, 0.8649], "[2, 0.8647, 0.8649]", "These are the chances that at least one person buys."),
    ] },
    { id: "pb-d1-median", title: "Half of the waits", level: "Moderate", ask: "Guests come at a rate of 0.5 per minute. After how many minutes has the next guest come with probability 0.5? What is the expected wait? Two decimals are enough.", fields: [{ label: "Median", answer: 1.386294 }, { label: "Expected wait", answer: 2 }], by: "[2*math.log(2), 2]", hint: "Solve $e^{-0.5t} = 0.5$ with the logarithm.", steps: ["$-0.5t = \\ln 0.5$, so $t = \\frac{\\ln 2}{0.5} \\approx 1.39$ minutes.", "$\\frac{1}{0.5} = 2$ minutes.", "The median is smaller than the mean, because the tail lies on the right."], slips: [
      s([2, 2], "[2, 2]", "The second one is right. With $t = 2$, the chance is already $1 - e^{-1} \\approx 0.63$."),
      s([1, 0.5], "[1, 0.5]", "0.5 is the rate. The wait is its reciprocal."),
      s([0.3466, 2], "[0.3466, 2]", "The second one is right. Divide $\\ln 2$ by the rate, and don’t multiply."),
    ] },
    { id: "pb-d1-order", title: "A break for tea", level: "Hard", ask: "Orders come at a rate of 4 per hour. Dev wants to leave for 15 minutes. What is the probability that no order comes in this time? For how many minutes may Dev leave if this probability should be 0.8? Two decimals are enough.", fields: [{ label: "No order in 15 minutes", answer: 0.367879 }, { label: "Minutes for 0.8", answer: 3.347153 }], by: "[math.exp(-1), -15*math.log(0.8)]", hint: "4 per hour is one per 15 minutes.", steps: ["$\\lambda = 1$ for 15 minutes, so $e^{-1} \\approx 0.37$.", "$e^{-t/15} = 0.8$, so $t = -15 \\cdot \\ln 0.8 \\approx 3.35$ minutes."], slips: [
      s([0, 3.3472], "[0, 3.3472]", "The second one is right. One order in 15 minutes is only the average."),
      s([0.632121, 3.3472], "[1-math.exp(-1), 3.3472]", "The second one is right. 0.63 is the chance that at least one order comes."),
      s([0.3679, 12], "[0.3679, 12]", "The first one is right. 12 minutes is 80% of a quarter of an hour, but the chance falls along a curve."),
    ] },
    { id: "pb-d1-observe", title: "What is the rate?", level: "Hard", ask: "Gita counts the guests in five minutes: 2, 4, 3, 6 and 5. The maximum likelihood estimate of λ is the mean, as before. What is it, per minute? With it, what is the probability of a minute without guests? And the expected gap, in seconds? Give three decimals for the probability.", fields: [{ label: "λ̂", answer: 4 }, { label: "No guest", answer: 0.018316 }, { label: "Gap in seconds", answer: 15 }], by: "[4, math.exp(-4), 15]", hint: "Divide the 20 guests by the 5 minutes.", steps: ["$\\frac{20}{5} = 4$ per minute.", "$e^{-4} \\approx 0.018$.", "$\\frac{60}{4} = 15$ seconds."], slips: [
      s([20, 0, 3], "[20, math.exp(-20), 3]", "20 is the count for five minutes. λ is per minute."),
      s([4, 0.25, 15], "[4, 0.25, 15]", "The first and the last are right. $\\frac{1}{4}$ is the expected gap in minutes, and not a probability."),
      s([4, 0, 15], "[4, 0, 15]", "Gita has never seen an empty minute, but it is possible: $e^{-4}$."),
    ] },
    { id: "pb-d1-server", title: "Two servers in a row", level: "Hard", ask: "A server runs on average 100 days until it fails, with an exponential distribution. What is the probability that it survives 100 days? It has already survived 100. What is the probability that it survives 100 more? And 200 days from the start? Two decimals are enough.", fields: [{ label: "100 days", answer: 0.367879 }, { label: "100 more", answer: 0.367879 }, { label: "200 from the start", answer: 0.135335 }], by: "[math.exp(-1), math.exp(-1), math.exp(-2)]", hint: "No memory: the age doesn’t count.", steps: ["$e^{-100/100} \\approx 0.37$.", "The same again: 0.37.", "Both together: $0.37 \\cdot 0.37 = e^{-2} \\approx 0.14$."], slips: [
      s([0.5, 0.5, 0.25], "[0.5, 0.5, 0.25]", "100 days is the mean, and not the median. Fewer than half of the servers reach the mean."),
      s([0.3679, 0.1353, 0.1353], "[0.3679, 0.1353, 0.1353]", "The first and the last are right. 0.14 counts from the start. The first 100 days are already over."),
      s([0.6321, 0.6321, 0.8647], "[0.6321, 0.6321, 0.8647]", "These are the chances that it fails within the time."),
    ] },
  ],
  "bayesian/prior": [
    { id: "pb-prior", title: "Two bowls", level: "Moderate", ask: "Bowl A has 80% sweet tickets, bowl B 40%. You draw from one of them, and before that, both are equally likely. The ticket is sweet. What is the posterior of bowl A? You put it back and draw again from the same bowl: sweet again. What is it now? Two decimals are enough.", fields: [{ label: "After one", answer: 0.666667 }, { label: "After two", answer: 0.8 }], by: "[0.8/1.2, 0.64/0.8]", hint: "Prior times likelihood, for each bowl. Then divide by the sum.", steps: ["$0.5 \\cdot 0.8 = 0.4$ and $0.5 \\cdot 0.4 = 0.2$, so $\\frac{0.4}{0.6} \\approx 0.67$.", "Again: $0.667 \\cdot 0.8$ against $0.333 \\cdot 0.4$, so 0.533 against 0.133.", "$\\frac{0.533}{0.667} = 0.8$."], slips: [
      s([0.4, 0.32], "[0.4, 0.32]", "You didn’t divide by the sum. A posterior has to add up to 1 over both bowls."),
      s([0.8, 0.8], "[0.8, 0.8]", "0.8 is the chance of a sweet ticket, given A. That is the likelihood."),
      s([0.6667, 0.6667], "[0.6667, 0.6667]", "The first one is right. The old posterior is the new prior. The second ticket changes it once more."),
    ] },
  ],
  "bayesian/beta": [
    { id: "pb-beta", title: "Counting beliefs", level: "Moderate", ask: "Your prior is Beta(2, 2). Then 9 of 12 people like a tea. Which α and which β does the posterior have? And what is its mean? Two decimals are enough.", fields: [{ label: "α", answer: 11 }, { label: "β", answer: 5 }, { label: "Mean", answer: 0.6875 }], by: "[11, 5, 11/16]", hint: "Add the likes to α, and the others to β.", steps: ["$\\alpha = 2 + 9 = 11$.", "$\\beta = 2 + 3 = 5$.", "$\\frac{11}{11 + 5} \\approx 0.69$."], slips: [
      s([11, 14, 0.44], "[11, 14, 11/25]", "You added all 12 people to β. Only the 3 who didn’t like it belong there."),
      s([9, 3, 0.75], "[9, 3, 0.75]", "This is only the data. The counts of the prior stay in the sum."),
      s([11, 5, 2.2], "[11, 5, 2.2]", "The first two are right. The mean is $\\frac{\\alpha}{\\alpha + \\beta}$."),
    ] },
  ],
  "bayesian/map": [
    { id: "pb-map", title: "The top of the curve", level: "Moderate", ask: "The posterior is Beta(11, 5), from the prior Beta(2, 2) and 9 of 12 likes. What is the MAP estimate? What is the maximum likelihood estimate? And what would MAP give for the prior Beta(1, 1)? Two decimals are enough.", fields: [{ label: "MAP", answer: 0.714286 }, { label: "MLE", answer: 0.75 }, { label: "MAP with Beta(1, 1)", answer: 0.75 }], by: "[10/14, 0.75, 0.75]", hint: "The top of a Beta distribution is at $\\frac{\\alpha - 1}{\\alpha + \\beta - 2}$.", steps: ["$\\frac{11 - 1}{16 - 2} = \\frac{10}{14} \\approx 0.71$.", "$\\frac{9}{12} = 0.75$.", "Beta(10, 4): $\\frac{9}{12} = 0.75$. A flat prior changes nothing."], slips: [
      s([0.6875, 0.75, 0.7143], "[0.6875, 0.75, 0.7143]", "These are the means of the posteriors, $\\frac{\\alpha}{\\alpha + \\beta}$. MAP is the place of the highest point."),
      s([0.7143, 0.75, 0.7143], "[0.7143, 0.75, 0.7143]", "The first two are right. With Beta(1, 1), the posterior is Beta(10, 4)."),
      s([0.75, 0.7143, 0.75], "[0.75, 0.7143, 0.75]", "The first two are swapped. MAP is pulled toward the prior, which has its middle at 0.5."),
    ] },
  ],
  "bayesian/check": [
    { id: "pb-d2-names", title: "Prior, likelihood, posterior", level: "Easy", ask: "Two recipes are possible, and before the test, recipe A has the probability 0.3. If A is used, a guest is happy with 0.9, and with B with 0.5. A guest is happy. What is the total probability of a happy guest? And the posterior of A? Two decimals are enough.", fields: [{ label: "Happy, in total", answer: 0.62 }, { label: "Posterior of A", answer: 0.435484 }], by: "[0.62, 0.27/0.62]", hint: "Prior times likelihood for A and for B.", steps: ["A: $0.3 \\cdot 0.9 = 0.27$. B: $0.7 \\cdot 0.5 = 0.35$.", "Together 0.62.", "$\\frac{0.27}{0.62} \\approx 0.44$. It has grown from 0.3."], slips: [
      s([1.4, 0.642857], "[1.4, 0.9/1.4]", "You left the prior out. A and B weren’t equally likely."),
      s([0.62, 0.27], "[0.62, 0.27]", "The first one is right. Divide 0.27 by it."),
      s([0.62, 0.9], "[0.62, 0.9]", "The first one is right. 0.9 is the likelihood: happy, given A."),
    ] },
    { id: "pb-d2-strength", title: "A stubborn prior", level: "Easy", ask: "Two people see the same 6 likes of 10. One has the prior Beta(1, 1), the other Beta(50, 50). What are the means of their posteriors? Two decimals are enough.", fields: [{ label: "Beta(1, 1)", answer: 0.583333 }, { label: "Beta(50, 50)", answer: 0.509091 }], by: "[7/12, 56/110]", hint: "Add 6 to α and 4 to β.", steps: ["Beta(7, 5): $\\frac{7}{12} \\approx 0.58$.", "Beta(56, 54): $\\frac{56}{110} \\approx 0.51$. This belief is worth 100 people, so ten more hardly move it."], slips: [
      s([0.6, 0.6], "[0.6, 0.6]", "This is the share in the data. The counts of the prior also belong to the sum."),
      s([0.583333, 0.583333], "[7/12, 7/12]", "The first one is right. The second prior has much larger counts."),
      s([0.6, 0.509259], "[0.6, 55/108]", "These are the tops of the curves, so the MAP estimates. The question asks for the means."),
    ] },
    { id: "pb-d2-three", title: "Three of three", level: "Easy", ask: "Three people taste, and all three like the tea. What is the maximum likelihood estimate? What is the mean of the posterior with the prior Beta(1, 1)? And with Beta(2, 2), the MAP estimate? Two decimals are enough.", fields: [{ label: "MLE", answer: 1 }, { label: "Mean, Beta(1, 1)", answer: 0.8 }, { label: "MAP, Beta(2, 2)", answer: 0.8 }], by: "[1, 0.8, 0.8]", hint: "The posteriors are Beta(4, 1) and Beta(5, 2).", steps: ["$\\frac{3}{3} = 1$: it says that nobody can ever dislike it.", "$\\frac{4}{5} = 0.8$.", "$\\frac{5 - 1}{7 - 2} = \\frac{4}{5} = 0.8$."], slips: [
      s([1, 1, 1], "[1, 1, 1]", "Only the first one is right. A prior keeps the estimate away from 1."),
      s([1, 0.8, 0.714286], "[1, 0.8, 5/7]", "The first two are right. $\\frac{5}{7}$ is the mean of Beta(5, 2). MAP takes the top."),
      s([1, 0.75, 0.8], "[1, 0.75, 0.8]", "The first and the last are right. The posterior is Beta(4, 1): α begins at 1 and gets 3."),
    ] },
    { id: "pb-d2-laplace", title: "A word that was never seen", level: "Moderate", ask: "A model counts words in 20 mails. “Prize” was in none of them. What is the maximum likelihood estimate of its probability? With add-one smoothing, you add 1 to the yeses and 1 to the noes. What is the estimate then? And if 5 of the 20 had contained it, with smoothing? Two decimals are enough.", fields: [{ label: "Plain", answer: 0 }, { label: "Smoothed", answer: 0.045455 }, { label: "5 of 20, smoothed", answer: 0.272727 }], by: "[0, 1/22, 6/22]", hint: "Two imagined mails are added: one with the word and one without.", steps: ["$\\frac{0}{20} = 0$: the word would be impossible.", "$\\frac{0 + 1}{20 + 2} = \\frac{1}{22} \\approx 0.05$.", "$\\frac{6}{22} \\approx 0.27$."], slips: [
      s([0, 0.047619, 0.285714], "[0, 1/21, 6/21]", "Below the line, both imagined mails count: $20 + 2$."),
      s([0, 0, 0.25], "[0, 0, 0.25]", "This is the plain share. Add the imagined mails."),
      s([0.05, 0.0455, 0.2727], "[0.05, 0.0455, 0.2727]", "The last two are right. The plain estimate is $\\frac{0}{20}$."),
    ] },
    { id: "pb-d2-update", title: "Bit by bit or at once", level: "Moderate", ask: "The prior is Beta(1, 1). On the first day, 3 of 4 people like the tea, on the second 5 of 10. Which posterior do you have in the evening of day two? And what is its mean? What would the mean be if all 14 answers had come at once? Two decimals are enough.", fields: [{ label: "α", answer: 9 }, { label: "β", answer: 7 }, { label: "Mean", answer: 0.5625 }, { label: "All at once", answer: 0.5625 }], by: "[9, 7, 9/16, 9/16]", hint: "After day one, it is Beta(4, 2). That is the prior for day two.", steps: ["Day two: $4 + 5 = 9$ and $2 + 5 = 7$.", "$\\frac{9}{16} \\approx 0.56$.", "8 likes of 14 at once: Beta(9, 7), the same."], slips: [
      s([6, 6, 0.5, 0.5625], "[6, 6, 0.5, 9/16]", "You started day two from the old prior again. Then day one is lost."),
      s([9, 7, 0.5625, 0.571429], "[9, 7, 9/16, 8/14]", "The first three are right. $\\frac{8}{14}$ is the share in the data. The prior also belongs to it."),
      s([9, 11, 0.45, 0.45], "[9, 11, 9/20, 9/20]", "On day two, 5 of 10 didn’t like it. β grows by 5, and not by 10."),
    ] },
    { id: "pb-d2-ridge", title: "A weight on a leash", level: "Moderate", ask: "A model has one weight w. The data alone would choose the minimum of $(w - 6)^2$. A normal prior around 0 adds $\\lambda w^2$. So the MAP estimate minimizes $(w - 6)^2 + \\lambda w^2$. What is it for λ = 0? For λ = 1? And for λ = 5?", fields: [{ label: "λ = 0", answer: 6 }, { label: "λ = 1", answer: 3 }, { label: "λ = 5", answer: 1 }], by: "[6, 3, 1]", hint: "Set the derivative to 0: $2(w - 6) + 2\\lambda w = 0$.", steps: ["$w(1 + \\lambda) = 6$, so $w = \\frac{6}{1 + \\lambda}$.", "λ = 0: 6. λ = 1: 3. λ = 5: 1.", "The stronger the prior, the closer the weight comes to 0."], slips: [
      s([6, 5, 1], "[6, 5, 1]", "The first and the last are right. The prior doesn’t subtract λ. Solve $2(w - 6) + 2w = 0$."),
      s([6, 6, 6], "[6, 6, 6]", "The prior also has a say. Take the derivative of both parts."),
      s([6, 12, 36], "[6, 12, 36]", "You multiplied by $1 + \\lambda$. The prior pulls toward 0, so w must become smaller."),
    ] },
    { id: "pb-d2-coin", title: "Is the coin bent?", level: "Hard", ask: "99 of 100 coins are fair. One always shows heads. You draw a coin and toss it 5 times: heads every time. What is the posterior of the bent coin? How many heads in a row are needed until it is above 0.5? Two decimals are enough.", fields: [{ label: "After 5 heads", answer: 0.244275 }, { label: "Heads needed", answer: 7 }], by: "[0.01/(0.01+0.99/32), 7]", hint: "Compare $0.01 \\cdot 1$ with $0.99 \\cdot \\left(\\frac{1}{2}\\right)^n$.", steps: ["Fair: $\\frac{0.99}{32} \\approx 0.0309$. Bent: 0.01.", "$\\frac{0.01}{0.0409} \\approx 0.24$.", "The bent one leads as soon as $2^n > 99$. $2^6 = 64$, $2^7 = 128$: 7 heads."], slips: [
      s([0.969697, 7], "[32/33, 7]", "The second one is right. You forgot that bent coins are rare: 1 of 100."),
      s([0.2443, 5], "[0.2443, 5]", "The first one is right. After 5 heads, the posterior is still below 0.5."),
      s([0.2443, 6], "[0.2443, 6]", "The first one is right. $2^6 = 64$ is still below 99."),
    ] },
    { id: "pb-d2-mean", title: "The new restaurant", level: "Hard", ask: "A site ranks restaurants by the share of good reviews. A has 2 of 2, B has 90 of 100. With the prior Beta(8, 2), which stands for “most are good”, what are the means of the posteriors? Which one is ranked first, A (1) or B (2)? Two decimals are enough.", fields: [{ label: "A", answer: 0.833333 }, { label: "B", answer: 0.890909 }, { label: "First", answer: 2 }], by: "[10/12, 98/110, 2]", hint: "Add the reviews to 8 and 2.", steps: ["A: Beta(10, 2), $\\frac{10}{12} \\approx 0.83$.", "B: Beta(98, 12), $\\frac{98}{110} \\approx 0.89$.", "B is first, although A has 100% good reviews."], slips: [
      s([1, 0.9, 1], "[1, 0.9, 1]", "These are the plain shares. Two reviews say very little. Use the prior."),
      s([0.8333, 0.8909, 1], "[0.8333, 0.8909, 1]", "The two means are right. Which one is larger?"),
      s([0.9, 0.8981, 1], "[0.9, 0.8981, 1]", "These are the tops of the curves. The question asks for the means."),
    ] },
    { id: "pb-d2-density", title: "The normalizer", level: "Hard", ask: "p is unknown, and the prior is flat: f(p) = 1 between 0 and 1. One taster likes the tea, so the likelihood is p. What is the area under prior times likelihood? What is the density of the posterior at p = 1? And the probability that p is above 0.5?", fields: [{ label: "Area", answer: 0.5 }, { label: "Density at p = 1", answer: 2 }, { label: "P(p > 0.5)", answer: 0.75 }], by: "[0.5, 2, 0.75]", hint: "The area under $p$ from 0 to 1 is a triangle.", steps: ["$\\int_0^1 p \\, dp = 0.5$.", "The posterior is $\\frac{p}{0.5} = 2p$, so 2 at p = 1.", "$\\int_{0.5}^1 2p \\, dp = 1 - 0.25 = 0.75$."], slips: [
      s([0.5, 1, 0.375], "[0.5, 1, 0.375]", "The first one is right. Divide by it, so that the area under the posterior is 1."),
      s([1, 1, 0.5], "[1, 1, 0.5]", "This is the prior. The taster has changed the belief."),
      s([0.5, 2, 0.5], "[0.5, 2, 0.5]", "The first two are right. The density rises, so more than half of the area lies on the right."),
    ] },
  ],
  "random-processes/chain": [
    { id: "pb-chain", title: "Two days ahead", level: "Moderate", ask: "After a rainy day, the next one is rainy with 0.6. After a dry day, with 0.2. Today is dry. What is the probability of rain tomorrow? And on the day after tomorrow?", fields: [{ label: "Tomorrow", answer: 0.2 }, { label: "The day after", answer: 0.28 }], by: "[0.2, 0.2*0.6+0.8*0.2]", hint: "For the day after, split into two cases: rain tomorrow, or not.", steps: ["Tomorrow: 0.2.", "Rain tomorrow, then rain: $0.2 \\cdot 0.6 = 0.12$. Dry, then rain: $0.8 \\cdot 0.2 = 0.16$.", "Together 0.28."], slips: [
      s([0.2, 0.04], "[0.2, 0.04]", "The first one is right. 0.04 would be $0.2 \\cdot 0.2$. After a rainy day, the chance is 0.6."),
      s([0.2, 0.12], "[0.2, 0.12]", "The first one is right. You counted only the way with rain tomorrow. A dry day in between is possible too."),
      s([0.2, 0.2], "[0.2, 0.2]", "The first one is right. The day after depends on what happens tomorrow, so both cases must be added."),
    ] },
  ],
  "random-processes/stationary": [
    { id: "pb-stationary", title: "Two machines", level: "Moderate", ask: "A machine works or is broken. If it works today, it is broken tomorrow with 0.1. If it is broken, it works tomorrow with 0.4. On which share of the days does it work in the long run? And how many broken days do you expect in 365?", fields: [{ label: "Share of working days", answer: 0.8 }, { label: "Broken days", answer: 73 }], by: "[0.8, 73]", hint: "In the long run, as much goes from “works” to “broken” as comes back: $0.1w = 0.4(1 - w)$.", steps: ["$0.1w = 0.4 - 0.4w$, so $0.5w = 0.4$ and $w = 0.8$.", "$365 \\cdot 0.2 = 73$ days."], slips: [
      s([0.9, 36.5], "[0.9, 36.5]", "0.9 is the chance of working tomorrow if it works **today**. A broken machine often stays broken."),
      s([0.2, 292], "[0.2, 292]", "This is the share of the broken days. Check the equation again."),
      s([0.5, 182.5], "[0.5, 182.5]", "There are two states, but they aren’t equally frequent. Compare the two flows."),
    ] },
  ],
  "random-processes/walk": [
    { id: "pb-walk", title: "A hundred steps", level: "Moderate", ask: "A walker takes 100 steps, each one meter forward or back with probability 0.5. What is the expected place? What is the standard deviation? And how many steps are needed until the standard deviation is 30 meters?", fields: [{ label: "Expected place", answer: 0 }, { label: "σ", answer: 10 }, { label: "Steps for 30 meters", answer: 900 }], by: "[0, 10, 900]", hint: "One step has the expected value 0 and the variance 1.", steps: ["$100 \\cdot 0 = 0$.", "The variances add up to 100, so $\\sigma = 10$.", "$\\sqrt{n} = 30$, so $n = 900$."], slips: [
      s([0, 100, 30], "[0, 100, 30]", "100 is the variance. The standard deviation is its root."),
      s([50, 10, 900], "[50, 10, 900]", "The last two are right. 50 is the number of steps forward. The 50 back take the walker home."),
      s([0, 10, 300], "[0, 10, 300]", "The first two are right. Three times as far needs nine times as many steps."),
    ] },
  ],
  "random-processes/check": [
    { id: "pb-d3-columns", title: "Read the matrix", level: "Easy", ask: "$T = \\begin{pmatrix} 0.7 & 0.5 \\\\ 0.3 & 0.5 \\end{pmatrix}$. The columns stand for today and the rows for tomorrow, first A, then B. What is the probability to go from A to B? From B to A? And what must each column add up to?", fields: [{ label: "A to B", answer: 0.3 }, { label: "B to A", answer: 0.5 }, { label: "Sum of a column", answer: 1 }], by: "[0.3, 0.5, 1]", hint: "Go to the column of today, and then down to the row of tomorrow.", steps: ["Column A, row B: 0.3.", "Column B, row A: 0.5.", "From each state, the walker goes somewhere: 1."], slips: [
      s([0.5, 0.3, 1], "[0.5, 0.3, 1]", "You read rows as today. Here, the columns are today."),
      s([0.3, 0.5, 1.2], "[0.3, 0.5, 1.2]", "The first two are right. 1.2 is the sum of the first **row**. It has no meaning."),
      s([0.7, 0.5, 1], "[0.7, 0.5, 1]", "0.7 is the chance to stay in A."),
    ] },
    { id: "pb-d3-diagram", title: "Read the chain", level: "Easy", ask: "The picture shows how a guest moves between three places at the festival, from one quarter of an hour to the next. One number is missing. What is it? And what is the probability to go from the gate to the stage, and from there to the food, in two steps?", fields: [{ label: "Missing number", answer: 0.3 }, { label: "Gate, stage, food", answer: 0.2 }], by: "[0.3, 0.2]", hint: "All arrows that leave a place add up to 1.", steps: ["From the stage: $1 - 0.5 - 0.2 = 0.3$ to stay.", "Gate to stage 0.4, stage to food 0.5: $0.4 \\cdot 0.5 = 0.2$."], slips: [
      s([0.7, 0.2], "[0.7, 0.2]", "The second one is right. 0.7 is the sum of the two arrows that leave. The missing one is the rest."),
      s([0.3, 0.9], "[0.3, 0.9]", "The first one is right. For two steps in a row, multiply."),
      s([0.6, 0.2], "[0.6, 0.2]", "The second one is right. You took the arrow that comes in from the gate. Only the ones that leave the stage add up to 1."),
    ] },
    { id: "pb-d3-step", title: "One step with vectors", level: "Easy", ask: "Today, 60% of the guests are at A and 40% at B. $T = \\begin{pmatrix} 0.7 & 0.5 \\\\ 0.3 & 0.5 \\end{pmatrix}$, columns from, rows to. Which shares are at A and at B after one step?", fields: [{ label: "A", answer: 0.62 }, { label: "B", answer: 0.38 }], by: "[0.62, 0.38]", hint: "Row times column.", steps: ["A: $0.7 \\cdot 0.6 + 0.5 \\cdot 0.4 = 0.42 + 0.2 = 0.62$.", "B: $0.3 \\cdot 0.6 + 0.5 \\cdot 0.4 = 0.18 + 0.2 = 0.38$."], slips: [
      s([0.54, 0.5], "[0.54, 0.5]", "You multiplied along the columns. The shares don’t add up to 1, so something is wrong."),
      s([0.42, 0.18], "[0.42, 0.18]", "You left out the guests who came from B."),
      s([0.6, 0.4], "[0.6, 0.4]", "Nothing has moved. Multiply the matrix by the vector."),
    ] },
    { id: "pb-d3-fix", title: "Where does it settle?", level: "Moderate", ask: "The same matrix: from A to B with 0.3, from B to A with 0.5. What are the long-run shares of A and B? If you start with everybody at B, what is the share of A in the long run? Give three decimals.", fields: [{ label: "A", answer: 0.625 }, { label: "B", answer: 0.375 }, { label: "A, starting at B", answer: 0.625 }], by: "[0.625, 0.375, 0.625]", hint: "Balance: $0.3a = 0.5b$ and $a + b = 1$.", steps: ["$0.3a = 0.5(1 - a)$, so $0.8a = 0.5$ and $a = 0.625$.", "$b = 0.375$.", "The start is forgotten: 0.625 again."], slips: [
      s([0.375, 0.625, 0.375], "[0.375, 0.625, 0.375]", "A and B are swapped. The way from B to A (0.5) is more likely than the way back (0.3), so A ends up with more."),
      s([0.625, 0.375, 0], "[0.625, 0.375, 0]", "The first two are right. Half of those at B already leave in the first step."),
      s([0.5, 0.5, 0.5], "[0.5, 0.5, 0.5]", "Equal shares don’t balance: 0.15 would leave A, and 0.25 would come."),
    ] },
    { id: "pb-d3-stay", title: "How long does the rain last?", level: "Moderate", ask: "After a rainy day, the next one is rainy with 0.6. It rains today. What is the probability that it also rains on the next two days? And how many rainy days in a row do you expect, counting today? (If something ends with probability q in each step, it takes $\\frac{1}{q}$ steps on average.)", fields: [{ label: "Two more", answer: 0.36 }, { label: "Rainy days in a row", answer: 2.5 }], by: "[0.36, 2.5]", hint: "With which probability does the rain end?", steps: ["$0.6 \\cdot 0.6 = 0.36$.", "It ends with $q = 0.4$, so $\\frac{1}{0.4} = 2.5$ days."], slips: [
      s([0.216, 2.5], "[0.216, 2.5]", "The second one is right. Today is already rainy, so only two steps are left."),
      s([0.36, 1.666667], "[0.36, 1/0.6]", "The first one is right. 0.6 is the chance that it goes on. It ends with 0.4."),
      s([1.2, 2.5], "[1.2, 2.5]", "The second one is right. Multiply the two steps. A probability is never above 1."),
    ] },
    { id: "pb-d3-drift", title: "A walk with a preference", level: "Moderate", ask: "Each step is +1 with probability 0.6 and −1 with 0.4. What are the expected value and the variance of one step? And the expected place after 50 steps?", fields: [{ label: "Expected value", answer: 0.2 }, { label: "Variance", answer: 0.96 }, { label: "After 50 steps", answer: 10 }], by: "[0.2, 0.96, 10]", hint: "$E(S^2) = 1$, because both squares are 1.", steps: ["$0.6 - 0.4 = 0.2$.", "$1 - 0.2^2 = 0.96$.", "$50 \\cdot 0.2 = 10$."], slips: [
      s([0.2, 1, 10], "[0.2, 1, 10]", "1 is $E(S^2)$. Take the square of the expected value away."),
      s([0.2, 0.24, 10], "[0.2, 0.24, 10]", "$p(1 - p)$ belongs to a variable with 0 and 1. Here the two values are 2 apart, so it is four times as large."),
      s([0.6, 0.96, 30], "[0.6, 0.96, 30]", "0.6 is the chance of a step forward. The steps back count too."),
    ] },
    { id: "pb-d3-trap", title: "A state without an exit", level: "Hard", ask: "A guest is at the stand (S), at the stage (B) or has gone home (H). From S: 0.5 to B, 0.5 to H. From B: 0.4 to S, 0.6 to H. Whoever is at home stays there. Start at S. What is the probability of being at home after one step? After two? And in the long run?", fields: [{ label: "After 1", answer: 0.5 }, { label: "After 2", answer: 0.8 }, { label: "Long run", answer: 1 }], by: "[0.5, 0.8, 1]", hint: "After one step, where can the guest be, except at home?", steps: ["One step: 0.5.", "Two steps: already at home 0.5, or through B: $0.5 \\cdot 0.6 = 0.3$. Together 0.8.", "Every way ends at home at some time: 1."], slips: [
      s([0.5, 0.3, 1], "[0.5, 0.3, 1]", "The first and the last are right. Whoever went home in the first step is still there."),
      s([0.5, 0.8, 0.8], "[0.5, 0.8, 0.8]", "The first two are right. In every round, more guests go home, and nobody comes back."),
      s([0.5, 0.25, 1], "[0.5, 0.25, 1]", "Going home in the second step leads through B, with 0.6. And add those who are already at home."),
    ] },
    { id: "pb-d3-doubly", title: "Three places in a circle", level: "Hard", ask: "Three places form a circle. In each step, a guest goes clockwise with 0.6, counterclockwise with 0.3, and stays with 0.1. What is the long-run share of each place? A guest starts at place 1. What is the probability of being at place 1 again after two steps? Two decimals are enough.", fields: [{ label: "Share of each", answer: 0.333333 }, { label: "Back after two steps", answer: 0.37 }], by: "[1/3, 0.37]", hint: "Every place gets 0.6 + 0.3 + 0.1 of equal shares. For two steps, list the ways that return.", steps: ["With equal shares, each place receives as much as it gives: $\\frac{1}{3}$.", "Stay twice: 0.01. There and back: $0.6 \\cdot 0.3 + 0.3 \\cdot 0.6 = 0.36$.", "Together 0.37."], slips: [
      s([0.333333, 0.19], "[1/3, 0.19]", "The first one is right. There are two ways out and back: first clockwise, or first counterclockwise."),
      s([0.6, 0.37], "[0.6, 0.37]", "The second one is right. No place is preferred, so all three have the same share."),
      s([0.333333, 0.333333], "[1/3, 1/3]", "The first one is right. That is the share after many steps. After two, the start still matters."),
    ] },
    { id: "pb-d3-rank", title: "Three pages", level: "Hard", ask: "A surfer clicks on links at random. Page A links to B and C, B links only to C, and C links only to A. Each link of a page is equally likely. What are the long-run shares of A, B and C?", fields: [{ label: "A", answer: 0.4 }, { label: "B", answer: 0.2 }, { label: "C", answer: 0.4 }], by: "[0.4, 0.2, 0.4]", hint: "Write one equation for each page: what comes in? A gets everything from C.", steps: ["$a = c$, $b = 0.5a$, $c = 0.5a + b$.", "With $a + b + c = 1$: $a + 0.5a + a = 2.5a = 1$.", "$a = 0.4$, $b = 0.2$, $c = 0.4$."], slips: [
      s([0.333333, 0.333333, 0.333333], "[1/3, 1/3, 1/3]", "B gets only half of the visits of A, so the shares can’t be equal."),
      s([0.25, 0.25, 0.5], "[0.25, 0.25, 0.5]", "You counted the links that lead to a page. What counts is also how often the page **before** is visited."),
      s([0.4, 0.4, 0.2], "[0.4, 0.4, 0.2]", "B and C are swapped. B gets visits only from A."),
    ] },
  ],
};
