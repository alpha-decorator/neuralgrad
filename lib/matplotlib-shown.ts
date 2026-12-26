/** Short examples in the text of the Matplotlib lessons, with what they show. `npm run check-code` runs each one and compares. */
export const shown = {
  parts: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [42, 51, 36])\nprint(type(fig).__name__)\nprint(type(ax).__name__)\nprint(len(ax.lines))", out: "Figure\nAxes\n1" },
  extras: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [42, 51, 36], marker=\"o\", linestyle=\"--\")\nline = ax.lines[0]\nprint(line.get_marker(), line.get_linestyle())", out: "o --" },
  corr: { code: "import pandas as pd\n\ndays = pd.DataFrame({\"heat\": [25, 27, 30, 33], \"hot\": [118, 104, 107, 88], \"iced\": [8, 20, 40, 55]})\nprint(days[\"heat\"].corr(days[\"hot\"]).round(2))\nprint(days[\"heat\"].corr(days[\"iced\"]).round(2))", out: "-0.9\n1.0" },
  bins: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\ncounts, edges, bars = ax.hist([2, 3, 3, 4, 9, 10], bins=4)\nprint(edges)\nprint(counts)", out: "[ 2.  4.  6.  8. 10.]\n[3. 1. 0. 2.]" },
  direct: { code: "import matplotlib.pyplot as plt\n\nfig, ax = plt.subplots()\nax.plot([1, 2, 3], [112, 104, 98])\nax.text(3, 98, \" Hot tea\", va=\"center\")\nprint(ax.texts[0].get_position())", out: "(3, 98)" },
  cut: { code: "real = 2029 / 1954\ndrawn = (2029 - 1930) / (1954 - 1930)\nprint(f\"The numbers: {real:.2f} times as many\")\nprint(f\"The bars:    {drawn:.2f} times as high\")", out: "The numbers: 1.04 times as many\nThe bars:    4.12 times as high" },
  grid: { code: "import matplotlib.pyplot as plt\n\nfig, axes = plt.subplots(2, 3)\nprint(axes.shape)\nprint(axes[1, 0] is axes.flat[3])", out: "(2, 3)\nTrue" },
};
