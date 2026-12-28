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

/** The “Deep dive” level. A new mystery with the same rule: say nothing here about what is in the night of pictures, because the home page shows this text. */
export const numpyDeep: Lesson[] = [
  { name: "Many dimensions", short: "Dimensions", href: "/numpy/dimensions", about: "Forty pictures arrive in one file. Learn to calculate with all of them at once.", goals: ["Load and save arrays in NumPy’s own file format", "Summarize along one or several axes", "Add, move and swap dimensions", "Predict the shape of every calculation", "Find the broadcasting mistake that gives no error"], topics: [
    { id: "film", name: "A night of pictures", keep: "A pile of pictures has three dimensions: picture, row, column.", then: "One picture shows mostly noise. What do forty of them show together?" },
    { id: "axes", name: "Several axes", keep: "Every axis you name disappears. You can name more than one.", then: "You have one number for each picture. How do you give it the right shape to subtract it?" },
    { id: "moving", name: "Adding and moving dimensions", keep: "None adds a dimension of size 1. moveaxis puts one in another place.", then: "How does NumPy decide whether two shapes fit together?" },
    { id: "rule", name: "The broadcasting rule", keep: "Compare the shapes from the right. Two sizes fit if they are equal, or if one of them is 1.", then: "A wrong shape gives an error. Always?" },
    { id: "traps", name: "When the wrong shape fits", keep: "A column minus a flat row gives a whole grid, and no error. Print the shape, or assert it.", then: "Can you plan the shapes before you write the code?" },
    { id: "check", name: "Check yourself", keep: "Write the two shapes below each other, aligned on the right. Then calculate.", then: "The pile is three-dimensional. But memory is only one long row. How does it fit in there?" },
  ] },
  { name: "Memory and speed", short: "Memory", href: "/numpy/memory", about: "Look below the grid, at the row of bytes, and find out what makes a program slow or wrong.", goals: ["Say where a value lies in memory", "Tell which operations share memory, and which copy", "Change an array in place, on purpose", "Choose a number type that is small and still safe", "Look at a sliding window without copying"], topics: [
    { id: "bytes", name: "Strides", keep: "An array is one row of bytes. The strides say how far to jump for the next row or column.", then: "A slice only needs new jumps. So does it need new memory?" },
    { id: "views", name: "View or copy?", keep: "Slices, reshape and .T look at the same memory. Masks and lists of positions copy.", then: "If two names share one memory, what happens when a function changes it?" },
    { id: "place", name: "In place", keep: "a += 1 changes the array itself. a = a + 1 makes a new one.", then: "The pictures are stored as uint8. What happens if you subtract two of them?" },
    { id: "small", name: "Small number types", keep: "Convert before you subtract: uint8 has no negative numbers, and it won’t warn you.", then: "The numbers are right now. Is the program also fast?" },
    { id: "speed", name: "Writing fast code", keep: "Let NumPy loop, avoid work that you repeat, and measure before you change anything.", then: "Some questions look at each point and its neighbors. Does that need a loop?" },
    { id: "windows", name: "Sliding windows", keep: "A window view shows every neighborhood, without copying a value.", then: "Can you tell what a program does to memory by reading it?" },
    { id: "check", name: "Check yourself", keep: "Ask of every line: does it make new numbers, or only look at old ones?", then: "You can handle the whole pile. How do you find one interesting point in it?" },
  ] },
  { name: "Finding and counting", short: "Finding", href: "/numpy/finding", about: "Thousands of points, and only a few that matter. Learn to find, sort and count them.", goals: ["Turn a flat position into a row and a column", "Pick many separate cells at once", "Sort one array by another", "Count values and average them by group"], topics: [
    { id: "where", name: "Where is it?", keep: "argmax counts in one long row. unravel_index turns the number into row and column.", then: "You know where the stars are. How do you read all of them at once?" },
    { id: "pairs", name: "Lists of positions", keep: "Two lists of positions are read in pairs: a[rows, columns].", then: "You have the brightness of each star. How do you put them in order?" },
    { id: "sorting", name: "Sorting by something else", keep: "argsort gives an order. Use this order for every array that belongs together.", then: "Many values are the same. How often does each one occur?" },
    { id: "counting", name: "Counting and grouping", keep: "unique counts what is there. bincount counts and adds up by group.", then: "Brightness hardly ever repeats exactly. How do you count then?" },
    { id: "bins", name: "Bins", keep: "Cut the range into pieces, and count what falls into each.", then: "You have every tool for a search. What is the brightest point of each picture?" },
    { id: "check", name: "Check yourself", keep: "First take away what is always there. What is left is the interesting part.", then: "A few points stand out. But noise has bright points too. Could they be chance?" },
  ] },
  { name: "Randomness and simulation", short: "Simulation", href: "/numpy/simulation", about: "Is it a discovery or an accident? Let the computer produce ten thousand accidents, and compare.", goals: ["Choose the right distribution for a kind of noise", "Draw samples with and without repetition", "Explain why averaging removes noise", "Test by simulation whether something is chance", "Give an estimate together with its uncertainty"], topics: [
    { id: "distributions", name: "Distributions", keep: "Each distribution has its own story: measuring errors are normal, and counted arrivals are Poisson.", then: "These draw new numbers. How do you draw from the data that you already have?" },
    { id: "sampling", name: "Sampling", keep: "choice draws, with or without repetition. permutation puts everything in a new order.", then: "The average of forty pictures was so clear. Why does averaging help at all?" },
    { id: "average", name: "The square root of n", keep: "The noise of an average is σ divided by the square root of n. Four times the data, half the noise.", then: "You know how large the noise is. How large can it get by accident?" },
    { id: "chance", name: "Is it chance?", keep: "Simulate a world with only noise, and count how often it looks like your data.", then: "Your data is one sample. How sure can you be of a number that comes from it?" },
    { id: "bootstrap", name: "The bootstrap", keep: "Draw from your own data, with repetition, and watch how much the result changes.", then: "All this depends on random numbers. How do you make sure that others get the same result?" },
    { id: "streams", name: "Randomness in a project", keep: "Make one generator, and hand it to every function that needs it.", then: "Can you plan an experiment with random numbers on your own?" },
    { id: "check", name: "Check yourself", keep: "A simulation is an experiment: say what you count before you run it.", then: "The bright points aren’t chance. Do they lie on a line?" },
  ] },
  { name: "Linear algebra in NumPy", short: "Linear algebra", href: "/numpy/linear-algebra", about: "Products, equations, lines through points, and a picture stored in a fraction of its size.", goals: ["Predict what @ does with vectors, matrices and piles of matrices", "Read and write einsum", "Solve a system of equations, and notice when there is no solution", "Fit a line to measured points", "Compress a picture with the singular value decomposition"], topics: [
    { id: "product", name: "The matrix product", keep: "The inner sizes must be equal, and they disappear. Everything in front of the last two is a pile.", then: "Some products don’t fit into rows and columns. Is there a way to write any product?" },
    { id: "einsum", name: "einsum", keep: "Give each axis a letter. A letter that is missing after the arrow is added up.", then: "You can multiply by a matrix. Can you also go back?" },
    { id: "solve", name: "Solving equations", keep: "solve finds x in Ax = b. If the rows say the same thing twice, there is nothing to solve.", then: "Real measurements never fit exactly. What if there are more equations than unknowns?" },
    { id: "lstsq", name: "Least squares", keep: "lstsq finds the line with the smallest squared errors, for any number of points.", then: "A cloud of points has a direction too. How do you find it without x and y?" },
    { id: "eigen", name: "Eigenvalues and directions", keep: "The covariance matrix describes the cloud, and its largest eigenvector is its long direction.", then: "That worked for square matrices. What about a picture?" },
    { id: "svd", name: "Singular value decomposition", keep: "Every matrix is a sum of simple layers. Keep the strongest, and most of the picture is there.", then: "Which of these tools does a problem need?" },
    { id: "check", name: "Check yourself", keep: "Say in words what is known and what is wanted. The name of the function follows.", then: "You have every tool now. What is in this night?" },
  ] },
  { name: "One program from start to end", short: "Pipeline", href: "/numpy/pipeline", about: "Put all the tools together. Five short functions solve the case.", goals: ["Divide a large question into small functions", "Check every step with a shape and a picture", "Leave out measurements that only contain noise", "Cut a small window out of every picture", "Explain what is left at the end, and say how sure you are"], topics: [
    { id: "clean", name: "Cleaning", keep: "Take away what stays the same: first the stars, then the glow.", then: "The pictures are nearly empty now. Which of them contain something?" },
    { id: "find", name: "Finding", keep: "A threshold needs a reason. Yours comes from the simulation.", then: "You know the places in 16 pictures. Where was it in the others?" },
    { id: "path", name: "The path", keep: "A model also gives answers where the measurement failed.", then: "You know where to look in every picture. What does it look like?" },
    { id: "collect", name: "Collecting", keep: "Move every picture so that the thing stands still, and then average.", then: "It isn’t equally bright in every picture. Is that also chance?" },
    { id: "read", name: "Check yourself", keep: "Every step was a few lines of NumPy and one good question.", then: "Do you want to use the same tools on the parts of modern networks?" },
  ] },
  { name: "Practice set", short: "Practice", href: "/numpy/deep-practice", about: "Problems in three levels, from masks to attention with several heads.", goals: ["Solve array problems that come up at work and in interviews", "Write the parts of modern networks", "Check your own shapes"], topics: [
    { id: "moderate", name: "Moderate", keep: "Write down the shape you want. Then look for the line that gives it.", then: "What does data go through on its way into a network?" },
    { id: "hard", name: "Hard", keep: "If a loop goes over positions, a list of positions can often replace it.", then: "Can you write what research papers describe?" },
    { id: "really-hard", name: "Really hard", keep: "Even the large models are made of a few array operations.", then: "An array has no names for its columns. What about tables with names, dates and gaps?" },
  ] },
];
