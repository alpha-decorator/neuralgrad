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
