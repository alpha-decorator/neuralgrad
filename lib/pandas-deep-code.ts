/** Every code sample of the Pandas Deep dive, checked by `npm run check-code -- pandas-deep`. The exercises are in pandas-deep-tasks.ts, the practice set in pandas-deep-practice.ts.
    The data and the case are in order-data.ts. Don’t give away the end before the lesson about grouping. */
import { last, py, samples } from "./lab.ts";
import { customers, fees, october, september } from "./order-data.ts";
import { tasks } from "./pandas-deep-tasks.ts";
import type { Snippet } from "./python-code.ts";

const raw = { "orders.csv": september.orders }, people = { "customers.csv": customers }, rates = { "fees.csv": fees }, bank = { "payouts.csv": september.payouts };
const paid = { "paid.csv": september.paid }, settled = { "settled.csv": september.settled };

const CLEAN = `def clean(orders):
    """The last line of each order, with real numbers, and only what was paid."""
    text = orders["amount"].str.replace("[₹, ]", "", regex=True)
    return (
        orders
        .assign(amount=pd.to_numeric(text), stand=orders["stand"].str.strip().str.capitalize())
        .sort_values("updated")
        .drop_duplicates("order", keep="last")
        .query("status == 'paid'")
    )`;
const LOCAL = `def add_days(orders, zone="+05:30"):
    """The day and the week of each order, by the clock of the town."""
    placed = pd.to_datetime(orders["placed"], utc=True).dt.tz_convert(zone)
    day = placed.dt.tz_localize(None).dt.normalize()
    return orders.assign(day=day, week=day - pd.to_timedelta(day.dt.dayofweek, unit="D"))`;
const CHARGE = `def charge(orders, fees):
    """The fee of each order, by the rate of its day, and what is left."""
    rates = fees.assign(valid_from=pd.to_datetime(fees["valid_from"]))
    table = pd.merge_asof(orders.sort_values("day"), rates, left_on="day", right_on="valid_from")
    table["fee"] = (table["amount"] * table["rate"]).round(2)
    return table.assign(net=table["amount"] - table["fee"])`;
const COMPARE = `def compare(orders, payouts):
    """Expected minus paid out, for each week and stand."""
    ours = orders.pivot_table(index="week", columns="stand", values="net", aggfunc="sum")
    theirs = payouts.assign(week=pd.to_datetime(payouts["week"])).set_index("week")
    return (ours - theirs).round(2)`;
const books = { "books.py": `import pandas as pd\n\n\n${[CLEAN, LOCAL, CHARGE, COMPARE].join("\n\n\n")}\n` };

