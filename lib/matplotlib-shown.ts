/** Short examples in the text of the Matplotlib lessons, with what they show. `npm run check-code` runs each one and compares. */
export const shown = {
  parts: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [42, 51, 36])\nprint(type(fig).__name__)\nprint(type(ax).__name__)\nprint(len(ax.lines))", out: "Figure\nAxes\n1" },
  extras: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [42, 51, 36], marker=\"o\", linestyle=\"--\")\nline = ax.lines[0]\nprint(line.get_marker(), line.get_linestyle())", out: "o --" },
  corr: { code: "import pandas as pd\n\ndays = pd.DataFrame({\"heat\": [25, 27, 30, 33], \"hot\": [118, 104, 107, 88], \"iced\": [8, 20, 40, 55]})\nprint(days[\"heat\"].corr(days[\"hot\"]).round(2))\nprint(days[\"heat\"].corr(days[\"iced\"]).round(2))", out: "-0.9\n1.0" },
  bins: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncounts, edges, bars = ax.hist([2, 3, 3, 4, 9, 10], bins=4)\nprint(edges)\nprint(counts)", out: "[ 2.  4.  6.  8. 10.]\n[3. 1. 0. 2.]" },
  direct: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [112, 104, 98])\nax.text(3, 98, \" Hot tea\", va=\"center\")\nprint(ax.texts[0].get_position())", out: "(3, 98)" },
  cut: { code: "real = 2029 / 1954\ndrawn = (2029 - 1930) / (1954 - 1930)\nprint(f\"The numbers: {real:.2f} times as many\")\nprint(f\"The bars:    {drawn:.2f} times as high\")", out: "The numbers: 1.04 times as many\nThe bars:    4.12 times as high" },
  grid: { code: "import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(2, 3)\nprint(axes.shape)\nprint(axes[1, 0] is axes.flat[3])", out: "(2, 3)\nTrue" },
  scores: { code: "tp, fp, fn = 41, 4 + 3, 7 + 2\nprecision = tp / (tp + fp)\nrecall = tp / (tp + fn)\nf1 = 2 * precision * recall / (precision + recall)\nprint(round(precision, 2), round(recall, 2), round(f1, 2))", out: "0.85 0.82 0.84" },
  auc: { code: "came_back = [0.9, 0.8, 0.4]\nothers = [0.6, 0.2]\n\nright = 0\nfor a in came_back:\n    for b in others:\n        if a > b:\n            right += 1\nprint(right, \"of\", len(came_back) * len(others))\nprint(round(right / 6, 2))", out: "5 of 6\n0.83" },
  surprise: { code: "import numpy as np\n\nfor p in [0.99, 0.5, 0.01]:\n    print(p, np.round(-np.log(p), 2))", out: "0.99 0.01\n0.5 0.69\n0.01 4.61" },
  shares: { code: "import numpy as np\n\nscores = np.array([1.0, 3.0, 0.0])\npowers = np.exp(scores)\nprint((powers / powers.sum()).round(2))", out: "[0.11 0.84 0.04]" },
};
