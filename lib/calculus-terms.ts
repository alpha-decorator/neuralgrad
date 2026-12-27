/** The terms of each calculus topic, for the list at its end. The key is lesson/topic. */
export const terms: Record<string, [term: string, meaning: string][] | undefined> = {
  "many-variables/inputs": [
    ["Function of several variables", "A rule that turns several inputs into one output, such as $C(x, y)$."],
    ["Parameter, weight", "An input that a model may change while it learns."],
    ["Loss", "A function that measures the errors of a model. Small is good."],
  ],
  "many-variables/surface": [
    ["Surface", "The picture of a function with two inputs: a height above each point of the map."],
    ["Contour line", "All places with the same height. Also called a level curve."],
    ["Contour map", "A map with several contour lines."],
  ],
  "many-variables/partial": [
    ["Partial derivative", "The slope if only one input changes and all the others are held still."],
    ["$\\partial$", "The round d, read “partial”."],
    ["Slice", "The curve that you get if you hold all inputs still except one."],
  ],
  "many-variables/rules": [
    ["$f_x$", "A short way to write $\\frac{\\partial f}{\\partial x}$."],
    ["Held still", "Treated as a number, like 5."],
  ],
  "gradient/vector": [
    ["Gradient", "The vector of all partial derivatives, $\\nabla f$."],
    ["$\\nabla$", "“Nabla”, the sign for the gradient."],
    ["$\\Delta$", "“Delta”, a change of something."],
  ],
  "gradient/directional": [
    ["Unit vector", "A vector of length 1. It gives only a direction."],
    ["Directional derivative", "The slope in the direction $u$: $D_u f = \\nabla f \\cdot u$."],
  ],
  "gradient/steepest": [
    ["Steepest ascent", "The direction in which a function grows fastest: the gradient."],
    ["Steepest descent", "The direction in which it falls fastest: $-\\nabla f$."],
  ],
  "chain-rule/one": [
    ["Chain rule", "The slope of a chain is the product of the slopes of its links."],
    ["Link", "One step of a chain: one quantity changes the next one."],
  ],
  "chain-rule/inside": [
    ["Inner function", "The part that you work out first."],
    ["Outer function", "What you do last, with the result of the inner function."],
  ],
  "chain-rule/paths": [
    ["Path", "One way on which a change can travel from the start to the end."],
    ["Total derivative", "The whole effect of one input, over all paths: $\\frac{dC}{dt}$."],
  ],
  "chain-rule/backward": [
    ["Computational graph", "A calculation drawn as small steps that are linked."],
    ["Forward pass", "Working out the values, from the weights to the loss."],
    ["Backpropagation", "The chain rule from the loss back to the weights, with shared parts worked out once."],
  ],
  "critical-points/flat": [
    ["Critical point", "A place at which every partial derivative is 0."],
    ["Zero vector", "The vector in which every number is 0."],
  ],
  "critical-points/kinds": [
    ["$f''(x)$", "The second derivative, the slope of the slope. It says how a curve bends."],
    ["Local minimum", "Lower than all places nearby."],
    ["Global minimum", "At least as low as every other place."],
    ["Saddle point", "Flat, but it goes up in some directions and down in others."],
    ["Second derivative test", "$D = f_{xx} f_{yy} - (f_{xy})^2$ tells you the kind of a critical point."],
  ],
  "critical-points/convex": [
    ["Convex", "No straight line between two points of the curve lies below the curve."],
    ["$t$", "A number from 0 to 1 that picks a place between two others."],
  ],
  "gradient-descent/idea": [
    ["Gradient descent", "Taking small steps against the gradient until the ground is almost flat."],
    ["Iteration", "One round: work out the gradient and take a step."],
  ],
  "gradient-descent/math": [
    ["Learning rate", "$\\eta$, the number that sets the size of the steps."],
    ["Update rule", "$w_{\\text{new}} = w - \\eta \\, \\nabla L(w)$."],
    ["Mean squared error", "The mean of the squared errors of all examples."],
    ["$\\hat{y}$", "“y hat”, the prediction of a model."],
  ],
  "gradient-descent/rate": [
    ["Converge", "To come closer and closer to one place."],
    ["Diverge", "To move further and further away."],
    ["Hyperparameter", "A number that you choose and the model doesn’t learn, such as $\\eta$."],
  ],
  "gradient-descent/drawbacks": [
    ["Mini-batch", "A few examples, chosen at random, that are used for one step."],
    ["Epoch", "One round in which every example is used once."],
    ["Feature scaling", "Bringing all columns to a similar size before training."],
    ["Optimizer", "A method that changes the weights to make the loss smaller."],
  ],
  "jacobian-hessian/first": [
    ["Jacobian matrix", "All first partial derivatives: a row for each output, a column for each input."],
    ["Determinant of J", "How many times larger a tiny area becomes."],
  ],
  "jacobian-hessian/chain": [
    ["$f \\circ g$", "First $g$, then $f$."],
    ["Chain rule with matrices", "$J_{f \\circ g} = J_f \\cdot J_g$."],
  ],
  "jacobian-hessian/plane": [
    ["Tangent plane", "The flat board that touches the surface at one point and has the same slopes there."],
    ["Linear approximation", "Using the tangent plane in place of the function, close to the point."],
  ],
  "jacobian-hessian/second": [
    ["Hessian matrix", "All second partial derivatives. It is symmetric."],
    ["Quadratic approximation", "The tangent plane plus the bend, $\\frac{1}{2} d^T H d$."],
  ],
  "jacobian-hessian/newton": [
    ["Newton’s method", "Steps $d = -H^{-1} \\nabla f$, which use the slope and the bend."],
  ],
  "divergence-curl/field": [
    ["Vector field", "A function that gives a vector for each point."],
  ],
  "divergence-curl/divergence": [
    ["Divergence", "How much more flows out of a tiny box than in, for each unit of area."],
    ["Source, sink", "A place with a positive divergence, and one with a negative divergence."],
  ],
  "divergence-curl/curl": [
    ["Curl", "How strongly a field turns a tiny paddle wheel. Positive means against the clock."],
  ],
  "divergence-curl/slopes": [
    ["Conservative field", "A field that is the gradient of a landscape."],
    ["Potential", "The landscape $f$ with $\\nabla f = F$."],
    ["Laplacian", "$\\Delta f = f_{xx} + f_{yy}$, the divergence of the gradient."],
  ],
};
