import type { Lesson } from "./course";

/** Section 2, Math: Calculus and optimization. Move on is what later lessons need. */
export const calculus: Lesson[] = [
  { name: "Functions of many variables", short: "Many inputs", href: "/calculus/many-variables", about: "A tea machine with two dials. Draw a map of all its settings, and measure the slope of each dial.",
    goals: ["Work with functions that have two or more inputs", "Read a contour map", "Explain what a partial derivative tells you", "Calculate partial derivatives with the rules you know"],
    topics: [
      { id: "inputs", name: "Functions with several inputs", keep: "Several numbers go in, and one comes out. Each input has its own fixed place.", then: "A function with one input is a curve. What does one with two inputs look like?" },
      { id: "surface", name: "Surfaces and contours", keep: "Along a contour line, the height stays the same. Where the lines are close together, it is steep.", then: "The map shows where it is steep. How do you put a number on it?" },
      { id: "partial", name: "Partial derivatives", keep: "Hold every input still except one. The slope that is left is a partial derivative.", then: "Here the two inputs were kept apart. What if they are multiplied?" },
      { id: "rules", name: "Calculating partial derivatives", keep: "Treat the inputs that you hold still as numbers. As a factor they stay, as a summand they become 0.", then: "Can you do it with functions that you have never seen?" },
      { id: "check", name: "Check yourself", keep: "Ask first which dial is turned. The others are numbers.", then: "Each dial has its own slope now. But what if you turn both at once?" },
    ] },
  { name: "Gradient", short: "Gradient", href: "/calculus/gradient", about: "You can turn both dials at once. One arrow shows the fastest way down.",
    goals: ["Collect the partial derivatives in a gradient", "Estimate the change if several inputs move", "Work out the slope in any direction", "Find the direction of steepest ascent and descent"],
    topics: [
      { id: "vector", name: "The gradient vector", keep: "The gradient is the list of all partial derivatives. Its dot product with a small step is the change.", then: "Each step has a size and a direction. How steep is it in one direction?" },
      { id: "directional", name: "Directional derivatives", keep: "The slope in a direction is the gradient times a unit vector.", then: "You found the steepest direction by trying. Can you calculate it?" },
      { id: "steepest", name: "Steepest ascent and descent", keep: "The gradient points in the steepest way up, at a right angle to the contour line. Its opposite points down.", then: "Can you read the arrow in a new situation?" },
      { id: "check", name: "Check yourself", keep: "Uphill with the gradient, downhill against it, and level at a right angle to it.", then: "You turned the dials directly. What if a dial moves something, and that moves something else?" },
    ] },
  { name: "Chain rule", short: "Chain rule", href: "/calculus/chain-rule", about: "The dial moves the heater, the heater warms the water, and the water changes the taste. Follow a change through the whole chain.",
    goals: ["Multiply slopes along a chain", "Find the inner and the outer function in a formula", "Add the effects if a change takes several paths", "Explain what backpropagation does"],
    topics: [
      { id: "one", name: "The chain rule", keep: "Slopes along a chain are multiplied.", then: "Here someone wrote the links down for you. How do you find them in a formula?" },
      { id: "inside", name: "Inner and outer functions", keep: "The slope of the outside, times the slope of the inside.", then: "What if one wheel moves two things at the same time?" },
      { id: "paths", name: "Several paths", keep: "Multiply along each path, and add the paths.", then: "A model has many weights and only one loss. Do you have to follow every path on its own?" },
      { id: "backward", name: "Backpropagation", keep: "Start at the loss and pass the slopes back. What several weights share is worked out only once.", then: "Can you follow a change through a new chain?" },
      { id: "check", name: "Check yourself", keep: "Name the links, multiply along the path, and add the paths.", then: "You can find the slope of every dial now. If all of them are 0, is the tea as good as it can be?" },
    ] },
  { name: "Critical points", short: "Critical points", href: "/calculus/critical-points", about: "A flat place can be the bottom of a valley, the top of a hill, or neither.",
    goals: ["Find the places where the gradient is zero", "Tell a minimum, a maximum and a saddle point apart", "Use the second derivative test", "Explain why convex functions are easy to minimize"],
    topics: [
      { id: "flat", name: "Critical points", keep: "At a critical point, every partial derivative is 0.", then: "Four places are flat, and only one is good. How do you tell them apart?" },
      { id: "kinds", name: "Minimum, maximum and saddle", keep: "The first derivatives say where it is flat. The second ones say how it bends.", then: "Can you know in advance that there is only one valley?" },
      { id: "convex", name: "Convexity", keep: "No rope between two points lies below a convex curve. So each valley you find is the lowest one.", then: "Can you judge a landscape that you can’t see?" },
      { id: "check", name: "Check yourself", keep: "First flat, then the bend, and then the edge.", then: "You solved the equations by hand. What do you do if there are a million of them?" },
    ] },
  { name: "Gradient descent", short: "Gradient descent", href: "/calculus/gradient-descent", about: "A walk down in the fog: feel the slope, take a small step, and repeat. This is how models learn.",
    goals: ["Explain gradient descent in your own words", "Work out a step by hand, also for a model", "Choose a learning rate and see when it is wrong", "Name the weak sides of plain gradient descent"],
    topics: [
      { id: "idea", name: "The idea in pictures", keep: "Feel the slope, take a small step downhill, and repeat.", then: "How does a computer take such a step?" },
      { id: "math", name: "The math", keep: "New weights = old weights − learning rate × gradient.", then: "The gradient gives the direction. Who decides how far you go?" },
      { id: "rate", name: "Learning rate", keep: "Too small is slow, too large never arrives. The steepest direction sets the limit.", then: "What if one direction is much steeper than the others?" },
      { id: "drawbacks", name: "Drawbacks", keep: "Narrow valleys, false valleys and too much data are the weak sides. Scaling and mini-batches help.", then: "Can you find the way down on your own?" },
      { id: "check", name: "Check yourself", keep: "Slope, minus, small step, repeat.", then: "Can you use all of it in harder problems, and in real models?" },
    ] },
  { name: "Practice set", short: "Practice", href: "/calculus/practice", about: "Twenty-four problems, from single slopes to the training step of a small network.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Underline the input that is turned. Everything else is a number.", then: "One idea was enough here. What if you have to choose the tool yourself?" },
      { id: "hard", name: "Hard", keep: "Write down what depends on what. Then multiply along the paths.", then: "Where does a machine use all this?" },
      { id: "really-hard", name: "Really hard", keep: "Forward for the values, backward for the slopes, and one small step downhill." },
    ] },
];

