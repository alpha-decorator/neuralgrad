import type { Args } from "./args.ts";

/** The functions that each Python topic introduces, with their parameters. */
export const args: Args = {
  "values/first": [["print(*values, sep=\" \", end=\"\\n\")", "Shows values on the screen.", ["values", "What to show. The star means: as many as you like, with commas in between."], ["sep", "What stands between them. A space, if you leave it out."], ["end", "What comes after the last one. Usually `\"\\n\"`, a new line."]]],
  "values/numbers": [["round(number, ndigits=None)", "Rounds a number.", ["number", "The number to round."], ["ndigits", "How many decimals to keep. Without it, you get a whole number."]]],
  "values/text": [
    ["len(value)", "Counts the characters of a text. For a list, it counts the items."],
    ["text.upper() · text.lower()", "Gives the text in capital or in small letters. They need no input."],
    ["text.replace(old, new)", "Gives the text with one part replaced, everywhere it occurs.", ["old", "The part to look for."], ["new", "What to put there. `\"\"` removes it."]],
    ["text.strip(chars=None)", "Removes characters at both ends, but never in the middle.", ["chars", "Which characters to remove. Without it: spaces and line breaks."]],
  ],
  "values/types": [["type(value)", "Tells you the type of a value."], ["int(value) · float(value) · str(value) · bool(value)", "Make a value of this type out of another one.", ["value", "What to convert. If it can’t be converted, as in `int(\"tea\")`, you get a ValueError."]]],
  "collections/lists": [["len(list)", "Counts the items."]],
  "collections/changing": [
    ["list.append(item)", "Adds one item at the end. It changes the list, and gives back None."],
    ["list.pop(index=-1)", "Takes one item out, and gives it to you.", ["index", "Its position. Without it: the last one."]],
    ["sum(values, start=0)", "Adds everything up.", ["start", "The number to begin with."]],
    ["max(values) · min(values)", "The largest and the smallest value. An empty list gives a ValueError."],
    ["sorted(values, key=None, reverse=False)", "Gives a new, sorted list.", ["key", "A function that says what to sort by. `key=len` sorts by length."], ["reverse", "`True` puts the largest first."]],
    ["list.sort(key=None, reverse=False)", "Sorts the list itself, and gives back None. The parameters mean the same as in `sorted`."],
    ["list.copy()", "Makes a second list with the same items."],
  ],
  "collections/dictionaries": [["dict.get(key, default=None)", "Looks up a key without the danger of an error.", ["key", "What to look up."], ["default", "What you get if the key is missing."]], ["list(values)", "Makes a list, for example out of the keys of a dictionary."]],
  "collections/tuples": [["set(values)", "Makes a set. Values that occur several times are kept once."]],
  "collections/check": [["list.index(value)", "The position of the first item that equals the value. If there is none, you get a ValueError."]],
  "loops/for": [
    ["range(start, stop, step=1)", "Counts. `range(5)` gives 0 to 4.", ["start", "The first number. 0, if you give only one number."], ["stop", "Where to end. It is not included."], ["step", "How far to go each time. A negative step counts down."]],
    ["enumerate(values, start=0)", "Gives each item together with its number.", ["start", "The number of the first item. `start=1` counts as people do."]],
    ["zip(a, b)", "Goes through several lists side by side. It stops when the shortest one ends."],
  ],
  "loops/comprehensions": [["dict.items()", "The pairs of a dictionary, as key and value."]],
  "functions/import": [
    ["math.sqrt(x)", "The square root."],
    ["statistics.mean(values) · statistics.median(values)", "The average, and the value in the middle."],
    ["random.seed(a)", "Fixes the starting point of the random numbers.", ["a", "Any number. The same one always gives the same results."]],
    ["random.randint(a, b)", "A random whole number.", ["a, b", "The smallest and the largest possible number. Here, both are included."]],
  ],
  "errors/try": [["repr(value)", "Shows a value as you would write it in code, so with quotes and hidden characters."]],
  "files/open": [
    ["open(file, mode=\"r\", encoding=None)", "Opens a file.", ["file", "Its name, with the folder if needed."], ["mode", "`\"r\"` reads, `\"w\"` writes a new file, and `\"a\"` adds to the end. You will meet the last two soon."], ["encoding", "Which bytes stand for which letters. Write `\"utf-8\"`."]],
    ["file.read()", "Gives the whole content as one text."],
  ],
  "files/lines": [
    ["file.readline()", "Reads the next line only."],
    ["text.split(sep=None)", "Cuts a text into a list of pieces.", ["sep", "Where to cut. Without it: at every space or line break."]],
  ],
  "files/numbers": [["next(file)", "Takes one line, and moves on. Here, it skips the line with the names of the columns."]],
  "files/write": [
    ["file.write(text)", "Writes one string. It doesn’t start a new line."],
    ["dict.values()", "All the values of a dictionary, without the keys."],
    ["max(values, key=None)", "The largest value.", ["key", "A function that says what to compare. `max(menu, key=menu.get)` gives the key with the largest value."]],
    ["json.dumps(value, indent=None)", "Turns a value into a JSON text.", ["indent", "`indent=2` spreads it over several lines, so that people can read it."]],
    ["json.loads(text)", "Turns a JSON text back into a value."],
  ],
  "files/csv": [
    ["csv.DictReader(file, delimiter=\",\")", "Reads a table, and gives each row as a dictionary.", ["delimiter", "The sign between the columns. Some files use `\";\"`."]],
    ["csv.writer(file, delimiter=\",\")", "Makes a writer for a table. It puts quotes around a value where they are needed."],
    ["writer.writerow(row)", "Writes one row.", ["row", "A list with one value for each column."]],
    ["open(file, newline=None)", "The same `open` as before.", ["newline", "What to do with line endings. For CSV files, write `newline=\"\"`."]],
  ],
  "files/check": [["file.readlines()", "Gives all the lines as a list. Each keeps its line break."]],
  "practice/moderate": [["list.count(value)", "How often a value occurs in a list or a text."]],
  "practice/hard": [["sorted(values, key=None)", "Gives a new, sorted list.", ["key", "Often a small function written on the spot: `key=lambda row: row[1]` sorts by the second value of each row."]]],
  "practice/really-hard": [["set.add(value)", "Puts a value into a set. If it is already there, nothing changes."]],
};
