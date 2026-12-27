/** The exercises of the Pandas lessons. Expected results are in pandas-wants.ts: run `npm run wants -- pandas` after a change, and read them. */
import { build, type Lab } from "./lab.ts";
import { clean } from "./stall-data.ts";
import { wants } from "./pandas-wants.ts";

/* Small tables that many exercises share. */
const cups = ["stand,item,cups|Station,Tea,40|Market,Coffee,30|Park,Tea,26|Market,Tea,34", "stand,item,cups|Market,Tea,12|Park,Tea,45|Park,Coffee,8", "stand,item,cups|Station,Coffee,20|Station,Tea,20|Market,Tea,41", "stand,item,cups|Park,Coffee,33", "stand,item,cups|Market,Coffee,5|Market,Tea,9|Market,Lassi,7", "stand,item,cups|Station,Tea,0|Park,Lassi,60|Station,Lassi,15|Park,Tea,60", "stand,item,cups|Market,Tea,50|Station,Tea,10|Market,Tea,40|Park,Coffee,3|Station,Coffee,22", "stand,item,cups|Park,Tea,1|Park,Tea,2|Market,Coffee,2|Station,Tea,41|Market,Lassi,18"];
const priced = ["item,cups,price|Tea,40,15|Coffee,30,25", "item,cups,price|Lassi,5,40|Tea,10,15|Coffee,8,25", "item,cups,price|Tea,0,15", "item,cups,price|Coffee,12,2.5|Coffee,12,25", "item,cups,price|Tea,1,15|Tea,2,15|Tea,3,15", "item,cups,price|Lassi,7,39.5|Coffee,4,25", "item,cups,price|Tea,100,15|Lassi,20,40|Coffee,60,25|Chai,35,20", "item,cups,price|Chai,18,20|Chai,18,22"];
const helpers = ["helper,cups|Asha,40|Ravi,30|Asha,20", "helper,cups|Meera,12|Ravi,15|Meera,9|Ravi,20", "helper,cups|Ravi,50", "helper,cups|Asha,10|Meera,10|Ravi,10", "helper,cups|Meera,0|Meera,5|Asha,3", "helper,cups|Ravi,7|Ravi,8|Ravi,12", "helper,cups|Asha,31|Ravi,44|Meera,27|Asha,29|Ravi,16", "helper,cups|Meera,100|Asha,1|Asha,2|Asha,3"];
const one = (rows: string[], ...more: string[][]) => rows.map((r, i) => [r, ...(more[i] ?? [])]);
const args = (...a: string[]) => a.map((x) => x.split(";"));

