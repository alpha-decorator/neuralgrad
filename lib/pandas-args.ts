import type { Args } from "./args.ts";

/** The functions that each Pandas topic introduces, with their parameters. */
export const args: Args = {
  "tables/page": [["pd.DataFrame(data, columns=None)", "Makes a table.", ["data", "Usually a dictionary: names of columns, and a list of values for each."], ["columns", "Which columns to use, and in which order. Without it: all of them."]]],
  "tables/file": [
    ["pd.read_csv(file, sep=\",\", usecols=None, parse_dates=None)", "Reads a CSV file into a table.", ["file", "The name of the file."], ["sep", "The sign between the columns. Some files use `\";\"`."], ["usecols", "A list of the columns to read. Without it: all of them."], ["parse_dates", "A list of columns that hold dates. They are converted at once."]],
    ["table.head(n=5) · table.tail(n=5)", "The first rows, or the last ones.", ["n", "How many."]],
  ],
  "tables/column": [["column.sum() · column.mean() · column.median() · column.min() · column.max()", "Each one makes a single number out of a column. Gaps are left out."]],
  "tables/look": [["table.isna()", "The same table with True at each gap, and False elsewhere."], ["table.describe(include=None)", "The most important summaries of every number column.", ["include", "`\"all\"` adds the columns with text."]]],
  "tables/dates": [
    ["pd.to_datetime(values, format=None, dayfirst=False, errors=\"raise\")", "Turns text into dates.", ["values", "A text, or a whole column."], ["format", "How the text is written, such as `\"%d/%m/%Y\"`. Needed only for unusual forms."], ["dayfirst", "`True` reads 03/06 as 3 June."], ["errors", "`\"raise\"` stops at a text that isn’t a date. `\"coerce\"` makes it a gap."]],
    ["pd.Timestamp(text)", "A single date, to compare with others."],
    ["column.dt.day_name()", "The weekday of each date, as a word."],
  ],
  "selecting/columns": [["column.unique()", "Every value once, in the order in which they appear."], ["column.tolist()", "The values as an ordinary Python list."]],
  "selecting/rows": [["pd.DataFrame(data, index=None)", "Makes a table.", ["index", "The names of the rows. Without it: 0, 1, 2 and so on."]]],
  "selecting/both": [["column.isin(values)", "True, where the value is one of those you name.", ["values", "A list."]]],
  "changing/new": [["table.copy()", "A second table. Changes to it don’t touch the first."]],
  "changing/sort": [
    ["table.sort_values(by, ascending=True, na_position=\"last\")", "Sorts the rows.", ["by", "The name of a column, or a list of names."], ["ascending", "`True` begins with the smallest, and `False` with the largest. For several columns, give a list."], ["na_position", "Where rows with a gap go: `\"last\"` or `\"first\"`."]],
    ["table.reset_index(drop=False)", "Numbers the rows again from 0.", ["drop", "`True` throws the old numbers away. Otherwise they become a new column."]],
  ],
  "changing/text": [
    ["column.str.strip() · column.str.capitalize() · column.str.len()", "For each text: remove the spaces at its ends, write it with one capital at the start, or count its characters."],
    ["column.nunique()", "How many different values there are."],
    ["table.drop_duplicates(subset=None, keep=\"first\")", "Removes rows that appear twice.", ["subset", "The columns to compare. Without it, the whole row must be equal."], ["keep", "Which one stays: `\"first\"`, `\"last\"`, or `False` for none of them."]],
    ["pd.Series(data, index=None)", "Makes a single column.", ["data", "A list of values."], ["index", "The names of the rows."]],
  ],
  "changing/gaps": [
    ["table.fillna(value)", "Puts something into every gap.", ["value", "One value for all gaps, or a column with a value for each row."]],
    ["table.dropna(subset=None)", "Leaves out rows with gaps.", ["subset", "The columns to look at. Without it, one gap anywhere is enough."]],
  ],
  "changing/joining": [
    ["table.merge(right, how=\"inner\", on=None, validate=None)", "Brings the columns of two tables together.", ["right", "The second table."], ["how", "Which rows stay. See the table above."], ["on", "The column that both share, or a list of columns."], ["validate", "Checks the keys. `\"m:1\"` stops with an error if a key appears twice in the second table."]],
    ["pd.concat(tables, axis=0, ignore_index=False)", "Puts tables together, without matching a key.", ["tables", "A list of tables."], ["axis", "0 puts them below each other, and 1 side by side."], ["ignore_index", "`True` numbers the rows again. Otherwise, each keeps its old number."]],
  ],
  "summarizing/counts": [
    ["column.value_counts(normalize=False, sort=True, dropna=True)", "Counts how often each value occurs.", ["normalize", "`True` gives shares from 0 to 1."], ["sort", "`True` puts the most frequent first."], ["dropna", "`False` counts the gaps as well."]],
    ["column.sort_index()", "Sorts by the names on the left, and not by the values."],
  ],
  "summarizing/groups": [
    ["table.groupby(by)", "Sorts the rows into groups. Nothing is calculated until you ask for a summary.", ["by", "The name of a column, or a list of names. Rows with the same value go together."]],
    ["groups.agg(func)", "Makes one or several summaries for each group.", ["func", "The name of a summary, such as `\"sum\"`, or a list of names."]],
    ["column.dt.isocalendar()", "The year, the week and the weekday of each date, as three columns."],
  ],
  "summarizing/grid": [["table.pivot_table(values=None, index=None, columns=None, aggfunc=\"mean\", fill_value=None)", "Summarizes a table by two categories.", ["values", "The column with the numbers."], ["index", "The category for the rows."], ["columns", "The category for the columns."], ["aggfunc", "How to summarize. If you leave it out, you get the mean, and not the sum."], ["fill_value", "What to write into empty cells."]]],
  "summarizing/check": [["groups.agg(total=(\"cups\", \"sum\"))", "Makes a summary with a name of your choice.", ["total", "The name of the new column. You choose it."], ["(\"cups\", \"sum\")", "Which column to summarize, and how."]]],
  "practice/moderate": [
    ["column.idxmax()", "The name of the row with the largest value. Use it with `loc`."],
    ["column.astype(dtype)", "Converts a column to another type, such as `int` or `float`."],
    ["column.str.split(pat)", "Cuts each text into pieces. `.str[0]` then takes the first one.", ["pat", "Where to cut."]],
  ],
  "practice/hard": [
    ["column.diff(periods=1)", "The change from an earlier row. The first row has none, so it is a gap.", ["periods", "How many rows to look back."]],
    ["column.cumsum()", "A running total: each row holds the sum of everything up to it."],
    ["groups.transform(func)", "Summarizes each group, and writes the result into every row of it. So the length stays the same.", ["func", "The name of the summary, such as `\"mean\"`."]],
    ["column.str.replace(pat, repl)", "Replaces a part of each text.", ["pat", "What to look for."], ["repl", "What to put there."]],
  ],
  "practice/really-hard": [
    ["pd.get_dummies(table, columns=None, dtype=None)", "Makes one column of 0 and 1 for each category.", ["columns", "Which columns to convert."], ["dtype", "`int` gives 0 and 1. Otherwise you get True and False."]],
    ["table.select_dtypes(include=None)", "Keeps the columns of one type.", ["include", "The type. `\"number\"` stands for all number columns."]],
    ["column.quantile(q=0.5)", "The value below which a share of the data lies.", ["q", "This share. 0.25 gives the first quartile, and 0.5 the median."]],
    ["column.between(left, right, inclusive=\"both\")", "True, where a value lies in a range.", ["left, right", "The two ends."], ["inclusive", "Whether the ends belong to it: `\"both\"`, `\"neither\"`, `\"left\"` or `\"right\"`."]],
    ["column.rolling(window, min_periods=None)", "Looks at the last few rows at each place. Follow it with a summary, such as `.mean()`.", ["window", "How many rows."], ["min_periods", "How many values are needed for a result. With 1, there are no gaps at the start."]],
    ["pd.cut(x, bins, labels=None, right=True)", "Sorts numbers into ranges.", ["bins", "The borders of the ranges."], ["labels", "A name for each range, so one fewer than there are borders."], ["right", "`True` means that the upper border belongs to the range."]],
    ["column.to_dict()", "Makes a dictionary. The names on the left become the keys."],
  ],
};