export const pdx: Record<string, Snippet> = { ...samples({
  /* Messy data */
  pxCase: { file: "report.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders.shape)
print(orders.head(4))
print(orders["amount"].dtype)
`, guess: { q: "The amounts look like numbers. But what type did Pandas give this column? Guess the last line.", answer: "str", ok: ["text", "string", "object"], why: "There is a ₹ in the cells, and in some a comma. A single cell like this is enough, and the whole column is read as text." },
    move: { text: "What happens if you add up text? Print the sum of the first two amounts.", hint: "print(orders[\"amount\"].head(2).sum())", add: "print(orders[\"amount\"].head(2).sum())", tests: [last("₹1,100930.00")] } },
  pxMoney: { file: "money.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
text = orders["amount"].str.replace("[₹, ]", "", regex=True)
orders["amount"] = pd.to_numeric(text)

print(text.head(3).tolist())
print(orders["amount"].iloc[0])
print(orders["amount"].sum())
`, guess: { q: "The first amount was ₹1,100. What will the second line show, after the text has become a number?", answer: "1100.0", ok: ["1100"], why: "The sign and the comma are gone, and to_numeric made a number. It has a .0 because some cells were written with decimals, such as 930.00." },
    move: { text: "Now that they are numbers, you can compare them. Print the largest amount.", hint: "print(orders[\"amount\"].max())", add: "print(orders[\"amount\"].max())", tests: [last("1360.0")] } },
  pxSpelling: { file: "stands.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
print(sorted(orders["stand"].unique()))

orders["stand"] = orders["stand"].str.strip().str.capitalize()
print(orders["stand"].nunique())
`, guess: { q: "There are four stands: Station, Market, Park and Harbor. How many different names are left after the cleaning?", answer: "4", why: "Spaces at the ends and small first letters made several names out of one. You know this from the first case." },
    move: { text: "Some lines belong to orders that were placed in August. Print how many lines, with `.str.contains`.", hint: "contains gives True or False for each row, and sum counts the True ones: orders[\"placed\"].str.contains(\"2026-08\").sum()", add: "print(orders[\"placed\"].str.contains(\"2026-08\").sum())", tests: [{ call: "(output.split() or [''])[-1] == str(orders['placed'].str.contains('2026-08').sum())", say: "The number of lines from August is shown." }] } },
  pxCopies: { file: "last.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
print(orders[orders["order"] == 1003])
print(len(orders))
print(orders["order"].nunique())

newest = orders.sort_values("updated").drop_duplicates("order", keep="last")
print(len(newest))
`, guess: { q: "The file has 711 lines, but only 604 different order numbers. How many rows will newest have?", answer: "604", why: "One row for each order number: the last thing that happened to it." },
    move: { text: "What became of these orders? Print how many of them were canceled in the end.", hint: "print((newest[\"status\"] == \"canceled\").sum())", add: "print((newest[\"status\"] == \"canceled\").sum())", tests: [last("43")] } },
  pxKinds: { file: "week.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
days = pd.to_datetime(orders["placed"]).dt.day_name()
print(days.value_counts().sort_index().index[0])

week = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"]
days = pd.Series(pd.Categorical(days, categories=week, ordered=True))
print(days.value_counts().sort_index())
`, guess: { q: "The names of the days are sorted as text at first. Which day comes first in the alphabet?", answer: "Friday", ok: ["friday"], why: "F comes before M, S, T and W. For a chart of a week, this order is useless. The category below knows the right one." },
    move: { text: "An ordered category can also be compared. Print how many lines are from the weekend, with `days >= \"Saturday\"`.", hint: "print((days >= \"Saturday\").sum())", add: "print((days >= \"Saturday\").sum())", tests: [{ call: "(output.split() or [''])[-1] == str((days >= 'Saturday').sum())", say: "The number of lines from Saturday and Sunday is shown." }, { call: "'>=' in source", say: "You compared the days with >=." }] } },
  pxPaid: { file: "first_step.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
text = orders["amount"].str.replace("[₹, ]", "", regex=True)
orders["amount"] = pd.to_numeric(text)
print(orders["amount"].sum())

newest = orders.sort_values("updated").drop_duplicates("order", keep="last")
print(newest["amount"].sum())

paid = newest[newest["status"] == "paid"]
print(paid["amount"].sum())
`, guess: { q: "The lines of canceled orders are still in the second sum. Will the third sum be larger or smaller?", answer: "smaller", ok: ["Smaller", "less", "lower"], why: "258,300 for all the lines, 220,995 for the last line of each order, and 206,825 for the orders that were really paid. Each step brings you closer to the bank." },
    move: { text: "Print how much money was in the orders that were canceled.", hint: "The difference of two sums: print(newest[\"amount\"].sum() - paid[\"amount\"].sum())", add: "print(newest[\"amount\"].sum() - paid[\"amount\"].sum())", tests: [last("14170.0")] } },

  /* Joining in depth */
  pxTwice: { file: "areas.py", files: { ...paid, ...people }, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
customers = pd.read_csv("customers.csv")

both = paid.merge(customers, on="customer")
print(len(paid))
print(len(both))
print(both["amount"].sum())
`, guess: { q: "paid has 561 orders, and each order belongs to one customer. How many rows will both have?", answer: "646", why: "Almost everybody expects 561. But the join made 85 rows that don’t exist, and with them 28,660 rupees." },
    move: { text: "Find out why. Print how many rows of `customers` repeat a customer that was already there. `.duplicated()` marks them with True.", hint: "print(customers[\"customer\"].duplicated().sum())", add: "print(customers[\"customer\"].duplicated().sum())", tests: [last("6")] } },
  pxCurrent: { file: "current.py", files: { ...paid, ...people }, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
customers = pd.read_csv("customers.csv")
print(customers[customers["customer"] == "C02"])

current = customers.sort_values("since").drop_duplicates("customer", keep="last")
both = paid.merge(current, on="customer", how="left", validate="m:1")
print(len(both))
print(both["amount"].sum())
`, guess: { q: "Now each customer is in the list only once. How many rows will both have?", answer: "561", why: "Every order finds exactly one partner, so the table has become wider, and not longer. The sum is the one that you know: 206,825." },
    move: { text: "Now the question can be answered: which area brings the most money? Print its name.", hint: "both.groupby(\"area\")[\"amount\"].sum().idxmax()", add: "print(both.groupby(\"area\")[\"amount\"].sum().idxmax())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == both.groupby('area')['amount'].sum().idxmax()", say: "The area with the most money is shown." }] } },
  pxMissing: { file: "silent.py", files: { ...paid, ...people }, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
customers = pd.read_csv("customers.csv")
current = customers.sort_values("since").drop_duplicates("customer", keep="last")

both = current.merge(paid, on="customer", how="left", indicator=True)
print(both["_merge"].value_counts())
print(both.loc[both["_merge"] == "left_only", ["customer", "name", "order"]])
`, guess: { q: "The list has 64 customers, and the orders come from 60 different ones. A customer without an order is found only in the left table. How many rows will say left_only?", answer: "4", why: "64 − 60 = 4. how=\"left\" keeps these customers, although they have no partner, and the column order has a gap there." },
    move: { text: "Print the names of these silent customers as a list.", hint: "both.loc[both[\"_merge\"] == \"left_only\", \"name\"].tolist()", add: "print(both.loc[both[\"_merge\"] == \"left_only\", \"name\"].tolist())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(both.loc[both['_merge'] == 'left_only', 'name'].tolist())", say: "The last line is a list of the names." }] } },
  pxKeys: { file: "shifts.py", code: py`
import pandas as pd

sold = pd.DataFrame({
    "stand": ["Park", "Park", "Harbor", "Harbor"],
    "shift": ["early", "late", "early", "late"],
    "cups": [20, 31, 18, 40],
})
rota = pd.DataFrame({
    "stand": ["Park", "Park", "Harbor", "Harbor"],
    "shift": ["early", "late", "early", "late"],
    "helper": ["Asha", "Ravi", "Meera", "Asha"],
})
print(len(sold.merge(rota, on="stand")))
print(sold.merge(rota, on=["stand", "shift"]))
`, guess: { q: "The first join uses only the stand. Each of the 4 rows finds every row of its stand in the rota, and there are 2. How many rows is that?", answer: "8", why: "4 × 2 = 8. The early cups of the Park also met Ravi, who came later. With both columns as the key, each row finds its one true partner." },
    move: { text: "Join on the stand only, and look at the columns: which names did Pandas make out of the two `shift`? Print the list of columns.", hint: "print(sold.merge(rota, on=\"stand\").columns.tolist())", add: "print(sold.merge(rota, on=\"stand\").columns.tolist())", tests: [last("['stand', 'shift_x', 'cups', 'shift_y', 'helper']")] } },
  pxFee: { file: "fee.py", files: { ...paid, ...rates }, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
fees = pd.read_csv("fees.csv")
print(fees)

paid["day"] = pd.to_datetime(paid["placed"]).dt.normalize()
fees["valid_from"] = pd.to_datetime(fees["valid_from"])
both = pd.merge_asof(paid, fees, left_on="day", right_on="valid_from")
print(both[["order", "day", "rate"]].tail(2))
print(both["rate"].iloc[0])
`, guess: { q: "The rate is 0.03 from January on, and 0.02 from 16 September. The first order is from 30 August. Which rate will the last line show?", answer: "0.03", ok: ["3%", ".03"], why: "The last rate that began before 30 August is the one from January. The last orders, from the end of September, got 0.02." },
    move: { text: "Work out the fee of each order, rounded to 2 decimals. Then print what should arrive at the bank: the sum of the amounts minus the sum of the fees, rounded to 2 decimals.", hint: "both[\"fee\"] = (both[\"amount\"] * both[\"rate\"]).round(2), then round(both[\"amount\"].sum() - both[\"fee\"].sum(), 2).", add: "both[\"fee\"] = (both[\"amount\"] * both[\"rate\"]).round(2)\nprint(round(both[\"amount\"].sum() - both[\"fee\"].sum(), 2))", tests: [last("201448.3")] } },

  /* Dates and times */
  pxWait: { file: "wait.py", files: raw, code: py`
import pandas as pd

orders = pd.read_csv("orders.csv")
placed = pd.to_datetime(orders["placed"])
updated = pd.to_datetime(orders["updated"])

wait = updated - placed
print(wait.max())
minutes = wait.dt.total_seconds() / 60
print(minutes.iloc[0])
`, guess: { q: "The first order was paid at the moment when it was placed. How many minutes will the last line show?", answer: "0.0", ok: ["0"], why: "Both times are the same, so the span is 0. The longest wait stands above it, in days, hours, minutes and seconds." },
    move: { text: "How long do people wait before they pay or cancel? Print the median of the minutes that are above 0.", hint: "print(minutes[minutes > 0].median())", add: "print(minutes[minutes > 0].median())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(minutes[minutes > 0].median())", say: "The median of the waits above 0 is shown." }] } },
  pxZone: { file: "clock.py", files: paid, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
placed = pd.to_datetime(paid["placed"], utc=True)
print((placed.dt.hour >= 22).sum())

local = placed.dt.tz_convert("+05:30")
print(placed.iloc[0])
print(local.iloc[0])
`, guess: { q: "The first order was placed at 23:28 on 30 August, in UTC. The town is 5 hours and 30 minutes ahead. What did the clock on the wall show? Write it as 04:58.", answer: "04:58", ok: ["4:58", "2026-08-31 04:58", "2026-08-31 04:58:00+05:30", "4.58"], why: "23:28 and 5:30 make 28:58, and that is 04:58 on the next day. So this order belongs to 31 August, not to 30 August." },
    move: { text: "93 orders seemed to come late at night. Print how many of them there are from 22:00 on, by the clock of the town.", hint: "print((local.dt.hour >= 22).sum())", add: "print((local.dt.hour >= 22).sum())", tests: [last("0")] } },
  pxDaily: { file: "daily.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv", parse_dates=["day"])
