import type { Problem, Slip } from "./math-problems.ts";

const s = (got: number[], by: string, teach: string): Slip => ({ got, by, teach });

/** The exercises inside the lessons of Descriptive statistics. The key is lesson/topic. Same form and same checks as lib/math-problems.ts. In `by`, `st` is Python’s statistics module. */
export const exercises: Record<string, Problem[]> = {
  "data-types/describe": [
    { id: "ds-rows", title: "Read a table", level: "Easy", ask: "The Market keeps a table of its own. It has one row for each of 120 guests, and three columns: drink, minutes of waiting, and grade. How many observations are there, how many variables, and how many entries does the whole table have?", fields: [{ label: "Observations", answer: 120 }, { label: "Variables", answer: 3 }, { label: "Entries", answer: 360 }], by: "[120, 3, 120*3]", hint: "What is one row? And what is one column?", steps: ["One row is one guest, so there are 120 observations.", "Each column is a variable: 3.", "Every guest has 3 entries: $120 \\cdot 3 = 360$."], slips: [
      s([3, 120, 360], "[3, 120, 360]", "The first two are swapped. A row is an observation, and a column is a variable."),
      s([120, 3, 123], "[120, 3, 120+3]", "The first two are right. Each guest has 3 entries, so multiply."),
      s([360, 3, 360], "[360, 3, 360]", "An observation is a whole row, and not a single entry. There are as many as there are guests."),
    ] },
  ],
  "data-types/kinds": [
    { id: "ds-kinds", title: "Sort six columns", level: "Easy", ask: "A table has six columns: the postal code, the temperature in °C, the size of the cup (small, medium, large), the number of guests, the name of the helper, and the minutes of waiting. How many of them are numeric, how many ordinal, and how many categorical?", fields: [{ label: "Numeric", answer: 3 }, { label: "Ordinal", answer: 1 }, { label: "Categorical", answer: 2 }], by: "[3, 1, 2]", hint: "Ask of each column: is a difference a real amount? If not, is there an order?", steps: ["Numeric: temperature, guests and minutes. A difference is a real amount.", "Ordinal: the size of the cup. It has an order, but no fixed distance.", "Categorical: the postal code and the helper. A postal code is a name written with digits."], slips: [
      s([4, 1, 1], "[4, 1, 1]", "You counted the postal code as numeric. Does one postal code minus another one mean anything?"),
      s([3, 0, 3], "[3, 0, 3]", "One of your categories has an order: small, medium, large."),
      s([2, 1, 3], "[2, 1, 3]", "One numeric column is missing. From 15 °C to 20 °C, it is 5 degrees, so the temperature is numeric, although its ratios mean nothing."),
      s([4, 0, 2], "[4, 0, 2]", "The size of the cup isn’t numeric. From small to medium, there is no amount that you could write down."),
    ] },
  ],
  "data-types/frequency": [
    { id: "ds-cards", title: "The cards of the Park", level: "Easy", ask: "At the Park, 25 guests gave a grade: 1 bad, 4 fair, 12 good and 8 great. What is the relative frequency of “good”? And what share of the guests said fair or worse?", fields: [{ label: "Good", answer: 0.48 }, { label: "Fair or worse", answer: 0.2 }], by: "[12/25, (1+4)/25]", hint: "Both shares have the same number below the line: all guests.", steps: ["$n = 1 + 4 + 12 + 8 = 25$.", "Good: $\\frac{12}{25} = 0.48$.", "Fair or worse: $\\frac{1 + 4}{25} = 0.2$."], slips: [
      s([12, 5], "[12, 5]", "These are the frequencies. For the shares, divide by the 25 guests."),
      s([0.48, 0.16], "[0.48, 4/25]", "The first one is right. “Fair or worse” includes the guest who said bad."),
      s([0.48, 0.8], "[0.48, (12+8)/25]", "The first one is right. For the second, you counted from the top: that is the share of “good or better”."),
      s([48, 20], "[48, 20]", "These are percentages, and they are correct. The question asks for shares from 0 to 1, so divide by 100."),
    ] },
  ],
  "data-types/histogram": [
    { id: "ds-bins", title: "Fill the bins", level: "Easy", ask: "Nine guests waited 1, 2, 4, 5, 5, 7, 9, 10 and 14 minutes. The bins are 5 minutes wide and begin at 0. A value on the border belongs to the higher bin. How many guests fall into each of the first three bins?", fields: [{ label: "From 0", answer: 3 }, { label: "From 5", answer: 4 }, { label: "From 10", answer: 2 }], by: "[sum(a<=v<a+5 for v in [1,2,4,5,5,7,9,10,14]) for a in (0,5,10)]", hint: "The first bin goes from 0 to just below 5.", steps: ["From 0 to under 5: 1, 2, 4. That is 3.", "From 5 to under 10: 5, 5, 7, 9. That is 4.", "From 10 to under 15: 10, 14. That is 2, and $3 + 4 + 2 = 9$."], slips: [
      s([5, 3, 1], "[sum(a<v<=a+5 for v in [1,2,4,5,5,7,9,10,14]) for a in (0,5,10)]", "You put the values on the border into the lower bin. Here, 5 belongs to the second bin, and 10 to the third."),
      s([3, 3, 2], "[3, 3, 2]", "The 5 appears twice, for two guests. Both have to be counted."),
      s([3, 5, 1], "[3, 5, 1]", "10 lies on the border between the second and the third bin, so it belongs to the third."),
    ] },
  ],
  "data-types/check": [
    { id: "ds-c1-read", title: "Read the picture", level: "Easy", ask: "The histogram shows how long the guests of the Station waited. How many guests are in it? And how many percent of them waited less than 10 minutes?", fields: [{ label: "Guests", answer: 20 }, { label: "Percent", answer: 75 }], by: "[6+9+4+1, (6+9)/20*100]", hint: "The height of a bar is a number of guests. Which bars lie to the left of 10?", steps: ["All bars: $6 + 9 + 4 + 0 + 0 + 1 = 20$ guests.", "Under 10 minutes: $6 + 9 = 15$.", "$\\frac{15}{20} = 75\\%$."], slips: [
      s([20, 15], "[20, 15]", "The number of guests is right. 15 is how many waited less than 10 minutes. How many percent of 20 is that?"),
      s([20, 45], "[20, 9/20*100]", "The number of guests is right. You counted only the bar from 5 to 10. Those who waited less than 5 minutes belong to it too."),
      s([20, 95], "[20, 19/20*100]", "The number of guests is right. The bar from 10 to 15 lies to the right of 10, so it doesn’t count."),
      s([4, 50], "[4, 2/4*100]", "You counted the bars. A bar isn’t one guest: its height says how many there are."),
    ] },
    { id: "ds-c1-sentences", title: "Seen or concluded?", level: "Easy", ask: "Five sentences about the 90 days: (1) “It rained on 30 days.” (2) “The busiest day had 135 cups.” (3) “Next year, a third of the days will be rainy.” (4) “On half of the days, there were 48 cups or fewer.” (5) “People in all towns drink less tea when it rains.” How many of them are descriptive, and how many inferential?", fields: [{ label: "Descriptive", answer: 3 }, { label: "Inferential", answer: 2 }], by: "[3, 2]", hint: "Which sentences could you check by counting in the notebook?", steps: ["1, 2 and 4 can be counted in the notebook. They are descriptive.", "3 is about days that haven’t happened yet.", "5 is about other towns. Both go beyond the data, so they are inferential."], slips: [
      s([4, 1], "[4, 1]", "One sentence more goes beyond the notebook. Is it about other days, or about other towns?"),
      s([2, 3], "[2, 3]", "“On half of the days” sounds like an estimate, but it can be counted in the notebook."),
      s([5, 0], "[5, 0]", "Two of the sentences are about something that isn’t in the notebook."),
    ] },
    { id: "ds-c1-towns", title: "Which place is rainier?", level: "Easy", ask: "Here, it rained on 30 of 90 days. In another town, it rained on 40 of 160 days. How many percent is that in each place? Two decimals are enough.", fields: [{ label: "Here", answer: 33.3333 }, { label: "Other town", answer: 25 }], by: "[30/90*100, 40/160*100]", hint: "Divide by all days, and not by the dry ones.", steps: ["Here: $\\frac{30}{90} \\approx 33.33\\%$.", "There: $\\frac{40}{160} = 25\\%$.", "It has more rainy days, but a smaller share of them."], slips: [
      s([50, 33.3333], "[30/60*100, 40/120*100]", "You divided by the dry days. A relative frequency is a share of **all** days."),
      s([30, 40], "[30, 40]", "These are the frequencies. The two places have different numbers of days, so you need shares."),
      s([0.3333, 0.25], "[1/3, 0.25]", "The shares are right. As percentages, they are 100 times as large."),
    ] },
    { id: "ds-c1-missing", title: "A blot on the table", level: "Moderate", ask: "80 orders have these relative frequencies: tea 0.45, chai 0.30, lassi 0.10. The entry for coffee can’t be read. What is it? And how many orders of coffee were there?", fields: [{ label: "Share of coffee", answer: 0.15 }, { label: "Orders", answer: 12 }], by: "[1-0.45-0.3-0.1, 80*0.15]", hint: "What must all shares add up to?", steps: ["The known shares add up to $0.45 + 0.30 + 0.10 = 0.85$.", "So $1 - 0.85 = 0.15$ is left for coffee.", "$0.15 \\cdot 80 = 12$ orders."], slips: [
      s([0.15, 15], "[0.15, 15]", "The share is right. It is 15%, but of 80 orders and not of 100."),
      s([0.25, 20], "[1-0.45-0.3, 20]", "You forgot the lassi. Its 0.10 has to be taken away too."),
      s([0.85, 68], "[0.85, 68]", "That is the sum of the other three. Coffee is what is missing to reach 1."),
    ] },
    { id: "ds-c1-twice", title: "Twice as warm?", level: "Moderate", ask: "On Monday, it was 10 °C and 12 guests came. On Tuesday, it was 20 °C and 24 guests came. Only one of the two may be called “twice as much”. What is the factor for the guests? And by how many degrees did the temperature rise?", fields: [{ label: "Factor for the guests", answer: 2 }, { label: "Degrees", answer: 10 }], by: "[24/12, 20-10]", hint: "Which of the two has a zero that means “none”?", steps: ["0 guests means nobody, so ratios make sense: $\\frac{24}{12} = 2$.", "0 °C doesn’t mean “no warmth”. Here, only the difference makes sense.", "$20 - 10 = 10$ degrees."], slips: [
      s([2, 2], "[2, 2]", "The factor is right. For the temperature, the question asks for degrees. 20 °C isn’t twice as warm as 10 °C."),
      s([12, 10], "[12, 10]", "The degrees are right. 12 is the difference between the guests. The factor is 24 divided by 12."),
      s([0.5, 10], "[0.5, 10]", "The degrees are right. For the factor, divide the new number by the old one."),
    ] },
    { id: "ds-c1-running", title: "From the running total", level: "Moderate", ask: "60 guests gave 1 to 5 stars. The cumulative relative frequencies are 0.10, 0.25, 0.55, 0.85 and 1. How many guests gave exactly 4 stars? And how many gave at least 4?", fields: [{ label: "Exactly 4", answer: 18 }, { label: "At least 4", answer: 27 }], by: "[(0.85-0.55)*60, (1-0.55)*60]", hint: "The entry for 4 stars contains all the guests with 1, 2 and 3 stars as well.", steps: ["Exactly 4: $0.85 - 0.55 = 0.30$ of the guests.", "$0.30 \\cdot 60 = 18$.", "At least 4: $1 - 0.55 = 0.45$, and $0.45 \\cdot 60 = 27$."], slips: [
      s([51, 27], "[0.85*60, 27]", "The second one is right. 0.85 is the share of guests with **up to** 4 stars. Take away those with up to 3."),
      s([18, 51], "[18, 51]", "The first one is right. You counted “at most 4”. At least 4 means 4 or 5 stars."),
      s([18, 9], "[18, (1-0.85)*60]", "The first one is right. 9 guests gave more than 4 stars. “At least 4” includes the 4."),
    ] },
    { id: "ds-c1-onehot", title: "Columns with 0 and 1", level: "Hard", ask: "In 6 days, the weather was sun, rain, sun, clouds, rain, sun. For a model, the column is turned into columns with 0 and 1, one for each kind of weather. How many new columns are there? How many entries are 1, and how many are 0?", fields: [{ label: "Columns", answer: 3 }, { label: "Ones", answer: 6 }, { label: "Zeros", answer: 12 }], by: "[3, 6, 3*6-6]", hint: "Each day has exactly one kind of weather.", steps: ["Three different names give 3 columns.", "Each of the 6 days has a single 1, so there are 6 ones.", "The table has $6 \\cdot 3 = 18$ entries, so $18 - 6 = 12$ are 0."], slips: [
      s([6, 6, 30], "[6, 6, 30]", "There is one column for each **name**, and not for each day. Sun appears three times, and it is still one name."),
      s([3, 3, 15], "[3, 3, 15]", "The columns are right. Each **day** has a 1, not only each name."),
      s([3, 6, 18], "[3, 6, 18]", "18 is the number of all entries. Take the ones away."),
    ] },
    { id: "ds-c1-width", title: "How many bars?", level: "Hard", ask: "Your values lie between 0 and just below 60. How many bins do you get with a width of 5? You want 5 bins that are equally wide. How wide must they be?", fields: [{ label: "Bins", answer: 12 }, { label: "Width", answer: 12 }], by: "[60/5, 60/5]", hint: "Number of bins times width is the whole length.", steps: ["The whole scale is 60 long.", "With a width of 5: $\\frac{60}{5} = 12$ bins.", "With 5 bins: $\\frac{60}{5} = 12$ is the width. The same calculation answers two different questions."], slips: [
      s([13, 12], "[13, 12]", "The width is right. The borders are 0, 5, …, 60. That is 13 borders, but only 12 steps between them."),
      s([12, 5], "[12, 5]", "The number of bins is right. In the second question, 5 is the number of bins. How wide is each one?"),
      s([300, 300], "[60*5, 60*5]", "You multiplied. Divide the length by the width: how often does 5 fit into 60?"),
    ] },
    { id: "ds-c1-spam", title: "A lazy filter", level: "Hard", ask: "Of 400 mails, 24 are spam. A lazy program calls every mail “good”. In how many percent of the cases is it right? And how many of the 24 spam mails does it find?", fields: [{ label: "Right, in percent", answer: 94 }, { label: "Spam found", answer: 0 }], by: "[(400-24)/400*100, 0]", hint: "It is right whenever a mail really is good.", steps: ["$400 - 24 = 376$ mails are good, and here the program is right.", "$\\frac{376}{400} = 94\\%$.", "It never says “spam”, so it finds 0. A high percentage can hide a useless program."], slips: [
      s([6, 0], "[24/400*100, 0]", "The second one is right. 6% is the share of the spam, and these are the cases in which it is wrong."),
      s([94, 24], "[94, 24]", "The percentage is right. But the program calls every mail good, also the spam."),
      s([376, 0], "[376, 0]", "376 mails are judged correctly. How many percent of 400 is that?"),
    ] },
  ],
  "center/mean": [
    { id: "ds-week", title: "Weekdays and weekends", level: "Easy", ask: "From Monday to Friday, the Station sold 40 cups a day on average, and on Saturday and Sunday 75 a day. What is the mean of all seven days? And how many cups were sold in the whole week?", fields: [{ label: "Mean", answer: 50 }, { label: "Total", answer: 350 }], by: "[(5*40+2*75)/7, 5*40+2*75]", hint: "The 40 stands for five days, and the 75 for two.", steps: ["Total: $5 \\cdot 40 + 2 \\cdot 75 = 200 + 150 = 350$.", "There are 7 days.", "$\\frac{350}{7} = 50$ cups."], slips: [
      s([57.5, 402.5], "[(40+75)/2, 7*(40+75)/2]", "You took the mean of the two means. But there are more weekdays than days on the weekend, so 40 has to count more."),
      s([57.5, 350], "[(40+75)/2, 350]", "The total is right. Divide it by the seven days. The mean of 40 and 75 forgets that one group has five days."),
      s([50, 115], "[50, 40+75]", "The mean is right. 40 and 75 are the cups of **one** day each. Multiply them by the number of days."),
      s([175, 350], "[350/2, 350]", "The total is right. There are seven days, and not two."),
    ] },
  ],
  "center/median": [
    { id: "ds-middle", title: "Six waiting times", level: "Easy", ask: "Six guests waited 8, 3, 15, 4, 100 and 6 minutes. What is the median? And by how much does it change if the 100 was a typing mistake and should be 10?", fields: [{ label: "Median", answer: 7 }, { label: "Change", answer: 0 }], by: "[st.median([8,3,15,4,100,6]), st.median([8,3,15,4,10,6])-7]", hint: "Sort first. With six values, there are two in the middle.", steps: ["Sorted: 3, 4, 6, 8, 15, 100. The two in the middle are 6 and 8.", "$\\frac{6 + 8}{2} = 7$ minutes.", "With 10: 3, 4, 6, 8, 10, 15. The middle is the same, so the change is 0."], slips: [
      s([9.5, 0], "[(15+4)/2, 0]", "You took the middle of the list as it was given. Sort it first."),
      s([6, 0], "[6, 0]", "With an even number of values, there are two in the middle. Take the mean of 6 and 8."),
      s([8, 0], "[8, 0]", "With an even number of values, there are two in the middle. Take the mean of 6 and 8."),
      s([22.6667, -15], "[st.mean([8,3,15,4,100,6]), (10-100)/6]", "That is the mean, and it falls by 15. The median looks only at the middle of the sorted list."),
    ] },
  ],
  "center/mode": [
    { id: "ds-often", title: "Two favorites", level: "Easy", ask: "Ten orders contained 1, 2, 1, 3, 1, 2, 2, 1, 5 and 2 cups. There are two modes. Which ones? And how often does each of them appear?", fields: [{ label: "Smaller mode", answer: 1 }, { label: "Larger mode", answer: 2 }, { label: "How often", answer: 4 }], by: "[*sorted(st.multimode([1,2,1,3,1,2,2,1,5,2])), 4]", hint: "Count each value. The modes are the values, and not the counts.", steps: ["1 appears 4 times, 2 appears 4 times, 3 and 5 once each.", "So the modes are 1 and 2.", "Each of them appears 4 times."], slips: [
      s([4, 4, 1], "[4, 4, 1]", "You gave the counts as the modes. The mode is the value itself: which number of cups appears most often?"),
      s([1, 5, 4], "[1, 5, 4]", "5 is the largest value, but it appears only once. Look for the second value that appears 4 times."),
      s([1, 2, 8], "[1, 2, 8]", "The modes are right. 8 is how often both appear together."),
    ] },
  ],
  "center/shape": [
    { id: "ds-incomes", title: "Seven incomes", level: "Moderate", ask: "In a small street, seven people earn 20, 22, 24, 28, 30, 31 and 125 thousand rupees a month. What are the mean and the median, in thousands? And how many of the seven earn less than the mean?", fields: [{ label: "Mean", answer: 40 }, { label: "Median", answer: 28 }, { label: "Below the mean", answer: 6 }], by: "[st.mean([20,22,24,28,30,31,125]), st.median([20,22,24,28,30,31,125]), sum(v<40 for v in [20,22,24,28,30,31,125])]", hint: "The list is already sorted. Which place is in the middle of seven?", steps: ["Mean: $\\frac{280}{7} = 40$.", "Median: the fourth value, 28.", "All except the richest earn less than 40. The tail on the right has pulled the mean away from everybody else."], slips: [
      s([28, 40, 6], "[28, 40, 6]", "The two are swapped. The mean is the total divided by 7, and the median is the value in the middle."),
      s([40, 28, 3], "[40, 28, 3]", "Mean and median are right. Three people are below the **median**. How many are below 40?"),
      s([40, 26, 6], "[40, (24+28)/2, 6]", "The mean is right. With seven values, there is only one in the middle, the fourth. You don’t need a mean of two."),
    ] },
  ],
  "center/check": [
    { id: "ds-c2-keep", title: "Keep the balance", level: "Easy", ask: "What is the mean of 6, 9, 12 and 13? A fifth value is added, and the mean stays the same. What is this value?", fields: [{ label: "Mean", answer: 10 }, { label: "Fifth value", answer: 10 }], by: "[st.mean([6,9,12,13]), 5*10-40]", hint: "Where on the board can you put another ball without tipping it over?", steps: ["$\\frac{6 + 9 + 12 + 13}{4} = \\frac{40}{4} = 10$.", "With five values and the mean 10, the total must be 50.", "$50 - 40 = 10$. A ball exactly on the support changes nothing."], slips: [
      s([10, 0], "[10, 0]", "The mean is right. Adding a 0 pulls the mean down: $\\frac{40}{5} = 8$."),
      s([40, 10], "[40, 10]", "40 is the total. Divide it by the number of values."),
      s([8, 8], "[40/5, 8]", "Before the fifth value is added, there are only four. Divide by 4."),
    ] },
    { id: "ds-c2-sort", title: "Odd and even", level: "Easy", ask: "What is the median of 12, 5, 9, 20, 7? And what is it if another 11 is added?", fields: [{ label: "Five values", answer: 9 }, { label: "Six values", answer: 10 }], by: "[st.median([12,5,9,20,7]), st.median([12,5,9,20,7,11])]", hint: "Sort both lists. How many values are in the middle each time?", steps: ["Sorted: 5, 7, 9, 12, 20. The third one is 9.", "With the 11: 5, 7, 9, 11, 12, 20.", "In the middle are 9 and 11, so $\\frac{9 + 11}{2} = 10$."], slips: [
      s([9, 9], "[9, 9]", "The first one is right. With six values, there are two in the middle: 9 and 11."),
      s([9, 11], "[9, 11]", "The first one is right. With six values, take the mean of the two in the middle."),
      s([9, 14.5], "[9, (9+20)/2]", "The first one was right only by chance, because 9 happened to stand in the middle already. Sort the second list too."),
      s([10.6, 10.6667], "[st.mean([12,5,9,20,7]), st.mean([12,5,9,20,7,11])]", "These are the means. The median is the middle of the sorted list."),
    ] },
    { id: "ds-c2-drinks", title: "What do they drink?", level: "Easy", ask: "On one morning, there were 14 teas, 9 chais, 14 coffees and 3 lassis. How many modes does this list have? And how many percent of the orders does one of them make up?", fields: [{ label: "Number of modes", answer: 2 }, { label: "Percent", answer: 35 }], by: "[2, 14/40*100]", hint: "How many orders are there altogether?", steps: ["The largest count is 14, and it appears twice: tea and coffee are both modes.", "All orders: $14 + 9 + 14 + 3 = 40$.", "$\\frac{14}{40} = 35\\%$."], slips: [
      s([1, 35], "[1, 35]", "The percentage is right. Tea and coffee appear equally often, so both are modes."),
      s([14, 35], "[14, 35]", "The percentage is right. 14 is how often a mode appears. How many drinks reach this number?"),
      s([2, 70], "[2, 28/40*100]", "The number is right. 70% is the share of both together."),
    ] },
    { id: "ds-c2-gap", title: "The missing day", level: "Moderate", ask: "On five days, the mean was 12 cups of lassi. Four of the days had 8, 10, 11 and 15. How many did the fifth day have? And what is the median of the five days?", fields: [{ label: "Fifth day", answer: 16 }, { label: "Median", answer: 11 }], by: "[5*12-44, st.median([8,10,11,15,16])]", hint: "From the mean, you get the total of all five days.", steps: ["The total is $5 \\cdot 12 = 60$.", "The four days have $8 + 10 + 11 + 15 = 44$, so 16 is missing.", "Sorted: 8, 10, 11, 15, 16. The median is 11."], slips: [
      s([12, 11], "[12, 11]", "The median is right. The missing day isn’t the mean itself. The four others have a mean of only 11, so it must make up for them."),
      s([4, 10], "[4*12-44, st.median([8,10,11,15,4])]", "You multiplied the mean by 4. It belongs to all **five** days."),
      s([16, 10.5], "[16, (10+11)/2]", "The fifth day is right. For the median, sort all five values, including the new one."),
    ] },
    { id: "ds-c2-without", title: "Without the festival", level: "Moderate", ask: "The first nine days had 42, 45, 48, 50, 52, 55, 56, 57 and 135 cups, with a mean of 60 and a median of 52. Leave the festival out. What are the mean and the median of the other eight days?", fields: [{ label: "Mean", answer: 50.625 }, { label: "Median", answer: 51 }], by: "[(540-135)/8, st.median([42,45,48,50,52,55,56,57])]", hint: "Take the 135 away from the total, and don’t forget that there is one day fewer.", steps: ["Total without the festival: $540 - 135 = 405$.", "Mean: $\\frac{405}{8} \\approx 50.63$. It falls by more than 9.", "Median: $\\frac{50 + 52}{2} = 51$. It falls by only 1."], slips: [
      s([45, 51], "[405/9, 51]", "The median is right. Only eight days are left, so divide by 8."),
      s([50.625, 52], "[50.625, 52]", "The mean is right. With eight days, there are two in the middle: 50 and 52."),
      s([50.625, 50], "[50.625, 50]", "The mean is right. With eight days, take the mean of the fourth and the fifth value."),
    ] },
    { id: "ds-c2-season", title: "Two kinds of days", level: "Moderate", ask: "The 30 rainy days have a mean of 27 cups, and the 60 dry days a mean of 52.35. What is the mean of all 90 days?", fields: [{ label: "Mean", answer: 43.9 }], by: "[(30*27+60*52.35)/90]", hint: "Go back to the totals of the two groups.", steps: ["Rainy days: $30 \\cdot 27 = 810$ cups.", "Dry days: $60 \\cdot 52.35 = 3{,}141$ cups.", "$\\frac{810 + 3{,}141}{90} = \\frac{3{,}951}{90} = 43.9$."], slips: [
      s([39.675], "[(27+52.35)/2]", "You took the middle between the two means. There are twice as many dry days, so they count twice as much."),
      s([35.45], "[(60*27+30*52.35)/90]", "You swapped the weights. 30 belongs to the rainy days, and 60 to the dry ones."),
      s([79.35], "[27+52.35]", "You added the two means. A mean lies between them."),
    ] },
    { id: "ds-c2-stars", title: "From one to five stars", level: "Moderate", ask: "25 guests gave stars: 3 guests gave 1 star, 5 gave 2, 4 gave 3, 9 gave 4, and 4 gave 5. What is the median? And what is the mean, if you treat the stars as numbers?", fields: [{ label: "Median", answer: 4 }, { label: "Mean", answer: 3.24 }], by: "[st.median([1]*3+[2]*5+[3]*4+[4]*9+[5]*4), 81/25]", hint: "Imagine all 25 guests in a row, sorted by their stars. Which stars does the 13th one have?", steps: ["The 13th guest is in the middle. With up to 3 stars, there are $3 + 5 + 4 = 12$ guests, so the 13th has 4 stars.", "All stars: $3 + 10 + 12 + 36 + 20 = 81$.", "$\\frac{81}{25} = 3.24$."], slips: [
      s([3, 3.24], "[3, 3.24]", "The mean is right. 3 is the middle of the scale. But the median is about the guests: which stars does the 13th one have?"),
      s([4, 3], "[4, st.mean([1,2,3,4,5])]", "The median is right. For the mean, each number of stars counts as often as it was given."),
      s([4, 16.2], "[4, 81/5]", "The median is right. Divide the 81 stars by the 25 guests, and not by the 5 kinds of stars."),
    ] },
    { id: "ds-c2-hills", title: "Nobody in the middle", level: "Hard", ask: "At a counter, 10 guests waited 2 minutes each, and 10 others waited 10 minutes each. What are the mean and the median of all 20? And how many guests waited between 5 and 7 minutes?", fields: [{ label: "Mean", answer: 6 }, { label: "Median", answer: 6 }, { label: "Guests from 5 to 7", answer: 0 }], by: "[st.mean([2]*10+[10]*10), st.median([2]*10+[10]*10), 0]", hint: "Which two guests stand in the middle of the sorted row?", steps: ["Mean: $\\frac{10 \\cdot 2 + 10 \\cdot 10}{20} = 6$.", "In the middle are the 10th and the 11th guest, with 2 and 10 minutes. Their mean is 6.", "Nobody waited about 6 minutes. With two peaks, both centers can describe nobody."], slips: [
      s([6, 2, 0], "[6, 2, 0]", "The mean is right. With 20 guests, two are in the middle: number 10 with 2 minutes and number 11 with 10."),
      s([6, 10, 0], "[6, 10, 0]", "The mean is right. With 20 guests, two are in the middle: number 10 with 2 minutes and number 11 with 10."),
      s([6, 6, 20], "[6, 6, 20]", "Both centers are right. But a center isn’t a guest. Everybody waited either 2 or 10 minutes."),
    ] },
    { id: "ds-c2-guess", title: "The best single guess", level: "Hard", ask: "A model may give only one number for the three values 1, 2 and 9. Which number makes the sum of the **squared** errors smallest? And which one makes the sum of the errors **without their sign** smallest?", fields: [{ label: "Squared errors", answer: 4 }, { label: "Absolute errors", answer: 2 }], by: "[min(range(0,1001), key=lambda k: sum((v-k/100)**2 for v in [1,2,9]))/100, min(range(0,1001), key=lambda k: sum(abs(v-k/100) for v in [1,2,9]))/100]", hint: "One of them is the mean, and the other one the median. Test both.", steps: ["With 4: the squares are $9 + 4 + 25 = 38$. With 2, they are $1 + 0 + 49 = 50$.", "With 2: the absolute errors are $1 + 0 + 7 = 8$. With 4, they are $3 + 2 + 5 = 10$.", "So the squared error leads to the mean, and the absolute error to the median. This is why the choice of the loss decides how much an extreme value matters."], slips: [
      s([2, 4], "[2, 4]", "The two are swapped. Squares fear the one large error, so they pull the number toward the 9."),
      s([4, 4], "[4, 4]", "The first one is right. For the second, try 2: the errors are 1, 0 and 7."),
      s([5, 5], "[5, 5]", "5 is the middle between 1 and 9. But two of the three values are small. Try the mean and the median."),
    ] },
  ],
  "position/quartiles": [
    { id: "ds-seven", title: "Seven days", level: "Moderate", ask: "Seven days had 10, 12, 16, 18, 20, 26 and 40 cups of lassi. What are the three quartiles?", fields: [{ label: "$Q_1$", answer: 14 }, { label: "$Q_2$", answer: 18 }, { label: "$Q_3$", answer: 23 }], by: "st.quantiles([10,12,16,18,20,26,40], n=4, method='inclusive')", hint: "The positions are $1 + 6 \\cdot 0.25$, $1 + 6 \\cdot 0.5$ and $1 + 6 \\cdot 0.75$.", steps: ["The positions are 2.5, 4 and 5.5.", "$Q_1$ is halfway between 12 and 16: 14. $Q_2$ is the fourth value: 18.", "$Q_3$ is halfway between 20 and 26: 23."], slips: [
      s([12, 18, 26], "[12, 18, 26]", "You took the medians of the lower and the upper three values. This is another rule that some books use. In this course, the position is $1 + (n - 1) \\cdot p$."),
      s([2.5, 4, 5.5], "[2.5, 4, 5.5]", "These are the positions. Now look up which values stand there."),
      s([16, 18, 26], "[16, 18, 26]", "The median is right. At the position 2.5, don’t round up. Go half of the way from 12 to 16."),
      s([10, 20, 30], "[0.25*40, 0.5*40, 0.75*40]", "You took shares of the largest value. Quartiles count values: a quarter of the **days**."),
    ] },
  ],
  "position/percentiles": [
    { id: "ds-eighty", title: "Forward and back", level: "Moderate", ask: "Six guests waited 5, 10, 20, 30, 60 and 100 seconds. What is the 80th percentile? And what is the percentile rank of 20 seconds, counting the values that are not larger?", fields: [{ label: "80th percentile", answer: 60 }, { label: "Rank of 20", answer: 50 }], by: "[[5,10,20,30,60,100][round(5*0.8)], 3/6*100]", hint: "The position is $1 + 5 \\cdot 0.8$. For the rank, count and divide.", steps: ["$h = 1 + 5 \\cdot 0.8 = 5$. The fifth value is 60.", "5, 10 and 20 are not larger than 20. That is 3 of 6.", "$\\frac{3}{6} \\cdot 100 = 50$."], slips: [
      s([80, 50], "[0.8*100, 50]", "The rank is right. You took 80% of the largest value. A percentile is found by its **position** in the list."),
      s([54, 50], "[30+0.8*30, 50]", "The rank is right. You used $6 \\cdot 0.8 = 4.8$ as the position. From the first to the last value, there are only 5 steps: $1 + 5 \\cdot 0.8$."),
      s([60, 33.3333], "[60, 2/6*100]", "The percentile is right. For the rank, you left out the 20 itself. Here, equal values count too."),
      s([60, 20], "[60, 20]", "The percentile is right. 20 is the value. Which percentage of the guests waited for 20 seconds or less?"),
    ] },
  ],
  "position/box": [
    { id: "ds-parts", title: "Four parts", level: "Easy", ask: "A box plot shows 80 days. The lowest value is 12, the box goes from 20 to 40 with the median at 26, and the highest value is 75. About how many days lie between 26 and 40? And about how many lie above 20?", fields: [{ label: "From 26 to 40", answer: 20 }, { label: "Above 20", answer: 60 }], by: "[80/4, 80*3/4]", hint: "Each of the four parts holds the same number of days.", steps: ["80 days in four parts: 20 in each.", "From 26 to 40 is one part, from the median to $Q_3$: 20 days.", "Above 20, there are three parts: 60 days."], slips: [
      s([14, 55], "[40-26, 75-20]", "These are lengths on the scale, in cups. The question asks for days. Each part holds a quarter of them."),
      s([40, 60], "[40, 60]", "The second one is right. The whole box holds 40 days. From the median to its end, it is only half of them."),
      s([20, 20], "[20, 20]", "The first one is right. 20 days lie **below** $Q_1 = 20$. How many are left above it?"),
    ] },
  ],
  "position/check": [
    { id: "ds-c3-read", title: "Read the box", level: "Easy", ask: "The box plot shows the days of the Park. What is the median? And about how many percent of the days had between 30 and 60 cups?", fields: [{ label: "Median", answer: 40 }, { label: "Percent", answer: 50 }], by: "[40, 50]", hint: "What does the line inside the box show? And what does the whole box hold?", steps: ["The line in the box stands at 40, the median.", "30 and 60 are the two edges of the box.", "The box holds the middle half of the days, about 50%."], slips: [
      s([45, 50], "[(30+60)/2, 50]", "The percentage is right. The median is the line, and not the middle of the box."),
      s([55, 50], "[(20+90)/2, 50]", "The percentage is right. You took the middle between the two ends. The median is the line inside the box."),
      s([40, 30], "[40, 30]", "The median is right. 30 is the length of the box in cups. How many of the days are inside?"),
      s([40, 42.857], "[40, 30/70*100]", "The median is right. You compared lengths on the scale. The box always holds half of the days, whether it is long or short."),
    ] },
    { id: "ds-c3-nine", title: "Nine values", level: "Easy", ask: "What are the quartiles of 2, 3, 5, 8, 9, 12, 14, 20 and 31?", fields: [{ label: "$Q_1$", answer: 5 }, { label: "$Q_2$", answer: 9 }, { label: "$Q_3$", answer: 14 }], by: "st.quantiles([2,3,5,8,9,12,14,20,31], n=4, method='inclusive')", hint: "There are 8 steps from the first to the last value. A quarter of them is 2.", steps: ["The positions are $1 + 2 = 3$, $1 + 4 = 5$ and $1 + 6 = 7$.", "The third value is 5, and the fifth is 9.", "The seventh value is 14."], slips: [
      s([4, 9, 17], "[(3+5)/2, 9, (14+20)/2]", "You took the medians of the lower and the upper four values. This is another common rule. In this course, the position is $1 + (n - 1) \\cdot p$."),
      s([3, 9, 20], "[3, 9, 20]", "The median is right. You walked 1 step from each end. A quarter of the 8 steps is 2."),
      s([3, 8, 12], "[3, 8, 12]", "You used 2, 4 and 6 as the positions. These are the steps. The first value already has the position 1."),
    ] },
    { id: "ds-c3-race", title: "Where does Hari stand?", level: "Easy", ask: "40 people run a race. The times are sorted from the shortest to the longest. 30 people needed longer than Hari, and nobody had the same time. Which position does Hari’s time have? And what is its percentile rank, counting the times that are not longer?", fields: [{ label: "Position", answer: 10 }, { label: "Percentile rank", answer: 25 }], by: "[40-30, 10/40*100]", hint: "How many times are not longer than Hari’s, including Hari’s own?", steps: ["$40 - 30 = 10$ times are not longer, and the last of them is Hari’s.", "So the position is 10.", "$\\frac{10}{40} \\cdot 100 = 25$. For a race, a low rank is good news."], slips: [
      s([30, 75], "[30, 75]", "30 people needed **longer**, so their times come after Hari’s in the list."),
      s([10, 22.5], "[10, 9/40*100]", "The position is right. For the rank, count Hari’s own time too: 10 of 40."),
      s([10, 10], "[10, 10]", "10 is the position. As a percentage of 40 people, it is more."),
    ] },
    { id: "ds-c3-between", title: "Between the values", level: "Moderate", ask: "What are $Q_1$ and $Q_3$ of 4, 8, 10 and 20?", fields: [{ label: "$Q_1$", answer: 7 }, { label: "$Q_3$", answer: 12.5 }], by: "[4+0.75*4, 10+0.25*10]", hint: "The positions are 1.75 and 3.25.", steps: ["$h = 1 + 3 \\cdot 0.25 = 1.75$: go 0.75 of the way from 4 to 8, so $4 + 3 = 7$.", "$h = 1 + 3 \\cdot 0.75 = 3.25$: go 0.25 of the way from 10 to 20.", "$10 + 2.5 = 12.5$."], slips: [
      s([5, 17.5], "[4+0.25*4, 10+0.75*10]", "You mixed up the parts of the way. For $Q_1$, the position is 1.75, so you go 0.75 of the way from the first to the second value."),
      s([6, 15], "[(4+8)/2, (10+20)/2]", "You took the medians of the two halves, which is another common rule. In this course, the position is $1 + (n - 1) \\cdot p$."),
      s([4, 10], "[4, 10]", "You rounded the positions down. Go a part of the way to the next value."),
    ] },
    { id: "ds-c3-mess", title: "Out of order", level: "Moderate", ask: "Five days had 50, 20, 40, 10 and 30 cups. What are $Q_1$ and $Q_3$?", fields: [{ label: "$Q_1$", answer: 20 }, { label: "$Q_3$", answer: 40 }], by: "[sorted([50,20,40,10,30])[1], sorted([50,20,40,10,30])[3]]", hint: "What do you have to do before you look for a position?", steps: ["Sorted: 10, 20, 30, 40, 50.", "The positions are $1 + 4 \\cdot 0.25 = 2$ and $1 + 4 \\cdot 0.75 = 4$.", "The second value is 20, and the fourth is 40."], slips: [
      s([20, 10], "[20, 10]", "You found the right positions, but in the unsorted list. $Q_3$ can never be smaller than $Q_1$."),
      s([15, 45], "[(10+20)/2, (40+50)/2]", "You took the medians of the lower two and the upper two values, which is another common rule. Here, the positions are whole numbers, 2 and 4."),
      s([12.5, 37.5], "[0.25*50, 0.75*50]", "You took a quarter and three quarters of the largest value. Look for positions in the list."),
    ] },
    { id: "ds-c3-ninetyfive", title: "Nearly always", level: "Moderate", ask: "20 days are sorted. The last three values are 60, 64 and 80 cups. At which position is the 95th percentile? And what is its value?", fields: [{ label: "Position", answer: 19.05 }, { label: "Value", answer: 64.8 }], by: "[1+19*0.95, 64+0.05*16]", hint: "The last three values have the positions 18, 19 and 20.", steps: ["$h = 1 + 19 \\cdot 0.95 = 19.05$.", "Start at the 19th value, 64, and go 0.05 of the way to 80.", "$64 + 0.05 \\cdot 16 = 64.8$."], slips: [
      s([19, 64], "[20*0.95, 64]", "$20 \\cdot 0.95 = 19$ isn’t the rule of this course. There are 19 steps between 20 values: $1 + 19 \\cdot 0.95$."),
      s([19.05, 64.05], "[19.05, 64.05]", "The position is right. 0.05 is the part of the **way** to the next value, and this way is 16 long."),
      s([19.05, 80], "[19.05, 80]", "The position is right. It lies only a little after the 19th value, so the result is close to 64."),
    ] },
    { id: "ds-c3-exam", title: "Percentile or percent?", level: "Moderate", ask: "200 people took an exam with 80 points. Esha has 48 points, and this is exactly the 85th percentile. About how many people had 48 points or fewer? And how many percent of the points did Esha get?", fields: [{ label: "People", answer: 170 }, { label: "Percent of the points", answer: 60 }], by: "[0.85*200, 48/80*100]", hint: "One of the questions is about people, and the other one about points.", steps: ["85% of the 200 people: $0.85 \\cdot 200 = 170$.", "Points: $\\frac{48}{80} = 60\\%$.", "The exam was hard. With 60% of the points, Esha is ahead of most people."], slips: [
      s([170, 85], "[170, 85]", "The people are right. 85 is the percentile, a place among people. The points are 48 of 80."),
      s([30, 60], "[30, 60]", "The points are right. 30 people had **more** than 48."),
      s([85, 60], "[85, 60]", "The points are right. 85% of 200 people are more than 85 people."),
    ] },
    { id: "ds-c3-longest", title: "Long but not full", level: "Hard", ask: "A box plot of 120 days has the lowest value 17, $Q_1 = 30$, the median 36, $Q_3 = 60$, and the highest value 90. About how many days lie below 30? About how many above 36? And how many cups long is the longest of the four parts?", fields: [{ label: "Below 30", answer: 30 }, { label: "Above 36", answer: 60 }, { label: "Longest part", answer: 30 }], by: "[120/4, 120/2, max(30-17, 36-30, 60-36, 90-60)]", hint: "The number of days is the same in each part. The lengths aren’t.", steps: ["Each part holds $\\frac{120}{4} = 30$ days, so 30 lie below $Q_1$.", "Above the median lies half of the days: 60.", "The lengths are 13, 6, 24 and 30. The longest is the right whisker."], slips: [
      s([25, 50, 30], "[25, 50, 30]", "The length is right. 25 and 50 are percentages. How many of the 120 days are these?"),
      s([30, 60, 24], "[30, 60, 60-36]", "The days are right. Compare the whiskers too: from 60 to 90, it is 30 cups."),
      s([30, 30, 30], "[30, 30, 30]", "Above the median lie two parts, from 36 to 60 and from 60 to 90."),
    ] },
    { id: "ds-c3-unknown", title: "Two gaps in the list", level: "Hard", ask: "Five sorted values are $a$, 10, 14, $b$, 30. Their third quartile is 22, and their mean is 17. What are $b$ and $a$?", fields: [{ label: "$b$", answer: 22 }, { label: "$a$", answer: 9 }], by: "[22, 5*17-10-14-22-30]", hint: "At which position is $Q_3$ with five values?", steps: ["$h = 1 + 4 \\cdot 0.75 = 4$. The fourth value is $b$, so $b = 22$.", "The total is $5 \\cdot 17 = 85$.", "$a = 85 - 10 - 14 - 22 - 30 = 9$. It fits, because it is smaller than 10."], slips: [
      s([14, 17], "[2*22-30, 5*17-10-14-14-30]", "You took $Q_3$ as the mean of $b$ and 30. With five values, the position is exactly 4, so $Q_3$ is $b$ itself."),
      s([22, 17], "[22, 17]", "$b$ is right. 17 is the mean. The total of all five values must be $5 \\cdot 17$."),
      s([22, -8], "[22, 4*17-76]", "$b$ is right. The mean belongs to five values, and not to four."),
    ] },
  ],
  "spread/range": [
    { id: "ds-iqr", title: "Ends and middle", level: "Easy", ask: "Seven days had 3, 7, 8, 10, 12, 14 and 30 cups of coffee. What is the range? And what is the IQR?", fields: [{ label: "Range", answer: 27 }, { label: "IQR", answer: 5.5 }], by: "[30-3, 13-7.5]", hint: "The quartiles are at the positions 2.5 and 5.5.", steps: ["Range: $30 - 3 = 27$.", "$Q_1$ is halfway between 7 and 8: 7.5. $Q_3$ is halfway between 12 and 14: 13.", "$13 - 7.5 = 5.5$."], slips: [
      s([27, 7], "[27, 14-7]", "The range is right. 7 and 14 are the medians of the lower and the upper three values, which is another rule. Here, the positions are 2.5 and 5.5."),
      s([27, 3], "[27, 5.5-2.5]", "The range is right. You subtracted the positions. Look up the values that stand there."),
      s([30, 5.5], "[30, 5.5]", "The IQR is right. For the range, take the lowest value away from the highest one."),
    ] },
  ],
  "spread/variance": [
    { id: "ds-squares", title: "Square by square", level: "Easy", ask: "Four guests waited 1, 3, 5 and 11 minutes. What is the mean? And what is the variance, divided by $n$?", fields: [{ label: "Mean", answer: 5 }, { label: "Variance", answer: 14 }], by: "[st.mean([1,3,5,11]), st.pvariance([1,3,5,11])]", hint: "Write down the four deviations, square each one, and take the mean of the squares.", steps: ["Mean: $\\frac{20}{4} = 5$.", "Deviations: $-4, -2, 0, 6$. Squares: $16 + 4 + 0 + 36 = 56$.", "$\\frac{56}{4} = 14$."], slips: [
      s([5, 0], "[5, 0]", "The mean is right. You added the deviations without squaring them. Then they always cancel out."),
      s([5, 3], "[5, (4+2+0+6)/4]", "The mean is right. 3 is the mean absolute deviation. For the variance, square the deviations."),
      s([5, 56], "[5, 56]", "The mean is right. 56 is the sum of squares. Divide it by the number of values."),
      s([5, 39], "[5, (1+9+25+121)/4]", "The mean is right. You squared the values themselves. Take the mean away first."),
    ] },
  ],
  "spread/deviation": [
    { id: "ds-double", title: "Double, then add", level: "Moderate", ask: "Four orders had 2, 2, 8 and 8 cups. What is the standard deviation? Now each number is doubled, and then 5 is added. What is the standard deviation afterward?", fields: [{ label: "Before", answer: 3 }, { label: "After", answer: 6 }], by: "[st.pstdev([2,2,8,8]), st.pstdev([9,9,21,21])]", hint: "Which of the two steps changes the distances between the values?", steps: ["The mean is 5, and each value lies 3 away from it. The variance is 9, and the root is 3.", "Doubling makes every distance twice as large: 6.", "Adding 5 moves all values equally, so the distances stay the same."], slips: [
      s([3, 11], "[3, 2*3+5]", "The first one is right. Adding 5 moves all values, but it doesn’t change their distances."),
      s([9, 36], "[9, 36]", "These are the variances. Take the root."),
      s([3, 12], "[3, 12]", "The first one is right. The variance grows by $2^2 = 4$ times, but the standard deviation only by 2."),
      s([3, 3], "[3, 3]", "The first one is right. Adding changes nothing, but doubling does: the distance between 2 and 8 becomes the distance between 4 and 16."),
    ] },
  ],
  "spread/sample": [
    { id: "ds-bessel", title: "Two answers", level: "Easy", ask: "For 4, 6, 8, 10 and 12, what does `np.var` give, which divides by $n$? And what is the sample variance, which Pandas gives with `s.var()`?", fields: [{ label: "np.var", answer: 8 }, { label: "Pandas", answer: 10 }], by: "[st.pvariance([4,6,8,10,12]), st.variance([4,6,8,10,12])]", hint: "The sum of squares is the same for both.", steps: ["The mean is 8, and the sum of squares is $16 + 4 + 0 + 4 + 16 = 40$.", "NumPy: $\\frac{40}{5} = 8$.", "Pandas: $\\frac{40}{4} = 10$. Dividing by less gives more."], slips: [
      s([10, 8], "[10, 8]", "The two are swapped. NumPy divides by $n$ if you don’t say anything else, and Pandas by $n - 1$."),
      s([8, 6.6667], "[8, 40/6]", "The first one is right. You divided by $n + 1$. The sample variance is a bit **larger**, because it divides by 4."),
      s([2.8284, 3.1623], "[st.pstdev([4,6,8,10,12]), st.stdev([4,6,8,10,12])]", "These are the standard deviations. The variance is the number before the root."),
    ] },
  ],
  "spread/z-scores": [
    { id: "ds-exams", title: "Two exams", level: "Easy", ask: "Dev has 70 points in an exam with the mean 60 and the standard deviation 5. Esha has 82 points in another exam with the mean 70 and the standard deviation 8. What are their z-scores?", fields: [{ label: "Dev", answer: 2 }, { label: "Esha", answer: 1.5 }], by: "[(70-60)/5, (82-70)/8]", hint: "First the distance from the mean, and then divide.", steps: ["Dev: $\\frac{70 - 60}{5} = 2$.", "Esha: $\\frac{82 - 70}{8} = 1.5$.", "Esha has more points, but compared with the others, Dev did better."], slips: [
      s([10, 12], "[70-60, 82-70]", "These are the distances from the mean, in points. Divide each by the standard deviation of its exam."),
      s([14, 10.25], "[70/5, 82/8]", "Take the mean away first. Otherwise, you measure the distance from 0."),
      s([-2, -1.5], "[(60-70)/5, (70-82)/8]", "The sizes are right. Value minus mean: both are above the mean, so both z-scores are positive."),
    ] },
  ],
  "spread/outliers": [
    { id: "ds-fences", title: "Set the fences", level: "Easy", ask: "For some days, $Q_1 = 20$ and $Q_3 = 32$ cups. Where are the two fences of the 1.5 · IQR rule?", fields: [{ label: "Lower fence", answer: 2 }, { label: "Upper fence", answer: 50 }], by: "[20-1.5*12, 32+1.5*12]", hint: "How long is the box? Take 1.5 times this length to each side.", steps: ["$\\text{IQR} = 32 - 20 = 12$, and $1.5 \\cdot 12 = 18$.", "Lower fence: $20 - 18 = 2$.", "Upper fence: $32 + 18 = 50$."], slips: [
      s([8, 44], "[20-12, 32+12]", "You went one IQR to each side. The rule says 1.5 times."),
      s([18, 18], "[18, 18]", "18 is the distance from the box to the fence. Take it away from $Q_1$, and add it to $Q_3$."),
      s([14, 38], "[32-18, 20+18]", "You mixed up the ends. The lower fence lies **below** $Q_1$, and the upper one **above** $Q_3$."),
    ] },
  ],
  "spread/check": [
    { id: "ds-c4-cold", title: "Below zero", level: "Easy", ask: "Four mornings had −4, 3, 10 and 15 °C. What is the range? And what would it be if every morning were 5 degrees warmer?", fields: [{ label: "Range", answer: 19 }, { label: "5 degrees warmer", answer: 19 }], by: "[15-(-4), 20-1]", hint: "The highest minus the lowest. Watch the sign.", steps: ["$15 - (-4) = 15 + 4 = 19$ degrees.", "5 degrees warmer: from 1 to 20.", "$20 - 1 = 19$. If all values move together, the spread stays."], slips: [
      s([11, 11], "[15-4, 11]", "Taking away −4 means adding 4: $15 - (-4) = 19$."),
      s([19, 24], "[19, 19+5]", "The first one is right. Both ends move by 5, so their distance stays the same."),
      s([12, 12], "[15-3, 12]", "The lowest value is −4, and not 3."),
    ] },
    { id: "ds-c4-same", title: "All the same, almost", level: "Easy", ask: "Four days had 7, 7, 7 and 7 cups. What is the variance? Then the last day is corrected to 11. What is the variance now?", fields: [{ label: "Before", answer: 0 }, { label: "After", answer: 3 }], by: "[st.pvariance([7,7,7,7]), st.pvariance([7,7,7,11])]", hint: "The correction changes the mean as well.", steps: ["All values equal the mean, so the variance is 0.", "Now the mean is 8, and the deviations are $-1, -1, -1, 3$.", "$\\frac{1 + 1 + 1 + 9}{4} = 3$."], slips: [
      s([0, 4], "[0, (11-7)**2/4]", "The first one is right. You measured from the old mean, 7. The new mean is 8."),
      s([7, 3], "[7, 3]", "The second one is right. In the first list, no day differs from another. How large is the spread?"),
      s([0, 12], "[0, 12]", "The first one is right. 12 is the sum of squares. Divide it by 4."),
    ] },
    { id: "ds-c4-units", title: "Minutes and seconds", level: "Easy", ask: "The variance of some waiting times is 36, in squared minutes. What is the standard deviation in minutes? And what is it in seconds?", fields: [{ label: "In minutes", answer: 6 }, { label: "In seconds", answer: 360 }], by: "[math.sqrt(36), 6*60]", hint: "First take the root, and then change the unit.", steps: ["$\\sqrt{36} = 6$ minutes.", "Each value becomes 60 times as large, and so does the standard deviation.", "$6 \\cdot 60 = 360$ seconds."], slips: [
      s([18, 1080], "[36/2, 18*60]", "You halved the variance. Take the square root: which number times itself is 36?"),
      s([6, 0.1], "[6, 6/60]", "The minutes are right. A minute has 60 seconds, so the number becomes larger."),
      s([6, 46.4758], "[6, math.sqrt(36*60)]", "The minutes are right. If you change the unit of the variance, the factor is $60^2$. It is easier to change it after the root."),
    ] },
    { id: "ds-c4-back", title: "There and back", level: "Moderate", ask: "A machine fills cups with a mean of 120 ml and a standard deviation of 15 ml. How many ml are in a cup with $z = -2$? And what is the z-score of a cup with 150 ml?", fields: [{ label: "Milliliters", answer: 90 }, { label: "z-score", answer: 2 }], by: "[120-2*15, (150-120)/15]", hint: "$x = \\bar{x} + z \\cdot \\sigma$.", steps: ["$120 + (-2) \\cdot 15 = 90$ ml.", "$\\frac{150 - 120}{15} = 2$.", "Both cups are equally far from the mean, one below and one above."], slips: [
      s([150, 2], "[120+2*15, 2]", "The z-score is right. A negative $z$ means **below** the mean."),
      s([118, 2], "[120-2, 2]", "The z-score is right. −2 counts standard deviations, and each of them is 15 ml."),
      s([90, 10], "[90, 150/15]", "The milliliters are right. For the z-score, take the mean away first."),
    ] },
    { id: "ds-c4-factor", title: "Calm and restless", level: "Moderate", ask: "One stand sold 19, 20 and 21 cups, and another one 10, 20 and 30. How many times as large is the standard deviation of the second stand? And how many times as large is its variance?", fields: [{ label: "Standard deviation", answer: 10 }, { label: "Variance", answer: 100 }], by: "[st.pstdev([10,20,30])/st.pstdev([19,20,21]), st.pvariance([10,20,30])/st.pvariance([19,20,21])]", hint: "Compare the deviations: $-1, 0, 1$ and $-10, 0, 10$.", steps: ["Every deviation is 10 times as large.", "So the standard deviation is 10 times as large too.", "The variance squares the factor: $10^2 = 100$."], slips: [
      s([100, 10], "[100, 10]", "The two are swapped. The variance is made of squares, so its factor is the larger one."),
      s([10, 10], "[10, 10]", "The first one is right. If a distance is 10 times as large, its square is 100 times as large."),
      s([1, 1], "[1, 1]", "The **means** are the same. Look at how far the days lie from the mean."),
    ] },
    { id: "ds-c4-outside", title: "Who is outside?", level: "Moderate", ask: "Nine days had 10, 12, 13, 14, 15, 16, 18, 19 and 40 cups. Where is the upper fence of the 1.5 · IQR rule? And how many outliers are there in total, below and above?", fields: [{ label: "Upper fence", answer: 25.5 }, { label: "Outliers", answer: 1 }], by: "[18+1.5*5, sum(v<13-7.5 or v>25.5 for v in [10,12,13,14,15,16,18,19,40])]", hint: "With nine values, the quartiles are the third and the seventh one.", steps: ["$Q_1 = 13$ and $Q_3 = 18$, so $\\text{IQR} = 5$.", "Upper fence: $18 + 1.5 \\cdot 5 = 25.5$. Lower fence: $13 - 7.5 = 5.5$.", "Only 40 lies outside."], slips: [
      s([23, 1], "[18+5, 1]", "The number is right. The fence is 1.5 times the IQR away from the box, and not once."),
      s([22.5, 1], "[15+7.5, 1]", "The number is right. Measure from the edge of the box, $Q_3$, and not from the median."),
      s([25.5, 0], "[25.5, 0]", "The fence is right. 40 is larger than 25.5, isn’t it?"),
      s([29.5, 1], "[19+1.5*(19-12), 1]", "You used 12 and 19 as quartiles, the second and the eighth value. The positions are $1 + 8 \\cdot 0.25 = 3$ and 7."),
    ] },
    { id: "ds-c4-pandas", title: "Translate the result", level: "Moderate", ask: "For 10 values, `np.std(x)` gives 6. What is the sum of squares? And what does Pandas give for the same values, dividing by $n - 1$? Two decimals are enough.", fields: [{ label: "Sum of squares", answer: 360 }, { label: "Pandas", answer: 6.3246 }], by: "[36*10, math.sqrt(360/9)]", hint: "Go back: square the 6, and undo the division by $n$.", steps: ["The variance is $6^2 = 36$.", "The sum of squares is $36 \\cdot 10 = 360$.", "Pandas: $\\sqrt{\\frac{360}{9}} = \\sqrt{40} \\approx 6.32$."], slips: [
      s([360, 40], "[360, 40]", "The sum is right. 40 is the sample variance. `std` is its root."),
      s([60, 2.582], "[60, math.sqrt(60/9)]", "You multiplied the standard deviation by 10. Square it first: the variance is 36."),
      s([360, 5.6921], "[360, 6*math.sqrt(9/10)]", "The sum is right. Dividing by less gives **more**, so Pandas must be above 6."),
    ] },
    { id: "ds-c4-sixth", title: "One more in the middle", level: "Hard", ask: "Five values have the mean 10 and the variance 4. What is the sum of the squared deviations? A sixth value, exactly 10, is added. What is the variance now?", fields: [{ label: "Sum of squares", answer: 20 }, { label: "New variance", answer: 3.3333 }], by: "[5*4, 20/6]", hint: "Does the mean change? And what does the new value add to the sum of squares?", steps: ["$5 \\cdot 4 = 20$.", "The new value equals the mean. The mean stays 10, and the new square is 0.", "$\\frac{20}{6} \\approx 3.33$. A value in the middle makes the spread smaller."], slips: [
      s([20, 4], "[20, 4]", "The sum is right. It stays 20, but it is shared by six values now."),
      s([80, 13.3333], "[5*16, 80/6]", "You squared the variance. It is already the mean of squares, so multiply 4 by 5."),
      s([20, 20], "[20, (20+100)/6]", "The sum is right. The new value adds the square of its **deviation**, which is 0, and not $10^2$."),
    ] },
    { id: "ds-c4-bell", title: "A thousand cups", level: "Hard", ask: "The contents of 1,000 cups form a bell shape with the mean 50 and the standard deviation 4. Use the 68–95–99.7 rule. About how many cups lie between 46 and 54? And about how many lie above 58?", fields: [{ label: "From 46 to 54", answer: 680 }, { label: "Above 58", answer: 25 }], by: "[0.68*1000, (1-0.95)/2*1000]", hint: "58 is two standard deviations above the mean. The rest is divided between two sides.", steps: ["46 and 54 are one standard deviation away: 68%, so 680 cups.", "Within two standard deviations, from 42 to 58, there are 95%. So 5% lie outside: 50 cups.", "Half of them lie above 58: 25."], slips: [
      s([680, 50], "[680, 50]", "The first one is right. 50 cups lie outside on **both** sides. Above 58, it is only half of them."),
      s([950, 25], "[950, 25]", "The second one is right. 46 and 54 are only one standard deviation away from 50."),
      s([680, 160], "[680, 160]", "The first one is right. 160 cups lie above 54, one standard deviation. 58 is two of them away."),
    ] },
  ],
  "two-categories/table": [
    { id: "ds-gaps", title: "Fill the gaps", level: "Easy", ask: "100 guests: 40 at the fourth stand and 60 at the Station. 65 of all the guests drank tea, and 30 of these were at the fourth stand. How many guests of the Station drank tea? How many guests of the Station drank something else?", fields: [{ label: "Station, tea", answer: 35 }, { label: "Station, other", answer: 25 }], by: "[65-30, 60-35]", hint: "The column “tea” must add up to 65, and the row “Station” to 60.", steps: ["Tea at the Station: $65 - 30 = 35$.", "Other drinks at the Station: $60 - 35 = 25$.", "Check: the fourth stand has $40 - 30 = 10$ others, and $30 + 10 + 35 + 25 = 100$."], slips: [
      s([35, 10], "[35, 40-30]", "The first one is right. 10 is the number of others at the **fourth stand**."),
      s([30, 30], "[60-30, 30]", "You took 30 away from the guests of the Station. But these 30 were at the fourth stand. Take them away from all who drank tea."),
      s([35, 35], "[35, 100-65]", "The first one is right. 35 is how many drank something else at both stands together."),
    ] },
  ],
  "two-categories/shares": [
    { id: "ds-whole", title: "Of whom?", level: "Moderate", ask: "50 people pass the stand. In the rain, 16 have an umbrella and 4 have none. On a dry day, 3 have one and 27 have none. How many percent of the people **in the rain** have an umbrella? And how many percent of the people **with an umbrella** walk in the rain? Two decimals are enough.", fields: [{ label: "Of those in the rain", answer: 80 }, { label: "Of those with an umbrella", answer: 84.2105 }], by: "[16/20*100, 16/19*100]", hint: "The top is 16 both times. What stands below?", steps: ["In the rain: $16 + 4 = 20$ people, and $\\frac{16}{20} = 80\\%$.", "With an umbrella: $16 + 3 = 19$ people.", "$\\frac{16}{19} \\approx 84.21\\%$."], slips: [
      s([84.2105, 80], "[16/19*100, 80]", "The two are swapped. The group after “of the people” stands below the line."),
      s([32, 32], "[16/50*100, 32]", "You divided by all 50 people. Each question names a smaller group."),
      s([80, 80], "[80, 80]", "The first one is right. Turned around, it is another group: 19 people have an umbrella."),
      s([80, 15.7895], "[80, 3/19*100]", "The first one is right. 3 of the 19 umbrellas were carried on a **dry** day."),
    ] },
  ],
  "two-categories/third": [
    { id: "ds-hospitals", title: "Two hospitals", level: "Moderate", ask: "In the North hospital, 19 of 20 light cases recovered, and 56 of 80 severe ones. In the South hospital, 72 of 80 light cases and 12 of 20 severe ones. How many percent of all patients recovered in the North, and how many in the South? And how many percent would it be in the North if half of its patients were light cases and half severe?", fields: [{ label: "North", answer: 75 }, { label: "South", answer: 84 }, { label: "North, half and half", answer: 82.5 }], by: "[(19+56)/100*100, (72+12)/100*100, (95+70)/2]", hint: "For the last one, work out the percentage of each group in the North first.", steps: ["North: $19 + 56 = 75$ of 100. South: $72 + 12 = 84$ of 100.", "Inside the groups, the North is better: 95% against 90%, and 70% against 60%.", "Half and half: $0.5 \\cdot 95 + 0.5 \\cdot 70 = 82.5\\%$. For the South, it would be 75%."], slips: [
      s([82.5, 75, 82.5], "[(95+70)/2, (90+60)/2, 82.5]", "For the first two, you took the mean of the percentages. The groups aren’t equally large, so count the patients."),
      s([75, 84, 75], "[75, 84, 75]", "The totals are right. With another mix, the North has another total: 95% and 70% count equally then."),
      s([75, 84, 79.5], "[75, 84, (75+84)/2]", "The totals are right. For the last one, you mixed the two hospitals. Take the light and the severe cases of the North."),
    ] },
  ],
  "two-categories/check": [
    { id: "ds-c5-rest", title: "The last cell", level: "Easy", ask: "A table has 60 guests. The first row contains 12 and 8, and the second one 18 and an empty cell. What belongs into this cell? And what is the total of the second row?", fields: [{ label: "Empty cell", answer: 22 }, { label: "Second row", answer: 40 }], by: "[60-12-8-18, 18+22]", hint: "All four cells add up to 60.", steps: ["$12 + 8 + 18 = 38$.", "$60 - 38 = 22$.", "The second row: $18 + 22 = 40$."], slips: [
      s([40, 58], "[60-20, 18+40]", "You took away only the first row. The 18 belongs to the 60 guests as well."),
      s([22, 22], "[22, 22]", "The cell is right. The total of the row contains the 18 too."),
      s([38, 56], "[38, 56]", "38 is the sum of the three known cells. What is missing to reach 60?"),
    ] },
    { id: "ds-c5-or", title: "Or, and, neither", level: "Easy", ask: "Of 50 guests, 28 drink tea and 20 take sugar. 10 do both. How many drink tea **or** take sugar? And how many do neither?", fields: [{ label: "Tea or sugar", answer: 38 }, { label: "Neither", answer: 12 }], by: "[28+20-10, 50-38]", hint: "Who would be counted twice in $28 + 20$?", steps: ["$28 + 20 = 48$ counts the 10 guests twice.", "$48 - 10 = 38$.", "$50 - 38 = 12$ do neither."], slips: [
      s([48, 2], "[48, 2]", "You counted the 10 who do both twice. Take them away once."),
      s([28, 22], "[28+20-20, 22]", "You took the 10 away twice. Once is enough: they have to be counted, but only once."),
      s([38, 10], "[38, 10]", "The first one is right. 10 do both. Neither means: not among the 38."),
    ] },
    { id: "ds-c5-lids", title: "Who wants a lid?", level: "Easy", ask: "60 of 80 regulars want a lid on their cup, and 40 of 120 other guests. How many percent of the **regulars** want a lid? And how many percent of all who **want a lid** are regulars?", fields: [{ label: "Of the regulars", answer: 75 }, { label: "Of those with a lid", answer: 60 }], by: "[60/80*100, 60/100*100]", hint: "100 guests want a lid.", steps: ["Regulars: $\\frac{60}{80} = 75\\%$.", "With a lid: $60 + 40 = 100$ guests.", "$\\frac{60}{100} = 60\\%$ of them are regulars."], slips: [
      s([60, 75], "[60, 75]", "The two are swapped. In the first question, the whole is the 80 regulars."),
      s([30, 30], "[60/200*100, 30]", "You divided by all 200 guests. Each question names a smaller group."),
      s([75, 75], "[75, 75]", "The first one is right. In the second question, the whole is everybody who wants a lid, not only the regulars."),
    ] },
    { id: "ds-c5-expected", title: "If nothing were connected", level: "Moderate", ask: "Of 100 guests, 40 are students, and 30 order coffee. How many students with coffee would you expect if the two had nothing to do with each other? In truth, there are 20. By how much is this more than expected?", fields: [{ label: "Expected", answer: 12 }, { label: "More by", answer: 8 }], by: "[40*30/100, 20-12]", hint: "30% of all guests order coffee. The same share of the 40 students would be expected.", steps: ["$E = \\frac{40 \\cdot 30}{100} = 12$.", "Observed: 20.", "$20 - 12 = 8$ more. Students seem to like coffee more than others do."], slips: [
      s([35, -15], "[(40+30)/2, 20-35]", "You took the mean of the two totals. Multiply them, and divide by all guests."),
      s([12, 20], "[12, 20]", "The expected count is right. 20 is what was observed. How much more is it?"),
      s([30, -10], "[30, -10]", "30 is the number of all who order coffee. Only 40% of the guests are students."),
    ] },
    { id: "ds-c5-independent", title: "Rain and snacks", level: "Moderate", ask: "50 of 200 days were rainy. On 40% of the days, the snacks were sold out, no matter what the weather was. How many days were rainy **and** sold out? And how many were dry and **not** sold out?", fields: [{ label: "Rainy, sold out", answer: 20 }, { label: "Dry, not sold out", answer: 90 }], by: "[0.4*50, 0.6*150]", hint: "“No matter what the weather was” means: the same 40% in both groups.", steps: ["Rainy: $0.4 \\cdot 50 = 20$ days.", "There are 150 dry days, and 60% of them weren’t sold out.", "$0.6 \\cdot 150 = 90$."], slips: [
      s([80, 90], "[0.4*200, 90]", "The second one is right. 80 is 40% of **all** days. Only 50 of them were rainy."),
      s([20, 60], "[20, 0.4*150]", "The first one is right. 60 dry days **were** sold out. The others are asked for."),
      s([20, 120], "[20, 0.6*200]", "The first one is right. 120 days weren’t sold out, but some of them were rainy."),
    ] },
    { id: "ds-c5-filter", title: "Judge a filter", level: "Moderate", ask: "A filter sorts 100 mails. It catches 18 of the spam mails and misses 2. It calls 6 good mails spam by mistake, and lets 74 good ones through. How many percent of the spam did it catch? And how many percent of what it called spam really was spam?", fields: [{ label: "Caught", answer: 90 }, { label: "Really spam", answer: 75 }], by: "[18/20*100, 18/24*100]", hint: "There were 20 spam mails, and the filter called 24 mails spam.", steps: ["Spam: $18 + 2 = 20$, and $\\frac{18}{20} = 90\\%$. This is the recall.", "Called spam: $18 + 6 = 24$.", "$\\frac{18}{24} = 75\\%$. This is the precision."], slips: [
      s([75, 90], "[75, 90]", "The two are swapped. The first question starts from the real spam, 20 mails."),
      s([90, 92], "[90, (18+74)/100*100]", "The first one is right. 92% is the share of all mails that were sorted correctly. Here, only the 24 mails that were called spam count."),
      s([18, 18], "[18, 18]", "You divided by all 100 mails. Each question names a smaller group."),
    ] },
    { id: "ds-c5-mix", title: "Find the mix", level: "Moderate", ask: "In the rush, 60% of the guests are satisfied, and in the quiet hours 90%. All together, it is 78%. How many percent of the guests came in the rush?", fields: [{ label: "Percent in the rush", answer: 40 }], by: "[(90-78)/(90-60)*100]", hint: "With the share $p$ in the rush: $60p + 90(1 - p) = 78$.", steps: ["$60p + 90 - 90p = 78$.", "$30p = 12$.", "$p = 0.4$, so 40%."], slips: [
      s([60], "[60]", "That is the share of the quiet hours. 78 lies closer to 90 than to 60, so fewer than half came in the rush."),
      s([50], "[50]", "With half and half, the total would be 75%. It is a bit higher."),
      s([12], "[90-78]", "12 is how far the total lies below 90. The whole way from 90 to 60 is 30. Which share is that?"),
    ] },
    { id: "ds-c5-orders", title: "On time", level: "Hard", ask: "Service A brings 30 of 40 small orders on time and 20 of 60 large ones. Service B brings 42 of 60 small orders on time and 12 of 40 large ones. How many percent are on time in total, for A and for B? And what would A reach with the mix of B, 60% small and 40% large orders? Two decimals are enough.", fields: [{ label: "A", answer: 50 }, { label: "B", answer: 54 }, { label: "A with the mix of B", answer: 58.3333 }], by: "[50/100*100, 54/100*100, 0.6*75+0.4*100/3]", hint: "A brings 75% of the small orders on time, and a third of the large ones.", steps: ["A: $30 + 20 = 50$ of 100. B: $42 + 12 = 54$ of 100.", "Inside the groups, A is better: 75% against 70%, and 33.33% against 30%.", "$0.6 \\cdot 75 + 0.4 \\cdot 33.33 \\approx 58.33\\%$. So A is the better service, although its total is lower."], slips: [
      s([54.1667, 50, 58.3333], "[(75+100/3)/2, (70+30)/2, 58.3333]", "The last one is right. For the totals, you took the mean of the percentages. Count the orders."),
      s([50, 54, 46], "[50, 54, 0.4*70+0.6*30]", "The totals are right. You gave B the mix of A. The question asks for A with the mix of B."),
      s([50, 54, 50], "[50, 54, 50]", "The totals are right. With more small orders, A becomes better: weight 75% with 0.6."),
    ] },
    { id: "ds-c5-rare", title: "A rare case", level: "Hard", ask: "1,000 cups are checked for cracks. 10 have one, and the machine finds 9 of them. Of the 990 good cups, it sorts out 99 by mistake. How many percent of the cracked cups does it find? And how many percent of the cups that it sorts out are really cracked? Two decimals are enough.", fields: [{ label: "Found", answer: 90 }, { label: "Really cracked", answer: 8.3333 }], by: "[9/10*100, 9/108*100]", hint: "How many cups does it sort out altogether?", steps: ["Found: $\\frac{9}{10} = 90\\%$.", "Sorted out: $9 + 99 = 108$ cups.", "$\\frac{9}{108} \\approx 8.33\\%$. If something is rare, even a good test gives mostly false alarms."], slips: [
      s([90, 90], "[90, 90]", "The first one is right. Turned around, the whole is another group: all 108 cups that are sorted out."),
      s([90, 9.0909], "[90, 9/99*100]", "The first one is right. The whole is **all** cups that are sorted out: the 99 good ones and the 9 cracked ones."),
      s([90, 0.9], "[90, 9/1000*100]", "The first one is right. You divided by all 1,000 cups. Only those that are sorted out count here."),
    ] },
  ],
  "two-numbers/scatter": [
    { id: "ds-corners", title: "Where are the dots?", level: "Easy", ask: "Five dots lie at $(1, 2)$, $(2, 4)$, $(3, 3)$, $(4, 6)$ and $(5, 5)$. What are the means of $x$ and of $y$? Draw a line at each mean. How many dots lie inside the top right or the bottom left corner, and not on a line?", fields: [{ label: "Mean of $x$", answer: 3 }, { label: "Mean of $y$", answer: 4 }, { label: "Dots", answer: 3 }], by: "[3, 4, sum((x-3)*(y-4)>0 for x, y in [(1,2),(2,4),(3,3),(4,6),(5,5)])]", hint: "Top right: both numbers are above their means. Bottom left: both are below.", steps: ["$\\bar{x} = \\frac{15}{5} = 3$ and $\\bar{y} = \\frac{20}{5} = 4$.", "$(1, 2)$ lies bottom left. $(4, 6)$ and $(5, 5)$ lie top right.", "$(2, 4)$ and $(3, 3)$ lie on a line. So there are 3 dots, and the cloud rises."], slips: [
      s([4, 3, 3], "[4, 3, 3]", "The means are swapped. The first number of each dot is $x$."),
      s([3, 4, 5], "[3, 4, 5]", "The means are right. Two of the dots lie exactly on a line: $(2, 4)$ and $(3, 3)$."),
      s([3, 4, 2], "[3, 4, 2]", "The means are right. You counted only one of the two corners. The other one belongs to it."),
    ] },
  ],
  "two-numbers/covariance": [
    { id: "ds-cov", title: "Product by product", level: "Moderate", ask: "Four days have $x = 1, 2, 3, 6$ and $y = 4, 5, 9, 10$. What is the covariance, divided by $n$? And what is it if every $y$ is multiplied by 10?", fields: [{ label: "Covariance", answer: 4.25 }, { label: "With $10y$", answer: 42.5 }], by: "[(6+2+0+9)/4, 42.5]", hint: "The means are 3 and 7. Write down both deviations for each day.", steps: ["Deviations of $x$: $-2, -1, 0, 3$. Deviations of $y$: $-3, -2, 2, 3$.", "Products: $6 + 2 + 0 + 9 = 17$, and $\\frac{17}{4} = 4.25$.", "With $10y$, each deviation of $y$ is 10 times as large: 42.5."], slips: [
      s([17, 170], "[17, 170]", "This is the sum of the products. Divide it by the 4 days."),
      s([5.6667, 56.6667], "[17/3, 170/3]", "You divided by $n - 1$, as `np.cov` does. Here, the covariance is divided by $n$."),
      s([25.25, 252.5], "[(4+10+27+60)/4, 252.5]", "You multiplied the values themselves. Take the means away first."),
      s([4.25, 425], "[4.25, 425]", "The first one is right. Only one of the two columns is multiplied by 10, so the factor is 10, and not 100."),
    ] },
  ],
  "two-numbers/correlation": [
    { id: "ds-r", title: "Take the units out", level: "Easy", ask: "Two columns have the covariance 12. The **variance** of the first one is 16, and of the second one 25. What is $r$? And what is it if the second column is written in other units, so that every number is 100 times as large?", fields: [{ label: "$r$", answer: 0.6 }, { label: "Other units", answer: 0.6 }], by: "[12/(4*5), 1200/(4*500)]", hint: "The formula needs the standard deviations.", steps: ["The standard deviations are $\\sqrt{16} = 4$ and $\\sqrt{25} = 5$.", "$r = \\frac{12}{4 \\cdot 5} = 0.6$.", "In other units, the covariance and the standard deviation both grow by 100 times. $r$ stays 0.6."], slips: [
      s([0.03, 0.03], "[12/400, 0.03]", "You divided by the variances. Take their roots first."),
      s([0.6, 60], "[0.6, 60]", "The first one is right. The standard deviation grows by 100 times too, so the factor cancels out. $r$ can never be above 1."),
      s([1.3333, 1.3333], "[12/9, 12/9]", "You added the two standard deviations. Multiply them. An $r$ above 1 is always a sign of a mistake."),
    ] },
  ],
  "two-numbers/limits": [
    { id: "ds-half", title: "Half of a curve", level: "Hard", ask: "Five dots lie on the curve $y = x^2$, at $x = -2, -1, 0, 1, 2$. What is $r$? Now take only the three dots with $x = 0, 1, 2$. What is $r$ for them? Two decimals are enough.", fields: [{ label: "All five", answer: 0 }, { label: "Only three", answer: 0.9608 }], by: "[(-2*4-1*1+0+1*1+2*4)/5, st.correlation([0,1,2],[0,1,4])]", hint: "For the three dots, the means are 1 and $\\frac{5}{3}$.", steps: ["For all five, the products on the left and on the right cancel out: $r = 0$.", "For the three: the products of the deviations add up to 4, and the sums of squares are 2 and $\\frac{26}{3}$.", "$r = \\frac{4}{\\sqrt{2 \\cdot 26/3}} \\approx 0.96$. The same curve, and a completely different $r$."], slips: [
      s([1, 0.9608], "[1, 0.9608]", "The second one is right. All five lie on a curve, but not on a straight line. The left half falls, and the right half rises."),
      s([0, 1], "[0, 1]", "The first one is right. The three dots rise, but not on a straight line, so $r$ is a little below 1."),
      s([0, 0], "[0, 0]", "The first one is right. Without the left half, nothing cancels out any more. The three dots rise."),
    ] },
  ],
  "two-numbers/causation": [
    { id: "ds-few-many", title: "Equal days only", level: "Moderate", ask: "On dry days, the stand sells 52 cups, and on rainy days 27, no matter how many umbrellas are sold. Of 40 days with **few** umbrellas, 36 are dry and 4 rainy. Of 50 days with **many**, 10 are dry and 40 rainy. What is the mean of the days with few umbrellas, and of those with many? And how large is the difference between few and many if you look **only at rainy days**?", fields: [{ label: "Few umbrellas", answer: 49.5 }, { label: "Many umbrellas", answer: 32 }, { label: "Only rainy days", answer: 0 }], by: "[(36*52+4*27)/40, (10*52+40*27)/50, 27-27]", hint: "The first two are weighted means.", steps: ["Few: $\\frac{36 \\cdot 52 + 4 \\cdot 27}{40} = \\frac{1980}{40} = 49.5$.", "Many: $\\frac{10 \\cdot 52 + 40 \\cdot 27}{50} = \\frac{1600}{50} = 32$.", "On rainy days, it is 27 in both cases. The difference of 17.5 comes only from the weather."], slips: [
      s([39.5, 39.5, 0], "[(52+27)/2, (52+27)/2, 0]", "The last one is right. For the means, use the weights: among the days with few umbrellas, nearly all are dry."),
      s([49.5, 32, 17.5], "[49.5, 32, 17.5]", "The means are right. 17.5 is the difference if you mix dry and rainy days. Look only at rainy ones."),
      s([52, 27, 0], "[52, 27, 0]", "The last one is right. Not all days with few umbrellas are dry: 4 of the 40 are rainy."),
    ] },
  ],
  "two-numbers/check": [
    { id: "ds-c6-lines", title: "Steep and flat", level: "Easy", ask: "In one table, all dots lie on the line $y = 10 - 2x$. In another one, all lie on the line $y = 0.1x + 3$. What is $r$ in each table?", fields: [{ label: "First table", answer: -1 }, { label: "Second table", answer: 1 }], by: "[st.correlation([1,2,3],[8,6,4]), st.correlation([1,2,3],[3.1,3.2,3.3])]", hint: "$r$ asks how close the dots are to a line. Does it ask how steep it is?", steps: ["In both tables, every dot lies exactly on a line. So $r$ is 1 or −1.", "The first line falls: $r = -1$.", "The second one rises, although only a little: $r = 1$."], slips: [
      s([-2, 0.1], "[-2, 0.1]", "These are the slopes. $r$ says how close the dots are to the line, and it never leaves the space from −1 to 1."),
      s([1, 1], "[1, 1]", "The second one is right. The first line falls, because its slope is negative."),
      s([-1, 0.1], "[-1, 0.1]", "The first one is right. A flat line is still a perfect line."),
    ] },
    { id: "ds-c6-rupees", title: "Cups or rupees", level: "Easy", ask: "The temperature and the cups have the covariance −20 and the correlation −0.5. Now you write rupees in place of cups, 15 for each cup. What are the covariance and the correlation?", fields: [{ label: "Covariance", answer: -300 }, { label: "Correlation", answer: -0.5 }], by: "[-20*15, -0.5]", hint: "Which of the two has a unit?", steps: ["Each deviation of the second column becomes 15 times as large.", "So the covariance does too: $-20 \\cdot 15 = -300$.", "The correlation has no unit. It stays −0.5."], slips: [
      s([-300, -7.5], "[-300, -7.5]", "The covariance is right. $r$ is divided by the standard deviation, which grows by 15 times too."),
      s([-20, -0.5], "[-20, -0.5]", "The correlation is right. The covariance depends on the unit."),
      s([-5, -0.5], "[-20+15, -0.5]", "The correlation is right. Each value is **multiplied** by 15, and so is the covariance."),
    ] },
    { id: "ds-c6-read", title: "From the picture", level: "Moderate", ask: "The scatterplot has five dots. What are the means of $x$ and of $y$? And what is the covariance, divided by $n$?", fields: [{ label: "Mean of $x$", answer: 3 }, { label: "Mean of $y$", answer: 6 }, { label: "Covariance", answer: -3 }], by: "[3, st.mean([8,9,5,6,2]), sum((x-3)*(y-6) for x, y in zip([1,2,3,4,5],[8,9,5,6,2]))/5]", hint: "Read the five pairs first. The cloud falls, so which sign do you expect?", steps: ["The dots are $(1, 8)$, $(2, 9)$, $(3, 5)$, $(4, 6)$ and $(5, 2)$. The means are 3 and 6.", "Products of the deviations: $-4 - 3 + 0 + 0 - 8 = -15$.", "$\\frac{-15}{5} = -3$."], slips: [
      s([3, 6, 3], "[3, 6, 3]", "The means are right. The cloud falls, so the covariance is negative."),
      s([3, 6, -15], "[3, 6, -15]", "The means are right. −15 is the sum of the products. Divide it by the 5 dots."),
      s([3, 6, -3.75], "[3, 6, -15/4]", "The means are right. You divided by $n - 1$. Here, it is divided by $n$."),
    ] },
    { id: "ds-c6-hand", title: "All by hand", level: "Moderate", ask: "Three days have $x = 1, 2, 3$ and $y = 2, 1, 6$. What is the covariance, divided by $n$? And what is $r$? Two decimals are enough.", fields: [{ label: "Covariance", answer: 1.3333 }, { label: "$r$", answer: 0.7559 }], by: "[4/3, st.correlation([1,2,3],[2,1,6])]", hint: "The means are 2 and 3. For $r$, you need the two sums of squares as well.", steps: ["Products: $(-1)(-1) + 0 \\cdot (-2) + 1 \\cdot 3 = 4$, and $\\frac{4}{3} \\approx 1.33$.", "Sums of squares: $1 + 0 + 1 = 2$ and $1 + 4 + 9 = 14$.", "$r = \\frac{4}{\\sqrt{2 \\cdot 14}} = \\frac{4}{\\sqrt{28}} \\approx 0.76$. The $n$ cancels out."], slips: [
      s([2, 0.7559], "[4/2, 0.7559]", "$r$ is right. For the covariance, you divided by $n - 1$. Here, it is divided by $n$."),
      s([2, 1.1339], "[2, 2/(math.sqrt(2/3)*math.sqrt(14/3))]", "You mixed $n - 1$ above with $n$ below. $r$ can’t be larger than 1. Use the same number everywhere."),
      s([1.3333, 0.1429], "[4/3, 4/28]", "The covariance is right. You forgot the root: $\\sqrt{2 \\cdot 14}$."),
    ] },
    { id: "ds-c6-self", title: "A column with itself", level: "Moderate", ask: "What is the covariance of the column 2, 4, 9 with itself, divided by $n$? And what is its correlation with itself? Two decimals are enough.", fields: [{ label: "Covariance", answer: 8.6667 }, { label: "Correlation", answer: 1 }], by: "[st.pvariance([2,4,9]), 1]", hint: "What does the formula of the covariance become if $x$ and $y$ are the same?", steps: ["The products become squares: the covariance is the variance.", "The mean is 5: $\\frac{9 + 1 + 16}{3} = \\frac{26}{3} \\approx 8.67$.", "All dots lie on the line $y = x$, so $r = 1$."], slips: [
      s([0, 1], "[0, 1]", "The correlation is right. The **deviations** add up to 0, but their squares don’t."),
      s([26, 1], "[26, 1]", "The correlation is right. 26 is the sum of squares. Divide it by 3."),
      s([13, 1], "[13, 1]", "The correlation is right. You divided by $n - 1$. Here, it is divided by $n$."),
      s([8.6667, 0], "[26/3, 0]", "The covariance is right. A column fits itself perfectly."),
    ] },
    { id: "ds-c6-ranks", title: "Only the order counts", level: "Moderate", ask: "Four days have $x = 10, 20, 30, 40$ and $y = 5, 7, 100, 9$. Which rank does the 100 have? And what is the rank correlation?", fields: [{ label: "Rank of 100", answer: 4 }, { label: "Rank correlation", answer: 0.8 }], by: "[4, st.correlation([1,2,3,4],[1,2,4,3])]", hint: "Write down the ranks of $y$: the smallest value gets 1. Then work out $r$ with the ranks.", steps: ["The ranks of $y$ are 1, 2, 4, 3. The 100 is the largest, so it has the rank 4.", "Deviations: $-1.5, -0.5, 0.5, 1.5$ and $-1.5, -0.5, 1.5, 0.5$. The products add up to 4.", "Both sums of squares are 5, so $r = \\frac{4}{5} = 0.8$."], slips: [
      s([3, 1], "[3, 1]", "The 100 stands in the third place of the table, but its **rank** is its place in the sorted list."),
      s([4, 0.2913], "[4, st.correlation([10,20,30,40],[5,7,100,9])]", "The rank is right. You worked out Pearson’s $r$ with the values, and the 100 has pulled it. Use the ranks."),
      s([4, 1], "[4, 1]", "The rank is right. The order isn’t the same in both columns: the last two days are swapped."),
    ] },
    { id: "ds-c6-lottery", title: "A real test", level: "Hard", ask: "On days with few umbrellas, the stand sells 17.5 cups more than on days with many. Then the umbrella shop agrees to a test: it stays closed on 20 days that are drawn by lot. On these days, the stand sells 43.5 cups on average, and on 20 other days with the shop open 43.1. How many cups a day does closing the shop bring, according to the test? And how much of the 17.5 can’t be explained by the shop?", fields: [{ label: "Because of the shop", answer: 0.4 }, { label: "Other reasons", answer: 17.1 }], by: "[43.5-43.1, 17.5-0.4]", hint: "Which comparison is fair: the one in which chance chose the days, or the other one?", steps: ["The lot decides, so rainy and dry days are mixed equally in both groups.", "The difference is $43.5 - 43.1 = 0.4$ cups. Even this can be chance.", "$17.5 - 0.4 = 17.1$ cups come from something else: the rain."], slips: [
      s([17.5, 0], "[17.5, 0]", "17.5 is the difference between days that also differ in the weather. In the test, the days were drawn by lot. Compare those."),
      s([-0.4, 17.9], "[-0.4, 17.9]", "Closed minus open: $43.5 - 43.1$ is positive."),
      s([0.4, 17.5], "[0.4, 17.5]", "The first one is right. Take it away from the 17.5."),
    ] },
    { id: "ds-c6-far", title: "One far dot", level: "Hard", ask: "Four dots lie at $(0, 0)$, $(0, 2)$, $(2, 0)$ and $(2, 2)$. What is $r$? Then a fifth dot is added at $(11, 11)$. What is $r$ now? Two decimals are enough.", fields: [{ label: "Four dots", answer: 0 }, { label: "Five dots", answer: 0.9524 }], by: "[st.correlation([0,0,2,2],[0,2,0,2]), st.correlation([0,0,2,2,11],[0,2,0,2,11])]", hint: "With the fifth dot, both means are 3.", steps: ["The four dots are the corners of a square. The products cancel out: $r = 0$.", "With the fifth dot, the deviations are $-3, -3, -1, -1, 8$ and $-3, -1, -3, -1, 8$. The products add up to $9 + 3 + 3 + 1 + 64 = 80$.", "Both sums of squares are 84, so $r = \\frac{80}{84} \\approx 0.95$. One dot has created a “strong relation”."], slips: [
      s([0, 0], "[0, 0]", "The first one is right. The new dot lies far away from both means, and its product is very large."),
      s([1, 0.9524], "[1, 0.9524]", "The second one is right. The four dots are the corners of a square. They neither rise nor fall."),
      s([0, 1], "[0, 1]", "The first one is right. $r$ would be 1 only if all five dots lay on one line."),
    ] },
    { id: "ds-c6-most", title: "The largest possible", level: "Hard", ask: "One column has the standard deviation 3, and another one 5. How large can their covariance be at most? And what is $r$ if the covariance is −9?", fields: [{ label: "At most", answer: 15 }, { label: "$r$", answer: -0.6 }], by: "[3*5, -9/15]", hint: "$r$ can’t be larger than 1.", steps: ["From $r = \\frac{\\operatorname{cov}}{3 \\cdot 5} \\le 1$ follows $\\operatorname{cov} \\le 15$.", "$r = \\frac{-9}{15}$.", "That is −0.6."], slips: [
      s([8, -1.125], "[3+5, -9/8]", "The two standard deviations are multiplied, and not added. And $r$ can’t be below −1."),
      s([225, -0.04], "[9*25, -9/225]", "You used the variances, 9 and 25. The formula needs the standard deviations."),
      s([15, 0.6], "[15, 0.6]", "The first one is right. The sign of the covariance is also the sign of $r$."),
    ] },
  ],
  "number-and-category/groups": [
    { id: "ds-pooled", title: "How far apart?", level: "Moderate", ask: "Five sunny days have the mean 30 and the sum of squares 50. Five cloudy days have the mean 24 and the sum of squares 22. What is the pooled standard deviation? And what is Cohen’s d, sunny minus cloudy?", fields: [{ label: "$s_p$", answer: 3 }, { label: "$d$", answer: 2 }], by: "[math.sqrt((50+22)/8), (30-24)/3]", hint: "Add both sums of squares, and divide by $5 + 5 - 2$.", steps: ["$\\frac{50 + 22}{5 + 5 - 2} = \\frac{72}{8} = 9$.", "$s_p = \\sqrt{9} = 3$.", "$d = \\frac{30 - 24}{3} = 2$."], slips: [
      s([2.6833, 2.2361], "[math.sqrt(72/10), 6/math.sqrt(7.2)]", "You divided by all 10 days. The pooled standard deviation divides by $n_1 + n_0 - 2$."),
      s([9, 0.6667], "[9, 6/9]", "9 is the pooled variance. Take the root before you divide."),
      s([3, 6], "[3, 6]", "$s_p$ is right. 6 is the difference in cups. Divide it by $s_p$."),
      s([3, -2], "[3, -2]", "$s_p$ is right. Sunny minus cloudy is $30 - 24$, so $d$ is positive."),
    ] },
  ],
  "number-and-category/point-biserial": [
    { id: "ds-pb", title: "Two of ten", level: "Moderate", ask: "On 2 of 10 days, there was live music. These days have a mean of 60 cups, and the 8 others a mean of 50. All ten days together have the standard deviation 5, divided by $n$. What is $\\sqrt{p_1 \\cdot p_0}$? And what is $r_{pb}$, with music as the 1?", fields: [{ label: "$\\sqrt{p_1 \\cdot p_0}$", answer: 0.4 }, { label: "$r_{pb}$", answer: 0.8 }], by: "[math.sqrt(0.2*0.8), (60-50)/5*0.4]", hint: "The shares are 0.2 and 0.8.", steps: ["$\\sqrt{0.2 \\cdot 0.8} = \\sqrt{0.16} = 0.4$.", "The difference in standard deviations: $\\frac{60 - 50}{5} = 2$.", "$r_{pb} = 2 \\cdot 0.4 = 0.8$."], slips: [
      s([0.16, 0.32], "[0.16, 2*0.16]", "You forgot the root: $\\sqrt{0.16} = 0.4$."),
      s([0.5, 1], "[0.5, 1]", "0.5 is right only if both groups are equally large. Here, the shares are 0.2 and 0.8."),
      s([0.4, 2], "[0.4, 2]", "The root is right. Now multiply it by 2, the difference in standard deviations. $r_{pb}$ can’t be above 1."),
      s([0.4, -0.8], "[0.4, -0.8]", "The root is right. Music is the 1, so take the mean of the other days away from it: $60 - 50$."),
    ] },
  ],
  "number-and-category/pearson": [
    { id: "ds-coding", title: "Zeros and ones", level: "Moderate", ask: "Four days have $x = 0, 0, 1, 1$ and $y = 2, 4, 6, 8$. Work out Pearson’s $r$. And what is it if the 0 and the 1 are swapped? Two decimals are enough.", fields: [{ label: "$r$", answer: 0.8944 }, { label: "Swapped", answer: -0.8944 }], by: "[st.correlation([0,0,1,1],[2,4,6,8]), st.correlation([1,1,0,0],[2,4,6,8])]", hint: "The means are 0.5 and 5. You can check your result with the formula for $r_{pb}$.", steps: ["The products add up to $1.5 + 0.5 + 0.5 + 1.5 = 4$, so the covariance is 1.", "$\\sigma_x = 0.5$ and $\\sigma_y = \\sqrt{5} \\approx 2.236$, so $r = \\frac{1}{1.118} \\approx 0.89$.", "Swapped, only the sign changes: −0.89."], slips: [
      s([0.8944, 0.8944], "[0.8944, 0.8944]", "The first one is right. If the 1 stands for the other group, the cloud falls."),
      s([0.8944, 0.1056], "[0.8944, 1-0.8944]", "The first one is right. Swapping turns the sign around. It isn’t a share that is taken away from 1."),
      s([0.7746, -0.7746], "[1/(0.5*st.stdev([2,4,6,8])), -1/(0.5*st.stdev([2,4,6,8]))]", "You mixed two formulas: for $y$, you divided by $n - 1$, and for the rest by $n$."),
    ] },
  ],
  "number-and-category/several": [
    { id: "ds-eta", title: "Three groups", level: "Moderate", ask: "Three stands have two days each: 1 and 3, 5 and 7, 9 and 11 lassis. What are the sum of squares between the groups and the one within them? And what is $\\eta^2$? Two decimals are enough.", fields: [{ label: "Between", answer: 64 }, { label: "Within", answer: 6 }, { label: "$\\eta^2$", answer: 0.9143 }], by: "[2*16+0+2*16, 6, 64/70]", hint: "The group means are 2, 6 and 10, and the common mean is 6. Each group mean counts twice.", steps: ["Between: $2 \\cdot (2 - 6)^2 + 2 \\cdot 0 + 2 \\cdot (10 - 6)^2 = 64$.", "Within: each value lies 1 from its group mean, so $6 \\cdot 1 = 6$.", "$\\eta^2 = \\frac{64}{64 + 6} \\approx 0.91$."], slips: [
      s([32, 6, 0.8421], "[32, 6, 32/38]", "Each group has two days, so each squared distance between the means counts twice."),
      s([64, 6, 0.0857], "[64, 6, 6/70]", "Both sums are right. You took the share **within** the groups. $\\eta^2$ is the share between them."),
      s([64, 6, 10.6667], "[64, 6, 64/6]", "Both sums are right. Divide by the total, $64 + 6$. $\\eta^2$ is a share and never above 1."),
    ] },
  ],
  "number-and-category/check": [
    { id: "ds-d1-two", title: "Two short lists", level: "Easy", ask: "One group has the values 4, 6, 8, and another one 10, 12, 14. What is the difference of the means, second minus first? What is the pooled standard deviation? And what is $d$?", fields: [{ label: "Difference", answer: 6 }, { label: "$s_p$", answer: 2 }, { label: "$d$", answer: 3 }], by: "[12-6, math.sqrt(16/4), 3]", hint: "Each group has the sum of squares 8.", steps: ["The means are 6 and 12, so the difference is 6.", "$s_p = \\sqrt{\\frac{8 + 8}{3 + 3 - 2}} = \\sqrt{4} = 2$.", "$d = \\frac{6}{2} = 3$."], slips: [
      s([6, 1.633, 3.6742], "[6, math.sqrt(16/6), 6/math.sqrt(16/6)]", "The difference is right. Divide the sums of squares by $n_1 + n_0 - 2 = 4$, and not by 6."),
      s([6, 4, 1.5], "[6, 4, 1.5]", "The difference is right. 4 is the pooled variance. Take the root."),
      s([-6, 2, -3], "[-6, 2, -3]", "$s_p$ is right. Second minus first: $12 - 6$."),
    ] },
    { id: "ds-d1-ends", title: "Nothing and everything", level: "Easy", ask: "In one table, all groups have the same mean, and the values inside differ. In another one, all values inside a group are equal, and the means differ. What is $\\eta^2$ in each table?", fields: [{ label: "First table", answer: 0 }, { label: "Second table", answer: 1 }], by: "[0, 1]", hint: "$\\eta^2$ is the share of the variance that lies between the groups.", steps: ["First: nothing lies between the groups, so the share is 0.", "Second: nothing lies inside the groups, so everything lies between them.", "The share is 1. If you know the group, you know the value."], slips: [
      s([1, 0], "[1, 0]", "The two are swapped. If the means are equal, the group says nothing about the value."),
      s([0, 100], "[0, 100]", "The first one is right. $\\eta^2$ is a share from 0 to 1, and not a percentage."),
      s([0, 0], "[0, 0]", "The first one is right. In the second table, the group tells you the value exactly."),
    ] },
    { id: "ds-d1-shares", title: "Ten of forty", level: "Easy", ask: "10 of 40 days were rainy. What is $p_1$? And what is $\\sqrt{p_1 \\cdot p_0}$? Two decimals are enough.", fields: [{ label: "$p_1$", answer: 0.25 }, { label: "Root", answer: 0.433 }], by: "[10/40, math.sqrt(0.25*0.75)]", hint: "The two shares add up to 1.", steps: ["$p_1 = \\frac{10}{40} = 0.25$, so $p_0 = 0.75$.", "$0.25 \\cdot 0.75 = 0.1875$.", "$\\sqrt{0.1875} \\approx 0.43$."], slips: [
      s([0.25, 0.1875], "[0.25, 0.1875]", "The share is right. Take the root of the product."),
      s([0.3333, 0.4714], "[10/30, math.sqrt(1/3*2/3)]", "You divided by the 30 dry days. The share is one of **all** 40."),
      s([0.25, 0.5], "[0.25, 0.5]", "The share is right. 0.5 is the root of $p_1$ alone. Multiply by $p_0$ first."),
    ] },
    { id: "ds-d1-hand", title: "Four days by hand", level: "Moderate", ask: "On two dry days, there were 10 and 14 cups, and on two windy days 16 and 16. What is $\\sigma$ of all four, divided by $n$? And what is $r_{pb}$, with windy as the 1? Two decimals are enough.", fields: [{ label: "$\\sigma$", answer: 2.4495 }, { label: "$r_{pb}$", answer: 0.8165 }], by: "[st.pstdev([10,14,16,16]), st.correlation([0,0,1,1],[10,14,16,16])]", hint: "The mean of all four is 14.", steps: ["Squared deviations: $16 + 0 + 4 + 4 = 24$, so $\\sigma = \\sqrt{6} \\approx 2.449$.", "The means are 16 and 12, so the difference is 4.", "$r_{pb} = \\frac{4}{2.449} \\cdot 0.5 \\approx 0.82$."], slips: [
      s([2.8284, 0.7071], "[st.stdev([10,14,16,16]), 4/st.stdev([10,14,16,16])*0.5]", "You divided by $n - 1$. With $\\sqrt{p_1 p_0}$, use the standard deviation divided by $n$."),
      s([2.4495, 1.633], "[math.sqrt(6), 4/math.sqrt(6)]", "$\\sigma$ is right. The factor $\\sqrt{p_1 p_0} = 0.5$ is missing. $r_{pb}$ can’t be above 1."),
      s([2.4495, -0.8165], "[math.sqrt(6), -2/math.sqrt(6)]", "$\\sigma$ is right. Windy is the 1, so it is $16 - 12$."),
    ] },
    { id: "ds-d1-flip", title: "Turn it around", level: "Moderate", ask: "With rain as the 1, a table has $r_{pb} = -0.35$. What is it with dry as the 1? And what is $\\eta^2$?", fields: [{ label: "$r_{pb}$", answer: 0.35 }, { label: "$\\eta^2$", answer: 0.1225 }], by: "[0.35, 0.35**2]", hint: "With two groups, $\\eta^2$ is the square of $r_{pb}$.", steps: ["Swapping the 0 and the 1 turns the sign around: 0.35.", "$\\eta^2 = 0.35^2$.", "That is 0.1225. The square has no sign, so the coding doesn’t matter to it."], slips: [
      s([-0.35, 0.1225], "[-0.35, 0.1225]", "$\\eta^2$ is right. If the other group becomes the 1, the sign changes."),
      s([0.65, 0.4225], "[0.65, 0.65**2]", "The two don’t add up to 1. Only the sign changes: 0.35."),
      s([0.35, 0.5916], "[0.35, math.sqrt(0.35)]", "$r_{pb}$ is right. You took the root. $\\eta^2$ is the square."),
    ] },
    { id: "ds-d1-split", title: "Split the sum", level: "Moderate", ask: "The total sum of squares is 500, and the one between the groups is 200. How large is the one within the groups? And what is $\\eta^2$?", fields: [{ label: "Within", answer: 300 }, { label: "$\\eta^2$", answer: 0.4 }], by: "[500-200, 200/500]", hint: "Total = between + within.", steps: ["Within: $500 - 200 = 300$.", "$\\eta^2 = \\frac{200}{500}$.", "That is 0.4, so 40% of the variance lies between the groups."], slips: [
      s([700, 0.4], "[700, 0.4]", "$\\eta^2$ is right. The total already contains the part between the groups."),
      s([300, 0.6], "[300, 0.6]", "The sum is right. 0.6 is the share **within** the groups."),
      s([300, 0.6667], "[300, 200/300]", "The sum is right. Divide by the total, 500."),
    ] },
    { id: "ds-d1-rare", title: "A rare group", level: "Moderate", ask: "Two groups differ by 12 cups, and the standard deviation of all values is 10. What is the size of $r_{pb}$ if both groups are equally large? And what is it if one group holds only 1 of 10 days, with the same difference and the same standard deviation?", fields: [{ label: "Equally large", answer: 0.6 }, { label: "1 of 10", answer: 0.36 }], by: "[1.2*0.5, 1.2*math.sqrt(0.1*0.9)]", hint: "Only $\\sqrt{p_1 p_0}$ changes.", steps: ["Equally large: $\\sqrt{0.25} = 0.5$, so $1.2 \\cdot 0.5 = 0.6$.", "1 of 10: $\\sqrt{0.1 \\cdot 0.9} = 0.3$.", "$1.2 \\cdot 0.3 = 0.36$. The same difference looks weaker if one group is rare."], slips: [
      s([0.6, 0.6], "[0.6, 0.6]", "The first one is right. The shares are part of the formula: $\\sqrt{0.1 \\cdot 0.9} = 0.3$."),
      s([0.3, 0.108], "[1.2*0.25, 1.2*0.09]", "You forgot the root of the product of the two shares."),
      s([1.2, 1.2], "[1.2, 1.2]", "This is the difference in standard deviations. Multiply it by $\\sqrt{p_1 p_0}$."),
    ] },
    { id: "ds-d1-rename", title: "Three names, three numbers", level: "Hard", ask: "Group A has the values 2 and 2, group B 8 and 8, and group C 5 and 5. Somebody writes A as 0, B as 1 and C as 2. What is Pearson’s $r$ with these numbers? And what is $\\eta^2$?", fields: [{ label: "$r$", answer: 0.5 }, { label: "$\\eta^2$", answer: 1 }], by: "[st.correlation([0,0,1,1,2,2],[2,2,8,8,5,5]), 36/36]", hint: "How much do the values differ inside a group?", steps: ["The deviations are $-1, 0, 1$ and $-3, 3, 0$. The products add up to $2 \\cdot 3 = 6$, and the sums of squares are 4 and 36.", "$r = \\frac{6}{\\sqrt{4 \\cdot 36}} = 0.5$.", "Inside the groups, nothing differs, so $\\eta^2 = 1$. The numbers 0, 1, 2 claimed an order that doesn’t exist."], slips: [
      s([0.5, 0.25], "[0.5, 0.25]", "$r$ is right. With three groups, $\\eta^2$ isn’t $r^2$. Work out the share between the groups."),
      s([1, 1], "[1, 1]", "$\\eta^2$ is right. But the dots don’t lie on a line: the values go from 2 up to 8 and back to 5."),
      s([0, 1], "[0, 1]", "$\\eta^2$ is right. From A to C, the values rise a little, from 2 to 5. So $r$ isn’t 0."),
    ] },
    { id: "ds-d1-back", title: "From r to the groups", level: "Hard", ask: "Two groups of the same size have $r_{pb} = 0.6$, and all values together have the standard deviation 5. How large is the difference of the means? And how large is the standard deviation inside the groups, divided by $n$?", fields: [{ label: "Difference", answer: 6 }, { label: "Inside", answer: 4 }], by: "[0.6*5/0.5, math.sqrt(25*(1-0.36))]", hint: "0.36 of the variance lies between the groups. How much is left?", steps: ["$0.6 = \\frac{\\text{difference}}{5} \\cdot 0.5$ gives the difference 6.", "The variance is 25. The share between the groups is $0.6^2 = 0.36$, so 0.64 is left inside.", "$0.64 \\cdot 25 = 16$, and $\\sqrt{16} = 4$."], slips: [
      s([3, 4], "[3, 4]", "The second one is right. For the difference, you left out the factor $\\sqrt{p_1 p_0} = 0.5$. Divide by it."),
      s([6, 16], "[6, 16]", "The difference is right. 16 is the variance inside the groups. Take the root."),
      s([6, 3.1623], "[6, math.sqrt(25*0.4)]", "The difference is right. The share between the groups is $r_{pb}^2 = 0.36$, and not 0.6."),
    ] },
  ],
};
