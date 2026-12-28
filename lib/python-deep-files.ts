/** The files that stand beside the learner’s program in the Python Deep dive. */
const py = (s: TemplateStringsArray) => s.raw[0].trimStart();

export const shop = py`
"""The menu, and what an order costs."""

MENU = {"tea": 15, "chai": 20, "coffee": 25}

def bill(item, cups=1):
    return MENU[item] * cups
`;
export const shopStands = py`
"""A stand and its takings."""

from shop.prices import bill

class Stand:
    def __init__(self, name):
        self.name = name
        self.takings = 0

    def sell(self, item, cups):
        self.takings = self.takings + bill(item, cups)
`;
export const loaded = py`
def total(cups):
    return sum(cups)

print("Report:", total([40, 36, 26]))
`;
/** The small PyTorch, as it stands at the end of the lesson. */
export const tiny = py`
"""A small PyTorch. It works with lists, and is meant to be read."""

import random


class Parameter:
    """One number that training may change."""

    def __init__(self, value):
        self.value = value
        self.grad = 0.0


class Module:
    """The parent of every layer and every model."""

    def __call__(self, x):
        return self.forward(x)

    def forward(self, x):
        raise NotImplementedError("write forward() in the child class")

    def parameters(self):
        return []


class Linear(Module):
    """One row of weights and one bias for each output."""

    def __init__(self, weights, biases):
        self.weights = [[Parameter(w) for w in row] for row in weights]
        self.biases = [Parameter(b) for b in biases]

    @classmethod
    def random(cls, inputs, outputs):
        rows = [[random.uniform(-1, 1) for _ in range(inputs)] for _ in range(outputs)]
        return cls(rows, [0.0] * outputs)

    def forward(self, x):
        return [
            sum(w.value * value for w, value in zip(row, x)) + bias.value
            for row, bias in zip(self.weights, self.biases)
        ]

    def parameters(self):
        return [w for row in self.weights for w in row] + self.biases


class ReLU(Module):
    """Keeps positive numbers, and turns negative ones into 0."""

    def forward(self, x):
        return [max(0, value) for value in x]


class Sequential(Module):
    """Runs its layers one after the other."""

    def __init__(self, *layers):
        self.layers = layers

    def forward(self, x):
        for layer in self.layers:
            x = layer(x)
        return x

    def parameters(self):
        return [p for layer in self.layers for p in layer.parameters()]


def mse(model, data):
    """The mean squared error over all examples."""
    squares = [(model(x)[0] - y[0]) ** 2 for x, y in data]
    return sum(squares) / len(squares)


def find_gradients(model, data, nudge=0.0001):
    """Nudges every parameter a little, and adds the slope of the loss to its grad."""
    before = mse(model, data)
    for p in model.parameters():
        p.value = p.value + nudge
        p.grad = p.grad + (mse(model, data) - before) / nudge
        p.value = p.value - nudge


class SGD:
    """Moves every parameter against its gradient."""

    def __init__(self, parameters, lr=0.01):
        self.parameters = parameters
        self.lr = lr

    def step(self):
        for p in self.parameters:
            p.value = p.value - self.lr * p.grad

    def zero_grad(self):
        for p in self.parameters:
            p.grad = 0.0


class Season:
    """Days with their heat and their cups, both scaled to small numbers."""

    def __init__(self, rows):
        self.rows = rows

    def __len__(self):
        return len(self.rows)

    def __getitem__(self, i):
        heat, cups = self.rows[i]
        return [(heat - 20) / 10], [cups / 100]


class DataLoader:
    """Hands out the examples of a dataset in batches."""

    def __init__(self, dataset, batch_size=1, shuffle=False):
        self.dataset = dataset
        self.batch_size = batch_size
        self.shuffle = shuffle

    def __iter__(self):
        order = list(range(len(self.dataset)))
        if self.shuffle:
            random.shuffle(order)
        for start in range(0, len(order), self.batch_size):
            yield [self.dataset[i] for i in order[start:start + self.batch_size]]
`;
