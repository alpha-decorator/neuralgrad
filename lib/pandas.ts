import type { Lesson } from "./course";

/** Section 2, Code, Pandas: the “Move on” level. One case: a tea business takes less money from 15 June on, and a helper is under suspicion. The learner finds the cause. It must not be given away here, because these lines are shown before the lesson. */
export const pandas: Lesson[] = [
  { name: "Tables", short: "Tables", href: "/pandas/tables", about: "Money is missing, and the only witness is a table. Open it, and get to know it.", goals: ["Say what a row, a column and an index are", "Make a table, and read one from a file", "Work with a single column", "Take a first look at any data"], topics: [
    { id: "page", name: "A table in Python", keep: "A DataFrame is a table: named columns, and rows that all have the same columns.", then: "Nobody types in four weeks of sales by hand. How does a file become a table?" },
    { id: "file", name: "Reading a CSV file", keep: "read_csv opens a table from a file, and head shows how it begins.", then: "You have 220 rows. How do you ask about just one column?" },
    { id: "column", name: "One column: a Series", keep: "table[\"name\"] is one column, and it can summarize itself.", then: "The columns look fine at the top. But what about the rows that you can’t see?" },
    { id: "look", name: "A first look", keep: "Before any work: shape, dtypes, isna().sum() and describe().", then: "The dates are listed as text. Is that a problem?" },
    { id: "dates", name: "Dates", keep: "pd.to_datetime turns text into dates, and dates can be compared and counted.", then: "Could you check a table that you have never seen?" },
    { id: "check", name: "Check yourself", keep: "Get to know the table first, and ask your questions second.", then: "The owner has a suspect: the helper who changed stands on 15 June. How do you find just those rows?" },
  ] },
  { name: "Selecting", short: "Selecting", href: "/pandas/selecting", about: "Pick out the columns and rows that matter to the case.", goals: ["Choose one or several columns", "Find rows by name and by position", "Filter rows with a condition", "Combine several conditions"], topics: [
    { id: "columns", name: "Choosing columns", keep: "One name gives a Series. A list of names gives a smaller table.", then: "There are three stands, but eight names in the list. Before we look into that: how do you choose rows?" },
    { id: "rows", name: "loc and iloc", keep: "loc uses names, iloc uses positions. The row comes first.", then: "You rarely know the position of a row. Can you describe what you are looking for instead?" },
    { id: "filter", name: "Filtering", keep: "A condition gives True or False for each row, and the table keeps the True ones.", then: "The case is about one person and one period. How do you ask for both at once?" },
    { id: "both", name: "Several conditions", keep: "& means and, | means or, ~ means not. Each condition gets its own brackets.", then: "Can you find any rows you want?" },
    { id: "check", name: "Check yourself", keep: "Say the condition in words first. Then write it.", then: "Your filters miss rows, because the stands are spelled in eight ways. How do you repair a table?" },
  ] },
  { name: "Changing", short: "Changing", href: "/pandas/changing", about: "Work out the money, and clean up what people typed.", goals: ["Make new columns from old ones", "Sort a table", "Clean up text and repeated rows", "Join two tables", "Decide what to do with missing values"], topics: [
    { id: "new", name: "New columns", keep: "A new name on the left makes a new column, for all the rows at once.", then: "Which of these 220 rows was the best?" },
    { id: "sort", name: "Sorting", keep: "sort_values puts the rows in order. ascending=False starts with the largest.", then: "Why does a business with three stands have eight?" },
    { id: "text", name: "Cleaning text", keep: "To a computer, “Market” and “market” are two different places.", then: "The names are right now. But what about the numbers that were never written down?" },
    { id: "gaps", name: "Missing values", keep: "A gap isn’t a zero. Find out why it is there before you fill it.", then: "And if a value is there, but wrong?" },
    { id: "cells", name: "Changing some rows", keep: "To change values: table.loc[which rows, which column] = value.", then: "Everything so far was in one file. What if a part of the answer is in another?" },
    { id: "joining", name: "Joining tables", keep: "merge brings columns from another table, matched by a key. concat puts rows below rows.", then: "Can you clean a table without any help?" },
    { id: "check", name: "Check yourself", keep: "Work on a copy, and change the table with loc.", then: "The table is clean. Will it tell you now where the money went?" },
  ] },
  { name: "Summarizing", short: "Summarizing", href: "/pandas/summarizing", about: "Ask the right questions, and solve the case.", goals: ["Count how often each value occurs", "Summarize each group with groupby", "Compare two categories in one grid", "Follow a number back to its cause"], topics: [
    { id: "counts", name: "Counting values", keep: "value_counts shows how often each value occurs.", then: "Counting rows is a start. How do you add up the money of each week?" },
    { id: "groups", name: "Grouping", keep: "groupby: split into groups, summarize each, and put the results together.", then: "The money fell, but the number of cups didn’t. In which stand did it happen?" },
    { id: "grid", name: "Grouping by two columns", keep: "pivot_table puts one category in the rows and another in the columns.", then: "One stand sold more cups and took less money. How can that be?" },
    { id: "trail", name: "Following the trail", keep: "When a total is strange, split it until you see the rows behind it.", then: "Now you know what happened. So who did better work?" },
    { id: "check", name: "Closing the case", keep: "Check the data before you blame a person.", then: "The case is closed. Are you ready for tables that nobody has prepared for you?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/pandas/practice", about: "Problems in three levels, up to a table that a model can learn from.", goals: ["Solve everyday problems with tables", "Combine grouping, sorting and cleaning", "Prepare raw data for a model"], topics: [
    { id: "moderate", name: "Moderate", keep: "Most table problems are a filter, a new column or a groupby.", then: "What if the answer needs two of them, one inside the other?" },
    { id: "hard", name: "Hard", keep: "transform and cumsum give a result for each row, and sum gives one for each group.", then: "What does a table need before a model can learn from it?" },
    { id: "really-hard", name: "Really hard", keep: "Clean first, calculate second, and never let a model see the future.", then: "You can find anything in a table now. But will anybody else see it? Next, you draw it." },
  ] },
];

/** The Deep dive. A second case: the old report shows far more money than the bank paid, and each lesson explains a part of the difference. What remains at the end must not be given away here. */
export const pandasDeep: Lesson[] = [
  { name: "Messy data", short: "Messy data", href: "/pandas/messy", about: "The report says one number, and the bank says another. Begin with the raw file.", goals: ["Turn text into numbers, and find what doesn’t fit", "Search and cut text with patterns", "Keep the newest of several rows", "Give a category its own order"], topics: [
    { id: "case", name: "Two totals", keep: "Look at the types first. One strange cell turns a whole column into text.", then: "The amounts are text. How do you get numbers out of them?" },
    { id: "types", name: "Numbers stored as text", keep: "Remove what isn’t part of the number, then use to_numeric. errors=\"coerce\" marks the rest.", then: "The names of the stands are a mess as well. What if a simple strip isn’t enough?" },
    { id: "text", name: "Text patterns", keep: "contains asks, replace changes, and extract takes out what is in the round brackets.", then: "Every cell is clean now. But why do some orders appear twice?" },
    { id: "copies", name: "The newest row counts", keep: "Sort by time, then keep the last row of each key.", then: "Some words have an order of their own, such as Monday and Tuesday. Does Pandas know it?" },
    { id: "kinds", name: "Categories", keep: "An ordered category sorts and compares by your order, not by the alphabet.", then: "How much of the difference is explained by now?" },
    { id: "check", name: "Check yourself", keep: "Write down the total after every step. Then you know which step moved it.", then: "Without the copies and the canceled orders, the total is much closer. So how did the old report get so high?" },
  ] },
  { name: "Joining in depth", short: "Joining", href: "/pandas/joins", about: "A join can invent rows, and money with them. Learn to see it, and to stop it.", goals: ["Explain why a join can make a table longer", "Let Pandas check the keys", "Find rows without a partner", "Join by several columns", "Find the value that was valid on a day"], topics: [
    { id: "twice", name: "Repeated keys", keep: "Count the rows before and after every join.", then: "How do you make sure that every key has only one partner?" },
    { id: "one", name: "One row for each key", keep: "Make the right table unique first, and let validate watch over it.", then: "Too many partners is one mistake. What about rows that have none?" },
    { id: "alone", name: "Rows without a partner", keep: "indicator=True says for each row on which side it was found.", then: "Sometimes a single column isn’t enough to find the partner. What then?" },
    { id: "keys", name: "Several keys", keep: "If only two columns together are unique, then both are the key.", then: "The fee changed in the middle of the month. How do you join by “the last one before”?" },
    { id: "nearest", name: "The value on that day", keep: "merge_asof takes the last row at or before the time of each row.", then: "Can you predict how many rows a join will have?" },
    { id: "check", name: "Check yourself", keep: "Before a join, say how many rows will come out. Then compare.", then: "The totals nearly agree now. But why do so many people order tea in the middle of the night?" },
  ] },
  { name: "Dates and times", short: "Dates", href: "/pandas/time", about: "Tea at midnight? The clock of the computer isn’t the clock on the wall.", goals: ["Read dates in any form", "Work with spans of time", "Convert between time zones", "Summarize by day and by week", "Smooth a series, and compare it with the past"], topics: [
    { id: "spans", name: "Reading dates, measuring time", keep: "Say how the date is written with format. Two dates subtracted give a span.", then: "The times are correct, and still they look wrong. Whose clock is it?" },
    { id: "zones", name: "Time zones", keep: "Store times in UTC, and convert them before you ask for the day or the hour.", then: "Each order has its true day now. What does each day bring?" },
    { id: "resample", name: "Totals for each day", keep: "resample makes a row for every period, also for those in which nothing happened.", then: "Single days jump up and down. How do you see the trend?" },
    { id: "rolling", name: "Moving averages", keep: "A rolling window looks at the last n rows. A longer one is smoother, and slower to react.", then: "Is that more or less than before?" },
    { id: "shift", name: "Compared with before", keep: "shift moves the past beside the present, and diff subtracts it.", then: "Does the difference to the bank disappear with the right days?" },
    { id: "check", name: "Check yourself", keep: "A correct step can make the difference larger. Keep it, and look on.", then: "A small amount is left. In which week, and at which stand?" },
  ] },
  { name: "Reshaping", short: "Reshaping", href: "/pandas/reshaping", about: "Your table is long, and that of the bank is wide. Bring them into the same shape, and compare.", goals: ["Tell a long table from a wide one", "Turn one into the other", "Find values by two names", "Compare two grids cell by cell"], topics: [
    { id: "melt", name: "Wide and long", keep: "Wide is good for reading, and long for calculating. melt goes from wide to long.", then: "And how do you get back?" },
    { id: "pivot", name: "Pivot", keep: "pivot moves values to a place, and pivot_table also summarizes them.", then: "groupby with two columns gave rows with two names. How do you work with them?" },
    { id: "levels", name: "Rows with two names", keep: "A MultiIndex has several levels. Select with a tuple, or with xs.", then: "Can one of the two names move into the columns?" },
    { id: "stack", name: "stack and unstack", keep: "unstack moves a level into the columns, and stack moves it back.", then: "Both tables can have the same shape now. What happens if you subtract them?" },
    { id: "check", name: "Check yourself", keep: "Pandas matches by names, not by positions. So a subtraction compares the right cells.", then: "One single cell is left. What is different about it?" },
  ] },
  { name: "Advanced grouping", short: "Grouping", href: "/pandas/grouping", about: "One cell doesn’t agree. Look into its group, and close the case.", goals: ["Make several summaries with clear names", "Compare each row with its own group", "Number the rows of a group", "Keep or drop whole groups", "Use a function of your own"], topics: [
    { id: "named", name: "Named aggregation", keep: "agg(name=(column, summary)) makes one well-named column for each question.", then: "A summary has one row for each group. What if every row needs the result?" },
    { id: "transform", name: "Transform", keep: "transform writes the result of the group into each of its rows, so the length stays the same.", then: "Within a group, which row came first?" },
    { id: "order", name: "First, second, best", keep: "cumcount numbers the rows of a group, and rank gives them places.", then: "Some groups are too small to say anything. How do you leave them out?" },
    { id: "filter", name: "Keeping whole groups", keep: "filter asks one question of each group, and keeps all its rows or none.", then: "What if no ready-made summary fits?" },
    { id: "apply", name: "A function of your own", keep: "apply calls your function for each group. Look for a built-in way first.", then: "So what is behind the cell that doesn’t agree?" },
    { id: "check", name: "Closing the case", keep: "A difference is explained only when you know its cause, down to the last cent.", then: "Next month, the same question comes back. Will you do all this again by hand?" },
  ] },
  { name: "One report from start to end", short: "Report", href: "/pandas/report", about: "Turn five lessons into a program that checks a month in a second.", goals: ["Write several steps as one readable chain", "Build a report from small functions", "Let the program check its own data", "Read a file that is too large", "Run it again for a new month"], topics: [
    { id: "chain", name: "Method chaining", keep: "One step on each line, from top to bottom, without names for the steps between.", then: "The chain is getting long. Where do the parts go that you need every month?" },
    { id: "steps", name: "Functions as steps", keep: "Each function takes a table and returns a table. pipe puts them in a row.", then: "What if next month’s file has a mistake that nobody expects?" },
    { id: "trust", name: "Checks", keep: "Write down what must be true, and let the program stop if it isn’t.", then: "And what if the file is a thousand times larger?" },
    { id: "large", name: "Large files", keep: "Read only the columns you need, store words as categories, and work in pieces.", then: "Does the program also work for a month that it has never seen?" },
    { id: "check", name: "Check yourself", keep: "A good analysis can be repeated by somebody else, with a single command.", then: "Are you ready for the questions that they ask at interviews?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/pandas/deep-practice", about: "Problems in three levels, among them classics from interviews.", goals: ["Solve table problems that come up at work and in interviews", "Prepare features without looking into the future", "Plan several steps before writing the first"], topics: [
    { id: "moderate", name: "Moderate", keep: "Say what one row of the result stands for. The rest follows from it.", then: "What if a row has to be compared with its own group, or with its past?" },
    { id: "hard", name: "Hard", keep: "Sort first. Then a question about time becomes a question about the row above.", then: "Can you combine three or four of these steps?" },
    { id: "really-hard", name: "Really hard", keep: "Write the plan as a list of tables: what does each one hold, and what is one row of it?", then: "You can answer the question. How do you make everybody else see the answer?" },
  ] },
];
