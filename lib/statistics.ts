import type { Lesson } from "./course";

/** Section 2, Math: Descriptive statistics. Move on is what later lessons need. One story runs through it: one honest page about the season of the fourth stand. */
export const statistics: Lesson[] = [
  { name: "Data and its types", short: "Data", href: "/statistics/data-types", about: "The fourth stand has a season behind it, and the owner wants one honest page about it. Put a box of notes in order.",
    goals: ["Tell a description of data from a conclusion about something larger", "Name the type of a column, and what you may calculate with it", "Build a table of frequencies", "Read a histogram, and choose the width of its bins"],
    topics: [
      { id: "describe", name: "Descriptive and inferential", keep: "Descriptive statistics speaks about the data you have. Inferential statistics goes beyond it.", then: "The notebook has numbers, words and grades side by side. May you calculate with all of them?" },
      { id: "kinds", name: "Numeric, ordinal and categorical", keep: "Ask what a difference means. Without an answer, don’t calculate a mean.", then: "You can’t add up words. What can you do with them?" },
      { id: "frequency", name: "Frequency", keep: "Count each value, then divide by the total. The shares add up to 1.", then: "Counting works well with four grades. What if there are 39 different numbers?" },
      { id: "histogram", name: "Histograms", keep: "A histogram counts the values in each bin. The width of the bins decides what you can see.", then: "Can you put a box of notes in order by yourself?" },
      { id: "check", name: "Check yourself", keep: "First ask what one row is. Then ask what each column measures.", then: "The picture shows all 90 days. The page has room for one number. Which one?" },
    ] },
  { name: "Center", short: "Center", href: "/statistics/center", about: "“How many cups on a normal day?” Three honest answers to one question, and all of them are different.",
    goals: ["Work out a mean, also a weighted one", "Work out a median, and say why one extreme value can’t move it", "Find the mode, also for words", "Choose the right one from the shape of the data"],
    topics: [
      { id: "mean", name: "Mean", keep: "The mean is the balance point: the total, shared out equally.", then: "The mean says 60 cups. Why were there fewer on eight of the nine days?" },
      { id: "median", name: "Median", keep: "Sort, and take the middle. One extreme value hardly moves it.", then: "Both need numbers in a row. What is the center of a list of words?" },
      { id: "mode", name: "Mode", keep: "The mode is the value that appears most often. It is the only center that works for names.", then: "Three centers, and sometimes they disagree. What does that tell you?" },
      { id: "shape", name: "Skewness and two peaks", keep: "The tail pulls the mean toward it. With two peaks, one center describes neither.", then: "Can you choose the honest number each time?" },
      { id: "check", name: "Check yourself", keep: "Look at the shape first. Then choose the center.", then: "You know what a normal day looks like. But how good is a weak day, and how good a strong one?" },
    ] },
  { name: "Position", short: "Position", href: "/statistics/position", about: "How much can you count on, even on a weak day? And how much milk is enough on nearly every day?",
    goals: ["Work out quartiles by hand, and get the same result as NumPy", "Say what a percentile means, and what it doesn’t", "Read and draw a box plot"],
    topics: [
      { id: "quartiles", name: "Quartiles", keep: "Three cuts divide the sorted data into four quarters. The second cut is the median.", then: "Quarters are coarse. What if you need enough milk for 90 of 100 days?" },
      { id: "percentiles", name: "Percentiles", keep: "The 90th percentile is a value. About 90% of the data lie at or below it.", then: "Five numbers now describe a season. Can you draw them?" },
      { id: "box", name: "Box plots", keep: "A box plot draws five numbers: lowest, three quartiles, highest. It hides the hills inside.", then: "Can you find your way in a sorted list?" },
      { id: "check", name: "Check yourself", keep: "Sort first. Then count the steps to the position.", then: "Two stands can sell 50 cups on average, and still one of them keeps you awake at night. What is the difference?" },
    ] },
  { name: "Spread", short: "Spread", href: "/statistics/spread", about: "The same mean at two stands, and only one of them can be planned. Measure how much the days differ.",
    goals: ["Work out range, IQR, variance and standard deviation", "Say when to divide by n, and when by n − 1", "Compare values from different groups with a z-score", "Find outliers, and decide what to do with them"],
    topics: [
      { id: "range", name: "Range and IQR", keep: "The range needs the two extreme values. The IQR is the length of the middle half.", then: "Both look at only two numbers of the list. How do you give every day a say?" },
      { id: "variance", name: "Variance", keep: "The variance is the mean of the squared distances from the mean. Far values count much more.", then: "The variance is counted in “squared cups”. What is that?" },
      { id: "deviation", name: "Standard deviation", keep: "The root of the variance has the unit of the data again. It is a typical distance from the mean.", then: "NumPy and Pandas give two different answers for the same five days. Which one is right?" },
      { id: "sample", name: "Dividing by n or n − 1", keep: "All the data: divide by n. A sample that stands for more: divide by n − 1.", then: "A day with 56 cups is ordinary at one stand and a sensation at another. How do you compare them?" },
      { id: "z-scores", name: "z-scores", keep: "Take the mean away, then divide by the standard deviation. The result counts standard deviations.", then: "One day in the notebook is far away from all the others. Does it belong on the page?" },
      { id: "outliers", name: "Outliers", keep: "Beyond 1.5 · IQR from the box, look closer. An outlier is a question, not a mistake.", then: "Can you tell a calm stand from a restless one?" },
      { id: "check", name: "Check yourself", keep: "A center without a spread is half an answer.", then: "Every number so far described one column. What if two columns belong together?" },
    ] },
  { name: "Two categories", short: "Two categories", href: "/statistics/two-categories", about: "Do rainy days pay the rent? And are the guests of the fourth stand really less satisfied?",
    goals: ["Build a contingency table with its totals", "Say of whom a percentage speaks", "Compare what you see with what you would expect without a relation", "Recognize Simpson’s paradox"],
    topics: [
      { id: "table", name: "Contingency tables", keep: "Each case falls into exactly one cell. The totals stand in the margins.", then: "21 rainy days didn’t pay the rent. Is that many?" },
      { id: "shares", name: "Relative frequency in two categories", keep: "Ask first: a share of whom? The same cell gives three different percentages.", then: "Now the percentages are right. Can they still mislead you?" },
      { id: "third", name: "Simpson’s paradox", keep: "A comparison can turn around if a third thing is mixed differently into the groups.", then: "Can you find the right whole for each share?" },
      { id: "check", name: "Check yourself", keep: "Name the whole before you write a percent sign.", then: "Next door, the umbrella shop has its best days when tea sells badly. Is that a coincidence?" },
    ] },
  { name: "Two numbers", short: "Two numbers", href: "/statistics/two-numbers", about: "Many umbrellas, few cups. Does the neighbor take your guests away?",
    goals: ["Read a scatterplot", "Work out a covariance and a correlation by hand", "Name what a correlation can’t see", "List the other explanations before you speak of a cause"],
    topics: [
      { id: "scatter", name: "Scatterplot", keep: "One dot for each case. Look for direction, shape, strength and lonely dots.", then: "The cloud falls to the right. How do you put a number on that?" },
      { id: "covariance", name: "Covariance", keep: "Multiply the two distances from the mean, and take the mean of the products. The sign shows the direction.", then: "In takings instead of cups, the covariance is 15 times as large. Is the relation 15 times as strong?" },
      { id: "correlation", name: "Correlation", keep: "The covariance divided by both standard deviations: a number from −1 to 1, without a unit.", then: "One number for a whole cloud. What does it leave out?" },
      { id: "limits", name: "What correlation can’t see", keep: "Pearson’s r measures only how close the dots are to a straight line. Always look at the picture.", then: "r is −0.9, and the picture agrees. So is it the neighbor’s fault?" },
      { id: "causation", name: "Correlation is not causation", keep: "Before you say “because”, test chance, the other direction and a common cause.", then: "Is the page ready for the owner?" },
      { id: "check", name: "Check yourself", keep: "Picture first, then r, and the cause only with more evidence.", then: "The page is written. Can you do the same with data that you have never seen?" },
    ] },
  { name: "Practice set", short: "Practice", href: "/statistics/practice", about: "Twenty-four problems, from one short list to the numbers behind a model.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Sort the list and write down n. Most mistakes happen before the formula.", then: "One measure was enough here. What if you have to choose it yourself?" },
      { id: "hard", name: "Hard", keep: "Ask what a measure would do if one value changed. Then you understand it.", then: "Where does a machine use all this?" },
      { id: "really-hard", name: "Really hard", keep: "Every model starts from numbers like these: a center, a spread and a relation." },
    ] },
];