/** Deep dive is a run of its own, so that nobody lands in it by accident. Nothing in Move on depends on it. */
export const calculusDeep: Lesson[] = [
  { name: "Jacobian and Hessian", short: "Jacobian, Hessian", href: "/calculus/jacobian-hessian", about: "Gita builds a test machine with two meters. Collect all slopes in one matrix, and all bends in another one.",
    goals: ["Write the slopes of several outputs as a Jacobian matrix", "Use the chain rule as a product of matrices", "Forecast a function with a tangent plane", "Read the shape of the ground from the Hessian", "Take a step with Newton’s method"],
    topics: [
      { id: "first", name: "All first derivatives", keep: "The Jacobian has a row for each output and a column for each input. Close to a point, it stands for the whole function.", then: "The meters move the guests. How do you connect two Jacobians?" },
      { id: "chain", name: "The chain rule with matrices", keep: "Multiply the Jacobians. The function that comes first stands on the right.", then: "You know all slopes at one place. How far do they carry you?" },
      { id: "plane", name: "Tangent planes", keep: "The board that touches the landscape gives a good forecast, but only nearby.", then: "The board is flat and the ground bends. How do you count the bend?" },
      { id: "second", name: "All second derivatives", keep: "The Hessian holds every bend. Its eigenvalues tell you the shape of the ground.", then: "If you know the slope and the bend, can you jump to the bottom?" },
      { id: "newton", name: "Newton’s method", keep: "Solve H d = −∇f, and leap to where the ground looks flat. That isn’t always the bottom.", then: "Can you use both matrices without the machine in front of you?" },
      { id: "check", name: "Check yourself", keep: "Rows for outputs, columns for inputs. The Hessian is symmetric.", then: "A gradient is an arrow at each place. What can you read from a whole field of arrows?" },
    ] },
  { name: "Divergence and curl", short: "Divergence, curl", href: "/calculus/divergence-curl", about: "Tea leaves drift apart, come together and turn. Read from the arrows what the water does.",
    goals: ["Read and draw a vector field", "Find sources and sinks with the divergence", "Tell from the curl whether a field turns things", "Test whether a field is the gradient of a landscape"],
    topics: [
      { id: "field", name: "Vector fields", keep: "A vector field gives an arrow for each place.", then: "The leaves drift apart in one place. How do you measure that?" },
      { id: "divergence", name: "Divergence", keep: "Out minus in, for a tiny box: ∂P/∂x + ∂Q/∂y.", then: "The water can also turn a leaf. Does it have to flow in circles for that?" },
      { id: "curl", name: "Curl", keep: "Put a tiny wheel into the current. The curl tells you how it turns.", then: "A gradient is also a field of arrows. Can it turn a wheel?" },
      { id: "slopes", name: "Fields that come from a landscape", keep: "The curl of a gradient is 0. A field that turns has no landscape.", then: "Can you tell from two formulas what the water does?" },
      { id: "check", name: "Check yourself", keep: "Divergence for spreading, curl for turning.", then: "Can you use the matrices and the fields together?" },
    ] },
  { name: "Deep dive practice", short: "Deep practice", href: "/calculus/deep-practice", about: "Twenty-four more problems for the optional lessons. Nothing later needs them.",
    topics: [
      { id: "moderate", name: "Moderate", keep: "Say first what comes out: a number, a vector or a table.", then: "What if two of these ideas meet in one problem?" },
      { id: "hard", name: "Hard", keep: "Keep the letters as long as you can. Put the numbers in at the end.", then: "Where does one slope not suffice in practice?" },
      { id: "really-hard", name: "Really hard", keep: "Slopes give the direction, bends the speed, and curls the circles." },
    ] },
];
