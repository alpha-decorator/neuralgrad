import type { Args } from "./args.ts";

/** The functions that each topic of the Python Deep dive introduces, with their parameters. */
export const args: Args = {
  "better/arguments": [
    ["zip(*rows)", "With a star, the lists inside one list are handed over one by one. zip then goes through them side by side.", ["rows", "A list of lists. The first result holds the first value of every row, the second one the second values."]],
    ["def name(*args, **kwargs)", "Defines a function that accepts any number of arguments.", ["*args", "Collects the extra values given by position, as a tuple. The name after the star is yours to choose."], ["**kwargs", "Collects the extra values given by name, as a dictionary."]],
    ["name(*values, **settings)", "Calls a function, and spreads a collection over its parameters.", ["*values", "Each item of a list or tuple becomes an argument of its own."], ["**settings", "Each pair of a dictionary becomes a named argument."]],
    ["text.join(texts)", "Joins several texts into one. The text before the dot stands between them.", ["texts", "A list of texts. Numbers have to be converted with `str` first."]],
  ],
  "better/lambda": [
    ["sorted(values, key=None, reverse=False)", "Gives a new, sorted list.", ["key", "A function that is called once for each value. Its results decide the order."], ["reverse", "`True` puts the largest first."]],
    ["max(values, key=None, default=None) · min(values, key=None, default=None)", "The largest and the smallest value.", ["key", "A function that says what to compare. You still get the value itself, and not the result of key."], ["default", "What you get for an empty collection. Without it, an empty one gives a ValueError."]],
  ],
  "better/short": [
    ["any(values)", "True if at least one value counts as true. It stops at the first one.", ["values", "A collection, or a condition with a `for`, as in `c > 0 for c in cups`."]],
    ["all(values)", "True if every value counts as true. For an empty collection it is True, because no value breaks the rule.", ["values", "As in `any`."]],
  ],
  "classes/first": [
    ["Stand()", "Builds a new object of the class. A class is called like a function."],
    ["isinstance(object, classinfo)", "True if the object belongs to a class.", ["object", "Any value."], ["classinfo", "The class, or a tuple of several classes. With a tuple, one match is enough."]],
  ],
  "classes/init": [["__init__(self, …)", "Fills in a new object. Python calls it, so you never do this yourself.", ["self", "The new object. Python hands it over."], ["…", "Your own parameters. They receive what stands in the brackets of `Stand(…)`, and may have defaults."]]],
  "classes/methods": [["object.method(…)", "Calls a function of the class. The object becomes `self`, and the brackets hold the rest."]],
  "classes/shared": [["vars(object)", "The attributes that the object itself owns, as a dictionary. Class attributes don’t appear in it.", ["object", "The object to look into."]]],
  "inheritance/child": [["class Child(Parent)", "Defines a class on top of another one.", ["Parent", "The class whose methods and class attributes are inherited."]], ["issubclass(cls, classinfo)", "True if one class comes from another. It compares two classes, and not an object.", ["cls", "The class in question."], ["classinfo", "The possible parent, or a tuple of several. A class also counts as its own subclass."]]],
  "inheritance/super": [["super()", "Gives access to the methods of the parent. It needs no arguments inside a method: Python knows the class and the object."]],
  "inheritance/base": [
    ["raise NotImplementedError(message)", "Stops with an error that says: this method belongs in the child class.", ["message", "What is missing, in plain words."]],
    ["abc.ABC · abc.abstractmethod", "A class that is built on `ABC` can’t make objects as long as a method marked with `@abstractmethod` hasn’t been replaced."],
    ["abs(x)", "A number without its sign: the distance to 0.", ["x", "The number."]],
  ],
  "special-methods/repr": [
    ["__repr__(self)", "Called by `repr`, by lists, and by the console. Returns a text, best written like the code that makes the object."],
    ["__str__(self)", "Called by `print`, `str` and f-strings. If it is missing, `__repr__` is used."],
  ],
  "special-methods/compare": [
    ["__eq__(self, other) · __lt__(self, other)", "Called for `==` and `<`. With `__lt__`, `sorted`, `min` and `max` work too.", ["other", "The value on the right of the sign. It may be of any type."]],
    ["__add__(self, other) · __mul__(self, other)", "Called for `+` and `*`.", ["other", "The value on the right. Return a new object, and leave both old ones as they are."]],
  ],
  "special-methods/container": [
    ["__len__(self)", "Called by `len`. It must return a whole number, 0 or more."],
    ["__getitem__(self, i)", "Called for `x[i]`.", ["i", "What stands in the square brackets: a number, a text, a slice, or a tuple if there are commas."]],
    ["__setitem__(self, i, value)", "Called for `x[i] = value`.", ["value", "What stands on the right of the equals sign."]],
    ["__contains__(self, item)", "Called for `item in x`. If it is missing, Python looks through the values one by one."],
  ],
  "special-methods/call": [
    ["__call__(self, …)", "Called for `x(…)`. The brackets may hold anything, as in every function."],
    ["callable(object)", "True if you can put brackets behind it: functions, classes, and objects with `__call__`.", ["object", "Any value."]],
    ["map(function, values)", "Calls a function for each value, and hands out the results one at a time.", ["function", "Anything that can be called."], ["values", "The collection to go through."]],
  ],
  "objects/properties": [
    ["@property", "Turns the method below it into a value that is worked out when it is read. The method takes only `self`."],
    ["@name.setter", "Marks the method that runs for `x.name = value`. Without a setter, the value can’t be set from outside.", ["name", "The name of the property. The method below has the same name."]],
  ],
  "objects/dataclass": [
    ["dataclass(cls=None, init=True, repr=True, eq=True, order=False, frozen=False)", "Writes special methods from the list of fields. Used as `@dataclass`, or with brackets if you change something.", ["cls", "The class. Python fills it in, so leave it out."], ["init, repr, eq", "Whether to write `__init__`, `__repr__` and `__eq__`."], ["order", "`True` also writes `<` and `>`. They compare field by field, from the first one on."], ["frozen", "`True` makes the objects unchangeable, so that they can be keys of a dictionary."]],
    ["field(default=…, default_factory=…, repr=True, compare=True)", "Describes one field in more detail.", ["default", "The value if nothing is given."], ["default_factory", "A function that makes a new value for each object, such as `list` or `dict`."], ["repr", "`False` hides the field in the text of the object."], ["compare", "`False` ignores the field in `==`."]],
  ],
  "objects/classmethod": [
    ["@classmethod", "The method below receives the class as its first argument, called `cls`, instead of an object."],
    ["@staticmethod", "The method below receives neither the object nor the class. It is a plain function that lives in the class."],
    ["text.count(part)", "How often a part occurs in a text.", ["part", "The text to look for."]],
  ],
  "safe-code/raise": [
    ["raise Kind(message)", "Stops the function, and sends an error to whoever called it.", ["Kind", "The class of the error. `ValueError`: right type, but a value that isn’t allowed. `TypeError`: the wrong type. `KeyError`: this name doesn’t exist."], ["message", "A text that names the value and says what is allowed."]],
    ["raise", "Alone, inside `except`, it sends the same error on."],
    ["class Kind(Exception)", "Makes an error of your own. `Exception` is the parent of nearly all errors."],
  ],
  "safe-code/check": [["enumerate(values, start=0)", "Counts while it goes through.", ["start", "The first number. `start=1` counts lines as people do."]]],
  "generators/iterators": [
    ["iter(values)", "Makes an iterator, which stands before the first value.", ["values", "Anything that a `for` loop can go through."]],
    ["next(iterator, default)", "Fetches the next value.", ["iterator", "What `iter` gave you, or a generator."], ["default", "What you get at the end. Without it, the end is a StopIteration error."]],
  ],
  "generators/generators": [["yield value", "Hands out a value, and pauses the function until the next one is asked for."], ["__iter__(self)", "Called by `iter`, and so by every `for` loop. It returns an iterator. With a `yield` in it, it makes a new generator each time."]],
  "generators/batches": [["yield from values", "Hands on every value of another collection or generator, as if you had written a loop with `yield`."]],
  "generators/closures": [["nonlocal name", "Says that an assignment changes the name of the outer function, instead of making a new local one."]],
  "generators/decorators": [
    ["wraps(wrapped)", "From `functools`. Placed above the wrapper, it copies the name and the docstring of the original function.", ["wrapped", "The original function."]],
    ["time.perf_counter()", "A precise clock in seconds. Only the difference between two readings has a meaning."],
  ],
  "generators/context": [
    ["__enter__(self)", "Runs at the start of the block. What it returns gets the name behind `as`."],
    ["__exit__(self, kind, error, trace)", "Runs at the end of the block, also after an error. If it returns `True`, the error is dealt with.", ["kind", "The class of the error, or None if there was none."], ["error", "The error itself, with its message, or None."], ["trace", "Where it happened, or None."]],
    ["contextmanager(func)", "From `contextlib`. Turns a generator with one `yield` into a context manager.", ["func", "The generator. The part before `yield` is the start, and the part after it the end."]],
  ],
  "modules/module": [
    ["import name", "Runs the file `name.py` once, and gives you access to its contents with a dot."],
    ["from name import part", "Takes only one thing out of the module. The file still runs as a whole.", ["part", "A function, a class or a value. Several are separated by commas."]],
  ],
  "modules/install": [["tuple(values)", "Makes a tuple out of a collection. Two tuples are compared item by item, from the left.", ["values", "The collection."]]],
  "modules/check": [
    ["text.splitlines()", "Cuts a text into its lines, without the line breaks."],
    ["text.startswith(prefix)", "True if the text begins with this part.", ["prefix", "The beginning to look for, or a tuple of several."]],
  ],
  "small-pytorch/layer": [["Linear(weights, bias)", "Our first layer. It is a class of our own, and not yet the one of PyTorch.", ["weights", "One number for each input: by how much the output changes if this input grows by 1."], ["bias", "The output if all the inputs are 0."]]],
  "small-pytorch/module": [
    ["Module()", "Our base class. `__call__` runs `forward`, and `parameters` lists what can be trained."],
    ["Parameter(value)", "One number that training may change.", ["value", "The number at the start. The attribute `grad` begins at 0."]],
  ],
  "small-pytorch/model": [
    ["Linear(weights, biases)", "The same layer for several outputs.", ["weights", "One row for each output, with one number for each input."], ["biases", "One number for each output."]],
    ["ReLU()", "Keeps positive values, and turns negative ones into 0. It has nothing to train."],
    ["Sequential(*layers)", "Runs layers one after the other.", ["*layers", "Any number of layers, in their order."]],
  ],
  "small-pytorch/loss": [
    ["mse(model, data)", "The mean squared error of a model.", ["model", "Anything that can be called with an input."], ["data", "A list of pairs: input and right answer."]],
    ["find_gradients(model, data, nudge=0.0001)", "Adds to each parameter’s `grad` how much the loss changes with it.", ["model", "The model, for its parameters."], ["data", "The examples over which the loss is worked out."], ["nudge", "The small step for measuring. A very large one measures the wrong place, and a tiny one is lost in rounding."]],
  ],
  "small-pytorch/optimizer": [["SGD(parameters, lr=0.01)", "Our optimizer. `step()` moves the parameters, and `zero_grad()` sets their gradients to 0.", ["parameters", "A list of parameters, usually `model.parameters()`."], ["lr", "The learning rate: how large a step is, compared with the gradient."]]],
  "small-pytorch/data": [
    ["DataLoader(dataset, batch_size=1, shuffle=False)", "Hands out the examples of a dataset in batches.", ["dataset", "Any object with `__len__` and `__getitem__`."], ["batch_size", "How many examples each batch holds. The last one may be smaller."], ["shuffle", "`True` puts the examples in a new random order for each epoch."]],
    ["random.shuffle(x)", "Puts a list in random order. It changes the list itself, and gives back None.", ["x", "The list."]],
  ],
  "small-pytorch/loop": [["Season(rows)", "Our dataset. It scales each day while it hands it out.", ["rows", "Pairs of heat and cups, as they were measured."]]],
  "small-pytorch/real": [
    ["nn.Linear(in_features, out_features, bias=True)", "The linear layer of PyTorch. It chooses random weights itself.", ["in_features", "How many numbers go in."], ["out_features", "How many numbers come out."], ["bias", "`False` leaves the bias out."]],
    ["torch.tensor(data)", "Makes a tensor out of numbers or nested lists.", ["data", "`[[20.0], [22.0]]` gives a table with two rows and one column."]],
    ["TensorDataset(*tensors)", "A ready dataset. Example i consists of row i of each tensor.", ["*tensors", "Usually the inputs and the right answers, with the same number of rows."]],
    ["torch.relu(input)", "ReLU as a function: negative values become 0.", ["input", "A tensor."]],
    ["Linear.random(inputs, outputs)", "From our own library: a layer with random weights between −1 and 1, and biases of 0.", ["inputs", "How many numbers go in."], ["outputs", "How many numbers come out."]],
    ["nn.MSELoss(reduction=\"mean\")", "The mean squared error, as an object that can be called.", ["reduction", "`\"mean\"` averages, `\"sum\"` adds up, and `\"none\"` gives one error for each value."]],
    ["torch.optim.SGD(params, lr=0.001, momentum=0, weight_decay=0)", "The optimizer of PyTorch.", ["params", "What to train, usually `model.parameters()`."], ["lr", "The learning rate."], ["momentum", "Lets a step keep a part of the one before. You will study it in the deep learning lessons."], ["weight_decay", "Pulls the weights toward 0, so that they don’t grow too large."]],
    ["DataLoader(dataset, batch_size=1, shuffle=None, num_workers=0, drop_last=False)", "The loader of PyTorch. The first three mean the same as ours.", ["num_workers", "How many helper processes load data in the background. 0 means none."], ["drop_last", "`True` leaves out an incomplete last batch."]],
    ["loss.backward()", "Finds the exact gradients of all the parameters in one pass, and adds them to `grad`."],
    ["tensor.item()", "Turns a tensor with one value into an ordinary Python number."],
  ],
  "deep-practice/moderate": [["__matmul__(self, other)", "Called for `a @ b`, the multiplication of matrices."]],
  "deep-practice/hard": [["dict.pop(key, default)", "Takes a key out of a dictionary, and gives you its value.", ["default", "What you get if the key is missing. Without it, you get a KeyError."]]],
  "deep-practice/really-hard": [
    ["dict.setdefault(key, default=None)", "Gives the value of a key. If the key is missing, it is stored with the default first.", ["key", "What to look up."], ["default", "What to store if it is missing."]],
    ["reversed(values)", "Goes through a list from the end to the beginning."],
    ["text.isdigit()", "True if every character is a digit. An empty text gives False."],
    ["list.remove(value)", "Takes the first item that equals the value out of the list."],
    ["functools.cache", "A decorator that stores the result for each set of arguments, like the one you write in “Never work it out twice”."],
  ],
};
