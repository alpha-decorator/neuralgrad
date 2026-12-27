import type { Lesson } from "./course";

/** Section 2, Code, Python: the “Move on” level. One story: you run a tea stall and replace its notebook with Python. */
export const python: Lesson[] = [
  { name: "Values", short: "Values", href: "/python/values", about: "Your first lines: numbers, names and text.", goals: ["Write and run small Python programs","Calculate with whole numbers and decimals","Give values names, and build text from them","Recognize the four basic types, and convert between them"], topics: [
    { id: "first", name: "Your first line", keep: "A program is a list of lines. Python runs them from top to bottom.", then: "It can show words. Can it do the evening’s sums for you?" },
    { id: "numbers", name: "Numbers", keep: "Dividing with / always gives a decimal. Use // for whole parts and % for what is left.", then: "Must you type 42 again every time you need it?" },
    { id: "names", name: "Variables", keep: "A variable keeps a result, not the sum that made it.", then: "Numbers have names now. What about the words on your sign?" },
    { id: "text", name: "Text", keep: "Put values into a sentence with an f-string: f\"{cups} cups\".", then: "What happens when a number is written as text?" },
    { id: "types", name: "Types", keep: "Every value has a type, and the type decides what + does.", then: "Can you run the stall’s first evening on your own?" },
    { id: "check", name: "Check yourself", keep: "Look at the type of a value first. Then choose what to do with it.", then: "One evening works. How do you keep a whole week?" },
  ] },
  { name: "Collections", short: "Collections", href: "/python/collections", about: "Keeping many values together: a whole week, a whole menu.", goals: ["Store many values in a list, and take out the part you need","Look values up by name with a dictionary","Choose between a list, a dictionary, a tuple and a set"], topics: [
    { id: "lists", name: "Lists", keep: "Counting starts at 0, so the first item is [0] and the last is [-1].", then: "The week goes on. How do you add another day?" },
    { id: "changing", name: "Changing a list", keep: "A list can grow and change. Two names can share the same list.", then: "What if you only want part of the week?" },
    { id: "slices", name: "Slices", keep: "[a:b] starts at a and stops before b.", then: "Finding a price by its position is awkward. Can you look it up by name?" },
    { id: "dictionaries", name: "Dictionaries", keep: "A dictionary finds a value by its key, not by its position.", then: "Are there times when a list is the wrong choice?" },
    { id: "tuples", name: "Tuples and sets", keep: "A tuple doesn’t change. A set has no repeats.", then: "Which collection would you choose?" },
    { id: "check", name: "Check yourself", keep: "By position: a list. By name: a dictionary. Without repeats: a set.", then: "The week is stored. Can the program look at each day, and decide something?" },
  ] },
  { name: "Decisions and loops", short: "Loops", href: "/python/loops", about: "Letting the program choose, and repeat itself.", goals: ["Compare values, and combine conditions","Let a program choose between branches","Repeat work with for and while","Build a new list in one line","Read a training loop, line by line"], topics: [
    { id: "truth", name: "True or false", keep: "= gives a name to a value. == asks whether two values are equal.", then: "Python can answer yes or no. Can it act on the answer?" },
    { id: "if", name: "if, elif, else", keep: "Only the first true branch runs. The indent shows what belongs to it.", then: "That was one day. What about every day of the year?" },
    { id: "for", name: "for loops", keep: "A for loop runs its block once for each item.", then: "It can visit every day. Can it bring something back?" },
    { id: "gather", name: "Gathering results", keep: "Start with something empty, and add to it on every turn.", then: "An empty list, a loop, an append: must it always take three lines to make a new list?" },
    { id: "comprehensions", name: "List comprehensions", keep: "[result for item in items if condition] makes a new list in one line.", then: "What if you don’t know how many turns you need?" },
    { id: "while", name: "while loops", keep: "A while loop needs something inside it that will end it.", then: "Which loop fits which job?" },
    { id: "check", name: "Check yourself", keep: "Use for when you know what to go through, and while when you only know when to stop.", then: "You have written some of these lines more than once. Can you give them a name, and use them again?" },
  ] },
  { name: "Functions", short: "Functions", href: "/python/functions", about: "Write it once, give it a name, use it anywhere.", goals: ["Write functions with parameters, defaults and return values","Explain which names a function can see","Use modules from the standard library"], topics: [
    { id: "why", name: "Your first function", keep: "def writes the recipe. Nothing runs until you call it.", then: "What if the price changes too?" },
    { id: "inputs", name: "Inputs", keep: "A default is used when you leave an input out.", then: "The answer comes back. How is that different from showing it?" },
    { id: "return", name: "return or print", keep: "print shows a value to you. return hands it to the program.", then: "What happens to the names inside a function?" },
    { id: "scope", name: "Names inside", keep: "Names made inside a function stay inside it.", then: "Has somebody already written the function you need?" },
    { id: "import", name: "Ready-made functions", keep: "import brings in code that others have written and tested.", then: "Can you write a few of your own?" },
    { id: "check", name: "Check yourself", keep: "A good function does one job: it takes what it needs, and returns the result.", then: "Your functions work when the input is good. What happens when something goes wrong?" },
  ] },
  { name: "Errors", short: "Errors", href: "/python/errors", about: "Reading what went wrong, and fixing it calmly.", goals: ["Read a traceback, and find the line that matters","Find mistakes that give no message","Test a function, and handle bad input on purpose"], topics: [
    { id: "reading", name: "Reading an error", keep: "Read the last line first: what went wrong. Then look at the line number: where.", then: "Which errors will you meet most often?" },
    { id: "common", name: "The usual ones", keep: "The error’s name tells you what kind of mistake to look for.", then: "What if there is no error, and the answer is still wrong?" },
    { id: "silent", name: "Wrong without an error", keep: "Test your code on something small whose answer you already know.", then: "Some errors aren’t your fault. What then?" },
    { id: "try", name: "try and except", keep: "Catch only the error you expect, and say that you did.", then: "Can you repair somebody else’s program?" },
    { id: "check", name: "Check yourself", keep: "Read the message, find the line, and change one thing at a time.", then: "Everything your program knows is typed into it. How does it read the real notebook?" },
  ] },
  { name: "Files", short: "Files", href: "/python/files", about: "Reading real data, which is where every ML project starts.", goals: ["Read a CSV file, and convert its values","Deal with missing and broken rows","Save results as text, CSV and JSON"], topics: [
    { id: "open", name: "Opening a file", keep: "with open(...) closes the file for you. What you read is always text.", then: "It is one long text. How do you get at a single day?" },
    { id: "lines", name: "Line by line", keep: "strip removes the line ending. split cuts a line at every comma.", then: "The pieces are still text. How do you add them up?" },
    { id: "numbers", name: "From text to numbers", keep: "Read, split, convert, collect. Every dataset starts this way.", then: "Real files have holes in them. What will your code do?" },
    { id: "messy", name: "Messy data", keep: "Never drop a row silently. Count what you skipped.", then: "You can read files. Can you make one?" },
    { id: "write", name: "Writing a file", keep: "\"w\" starts the file again from nothing. \"a\" adds to its end.", then: "Must you split every line by hand?" },
    { id: "csv", name: "The csv module", keep: "A table is a list of rows, and each row is a dictionary.", then: "Can you turn a raw file into an answer?" },
    { id: "check", name: "Check yourself", keep: "Read, split, convert, and count what you skipped. Only then calculate.", then: "You know all the pieces. Can you choose the right ones when nobody tells you which?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/python/practice", about: "Twenty-four problems with test cases, up to your first three models.", goals: ["Solve problems that combine several ideas","Test your own code with unusual inputs","Build three small learning algorithms"], topics: [
    { id: "moderate", name: "Moderate", keep: "Most programs are a loop, a condition and a place to collect the result.", then: "What if the data fights back?" },
    { id: "hard", name: "Hard", keep: "Decide what to do with bad rows before you write the loop.", then: "Can you write a program that learns?" },
    { id: "really-hard", name: "Really hard", keep: "You wrote learning algorithms using nothing but Python.", then: "A photo has millions of numbers. Can Python keep up? NumPy is next in the curriculum." },
  ] },
];