daily = settled.resample("D", on="day")["amount"].sum()
print(daily.head(3))
print(len(daily))

weekly = settled.resample("W-SUN", on="day")["amount"].sum()
print(weekly)
`, guess: { q: "The orders run from 31 August to 27 September. How many days is that, with both ends?", answer: "28", why: "One day in August and 27 in September. resample makes one row for each day, also for a day without an order." },
    move: { text: "Which was the best day? Print its date, with `idxmax`.", hint: "print(daily.idxmax())", add: "print(daily.idxmax())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(daily.idxmax())", say: "The day with the largest sum is shown." }] } },
  pxRolling: { file: "trend.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv", parse_dates=["day"])
daily = settled.resample("D", on="day")["amount"].sum()

trend = daily.rolling(7).mean().round(0)
print(pd.DataFrame({"daily": daily, "trend": trend}).head(9))
print(trend.isna().sum())
`, guess: { q: "The window needs 7 values. How many days at the beginning have no result?", answer: "6", why: "On the seventh day, there are seven values for the first time. So days 1 to 6 stay empty." },
    move: { text: "Let the window begin with a single value. Print how many gaps are left.", hint: "min_periods says how many values are enough: daily.rolling(7, min_periods=1).mean().isna().sum()", add: "print(daily.rolling(7, min_periods=1).mean().isna().sum())", tests: [last("0")] } },
  pxShift: { file: "before.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv", parse_dates=["day"])
