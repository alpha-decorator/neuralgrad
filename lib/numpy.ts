import type { Lesson } from "./course";

/** Section 2, Code, NumPy: the “Move on” level. One story: a damaged picture arrives as numbers, and every lesson repairs a part of it. What it shows isn’t said before the learner can see it. */
export const numpy: Lesson[] = [
  { name: "Arrays", short: "Arrays", href: "/numpy/arrays", about: "A signal arrives. Load it, describe it, and look at it.", goals: ["Load numbers from a file into an array", "Describe any data by its shape and type", "Create arrays of your own", "Explain why an array is faster than a list"], topics: [
    { id: "signal", name: "The signal", keep: "A picture is an array: a grid of numbers with a shape.", then: "Python’s lists can hold numbers too. Why do we need something new?" },
    { id: "vectors", name: "Arrays and lists", keep: "An operation on an array applies to every value, without a loop.", then: "This signal came from a file. How do you make an array yourself?" },
    { id: "creating", name: "Creating arrays", keep: "zeros, full, arange and linspace build arrays from a description.", then: "Each shade is a number. But what kind of number, and how large may it get?" },
    { id: "types", name: "Shape and type", keep: "An array has one type. A small type saves memory, and it can overflow without a warning.", then: "Can you now describe the signal precisely?" },
    { id: "check", name: "Check yourself", keep: "Look at the shape, the type and the range before anything else.", then: "The shades run from 0 to 63. So where does a −1 come from?" },
  ] },
  { name: "Selecting", short: "Selecting", href: "/numpy/selecting", about: "Cut out a part, and find and repair what was lost.", goals: ["Select cells, rows, columns and blocks", "Find values with a condition", "Replace values without a loop", "Tell a view from a copy"], topics: [
    { id: "index", name: "Rows and columns", keep: "The row comes first, then the column: a[row, column].", then: "A single number is quickly found. How do you take out a whole region?" },
    { id: "slices", name: "Slices", keep: "One slice for each dimension, and the end is never included.", then: "The lost values are scattered everywhere. No slice can catch them all, so what can?" },
    { id: "conditions", name: "Selecting by condition", keep: "A comparison gives a mask, and a mask selects.", then: "You have found the gaps. How do you fill them?" },
    { id: "replacing", name: "Replacing values", keep: "np.where chooses between two values, position by position.", then: "You changed the signal. Is the original still what it was?" },
    { id: "views", name: "Views and copies", keep: "A slice is a view. Use .copy() when the original must stay.", then: "Can you select anything you like?" },
    { id: "check", name: "Check yourself", keep: "Say in words what you want to select. Then write the slice or the mask.", then: "The gaps are gone, but the picture is dark and full of stripes. Can a formula repair that?" },
  ] },
  { name: "Math without loops", short: "Math", href: "/numpy/math", about: "Make it bright, summarize it, and remove the stripes.", goals: ["Calculate with whole arrays at once", "Summarize data in one number", "Work along rows or columns with an axis", "Combine arrays of different shapes"], topics: [
    { id: "arithmetic", name: "Arithmetic", keep: "Arrays of the same shape are combined position by position.", then: "The picture is visible now. How would you describe it in one number?" },
    { id: "summaries", name: "Summaries", keep: "mean, median and std describe the values. argmax says where the largest one is.", then: "One number for the whole picture hides the stripes. Can you get one for each line?" },
    { id: "axis", name: "Axis", keep: "The axis you name is the one that disappears.", then: "You know how strong each stripe is. How do you subtract 36 numbers from a whole grid?" },
    { id: "broadcasting", name: "Broadcasting", keep: "A size of 1 is stretched to fit. Otherwise the sizes must be equal.", then: "Are you ready to clean the picture yourself?" },
    { id: "check", name: "Check yourself", keep: "Think about shapes first, and about numbers second.", then: "The gray picture is clean. A second signal has just arrived, three times as long. What is in it?" },
  ] },
  { name: "Reshaping", short: "Reshaping", href: "/numpy/reshaping", about: "One long row of numbers becomes a picture in color.", goals: ["Turn a stream of values into a grid", "Reorder dimensions without scrambling the data", "Join arrays in two different ways", "Prepare a batch of data for a model", "Shuffle data, and get the same result again"], topics: [
    { id: "stream", name: "From a stream to a grid", keep: "reshape keeps the order of the numbers, and only changes where the lines break.", then: "You have three gray planes. How do they become one picture in color?" },
    { id: "order", name: "The order of dimensions", keep: "reshape cuts, transpose turns. The right shape doesn’t prove the right data.", then: "What if the parts arrive separately?" },
    { id: "joining", name: "Joining arrays", keep: "concatenate makes a dimension longer. stack adds a new one.", then: "One picture is done. A model wants thousands of them at once." },
    { id: "batches", name: "Batches", keep: "The first dimension counts the examples. −1 works out the rest.", then: "The pictures lie in the pile in the order in which they arrived. Is that a problem for a model?" },
    { id: "random", name: "Random numbers", keep: "Shuffle the examples and their answers with the same order, and write down the seed.", then: "There is one more thing in the signal. Can you find it?" },
    { id: "check", name: "Check yourself", keep: "You turned 5,184 numbers into a picture, and found what was hidden in it.", then: "Everything you did here is also inside a neural network. Do you want to build the pieces?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/numpy/practice", about: "Problems in three levels. The last ones are the parts of a neural network.", goals: ["Solve problems without loops", "Prepare data the way a model needs it", "Build the core of neural networks yourself"], topics: [
    { id: "moderate", name: "Moderate", keep: "Most array problems are a mask, an axis or a shift by one.", then: "What does data need before a model can learn from it?" },
    { id: "hard", name: "Hard", keep: "Write down the shape after every step, and most mistakes show themselves.", then: "Could you write what is inside a language model?" },
    { id: "really-hard", name: "Really hard", keep: "Softmax, convolution and attention are a few lines of array math.", then: "An array holds only numbers, without names. What about data with names, dates and gaps?" },
  ] },
];