export const raw: Record<string, Lab> = {
  /* Tables */
  pdSize: { title: "How big is it?", text: "Write `size(table)`. It returns the number of rows, as one number.", hint: "table.shape holds two numbers: the rows and the columns. You want the first one, at position 0.",
    def: "def size(table):", start: "    return ___", body: "    return table.shape[0]", cases: one(cups), slips: [
      ["table.shape[0]", "table.shape", "That is the whole shape: rows and columns together. Take the first of the two with [0]."],
      ["table.shape[0]", "table.shape[1]", "That is the number of columns. Counting starts at 0, so the rows are shape[0]."],
      ["table.shape[0]", "table.size", "size counts every cell: rows times columns. You want the rows only."],
    ] },
  pdMade: { title: "Make a table", text: "Write `make(helpers, cups)`. Both are lists of the same length. Return a table with two columns, `helper` and `cups`.", hint: "pd.DataFrame takes a dictionary. The keys are the names of the columns, and the values are the lists.",
    def: "def make(helpers, cups):", start: "    return pd.DataFrame({\"helper\": ___, \"cups\": ___})", body: "    return pd.DataFrame({\"helper\": helpers, \"cups\": cups})", cases: args("[\"Asha\", \"Ravi\"];[40, 30]", "[\"Meera\"];[26]", "[\"Asha\", \"Asha\", \"Ravi\"];[1, 2, 3]", "[\"Ravi\", \"Meera\"];[0, 12.5]", "[\"Asha\", \"Ravi\", \"Meera\"];[40, 30, 26]", "[\"X\"];[0]", "[\"Meera\", \"Asha\"];[7, 7]", "[\"a\", \"b\", \"c\", \"d\"];[4, 3, 2, 1]"), slips: [
      ["\"helper\": helpers, \"cups\": cups", "\"helper\": cups, \"cups\": helpers", "The two lists are swapped. The name on the left belongs to the list on its right."],
      ["\"helper\": helpers, \"cups\": cups", "\"helpers\": helpers, \"cups\": cups", "One column is called helpers. The question asks for helper, without the s. Names must match exactly."],
      ["pd.DataFrame({\"helper\": helpers, \"cups\": cups})", "{\"helper\": helpers, \"cups\": cups}", "That is still a dictionary. Put it between the brackets of pd.DataFrame( )."],
    ] },
  pdGaps: { title: "Count the gaps", text: "Write `gaps(table, column)`. It returns how many values are missing in that column.", hint: "table[column].isna() gives True for every gap. True counts as 1, so .sum() counts them.",
    def: "def gaps(table, column):", body: "    return table[column].isna().sum()", cases: [["day,cups|Mon,42|Tue,|Wed,51", "\"cups\""], ["day,cups|Mon,42|Tue,36", "\"cups\""], ["day,cups|Mon,|Tue,|Wed,", "\"cups\""], ["day,cups|Mon,|,5|Wed,7", "\"day\""], ["a,b|1,|2,|3,4", "\"a\""], ["a,b|1,|2,|3,4", "\"b\""], ["day,cups|Mon,0|Tue,", "\"cups\""], ["day,cups|,1|,2|Wed,3|,4", "\"day\""]], slips: [
      ["table[column].isna().sum()", "table[column].count()", "count does the opposite: it counts the values that are there."],
      ["table[column].isna().sum()", "table[column].isna()", "That is True or False for each row. Add .sum() to count the True ones."],
      ["table[column].isna().sum()", "table.isna().sum().sum()", "You counted the gaps of the whole table. Choose the column first."],
      ["table[column].isna().sum()", "(table[column] == 0).sum()", "A gap isn’t a 0. Zero cups is a fact, and a gap means that nobody wrote it down. isna() finds the gaps."],
    ] },
  pdWeekday: { title: "Which day was that?", text: "Write `weekdays(table)`. The column `date` holds text such as `2026-06-01`. Return a column with the English names of the days, such as `Monday`.", hint: "First turn the text into dates: pd.to_datetime(table[\"date\"]). Then .dt.day_name() gives the names.",
    def: "def weekdays(table):", start: "    dates = pd.to_datetime(___)\n    return ___", body: "    dates = pd.to_datetime(table[\"date\"])\n    return dates.dt.day_name()", cases: one(["date,cups|2026-06-01,40|2026-06-02,30", "date,cups|2026-06-06,40|2026-06-07,30", "date,cups|2026-12-25,1", "date,cups|2024-02-29,5|2024-03-01,6", "date,cups|2000-01-01,5", "date,cups|2026-06-15,1|2026-06-15,2", "date,cups|2025-07-04,1|2026-07-04,2|2027-07-04,3", "date,cups|1969-07-20,9"]), slips: [
      ["dates.dt.day_name()", "dates.dt.dayofweek", "Those are numbers, with 0 for Monday. day_name() gives the words."],
      ["dates.dt.day_name()", "dates.dt.month_name()", "Those are the names of the months."],
      ["dates.dt.day_name()", "dates", "You turned the text into dates. One more step: .dt.day_name()."],
    ] },

  /* Selecting */
  pdTwo: { title: "Two columns", text: "Write `short(table)`. It returns a table with only the columns `stand` and `cups`, in this order.", hint: "Inside the brackets goes a list of names, so there are two pairs of brackets.",
    def: "def short(table):", start: "    return table[___]", body: "    return table[[\"stand\", \"cups\"]]", cases: one(cups), slips: [
      ["table[[\"stand\", \"cups\"]]", "table[\"cups\"]", "That is one column. For two, put a list of names inside the brackets."],
      ["table[[\"stand\", \"cups\"]]", "table[[\"stand\", \"item\"]]", "You took item. The question asks for stand and cups."],
      ["table[[\"stand\", \"cups\"]]", "table", "This is still the whole table."],
    ] },
  pdSome: { title: "Rows by position", text: "Write `skip_first(table, n)`. It returns the table without its first `n` rows.", hint: "iloc counts positions, like a list. From position n to the end is [n:].",
    def: "def skip_first(table, n):", start: "    return table.iloc[___]", body: "    return table.iloc[n:]", cases: one(cups, ["1"], ["2"], ["0"], ["0"], ["1"], ["3"], ["2"], ["4"]), slips: [
      ["table.iloc[n:]", "table.iloc[:n]", "Those are the first n rows, the ones that should go. Put the colon after the n."],
      ["table.iloc[n:]", "table.iloc[n + 1:]", "One row too many is gone. Counting starts at 0, so position n is already the row after the first n."],
      ["table.iloc[n:]", "table.iloc[n]", "Without the colon, you get a single row. With it, you get all the rows from there on."],
    ] },
  pdAt: { title: "One stand only", text: "Write `at(table, name)`. It returns the rows whose `stand` is `name`.", hint: "The question is table[\"stand\"] == name. Put it inside the brackets of the table.",
    def: "def at(table, name):", start: "    return table[___]", body: "    return table[table[\"stand\"] == name]", cases: one(cups, ["\"Market\""], ["\"Park\""], ["\"Station\""], ["\"Park\""], ["\"Market\""], ["\"Station\""], ["\"Market\""], ["\"Park\""]), slips: [
      ["table[table[\"stand\"] == name]", "table[\"stand\"] == name", "That is only the answer to the question, True or False for each row. Put it inside table[ ] to get the rows."],
      ["== name", "!= name", "You kept all the other stands. != means “is not”."],
      ["== name", "== \"Market\"", "You typed Market into the function. It has to work for any stand, so use name."],
    ] },
  pdBusy: { title: "Two conditions", level: "Moderate", text: "Write `busy(table, name, limit)`. It returns the rows of the stand `name` on which more than `limit` cups were sold.", hint: "Write each condition in its own brackets, and join them with &.",
    def: "def busy(table, name, limit):", body: "    return table[(table[\"stand\"] == name) & (table[\"cups\"] > limit)]", cases: one(cups, ["\"Market\"", "32"], ["\"Park\"", "10"], ["\"Station\"", "5"], ["\"Park\"", "20"], ["\"Market\"", "6"], ["\"Park\"", "59"], ["\"Market\"", "40"], ["\"Park\"", "1"]), slips: [
      [") & (", ") | (", "| means “or”, so rows that meet only one condition came along too. For both at once, use &."],
      ["> limit", ">= limit", "A row with exactly the limit was kept. “More than” is >."],
      ["(table[\"stand\"] == name) & ", "", "You checked the cups but not the stand."],
    ] },
  pdIn: { title: "Several drinks", text: "Write `only(table, items)`. `items` is a list of drinks. Return the rows whose `item` is in that list.", hint: "table[\"item\"].isin(items) asks for each row whether its item is in the list.",
    def: "def only(table, items):", body: "    return table[table[\"item\"].isin(items)]", cases: one(cups, ["[\"Tea\", \"Lassi\"]"], ["[\"Coffee\"]"], ["[\"Tea\", \"Coffee\"]"], ["[\"Coffee\", \"Tea\"]"], ["[\"Lassi\", \"Coffee\"]"], ["[\"Lassi\"]"], ["[\"Coffee\", \"Lassi\"]"], ["[\"Tea\", \"Lassi\"]"]), slips: [
      ["table[table[\"item\"].isin(items)]", "table[table[\"item\"] == items[0]]", "You compared with the first drink of the list only. isin looks at all of them."],
      ["table[table[\"item\"].isin(items)]", "table[~table[\"item\"].isin(items)]", "~ turns the answer around, so you kept all the other drinks."],
      ["table[table[\"item\"].isin(items)]", "table[\"item\"].isin(items)", "That is True or False for each row. Put it inside table[ ]."],
    ] },

  /* Changing */
  pdRevenue: { title: "A new column", text: "Write `with_revenue(table)`. It returns a copy of the table with a new column `revenue`: cups times price.", hint: "Start with result = table.copy(). Then result[\"revenue\"] = result[\"cups\"] * result[\"price\"].",
    def: "def with_revenue(table):", start: "    result = table.copy()\n    result[\"revenue\"] = ___\n    return result", body: "    result = table.copy()\n    result[\"revenue\"] = result[\"cups\"] * result[\"price\"]\n    return result", cases: one(priced), slips: [
      ["result[\"cups\"] * result[\"price\"]", "result[\"cups\"] + result[\"price\"]", "You added. 40 cups at 15 rupees each is 40 times 15."],
      ["    return result", "    return result[\"revenue\"]", "The numbers are right, but you returned only the new column. Return the whole table."],
      ["result[\"revenue\"] =", "result[\"price\"] =", "You wrote over the price. A new name makes a new column: revenue."],
    ] },
  pdTopN: { title: "The best rows", text: "Write `best(table, n)`. It returns the `n` rows with the most cups, the highest first.", hint: "sort_values(\"cups\", ascending=False) sorts from high to low. Then take the first n with .head(n).",
    def: "def best(table, n):", body: "    return table.sort_values(\"cups\", ascending=False).head(n)", cases: one(cups, ["2"], ["1"], ["1"], ["3"], ["2"], ["1"], ["3"], ["2"]), slips: [
      [", ascending=False", "", "The lowest came first. sort_values goes from small to large, unless you say ascending=False."],
      [".sort_values(\"cups\", ascending=False)", "", "Those are simply the first rows of the table. Sort before you take them."],
      ["\"cups\", ascending", "\"item\", ascending", "You sorted by the name of the drink. Sort by cups."],
    ] },
  pdTidy: { title: "One spelling", text: "Write `tidy(table)`. It returns a copy in which every `stand` has no spaces around it and starts with a capital letter, with the rest small.", hint: "Text methods of a column start with .str: .str.strip() removes the spaces, and .str.capitalize() fixes the letters.",
    def: "def tidy(table):", body: "    result = table.copy()\n    result[\"stand\"] = result[\"stand\"].str.strip().str.capitalize()\n    return result", cases: one(["stand,cups|market,30|Market ,20|Park,10", "stand,cups|PARK,1|park,2", "stand,cups| Station,5", "stand,cups|Market,7", "stand,cups|sTATION ,1| market ,2", "stand,cups|park,1|Park,2|park ,3|PARK,4", "stand,cups|old town,9", "stand,cups|x,1| Y,2"]), slips: [
      [".str.strip()", "", "The letters are right, but the spaces are still there. “Market ” and “Market” look alike, and are different texts."],
      [".str.capitalize()", "", "The spaces are gone, but “market” and “Market” are still two different texts."],
      [".str.capitalize()", ".str.upper()", "Now everything is in capitals. Only the first letter should be large."],
    ] },
  pdFill: { title: "Fill the gaps", text: "Write `fill(table)`. It returns a copy in which every gap in `cups` is replaced by the median of that column.", hint: "result[\"cups\"].median() ignores the gaps. .fillna(value) writes a value into each of them.",
    def: "def fill(table):", body: "    result = table.copy()\n    result[\"cups\"] = result[\"cups\"].fillna(result[\"cups\"].median())\n    return result", cases: one(["day,cups|Mon,42|Tue,|Wed,50|Thu,40", "day,cups|Mon,10|Tue,20", "day,cups|Mon,|Tue,8", "day,cups|Mon,1|Tue,|Wed,100|Thu,3", "day,cups|Mon,|Tue,|Wed,6|Thu,8", "day,cups|Mon,0|Tue,|Wed,0", "day,cups|Mon,5|Tue,7|Wed,|Thu,90|Fri,9|Sat,8", "day,cups|Mon,2.5|Tue,"]), slips: [
      ["result[\"cups\"].median()", "0", "You wrote 0 into the gaps. That claims that nobody bought anything on that day."],
      ["result[\"cups\"].median()", "result[\"cups\"].mean()", "You used the mean, and one extreme day pulls it away. The question asks for the median, the value in the middle."],
      ["result[\"cups\"].fillna(result[\"cups\"].median())", "result[\"cups\"].dropna()", "The gaps are still there. dropna leaves them out of the column, and when it is put back, the empty places are empty again."],
    ] },
  pdCorrect: { title: "Correct a price", level: "Moderate", text: "Write `correct(table, item, price)`. It returns a copy in which the `price` of every row with this `item` is set to the given price. All other rows stay the same.", hint: "loc takes the rows first and the column second: result.loc[condition, \"price\"] = price.",
    def: "def correct(table, item, price):", body: "    result = table.copy()\n    result.loc[result[\"item\"] == item, \"price\"] = price\n    return result", cases: one(priced, ["\"Tea\"", "18"], ["\"Lassi\"", "45"], ["\"Tea\"", "20"], ["\"Coffee\"", "25"], ["\"Tea\"", "10"], ["\"Coffee\"", "30"], ["\"Chai\"", "22"], ["\"Chai\"", "21"]), slips: [
      ["result.loc[result[\"item\"] == item, \"price\"] = price", "result[\"price\"] = price", "Now every drink has this price. Only the rows of one item should change, and loc needs a condition for that."],
      ["result.loc[result[\"item\"] == item, \"price\"] = price", "result[result[\"item\"] == item][\"price\"] = price", "Nothing changed. result[...] makes a new table, and you changed the price in that one. loc changes the table itself, in one step."],
      ["result.loc[result[\"item\"] == item, \"price\"] = price", "result.loc[result[\"item\"] == item] = price", "Without a column, the whole row was overwritten. Name the column after the comma."],
    ] },
  pdCosts: { title: "Look up the cost", text: "Write `with_cost(table, menu)`. `menu` has the columns `item` and `cost`. Return the table with the column `cost` added. Keep every row of `table`, even if its item isn’t on the menu.", hint: "table.merge(menu, on=\"item\", how=...) matches the rows by item. Which value of how keeps every row of the first table?",
    def: "def with_cost(table, menu):", start: "    return table.merge(menu, on=___, how=___)", body: "    return table.merge(menu, on=\"item\", how=\"left\")", cases: [["item,cups|Tea,40|Coffee,30", "item,cost|Coffee,9|Tea,4"], ["item,cups|Tea,40|Juice,5", "item,cost|Tea,4|Coffee,9"], ["item,cups|Tea,10|Tea,20|Tea,30", "item,cost|Tea,4"], ["item,cups|Juice,7", "item,cost|Tea,4"], ["item,cups|Lassi,3|Tea,8|Lassi,6", "item,cost|Tea,4|Lassi,12"], ["item,cups|Coffee,0", "item,cost|Tea,4|Coffee,9.5"], ["item,cups|Water,1|Tea,2|Juice,3|Tea,4", "item,cost|Tea,5|Chai,7"], ["item,cups|Chai,11|Coffee,12|Tea,13|Chai,14", "item,cost|Tea,4|Coffee,9|Chai,7|Lassi,12"]], slips: [
      ["how=\"left\"", "how=\"inner\"", "Items that aren’t on the menu have disappeared, and their cups with them. how=\"left\" keeps every row of the first table."],
      ["how=\"left\"", "how=\"right\"", "You kept every row of the menu, so drinks that nobody bought came along. The table on the left is the one to keep."],
      ["how=\"left\"", "how=\"outer\"", "outer keeps the rows of both, so the drinks that nobody bought are in the table too."],
      ["table.merge(menu, on=\"item\", how=\"left\")", "menu.merge(table, on=\"item\", how=\"left\")", "The two tables are swapped, so the menu decides which rows stay. Start with table."],
    ] },
  pdMonths: { title: "Two months, one table", text: "Write `join(first, second)`. Both tables have the same columns. Return one table with the rows of `first`, and below them those of `second`.", hint: "pd.concat takes a list of tables: pd.concat([first, second], ignore_index=True).",
    def: "def join(first, second):", start: "    return pd.concat(___)", body: "    return pd.concat([first, second], ignore_index=True)", cases: [["day,cups|1,40|2,36", "day,cups|1,28"], ["day,cups|1,5", "day,cups|2,6"], ["item,cups|Tea,40|Coffee,30", "item,cups|Tea,28|Coffee,31"], ["day,cups|1,7|2,8|3,9", "day,cups|1,7|2,8|3,9"], ["stand,cups|Park,26", "stand,cups|Market,34|Station,40"], ["day,cups|1,0|2,0", "day,cups|3,12.5"], ["a,b|1,2|3,4", "a,b|5,6|7,8"], ["item,cups|Lassi,9", "item,cups|Lassi,9"]], slips: [
      ["[first, second]", "[second, first]", "The second table came first. The order in the list is the order in the result."],
      ["ignore_index=True", "axis=1", "axis=1 puts the tables side by side. Without it, they are put below each other."],
      ["pd.concat([first, second], ignore_index=True)", "first", "That is only the first table."],
    ] },

  /* Summarizing */
  pdHowOften: { title: "How often?", text: "Write `entries(table)`. It returns how many rows each `helper` has, with the names as the row labels, in alphabetical order.", hint: "value_counts() counts each name. .sort_index() then puts the names in alphabetical order.",
    def: "def entries(table):", body: "    return table[\"helper\"].value_counts().sort_index()", cases: one(helpers), slips: [
      [".sort_index()", "", "The counts are right. value_counts puts the most frequent first, and the question asks for alphabetical order."],
      ["table[\"helper\"].value_counts().sort_index()", "table.groupby(\"helper\")[\"cups\"].sum()", "You added up the cups. The question asks how many rows there are."],
      ["table[\"helper\"].value_counts().sort_index()", "table[\"helper\"].nunique()", "That is how many different helpers there are. Count the rows of each."],
    ] },
  pdTotal: { title: "A total for each group", text: "Write `totals(table)`. It returns the total number of cups for each `helper`.", hint: "Read it aloud: group by helper, take the cups, add them up.",
    def: "def totals(table):", start: "    return table.groupby(___)[___].sum()", body: "    return table.groupby(\"helper\")[\"cups\"].sum()", cases: one(helpers), slips: [
      [".sum()", ".mean()", "Those are the averages. The question asks for the totals."],
      ["table.groupby(\"helper\")[\"cups\"].sum()", "table[\"cups\"].sum()", "That is one total for everybody. Group by helper first."],
      [".sum()", ".count()", "count tells how many rows each helper has. For the cups, add them up."],
    ] },
  pdReport: { title: "Several summaries", level: "Moderate", text: "Write `report(table)`. For each `helper`, it returns a table with three columns: `days`, the number of rows, `total`, the sum of the cups, and `average`, their mean.", hint: "agg takes the names of the new columns: .agg(days=\"count\", total=\"sum\", average=\"mean\").",
    def: "def report(table):", body: "    return table.groupby(\"helper\")[\"cups\"].agg(days=\"count\", total=\"sum\", average=\"mean\")", cases: one(helpers), slips: [
      ["average=\"mean\"", "average=\"median\"", "The last column holds the median. The average is the mean."],
      ["days=\"count\", total=\"sum\"", "days=\"sum\", total=\"count\"", "days and total are swapped. count is the number of rows, and sum adds the cups."],
      ["agg(days=\"count\", total=\"sum\", average=\"mean\")", "agg([\"count\", \"sum\", \"mean\"])", "The numbers are right, but the columns have the names count, sum and mean. Give them your own: days=\"count\"."],
    ] },
  pdVerdict: { title: "The fair comparison", level: "Moderate", text: "Now that you know what went wrong, compare the helpers fairly. Write `takings(table)`. Every coffee costs 25, whatever the table says. Return the total revenue of each `helper`, the highest first. The program below your function tries it with the real days from 15 June on.", files: { "clean.csv": clean }, post: "sales = pd.read_csv(\"clean.csv\")\nprint(takings(sales[sales[\"date\"] >= \"2026-06-15\"]))", hint: "Copy the table, set the price with loc, make the column revenue, group by helper, add up, and sort with ascending=False.",
    def: "def takings(table):", body: "    fixed = table.copy()\n    fixed.loc[fixed[\"item\"] == \"Coffee\", \"price\"] = 25\n    fixed[\"revenue\"] = fixed[\"cups\"] * fixed[\"price\"]\n    return fixed.groupby(\"helper\")[\"revenue\"].sum().sort_values(ascending=False)",
    cases: one(["helper,item,cups,price|Asha,Coffee,20,25|Ravi,Coffee,30,2.5|Asha,Tea,10,15", "helper,item,cups,price|Asha,Tea,10,15|Ravi,Tea,12,15", "helper,item,cups,price|Meera,Coffee,4,2.5|Ravi,Coffee,3,25", "helper,item,cups,price|Ravi,Coffee,1,2.5", "helper,item,cups,price|Asha,Coffee,10,2.5|Meera,Tea,20,15|Ravi,Coffee,11,25", "helper,item,cups,price|Meera,Tea,100,15|Meera,Coffee,1,2.5|Asha,Coffee,50,2.5", "helper,item,cups,price|Asha,Coffee,2,25|Asha,Coffee,2,2.5|Ravi,Tea,5,15", "helper,item,cups,price|Ravi,Chai,10,20|Asha,Chai,12,20|Meera,Coffee,9,2.5"]), slips: [
      ["    fixed.loc[fixed[\"item\"] == \"Coffee\", \"price\"] = 25\n", "", "You used the prices as they stand in the table. The wrong one is still in there."],
      ["sort_values(ascending=False)", "sort_values()", "The lowest came first. Use ascending=False."],
      ["[\"revenue\"].sum()", "[\"cups\"].sum()", "Those are cups. The question asks for the money: the revenue."],
    ] },

  /* Practice: moderate */
  pdBestDay: { title: "The best day", level: "Moderate", text: "Write `best_day(table)`. It returns the name of the day with the most cups. If several are equal, return the first.", hint: "table[\"cups\"].idxmax() gives the row label of the highest value. Then table.loc[label, \"day\"].",
    def: "def best_day(table):", body: "    return table.loc[table[\"cups\"].idxmax(), \"day\"]", cases: one(["day,cups|Mon,42|Tue,51|Wed,36", "day,cups|Mon,9|Tue,8", "day,cups|Sat,70", "day,cups|Mon,5|Tue,5|Wed,5", "day,cups|Mon,1|Tue,2|Wed,3|Thu,4", "day,cups|Fri,0|Sat,10|Sun,10", "day,cups|Mon,|Tue,3|Wed,2", "day,cups|Wed,12|Thu,99|Fri,98"]), slips: [
      ["table.loc[table[\"cups\"].idxmax(), \"day\"]", "table[\"cups\"].max()", "That is the highest number of cups. The question asks on which day it was."],
      ["table.loc[table[\"cups\"].idxmax(), \"day\"]", "table[\"cups\"].idxmax()", "That is the label of the row. Use it with loc to read the day."],
      ["table.loc[table[\"cups\"].idxmax(), \"day\"]", "table[\"day\"].max()", "That is the last day in alphabetical order. Find the row by its cups."],
    ] },
  pdAbove: { title: "Better than usual", level: "Moderate", text: "Write `above(table)`. It returns the rows in which `cups` is higher than the mean of the whole column.", hint: "Work out table[\"cups\"].mean() and use it in a condition.",
    def: "def above(table):", body: "    return table[table[\"cups\"] > table[\"cups\"].mean()]", cases: one([cups[0], cups[1], cups[2], cups[4], cups[5], cups[6], cups[7], helpers[7]]), slips: [
      ["> table[\"cups\"].mean()", "< table[\"cups\"].mean()", "Those are the rows below the mean."],
      ["> table[\"cups\"].mean()", "== table[\"cups\"].max()", "Those are only the very best rows. Everything above the mean counts."],
      ["table[table[\"cups\"] > table[\"cups\"].mean()]", "table[table[\"cups\"] > table[\"cups\"].mean()][\"cups\"]", "The rows are right, but you returned one column. Return the whole rows."],
    ] },
  pdLabel: { title: "Busy or quiet", level: "Moderate", text: "Write `label(table, limit)`. It returns a copy with a new column `mood`: the text `busy` where `cups` is at least `limit`, and `quiet` elsewhere.", hint: "Fill the column with \"quiet\" first. Then use loc to write \"busy\" into the rows that meet the condition.",
    def: "def label(table, limit):", body: "    result = table.copy()\n    result[\"mood\"] = \"quiet\"\n    result.loc[result[\"cups\"] >= limit, \"mood\"] = \"busy\"\n    return result", cases: one(helpers, ["30"], ["15"], ["60"], ["10"], ["4"], ["8"], ["29"], ["2"]), slips: [
      [">= limit", "> limit", "A day with exactly the limit should be busy. “At least” is >=."],
      ["    result[\"mood\"] = \"quiet\"\n", "", "The other rows have a gap instead of quiet. Fill the whole column with quiet first."],
      ["    result[\"mood\"] = \"quiet\"\n    result.loc[result[\"cups\"] >= limit, \"mood\"] = \"busy\"\n", "    result[\"mood\"] = result[\"cups\"] >= limit\n", "You have True and False. The question asks for the words busy and quiet."],
    ] },
  pdPart: { title: "Shares in percent", level: "Moderate", text: "Write `shares(table)`. It returns how many percent of all cups each `helper` sold.", hint: "First the total of each helper with groupby. Then divide by the total of the whole column, and multiply by 100.",
    def: "def shares(table):", body: "    return table.groupby(\"helper\")[\"cups\"].sum() / table[\"cups\"].sum() * 100", cases: one(helpers), slips: [
      [" * 100", "", "Those are shares between 0 and 1. For percent, multiply by 100."],
      ["table.groupby(\"helper\")[\"cups\"].sum() / table[\"cups\"].sum() * 100", "table[\"helper\"].value_counts(normalize=True).sort_index() * 100", "That is the share of the rows. The question asks for the share of the cups."],
      ["table.groupby(\"helper\")[\"cups\"].sum() / table[\"cups\"].sum()", "table.groupby(\"helper\")[\"cups\"].sum() / len(table)", "You divided by the number of rows. Divide by the total of the cups."],
    ] },
  pdOffer: { title: "A discount", level: "Moderate", text: "Write `offer(table, limit, percent)`. It returns a copy in which every `price` above `limit` is lowered by `percent` percent. The original table must not change.", hint: "Take a copy. Turn the price into decimals with .astype(float). Then use loc with a condition, and multiply by 1 - percent / 100.",
    def: "def offer(table, limit, percent):", body: "    result = table.copy()\n    result[\"price\"] = result[\"price\"].astype(float)\n    result.loc[result[\"price\"] > limit, \"price\"] *= 1 - percent / 100\n    return result", cases: one(priced, ["20", "10"], ["15", "50"], ["10", "100"], ["5", "20"], ["15", "10"], ["30", "10"], ["15", "20"], ["19", "0"]), slips: [
      ["1 - percent / 100", "percent / 100", "You kept only the discount. After 10 percent off, 90 percent of the price is left."],
      ["> limit", ">= limit", "A price of exactly the limit was lowered too. “Above” is >."],
      ["*= 1 - percent / 100", "-= percent", "You took off rupees. A percentage depends on the price itself."],
    ] },
  pdWeekend: { title: "Weekend sales", level: "Moderate", text: "Write `weekend(table)`. `date` holds text such as `2026-06-06`. Return the total of `cups` on Saturdays and Sundays.", hint: "pd.to_datetime(table[\"date\"]).dt.dayofweek is 0 for Monday, so the weekend is 5 and 6.",
    def: "def weekend(table):", body: "    day = pd.to_datetime(table[\"date\"]).dt.dayofweek\n    return table.loc[day >= 5, \"cups\"].sum()", cases: one(["date,cups|2026-06-05,10|2026-06-06,20|2026-06-07,30|2026-06-08,40", "date,cups|2026-06-01,10|2026-06-02,20", "date,cups|2026-06-13,7", "date,cups|2026-06-14,7|2026-06-20,8", "date,cups|2026-06-19,100|2026-06-20,1", "date,cups|2024-02-24,3|2024-02-25,4|2024-02-29,5", "date,cups|2026-06-07,2|2026-06-06,2|2026-06-07,2", "date,cups|2025-12-27,11|2025-12-31,50"]), slips: [
      ["day >= 5", "day > 5", "Only Sunday was counted. Monday is 0, so Saturday is 5 and Sunday is 6."],
      ["day >= 5", "day < 5", "Those are the working days."],
      ["table.loc[day >= 5, \"cups\"].sum()", "(day >= 5).sum()", "That is the number of weekend rows. Add up their cups."],
    ] },
  pdNames: { title: "First and last name", level: "Moderate", text: "The column `name` holds a first and a last name with a space between them. Write `split_names(table)`. It returns a table with only two columns, `first` and `last`.", hint: "table[\"name\"].str.split(\" \") gives a list in each row. .str[0] takes the first part, and .str[1] the second.",
    def: "def split_names(table):", body: "    parts = table[\"name\"].str.split(\" \")\n    return pd.DataFrame({\"first\": parts.str[0], \"last\": parts.str[1]})", cases: one(["name,cups|Asha Rao,3|Ravi Nair,5", "name,cups|Meera Das,1", "name,cups|Tim Lee,1|Ana Diaz,2|Bo Li,3", "name,cups|X Y,0", "name,cups|Asha Rao,1|Asha Das,2", "name,cups|Leo Park,9|Kim Station,8", "name,cups|A Bee,1|C Dee,2|E Eff,3|G Aitch,4", "name,cups|Noor Khan,6|Omar Khan,7"]), slips: [
      ["\"first\": parts.str[0], \"last\": parts.str[1]", "\"first\": parts.str[1], \"last\": parts.str[0]", "First and last are swapped. The first part is at position 0."],
      ["\"first\": parts.str[0], \"last\": parts.str[1]", "\"first\": table[\"name\"].str[0], \"last\": table[\"name\"].str[1]", "Those are the first two letters. Split the name at the space, and take the parts."],
      ["return pd.DataFrame({\"first\": parts.str[0], \"last\": parts.str[1]})", "return parts", "You have a list in each row. Make two columns out of it."],
    ] },
  pdVariety: { title: "How many different drinks?", level: "Moderate", text: "Write `variety(table)`. For each `stand`, it returns how many different drinks it sold. A drink that comes several times counts once.", hint: "nunique means “number of unique values”. Use it after groupby(\"stand\")[\"item\"].",
    def: "def variety(table):", body: "    return table.groupby(\"stand\")[\"item\"].nunique()", cases: one(cups), slips: [
      [".nunique()", ".count()", "count counts every row, so a drink that comes twice was counted twice. nunique counts each once."],
      ["table.groupby(\"stand\")[\"item\"].nunique()", "table[\"item\"].nunique()", "That is the number for all the stands together. Group by stand first."],
      ["table.groupby(\"stand\")[\"item\"].nunique()", "table.groupby(\"item\")[\"stand\"].nunique()", "That is the other way round: how many stands sell each drink."],
    ] },

  /* Practice: hard */
  pdFavorite: { title: "The favorite of each stand", level: "Hard", text: "Write `favorites(table)`. For each `stand`, it returns the row with the most `cups`, as a table ordered by the name of the stand. If two drinks are equal, take the one that comes first.", hint: "table.groupby(\"stand\")[\"cups\"].idxmax() gives the row label of the best drink of each stand. Pass these labels to loc.",
    def: "def favorites(table):", body: "    rows = table.groupby(\"stand\")[\"cups\"].idxmax()\n    return table.loc[rows]", cases: one(cups), slips: [
      ["    rows = table.groupby(\"stand\")[\"cups\"].idxmax()\n    return table.loc[rows]", "    return table.groupby(\"stand\", as_index=False).max()", "max looked at each column on its own, so the drink and the cups may come from different rows. Find the row first, and then take it whole."],
      ["idxmax", "idxmin", "Those are the drinks that sell worst."],
      ["table.loc[rows]", "table.loc[[table[\"cups\"].idxmax()]]", "That is the best row of all. Every stand should have one."],
    ] },
  pdChange: { title: "Up or down?", level: "Hard", text: "Write `change(table)`. It returns a copy with a new column `change`: how many more cups were sold than in the row before. The first row has nothing before it, so it gets 0.", hint: "table[\"cups\"].diff() subtracts the value of the row before. The first result is a gap, which .fillna(0) replaces.",
    def: "def change(table):", body: "    result = table.copy()\n    result[\"change\"] = result[\"cups\"].diff().fillna(0)\n    return result", cases: one(["day,cups|Mon,42|Tue,51|Wed,36", "day,cups|Mon,5|Tue,5", "day,cups|Mon,7", "day,cups|Mon,1|Tue,2|Wed,4|Thu,8", "day,cups|Mon,9|Tue,0", "day,cups|Mon,2.5|Tue,3", "day,cups|Mon,0|Tue,10|Wed,0|Thu,10", "day,cups|Mon,100|Tue,90|Wed,95"]), slips: [
      [".fillna(0)", "", "The first row has a gap, because there is nothing before it. Fill it with 0."],
      ["result[\"cups\"].diff().fillna(0)", "result[\"cups\"].diff(-1).fillna(0)", "You compared with the row after. diff() without a number looks back."],
      ["result[\"cups\"].diff().fillna(0)", "result[\"cups\"] - result[\"cups\"][0]", "You compared with the first row each time. Compare with the row just before."],
    ] },
  pdRunning: { title: "A running total for each helper", level: "Hard", text: "Write `running(table)`. It returns a copy with a new column `so_far`: how many cups this `helper` has sold up to and including this row.", hint: "cumsum is the running total. After groupby(\"helper\")[\"cups\"], it starts again for each helper, and the rows keep their order.",
    def: "def running(table):", body: "    result = table.copy()\n    result[\"so_far\"] = result.groupby(\"helper\")[\"cups\"].cumsum()\n    return result", cases: one(helpers), slips: [
      ["result.groupby(\"helper\")[\"cups\"].cumsum()", "result[\"cups\"].cumsum()", "That is one running total for everybody. Each helper needs their own, so group first."],
      ["cumsum()", "transform(\"sum\")", "That is the final total of each helper, in every row. It should grow from row to row."],
      ["[\"cups\"].cumsum()", "[\"cups\"].cumcount()", "That counts the rows. Add up the cups."],
    ] },
  pdGroupFill: { title: "Fill gaps by group", level: "Hard", text: "A gap at a small stand shouldn’t be filled with the number of a large one. Write `fill(table)`. It returns a copy in which every gap in `cups` gets the mean of the same `stand`.", hint: "groupby(\"stand\")[\"cups\"].transform(\"mean\") gives every row the mean of its own group. Pass that to fillna.",
    def: "def fill(table):", body: "    result = table.copy()\n    usual = result.groupby(\"stand\")[\"cups\"].transform(\"mean\")\n    result[\"cups\"] = result[\"cups\"].fillna(usual)\n    return result", cases: one(["stand,cups|Park,10|Park,|Market,50|Market,60|Market,", "stand,cups|Park,4|Market,8", "stand,cups|Park,|Park,6", "stand,cups|A,1|B,100|A,|B,|A,3", "stand,cups|A,0|A,|B,9", "stand,cups|A,2|A,3|A,|A,10", "stand,cups|X,|Y,|X,5|Y,7", "stand,cups|Station,40|Station,44|Park,20|Park,|Station,"]), slips: [
      ["result.groupby(\"stand\")[\"cups\"].transform(\"mean\")", "result[\"cups\"].mean()", "You used the mean of all the stands together. Each stand has its own."],
      ["transform(\"mean\")", "mean()", "The result has one row for each stand, so it doesn’t fit the rows of the table. transform repeats it for every row."],
      ["fillna(usual)", "fillna(0)", "A gap means “not written down”, not “none sold”. Use the mean of the stand."],
    ] },
  pdGrid: { title: "A table of tables", level: "Hard", text: "Write `grid(table)`. It returns a table with one row for each `stand`, one column for each `item`, and the total of `cups` in the cells. Where nothing was sold, there should be a 0.", hint: "pivot_table takes index, columns, values, aggfunc=\"sum\" and fill_value=0.",
    def: "def grid(table):", body: "    return table.pivot_table(index=\"stand\", columns=\"item\", values=\"cups\", aggfunc=\"sum\", fill_value=0)", cases: one(cups), slips: [
      [", fill_value=0", "", "Where a stand doesn’t sell a drink, there is a gap. fill_value=0 writes a 0."],
      ["aggfunc=\"sum\"", "aggfunc=\"mean\"", "Where a drink comes twice, you have its mean. The question asks for the total."],
      ["index=\"stand\", columns=\"item\"", "index=\"item\", columns=\"stand\"", "Rows and columns are swapped. The stands should be the rows."],
    ] },
  pdEach: { title: "The top n of each group", level: "Hard", text: "Write `top(table, n)`. For each `stand`, it returns its `n` rows with the most `cups`. The whole table is ordered by `stand`, and then by `cups` from high to low.", hint: "Sort first, by both columns: sort_values([\"stand\", \"cups\"], ascending=[True, False]). Then .groupby(\"stand\").head(n).",
    def: "def top(table, n):", body: "    ordered = table.sort_values([\"stand\", \"cups\"], ascending=[True, False])\n    return ordered.groupby(\"stand\").head(n)", cases: one(cups, ["1"], ["1"], ["2"], ["1"], ["2"], ["1"], ["1"], ["2"]), slips: [
      ["ordered.groupby(\"stand\").head(n)", "ordered.head(n)", "Those are the first n rows of the whole table. Take n from each stand."],
      ["ascending=[True, False]", "ascending=[True, True]", "Within each stand, the lowest came first. The second column needs False."],
      ["table.sort_values([\"stand\", \"cups\"], ascending=[True, False])", "table", "Without sorting, head takes the first rows it meets, not the best."],
    ] },
  pdMoney: { title: "Money as text", level: "Hard", text: "Someone typed the prices as text, such as `Rs 1 200`. Write `money(table)`. It returns the column `price` as whole numbers, without the `Rs` and without the spaces.", hint: "Use .str.replace(\"Rs\", \"\") and .str.replace(\" \", \"\"), and then .astype(int).",
    def: "def money(table):", body: "    return table[\"price\"].str.replace(\"Rs\", \"\").str.replace(\" \", \"\").astype(int)", cases: one(["item,price|Oven,Rs 1 200|Cup,Rs 15", "item,price|Pan,Rs 300", "item,price|A,Rs 1|B,Rs 10|C,Rs 100", "item,price|Van,Rs 1 250 000", "item,price|A,Rs 7|B,Rs7", "item,price|Table,Rs 2 000|Chair,Rs 999", "item,price|A,Rs 0|B,Rs 50", "item,price|Fridge,Rs 18 500|Fan,Rs 1 050"]), slips: [
      [".astype(int)", "", "It looks right, but it is still text. You can’t add it up. Finish with .astype(int)."],
      [".str.replace(\" \", \"\")", ".str.split().str[0]", "You kept only the first part, so 1 200 became 1. Remove all the spaces instead."],
      [".str.replace(\"Rs\", \"\").str.replace(\" \", \"\").astype(int)", ".str.len()", "That is the length of each text."],
    ] },
  pdRate: { title: "How many passed?", level: "Hard", text: "Write `pass_rate(table, limit)`. For each `group`, return how many percent of the students have at least `limit` points. Students without a result, a gap, don’t count.", hint: "Remove the gaps with dropna(subset=[\"points\"]). Then the mean of a column of True and False is the share. You can group a condition by another column: (t[\"points\"] >= limit).groupby(t[\"group\"]).mean().",
    def: "def pass_rate(table, limit):", body: "    t = table.dropna(subset=[\"points\"])\n    return (t[\"points\"] >= limit).groupby(t[\"group\"]).mean() * 100", cases: one(["group,points|A,50|A,30|B,80|B,", "group,points|A,1|A,2|A,3|A,4", "group,points|X,10", "group,points|A,|A,60|A,|B,20", "group,points|B,5|A,5|B,6|A,4", "group,points|A,40|A,40|B,39", "group,points|C,90|B,70|A,50|C,10|B,", "group,points|A,0|B,100|B,0|B,50"], ["40"], ["3"], ["11"], ["50"], ["5"], ["40"], ["50"], ["50"]), slips: [
      ["    t = table.dropna(subset=[\"points\"])\n", "    t = table\n", "Students without a result were counted as failed. Remove the gaps first."],
      [">= limit", "> limit", "Exactly the limit is enough to pass. Use >=."],
      [".mean() * 100", ".sum()", "That is the number of students who passed. The question asks for percent."],
    ] },

  /* Practice: really hard */
  pdDummies: { title: "Categories for a model", level: "Really hard", text: "A model can’t calculate with words. Write `encode(table, column)`. It replaces the column by one new column for each of its values, with 1 where the row had that value and 0 elsewhere. The new columns are called like `stand_Park`, and all other columns stay.", hint: "pd.get_dummies(table, columns=[column], dtype=int) does it in one step.",
    def: "def encode(table, column):", body: "    return pd.get_dummies(table, columns=[column], dtype=int)", cases: one(cups, ["\"stand\""], ["\"item\""], ["\"stand\""], ["\"item\""], ["\"item\""], ["\"stand\""], ["\"item\""], ["\"stand\""]), slips: [
      [", dtype=int", "", "Your columns hold True and False. dtype=int turns them into 1 and 0."],
      ["pd.get_dummies(table, columns=[column], dtype=int)", "pd.get_dummies(table, dtype=int)", "Without columns=, every column of text was replaced. Name the one that was asked for."],
      ["pd.get_dummies(table, columns=[column], dtype=int)", "pd.get_dummies(table[column], dtype=int)", "The other columns are gone, and the new names lack the first part. Pass the whole table, with columns=[column]."],
    ] },
  pdScale: { title: "Scale every number", level: "Really hard", text: "Write `scale(table)`. It returns a copy in which each column of numbers runs from 0 to 1: subtract its smallest value, and divide by its range. Columns of text stay as they are. In a column where all values are equal, everything becomes 0.", hint: "table.select_dtypes(\"number\").columns are the columns with numbers. Go through them with a loop. If the range is 0, divide by 1.",
    def: "def scale(table):", body: "    result = table.copy()\n    for c in result.select_dtypes(\"number\").columns:\n        low, high = result[c].min(), result[c].max()\n        result[c] = (result[c] - low) / ((high - low) or 1)\n    return result", cases: one([priced[1], priced[0], "a,b|1,5|2,5|3,5", "name,x|p,10|q,20|r,15", "x|7", "x,y|0,100|10,0|5,50", "item,cups|Tea,-5|Coffee,5", "a,b,c|1,x,4|3,y,8|2,z,5"]), slips: [
      ["((high - low) or 1)", "(high - low)", "In a column where all values are equal, you divide 0 by 0 and get a gap. Divide by 1 there."],
      ["(result[c] - low) / ((high - low) or 1)", "result[c] / (high or 1)", "The largest is 1, but the smallest isn’t 0. Subtract the smallest first."],
      ["(result[c] - low) / ((high - low) or 1)", "(result[c] - result[c].mean()) / ((high - low) or 1)", "You subtracted the mean, so half of the values are negative. Subtract the smallest."],
    ] },
  pdPast: { title: "Train on the past", level: "Really hard", text: "A model that predicts the future must be tested on days that come after its training days. Write `split(table, day)`. Sort the rows by `date`. Return two tables as a tuple: the rows before `day`, and the rows from `day` on. `date` holds text such as `2026-06-01`.", hint: "Dates written as year-month-day sort correctly even as text. So table.sort_values(\"date\") is enough, and you can compare with < and >=.",
    def: "def split(table, day):", body: "    t = table.sort_values(\"date\")\n    return t[t[\"date\"] < day], t[t[\"date\"] >= day]", cases: one(["date,cups|2026-06-03,3|2026-06-01,1|2026-06-02,2", "date,cups|2026-06-01,5|2026-07-01,6", "date,cups|2026-12-31,1|2025-01-01,2", "date,cups|2026-06-05,1|2026-06-04,2|2026-06-05,3", "date,cups|2026-01-02,1|2026-01-01,2|2026-01-04,4|2026-01-03,3", "date,cups|2026-06-10,1|2026-06-09,2", "date,cups|2024-02-29,1|2024-02-28,2|2024-03-01,3", "date,cups|2026-06-02,9|2026-06-01,8|2026-06-03,7"], ["\"2026-06-02\""], ["\"2026-06-15\""], ["\"2026-01-01\""], ["\"2026-06-05\""], ["\"2026-01-03\""], ["\"2026-06-10\""], ["\"2024-02-29\""], ["\"2026-06-02\""]), slips: [
      ["t[t[\"date\"] < day], t[t[\"date\"] >= day]", "t[t[\"date\"] <= day], t[t[\"date\"] >= day]", "The rows of that day are in both tables, so the model has seen a part of its test. Use < for the first."],
      ["t[t[\"date\"] < day], t[t[\"date\"] >= day]", "t[t[\"date\"] <= day], t[t[\"date\"] > day]", "The day itself belongs to the second table."],
      ["table.sort_values(\"date\")", "table", "The rows are not sorted by date."],
      ["t[t[\"date\"] < day], t[t[\"date\"] >= day]", "t[t[\"date\"] >= day], t[t[\"date\"] < day]", "The two tables are swapped. The past comes first."],
    ] },
  pdOutliers: { title: "Remove the outliers", level: "Really hard", text: "Write `usual(table)`. Work out the first and third quartile of `cups`, and their distance, the IQR. Return only the rows between `Q1 - 1.5 * IQR` and `Q3 + 1.5 * IQR`, both included.", hint: "table[\"cups\"].quantile(0.25) is the first quartile, and quantile(0.75) the third. .between(low, high) includes both ends.",
    def: "def usual(table):", body: "    q1, q3 = table[\"cups\"].quantile(0.25), table[\"cups\"].quantile(0.75)\n    reach = 1.5 * (q3 - q1)\n    return table[table[\"cups\"].between(q1 - reach, q3 + reach)]", cases: one(["day,cups|1,40|2,42|3,41|4,39|5,400", "day,cups|1,10|2,11|3,12", "day,cups|1,1|2,50|3,51|4,52|5,53", "day,cups|1,5|2,5|3,5|4,5|5,6", "day,cups|1,0|2,10|3,20|4,30|5,40|6,95", "day,cups|1,7", "day,cups|1,20|2,22|3,24|4,26|5,33", "day,cups|1,20|2,22|3,24|4,26|5,32"]), slips: [
      ["1.5 * (q3 - q1)", "(q3 - q1)", "Your limits are too narrow. The reach is 1.5 times the IQR."],
      ["table[table[\"cups\"].between(q1 - reach, q3 + reach)]", "table[table[\"cups\"].between(q1, q3)]", "You kept only the middle half. Extend the limits by 1.5 times the IQR on both sides."],
      ["table[table[\"cups\"].between(q1 - reach, q3 + reach)]", "table[table[\"cups\"] <= q3 + reach]", "Values that are far too low are still there. An outlier can lie on either side."],
    ] },
  pdSmooth: { title: "See the trend", level: "Really hard", text: "Single days jump up and down. Write `smooth(table, n)`. It returns a copy with a new column `trend`: the mean of `cups` over this row and the rows before it, `n` rows in all. Where there aren’t enough rows yet, use those that exist.", hint: "table[\"cups\"].rolling(n, min_periods=1).mean() moves a window of n rows down the column.",
    def: "def smooth(table, n):", body: "    result = table.copy()\n    result[\"trend\"] = result[\"cups\"].rolling(n, min_periods=1).mean()\n    return result", cases: one(["day,cups|1,10|2,20|3,30|4,40", "day,cups|1,6|2,0|3,6", "day,cups|1,5", "day,cups|1,1|2,3|3,5|4,7|5,9", "day,cups|1,10|2,0|3,10|4,0", "day,cups|1,4|2,8", "day,cups|1,3|2,3|3,30|4,3|5,3", "day,cups|1,100|2,50|3,0"], ["3"], ["2"], ["3"], ["2"], ["4"], ["1"], ["3"], ["2"]), slips: [
      [", min_periods=1", "", "The first rows have gaps, because the window isn’t full yet. min_periods=1 uses what is there."],
      ["rolling(n, min_periods=1).mean()", "rolling(n, min_periods=1).sum()", "Those are sums. The trend is the mean of the window."],
      ["rolling(n, min_periods=1).mean()", "expanding().mean()", "That is the mean of everything so far. Only the last n rows should count."],
    ] },
  pdAges: { title: "Groups of ages", level: "Really hard", text: "Write `ages(table)`. It returns how many people are in each group: `child` for ages up to 12, `teen` for 13 to 19, and `adult` for 20 and more. Return all three groups in this order, even if one of them is empty, as a dictionary.", hint: "pd.cut(table[\"age\"], bins=[-1, 12, 19, 200], labels=[\"child\", \"teen\", \"adult\"]) gives every row its group. value_counts(sort=False).to_dict() counts them, the empty ones too.",
    def: "def ages(table):", body: "    group = pd.cut(table[\"age\"], bins=[-1, 12, 19, 200], labels=[\"child\", \"teen\", \"adult\"])\n    return group.value_counts(sort=False).to_dict()", cases: one(["name,age|A,5|B,15|C,40", "name,age|A,30|B,31", "name,age|A,12|B,13", "name,age|A,19|B,20", "name,age|A,0", "name,age|A,12|B,12|C,19|D,20|E,99", "name,age|A,14|B,15|C,16", "name,age|A,2|B,64|C,3|D,18"]), slips: [
      ["bins=[-1, 12, 19, 200]", "bins=[-1, 13, 20, 200]", "People of exactly 13 or 20 landed one group too low. Each bin includes its upper end, so use 12 and 19."],
      ["bins=[-1, 12, 19, 200]", "bins=[0, 12, 19, 200]", "A baby of age 0 is missing. The lower end of a bin isn’t included, so start below 0."],
      ["group.value_counts(sort=False).to_dict()", "{k: v for k, v in group.value_counts(sort=False).to_dict().items() if v}", "An empty group is missing. All three should be there, with a 0 if necessary."],
    ] },
  pdBack: { title: "Who came back?", level: "Really hard", text: "Each row is one visit, with a `customer` and a `date`. Write `returning(table)`. It returns a sorted list of the customers who came on at least two different days. Two visits on one day count as one.", hint: "groupby(\"customer\")[\"date\"].nunique() counts the different days. Keep those with 2 or more. The names are in the index: sorted(days[days >= 2].index).",
    def: "def returning(table):", body: "    days = table.groupby(\"customer\")[\"date\"].nunique()\n    return sorted(days[days >= 2].index)", cases: one(["customer,date|Tim,2026-06-01|Ana,2026-06-01|Tim,2026-06-02", "customer,date|Tim,2026-06-01|Tim,2026-06-01", "customer,date|Bo,2026-06-01|Bo,2026-06-02|Ana,2026-06-01|Ana,2026-06-05", "customer,date|Leo,2026-06-01", "customer,date|A,1|A,1|A,2|B,3|B,3|C,1|C,2", "customer,date|Zoe,1|Zoe,2|Zoe,3", "customer,date|X,1|Y,1|Z,1", "customer,date|Kim,1|Lee,1|Kim,1|Lee,2|Max,4|Max,5"]), slips: [
      ["nunique()", "count()", "Somebody who came twice on one day was counted as well. nunique counts the different days."],
      ["days >= 2", "days > 2", "Two days are enough. “At least two” is >= 2."],
      ["sorted(days[days >= 2].index)", "sorted(days[days < 2].index)", "Those are the customers who did not come back."],
    ] },
  pdPrepare: { title: "From raw table to model", level: "Really hard", text: "Do the whole preparation in one function. Write `prepare(table)`. First remove rows that appear twice. Then fill the gaps in `cups` with the median of what is left. Then replace `stand` by columns of 0 and 1, such as `stand_Park`. Return the result with fresh row numbers.", hint: "Three steps you already know: drop_duplicates(), fillna(median), and pd.get_dummies(t, columns=[\"stand\"], dtype=int). Finish with reset_index(drop=True). The order matters.",
    def: "def prepare(table):", body: "    t = table.drop_duplicates().copy()\n    t[\"cups\"] = t[\"cups\"].fillna(t[\"cups\"].median())\n    t = pd.get_dummies(t, columns=[\"stand\"], dtype=int)\n    return t.reset_index(drop=True)", cases: one(["day,stand,cups|1,Park,10|1,Park,10|2,Market,30|3,Park,", "day,stand,cups|1,A,5|2,B,6", "day,stand,cups|1,A,|2,A,4|3,A,8|3,A,8", "day,stand,cups|1,X,7", "day,stand,cups|1,A,1|1,A,1|1,A,1|2,B,9|3,B,", "day,stand,cups|1,Station,40|2,Market,|3,Park,20|4,Park,24", "day,stand,cups|1,A,|1,A,|2,B,3", "day,stand,cups|2,C,5|1,B,5|2,C,5|3,A,"]), slips: [
      ["table.drop_duplicates().copy()", "table.copy()", "The rows that appear twice are still there."],
      ["    t = table.drop_duplicates().copy()\n    t[\"cups\"] = t[\"cups\"].fillna(t[\"cups\"].median())\n", "    t = table.copy()\n    t[\"cups\"] = t[\"cups\"].fillna(t[\"cups\"].median())\n    t = t.drop_duplicates()\n", "You filled the gaps first, so the double rows counted twice in the median. Remove them before you calculate anything."],
      ["t[\"cups\"].median()", "0", "The gaps became 0. Use the median."],
      ["    t = pd.get_dummies(t, columns=[\"stand\"], dtype=int)\n", "", "The stand is still a word, and a model can’t calculate with it."],
    ] },
};
export const tasks = build(raw, wants, false);