weekly = settled.resample("W-SUN", on="day")["amount"].sum()

print(pd.DataFrame({
    "amount": weekly,
    "before": weekly.shift(1),
    "change": weekly.diff(),
}))
print(weekly.shift(1).iloc[0])
`, guess: { q: "shift(1) moves every value down by one row. What will stand in the first row then?", answer: "nan", ok: ["NaN", "a gap", "gap", "nothing"], why: "There is no week before the first one, so there is a gap. In the second row stands the amount of the first week." },
    move: { text: "How much is this in percent? Print the change of the last week against the week before, in percent, rounded to 1 decimal.", hint: "weekly.pct_change() gives shares. Take the last one with .iloc[-1], times 100, and round.", add: "print(round(weekly.pct_change().iloc[-1] * 100, 1))", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(round(weekly.pct_change().iloc[-1] * 100, 1))", say: "The change of the last week in percent is shown." }] } },
  pxRemains: { file: "remains.py", files: { ...paid, ...rates, ...bank }, code: py`
import pandas as pd

paid = pd.read_csv("paid.csv")
fees = pd.read_csv("fees.csv", parse_dates=["valid_from"])
bank = pd.read_csv("payouts.csv").drop(columns="week").sum().sum()

placed = pd.to_datetime(paid["placed"], utc=True).dt.tz_convert("+05:30")
paid["day"] = placed.dt.tz_localize(None).dt.normalize()

