/** Every code sample of the Pandas lessons, checked by `npm run check-code -- pandas`. The exercises are in pandas-tasks.ts. */
import { final, last, py, samples } from "./lab.ts";
import { tasks } from "./pandas-tasks.ts";
import type { Snippet } from "./python-code.ts";
import { clean, menu, sales } from "./stall-data.ts";

const raw = { "sales.csv": sales }, tidy = { "clean.csv": clean };
export const pd: Record<string, Snippet> = { ...samples({
  /* Tables */
  pdPage: { file: "page.py", code: py`
import pandas as pd

page = pd.DataFrame({
    "helper": ["Ravi", "Asha", "Meera"],
    "cups": [40, 36, 26],
})
print(page)
print(page.shape)
`, guess: { q: "The table has a row for each helper. What will page.shape show?", answer: "(3, 2)", ok: ["3, 2", "3,2"], why: "Rows first, then columns, as in NumPy. The numbers 0, 1 and 2 on the left aren’t a column. They are the names of the rows, and Pandas adds them itself." },
    move: { text: "Add a third column, `stand`, with the values Station, Market and Park.", hint: "Add a line to the dictionary: \"stand\": [\"Station\", \"Market\", \"Park\"],", swap: ["    \"cups\": [40, 36, 26],", "    \"cups\": [40, 36, 26],\n    \"stand\": [\"Station\", \"Market\", \"Park\"],"], tests: [last("(3, 3)"), { call: "list(page.columns) == ['helper', 'cups', 'stand']", say: "The new column is called stand." }] } },
  pdRead: { file: "open.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales.head())
print(len(sales))
`, guess: { q: "The file has 221 lines. The first one holds the names of the columns. What will len(sales) show?", answer: "220", why: "The first line became the column names, so 220 rows of data are left." },
    move: { text: "head shows the beginning. Now look at the end: print the last 3 rows.", hint: "The opposite of head is tail: print(sales.tail(3))", add: "print(sales.tail(3))", tests: [final("20.0"), { call: "'219' in output and '216' not in output", say: "Exactly 3 rows are shown at the end." }] } },
  pdSeries: { file: "column.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
cups = sales["cups"]

print(type(sales).__name__)
print(type(cups).__name__)
print(cups.sum())
print(cups.max())
`, guess: { q: "The first line shows DataFrame. What is one column called? Guess the second line.", answer: "Series", ok: ["series", "a Series"], why: "A table is a DataFrame, and a single column of it is a Series. A DataFrame is a set of Series that share the same rows." },
    move: { text: "What is a typical row? Print the median of the cups.", hint: "It works like sum and max: print(cups.median())", add: "print(cups.median())", tests: [last("22.0")] } },
  pdLook: { file: "look.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales.shape)
print(sales.dtypes)
print(sales.isna().sum())
`, guess: { q: "The table has 220 rows, and the columns date, stand, helper, item, cups and price. What will sales.shape show?", answer: "(220, 6)", ok: ["220, 6", "220,6"], why: "220 rows and 6 columns. The last block of the output is just as important: 5 values are missing in cups." },
    move: { text: "One command summarizes all the columns of numbers. Print `sales.describe()`, and read it slowly.", hint: "print(sales.describe())", add: "print(sales.describe())", tests: [final("25.000000")] } },
  pdDates: { file: "dates.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales["date"].dtype)

sales["date"] = pd.to_datetime(sales["date"])
print(sales["date"].dtype)
print((sales["date"].max() - sales["date"].min()).days)
`, guess: { q: "The first day is 1 June, and the last is 27 June. What will the last line show?", answer: "26", ok: ["26 days"], why: "From the 1st to the 27th are 26 days, just as from 1 to 3 is 2. Pandas can only work that out because the column now holds dates, and no longer text." },
    move: { text: "Which day of the week was 1 June? Print the name of the first date.", hint: "sales[\"date\"].iloc[0] is the first date, and .day_name() gives its name.", add: "print(sales[\"date\"].iloc[0].day_name())", tests: [last("Monday")] } },

  /* Selecting */
  pdColumns: { file: "columns.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales["item"].unique().tolist())
print(sales[["stand", "cups"]].shape)
`, guess: { q: "Two of the six columns are chosen from the 220 rows. What will the last line show?", answer: "(220, 2)", ok: ["220, 2", "220,2"], why: "Choosing columns never changes the number of rows." },
    move: { text: "unique lists every different value of a column once. The business has three stands. Print the different values of `stand`, sorted, and count them.", hint: "print(sorted(sales[\"stand\"].unique()))", add: "print(sorted(sales[\"stand\"].unique()))", tests: [{ call: "output.count(\"'Market \") == 1 and \"'market'\" in output", say: "The different values of stand are shown." }] } },
  pdRows: { file: "rows.py", code: py`
import pandas as pd

page = pd.DataFrame(
    {"stand": ["Station", "Market", "Park"], "cups": [40, 36, 26]},
    index=["Ravi", "Asha", "Meera"],
)
print(page)
print(page.loc["Asha", "cups"])
print(page.iloc[0, 1])
`, guess: { q: "loc uses names, and iloc uses positions. What will the last line show?", answer: "40", why: "Position 0 is the first row, Ravi. Position 1 is the second column, cups. Both count from 0." },
    move: { text: "Read the number of cups that Meera sold, by name.", hint: "The row comes first, then the column: page.loc[\"Meera\", \"cups\"]", add: "print(page.loc[\"Meera\", \"cups\"])", tests: [last("26"), { call: "'loc[\"Meera\"' in source or \"loc['Meera'\" in source", say: "You used loc and the name." }] } },
  pdFilter: { file: "filter.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
at_market = sales["stand"] == "Market"

print(at_market.head(4))
print(len(at_market))
print(len(sales[at_market]))
`, guess: { q: "sales has 220 rows. How many values does at_market have?", answer: "220", why: "The question is asked of every row, so there is an answer for every row: True or False. Only when you put these answers inside sales[ ] do the False rows disappear." },
    move: { text: "Some rows say `market`, with a small m, so your filter missed them. Print how many there are.", hint: "Compare with the other spelling: print(len(sales[sales[\"stand\"] == \"market\"]))", add: "print(len(sales[sales[\"stand\"] == \"market\"]))", tests: [{ call: "(output.split() or [''])[-1] == str((sales['stand'] == 'market').sum())", say: "The number of rows with the small m is shown." }] } },
  pdBoth: { file: "both.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
late = sales["date"] >= "2026-06-15"
ravi = sales["helper"] == "Ravi"

found = sales[late & ravi]
print(found[["date", "helper", "stand"]].head(3))
print(found["stand"].iloc[0])
`, guess: { q: "On 15 June, Ravi and Asha swapped their stands. Before, Ravi was at the Station. Which stand will the last line show?", answer: "Market", ok: ["the Market", "market"], why: "found holds only rows that meet both conditions: from 15 June on, and Ravi. From that day, he worked at the Market." },
    move: { text: "Now select Ravi’s rows from before 15 June, and print the stand of the first one. Use `late`, and turn it around.", hint: "~ means “not”: sales[~late & ravi][\"stand\"].iloc[0]", add: "print(sales[~late & ravi][\"stand\"].iloc[0])", tests: [last("Station")] } },

  /* Changing */
  pdNew: { file: "revenue.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
sales["revenue"] = sales["cups"] * sales["price"]

print(sales[["item", "cups", "price", "revenue"]].head(3))
print(sales["revenue"].iloc[0])
`, guess: { q: "The first row says 40 cups of tea at 15 rupees. What will the last line show?", answer: "600.0", ok: ["600"], why: "40 × 15 = 600. The same was done for all 220 rows at once. There is a .0 because the column has gaps, and Pandas stores such a column as decimals." },
    move: { text: "Of every rupee taken, 5 percent goes to tax. Make a column `tax`, and print its first value.", hint: "sales[\"tax\"] = sales[\"revenue\"] * 0.05", add: "sales[\"tax\"] = sales[\"revenue\"] * 0.05\nprint(sales[\"tax\"].iloc[0])", tests: [last("30.0")] } },
  pdSort: { file: "sort.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
best = sales.sort_values("cups", ascending=False)

print(best.head(3))
print(best["cups"].iloc[0])
`, guess: { q: "In the summary of the first lesson, the maximum of cups was 48. What will the last line show?", answer: "48.0", ok: ["48"], why: "Sorted from high to low, the maximum comes first. Look at the row numbers on the left, too: every row kept its own." },
    move: { text: "Now the other end: print the lowest number of cups, using sort_values.", hint: "Without ascending=False, the smallest comes first: sales.sort_values(\"cups\")[\"cups\"].iloc[0]", add: "print(sales.sort_values(\"cups\")[\"cups\"].iloc[0])", tests: [last("9.0")] } },
  pdText: { file: "names.py", files: raw, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
print(sales["stand"].nunique())

sales["stand"] = sales["stand"].str.strip().str.capitalize()
print(sales["stand"].nunique())
`, guess: { q: "nunique counts the different values. At first there are 8 spellings. How many are left at the end?", answer: "3", why: "“market”, “Market ” and “Market” are now one and the same. Three stands, three names." },
    move: { text: "Four rows were entered twice. Remove the copies with `drop_duplicates()`, and print how many rows are left.", hint: "sales = sales.drop_duplicates(), and then print(len(sales))", add: "sales = sales.drop_duplicates()\nprint(len(sales))", tests: [last("216")] } },
  pdMissing: { file: "gaps.py", code: py`
import pandas as pd

cups = pd.Series([40, None, 50])
print(cups)
print(cups.mean())
print(cups.fillna(0).mean())
`, guess: { q: "The middle value is missing. What will cups.mean() show?", answer: "45.0", ok: ["45"], why: "Pandas leaves the gap out, so the mean of 40 and 50 is 45. In the last line, the gap was filled with 0, and the mean dropped to 30. That 0 is a claim: “nobody bought anything”." },
    move: { text: "Fill the gap with the mean, and print the result as a list.", hint: "cups.fillna(cups.mean()).tolist()", add: "print(cups.fillna(cups.mean()).tolist())", tests: [last("[40.0, 45.0, 50.0]")] } },
  pdCells: { file: "cells.py", code: py`
import pandas as pd

page = pd.DataFrame({"item": ["Tea", "Coffee", "Tea"], "cups": [40, 30, 400]})
page.loc[2, "cups"] = 40
page.loc[page["item"] == "Tea", "price"] = 15

print(page)
print(page["price"].isna().sum())
`, guess: { q: "Only the rows with tea get a price. How many prices are missing at the end?", answer: "1", why: "The column price didn’t exist, so loc created it. Tea got 15, and the coffee row has a gap." },
    move: { text: "Give the coffee a price of 25. Then print the total revenue of the page: cups times price, added up.", hint: "Use loc with the condition page[\"item\"] == \"Coffee\". Then (page[\"cups\"] * page[\"price\"]).sum()", add: "page.loc[page[\"item\"] == \"Coffee\", \"price\"] = 25\nprint((page[\"cups\"] * page[\"price\"]).sum())", tests: [last("1950.0")] } },
  pdMerge: { file: "profit.py", files: { ...raw, "menu.csv": menu }, code: py`
import pandas as pd

sales = pd.read_csv("sales.csv")
menu = pd.read_csv("menu.csv")
print(menu)

both = sales.merge(menu, on="item", how="left")
both["profit"] = both["cups"] * (both["price"] - both["cost"])
print(both[["item", "cups", "price", "cost", "profit"]].head(3))
print(len(both))
`, guess: { q: "sales has 220 rows, and the menu has 4. How many rows will both have?", answer: "220", why: "Each row of the sales finds its one partner on the menu. The table becomes wider, and not longer." },
    move: { text: "The menu has a drink that nobody bought. Join again with `how=\"right\"`, which keeps every row of the menu, and print the number of rows.", hint: "print(len(sales.merge(menu, on=\"item\", how=\"right\")))", add: "print(len(sales.merge(menu, on=\"item\", how=\"right\")))", tests: [last("221")] } },

  /* Summarizing */
  pdCounts: { file: "counts.py", files: tidy, code: py`
import pandas as pd

sales = pd.read_csv("clean.csv")
print(sales["helper"].value_counts())
print(sales["item"].value_counts()["Tea"])
`, guess: { q: "The clean table has 216 rows. Every stand sells the same three drinks every day, with a row for each. How many rows are about tea?", answer: "72", why: "A third of 216 is 72. A count that you can predict is a good test of your data: if it were 71, a row would be missing." },
    move: { text: "On how many different days did the stands open? Print the number of different dates.", hint: "nunique counts different values: print(sales[\"date\"].nunique())", add: "print(sales[\"date\"].nunique())", tests: [last("24")] } },
  pdGroup: { file: "weeks.py", files: tidy, code: py`
import pandas as pd

sales = pd.read_csv("clean.csv")
sales["revenue"] = sales["cups"] * sales["price"]
sales["week"] = pd.to_datetime(sales["date"]).dt.isocalendar().week

by_week = sales.groupby("week")["revenue"].sum()
print(by_week)
print(len(by_week))
`, guess: { q: "The table has 216 rows and covers 4 weeks. How many rows will by_week have?", answer: "4", why: "groupby makes one group for each week, and sum turns each group into one number. 216 rows became 4." },
    move: { text: "The money fell in week 25. Did people buy less? Print the total number of `cups` for each week, and compare.", hint: "The same line, with another column: print(sales.groupby(\"week\")[\"cups\"].sum())", add: "print(sales.groupby(\"week\")[\"cups\"].sum())", tests: [{ call: "sales.groupby('week')['cups'].sum().to_string() in output", say: "The cups of each week are shown." }] } },
  pdPivot: { file: "stands.py", files: tidy, code: py`
import pandas as pd

sales = pd.read_csv("clean.csv")
sales["revenue"] = sales["cups"] * sales["price"]
sales["week"] = pd.to_datetime(sales["date"]).dt.isocalendar().week

grid = sales.pivot_table(index="stand", columns="week", values="revenue", aggfunc="sum")
print(grid)
print(grid.shape)
`, guess: { q: "There is a row for each of the 3 stands, and a column for each of the 4 weeks. What will grid.shape show?", answer: "(3, 4)", ok: ["3, 4", "3,4"], why: "Each of the 12 cells is the total of one stand in one week. Now read the grid, line by line. Which stand lost the money?" },
    move: { text: "Print the same grid for the number of `cups` instead of the revenue. Then compare the lines of the Market.", hint: "Change only values=\"revenue\" to values=\"cups\".", add: "print(sales.pivot_table(index=\"stand\", columns=\"week\", values=\"cups\", aggfunc=\"sum\"))", tests: [final("485")] } },
  pdPrices: { file: "trail.py", files: tidy, code: py`
import pandas as pd

sales = pd.read_csv("clean.csv")
market = sales[sales["stand"] == "Market"]

early = market[market["date"] < "2026-06-15"]
prices = early.groupby("item")["price"].mean()
print(prices)
print(prices["Coffee"])
`, guess: { q: "On the menu, a coffee costs 25 rupees. What will the last line show, for the days before 15 June?", answer: "25.0", ok: ["25"], why: "Before 15 June, all is as it should be." },
    move: { text: "Now do the same for the days from 15 June on. Print the mean price of each drink, and compare the two lists.", hint: "late = market[market[\"date\"] >= \"2026-06-15\"], and then the same groupby as above.", add: "late = market[market[\"date\"] >= \"2026-06-15\"]\nprint(late.groupby(\"item\")[\"price\"].mean())", tests: [{ call: "market[market['date'] >= '2026-06-15'].groupby('item')['price'].mean().to_string() in output", say: "The prices from 15 June on are shown for each drink." }] } },
}), ...tasks };