/** Deep dive is a run of its own, so that nobody lands in it by accident. Nothing in Move on depends on it. */
export const statisticsDeep: Lesson[] = [
  { name: "A number and a category", short: "Number, category", href: "/statistics/number-and-category", about: "The landlord wants to know how much the weather matters, in one number. But weather is a word.",
    goals: ["Compare two groups by their distance and their spread", "Work out the point-biserial correlation", "Explain why it is an ordinary correlation", "Measure the effect of a category with more than two values"],
    topics: [
      { id: "groups", name: "Comparing two groups", keep: "A difference between two means is large or small only compared with the spread inside the groups.", then: "This measure has no upper end. Is there one between −1 and 1, as for two numbers?" },
      { id: "point-biserial", name: "Point-biserial correlation", keep: "Difference of the means, divided by the spread of all, times the root of the two shares.", then: "It behaves like r. Is that by chance?" },
      { id: "pearson", name: "The same as Pearson’s r", keep: "Write the two groups as 0 and 1, and Pearson’s r gives the same number.", then: "Rain or no rain is a 0 or a 1. What do you do with sun, clouds and rain?" },
      { id: "several", name: "Several groups", keep: "Eta squared is the share of the variance that lies between the groups.", then: "Can you measure what a category is worth?" },
      { id: "check", name: "Check yourself", keep: "Between the groups or inside them: that is the whole question.", then: "Can you use it where nobody tells you which groups to compare?" },
    ] },
  { name: "Deep dive practice", short: "Deep practice", href: "/statistics/deep-practice", about: "Twenty-four more problems for the optional lesson. Nothing later needs them.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Write down the means and the sizes of the groups first.", then: "What if the groups are of different sizes, or a value is missing?" },
      { id: "hard", name: "Hard", keep: "The total variance is the part between the groups plus the part inside them.", then: "Where does a model ask this question?" },
      { id: "really-hard", name: "Really hard", keep: "A useful feature separates the groups more than it scatters inside them." },
    ] },
];