both = pd.merge_asof(paid, fees, left_on="day", right_on="valid_from")
net = both["amount"] - (both["amount"] * both["rate"]).round(2)
print(round(bank, 2))
print(round(net.sum() - bank, 2))
`, guess: { q: "With the days in UTC, 237.80 rupees were still missing. With the right days, will the last line show 0?", answer: "no", ok: ["No", "nope"], why: "It is 244.85, even a little more. Seven rupees were hidden by the wrong clock. A correct step can make a difference larger, and you keep it all the same." },
    move: { text: "How large is the missing part? Print it as a share of what the bank paid, in percent, rounded to 2 decimals.", hint: "print(round((net.sum() - bank) / bank * 100, 2))", add: "print(round((net.sum() - bank) / bank * 100, 2))", tests: [last("0.12")] } },

  /* Reshaping */
  pxWide: { file: "bank.py", files: bank, code: py`
import pandas as pd

payouts = pd.read_csv("payouts.csv")
print(payouts)

long = payouts.melt(id_vars="week", var_name="stand", value_name="paid_out")
print(long.head(3))
print(long.shape)
`, guess: { q: "The wide table has 4 weeks and 4 stands. How many rows and columns will the long one have?", answer: "(16, 3)", ok: ["16, 3", "16,3"], why: "Each of the 4 × 4 = 16 amounts gets a row of its own. The three columns are week, stand and paid_out." },
    move: { text: "In the long table, one column holds all the amounts. Print their sum, rounded to 2 decimals.", hint: "print(round(long[\"paid_out\"].sum(), 2))", add: "print(round(long[\"paid_out\"].sum(), 2))", tests: [last("201210.5")] } },
  pxPivot: { file: "board.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
totals = settled.groupby(["week", "stand"], as_index=False)["net"].sum()
print(totals.head(3))

board = totals.pivot(index="week", columns="stand", values="net")
print(board)
print(board.shape)
`, guess: { q: "One row for each of the 4 weeks, and one column for each of the 4 stands. What will board.shape show?", answer: "(4, 4)", ok: ["4, 4", "4,4"], why: "The week isn’t a column any more. It has become the index, the names of the rows." },
    move: { text: "pivot_table does both steps at once: it groups and it reshapes. Make the same board from `settled` with it, and print its shape.", hint: "settled.pivot_table(index=\"week\", columns=\"stand\", values=\"net\", aggfunc=\"sum\").shape", add: "print(settled.pivot_table(index=\"week\", columns=\"stand\", values=\"net\", aggfunc=\"sum\").shape)", tests: [last("(4, 4)"), { call: "'pivot_table' in source", say: "You used pivot_table." }] } },
  pxLevels: { file: "names.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
totals = settled.groupby(["stand", "week"])["net"].sum().round(2)

print(totals.head(5))
print(totals.loc["Park"])
print(len(totals))
`, guess: { q: "There are 4 stands and 4 weeks, and every combination occurs. How many values does totals have?", answer: "16", why: "Each value has two names: a stand and a week. A single name, such as \"Park\", selects all four values of this stand." },
    move: { text: "Print the one value of the Park in the week of 2026-09-07. Give both names, as a tuple.", hint: "print(totals.loc[(\"Park\", \"2026-09-07\")])", add: "print(totals.loc[(\"Park\", \"2026-09-07\")])", tests: [last("9253.8")] } },
  pxStack: { file: "turn.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
totals = settled.groupby(["stand", "week"])["net"].sum().round(2)

grid = totals.unstack("week")
print(grid)
print(grid.shape)
print(len(grid.stack()))
`, guess: { q: "unstack made a grid out of the 16 values, and stack turns it back. What will the last line show?", answer: "16", why: "Nothing was lost on the way. unstack moves one of the names into the columns, and stack brings it back into the rows." },
    move: { text: "Move the other name instead: put the stands into the columns, and print the names of the columns as a list.", hint: "print(totals.unstack(\"stand\").columns.tolist())", add: "print(totals.unstack(\"stand\").columns.tolist())", tests: [last("['Harbor', 'Market', 'Park', 'Station']")] } },
  pxGrid: { file: "gap.py", files: { ...settled, ...bank }, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
ours = settled.pivot_table(index="week", columns="stand", values="net", aggfunc="sum")
theirs = pd.read_csv("payouts.csv").set_index("week")

gap = (ours - theirs).round(2)
print(gap)
print((gap != 0).sum().sum())
`, guess: { q: "The 244.85 rupees could be spread over many of the 16 cells, or sit in a few. The last line counts the cells that aren’t 0. What do you expect?", answer: "1", why: "All the other cells agree to the cent. The first sum counts the True values in each column, and the second adds up the columns." },
    move: { text: "So it is a single cell. Print its amount.", hint: "The largest value of each column, and then the largest of these: gap.max().max()", add: "print(gap.max().max())", tests: [last("244.85")] } },

  /* Advanced grouping */
  pxNamed: { file: "summary.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
summary = settled.groupby("stand").agg(
    orders=("order", "count"),
    customers=("customer", "nunique"),
    typical=("amount", "median"),
    fees=("fee", "sum"),
)
print(summary)
print(summary["orders"].sum())
`, guess: { q: "settled has 561 orders, and each belongs to one stand. What will the last line show?", answer: "561", why: "Every order was counted once. Checks like this one cost a single line, and they find most mistakes." },
    move: { text: "Add a fifth column, `largest`, with the largest amount of each stand.", hint: "One more line in agg: largest=(\"amount\", \"max\"),", swap: ["    fees=(\"fee\", \"sum\"),", "    fees=(\"fee\", \"sum\"),\n    largest=(\"amount\", \"max\"),"], tests: [{ call: "'largest' in summary.columns and summary['largest'].max() == settled['amount'].max()", say: "summary has a column called largest, with the largest amounts." }] } },
  pxShare: { file: "share.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
total = settled.groupby("stand")["amount"].transform("sum")
print(len(total))

settled["share"] = settled["amount"] / total
print(settled[["stand", "amount", "share"]].head(3))
print(settled.groupby("stand")["share"].sum().round(3))
`, guess: { q: "settled has 561 rows and 4 stands. transform writes the total of the stand into every row. How many values does total have?", answer: "561", why: "agg gives one value for each group, and transform one for each row. So the lengths fit, and you can divide." },
    move: { text: "Which order was unusually large for its own stand? Print the largest `share`, rounded to 3 decimals.", hint: "print(round(settled[\"share\"].max(), 3))", add: "print(round(settled[\"share\"].max(), 3))", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str(round(settled['share'].max(), 3))", say: "The largest share is shown." }] } },
  pxOrder: { file: "visits.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv").sort_values(["day", "order"])
settled["visit"] = settled.groupby("customer").cumcount() + 1
print(settled.loc[settled["customer"] == "C02", ["day", "customer", "visit"]].head(3))

print(settled["customer"].nunique())
print((settled["visit"] == 1).sum())
`, guess: { q: "The orders come from 60 different customers. Each customer’s orders are numbered 1, 2, 3 and so on. How many rows have the number 1?", answer: "60", why: "Everybody has exactly one first order. cumcount begins at 0, so the program adds 1." },
    move: { text: "How many customers ordered at least ten times? Count the visits with the number 10.", hint: "Everyone with ten orders or more has exactly one visit with the number 10: print((settled[\"visit\"] == 10).sum())", add: "print((settled[\"visit\"] == 10).sum())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str((settled['visit'] == 10).sum())", say: "The number of customers with a tenth order is shown." }] } },
  pxFilter: { file: "regulars.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")

def regular(group):
    return len(group) >= 15

loyal = settled.groupby("customer").filter(regular)
print(loyal["customer"].nunique())
print(round(loyal["amount"].sum() / settled["amount"].sum(), 2))
print(loyal.shape[1] == settled.shape[1])
`, guess: { q: "filter keeps or drops whole groups. Do the columns change? Guess the last line: True or False.", answer: "True", ok: ["true"], why: "filter only decides about rows. The table has the same columns as before, and fewer customers." },
    move: { text: "Now keep only customers who spent more than 8000 rupees in total, with a lambda. Print how many there are.", hint: "settled.groupby(\"customer\").filter(lambda g: g[\"amount\"].sum() > 8000)[\"customer\"].nunique()", add: "print(settled.groupby(\"customer\").filter(lambda g: g[\"amount\"].sum() > 8000)[\"customer\"].nunique())", tests: [{ call: "(output.splitlines() or [''])[-1].strip() == str((settled.groupby('customer')['amount'].sum() > 8000).sum())", say: "The number of customers above 8000 rupees is shown." }] } },
  pxApply: { file: "own.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")

def price_per_cup(group):
    return group["amount"].sum() / group["cups"].sum()

result = settled.groupby("stand")[["amount", "cups"]].apply(price_per_cup)
print(result.round(2))
print(len(result))
`, guess: { q: "The function returns one number for each group. How many values will result have?", answer: "4", why: "One for each stand. apply calls your function with the small table of each stand, and collects the answers." },
    move: { text: "The same is possible without apply: add up both columns for each stand, then divide. Print the result, rounded to 2 decimals.", hint: "sums = settled.groupby(\"stand\")[[\"amount\", \"cups\"]].sum(), then (sums[\"amount\"] / sums[\"cups\"]).round(2)", add: "sums = settled.groupby(\"stand\")[[\"amount\", \"cups\"]].sum()\nprint((sums[\"amount\"] / sums[\"cups\"]).round(2))", tests: [{ call: "output.count('Harbor') >= 2 and '.sum()' in source.split('print(len(result))')[-1]", say: "The prices per cup are shown a second time, from two sums." }] } },
  pxClosed: { file: "closed.py", files: settled, code: py`
import pandas as pd

settled = pd.read_csv("settled.csv")
harbor = settled[settled["stand"] == "Harbor"]
print(harbor.groupby("week").agg(
    orders=("order", "count"),
    amount=("amount", "sum"),
    fee=("fee", "sum"),
))
`, move: { text: "You are looking for 244.85. Do you see it? Print the fee of the Harbor in the week of 2026-09-14, rounded to 2 decimals.", hint: "harbor.groupby(\"week\")[\"fee\"].sum().round(2).loc[\"2026-09-14\"]", add: "print(harbor.groupby(\"week\")[\"fee\"].sum().round(2).loc[\"2026-09-14\"])", tests: [last("244.85")] } },

  /* One report from start to end */
  pxChain: { file: "chain.py", files: settled, code: py`
import pandas as pd

best = (
    pd.read_csv("settled.csv")
    .query("stand == 'Harbor'")
    .groupby("customer")
    .agg(orders=("order", "count"), cups=("cups", "sum"), spent=("amount", "sum"))
    .assign(price=lambda t: t["spent"] / t["cups"])
    .sort_values("spent", ascending=False)
    .head(3)
)
print(best)
print(len(best))
`, guess: { q: "Read the chain from top to bottom. How many rows are left at the end?", answer: "3", why: "The last step is head(3). Each step takes the table of the step before, so you can read the chain like a sentence." },
    move: { text: "Do the same for the Station. Change a single word, and look at the new best customers.", hint: "In query: stand == 'Station'", swap: ["stand == 'Harbor'", "stand == 'Station'"], tests: [{ call: "best['spent'].iloc[0] == pd.read_csv('settled.csv').query(\"stand == 'Station'\").groupby('customer')['amount'].sum().max()", say: "best shows the customers of the Station." }] } },
  pxSteps: { file: "september.py", files: { ...books, ...raw, ...rates, ...bank }, code: py`
import pandas as pd
from books import clean, add_days, charge, compare

settled = (
    pd.read_csv("orders.csv")
    .pipe(clean)
    .pipe(add_days)
    .pipe(charge, pd.read_csv("fees.csv"))
)
print(len(settled))
print(round(settled["net"].sum(), 2))
print(compare(settled, pd.read_csv("payouts.csv")))
`, guess: { q: "The raw file has 711 lines. You know how many orders were really paid. What will the first line show?", answer: "561", why: "The four functions repeat the work of four lessons, and end at the same numbers: 561 orders, and 201,455.35 rupees that should have arrived." },
    move: { text: "What would have happened without the time zone? Run the steps again with `.pipe(add_days, zone=\"UTC\")`, and print how many cells of the comparison aren’t 0. A week that the bank doesn’t have counts as well.", hint: "Copy the chain, change the one line, and count: (compare(wrong, pd.read_csv(\"payouts.csv\")) != 0).sum().sum()", add: "wrong = (\n    pd.read_csv(\"orders.csv\")\n    .pipe(clean)\n    .pipe(add_days, zone=\"UTC\")\n    .pipe(charge, pd.read_csv(\"fees.csv\"))\n)\nprint((compare(wrong, pd.read_csv(\"payouts.csv\")) != 0).sum().sum())", tests: [last("9")] } },
  pxTrust: { file: "checks.py", files: { ...books, ...raw }, code: py`
import pandas as pd
from books import clean

def check(orders):
    assert orders["order"].is_unique, "an order appears twice"
    assert orders["amount"].notna().all(), "an amount is missing"
    assert (orders["amount"] > 0).all(), "an amount is 0 or less"
    assert orders["stand"].isin(["Station", "Market", "Park", "Harbor"]).all(), "unknown stand"
    return orders

table = pd.read_csv("orders.csv").pipe(clean).pipe(check)
print(len(table))
print("All checks passed")
`, guess: { q: "check returns the table that it was given, so the chain can go on. If every check passes, what will the first line show?", answer: "561", why: "Nothing was changed. A check only looks, and stops the program if something is wrong." },
    move: { text: "Add one more check before the return: all values of `status` must be `\"paid\"`. Give it a message.", hint: "assert (orders[\"status\"] == \"paid\").all(), \"an order wasn’t paid\"", swap: ["    return orders", "    assert (orders[\"status\"] == \"paid\").all(), \"an order was not paid\"\n    return orders"], tests: [{ call: "source.count('assert ') >= 5 and 'status' in source and 'All checks passed' in output", say: "There is a fifth check, about status, and the table passes it." }] } },
  pxLarge: { file: "large.py", files: settled, code: py`
import pandas as pd

table = pd.read_csv("settled.csv", usecols=["stand", "amount"])
as_text = table["stand"].memory_usage(deep=True)
as_kind = table["stand"].astype("category").memory_usage(deep=True)
print(as_text > 10 * as_kind)

total = 0
for piece in pd.read_csv("settled.csv", chunksize=100):
    total = total + piece["amount"].sum()
print(total)
`, guess: { q: "Instead of 561 words, a category stores 561 small numbers and a list of 4 words. Is the text more than 10 times larger? True or False?", answer: "True", ok: ["true"], why: "The names are stored only once. In a table with millions of rows, this decides whether it fits into the memory." },
    move: { text: "The file was read in pieces of 100 rows. How many pieces were there? Count them in a second loop, and print the number.", hint: "Begin with count = 0, and add 1 for each piece. Or: len(list(pd.read_csv(\"settled.csv\", chunksize=100)))", add: "count = 0\nfor piece in pd.read_csv(\"settled.csv\", chunksize=100):\n    count = count + 1\nprint(count)", tests: [last("6")] } },
  pxOctober: { file: "october.py", files: { ...books, "october.csv": october.orders, "october_payouts.csv": october.payouts, ...rates }, code: py`
import pandas as pd
from books import clean, add_days, charge, compare

october = (
    pd.read_csv("october.csv")
    .pipe(clean)
    .pipe(add_days)
    .pipe(charge, pd.read_csv("fees.csv"))
)
gap = compare(october, pd.read_csv("october_payouts.csv"))
print(gap)
print((gap != 0).sum().sum())
`, guess: { q: "Suppose the payment company has corrected its mistake, and your program works for any month. How many of the 16 cells will differ from 0?", answer: "0", ok: ["none", "None"], why: "Every amount of October agrees with the bank. This is the result that you want to see each month." },
    move: { text: "Save the comparison, so that the owner can open it in any spreadsheet. Write `gap` to `gap.csv`, and print the first line of the file.", hint: "gap.to_csv(\"gap.csv\"), then open(\"gap.csv\").readline().strip()", add: "gap.to_csv(\"gap.csv\")\nprint(open(\"gap.csv\").readline().strip())", tests: [last("week,Harbor,Market,Park,Station")] } },
}), ...tasks };
