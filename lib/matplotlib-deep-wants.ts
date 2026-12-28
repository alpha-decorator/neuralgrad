/** Made by `npm run wants -- matplotlib-deep` from the solutions in matplotlib-deep-tasks.ts. Don’t edit it by hand. */
import type { Want } from "./lab.ts";
export const wants: Record<string, Want[] | undefined> = {
 "mxLast": [
  {
   "want": "Chart('line: (0, 3), (1, 4), (2, 3), (3, 5) in lightgrey\\nline: (0, 2), (1, 3), (2, 3), (3, 3) in lightgrey\\nline: (0, 4), (1, 6), (2, 9), (3, 12) in tab:orange')",
   "show": "line: (0, 3), (1, 4), (2, 3), (3, 5) in lightgrey\nline: (0, 2), (1, 3), (2, 3), (3, 3) in lightgrey\nline: (0, 4), (1, 6), (2, 9), (3, 12) in tab:orange",
   "input": "draw(ax, [[3, 4, 3, 5], [2, 3, 3, 3], [4, 6, 9, 12]])"
  },
  {
   "want": "Chart('line: (0, 1), (1, 2) in tab:orange')",
   "show": "line: (0, 1), (1, 2) in tab:orange",
   "input": "draw(ax, [[1, 2]])"
  },
  {
   "want": "Chart('line: (0, 5), (1, 4) in lightgrey\\nline: (0, 3), (1, 6) in tab:orange')",
   "show": "line: (0, 5), (1, 4) in lightgrey\nline: (0, 3), (1, 6) in tab:orange",
   "input": "draw(ax, [[5, 4], [3, 6]])"
  },
  {
   "want": "Chart('line: (0, 1), (1, 1), (2, 1) in lightgrey\\nline: (0, 2), (1, 2), (2, 2) in lightgrey\\nline: (0, 3), (1, 3), (2, 3) in lightgrey\\nline: (0, 4), (1, 4), (2, 4) in tab:orange')",
   "show": "line: (0, 1), (1, 1), (2, 1) in lightgrey\nline: (0, 2), (1, 2), (2, 2) in lightgrey\nline: (0, 3), (1, 3), (2, 3) in lightgrey\nline: (0, 4), (1, 4), (2, 4) in tab:orange",
   "input": "draw(ax, [[1, 1, 1], [2, 2, 2], [3, 3, 3], [4, 4, 4]])"
  },
  {
   "want": "Chart('line: (0, 0), (1, 9), (2, 2) in lightgrey\\nline: (0, 7), (1, 7), (2, 1) in tab:orange')",
   "show": "line: (0, 0), (1, 9), (2, 2) in lightgrey\nline: (0, 7), (1, 7), (2, 1) in tab:orange",
   "input": "draw(ax, [[0, 9, 2], [7, 7, 1]])"
  },
  {
   "want": "Chart('line: (0, 10), (1, 20), (2, 30) in tab:orange')",
   "show": "line: (0, 10), (1, 20), (2, 30) in tab:orange",
   "input": "draw(ax, [[10, 20, 30]])"
  },
  {
   "want": "Chart('line: (0, 1), (1, 3) in lightgrey\\nline: (0, 2), (1, 2) in lightgrey\\nline: (0, 3), (1, 1) in tab:orange')",
   "show": "line: (0, 1), (1, 3) in lightgrey\nline: (0, 2), (1, 2) in lightgrey\nline: (0, 3), (1, 1) in tab:orange",
   "input": "draw(ax, [[1, 3], [2, 2], [3, 1]])"
  },
  {
   "want": "Chart('line: (0, 8), (1, 6), (2, 4), (3, 2) in lightgrey\\nline: (0, 1), (1, 2), (2, 3), (3, 4) in tab:orange')",
   "show": "line: (0, 8), (1, 6), (2, 4), (3, 2) in lightgrey\nline: (0, 1), (1, 2), (2, 3), (3, 4) in tab:orange",
   "input": "draw(ax, [[8, 6, 4, 2], [1, 2, 3, 4]])"
  }
 ],
 "mxWide": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 2 to 4 = 4, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 4\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 4, box 3 to 9, whiskers 2 to 10')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\n--- chart 2 of 3, row 2, column 1\nhistogram: 2 to 4 = 4, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 4\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 4, box 3 to 9, whiskers 2 to 10",
   "input": "draw(fig, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], [2, 3, 3, 4, 3, 9, 10, 9, 8])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (1, 5), (2, 6)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 1 to 1.75 = 1, 1.75 to 2.5 = 1, 2.5 to 3.25 = 1, 3.25 to 4 = 1\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 2.5, box 1.75 to 3.25, whiskers 1 to 4')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (1, 5), (2, 6)\n--- chart 2 of 3, row 2, column 1\nhistogram: 1 to 1.75 = 1, 1.75 to 2.5 = 1, 2.5 to 3.25 = 1, 3.25 to 4 = 1\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 2.5, box 1.75 to 3.25, whiskers 1 to 4",
   "input": "draw(fig, [1, 2], [5, 6], [1, 2, 3, 4])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (1, 9), (2, 7), (3, 8)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 5 to 6 = 2, 6 to 7 = 1, 7 to 8 = 1, 8 to 9 = 1\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 6, box 5 to 7, whiskers 5 to 9')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (1, 9), (2, 7), (3, 8)\n--- chart 2 of 3, row 2, column 1\nhistogram: 5 to 6 = 2, 6 to 7 = 1, 7 to 8 = 1, 8 to 9 = 1\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 6, box 5 to 7, whiskers 5 to 9",
   "input": "draw(fig, [1, 2, 3], [9, 7, 8], [5, 5, 6, 7, 9])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (5, 1), (6, 4), (7, 9), (8, 16)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 0 to 10 = 1, 10 to 20 = 1, 20 to 30 = 1, 30 to 40 = 2\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 20, box 10 to 30, whiskers 0 to 40')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (5, 1), (6, 4), (7, 9), (8, 16)\n--- chart 2 of 3, row 2, column 1\nhistogram: 0 to 10 = 1, 10 to 20 = 1, 20 to 30 = 1, 30 to 40 = 2\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 20, box 10 to 30, whiskers 0 to 40",
   "input": "draw(fig, [5, 6, 7, 8], [1, 4, 9, 16], [0, 10, 20, 30, 40])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (1, 8), (3, 2)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 1 to 2.75 = 3, 2.75 to 4.5 = 0, 4.5 to 6.25 = 0, 6.25 to 8 = 1\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 1, box 1 to 2.75, whiskers 1 to 2.75, outliers 8')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (1, 8), (3, 2)\n--- chart 2 of 3, row 2, column 1\nhistogram: 1 to 2.75 = 3, 2.75 to 4.5 = 0, 4.5 to 6.25 = 0, 6.25 to 8 = 1\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 1, box 1 to 2.75, whiskers 1 to 2.75, outliers 8",
   "input": "draw(fig, [1, 3], [8, 2], [1, 1, 1, 8])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (2, 3), (4, 3), (6, 5)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 2 to 4.5 = 2, 4.5 to 7 = 1, 7 to 9.5 = 0, 9.5 to 12 = 1\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 5, box 3.5 to 7.5, whiskers 2 to 12')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (2, 3), (4, 3), (6, 5)\n--- chart 2 of 3, row 2, column 1\nhistogram: 2 to 4.5 = 2, 4.5 to 7 = 1, 7 to 9.5 = 0, 9.5 to 12 = 1\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 5, box 3.5 to 7.5, whiskers 2 to 12",
   "input": "draw(fig, [2, 4, 6], [3, 3, 5], [2, 4, 6, 12])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (1, 0), (2, 5), (3, 0), (4, 5)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 3 to 4.25 = 3, 4.25 to 5.5 = 0, 5.5 to 6.75 = 0, 6.75 to 8 = 2\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 4, box 3 to 8, whiskers 3 to 8')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (1, 0), (2, 5), (3, 0), (4, 5)\n--- chart 2 of 3, row 2, column 1\nhistogram: 3 to 4.25 = 3, 4.25 to 5.5 = 0, 5.5 to 6.75 = 0, 6.75 to 8 = 2\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 4, box 3 to 8, whiskers 3 to 8",
   "input": "draw(fig, [1, 2, 3, 4], [0, 5, 0, 5], [3, 3, 4, 8, 8])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Cups\\nline: (7, 70), (8, 80), (9, 60)\\n--- chart 2 of 3, row 2, column 1\\nhistogram: 10 to 12.5 = 4, 12.5 to 15 = 0, 15 to 17.5 = 1, 17.5 to 20 = 1\\n--- chart 3 of 3, row 2, column 2\\nlying box plot: 1: median 11.5, box 11 to 14.25, whiskers 10 to 15, outliers 20')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Cups\nline: (7, 70), (8, 80), (9, 60)\n--- chart 2 of 3, row 2, column 1\nhistogram: 10 to 12.5 = 4, 12.5 to 15 = 0, 15 to 17.5 = 1, 17.5 to 20 = 1\n--- chart 3 of 3, row 2, column 2\nlying box plot: 1: median 11.5, box 11 to 14.25, whiskers 10 to 15, outliers 20",
   "input": "draw(fig, [7, 8, 9], [70, 80, 60], [10, 12, 11, 15, 20, 11])"
  }
 ],
 "mxZoom": [
  {
   "want": "Chart('line: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.6)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.6)')",
   "show": "line: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.6)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.6)",
   "input": "draw(ax, [0, 1, 2, 3, 4, 5, 6], [9, 5, 3, 2.2, 1.9, 1.7, 1.6], 3)"
  },
  {
   "want": "Chart('line: (1, 3), (2, 2), (3, 1)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (2, 2), (3, 1)')",
   "show": "line: (1, 3), (2, 2), (3, 1)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (2, 2), (3, 1)",
   "input": "draw(ax, [1, 2, 3], [3, 2, 1], 1)"
  },
  {
   "want": "Chart('line: (0, 9), (10, 4), (20, 3), (30, 3)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (20, 3), (30, 3)')",
   "show": "line: (0, 9), (10, 4), (20, 3), (30, 3)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (20, 3), (30, 3)",
   "input": "draw(ax, [0, 10, 20, 30], [9, 4, 3, 3], 2)"
  },
  {
   "want": "Chart('line: (1, 1), (2, 4), (3, 9), (4, 16)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (3, 9), (4, 16)')",
   "show": "line: (1, 1), (2, 4), (3, 9), (4, 16)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (3, 9), (4, 16)",
   "input": "draw(ax, [1, 2, 3, 4], [1, 4, 9, 16], 2)"
  },
  {
   "want": "Chart('line: (5, 0), (6, 2), (7, 0)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (6, 2), (7, 0)')",
   "show": "line: (5, 0), (6, 2), (7, 0)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (6, 2), (7, 0)",
   "input": "draw(ax, [5, 6, 7], [0, 2, 0], 1)"
  },
  {
   "want": "Chart('line: (0, 10), (1, 5), (2, 4)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (1, 5), (2, 4)')",
   "show": "line: (0, 10), (1, 5), (2, 4)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (1, 5), (2, 4)",
   "input": "draw(ax, [0, 1, 2], [10, 5, 4], 1)"
  },
  {
   "want": "Chart('line: (2, 7), (4, 6), (6, 5), (8, 4), (10, 4)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (6, 5), (8, 4), (10, 4)')",
   "show": "line: (2, 7), (4, 6), (6, 5), (8, 4), (10, 4)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (6, 5), (8, 4), (10, 4)",
   "input": "draw(ax, [2, 4, 6, 8, 10], [7, 6, 5, 4, 4], 2)"
  },
  {
   "want": "Chart('line: (0, 8), (1, 2), (2, 2.5), (3, 1)\\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\\nline: (1, 2), (2, 2.5), (3, 1)')",
   "show": "line: (0, 8), (1, 2), (2, 2.5), (3, 1)\n--- small chart inside the chart: from (0.5, 0.5) to (0.95, 0.95)\nline: (1, 2), (2, 2.5), (3, 1)",
   "input": "draw(ax, [0, 1, 2, 3], [8, 2, 2.5, 1], 1)"
  }
 ],
 "mxUnits": [
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (1, 25), (2, 31), (3, 28), (4, 22)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (1, 25), (2, 31), (3, 28), (4, 22)",
   "input": "draw(ax, [1, 2, 3, 4], [25, 31, 28, 22])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (1, 0), (2, 100)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (1, 0), (2, 100)",
   "input": "draw(ax, [1, 2], [0, 100])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (1, -10), (2, 0), (3, 10)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (1, -10), (2, 0), (3, 10)",
   "input": "draw(ax, [1, 2, 3], [-10, 0, 10])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (5, 37), (6, 38)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (5, 37), (6, 38)",
   "input": "draw(ax, [5, 6], [37, 38])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (1, 20), (2, 20), (3, 25)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (1, 20), (2, 20), (3, 25)",
   "input": "draw(ax, [1, 2, 3], [20, 20, 25])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (2, 15), (4, 18), (6, 12)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (2, 15), (4, 18), (6, 12)",
   "input": "draw(ax, [2, 4, 6], [15, 18, 12])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (1, 30), (2, 40)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (1, 30), (2, 40)",
   "input": "draw(ax, [1, 2], [30, 40])"
  },
  {
   "want": "Chart('second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\\ny label: Celsius\\nline: (7, 5), (8, 6), (9, 4)')",
   "show": "second y axis \"Fahrenheit\": 1 is 33.8, 10 is 50\ny label: Celsius\nline: (7, 5), (8, 6), (9, 4)",
   "input": "draw(ax, [7, 8, 9], [5, 6, 4])"
  }
 ],
 "mxRatio": [
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: 2025 = 5.2, 2026 = 6.6\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: 2025 = 16, 2026 = 16')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: 2025 = 5.2, 2026 = 6.6\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: 2025 = 16, 2026 = 16",
   "input": "draw(fig, [\"2025\", \"2026\"], [5.2, 6.6], [16, 16])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: a = 1, b = 2\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: a = 30, b = 40')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: a = 1, b = 2\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: a = 30, b = 40",
   "input": "draw(fig, [\"a\", \"b\"], [1, 2], [30, 40])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: A = 3, B = 3, C = 4\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: A = 5, B = 9, C = 2')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: A = 3, B = 3, C = 4\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: A = 5, B = 9, C = 2",
   "input": "draw(fig, [\"A\", \"B\", \"C\"], [3, 3, 4], [5, 9, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: Park = 2.4\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: Park = 80')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: Park = 2.4\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: Park = 80",
   "input": "draw(fig, [\"Park\"], [2.4], [80])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: x = 10, y = 0\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: x = 1, y = 1')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: x = 10, y = 0\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: x = 1, y = 1",
   "input": "draw(fig, [\"x\", \"y\"], [10, 0], [1, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: Mon = 6, Tue = 7, Wed = 5\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: Mon = 24, Tue = 25, Wed = 20')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: Mon = 6, Tue = 7, Wed = 5\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: Mon = 24, Tue = 25, Wed = 20",
   "input": "draw(fig, [\"Mon\", \"Tue\", \"Wed\"], [6, 7, 5], [24, 25, 20])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: p = 8.5, q = 8\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: p = 100, q = 12')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: p = 8.5, q = 8\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: p = 100, q = 12",
   "input": "draw(fig, [\"p\", \"q\"], [8.5, 8], [100, 12])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1, widths 3:1\\ntitle: Minutes\\nbars: 1 = 4, 2 = 3, 3 = 2, 4 = 1\\n--- chart 2 of 2, row 1, column 2, widths 3:1\\ntitle: People asked\\nbars: 1 = 1, 2 = 2, 3 = 3, 4 = 4')",
   "show": "--- chart 1 of 2, row 1, column 1, widths 3:1\ntitle: Minutes\nbars: 1 = 4, 2 = 3, 3 = 2, 4 = 1\n--- chart 2 of 2, row 1, column 2, widths 3:1\ntitle: People asked\nbars: 1 = 1, 2 = 2, 3 = 3, 4 = 4",
   "input": "draw(fig, [\"1\", \"2\", \"3\", \"4\"], [4, 3, 2, 1], [1, 2, 3, 4])"
  }
 ],
 "mxStrip": [
  {
   "want": "Chart('dots: (-0.2, 2.1), (-0.1, 3.4), (0, 11.2), (0.1, 3), (0.2, 2.6)\\ndots: (0.8, 3.2), (0.9, 12.8), (1, 2.4), (1.1, 11.5), (1.2, 2.9)')",
   "show": "dots: (-0.2, 2.1), (-0.1, 3.4), (0, 11.2), (0.1, 3), (0.2, 2.6)\ndots: (0.8, 3.2), (0.9, 12.8), (1, 2.4), (1.1, 11.5), (1.2, 2.9)",
   "input": "draw(ax, [[2.1, 3.4, 11.2, 3, 2.6], [3.2, 12.8, 2.4, 11.5, 2.9]])"
  },
  {
   "want": "Chart('dots: (-0.2, 1), (0.2, 2)')",
   "show": "dots: (-0.2, 1), (0.2, 2)",
   "input": "draw(ax, [[1, 2]])"
  },
  {
   "want": "Chart('dots: (-0.2, 1), (0, 2), (0.2, 3)\\ndots: (0.8, 4), (1.2, 5)')",
   "show": "dots: (-0.2, 1), (0, 2), (0.2, 3)\ndots: (0.8, 4), (1.2, 5)",
   "input": "draw(ax, [[1, 2, 3], [4, 5]])"
  },
  {
   "want": "Chart('dots: (-0.2, 5), (0, 5), (0.2, 5)\\ndots: (0.8, 6), (1, 6), (1.2, 6)\\ndots: (1.8, 7), (2, 7), (2.2, 7)')",
   "show": "dots: (-0.2, 5), (0, 5), (0.2, 5)\ndots: (0.8, 6), (1, 6), (1.2, 6)\ndots: (1.8, 7), (2, 7), (2.2, 7)",
   "input": "draw(ax, [[5, 5, 5], [6, 6, 6], [7, 7, 7]])"
  },
  {
   "want": "Chart('dots: (-0.2, 0), (0.2, 10)\\ndots: (0.8, 10), (1.2, 0)')",
   "show": "dots: (-0.2, 0), (0.2, 10)\ndots: (0.8, 10), (1.2, 0)",
   "input": "draw(ax, [[0, 10], [10, 0]])"
  },
  {
   "want": "Chart('dots: (-0.2, 8), (-0.1, 6), (0, 7), (0.1, 5), (0.2, 3)')",
   "show": "dots: (-0.2, 8), (-0.1, 6), (0, 7), (0.1, 5), (0.2, 3)",
   "input": "draw(ax, [[8, 6, 7, 5, 3]])"
  },
  {
   "want": "Chart('dots: (-0.2, 1), (0.2, 9)\\ndots: (0.8, 2), (1.2, 8)\\ndots: (1.8, 3), (2.2, 7)\\ndots: (2.8, 4), (3.2, 6)')",
   "show": "dots: (-0.2, 1), (0.2, 9)\ndots: (0.8, 2), (1.2, 8)\ndots: (1.8, 3), (2.2, 7)\ndots: (2.8, 4), (3.2, 6)",
   "input": "draw(ax, [[1, 9], [2, 8], [3, 7], [4, 6]])"
  },
  {
   "want": "Chart('dots: (-0.2, 2), (-0.06667, 4), (0.06667, 6), (0.2, 8)\\ndots: (0.8, 1), (1.2, 3)')",
   "show": "dots: (-0.2, 2), (-0.06667, 4), (0.06667, 6), (0.2, 8)\ndots: (0.8, 1), (1.2, 3)",
   "input": "draw(ax, [[2, 4, 6, 8], [1, 3]])"
  }
 ],
 "mxViolins": [
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 2 to 13\\nshaded area: x from 1.75 to 2.25, y from 2 to 5\\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 5) to (2.125, 5)\\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 2) to (2.125, 2)\\nshort lines: (1, 2) to (1, 13); (2, 2) to (2, 5)\\nshort lines: (0.875, 4) to (1.125, 4); (1.875, 3) to (2.125, 3)\\nnames on the x axis: Weekday at 1, Weekend at 2')",
   "show": "shaded area: x from 0.75 to 1.25, y from 2 to 13\nshaded area: x from 1.75 to 2.25, y from 2 to 5\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 5) to (2.125, 5)\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 2) to (2.125, 2)\nshort lines: (1, 2) to (1, 13); (2, 2) to (2, 5)\nshort lines: (0.875, 4) to (1.125, 4); (1.875, 3) to (2.125, 3)\nnames on the x axis: Weekday at 1, Weekend at 2",
   "input": "draw(ax, {\"Weekday\": [2, 3, 3, 4, 3, 11, 12, 13, 12], \"Weekend\": [2, 3, 3, 4, 3, 2, 5]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 1 to 3\\nshort lines: (0.875, 3) to (1.125, 3)\\nshort lines: (0.875, 1) to (1.125, 1)\\nshort lines: (1, 1) to (1, 3)\\nshort lines: (0.875, 2) to (1.125, 2)\\nnames on the x axis: A at 1')",
   "show": "shaded area: x from 0.75 to 1.25, y from 1 to 3\nshort lines: (0.875, 3) to (1.125, 3)\nshort lines: (0.875, 1) to (1.125, 1)\nshort lines: (1, 1) to (1, 3)\nshort lines: (0.875, 2) to (1.125, 2)\nnames on the x axis: A at 1",
   "input": "draw(ax, {\"A\": [1, 2, 3]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 1 to 4\\nshaded area: x from 1.75 to 2.25, y from 5 to 9\\nshaded area: x from 2.75 to 3.25, y from 2 to 3\\nshort lines: (0.875, 4) to (1.125, 4); (1.875, 9) to (2.125, 9); (2.875, 3) to (3.125, 3)\\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 5) to (2.125, 5); (2.875, 2) to (3.125, 2)\\nshort lines: (1, 1) to (1, 4); (2, 5) to (2, 9); (3, 2) to (3, 3)\\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 6) to (2.125, 6); (2.875, 2) to (3.125, 2)\\nnames on the x axis: A at 1, B at 2, C at 3')",
   "show": "shaded area: x from 0.75 to 1.25, y from 1 to 4\nshaded area: x from 1.75 to 2.25, y from 5 to 9\nshaded area: x from 2.75 to 3.25, y from 2 to 3\nshort lines: (0.875, 4) to (1.125, 4); (1.875, 9) to (2.125, 9); (2.875, 3) to (3.125, 3)\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 5) to (2.125, 5); (2.875, 2) to (3.125, 2)\nshort lines: (1, 1) to (1, 4); (2, 5) to (2, 9); (3, 2) to (3, 3)\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 6) to (2.125, 6); (2.875, 2) to (3.125, 2)\nnames on the x axis: A at 1, B at 2, C at 3",
   "input": "draw(ax, {\"A\": [1, 2, 4], \"B\": [5, 6, 9], \"C\": [2, 2, 3]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 0 to 10\\nshaded area: x from 1.75 to 2.25, y from 4 to 6\\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 6) to (2.125, 6)\\nshort lines: (0.875, 0) to (1.125, 0); (1.875, 4) to (2.125, 4)\\nshort lines: (1, 0) to (1, 10); (2, 4) to (2, 6)\\nshort lines: (0.875, 5) to (1.125, 5); (1.875, 5) to (2.125, 5)\\nnames on the x axis: x at 1, y at 2')",
   "show": "shaded area: x from 0.75 to 1.25, y from 0 to 10\nshaded area: x from 1.75 to 2.25, y from 4 to 6\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 6) to (2.125, 6)\nshort lines: (0.875, 0) to (1.125, 0); (1.875, 4) to (2.125, 4)\nshort lines: (1, 0) to (1, 10); (2, 4) to (2, 6)\nshort lines: (0.875, 5) to (1.125, 5); (1.875, 5) to (2.125, 5)\nnames on the x axis: x at 1, y at 2",
   "input": "draw(ax, {\"x\": [0, 10], \"y\": [4, 6]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 5 to 8\\nshaded area: x from 1.75 to 2.25, y from 1 to 10\\nshort lines: (0.875, 8) to (1.125, 8); (1.875, 10) to (2.125, 10)\\nshort lines: (0.875, 5) to (1.125, 5); (1.875, 1) to (2.125, 1)\\nshort lines: (1, 5) to (1, 8); (2, 1) to (2, 10)\\nshort lines: (0.875, 5.5) to (1.125, 5.5); (1.875, 9) to (2.125, 9)\\nnames on the x axis: Park at 1, Harbor at 2')",
   "show": "shaded area: x from 0.75 to 1.25, y from 5 to 8\nshaded area: x from 1.75 to 2.25, y from 1 to 10\nshort lines: (0.875, 8) to (1.125, 8); (1.875, 10) to (2.125, 10)\nshort lines: (0.875, 5) to (1.125, 5); (1.875, 1) to (2.125, 1)\nshort lines: (1, 5) to (1, 8); (2, 1) to (2, 10)\nshort lines: (0.875, 5.5) to (1.125, 5.5); (1.875, 9) to (2.125, 9)\nnames on the x axis: Park at 1, Harbor at 2",
   "input": "draw(ax, {\"Park\": [5, 5, 6, 8], \"Harbor\": [1, 9, 9, 10]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 1 to 3\\nshort lines: (0.875, 3) to (1.125, 3)\\nshort lines: (0.875, 1) to (1.125, 1)\\nshort lines: (1, 1) to (1, 3)\\nshort lines: (0.875, 2) to (1.125, 2)\\nnames on the x axis: one at 1')",
   "show": "shaded area: x from 0.75 to 1.25, y from 1 to 3\nshort lines: (0.875, 3) to (1.125, 3)\nshort lines: (0.875, 1) to (1.125, 1)\nshort lines: (1, 1) to (1, 3)\nshort lines: (0.875, 2) to (1.125, 2)\nnames on the x axis: one at 1",
   "input": "draw(ax, {\"one\": [3, 1, 2, 2]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 1 to 2\\nshaded area: x from 1.75 to 2.25, y from 7 to 8\\nshaded area: x from 2.75 to 3.25, y from 4 to 7\\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 8) to (2.125, 8); (2.875, 7) to (3.125, 7)\\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 7) to (2.125, 7); (2.875, 4) to (3.125, 4)\\nshort lines: (1, 1) to (1, 2); (2, 7) to (2, 8); (3, 4) to (3, 7)\\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 8) to (2.125, 8); (2.875, 5) to (3.125, 5)\\nnames on the x axis: p at 1, q at 2, r at 3')",
   "show": "shaded area: x from 0.75 to 1.25, y from 1 to 2\nshaded area: x from 1.75 to 2.25, y from 7 to 8\nshaded area: x from 2.75 to 3.25, y from 4 to 7\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 8) to (2.125, 8); (2.875, 7) to (3.125, 7)\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 7) to (2.125, 7); (2.875, 4) to (3.125, 4)\nshort lines: (1, 1) to (1, 2); (2, 7) to (2, 8); (3, 4) to (3, 7)\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 8) to (2.125, 8); (2.875, 5) to (3.125, 5)\nnames on the x axis: p at 1, q at 2, r at 3",
   "input": "draw(ax, {\"p\": [1, 1, 2], \"q\": [7, 8, 8], \"r\": [4, 5, 7]})"
  },
  {
   "want": "Chart('shaded area: x from 0.75 to 1.25, y from 10 to 12\\nshaded area: x from 1.75 to 2.25, y from 20 to 25\\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 25) to (2.125, 25)\\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 20) to (2.125, 20)\\nshort lines: (1, 10) to (1, 12); (2, 20) to (2, 25)\\nshort lines: (0.875, 11) to (1.125, 11); (1.875, 21.5) to (2.125, 21.5)\\nnames on the x axis: early at 1, late at 2')",
   "show": "shaded area: x from 0.75 to 1.25, y from 10 to 12\nshaded area: x from 1.75 to 2.25, y from 20 to 25\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 25) to (2.125, 25)\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 20) to (2.125, 20)\nshort lines: (1, 10) to (1, 12); (2, 20) to (2, 25)\nshort lines: (0.875, 11) to (1.125, 11); (1.875, 21.5) to (2.125, 21.5)\nnames on the x axis: early at 1, late at 2",
   "input": "draw(ax, {\"early\": [10, 12, 11], \"late\": [20, 25, 21, 22]})"
  }
 ],
 "mxBars": [
  {
   "want": "Chart('markers: (2025, 5.833), (2026, 7.667)\\nmarkers: (2025, 2.203), (2026, 3.745)\\nmarkers: (2025, 9.463), (2026, 11.59)\\nshort lines: (2025, 2.203) to (2025, 9.463); (2026, 3.745) to (2026, 11.59)')",
   "show": "markers: (2025, 5.833), (2026, 7.667)\nmarkers: (2025, 2.203), (2026, 3.745)\nmarkers: (2025, 9.463), (2026, 11.59)\nshort lines: (2025, 2.203) to (2025, 9.463); (2026, 3.745) to (2026, 11.59)",
   "input": "draw(ax, [\"2025\", \"2026\"], [[2, 3, 11, 4, 12, 3], [3, 13, 12, 3, 11, 4]])"
  },
  {
   "want": "Chart('markers: (A, 2)\\nmarkers: (A, 0.8453)\\nmarkers: (A, 3.155)\\nshort lines: (A, 0.8453) to (A, 3.155)')",
   "show": "markers: (A, 2)\nmarkers: (A, 0.8453)\nmarkers: (A, 3.155)\nshort lines: (A, 0.8453) to (A, 3.155)",
   "input": "draw(ax, [\"A\"], [[1, 2, 3]])"
  },
  {
   "want": "Chart('markers: (A, 5), (B, 6)\\nmarkers: (A, 3), (B, 4)\\nmarkers: (A, 7), (B, 8)\\nshort lines: (A, 3) to (A, 7); (B, 4) to (B, 8)')",
   "show": "markers: (A, 5), (B, 6)\nmarkers: (A, 3), (B, 4)\nmarkers: (A, 7), (B, 8)\nshort lines: (A, 3) to (A, 7); (B, 4) to (B, 8)",
   "input": "draw(ax, [\"A\", \"B\"], [[4, 6], [5, 5, 8]])"
  },
  {
   "want": "Chart('markers: (x, 2), (y, 3), (z, 4)\\nmarkers: (x, 0), (y, 1), (z, 2)\\nmarkers: (x, 4), (y, 5), (z, 6)\\nshort lines: (x, 0) to (x, 4); (y, 1) to (y, 5); (z, 2) to (z, 6)')",
   "show": "markers: (x, 2), (y, 3), (z, 4)\nmarkers: (x, 0), (y, 1), (z, 2)\nmarkers: (x, 4), (y, 5), (z, 6)\nshort lines: (x, 0) to (x, 4); (y, 1) to (y, 5); (z, 2) to (z, 6)",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [[1, 3], [2, 4], [3, 5]])"
  },
  {
   "want": "Chart('markers: (few, 5), (many, 5)\\nmarkers: (few, -3), (many, 1.976)\\nmarkers: (few, 13), (many, 8.024)\\nshort lines: (few, -3) to (few, 13); (many, 1.976) to (many, 8.024)')",
   "show": "markers: (few, 5), (many, 5)\nmarkers: (few, -3), (many, 1.976)\nmarkers: (few, 13), (many, 8.024)\nshort lines: (few, -3) to (few, 13); (many, 1.976) to (many, 8.024)",
   "input": "draw(ax, [\"few\", \"many\"], [[1, 9], [1, 9, 1, 9, 1, 9, 1, 9]])"
  },
  {
   "want": "Chart('markers: (p, 20), (q, 20)\\nmarkers: (p, 8.453), (q, 14.23)\\nmarkers: (p, 31.55), (q, 25.77)\\nshort lines: (p, 8.453) to (p, 31.55); (q, 14.23) to (q, 25.77)')",
   "show": "markers: (p, 20), (q, 20)\nmarkers: (p, 8.453), (q, 14.23)\nmarkers: (p, 31.55), (q, 25.77)\nshort lines: (p, 8.453) to (p, 31.55); (q, 14.23) to (q, 25.77)",
   "input": "draw(ax, [\"p\", \"q\"], [[10, 20, 30], [15, 20, 25]])"
  },
  {
   "want": "Chart('markers: (a, 7.333), (b, 6)\\nmarkers: (a, 6.667), (b, 0.836)\\nmarkers: (a, 8), (b, 11.16)\\nshort lines: (a, 6.667) to (a, 8); (b, 0.836) to (b, 11.16)')",
   "show": "markers: (a, 7.333), (b, 6)\nmarkers: (a, 6.667), (b, 0.836)\nmarkers: (a, 8), (b, 11.16)\nshort lines: (a, 6.667) to (a, 8); (b, 0.836) to (b, 11.16)",
   "input": "draw(ax, [\"a\", \"b\"], [[7, 7, 8], [0, 4, 8, 12]])"
  },
  {
   "want": "Chart('markers: (m, 3)\\nmarkers: (m, 1)\\nmarkers: (m, 5)\\nshort lines: (m, 1) to (m, 5)')",
   "show": "markers: (m, 3)\nmarkers: (m, 1)\nmarkers: (m, 5)\nshort lines: (m, 1) to (m, 5)",
   "input": "draw(ax, [\"m\"], [[2, 2, 2, 6]])"
  }
 ],
 "mxBands": [
  {
   "want": "Chart('line: (6, 3), (7, 6), (8, 12), (9, 4)\\nshaded area: x from 6 to 9, y from 3 to 12')",
   "show": "line: (6, 3), (7, 6), (8, 12), (9, 4)\nshaded area: x from 6 to 9, y from 3 to 12",
   "input": "draw(ax, [6, 7, 8, 9], [[2, 3, 3, 4, 9], [3, 5, 6, 8, 10], [8, 11, 12, 12, 15], [2, 3, 4, 4, 5]])"
  },
  {
   "want": "Chart('line: (1, 2), (2, 4)\\nshaded area: x from 1 to 2, y from 1.5 to 5')",
   "show": "line: (1, 2), (2, 4)\nshaded area: x from 1 to 2, y from 1.5 to 5",
   "input": "draw(ax, [1, 2], [[1, 2, 3], [2, 4, 6]])"
  },
  {
   "want": "Chart('line: (1, 5), (2, 6), (3, 7)\\nshaded area: x from 1 to 3, y from 5 to 8')",
   "show": "line: (1, 5), (2, 6), (3, 7)\nshaded area: x from 1 to 3, y from 5 to 8",
   "input": "draw(ax, [1, 2, 3], [[5, 5], [5, 7], [5, 9]])"
  },
  {
   "want": "Chart('line: (0, 2.5), (10, 5.5)\\nshaded area: x from 0 to 10, y from 1.75 to 9.5')",
   "show": "line: (0, 2.5), (10, 5.5)\nshaded area: x from 0 to 10, y from 1.75 to 9.5",
   "input": "draw(ax, [0, 10], [[1, 2, 3, 4], [4, 5, 6, 20]])"
  },
  {
   "want": "Chart('line: (3, 5), (4, 4)\\nshaded area: x from 3 to 4, y from 2.5 to 7.5')",
   "show": "line: (3, 5), (4, 4)\nshaded area: x from 3 to 4, y from 2.5 to 7.5",
   "input": "draw(ax, [3, 4], [[10, 0, 5], [6, 2, 4]])"
  },
  {
   "want": "Chart('line: (1, 1), (2, 2), (3, 3)\\nshaded area: x from 1 to 3, y from 1 to 6')",
   "show": "line: (1, 1), (2, 2), (3, 3)\nshaded area: x from 1 to 3, y from 1 to 6",
   "input": "draw(ax, [1, 2, 3], [[1, 1, 9], [2, 2, 9], [3, 3, 9]])"
  },
  {
   "want": "Chart('line: (7, 3.5), (7.5, 12), (8, 4)\\nshaded area: x from 7 to 8, y from 3.25 to 12.5')",
   "show": "line: (7, 3.5), (7.5, 12), (8, 4)\nshaded area: x from 7 to 8, y from 3.25 to 12.5",
   "input": "draw(ax, [7, 7.5, 8], [[3, 4], [11, 13], [3, 5]])"
  },
  {
   "want": "Chart('line: (5, 6), (6, 7)\\nshaded area: x from 5 to 6, y from 5 to 8')",
   "show": "line: (5, 6), (6, 7)\nshaded area: x from 5 to 6, y from 5 to 8",
   "input": "draw(ax, [5, 6], [[8, 6, 7, 5, 3], [0, 9, 8, 6, 7]])"
  }
 ],
 "mxCells": [
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 2 0 0 2 / 0 0 0 0 / 0 0 0 0 / 0 2 2 0\\nx axis: from 5.1 to 10.3\\ny axis: from 2 to 13')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 2 0 0 2 / 0 0 0 0 / 0 0 0 0 / 0 2 2 0\nx axis: from 5.1 to 10.3\ny axis: from 2 to 13",
   "input": "draw(ax, [5.1, 6.2, 7.6, 7.7, 7.6, 7.8, 9.1, 10.3], [3, 2, 12, 11, 13, 12, 4, 3], 4)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 1 0 0 / 0 1 0 / 0 0 1\\nx axis: from 1 to 3\\ny axis: from 1 to 3')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 1 0 0 / 0 1 0 / 0 0 1\nx axis: from 1 to 3\ny axis: from 1 to 3",
   "input": "draw(ax, [1, 2, 3], [1, 2, 3], 3)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 1 1 / 1 1\\nx axis: from 0 to 1\\ny axis: from 0 to 1')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 1 1 / 1 1\nx axis: from 0 to 1\ny axis: from 0 to 1",
   "input": "draw(ax, [0, 0, 1, 1], [0, 1, 0, 1], 2)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 3 0 / 0 1\\nx axis: from 1 to 5\\ny axis: from 2 to 8')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 3 0 / 0 1\nx axis: from 1 to 5\ny axis: from 2 to 8",
   "input": "draw(ax, [1, 1, 1, 5], [2, 2, 2, 8], 2)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 1 1 / 0 1\\nx axis: from 0 to 20\\ny axis: from 5 to 15')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 1 1 / 0 1\nx axis: from 0 to 20\ny axis: from 5 to 15",
   "input": "draw(ax, [0, 10, 20], [5, 5, 15], 2)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 0 0 0 0 1 / 0 0 0 1 0 / 0 0 1 0 0 / 0 1 0 0 0 / 1 0 0 0 0\\nx axis: from 1 to 5\\ny axis: from 1 to 5')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 0 0 0 0 1 / 0 0 0 1 0 / 0 0 1 0 0 / 0 1 0 0 0 / 1 0 0 0 0\nx axis: from 1 to 5\ny axis: from 1 to 5",
   "input": "draw(ax, [1, 2, 3, 4, 5], [5, 4, 3, 2, 1], 5)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 1 0 0 0 / 0 2 0 0 / 0 0 0 0 / 0 0 0 1\\nx axis: from 2 to 8\\ny axis: from 1 to 9')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 1 0 0 0 / 0 2 0 0 / 0 0 0 0 / 0 0 0 1\nx axis: from 2 to 8\ny axis: from 1 to 9",
   "input": "draw(ax, [2, 4, 4, 8], [1, 3, 3, 9], 4)"
  },
  {
   "want": "Chart('x label: Time\\ny label: Minutes\\nheatmap: 1 0 1 / 0 0 0 / 0 2 0\\nx axis: from 6 to 8\\ny axis: from 1 to 9')",
   "show": "x label: Time\ny label: Minutes\nheatmap: 1 0 1 / 0 0 0 / 0 2 0\nx axis: from 6 to 8\ny axis: from 1 to 9",
   "input": "draw(ax, [6, 7, 8, 7], [1, 9, 1, 8], 3)"
  }
 ],
 "mxAtMost": [
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (2, 0.125), (2.5, 0.25), (3, 0.375), (3.5, 0.5), (4, 0.625), (11, 0.75), (12, 0.875), (13, 1)\\nupright dashed line at 5')",
   "show": "y label: Share of customers\nline in steps: (2, 0.125), (2.5, 0.25), (3, 0.375), (3.5, 0.5), (4, 0.625), (11, 0.75), (12, 0.875), (13, 1)\nupright dashed line at 5",
   "input": "draw(ax, [2, 3, 12, 4, 3.5, 11, 2.5, 13], 5)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (1, 0.5), (2, 1)\\nupright dashed line at 1.5')",
   "show": "y label: Share of customers\nline in steps: (1, 0.5), (2, 1)\nupright dashed line at 1.5",
   "input": "draw(ax, [1, 2], 1.5)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (1, 0.2), (2, 0.4), (3, 0.6), (4, 0.8), (5, 1)\\nupright dashed line at 3')",
   "show": "y label: Share of customers\nline in steps: (1, 0.2), (2, 0.4), (3, 0.6), (4, 0.8), (5, 1)\nupright dashed line at 3",
   "input": "draw(ax, [5, 4, 3, 2, 1], 3)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (10, 0.25), (20, 0.5), (30, 0.75), (40, 1)\\nupright dashed line at 25')",
   "show": "y label: Share of customers\nline in steps: (10, 0.25), (20, 0.5), (30, 0.75), (40, 1)\nupright dashed line at 25",
   "input": "draw(ax, [10, 20, 30, 40], 25)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (7, 1)\\nupright dashed line at 6')",
   "show": "y label: Share of customers\nline in steps: (7, 1)\nupright dashed line at 6",
   "input": "draw(ax, [7], 6)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (3, 0.3333), (6, 0.6667), (9, 1)\\nupright dashed line at 8')",
   "show": "y label: Share of customers\nline in steps: (3, 0.3333), (6, 0.6667), (9, 1)\nupright dashed line at 8",
   "input": "draw(ax, [3, 9, 6], 8)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (2, 0.25), (4, 0.5), (6, 0.75), (8, 1)\\nupright dashed line at 5')",
   "show": "y label: Share of customers\nline in steps: (2, 0.25), (4, 0.5), (6, 0.75), (8, 1)\nupright dashed line at 5",
   "input": "draw(ax, [2, 8, 4, 6], 5)"
  },
  {
   "want": "Chart('y label: Share of customers\\nline in steps: (1, 0.2), (2, 0.4), (5, 0.6), (7, 0.8), (10, 1)\\nupright dashed line at 9')",
   "show": "y label: Share of customers\nline in steps: (1, 0.2), (2, 0.4), (5, 0.6), (7, 0.8), (10, 1)\nupright dashed line at 9",
   "input": "draw(ax, [1, 10, 5, 7, 2], 9)"
  }
 ],
 "mxHills": [
  {
   "want": "Chart('contour lines at 1, 3, 6, 10\\nline 1: x from -1 to 1, y from -0.707 to 0.707\\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\\nline 6: x from -2.45 to 2.45, y from -1.73 to 1.73\\nline 10: x from -3 to 3, y from -2.24 to 2.24\\none unit is equally long on both axes')",
   "show": "contour lines at 1, 3, 6, 10\nline 1: x from -1 to 1, y from -0.707 to 0.707\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\nline 6: x from -2.45 to 2.45, y from -1.73 to 1.73\nline 10: x from -3 to 3, y from -2.24 to 2.24\none unit is equally long on both axes",
   "input": "draw(ax, [1, 3, 6, 10])"
  },
  {
   "want": "Chart('contour lines at 2, 4\\nline 2: x from -1.41 to 1.41, y from -1 to 1\\nline 4: x from -2 to 2, y from -1.41 to 1.41\\none unit is equally long on both axes')",
   "show": "contour lines at 2, 4\nline 2: x from -1.41 to 1.41, y from -1 to 1\nline 4: x from -2 to 2, y from -1.41 to 1.41\none unit is equally long on both axes",
   "input": "draw(ax, [2, 4])"
  },
  {
   "want": "Chart('contour lines at 1, 2, 3, 4, 5\\nline 1: x from -1 to 1, y from -0.707 to 0.707\\nline 2: x from -1.41 to 1.41, y from -1 to 1\\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\\nline 4: x from -2 to 2, y from -1.41 to 1.41\\nline 5: x from -2.24 to 2.24, y from -1.58 to 1.58\\none unit is equally long on both axes')",
   "show": "contour lines at 1, 2, 3, 4, 5\nline 1: x from -1 to 1, y from -0.707 to 0.707\nline 2: x from -1.41 to 1.41, y from -1 to 1\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\nline 4: x from -2 to 2, y from -1.41 to 1.41\nline 5: x from -2.24 to 2.24, y from -1.58 to 1.58\none unit is equally long on both axes",
   "input": "draw(ax, [1, 2, 3, 4, 5])"
  },
  {
   "want": "Chart('contour lines at 8\\nline 8: x from -2.83 to 2.83, y from -2 to 2\\none unit is equally long on both axes')",
   "show": "contour lines at 8\nline 8: x from -2.83 to 2.83, y from -2 to 2\none unit is equally long on both axes",
   "input": "draw(ax, [8])"
  },
  {
   "want": "Chart('contour lines at 0.5, 1\\nline 0.5: x from -0.707 to 0.707, y from -0.5 to 0.5\\nline 1: x from -1 to 1, y from -0.707 to 0.707\\none unit is equally long on both axes')",
   "show": "contour lines at 0.5, 1\nline 0.5: x from -0.707 to 0.707, y from -0.5 to 0.5\nline 1: x from -1 to 1, y from -0.707 to 0.707\none unit is equally long on both axes",
   "input": "draw(ax, [0.5, 1])"
  },
  {
   "want": "Chart('contour lines at 1, 10, 20\\nline 1: x from -1 to 1, y from -0.707 to 0.707\\nline 10: x from -3 to 3, y from -2.24 to 2.24\\nline 20: x from -3 to 3, y from -3 to 3\\none unit is equally long on both axes')",
   "show": "contour lines at 1, 10, 20\nline 1: x from -1 to 1, y from -0.707 to 0.707\nline 10: x from -3 to 3, y from -2.24 to 2.24\nline 20: x from -3 to 3, y from -3 to 3\none unit is equally long on both axes",
   "input": "draw(ax, [1, 10, 20])"
  },
  {
   "want": "Chart('contour lines at 4, 9\\nline 4: x from -2 to 2, y from -1.41 to 1.41\\nline 9: x from -3 to 3, y from -2.12 to 2.12\\none unit is equally long on both axes')",
   "show": "contour lines at 4, 9\nline 4: x from -2 to 2, y from -1.41 to 1.41\nline 9: x from -3 to 3, y from -2.12 to 2.12\none unit is equally long on both axes",
   "input": "draw(ax, [4, 9])"
  },
  {
   "want": "Chart('contour lines at 3, 5, 7, 9, 11\\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\\nline 5: x from -2.24 to 2.24, y from -1.58 to 1.58\\nline 7: x from -2.65 to 2.65, y from -1.87 to 1.87\\nline 9: x from -3 to 3, y from -2.12 to 2.12\\nline 11: x from -3 to 3, y from -2.34 to 2.34\\none unit is equally long on both axes')",
   "show": "contour lines at 3, 5, 7, 9, 11\nline 3: x from -1.73 to 1.73, y from -1.22 to 1.22\nline 5: x from -2.24 to 2.24, y from -1.58 to 1.58\nline 7: x from -2.65 to 2.65, y from -1.87 to 1.87\nline 9: x from -3 to 3, y from -2.12 to 2.12\nline 11: x from -3 to 3, y from -2.34 to 2.34\none unit is equally long on both axes",
   "input": "draw(ax, [3, 5, 7, 9, 11])"
  }
 ],
 "mxNumbersOn": [
  {
   "want": "Chart('colored areas at 0, 2, 5, 9, 13\\narea from 0: x from 0 to 1.33, y from 0 to 1.33\\narea from 2: x from 0 to 2.2, y from 0 to 2\\narea from 5: x from 1 to 3, y from 0 to 2\\narea from 9: x from 2.2 to 3, y from 0 to 2\\ncontour lines at 0, 2, 5, 9, 13\\nline 0: x from 0 to 0, y from 0 to 0\\nline 2: x from 0 to 1.33, y from 0 to 1.33\\nline 5: x from 1 to 2.2, y from 0 to 2\\nline 9: x from 2.2 to 3, y from 0 to 2\\nline 13: nowhere in the chart\\nnumbers on the lines\\ntext \"2\" at (1, 1)\\ntext \"5\" at (2, 1)\\ntext \"9\" at (2.8, 1)')",
   "show": "colored areas at 0, 2, 5, 9, 13\narea from 0: x from 0 to 1.33, y from 0 to 1.33\narea from 2: x from 0 to 2.2, y from 0 to 2\narea from 5: x from 1 to 3, y from 0 to 2\narea from 9: x from 2.2 to 3, y from 0 to 2\ncontour lines at 0, 2, 5, 9, 13\nline 0: x from 0 to 0, y from 0 to 0\nline 2: x from 0 to 1.33, y from 0 to 1.33\nline 5: x from 1 to 2.2, y from 0 to 2\nline 9: x from 2.2 to 3, y from 0 to 2\nline 13: nowhere in the chart\nnumbers on the lines\ntext \"2\" at (1, 1)\ntext \"5\" at (2, 1)\ntext \"9\" at (2.8, 1)",
   "input": "draw(ax, [0, 1, 2, 3], [0, 1, 2], [[0, 1, 4, 9], [1, 2, 5, 10], [4, 5, 8, 13]], [0, 2, 5, 9, 13])"
  },
  {
   "want": "Chart('colored areas at 0, 1.5, 4\\narea from 0: x from 0 to 1.5, y from 0 to 1.5\\narea from 1.5: x from 0 to 2, y from 0 to 2\\ncontour lines at 0, 1.5, 4\\nline 0: x from 0 to 0, y from 0 to 0\\nline 1.5: x from 0 to 1.5, y from 0 to 1.5\\nline 4: nowhere in the chart\\nnumbers on the lines\\ntext \"1.5\" at (1, 0.5)')",
   "show": "colored areas at 0, 1.5, 4\narea from 0: x from 0 to 1.5, y from 0 to 1.5\narea from 1.5: x from 0 to 2, y from 0 to 2\ncontour lines at 0, 1.5, 4\nline 0: x from 0 to 0, y from 0 to 0\nline 1.5: x from 0 to 1.5, y from 0 to 1.5\nline 4: nowhere in the chart\nnumbers on the lines\ntext \"1.5\" at (1, 0.5)",
   "input": "draw(ax, [0, 1, 2], [0, 1, 2], [[0, 1, 2], [1, 2, 3], [2, 3, 4]], [0, 1.5, 4])"
  },
  {
   "want": "Chart('colored areas at 1, 3, 6\\narea from 1: x from 1 to 3, y from 1 to 2\\narea from 3: x from 1.5 to 3, y from 1 to 2\\ncontour lines at 1, 3, 6\\nline 1: x from 1 to 1, y from 1 to 1\\nline 3: x from 1.5 to 3, y from 1 to 2\\nline 6: nowhere in the chart\\nnumbers on the lines\\ntext \"3\" at (2, 1.5)')",
   "show": "colored areas at 1, 3, 6\narea from 1: x from 1 to 3, y from 1 to 2\narea from 3: x from 1.5 to 3, y from 1 to 2\ncontour lines at 1, 3, 6\nline 1: x from 1 to 1, y from 1 to 1\nline 3: x from 1.5 to 3, y from 1 to 2\nline 6: nowhere in the chart\nnumbers on the lines\ntext \"3\" at (2, 1.5)",
   "input": "draw(ax, [1, 2, 3], [1, 2], [[1, 2, 3], [2, 4, 6]], [1, 3, 6])"
  },
  {
   "want": "Chart('colored areas at 0, 7, 15\\narea from 0: x from 0 to 7, y from 0 to 5\\narea from 7: x from 2 to 10, y from 0 to 5\\ncontour lines at 0, 7, 15\\nline 0: x from 0 to 0, y from 0 to 0\\nline 7: x from 2 to 7, y from 0 to 5\\nline 15: nowhere in the chart\\nnumbers on the lines\\ntext \"7\" at (5, 2)')",
   "show": "colored areas at 0, 7, 15\narea from 0: x from 0 to 7, y from 0 to 5\narea from 7: x from 2 to 10, y from 0 to 5\ncontour lines at 0, 7, 15\nline 0: x from 0 to 0, y from 0 to 0\nline 7: x from 2 to 7, y from 0 to 5\nline 15: nowhere in the chart\nnumbers on the lines\ntext \"7\" at (5, 2)",
   "input": "draw(ax, [0, 5, 10], [0, 5], [[0, 5, 10], [5, 10, 15]], [0, 7, 15])"
  },
  {
   "want": "Chart('colored areas at 0, 0.5, 1.5, 2\\narea from 0: x from 0 to 0.5, y from 0 to 0.5\\narea from 0.5: x from 0 to 1, y from 0 to 1\\narea from 1.5: x from 0.5 to 1, y from 0.5 to 1\\ncontour lines at 0, 0.5, 1.5, 2\\nline 0: x from 0 to 0, y from 0 to 0\\nline 0.5: x from 0 to 0.466, y from 0.0343 to 0.5\\nline 1.5: x from 0.5 to 0.966, y from 0.534 to 1\\nline 2: nowhere in the chart\\nnumbers on the lines\\ntext \"0.5\" at (0.5, 0)\\ntext \"1.5\" at (1, 0.5)')",
   "show": "colored areas at 0, 0.5, 1.5, 2\narea from 0: x from 0 to 0.5, y from 0 to 0.5\narea from 0.5: x from 0 to 1, y from 0 to 1\narea from 1.5: x from 0.5 to 1, y from 0.5 to 1\ncontour lines at 0, 0.5, 1.5, 2\nline 0: x from 0 to 0, y from 0 to 0\nline 0.5: x from 0 to 0.466, y from 0.0343 to 0.5\nline 1.5: x from 0.5 to 0.966, y from 0.534 to 1\nline 2: nowhere in the chart\nnumbers on the lines\ntext \"0.5\" at (0.5, 0)\ntext \"1.5\" at (1, 0.5)",
   "input": "draw(ax, [0, 1], [0, 1], [[0, 1], [1, 2]], [0, 0.5, 1.5, 2])"
  },
  {
   "want": "Chart('colored areas at 0, 3, 6, 8\\narea from 0: x from 0.4 to 1.6, y from 0.4 to 1.6\\narea from 3: x from 0 to 2, y from 0 to 2\\narea from 6: x from 0 to 2, y from 0 to 2\\ncontour lines at 0, 3, 6, 8\\nline 0: x from 1 to 1, y from 1 to 1\\nline 3: x from 0.4 to 1.6, y from 0.4 to 1.56\\nline 6: x from 0 to 2, y from 0 to 2\\nline 8: nowhere in the chart\\nnumbers on the lines\\ntext \"3\" at (1, 1.6)\\ntext \"6\" at (0, 0.6667)\\ntext \"6\" at (1.333, 0)\\ntext \"6\" at (0.6667, 2)\\ntext \"6\" at (2, 1.333)')",
   "show": "colored areas at 0, 3, 6, 8\narea from 0: x from 0.4 to 1.6, y from 0.4 to 1.6\narea from 3: x from 0 to 2, y from 0 to 2\narea from 6: x from 0 to 2, y from 0 to 2\ncontour lines at 0, 3, 6, 8\nline 0: x from 1 to 1, y from 1 to 1\nline 3: x from 0.4 to 1.6, y from 0.4 to 1.56\nline 6: x from 0 to 2, y from 0 to 2\nline 8: nowhere in the chart\nnumbers on the lines\ntext \"3\" at (1, 1.6)\ntext \"6\" at (0, 0.6667)\ntext \"6\" at (1.333, 0)\ntext \"6\" at (0.6667, 2)\ntext \"6\" at (2, 1.333)",
   "input": "draw(ax, [0, 1, 2], [0, 1, 2], [[8, 5, 8], [5, 0, 5], [8, 5, 8]], [0, 3, 6, 8])"
  },
  {
   "want": "Chart('colored areas at 2, 3.5, 6\\narea from 2: x from 3 to 6, y from 1.5 to 3\\narea from 3.5: x from 2 to 6, y from 1 to 3\\ncontour lines at 2, 3.5, 6\\nline 2: x from 6 to 6, y from 3 to 3\\nline 3.5: x from 3 to 6, y from 1.5 to 3\\nline 6: nowhere in the chart\\nnumbers on the lines\\ntext \"3.5\" at (4, 2.5)')",
   "show": "colored areas at 2, 3.5, 6\narea from 2: x from 3 to 6, y from 1.5 to 3\narea from 3.5: x from 2 to 6, y from 1 to 3\ncontour lines at 2, 3.5, 6\nline 2: x from 6 to 6, y from 3 to 3\nline 3.5: x from 3 to 6, y from 1.5 to 3\nline 6: nowhere in the chart\nnumbers on the lines\ntext \"3.5\" at (4, 2.5)",
   "input": "draw(ax, [2, 4, 6], [1, 2, 3], [[6, 5, 4], [5, 4, 3], [4, 3, 2]], [2, 3.5, 6])"
  },
  {
   "want": "Chart('colored areas at 1, 2.5, 4\\narea from 1: x from 0 to 3, y from 0 to 1\\narea from 2.5: x from 0 to 3, y from 0 to 1\\ncontour lines at 1, 2.5, 4\\nline 1: x from 0 to 3, y from 0 to 1\\nline 2.5: x from 0 to 3, y from 0 to 1\\nline 4: nowhere in the chart\\nnumbers on the lines\\ntext \"2.5\" at (1, 0.5)\\ntext \"2.5\" at (2, 0.5)')",
   "show": "colored areas at 1, 2.5, 4\narea from 1: x from 0 to 3, y from 0 to 1\narea from 2.5: x from 0 to 3, y from 0 to 1\ncontour lines at 1, 2.5, 4\nline 1: x from 0 to 3, y from 0 to 1\nline 2.5: x from 0 to 3, y from 0 to 1\nline 4: nowhere in the chart\nnumbers on the lines\ntext \"2.5\" at (1, 0.5)\ntext \"2.5\" at (2, 0.5)",
   "input": "draw(ax, [0, 1, 2, 3], [0, 1], [[1, 2, 3, 4], [4, 3, 2, 1]], [1, 2.5, 4])"
  }
 ],
 "mxMiddle": [
  {
   "want": "Chart('heatmap: -2 -1 6 / -3 0 4\\ncolors: from -6 to 6\\ncolormap: RdBu_r')",
   "show": "heatmap: -2 -1 6 / -3 0 4\ncolors: from -6 to 6\ncolormap: RdBu_r",
   "input": "draw(ax, [[-2, -1, 6], [-3, 0, 4]])"
  },
  {
   "want": "Chart('heatmap: 1 -5\\ncolors: from -5 to 5\\ncolormap: RdBu_r')",
   "show": "heatmap: 1 -5\ncolors: from -5 to 5\ncolormap: RdBu_r",
   "input": "draw(ax, [[1, -5]])"
  },
  {
   "want": "Chart('heatmap: 0.5 0.2 / -0.1 0.4\\ncolors: from -0.5 to 0.5\\ncolormap: RdBu_r')",
   "show": "heatmap: 0.5 0.2 / -0.1 0.4\ncolors: from -0.5 to 0.5\ncolormap: RdBu_r",
   "input": "draw(ax, [[0.5, 0.2], [-0.1, 0.4]])"
  },
  {
   "want": "Chart('heatmap: -8 -2 / -4 -6\\ncolors: from -8 to 8\\ncolormap: RdBu_r')",
   "show": "heatmap: -8 -2 / -4 -6\ncolors: from -8 to 8\ncolormap: RdBu_r",
   "input": "draw(ax, [[-8, -2], [-4, -6]])"
  },
  {
   "want": "Chart('heatmap: 3 3 -1 / 2 -2 1\\ncolors: from -3 to 3\\ncolormap: RdBu_r')",
   "show": "heatmap: 3 3 -1 / 2 -2 1\ncolors: from -3 to 3\ncolormap: RdBu_r",
   "input": "draw(ax, [[3, 3, -1], [2, -2, 1]])"
  },
  {
   "want": "Chart('heatmap: 10 -4 / -9 0\\ncolors: from -10 to 10\\ncolormap: RdBu_r')",
   "show": "heatmap: 10 -4 / -9 0\ncolors: from -10 to 10\ncolormap: RdBu_r",
   "input": "draw(ax, [[10, -4], [-9, 0]])"
  },
  {
   "want": "Chart('heatmap: 1 2 3 9\\ncolors: from -9 to 9\\ncolormap: RdBu_r')",
   "show": "heatmap: 1 2 3 9\ncolors: from -9 to 9\ncolormap: RdBu_r",
   "input": "draw(ax, [[1, 2, 3, 9]])"
  },
  {
   "want": "Chart('heatmap: -7 5 / 6 -1\\ncolors: from -7 to 7\\ncolormap: RdBu_r')",
   "show": "heatmap: -7 5 / 6 -1\ncolors: from -7 to 7\ncolormap: RdBu_r",
   "input": "draw(ax, [[-7, 5], [6, -1]])"
  }
 ],
 "mxRoute": [
  {
   "want": "Chart('line with markers: (-3, 3.5), (-2.4, 2.8), (-1.92, 2.24), (-1.536, 1.792), (-1.229, 1.434), (-0.983, 1.147), (-0.7864, 0.9175), (-0.6291, 0.734), (-0.5033, 0.5872), (-0.4027, 0.4698), (-0.3221, 0.3758), (-0.2577, 0.3006), (-0.2062, 0.2405)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (-3, 3.5), (-2.4, 2.8), (-1.92, 2.24), (-1.536, 1.792), (-1.229, 1.434), (-0.983, 1.147), (-0.7864, 0.9175), (-0.6291, 0.734), (-0.5033, 0.5872), (-0.4027, 0.4698), (-0.3221, 0.3758), (-0.2577, 0.3006), (-0.2062, 0.2405)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (-3, 3.5), 0.1, 12)"
  },
  {
   "want": "Chart('line with markers: (4, 0), (2, 0), (1, 0)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (4, 0), (2, 0), (1, 0)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (4, 0), 0.25, 2)"
  },
  {
   "want": "Chart('line with markers: (2, 2), (0, 0)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (2, 2), (0, 0)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (2, 2), 0.5, 1)"
  },
  {
   "want": "Chart('line with markers: (1, -3), (0.8, -2.4), (0.64, -1.92), (0.512, -1.536)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (1, -3), (0.8, -2.4), (0.64, -1.92), (0.512, -1.536)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (1, -3), 0.1, 3)"
  },
  {
   "want": "Chart('line with markers: (3, 3), (-2.4, -2.4), (1.92, 1.92), (-1.536, -1.536), (1.229, 1.229)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (3, 3), (-2.4, -2.4), (1.92, 1.92), (-1.536, -1.536), (1.229, 1.229)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (3, 3), 0.9, 4)"
  },
  {
   "want": "Chart('line with markers: (0, 4), (0, 2.4), (0, 1.44), (0, 0.864), (0, 0.5184), (0, 0.311)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (0, 4), (0, 2.4), (0, 1.44), (0, 0.864), (0, 0.5184), (0, 0.311)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (0, 4), 0.2, 5)"
  },
  {
   "want": "Chart('line with markers: (-4, -4), (-3.6, -3.6), (-3.24, -3.24), (-2.916, -2.916), (-2.624, -2.624), (-2.362, -2.362), (-2.126, -2.126)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (-4, -4), (-3.6, -3.6), (-3.24, -3.24), (-2.916, -2.916), (-2.624, -2.624), (-2.362, -2.362), (-2.126, -2.126)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (-4, -4), 0.05, 6)"
  },
  {
   "want": "Chart('line with markers: (2, -1), (0.4, -0.2), (0.08, -0.04), (0.016, -0.008)\\ncontour lines at 1, 4, 9, 16\\nline 1: x from -1 to 1, y from -1 to 1\\nline 4: x from -2 to 2, y from -2 to 2\\nline 9: x from -3 to 3, y from -3 to 3\\nline 16: x from -4 to 4, y from -4 to 4')",
   "show": "line with markers: (2, -1), (0.4, -0.2), (0.08, -0.04), (0.016, -0.008)\ncontour lines at 1, 4, 9, 16\nline 1: x from -1 to 1, y from -1 to 1\nline 4: x from -2 to 2, y from -2 to 2\nline 9: x from -3 to 3, y from -3 to 3\nline 16: x from -4 to 4, y from -4 to 4",
   "input": "draw(ax, (2, -1), 0.4, 3)"
  }
 ],
 "mxLimit": [
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 2\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 2\\nline 2: x from 0.5 to 0.9, y from 1 to 1.4')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 2\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 2\nline 2: x from 0.5 to 0.9, y from 1 to 1.4",
   "input": "draw(ax, 2)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 5\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 5\\nline 5: x from 0.8 to 0.9, y from 1 to 1.1')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 5\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 5\nline 5: x from 0.8 to 0.9, y from 1 to 1.1",
   "input": "draw(ax, 5)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 1\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 1\\nline 1: x from 0 to 0.9, y from 1 to 1.9')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 1\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 1\nline 1: x from 0 to 0.9, y from 1 to 1.9",
   "input": "draw(ax, 1)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 3\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 3\\nline 3: x from 0.666 to 0.9, y from 1 to 1.23')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 3\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 3\nline 3: x from 0.666 to 0.9, y from 1 to 1.23",
   "input": "draw(ax, 3)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 1.5\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 1.5\\nline 1.5: x from 0.333 to 0.9, y from 1 to 1.57')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 1.5\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 1.5\nline 1.5: x from 0.333 to 0.9, y from 1 to 1.57",
   "input": "draw(ax, 1.5)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 8\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 8\\nline 8: x from 0.874 to 0.9, y from 1 to 1.03')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 8\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 8\nline 8: x from 0.874 to 0.9, y from 1 to 1.03",
   "input": "draw(ax, 8)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 4\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 4\\nline 4: x from 0.75 to 0.9, y from 1 to 1.15')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 4\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 4\nline 4: x from 0.75 to 0.9, y from 1 to 1.15",
   "input": "draw(ax, 4)"
  },
  {
   "want": "Chart('x label: Come\\ny label: Served\\ncolored areas at 0, 2.5\\narea from 0: x from 0 to 0.9, y from 1 to 2\\ncontour lines at 2.5\\nline 2.5: x from 0.6 to 0.9, y from 1 to 1.3')",
   "show": "x label: Come\ny label: Served\ncolored areas at 0, 2.5\narea from 0: x from 0 to 0.9, y from 1 to 2\ncontour lines at 2.5\nline 2.5: x from 0.6 to 0.9, y from 1 to 1.3",
   "input": "draw(ax, 2.5)"
  }
 ],
 "mxArrow": [
  {
   "want": "Chart('line: (6, 2.8), (6.5, 3), (7, 3.1), (7.5, 12), (8, 3.2), (8.5, 2.9)\\ntext \"Peak: 12\" at (7.5, 12), with an arrow')",
   "show": "line: (6, 2.8), (6.5, 3), (7, 3.1), (7.5, 12), (8, 3.2), (8.5, 2.9)\ntext \"Peak: 12\" at (7.5, 12), with an arrow",
   "input": "draw(ax, [6, 6.5, 7, 7.5, 8, 8.5], [2.8, 3, 3.1, 12, 3.2, 2.9])"
  },
  {
   "want": "Chart('line: (1, 1), (2, 5), (3, 2)\\ntext \"Peak: 5\" at (2, 5), with an arrow')",
   "show": "line: (1, 1), (2, 5), (3, 2)\ntext \"Peak: 5\" at (2, 5), with an arrow",
   "input": "draw(ax, [1, 2, 3], [1, 5, 2])"
  },
  {
   "want": "Chart('line: (1, 4), (2, 3), (3, 2), (4, 9)\\ntext \"Peak: 9\" at (4, 9), with an arrow')",
   "show": "line: (1, 4), (2, 3), (3, 2), (4, 9)\ntext \"Peak: 9\" at (4, 9), with an arrow",
   "input": "draw(ax, [1, 2, 3, 4], [4, 3, 2, 9])"
  },
  {
   "want": "Chart('line: (10, 7), (20, 8), (30, 6)\\ntext \"Peak: 8\" at (20, 8), with an arrow')",
   "show": "line: (10, 7), (20, 8), (30, 6)\ntext \"Peak: 8\" at (20, 8), with an arrow",
   "input": "draw(ax, [10, 20, 30], [7, 8, 6])"
  },
  {
   "want": "Chart('line: (0, 0.5), (1, 0.7), (2, 0.6)\\ntext \"Peak: 0.7\" at (1, 0.7), with an arrow')",
   "show": "line: (0, 0.5), (1, 0.7), (2, 0.6)\ntext \"Peak: 0.7\" at (1, 0.7), with an arrow",
   "input": "draw(ax, [0, 1, 2], [0.5, 0.7, 0.6])"
  },
  {
   "want": "Chart('line: (5, 1), (6, 2), (7, 30), (8, 4)\\ntext \"Peak: 30\" at (7, 30), with an arrow')",
   "show": "line: (5, 1), (6, 2), (7, 30), (8, 4)\ntext \"Peak: 30\" at (7, 30), with an arrow",
   "input": "draw(ax, [5, 6, 7, 8], [1, 2, 30, 4])"
  },
  {
   "want": "Chart('line: (2, 15), (4, 18), (6, 12)\\ntext \"Peak: 18\" at (4, 18), with an arrow')",
   "show": "line: (2, 15), (4, 18), (6, 12)\ntext \"Peak: 18\" at (4, 18), with an arrow",
   "input": "draw(ax, [2, 4, 6], [15, 18, 12])"
  },
  {
   "want": "Chart('line: (1, -5), (3, -2), (5, -1), (7, -4)\\ntext \"Peak: -1\" at (5, -1), with an arrow')",
   "show": "line: (1, -5), (3, -2), (5, -1), (7, -4)\ntext \"Peak: -1\" at (5, -1), with an arrow",
   "input": "draw(ax, [1, 3, 5, 7], [-5, -2, -1, -4])"
  }
 ],
 "mxHours": [
  {
   "want": "Chart('line: (360, 40), (420, 62), (450, 96), (480, 71), (540, 55), (600, 40)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 5:48, 8:00, 10:12')",
   "show": "line: (360, 40), (420, 62), (450, 96), (480, 71), (540, 55), (600, 40)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 5:48, 8:00, 10:12",
   "input": "draw(ax, [360, 420, 450, 480, 540, 600], [40, 62, 96, 71, 55, 40])"
  },
  {
   "want": "Chart('line: (300, 1), (480, 2)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 4:51, 6:30, 8:09')",
   "show": "line: (300, 1), (480, 2)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 4:51, 6:30, 8:09",
   "input": "draw(ax, [300, 480], [1, 2])"
  },
  {
   "want": "Chart('line: (600, 5), (660, 3), (720, 4)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 9:54, 11:00, 12:06')",
   "show": "line: (600, 5), (660, 3), (720, 4)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 9:54, 11:00, 12:06",
   "input": "draw(ax, [600, 660, 720], [5, 3, 4])"
  },
  {
   "want": "Chart('line: (60, 10), (90, 20), (240, 30)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 0:51, 2:30, 4:09')",
   "show": "line: (60, 10), (90, 20), (240, 30)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 0:51, 2:30, 4:09",
   "input": "draw(ax, [60, 90, 240], [10, 20, 30])"
  },
  {
   "want": "Chart('line: (720, 8), (900, 6), (1080, 9)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 11:42, 15:00, 18:18')",
   "show": "line: (720, 8), (900, 6), (1080, 9)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 11:42, 15:00, 18:18",
   "input": "draw(ax, [720, 900, 1080], [8, 6, 9])"
  },
  {
   "want": "Chart('line: (0, 3), (60, 2), (120, 1)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: -1:54, 1:00, 2:06')",
   "show": "line: (0, 3), (60, 2), (120, 1)\nmarks on the x axis: every 60\nnumbers on the x axis look like: -1:54, 1:00, 2:06",
   "input": "draw(ax, [0, 60, 120], [3, 2, 1])"
  },
  {
   "want": "Chart('line: (420, 7), (435, 7), (550, 9)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 6:53, 8:05, 9:16')",
   "show": "line: (420, 7), (435, 7), (550, 9)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 6:53, 8:05, 9:16",
   "input": "draw(ax, [420, 435, 550], [7, 7, 9])"
  },
  {
   "want": "Chart('line: (1200, 4), (1320, 4)\\nmarks on the x axis: every 60\\nnumbers on the x axis look like: 19:54, 21:00, 22:06')",
   "show": "line: (1200, 4), (1320, 4)\nmarks on the x axis: every 60\nnumbers on the x axis look like: 19:54, 21:00, 22:06",
   "input": "draw(ax, [1200, 1320], [4, 4])"
  }
 ],
 "mxEnds": [
  {
   "want": "Chart('line: (6, 3), (7, 4), (8, 12), (9, 3) in tab:orange\\nline: (6, 2), (7, 3), (8, 4), (9, 4) in grey\\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in grey\\ntext \"Station\" at (9, 3)\\ntext \"Market\" at (9, 4)\\ntext \"Park\" at (9, 2)\\nframe removed: top, right')",
   "show": "line: (6, 3), (7, 4), (8, 12), (9, 3) in tab:orange\nline: (6, 2), (7, 3), (8, 4), (9, 4) in grey\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in grey\ntext \"Station\" at (9, 3)\ntext \"Market\" at (9, 4)\ntext \"Park\" at (9, 2)\nframe removed: top, right",
   "input": "draw(ax, [6, 7, 8, 9], {\"Station\": [3, 4, 12, 3], \"Market\": [2, 3, 4, 4], \"Park\": [2, 2, 2.5, 2]}, \"Station\")"
  },
  {
   "want": "Chart('line: (1, 1), (2, 2) in grey\\nline: (1, 2), (2, 1) in tab:orange\\ntext \"A\" at (2, 2)\\ntext \"B\" at (2, 1)\\nframe removed: top, right')",
   "show": "line: (1, 1), (2, 2) in grey\nline: (1, 2), (2, 1) in tab:orange\ntext \"A\" at (2, 2)\ntext \"B\" at (2, 1)\nframe removed: top, right",
   "input": "draw(ax, [1, 2], {\"A\": [1, 2], \"B\": [2, 1]}, \"B\")"
  },
  {
   "want": "Chart('line: (1, 5), (2, 5), (3, 6) in tab:orange\\ntext \"x\" at (3, 6)\\nframe removed: top, right')",
   "show": "line: (1, 5), (2, 5), (3, 6) in tab:orange\ntext \"x\" at (3, 6)\nframe removed: top, right",
   "input": "draw(ax, [1, 2, 3], {\"x\": [5, 5, 6]}, \"x\")"
  },
  {
   "want": "Chart('line: (0, 0), (10, 9) in grey\\nline: (0, 9), (10, 1) in grey\\nline: (0, 4), (10, 4) in tab:orange\\ntext \"up\" at (10, 9)\\ntext \"down\" at (10, 1)\\ntext \"flat\" at (10, 4)\\nframe removed: top, right')",
   "show": "line: (0, 0), (10, 9) in grey\nline: (0, 9), (10, 1) in grey\nline: (0, 4), (10, 4) in tab:orange\ntext \"up\" at (10, 9)\ntext \"down\" at (10, 1)\ntext \"flat\" at (10, 4)\nframe removed: top, right",
   "input": "draw(ax, [0, 10], {\"up\": [0, 9], \"down\": [9, 1], \"flat\": [4, 4]}, \"flat\")"
  },
  {
   "want": "Chart('line: (1, 7), (2, 6), (3, 5) in tab:orange\\nline: (1, 1), (2, 2), (3, 4) in grey\\ntext \"tea\" at (3, 5)\\ntext \"coffee\" at (3, 4)\\nframe removed: top, right')",
   "show": "line: (1, 7), (2, 6), (3, 5) in tab:orange\nline: (1, 1), (2, 2), (3, 4) in grey\ntext \"tea\" at (3, 5)\ntext \"coffee\" at (3, 4)\nframe removed: top, right",
   "input": "draw(ax, [1, 2, 3], {\"tea\": [7, 6, 5], \"coffee\": [1, 2, 4]}, \"tea\")"
  },
  {
   "want": "Chart('line: (2, 1), (4, 1), (6, 1) in grey\\nline: (2, 2), (4, 2), (6, 2) in grey\\nline: (2, 3), (4, 3), (6, 3) in grey\\ntext \"a\" at (6, 1)\\ntext \"b\" at (6, 2)\\ntext \"c\" at (6, 3)\\nframe removed: top, right')",
   "show": "line: (2, 1), (4, 1), (6, 1) in grey\nline: (2, 2), (4, 2), (6, 2) in grey\nline: (2, 3), (4, 3), (6, 3) in grey\ntext \"a\" at (6, 1)\ntext \"b\" at (6, 2)\ntext \"c\" at (6, 3)\nframe removed: top, right",
   "input": "draw(ax, [2, 4, 6], {\"a\": [1, 1, 1], \"b\": [2, 2, 2], \"c\": [3, 3, 3]}, \"none\")"
  },
  {
   "want": "Chart('line: (5, 8), (6, 3) in tab:orange\\nline: (5, 3), (6, 8) in grey\\ntext \"p\" at (6, 3)\\ntext \"q\" at (6, 8)\\nframe removed: top, right')",
   "show": "line: (5, 8), (6, 3) in tab:orange\nline: (5, 3), (6, 8) in grey\ntext \"p\" at (6, 3)\ntext \"q\" at (6, 8)\nframe removed: top, right",
   "input": "draw(ax, [5, 6], {\"p\": [8, 3], \"q\": [3, 8]}, \"p\")"
  },
  {
   "want": "Chart('line: (1, 10), (5, 20), (9, 15) in grey\\nline: (1, 12), (5, 11), (9, 13) in tab:orange\\ntext \"north\" at (9, 15)\\ntext \"south\" at (9, 13)\\nframe removed: top, right')",
   "show": "line: (1, 10), (5, 20), (9, 15) in grey\nline: (1, 12), (5, 11), (9, 13) in tab:orange\ntext \"north\" at (9, 15)\ntext \"south\" at (9, 13)\nframe removed: top, right",
   "input": "draw(ax, [1, 5, 9], {\"north\": [10, 20, 15], \"south\": [12, 11, 13]}, \"south\")"
  }
 ],
 "mxHouse": [
  {
   "want": "Chart('title: Minutes at the Station\\nline: (6, 3), (7, 4), (8, 12), (9, 3)\\ngrid\\nframe removed: top, right')",
   "show": "title: Minutes at the Station\nline: (6, 3), (7, 4), (8, 12), (9, 3)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [6, 7, 8, 9], [3, 4, 12, 3], \"Minutes at the Station\")"
  },
  {
   "want": "Chart('title: Up\\nline: (1, 1), (2, 2)\\ngrid\\nframe removed: top, right')",
   "show": "title: Up\nline: (1, 1), (2, 2)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [1, 2], [1, 2], \"Up\")"
  },
  {
   "want": "Chart('title: Down\\nline: (1, 3), (2, 2), (3, 1)\\ngrid\\nframe removed: top, right')",
   "show": "title: Down\nline: (1, 3), (2, 2), (3, 1)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [1, 2, 3], [3, 2, 1], \"Down\")"
  },
  {
   "want": "Chart('title: Flat\\nline: (0, 4), (5, 4), (10, 5)\\ngrid\\nframe removed: top, right')",
   "show": "title: Flat\nline: (0, 4), (5, 4), (10, 5)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [0, 5, 10], [4, 4, 5], \"Flat\")"
  },
  {
   "want": "Chart('title: A peak\\nline: (1, 0), (2, 9), (3, 0)\\ngrid\\nframe removed: top, right')",
   "show": "title: A peak\nline: (1, 0), (2, 9), (3, 0)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [1, 2, 3], [0, 9, 0], \"A peak\")"
  },
  {
   "want": "Chart('title: Two values\\nline: (2, 8), (4, 6)\\ngrid\\nframe removed: top, right')",
   "show": "title: Two values\nline: (2, 8), (4, 6)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [2, 4], [8, 6], \"Two values\")"
  },
  {
   "want": "Chart('title: Squares\\nline: (1, 1), (2, 4), (3, 9), (4, 16)\\ngrid\\nframe removed: top, right')",
   "show": "title: Squares\nline: (1, 1), (2, 4), (3, 9), (4, 16)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [1, 2, 3, 4], [1, 4, 9, 16], \"Squares\")"
  },
  {
   "want": "Chart('title: Through zero\\nline: (7, -1), (8, 0), (9, 1)\\ngrid\\nframe removed: top, right')",
   "show": "title: Through zero\nline: (7, -1), (8, 0), (9, 1)\ngrid\nframe removed: top, right",
   "input": "draw(fig, [7, 8, 9], [-1, 0, 1], \"Through zero\")"
  }
 ],
 "mxWindow": [
  {
   "want": "Chart('title on the left: 4 of 5 waits over 10 minutes are in the band\\ndots: (5.5, 3), (6.2, 2), (7.5, 12), (7.6, 13), (7.8, 11), (7.9, 12), (8.4, 11), (9.1, 4) in grey\\nupright band from 7.5 to 8 in tab:orange')",
   "show": "title on the left: 4 of 5 waits over 10 minutes are in the band\ndots: (5.5, 3), (6.2, 2), (7.5, 12), (7.6, 13), (7.8, 11), (7.9, 12), (8.4, 11), (9.1, 4) in grey\nupright band from 7.5 to 8 in tab:orange",
   "input": "draw(ax, [5.5, 6.2, 7.5, 7.6, 7.8, 7.9, 8.4, 9.1], [3, 2, 12, 13, 11, 12, 11, 4], 7.5, 8)"
  },
  {
   "want": "Chart('title on the left: 1 of 2 waits over 10 minutes are in the band\\ndots: (1, 11), (2, 5), (3, 12) in grey\\nupright band from 1 to 2 in tab:orange')",
   "show": "title on the left: 1 of 2 waits over 10 minutes are in the band\ndots: (1, 11), (2, 5), (3, 12) in grey\nupright band from 1 to 2 in tab:orange",
   "input": "draw(ax, [1, 2, 3], [11, 5, 12], 1, 2)"
  },
  {
   "want": "Chart('title on the left: 0 of 0 waits over 10 minutes are in the band\\ndots: (1, 1), (2, 2), (3, 3) in grey\\nupright band from 1 to 3 in tab:orange')",
   "show": "title on the left: 0 of 0 waits over 10 minutes are in the band\ndots: (1, 1), (2, 2), (3, 3) in grey\nupright band from 1 to 3 in tab:orange",
   "input": "draw(ax, [1, 2, 3], [1, 2, 3], 1, 3)"
  },
  {
   "want": "Chart('title on the left: 1 of 2 waits over 10 minutes are in the band\\ndots: (7, 20), (8, 30) in grey\\nupright band from 7 to 8 in tab:orange')",
   "show": "title on the left: 1 of 2 waits over 10 minutes are in the band\ndots: (7, 20), (8, 30) in grey\nupright band from 7 to 8 in tab:orange",
   "input": "draw(ax, [7, 8], [20, 30], 7, 8)"
  },
  {
   "want": "Chart('title on the left: 2 of 2 waits over 10 minutes are in the band\\ndots: (5, 10), (6, 11), (7, 12) in grey\\nupright band from 5 to 8 in tab:orange')",
   "show": "title on the left: 2 of 2 waits over 10 minutes are in the band\ndots: (5, 10), (6, 11), (7, 12) in grey\nupright band from 5 to 8 in tab:orange",
   "input": "draw(ax, [5, 6, 7], [10, 11, 12], 5, 8)"
  },
  {
   "want": "Chart('title on the left: 1 of 4 waits over 10 minutes are in the band\\ndots: (2, 12), (4, 12), (6, 12), (8, 12) in grey\\nupright band from 4 to 6 in tab:orange')",
   "show": "title on the left: 1 of 4 waits over 10 minutes are in the band\ndots: (2, 12), (4, 12), (6, 12), (8, 12) in grey\nupright band from 4 to 6 in tab:orange",
   "input": "draw(ax, [2, 4, 6, 8], [12, 12, 12, 12], 4, 6)"
  },
  {
   "want": "Chart('title on the left: 1 of 1 waits over 10 minutes are in the band\\ndots: (7.5, 15), (7.9, 9) in grey\\nupright band from 7 to 8 in tab:orange')",
   "show": "title on the left: 1 of 1 waits over 10 minutes are in the band\ndots: (7.5, 15), (7.9, 9) in grey\nupright band from 7 to 8 in tab:orange",
   "input": "draw(ax, [7.5, 7.9], [15, 9], 7, 8)"
  },
  {
   "want": "Chart('title on the left: 1 of 2 waits over 10 minutes are in the band\\ndots: (1, 11), (1, 10), (2, 11), (2, 10) in grey\\nupright band from 2 to 3 in tab:orange')",
   "show": "title on the left: 1 of 2 waits over 10 minutes are in the band\ndots: (1, 11), (1, 10), (2, 11), (2, 10) in grey\nupright band from 2 to 3 in tab:orange",
   "input": "draw(ax, [1, 1, 2, 2], [11, 10, 11, 10], 2, 3)"
  }
 ],
 "mxReuse": [
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 4, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 6, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 4, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 6, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [3, 2, 12, 13, 11, 4, 12], [3, 2, 3, 2, 4, 3, 6])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [1], [2])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 0, 5 to 10 = 2, 10 to 15 = 0, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 0, 5 to 10 = 2, 10 to 15 = 0, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [6, 7], [1, 2, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 0, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 3\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 2, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 1\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 0, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 3\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 2, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 1\nshares its y axis with another chart",
   "input": "draw(fig, [19, 18, 17], [3, 3, 16])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 1, 5 to 10 = 1, 10 to 15 = 1, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 1, 5 to 10 = 1, 10 to 15 = 1, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 3, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [4, 9, 14], [4, 4, 4])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 6, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 0, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 6, 5 to 10 = 0, 10 to 15 = 0, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 0, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [2, 2, 2, 2, 2, 2], [8])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 0, 5 to 10 = 0, 10 to 15 = 2, 15 to 20 = 0\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 1, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 0, 5 to 10 = 0, 10 to 15 = 2, 15 to 20 = 0\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 1, 5 to 10 = 0, 10 to 15 = 1, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [11, 12], [11, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Before\\nhistogram: 0 to 5 = 1, 5 to 10 = 1, 10 to 15 = 1, 15 to 20 = 1\\n--- chart 2 of 2, row 1, column 2\\ntitle: After\\nhistogram: 0 to 5 = 2, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Before\nhistogram: 0 to 5 = 1, 5 to 10 = 1, 10 to 15 = 1, 15 to 20 = 1\n--- chart 2 of 2, row 1, column 2\ntitle: After\nhistogram: 0 to 5 = 2, 5 to 10 = 1, 10 to 15 = 0, 15 to 20 = 0\nshares its y axis with another chart",
   "input": "draw(fig, [1, 6, 11, 16], [1, 1, 6])"
  }
 ],
 "mxSmall": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: Station\\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\\nline: (6, 3), (7, 4), (8, 12), (9, 3) in tab:orange\\n--- chart 2 of 3, row 1, column 2\\ntitle: Market\\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\\nline: (6, 2), (7, 3), (8, 4), (9, 4) in tab:orange\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: Park\\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: Station\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\nline: (6, 3), (7, 4), (8, 12), (9, 3) in tab:orange\n--- chart 2 of 3, row 1, column 2\ntitle: Market\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\nline: (6, 2), (7, 3), (8, 4), (9, 4) in tab:orange\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: Park\nline: (6, 3), (7, 4), (8, 12), (9, 3) in lightgrey\nline: (6, 2), (7, 3), (8, 4), (9, 4) in lightgrey\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in lightgrey\nline: (6, 2), (7, 2), (8, 2.5), (9, 2) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [6, 7, 8, 9], {\"Station\": [3, 4, 12, 3], \"Market\": [2, 3, 4, 4], \"Park\": [2, 2, 2.5, 2]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: A\\nline: (1, 1), (2, 2) in lightgrey\\nline: (1, 2), (2, 1) in lightgrey\\nline: (1, 1), (2, 2) in tab:orange\\n--- chart 2 of 2, row 1, column 2\\ntitle: B\\nline: (1, 1), (2, 2) in lightgrey\\nline: (1, 2), (2, 1) in lightgrey\\nline: (1, 2), (2, 1) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: A\nline: (1, 1), (2, 2) in lightgrey\nline: (1, 2), (2, 1) in lightgrey\nline: (1, 1), (2, 2) in tab:orange\n--- chart 2 of 2, row 1, column 2\ntitle: B\nline: (1, 1), (2, 2) in lightgrey\nline: (1, 2), (2, 1) in lightgrey\nline: (1, 2), (2, 1) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2], {\"A\": [1, 2], \"B\": [2, 1]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: x\\nline: (1, 0), (2, 0), (3, 1) in lightgrey\\nline: (1, 5), (2, 5), (3, 5) in lightgrey\\nline: (1, 0), (2, 0), (3, 1) in tab:orange\\n--- chart 2 of 2, row 1, column 2\\ntitle: y\\nline: (1, 0), (2, 0), (3, 1) in lightgrey\\nline: (1, 5), (2, 5), (3, 5) in lightgrey\\nline: (1, 5), (2, 5), (3, 5) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: x\nline: (1, 0), (2, 0), (3, 1) in lightgrey\nline: (1, 5), (2, 5), (3, 5) in lightgrey\nline: (1, 0), (2, 0), (3, 1) in tab:orange\n--- chart 2 of 2, row 1, column 2\ntitle: y\nline: (1, 0), (2, 0), (3, 1) in lightgrey\nline: (1, 5), (2, 5), (3, 5) in lightgrey\nline: (1, 5), (2, 5), (3, 5) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], {\"x\": [0, 0, 1], \"y\": [5, 5, 5]})"
  },
  {
   "want": "Chart('--- chart 1 of 4, row 1, column 1\\ntitle: a\\nline: (0, 1), (1, 2) in lightgrey\\nline: (0, 2), (1, 3) in lightgrey\\nline: (0, 3), (1, 4) in lightgrey\\nline: (0, 4), (1, 5) in lightgrey\\nline: (0, 1), (1, 2) in tab:orange\\n--- chart 2 of 4, row 1, column 2\\ntitle: b\\nline: (0, 1), (1, 2) in lightgrey\\nline: (0, 2), (1, 3) in lightgrey\\nline: (0, 3), (1, 4) in lightgrey\\nline: (0, 4), (1, 5) in lightgrey\\nline: (0, 2), (1, 3) in tab:orange\\nshares its y axis with another chart\\n--- chart 3 of 4, row 1, column 3\\ntitle: c\\nline: (0, 1), (1, 2) in lightgrey\\nline: (0, 2), (1, 3) in lightgrey\\nline: (0, 3), (1, 4) in lightgrey\\nline: (0, 4), (1, 5) in lightgrey\\nline: (0, 3), (1, 4) in tab:orange\\nshares its y axis with another chart\\n--- chart 4 of 4, row 1, column 4\\ntitle: d\\nline: (0, 1), (1, 2) in lightgrey\\nline: (0, 2), (1, 3) in lightgrey\\nline: (0, 3), (1, 4) in lightgrey\\nline: (0, 4), (1, 5) in lightgrey\\nline: (0, 4), (1, 5) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 4, row 1, column 1\ntitle: a\nline: (0, 1), (1, 2) in lightgrey\nline: (0, 2), (1, 3) in lightgrey\nline: (0, 3), (1, 4) in lightgrey\nline: (0, 4), (1, 5) in lightgrey\nline: (0, 1), (1, 2) in tab:orange\n--- chart 2 of 4, row 1, column 2\ntitle: b\nline: (0, 1), (1, 2) in lightgrey\nline: (0, 2), (1, 3) in lightgrey\nline: (0, 3), (1, 4) in lightgrey\nline: (0, 4), (1, 5) in lightgrey\nline: (0, 2), (1, 3) in tab:orange\nshares its y axis with another chart\n--- chart 3 of 4, row 1, column 3\ntitle: c\nline: (0, 1), (1, 2) in lightgrey\nline: (0, 2), (1, 3) in lightgrey\nline: (0, 3), (1, 4) in lightgrey\nline: (0, 4), (1, 5) in lightgrey\nline: (0, 3), (1, 4) in tab:orange\nshares its y axis with another chart\n--- chart 4 of 4, row 1, column 4\ntitle: d\nline: (0, 1), (1, 2) in lightgrey\nline: (0, 2), (1, 3) in lightgrey\nline: (0, 3), (1, 4) in lightgrey\nline: (0, 4), (1, 5) in lightgrey\nline: (0, 4), (1, 5) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [0, 1], {\"a\": [1, 2], \"b\": [2, 3], \"c\": [3, 4], \"d\": [4, 5]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: tea\\nline: (5, 7), (10, 6), (15, 5) in lightgrey\\nline: (5, 1), (10, 2), (15, 4) in lightgrey\\nline: (5, 7), (10, 6), (15, 5) in tab:orange\\n--- chart 2 of 2, row 1, column 2\\ntitle: coffee\\nline: (5, 7), (10, 6), (15, 5) in lightgrey\\nline: (5, 1), (10, 2), (15, 4) in lightgrey\\nline: (5, 1), (10, 2), (15, 4) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: tea\nline: (5, 7), (10, 6), (15, 5) in lightgrey\nline: (5, 1), (10, 2), (15, 4) in lightgrey\nline: (5, 7), (10, 6), (15, 5) in tab:orange\n--- chart 2 of 2, row 1, column 2\ntitle: coffee\nline: (5, 7), (10, 6), (15, 5) in lightgrey\nline: (5, 1), (10, 2), (15, 4) in lightgrey\nline: (5, 1), (10, 2), (15, 4) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [5, 10, 15], {\"tea\": [7, 6, 5], \"coffee\": [1, 2, 4]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: p\\nline: (1, 9), (2, 9) in lightgrey\\nline: (1, 0), (2, 9) in lightgrey\\nline: (1, 9), (2, 9) in tab:orange\\n--- chart 2 of 2, row 1, column 2\\ntitle: q\\nline: (1, 9), (2, 9) in lightgrey\\nline: (1, 0), (2, 9) in lightgrey\\nline: (1, 0), (2, 9) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: p\nline: (1, 9), (2, 9) in lightgrey\nline: (1, 0), (2, 9) in lightgrey\nline: (1, 9), (2, 9) in tab:orange\n--- chart 2 of 2, row 1, column 2\ntitle: q\nline: (1, 9), (2, 9) in lightgrey\nline: (1, 0), (2, 9) in lightgrey\nline: (1, 0), (2, 9) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2], {\"p\": [9, 9], \"q\": [0, 9]})"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: one\\nline: (2, 1), (4, 1), (6, 1) in lightgrey\\nline: (2, 2), (4, 2), (6, 2) in lightgrey\\nline: (2, 3), (4, 3), (6, 3) in lightgrey\\nline: (2, 1), (4, 1), (6, 1) in tab:orange\\n--- chart 2 of 3, row 1, column 2\\ntitle: two\\nline: (2, 1), (4, 1), (6, 1) in lightgrey\\nline: (2, 2), (4, 2), (6, 2) in lightgrey\\nline: (2, 3), (4, 3), (6, 3) in lightgrey\\nline: (2, 2), (4, 2), (6, 2) in tab:orange\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: three\\nline: (2, 1), (4, 1), (6, 1) in lightgrey\\nline: (2, 2), (4, 2), (6, 2) in lightgrey\\nline: (2, 3), (4, 3), (6, 3) in lightgrey\\nline: (2, 3), (4, 3), (6, 3) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: one\nline: (2, 1), (4, 1), (6, 1) in lightgrey\nline: (2, 2), (4, 2), (6, 2) in lightgrey\nline: (2, 3), (4, 3), (6, 3) in lightgrey\nline: (2, 1), (4, 1), (6, 1) in tab:orange\n--- chart 2 of 3, row 1, column 2\ntitle: two\nline: (2, 1), (4, 1), (6, 1) in lightgrey\nline: (2, 2), (4, 2), (6, 2) in lightgrey\nline: (2, 3), (4, 3), (6, 3) in lightgrey\nline: (2, 2), (4, 2), (6, 2) in tab:orange\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: three\nline: (2, 1), (4, 1), (6, 1) in lightgrey\nline: (2, 2), (4, 2), (6, 2) in lightgrey\nline: (2, 3), (4, 3), (6, 3) in lightgrey\nline: (2, 3), (4, 3), (6, 3) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [2, 4, 6], {\"one\": [1, 1, 1], \"two\": [2, 2, 2], \"three\": [3, 3, 3]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: up\\nline: (1, 1), (3, 8) in lightgrey\\nline: (1, 8), (3, 1) in lightgrey\\nline: (1, 1), (3, 8) in tab:orange\\n--- chart 2 of 2, row 1, column 2\\ntitle: down\\nline: (1, 1), (3, 8) in lightgrey\\nline: (1, 8), (3, 1) in lightgrey\\nline: (1, 8), (3, 1) in tab:orange\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: up\nline: (1, 1), (3, 8) in lightgrey\nline: (1, 8), (3, 1) in lightgrey\nline: (1, 1), (3, 8) in tab:orange\n--- chart 2 of 2, row 1, column 2\ntitle: down\nline: (1, 1), (3, 8) in lightgrey\nline: (1, 8), (3, 1) in lightgrey\nline: (1, 8), (3, 1) in tab:orange\nshares its y axis with another chart",
   "input": "draw(fig, [1, 3], {\"up\": [1, 8], \"down\": [8, 1]})"
  }
 ],
 "mxCouncil": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (7.5, 12), (7.6, 13), (7.8, 11), (9, 3), (7.5, 2), (7.7, 3), (7.9, 2.5), (9.1, 3.5)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 3 to 13\\nshaded area: x from 1.75 to 2.25, y from 2 to 3.5\\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 3.5) to (2.125, 3.5)\\nshort lines: (0.875, 3) to (1.125, 3); (1.875, 2) to (2.125, 2)\\nshort lines: (1, 3) to (1, 13); (2, 2) to (2, 3.5)\\nshort lines: (0.875, 11.5) to (1.125, 11.5); (1.875, 2.75) to (2.125, 2.75)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0.75, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (7.5, 12), (7.6, 13), (7.8, 11), (9, 3), (7.5, 2), (7.7, 3), (7.9, 2.5), (9.1, 3.5)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 3 to 13\nshaded area: x from 1.75 to 2.25, y from 2 to 3.5\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 3.5) to (2.125, 3.5)\nshort lines: (0.875, 3) to (1.125, 3); (1.875, 2) to (2.125, 2)\nshort lines: (1, 3) to (1, 13); (2, 2) to (2, 3.5)\nshort lines: (0.875, 11.5) to (1.125, 11.5); (1.875, 2.75) to (2.125, 2.75)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0.75, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0   7.5     12.0        1\n1   7.6     13.0        1\n2   7.8     11.0        1\n3   9.0      3.0        1\n4   7.5      2.0        2\n5   7.7      3.0        2\n6   7.9      2.5        2\n7   9.1      3.5        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (7, 11), (8, 9), (7, 1), (8, 2)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 9 to 11\\nshaded area: x from 1.75 to 2.25, y from 1 to 2\\nshort lines: (0.875, 11) to (1.125, 11); (1.875, 2) to (2.125, 2)\\nshort lines: (0.875, 9) to (1.125, 9); (1.875, 1) to (2.125, 1)\\nshort lines: (1, 9) to (1, 11); (2, 1) to (2, 2)\\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 1.5) to (2.125, 1.5)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0.5, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (7, 11), (8, 9), (7, 1), (8, 2)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 9 to 11\nshaded area: x from 1.75 to 2.25, y from 1 to 2\nshort lines: (0.875, 11) to (1.125, 11); (1.875, 2) to (2.125, 2)\nshort lines: (0.875, 9) to (1.125, 9); (1.875, 1) to (2.125, 1)\nshort lines: (1, 9) to (1, 11); (2, 1) to (2, 2)\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 1.5) to (2.125, 1.5)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0.5, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     7       11        1\n1     8        9        1\n2     7        1        2\n3     8        2        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (5, 1), (6, 2), (5, 12), (6, 14)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 1 to 2\\nshaded area: x from 1.75 to 2.25, y from 12 to 14\\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 14) to (2.125, 14)\\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 12) to (2.125, 12)\\nshort lines: (1, 1) to (1, 2); (2, 12) to (2, 14)\\nshort lines: (0.875, 1.5) to (1.125, 1.5); (1.875, 13) to (2.125, 13)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0, 2 helpers = 1\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (5, 1), (6, 2), (5, 12), (6, 14)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 1 to 2\nshaded area: x from 1.75 to 2.25, y from 12 to 14\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 14) to (2.125, 14)\nshort lines: (0.875, 1) to (1.125, 1); (1.875, 12) to (2.125, 12)\nshort lines: (1, 1) to (1, 2); (2, 12) to (2, 14)\nshort lines: (0.875, 1.5) to (1.125, 1.5); (1.875, 13) to (2.125, 13)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0, 2 helpers = 1\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     5        1        1\n1     6        2        1\n2     5       12        2\n3     6       14        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (7, 10), (8, 12), (9, 14), (7, 10), (8, 4)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 10 to 14\\nshaded area: x from 1.75 to 2.25, y from 4 to 10\\nshort lines: (0.875, 14) to (1.125, 14); (1.875, 10) to (2.125, 10)\\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 4) to (2.125, 4)\\nshort lines: (1, 10) to (1, 14); (2, 4) to (2, 10)\\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 7) to (2.125, 7)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0.6667, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (7, 10), (8, 12), (9, 14), (7, 10), (8, 4)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 10 to 14\nshaded area: x from 1.75 to 2.25, y from 4 to 10\nshort lines: (0.875, 14) to (1.125, 14); (1.875, 10) to (2.125, 10)\nshort lines: (0.875, 10) to (1.125, 10); (1.875, 4) to (2.125, 4)\nshort lines: (1, 10) to (1, 14); (2, 4) to (2, 10)\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 7) to (2.125, 7)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0.6667, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     7       10        1\n1     8       12        1\n2     9       14        1\n3     7       10        2\n4     8        4        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (6, 3), (7, 4), (6, 15), (7, 20)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 15 to 20\\nshaded area: x from 1.75 to 2.25, y from 3 to 4\\nshort lines: (0.875, 20) to (1.125, 20); (1.875, 4) to (2.125, 4)\\nshort lines: (0.875, 15) to (1.125, 15); (1.875, 3) to (2.125, 3)\\nshort lines: (1, 15) to (1, 20); (2, 3) to (2, 4)\\nshort lines: (0.875, 17.5) to (1.125, 17.5); (1.875, 3.5) to (2.125, 3.5)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 1, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (6, 3), (7, 4), (6, 15), (7, 20)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 15 to 20\nshaded area: x from 1.75 to 2.25, y from 3 to 4\nshort lines: (0.875, 20) to (1.125, 20); (1.875, 4) to (2.125, 4)\nshort lines: (0.875, 15) to (1.125, 15); (1.875, 3) to (2.125, 3)\nshort lines: (1, 15) to (1, 20); (2, 3) to (2, 4)\nshort lines: (0.875, 17.5) to (1.125, 17.5); (1.875, 3.5) to (2.125, 3.5)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 1, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     6        3        2\n1     7        4        2\n2     6       15        1\n3     7       20        1"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (5, 2), (6, 3), (7, 11), (8, 12), (5, 11), (6, 2)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 2 to 12\\nshaded area: x from 1.75 to 2.25, y from 2 to 11\\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 11) to (2.125, 11)\\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 2) to (2.125, 2)\\nshort lines: (1, 2) to (1, 12); (2, 2) to (2, 11)\\nshort lines: (0.875, 7) to (1.125, 7); (1.875, 6.5) to (2.125, 6.5)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0.5, 2 helpers = 0.5\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (5, 2), (6, 3), (7, 11), (8, 12), (5, 11), (6, 2)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 2 to 12\nshaded area: x from 1.75 to 2.25, y from 2 to 11\nshort lines: (0.875, 12) to (1.125, 12); (1.875, 11) to (2.125, 11)\nshort lines: (0.875, 2) to (1.125, 2); (1.875, 2) to (2.125, 2)\nshort lines: (1, 2) to (1, 12); (2, 2) to (2, 11)\nshort lines: (0.875, 7) to (1.125, 7); (1.875, 6.5) to (2.125, 6.5)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0.5, 2 helpers = 0.5\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     5        2        1\n1     6        3        1\n2     7       11        1\n3     8       12        1\n4     5       11        2\n5     6        2        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (7.5, 13), (7.6, 14), (7.5, 3), (7.6, 4), (7.7, 5)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 13 to 14\\nshaded area: x from 1.75 to 2.25, y from 3 to 5\\nshort lines: (0.875, 14) to (1.125, 14); (1.875, 5) to (2.125, 5)\\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 3) to (2.125, 3)\\nshort lines: (1, 13) to (1, 14); (2, 3) to (2, 5)\\nshort lines: (0.875, 13.5) to (1.125, 13.5); (1.875, 4) to (2.125, 4)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 1, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (7.5, 13), (7.6, 14), (7.5, 3), (7.6, 4), (7.7, 5)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 13 to 14\nshaded area: x from 1.75 to 2.25, y from 3 to 5\nshort lines: (0.875, 14) to (1.125, 14); (1.875, 5) to (2.125, 5)\nshort lines: (0.875, 13) to (1.125, 13); (1.875, 3) to (2.125, 3)\nshort lines: (1, 13) to (1, 14); (2, 3) to (2, 5)\nshort lines: (0.875, 13.5) to (1.125, 13.5); (1.875, 4) to (2.125, 4)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 1, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0   7.5       13        1\n1   7.6       14        1\n2   7.5        3        2\n3   7.6        4        2\n4   7.7        5        2"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1 to 2\\ntitle: Every customer\\ny label: Minutes\\ndots: (9, 8), (10, 9), (9, 7), (10, 6)\\n--- chart 2 of 3, row 2, column 1\\ny label: Minutes\\nshaded area: x from 0.75 to 1.25, y from 8 to 9\\nshaded area: x from 1.75 to 2.25, y from 6 to 7\\nshort lines: (0.875, 9) to (1.125, 9); (1.875, 7) to (2.125, 7)\\nshort lines: (0.875, 8) to (1.125, 8); (1.875, 6) to (2.125, 6)\\nshort lines: (1, 8) to (1, 9); (2, 6) to (2, 7)\\nshort lines: (0.875, 8.5) to (1.125, 8.5); (1.875, 6.5) to (2.125, 6.5)\\nnames on the x axis: 1 helper at 1, 2 helpers at 2\\n--- chart 3 of 3, row 2, column 2\\ntitle: Over 10 minutes\\nbars: 1 helper = 0, 2 helpers = 0\\ny axis: from 0 to 1')",
   "show": "--- chart 1 of 3, row 1, column 1 to 2\ntitle: Every customer\ny label: Minutes\ndots: (9, 8), (10, 9), (9, 7), (10, 6)\n--- chart 2 of 3, row 2, column 1\ny label: Minutes\nshaded area: x from 0.75 to 1.25, y from 8 to 9\nshaded area: x from 1.75 to 2.25, y from 6 to 7\nshort lines: (0.875, 9) to (1.125, 9); (1.875, 7) to (2.125, 7)\nshort lines: (0.875, 8) to (1.125, 8); (1.875, 6) to (2.125, 6)\nshort lines: (1, 8) to (1, 9); (2, 6) to (2, 7)\nshort lines: (0.875, 8.5) to (1.125, 8.5); (1.875, 6.5) to (2.125, 6.5)\nnames on the x axis: 1 helper at 1, 2 helpers at 2\n--- chart 3 of 3, row 2, column 2\ntitle: Over 10 minutes\nbars: 1 helper = 0, 2 helpers = 0\ny axis: from 0 to 1",
   "input": "draw(fig, table)\n\ntable:\n   time  minutes  helpers\n0     9        8        1\n1    10        9        1\n2     9        7        2\n3    10        6        2"
  }
 ],
 "myLollipop": [
  {
   "want": "Chart('markers: (Station, 60), (Market, 45), (Park, 30), (Harbor, 38)\\nshort lines: (Station, 0) to (Station, 60); (Market, 0) to (Market, 45); (Park, 0) to (Park, 30); (Harbor, 0) to (Harbor, 38)')",
   "show": "markers: (Station, 60), (Market, 45), (Park, 30), (Harbor, 38)\nshort lines: (Station, 0) to (Station, 60); (Market, 0) to (Market, 45); (Park, 0) to (Park, 30); (Harbor, 0) to (Harbor, 38)",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\", \"Harbor\"], [60, 45, 30, 38])"
  },
  {
   "want": "Chart('markers: (a, 1), (b, 2)\\nshort lines: (a, 0) to (a, 1); (b, 0) to (b, 2)')",
   "show": "markers: (a, 1), (b, 2)\nshort lines: (a, 0) to (a, 1); (b, 0) to (b, 2)",
   "input": "draw(ax, [\"a\", \"b\"], [1, 2])"
  },
  {
   "want": "Chart('markers: (x, 7)\\nshort lines: (x, 0) to (x, 7)')",
   "show": "markers: (x, 7)\nshort lines: (x, 0) to (x, 7)",
   "input": "draw(ax, [\"x\"], [7])"
  },
  {
   "want": "Chart('markers: (A, 3), (B, -2), (C, 4)\\nshort lines: (A, 0) to (A, 3); (B, 0) to (B, -2); (C, 0) to (C, 4)')",
   "show": "markers: (A, 3), (B, -2), (C, 4)\nshort lines: (A, 0) to (A, 3); (B, 0) to (B, -2); (C, 0) to (C, 4)",
   "input": "draw(ax, [\"A\", \"B\", \"C\"], [3, -2, 4])"
  },
  {
   "want": "Chart('markers: (tea, 12), (chai, 9)\\nshort lines: (tea, 0) to (tea, 12); (chai, 0) to (chai, 9)')",
   "show": "markers: (tea, 12), (chai, 9)\nshort lines: (tea, 0) to (tea, 12); (chai, 0) to (chai, 9)",
   "input": "draw(ax, [\"tea\", \"chai\"], [12, 9])"
  },
  {
   "want": "Chart('markers: (p, 5), (q, 5), (r, 5)\\nshort lines: (p, 0) to (p, 5); (q, 0) to (q, 5); (r, 0) to (r, 5)')",
   "show": "markers: (p, 5), (q, 5), (r, 5)\nshort lines: (p, 0) to (p, 5); (q, 0) to (q, 5); (r, 0) to (r, 5)",
   "input": "draw(ax, [\"p\", \"q\", \"r\"], [5, 5, 5])"
  },
  {
   "want": "Chart('markers: (Mon, 8), (Tue, 0), (Wed, 6)\\nshort lines: (Mon, 0) to (Mon, 8); (Tue, 0) to (Tue, 0); (Wed, 0) to (Wed, 6)')",
   "show": "markers: (Mon, 8), (Tue, 0), (Wed, 6)\nshort lines: (Mon, 0) to (Mon, 8); (Tue, 0) to (Tue, 0); (Wed, 0) to (Wed, 6)",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [8, 0, 6])"
  },
  {
   "want": "Chart('markers: (one, 0.5), (two, 1.5)\\nshort lines: (one, 0) to (one, 0.5); (two, 0) to (two, 1.5)')",
   "show": "markers: (one, 0.5), (two, 1.5)\nshort lines: (one, 0) to (one, 0.5); (two, 0) to (two, 1.5)",
   "input": "draw(ax, [\"one\", \"two\"], [0.5, 1.5])"
  }
 ],
 "mySlope": [
  {
   "want": "Chart('line with markers: (0, 40), (1, 60)\\nline with markers: (0, 45), (1, 47)\\nline with markers: (0, 30), (1, 28)\\ntext \"Station\" at (1.05, 60)\\ntext \"Market\" at (1.05, 47)\\ntext \"Park\" at (1.05, 28)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 40), (1, 60)\nline with markers: (0, 45), (1, 47)\nline with markers: (0, 30), (1, 28)\ntext \"Station\" at (1.05, 60)\ntext \"Market\" at (1.05, 47)\ntext \"Park\" at (1.05, 28)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [40, 45, 30], [60, 47, 28])"
  },
  {
   "want": "Chart('line with markers: (0, 1), (1, 2)\\ntext \"a\" at (1.05, 2)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 1), (1, 2)\ntext \"a\" at (1.05, 2)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"a\"], [1], [2])"
  },
  {
   "want": "Chart('line with markers: (0, 5), (1, 1)\\nline with markers: (0, 1), (1, 5)\\ntext \"a\" at (1.05, 1)\\ntext \"b\" at (1.05, 5)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 5), (1, 1)\nline with markers: (0, 1), (1, 5)\ntext \"a\" at (1.05, 1)\ntext \"b\" at (1.05, 5)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"a\", \"b\"], [5, 1], [1, 5])"
  },
  {
   "want": "Chart('line with markers: (0, 1), (1, 1)\\nline with markers: (0, 2), (1, 2)\\nline with markers: (0, 3), (1, 3)\\ntext \"x\" at (1.05, 1)\\ntext \"y\" at (1.05, 2)\\ntext \"z\" at (1.05, 3)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 1), (1, 1)\nline with markers: (0, 2), (1, 2)\nline with markers: (0, 3), (1, 3)\ntext \"x\" at (1.05, 1)\ntext \"y\" at (1.05, 2)\ntext \"z\" at (1.05, 3)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [1, 2, 3], [1, 2, 3])"
  },
  {
   "want": "Chart('line with markers: (0, 112), (1, 90)\\nline with markers: (0, 14), (1, 61)\\ntext \"tea\" at (1.05, 90)\\ntext \"coffee\" at (1.05, 61)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 112), (1, 90)\nline with markers: (0, 14), (1, 61)\ntext \"tea\" at (1.05, 90)\ntext \"coffee\" at (1.05, 61)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"tea\", \"coffee\"], [112, 14], [90, 61])"
  },
  {
   "want": "Chart('line with markers: (0, 0), (1, 10)\\nline with markers: (0, 10), (1, 0)\\ntext \"p\" at (1.05, 10)\\ntext \"q\" at (1.05, 0)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 0), (1, 10)\nline with markers: (0, 10), (1, 0)\ntext \"p\" at (1.05, 10)\ntext \"q\" at (1.05, 0)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"p\", \"q\"], [0, 10], [10, 0])"
  },
  {
   "want": "Chart('line with markers: (0, 38), (1, 41.5)\\ntext \"Harbor\" at (1.05, 41.5)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, 38), (1, 41.5)\ntext \"Harbor\" at (1.05, 41.5)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"Harbor\"], [38], [41.5])"
  },
  {
   "want": "Chart('line with markers: (0, -1), (1, 1)\\nline with markers: (0, 1), (1, -1)\\ntext \"m\" at (1.05, 1)\\ntext \"n\" at (1.05, -1)\\nnames on the x axis: Before, After')",
   "show": "line with markers: (0, -1), (1, 1)\nline with markers: (0, 1), (1, -1)\ntext \"m\" at (1.05, 1)\ntext \"n\" at (1.05, -1)\nnames on the x axis: Before, After",
   "input": "draw(ax, [\"m\", \"n\"], [-1, 1], [1, -1])"
  }
 ],
 "myDumbbell": [
  {
   "want": "Chart('short lines: (2.1, Station) to (13, Station); (2.5, Market) to (6, Market); (1.8, Park) to (4, Park)\\ndots: (2.1, Station), (2.5, Market), (1.8, Park) in tab:blue\\ndots: (13, Station), (6, Market), (4, Park) in tab:orange')",
   "show": "short lines: (2.1, Station) to (13, Station); (2.5, Market) to (6, Market); (1.8, Park) to (4, Park)\ndots: (2.1, Station), (2.5, Market), (1.8, Park) in tab:blue\ndots: (13, Station), (6, Market), (4, Park) in tab:orange",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [2.1, 2.5, 1.8], [13, 6, 4])"
  },
  {
   "want": "Chart('short lines: (1, a) to (2, a)\\ndots: (1, a) in tab:blue\\ndots: (2, a) in tab:orange')",
   "show": "short lines: (1, a) to (2, a)\ndots: (1, a) in tab:blue\ndots: (2, a) in tab:orange",
   "input": "draw(ax, [\"a\"], [1], [2])"
  },
  {
   "want": "Chart('short lines: (1, a) to (3, a); (2, b) to (5, b)\\ndots: (1, a), (2, b) in tab:blue\\ndots: (3, a), (5, b) in tab:orange')",
   "show": "short lines: (1, a) to (3, a); (2, b) to (5, b)\ndots: (1, a), (2, b) in tab:blue\ndots: (3, a), (5, b) in tab:orange",
   "input": "draw(ax, [\"a\", \"b\"], [1, 2], [3, 5])"
  },
  {
   "want": "Chart('short lines: (0, x) to (1, x); (0, y) to (2, y); (0, z) to (3, z)\\ndots: (0, x), (0, y), (0, z) in tab:blue\\ndots: (1, x), (2, y), (3, z) in tab:orange')",
   "show": "short lines: (0, x) to (1, x); (0, y) to (2, y); (0, z) to (3, z)\ndots: (0, x), (0, y), (0, z) in tab:blue\ndots: (1, x), (2, y), (3, z) in tab:orange",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [0, 0, 0], [1, 2, 3])"
  },
  {
   "want": "Chart('short lines: (15, tea) to (20, tea); (20, coffee) to (30, coffee)\\ndots: (15, tea), (20, coffee) in tab:blue\\ndots: (20, tea), (30, coffee) in tab:orange')",
   "show": "short lines: (15, tea) to (20, tea); (20, coffee) to (30, coffee)\ndots: (15, tea), (20, coffee) in tab:blue\ndots: (20, tea), (30, coffee) in tab:orange",
   "input": "draw(ax, [\"tea\", \"coffee\"], [15, 20], [20, 30])"
  },
  {
   "want": "Chart('short lines: (-5, p) to (5, p); (-3, q) to (3, q)\\ndots: (-5, p), (-3, q) in tab:blue\\ndots: (5, p), (3, q) in tab:orange')",
   "show": "short lines: (-5, p) to (5, p); (-3, q) to (3, q)\ndots: (-5, p), (-3, q) in tab:blue\ndots: (5, p), (3, q) in tab:orange",
   "input": "draw(ax, [\"p\", \"q\"], [-5, -3], [5, 3])"
  },
  {
   "want": "Chart('short lines: (8, Mon) to (9, Mon); (7, Tue) to (9, Tue)\\ndots: (8, Mon), (7, Tue) in tab:blue\\ndots: (9, Mon), (9, Tue) in tab:orange')",
   "show": "short lines: (8, Mon) to (9, Mon); (7, Tue) to (9, Tue)\ndots: (8, Mon), (7, Tue) in tab:blue\ndots: (9, Mon), (9, Tue) in tab:orange",
   "input": "draw(ax, [\"Mon\", \"Tue\"], [8, 7], [9, 9])"
  },
  {
   "want": "Chart('short lines: (4, one) to (7, one); (5, two) to (7, two); (6, three) to (7, three)\\ndots: (4, one), (5, two), (6, three) in tab:blue\\ndots: (7, one), (7, two), (7, three) in tab:orange')",
   "show": "short lines: (4, one) to (7, one); (5, two) to (7, two); (6, three) to (7, three)\ndots: (4, one), (5, two), (6, three) in tab:blue\ndots: (7, one), (7, two), (7, three) in tab:orange",
   "input": "draw(ax, [\"one\", \"two\", \"three\"], [4, 5, 6], [7, 7, 7])"
  }
 ],
 "myPrice": [
  {
   "want": "Chart('y label: Rupees\\nline in steps: (1, 15), (9, 18), (17, 20), (28, 20)')",
   "show": "y label: Rupees\nline in steps: (1, 15), (9, 18), (17, 20), (28, 20)",
   "input": "draw(ax, [1, 9, 17], [15, 18, 20], 28)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (1, 10), (5, 10)')",
   "show": "y label: Rupees\nline in steps: (1, 10), (5, 10)",
   "input": "draw(ax, [1], [10], 5)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (1, 10), (2, 12), (3, 12)')",
   "show": "y label: Rupees\nline in steps: (1, 10), (2, 12), (3, 12)",
   "input": "draw(ax, [1, 2], [10, 12], 3)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (0, 3), (5, 9), (6, 3), (10, 3)')",
   "show": "y label: Rupees\nline in steps: (0, 3), (5, 9), (6, 3), (10, 3)",
   "input": "draw(ax, [0, 5, 6], [3, 9, 3], 10)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (10, 100), (20, 90), (30, 90)')",
   "show": "y label: Rupees\nline in steps: (10, 100), (20, 90), (30, 90)",
   "input": "draw(ax, [10, 20], [100, 90], 30)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (1, 1), (3, 2), (5, 3), (7, 4), (9, 4)')",
   "show": "y label: Rupees\nline in steps: (1, 1), (3, 2), (5, 3), (7, 4), (9, 4)",
   "input": "draw(ax, [1, 3, 5, 7], [1, 2, 3, 4], 9)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (2, 7), (4, 7), (6, 7)')",
   "show": "y label: Rupees\nline in steps: (2, 7), (4, 7), (6, 7)",
   "input": "draw(ax, [2, 4], [7, 7], 6)"
  },
  {
   "want": "Chart('y label: Rupees\\nline in steps: (0, 0.5), (100, 1.5), (150, 1.5)')",
   "show": "y label: Rupees\nline in steps: (0, 0.5), (100, 1.5), (150, 1.5)",
   "input": "draw(ax, [0, 100], [0.5, 1.5], 150)"
  }
 ],
 "myLayers": [
  {
   "want": "Chart('shaded area \"Hot\": x from 1 to 4, y from 0 to 40\\nshaded area \"Iced\": x from 1 to 4, y from 30 to 52\\nlegend: Hot, Iced')",
   "show": "shaded area \"Hot\": x from 1 to 4, y from 0 to 40\nshaded area \"Iced\": x from 1 to 4, y from 30 to 52\nlegend: Hot, Iced",
   "input": "draw(ax, [1, 2, 3, 4], {\"Hot\": [40, 38, 35, 30], \"Iced\": [5, 9, 15, 22]})"
  },
  {
   "want": "Chart('shaded area \"a\": x from 1 to 2, y from 0 to 2\\nlegend: a')",
   "show": "shaded area \"a\": x from 1 to 2, y from 0 to 2\nlegend: a",
   "input": "draw(ax, [1, 2], {\"a\": [1, 2]})"
  },
  {
   "want": "Chart('shaded area \"a\": x from 1 to 2, y from 0 to 2\\nshaded area \"b\": x from 1 to 2, y from 1 to 6\\nlegend: a, b')",
   "show": "shaded area \"a\": x from 1 to 2, y from 0 to 2\nshaded area \"b\": x from 1 to 2, y from 1 to 6\nlegend: a, b",
   "input": "draw(ax, [1, 2], {\"a\": [1, 2], \"b\": [3, 4]})"
  },
  {
   "want": "Chart('shaded area \"x\": x from 1 to 3, y from 0 to 1\\nshaded area \"y\": x from 1 to 3, y from 0 to 2\\nshaded area \"z\": x from 1 to 3, y from 1 to 3\\nlegend: x, y, z')",
   "show": "shaded area \"x\": x from 1 to 3, y from 0 to 1\nshaded area \"y\": x from 1 to 3, y from 0 to 2\nshaded area \"z\": x from 1 to 3, y from 1 to 3\nlegend: x, y, z",
   "input": "draw(ax, [1, 2, 3], {\"x\": [0, 1, 0], \"y\": [1, 1, 1], \"z\": [2, 0, 2]})"
  },
  {
   "want": "Chart('shaded area \"tea\": x from 0 to 10, y from 0 to 60\\nshaded area \"coffee\": x from 0 to 10, y from 50 to 70\\nlegend: tea, coffee')",
   "show": "shaded area \"tea\": x from 0 to 10, y from 0 to 60\nshaded area \"coffee\": x from 0 to 10, y from 50 to 70\nlegend: tea, coffee",
   "input": "draw(ax, [0, 10], {\"tea\": [50, 60], \"coffee\": [20, 10]})"
  },
  {
   "want": "Chart('shaded area \"p\": x from 5 to 7, y from 0 to 3\\nshaded area \"q\": x from 5 to 7, y from 3 to 6\\nlegend: p, q')",
   "show": "shaded area \"p\": x from 5 to 7, y from 0 to 3\nshaded area \"q\": x from 5 to 7, y from 3 to 6\nlegend: p, q",
   "input": "draw(ax, [5, 6, 7], {\"p\": [3, 3, 3], \"q\": [1, 2, 3]})"
  },
  {
   "want": "Chart('shaded area \"one\": x from 1 to 3, y from 0 to 9\\nlegend: one')",
   "show": "shaded area \"one\": x from 1 to 3, y from 0 to 9\nlegend: one",
   "input": "draw(ax, [1, 2, 3], {\"one\": [9, 8, 7]})"
  },
  {
   "want": "Chart('shaded area \"m\": x from 2 to 4, y from 0 to 5\\nshaded area \"n\": x from 2 to 4, y from 5 to 10\\nshaded area \"o\": x from 2 to 4, y from 5 to 10\\nlegend: m, n, o')",
   "show": "shaded area \"m\": x from 2 to 4, y from 0 to 5\nshaded area \"n\": x from 2 to 4, y from 5 to 10\nshaded area \"o\": x from 2 to 4, y from 5 to 10\nlegend: m, n, o",
   "input": "draw(ax, [2, 4], {\"m\": [5, 5], \"n\": [0, 5], \"o\": [5, 0]})"
  }
 ],
 "myPlan": [
  {
   "want": "Chart('x label: Hour\\nbars to the right: Asha = 4 on top of 5, Ravi = 0.5 on top of 7.5, Meera = 3 on top of 8\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: Asha = 4 on top of 5, Ravi = 0.5 on top of 7.5, Meera = 3 on top of 8\ny axis: turned around",
   "input": "draw(ax, [\"Asha\", \"Ravi\", \"Meera\"], [5, 7.5, 8], [9, 8, 11])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: A = 1 on top of 1\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: A = 1 on top of 1\ny axis: turned around",
   "input": "draw(ax, [\"A\"], [1], [2])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: A = 2 on top of 1, B = 4 on top of 2\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: A = 2 on top of 1, B = 4 on top of 2\ny axis: turned around",
   "input": "draw(ax, [\"A\", \"B\"], [1, 2], [3, 6])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: x = 2 on top of 10, y = 2 on top of 12, z = 2 on top of 14\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: x = 2 on top of 10, y = 2 on top of 12, z = 2 on top of 14\ny axis: turned around",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 12, 14], [12, 14, 16])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: Anil = 1 on top of 6, Bela = 6 on top of 6\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: Anil = 1 on top of 6, Bela = 6 on top of 6\ny axis: turned around",
   "input": "draw(ax, [\"Anil\", \"Bela\"], [6, 6], [7, 12])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: p = 1 on top of 9, q = 5 on top of 5\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: p = 1 on top of 9, q = 5 on top of 5\ny axis: turned around",
   "input": "draw(ax, [\"p\", \"q\"], [9, 5], [10, 10])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: early = 8 on top of 5, late = 8 on top of 13\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: early = 8 on top of 5, late = 8 on top of 13\ny axis: turned around",
   "input": "draw(ax, [\"early\", \"late\"], [5, 13], [13, 21])"
  },
  {
   "want": "Chart('x label: Hour\\nbars to the right: m = 3 on top of 1, n = 2 on top of 1, o = 1 on top of 1\\ny axis: turned around')",
   "show": "x label: Hour\nbars to the right: m = 3 on top of 1, n = 2 on top of 1, o = 1 on top of 1\ny axis: turned around",
   "input": "draw(ax, [\"m\", \"n\", \"o\"], [1, 1, 1], [4, 3, 2])"
  }
 ],
 "myHoliday": [
  {
   "want": "Chart('line: (1, 50), (2, 52), (3, 10), (4, 8), (5, 12), (6, 49), (7, 51) in tab:blue\\nupright band from 3 to 5 in lightgrey\\ntext \"Strike\" at (4, 52)')",
   "show": "line: (1, 50), (2, 52), (3, 10), (4, 8), (5, 12), (6, 49), (7, 51) in tab:blue\nupright band from 3 to 5 in lightgrey\ntext \"Strike\" at (4, 52)",
   "input": "draw(ax, [1, 2, 3, 4, 5, 6, 7], [50, 52, 10, 8, 12, 49, 51], 3, 5, \"Strike\")"
  },
  {
   "want": "Chart('line: (1, 3), (2, 4) in tab:blue\\nupright band from 1 to 2 in lightgrey\\ntext \"All\" at (1.5, 4)')",
   "show": "line: (1, 3), (2, 4) in tab:blue\nupright band from 1 to 2 in lightgrey\ntext \"All\" at (1.5, 4)",
   "input": "draw(ax, [1, 2], [3, 4], 1, 2, \"All\")"
  },
  {
   "want": "Chart('line: (1, 9), (2, 1), (3, 9) in tab:blue\\nupright band from 1.5 to 2.5 in lightgrey\\ntext \"Rain\" at (2, 9)')",
   "show": "line: (1, 9), (2, 1), (3, 9) in tab:blue\nupright band from 1.5 to 2.5 in lightgrey\ntext \"Rain\" at (2, 9)",
   "input": "draw(ax, [1, 2, 3], [9, 1, 9], 1.5, 2.5, \"Rain\")"
  },
  {
   "want": "Chart('line: (0, 5), (10, 5), (20, 0) in tab:blue\\nupright band from 10 to 20 in lightgrey\\ntext \"Closed\" at (15, 5)')",
   "show": "line: (0, 5), (10, 5), (20, 0) in tab:blue\nupright band from 10 to 20 in lightgrey\ntext \"Closed\" at (15, 5)",
   "input": "draw(ax, [0, 10, 20], [5, 5, 0], 10, 20, \"Closed\")"
  },
  {
   "want": "Chart('line: (1, 4), (2, 3), (3, 2), (4, 1) in tab:blue\\nupright band from 2 to 4 in lightgrey\\ntext \"Heat\" at (3, 4)')",
   "show": "line: (1, 4), (2, 3), (3, 2), (4, 1) in tab:blue\nupright band from 2 to 4 in lightgrey\ntext \"Heat\" at (3, 4)",
   "input": "draw(ax, [1, 2, 3, 4], [4, 3, 2, 1], 2, 4, \"Heat\")"
  },
  {
   "want": "Chart('line: (5, 1), (6, 8), (7, 1) in tab:blue\\nupright band from 5 to 6 in lightgrey\\ntext \"Festival\" at (5.5, 8)')",
   "show": "line: (5, 1), (6, 8), (7, 1) in tab:blue\nupright band from 5 to 6 in lightgrey\ntext \"Festival\" at (5.5, 8)",
   "input": "draw(ax, [5, 6, 7], [1, 8, 1], 5, 6, \"Festival\")"
  },
  {
   "want": "Chart('line: (1, 2), (3, 2), (5, 2) in tab:blue\\nupright band from 3 to 5 in lightgrey\\ntext \"Repairs\" at (4, 2)')",
   "show": "line: (1, 2), (3, 2), (5, 2) in tab:blue\nupright band from 3 to 5 in lightgrey\ntext \"Repairs\" at (4, 2)",
   "input": "draw(ax, [1, 3, 5], [2, 2, 2], 3, 5, \"Repairs\")"
  },
  {
   "want": "Chart('line: (2, 7), (4, 0), (6, 0), (8, 7) in tab:blue\\nupright band from 4 to 6 in lightgrey\\ntext \"Holiday\" at (5, 7)')",
   "show": "line: (2, 7), (4, 0), (6, 0), (8, 7) in tab:blue\nupright band from 4 to 6 in lightgrey\ntext \"Holiday\" at (5, 7)",
   "input": "draw(ax, [2, 4, 6, 8], [7, 0, 0, 7], 4, 6, \"Holiday\")"
  }
 ],
 "myCategories": [
  {
   "want": "Chart('line in steps \"Station\": (2, 0), (2, 0.1667), (3, 0.3333), (3, 0.5), (4, 0.6667), (11, 0.8333), (12, 1)\\nline in steps \"Market\": (3, 0), (3, 0.1667), (4, 0.3333), (4, 0.5), (5, 0.6667), (5, 0.8333), (6, 1)\\nlevel dotted line at 0.5\\nlegend: Station, Market')",
   "show": "line in steps \"Station\": (2, 0), (2, 0.1667), (3, 0.3333), (3, 0.5), (4, 0.6667), (11, 0.8333), (12, 1)\nline in steps \"Market\": (3, 0), (3, 0.1667), (4, 0.3333), (4, 0.5), (5, 0.6667), (5, 0.8333), (6, 1)\nlevel dotted line at 0.5\nlegend: Station, Market",
   "input": "draw(ax, {\"Station\": [2, 3, 3, 4, 11, 12], \"Market\": [3, 4, 4, 5, 5, 6]})"
  },
  {
   "want": "Chart('line in steps \"A\": (1, 0), (1, 0.5), (2, 1)\\nlevel dotted line at 0.5\\nlegend: A')",
   "show": "line in steps \"A\": (1, 0), (1, 0.5), (2, 1)\nlevel dotted line at 0.5\nlegend: A",
   "input": "draw(ax, {\"A\": [1, 2]})"
  },
  {
   "want": "Chart('line in steps \"A\": (1, 0), (1, 0.3333), (2, 0.6667), (3, 1)\\nline in steps \"B\": (2, 0), (2, 0.3333), (2, 0.6667), (5, 1)\\nlevel dotted line at 0.5\\nlegend: A, B')",
   "show": "line in steps \"A\": (1, 0), (1, 0.3333), (2, 0.6667), (3, 1)\nline in steps \"B\": (2, 0), (2, 0.3333), (2, 0.6667), (5, 1)\nlevel dotted line at 0.5\nlegend: A, B",
   "input": "draw(ax, {\"A\": [3, 1, 2], \"B\": [2, 2, 5]})"
  },
  {
   "want": "Chart('line in steps \"x\": (1, 0), (1, 1)\\nline in steps \"y\": (2, 0), (2, 1)\\nline in steps \"z\": (3, 0), (3, 1)\\nlevel dotted line at 0.5\\nlegend: x, y, z')",
   "show": "line in steps \"x\": (1, 0), (1, 1)\nline in steps \"y\": (2, 0), (2, 1)\nline in steps \"z\": (3, 0), (3, 1)\nlevel dotted line at 0.5\nlegend: x, y, z",
   "input": "draw(ax, {\"x\": [1], \"y\": [2], \"z\": [3]})"
  },
  {
   "want": "Chart('line in steps \"p\": (5, 0), (5, 0.25), (5, 0.5), (5, 0.75), (5, 1)\\nlevel dotted line at 0.5\\nlegend: p')",
   "show": "line in steps \"p\": (5, 0), (5, 0.25), (5, 0.5), (5, 0.75), (5, 1)\nlevel dotted line at 0.5\nlegend: p",
   "input": "draw(ax, {\"p\": [5, 5, 5, 5]})"
  },
  {
   "want": "Chart('line in steps \"before\": (10, 0), (10, 0.3333), (11, 0.6667), (12, 1)\\nline in steps \"after\": (2, 0), (2, 0.3333), (2, 0.6667), (3, 1)\\nlevel dotted line at 0.5\\nlegend: before, after')",
   "show": "line in steps \"before\": (10, 0), (10, 0.3333), (11, 0.6667), (12, 1)\nline in steps \"after\": (2, 0), (2, 0.3333), (2, 0.6667), (3, 1)\nlevel dotted line at 0.5\nlegend: before, after",
   "input": "draw(ax, {\"before\": [10, 12, 11], \"after\": [2, 3, 2]})"
  },
  {
   "want": "Chart('line in steps \"m\": (0, 0), (0, 0.5), (10, 1)\\nline in steps \"n\": (4, 0), (4, 0.5), (6, 1)\\nlevel dotted line at 0.5\\nlegend: m, n')",
   "show": "line in steps \"m\": (0, 0), (0, 0.5), (10, 1)\nline in steps \"n\": (4, 0), (4, 0.5), (6, 1)\nlevel dotted line at 0.5\nlegend: m, n",
   "input": "draw(ax, {\"m\": [0, 10], \"n\": [4, 6]})"
  },
  {
   "want": "Chart('line in steps \"one\": (1, 0), (1, 0.25), (3, 0.5), (7, 0.75), (9, 1)\\nlevel dotted line at 0.5\\nlegend: one')",
   "show": "line in steps \"one\": (1, 0), (1, 0.25), (3, 0.5), (7, 0.75), (9, 1)\nlevel dotted line at 0.5\nlegend: one",
   "input": "draw(ax, {\"one\": [7, 3, 9, 1]})"
  }
 ],
 "myPareto": [
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: Too slow = 48 in lightgrey, No change = 14 in lightgrey, Too hot = 9 in lightgrey, Too sweet = 4 in lightgrey\\ny axis: from 0 to 82.5\\n--- chart 2 of 2, on top of another chart\\nline with markers: (Too slow, 0.64), (No change, 0.8267), (Too hot, 0.9467), (Too sweet, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: Too slow = 48 in lightgrey, No change = 14 in lightgrey, Too hot = 9 in lightgrey, Too sweet = 4 in lightgrey\ny axis: from 0 to 82.5\n--- chart 2 of 2, on top of another chart\nline with markers: (Too slow, 0.64), (No change, 0.8267), (Too hot, 0.9467), (Too sweet, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"Too slow\", \"Too hot\", \"No change\", \"Too sweet\"], [48, 9, 14, 4])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: b = 3 in lightgrey, a = 1 in lightgrey\\ny axis: from 0 to 4.4\\n--- chart 2 of 2, on top of another chart\\nline with markers: (b, 0.75), (a, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: b = 3 in lightgrey, a = 1 in lightgrey\ny axis: from 0 to 4.4\n--- chart 2 of 2, on top of another chart\nline with markers: (b, 0.75), (a, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"a\", \"b\"], [1, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: a = 5 in lightgrey\\ny axis: from 0 to 5.5\\n--- chart 2 of 2, on top of another chart\\nline with markers: (a, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: a = 5 in lightgrey\ny axis: from 0 to 5.5\n--- chart 2 of 2, on top of another chart\nline with markers: (a, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"a\"], [5])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: z = 70 in lightgrey, y = 20 in lightgrey, x = 10 in lightgrey\\ny axis: from 0 to 110\\n--- chart 2 of 2, on top of another chart\\nline with markers: (z, 0.7), (y, 0.9), (x, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: z = 70 in lightgrey, y = 20 in lightgrey, x = 10 in lightgrey\ny axis: from 0 to 110\n--- chart 2 of 2, on top of another chart\nline with markers: (z, 0.7), (y, 0.9), (x, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 20, 70])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: p = 5 in lightgrey, q = 4 in lightgrey, r = 1 in lightgrey\\ny axis: from 0 to 11\\n--- chart 2 of 2, on top of another chart\\nline with markers: (p, 0.5), (q, 0.9), (r, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: p = 5 in lightgrey, q = 4 in lightgrey, r = 1 in lightgrey\ny axis: from 0 to 11\n--- chart 2 of 2, on top of another chart\nline with markers: (p, 0.5), (q, 0.9), (r, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"p\", \"q\", \"r\"], [5, 4, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: cold = 30 in lightgrey, wrong = 8 in lightgrey, late = 2 in lightgrey\\ny axis: from 0 to 44\\n--- chart 2 of 2, on top of another chart\\nline with markers: (cold, 0.75), (wrong, 0.95), (late, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: cold = 30 in lightgrey, wrong = 8 in lightgrey, late = 2 in lightgrey\ny axis: from 0 to 44\n--- chart 2 of 2, on top of another chart\nline with markers: (cold, 0.75), (wrong, 0.95), (late, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"late\", \"cold\", \"wrong\"], [2, 30, 8])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: m = 99 in lightgrey, n = 1 in lightgrey\\ny axis: from 0 to 110\\n--- chart 2 of 2, on top of another chart\\nline with markers: (m, 0.99), (n, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: m = 99 in lightgrey, n = 1 in lightgrey\ny axis: from 0 to 110\n--- chart 2 of 2, on top of another chart\nline with markers: (m, 0.99), (n, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"m\", \"n\"], [99, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\nbars: four = 4 in lightgrey, three = 3 in lightgrey, two = 2 in lightgrey, one = 1 in lightgrey\\ny axis: from 0 to 11\\n--- chart 2 of 2, on top of another chart\\nline with markers: (four, 0.4), (three, 0.7), (two, 0.9), (one, 1) in tab:blue\\ny axis: from 0 to 1.1')",
   "show": "--- chart 1 of 2, row 1, column 1\nbars: four = 4 in lightgrey, three = 3 in lightgrey, two = 2 in lightgrey, one = 1 in lightgrey\ny axis: from 0 to 11\n--- chart 2 of 2, on top of another chart\nline with markers: (four, 0.4), (three, 0.7), (two, 0.9), (one, 1) in tab:blue\ny axis: from 0 to 1.1",
   "input": "draw(ax, [\"one\", \"two\", \"three\", \"four\"], [1, 2, 3, 4])"
  }
 ],
 "myMargins": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 5.1 to 6.16 = 1, 6.16 to 7.22 = 1, 7.22 to 8.28 = 4, 8.28 to 9.34 = 1, 9.34 to 10.4 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (5.1, 3), (6.2, 2), (7.5, 12), (7.6, 13), (7.7, 11), (7.9, 12), (9, 4), (10.4, 3)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 2 to 4.2 = 4, 4.2 to 6.4 = 0, 6.4 to 8.6 = 0, 8.6 to 10.8 = 0, 10.8 to 13 = 4')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 5.1 to 6.16 = 1, 6.16 to 7.22 = 1, 7.22 to 8.28 = 4, 8.28 to 9.34 = 1, 9.34 to 10.4 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (5.1, 3), (6.2, 2), (7.5, 12), (7.6, 13), (7.7, 11), (7.9, 12), (9, 4), (10.4, 3)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 2 to 4.2 = 4, 4.2 to 6.4 = 0, 6.4 to 8.6 = 0, 8.6 to 10.8 = 0, 10.8 to 13 = 4",
   "input": "draw(fig, [5.1, 6.2, 7.5, 7.6, 7.7, 7.9, 9, 10.4], [3, 2, 12, 13, 11, 12, 4, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 1 to 1.4 = 1, 1.4 to 1.8 = 0, 1.8 to 2.2 = 1, 2.2 to 2.6 = 0, 2.6 to 3 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (1, 4), (2, 5), (3, 6)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 4 to 4.4 = 1, 4.4 to 4.8 = 0, 4.8 to 5.2 = 1, 5.2 to 5.6 = 0, 5.6 to 6 = 1')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 1 to 1.4 = 1, 1.4 to 1.8 = 0, 1.8 to 2.2 = 1, 2.2 to 2.6 = 0, 2.6 to 3 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (1, 4), (2, 5), (3, 6)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 4 to 4.4 = 1, 4.4 to 4.8 = 0, 4.8 to 5.2 = 1, 5.2 to 5.6 = 0, 5.6 to 6 = 1",
   "input": "draw(fig, [1, 2, 3], [4, 5, 6])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 0 to 2 = 1, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (0, 0), (10, 5)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 0 to 1 = 1, 1 to 2 = 0, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 1')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 0 to 2 = 1, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (0, 0), (10, 5)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 0 to 1 = 1, 1 to 2 = 0, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 1",
   "input": "draw(fig, [0, 10], [0, 5])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 1 to 2 = 3, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (1, 2), (1, 7), (1, 7), (6, 7)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 2 to 3 = 1, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 0, 6 to 7 = 3')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 1 to 2 = 3, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (1, 2), (1, 7), (1, 7), (6, 7)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 2 to 3 = 1, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 0, 6 to 7 = 3",
   "input": "draw(fig, [1, 1, 1, 6], [2, 7, 7, 7])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 1 to 2 = 1, 2 to 3 = 1, 3 to 4 = 1, 4 to 5 = 1, 5 to 6 = 2\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 1 to 2 = 1, 2 to 3 = 1, 3 to 4 = 1, 4 to 5 = 1, 5 to 6 = 2')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 1 to 2 = 1, 2 to 3 = 1, 3 to 4 = 1, 4 to 5 = 1, 5 to 6 = 2\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (1, 6), (2, 5), (3, 4), (4, 3), (5, 2), (6, 1)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 1 to 2 = 1, 2 to 3 = 1, 3 to 4 = 1, 4 to 5 = 1, 5 to 6 = 2",
   "input": "draw(fig, [1, 2, 3, 4, 5, 6], [6, 5, 4, 3, 2, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 2 to 4 = 1, 4 to 6 = 2, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (2, 0), (4, 0), (4, 10), (12, 5)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 0 to 2 = 2, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 1')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 2 to 4 = 1, 4 to 6 = 2, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (2, 0), (4, 0), (4, 10), (12, 5)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 0 to 2 = 2, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 1",
   "input": "draw(fig, [2, 4, 4, 12], [0, 0, 10, 5])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 5 to 8 = 1, 8 to 11 = 1, 11 to 14 = 0, 14 to 17 = 1, 17 to 20 = 1\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (5, 1), (10, 1), (15, 2), (20, 6)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 1 to 2 = 2, 2 to 3 = 1, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 1')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 5 to 8 = 1, 8 to 11 = 1, 11 to 14 = 0, 14 to 17 = 1, 17 to 20 = 1\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (5, 1), (10, 1), (15, 2), (20, 6)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 1 to 2 = 2, 2 to 3 = 1, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 1",
   "input": "draw(fig, [5, 10, 15, 20], [1, 1, 2, 6])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\\nhistogram: 0 to 0.2 = 2, 0.2 to 0.4 = 0, 0.4 to 0.6 = 0, 0.6 to 0.8 = 0, 0.8 to 1 = 2\\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\\ndots: (0, 0), (1, 0), (0, 1), (1, 1)\\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\\nlying histogram: 0 to 0.2 = 2, 0.2 to 0.4 = 0, 0.4 to 0.6 = 0, 0.6 to 0.8 = 0, 0.8 to 1 = 2')",
   "show": "--- chart 1 of 3, row 1, column 1, widths 3:1, heights 1:3\nhistogram: 0 to 0.2 = 2, 0.2 to 0.4 = 0, 0.4 to 0.6 = 0, 0.6 to 0.8 = 0, 0.8 to 1 = 2\n--- chart 2 of 3, row 2, column 1, widths 3:1, heights 1:3\ndots: (0, 0), (1, 0), (0, 1), (1, 1)\n--- chart 3 of 3, row 2, column 2, widths 3:1, heights 1:3\nlying histogram: 0 to 0.2 = 2, 0.2 to 0.4 = 0, 0.4 to 0.6 = 0, 0.6 to 0.8 = 0, 0.8 to 1 = 2",
   "input": "draw(fig, [0, 1, 0, 1], [0, 0, 1, 1])"
  }
 ],
 "myTrust": [
  {
   "want": "Chart('line with markers: (0.125, 0), (0.325, 0.5), (0.525, 0.5), (0.725, 1), (0.925, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.125, 0), (0.325, 0.5), (0.525, 0.5), (0.725, 1), (0.925, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.1, 0.15, 0.3, 0.35, 0.5, 0.55, 0.7, 0.75, 0.9, 0.95], [0, 0, 0, 1, 1, 0, 1, 1, 1, 1])"
  },
  {
   "want": "Chart('line with markers: (0.1, 0), (0.9, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.1, 0), (0.9, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.1, 0.9], [0, 1])"
  },
  {
   "want": "Chart('line with markers: (0.5, 0.25)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.5, 0.25)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.5, 0.5, 0.5, 0.5], [1, 0, 0, 0])"
  },
  {
   "want": "Chart('line with markers: (0.05, 0), (0.975, 0.5)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.05, 0), (0.975, 0.5)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [1, 0.95, 0.05], [1, 0, 0])"
  },
  {
   "want": "Chart('line with markers: (0.25, 1), (0.75, 0)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.25, 1), (0.75, 0)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.25, 0.75], [1, 0])"
  },
  {
   "want": "Chart('line with markers: (0.13, 0.25)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.13, 0.25)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.1, 0.12, 0.14, 0.16], [0, 0, 1, 0])"
  },
  {
   "want": "Chart('line with markers: (0.475, 0.5), (0.675, 0.5)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.475, 0.5), (0.675, 0.5)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.45, 0.5, 0.65, 0.7], [0, 1, 0, 1])"
  },
  {
   "want": "Chart('line with markers: (0.02, 1), (0.3, 1), (0.55, 0), (0.62, 0), (0.99, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line with markers: (0.02, 1), (0.3, 1), (0.55, 0), (0.62, 0), (0.99, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.02, 0.3, 0.55, 0.62, 0.99], [1, 1, 0, 0, 1])"
  }
 ],
 "myNormal": [
  {
   "want": "Chart('dashed line: (-1.43, -0.3838), (1.43, 13.13)\\ndots: (-1.43, 2), (-0.85, 2.5), (-0.47, 3), (-0.15, 3.5), (0.15, 4), (0.47, 11), (0.85, 12), (1.43, 13)')",
   "show": "dashed line: (-1.43, -0.3838), (1.43, 13.13)\ndots: (-1.43, 2), (-0.85, 2.5), (-0.47, 3), (-0.15, 3.5), (0.15, 4), (0.47, 11), (0.85, 12), (1.43, 13)",
   "input": "draw(ax, [3, 2.5, 12, 3.5, 11, 2, 4, 13], [-1.43, -0.85, -0.47, -0.15, 0.15, 0.47, 0.85, 1.43])"
  },
  {
   "want": "Chart('dashed line: (-0.87, 1.13), (0.87, 2.87)\\ndots: (-0.87, 1), (0, 2), (0.87, 3)')",
   "show": "dashed line: (-0.87, 1.13), (0.87, 2.87)\ndots: (-0.87, 1), (0, 2), (0.87, 3)",
   "input": "draw(ax, [1, 3, 2], [-0.87, 0, 0.87])"
  },
  {
   "want": "Chart('dashed line: (-1.05, 3.9), (1.05, 8.1)\\ndots: (-1.05, 5), (-0.3, 5), (0.3, 5), (1.05, 9)')",
   "show": "dashed line: (-1.05, 3.9), (1.05, 8.1)\ndots: (-1.05, 5), (-0.3, 5), (0.3, 5), (1.05, 9)",
   "input": "draw(ax, [5, 5, 5, 9], [-1.05, -0.3, 0.3, 1.05])"
  },
  {
   "want": "Chart('dashed line: (-0.59, 10.83), (0.59, 19.17)\\ndots: (-0.59, 10), (0.59, 20)')",
   "show": "dashed line: (-0.59, 10.83), (0.59, 19.17)\ndots: (-0.59, 10), (0.59, 20)",
   "input": "draw(ax, [10, 20], [-0.59, 0.59])"
  },
  {
   "want": "Chart('dashed line: (-1.18, 0.1343), (1.18, 3.866)\\ndots: (-1.18, 0), (-0.5, 1), (0, 2), (0.5, 3), (1.18, 4)')",
   "show": "dashed line: (-1.18, 0.1343), (1.18, 3.866)\ndots: (-1.18, 0), (-0.5, 1), (0, 2), (0.5, 3), (1.18, 4)",
   "input": "draw(ax, [4, 3, 2, 1, 0], [-1.18, -0.5, 0, 0.5, 1.18])"
  },
  {
   "want": "Chart('dashed line: (-0.87, 98.14), (0.87, 102.5)\\ndots: (-0.87, 98), (0, 100), (0.87, 103)')",
   "show": "dashed line: (-0.87, 98.14), (0.87, 102.5)\ndots: (-0.87, 98), (0, 100), (0.87, 103)",
   "input": "draw(ax, [100, 98, 103], [-0.87, 0, 0.87])"
  },
  {
   "want": "Chart('dashed line: (-1.05, -1.715), (1.05, 1.715)\\ndots: (-1.05, -2), (-0.3, 0), (0.3, 0), (1.05, 2)')",
   "show": "dashed line: (-1.05, -1.715), (1.05, 1.715)\ndots: (-1.05, -2), (-0.3, 0), (0.3, 0), (1.05, 2)",
   "input": "draw(ax, [-2, 0, 2, 0], [-1.05, -0.3, 0.3, 1.05])"
  },
  {
   "want": "Chart('dashed line: (-1.18, -0.9663), (1.18, 5.366)\\ndots: (-1.18, 1), (-0.5, 1), (0, 1), (0.5, 1), (1.18, 7)')",
   "show": "dashed line: (-1.18, -0.9663), (1.18, 5.366)\ndots: (-1.18, 1), (-0.5, 1), (0, 1), (0.5, 1), (1.18, 7)",
   "input": "draw(ax, [7, 1, 1, 1, 1], [-1.18, -0.5, 0, 0.5, 1.18])"
  }
 ],
 "myRidges": [
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 0.7289\\nshaded area: x from 0 to 15, y from 1 to 1.479\\nshaded area: x from 0 to 15, y from 2 to 2.497\\nnames on the y axis: 6 to 7, 7 to 8, 8 to 9')",
   "show": "shaded area: x from 0 to 15, y from 0 to 0.7289\nshaded area: x from 0 to 15, y from 1 to 1.479\nshaded area: x from 0 to 15, y from 2 to 2.497\nnames on the y axis: 6 to 7, 7 to 8, 8 to 9",
   "input": "draw(ax, {\"6 to 7\": [2, 3, 3, 4], \"7 to 8\": [3, 11, 12, 13], \"8 to 9\": [2, 3, 4, 5]}, 0.8)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 1\\nnames on the y axis: a')",
   "show": "shaded area: x from 0 to 15, y from 0 to 1\nnames on the y axis: a",
   "input": "draw(ax, {\"a\": [5]}, 1)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 1\\nshaded area: x from 0 to 15, y from 1 to 2\\nnames on the y axis: a, b')",
   "show": "shaded area: x from 0 to 15, y from 0 to 1\nshaded area: x from 0 to 15, y from 1 to 2\nnames on the y axis: a, b",
   "input": "draw(ax, {\"a\": [5], \"b\": [10]}, 1)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 0.5\\nnames on the y axis: x')",
   "show": "shaded area: x from 0 to 15, y from 0 to 0.5\nnames on the y axis: x",
   "input": "draw(ax, {\"x\": [1, 14]}, 2)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 1\\nshaded area: x from 0 to 15, y from 1 to 1.333\\nnames on the y axis: p, q')",
   "show": "shaded area: x from 0 to 15, y from 0 to 1\nshaded area: x from 0 to 15, y from 1 to 1.333\nnames on the y axis: p, q",
   "input": "draw(ax, {\"p\": [3, 3, 3], \"q\": [3, 6, 9]}, 0.5)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 0.946\\nshaded area: x from 0 to 15, y from 1 to 1.946\\nshaded area: x from 0 to 15, y from 2 to 2.946\\nnames on the y axis: m, n, o')",
   "show": "shaded area: x from 0 to 15, y from 0 to 0.946\nshaded area: x from 0 to 15, y from 1 to 1.946\nshaded area: x from 0 to 15, y from 2 to 2.946\nnames on the y axis: m, n, o",
   "input": "draw(ax, {\"m\": [7, 8], \"n\": [8, 9], \"o\": [9, 10]}, 1.5)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 0.5\\nshaded area: x from 0 to 15, y from 1 to 2\\nnames on the y axis: one, two')",
   "show": "shaded area: x from 0 to 15, y from 0 to 0.5\nshaded area: x from 0 to 15, y from 1 to 2\nnames on the y axis: one, two",
   "input": "draw(ax, {\"one\": [0, 15], \"two\": [7.5]}, 1)"
  },
  {
   "want": "Chart('shaded area: x from 0 to 15, y from 0 to 0.2584\\nnames on the y axis: u')",
   "show": "shaded area: x from 0 to 15, y from 0 to 0.2584\nnames on the y axis: u",
   "input": "draw(ax, {\"u\": [2, 4, 6, 8]}, 0.7)"
  }
 ],
 "myCalendar": [
  {
   "want": "Chart('heatmap: 6 7 7 6 7 3 3 / 7 6 6 7 6 3 3 / 6 7 7 6 7 4 3\\ncolors: from 0 to 14\\ncolormap: Oranges\\ntext \"6\" at (0, 0)\\ntext \"7\" at (1, 0)\\ntext \"7\" at (2, 0)\\ntext \"6\" at (3, 0)\\ntext \"7\" at (4, 0)\\ntext \"3\" at (5, 0)\\ntext \"3\" at (6, 0)\\ntext \"7\" at (0, 1)\\ntext \"6\" at (1, 1)\\ntext \"6\" at (2, 1)\\ntext \"7\" at (3, 1)\\ntext \"6\" at (4, 1)\\ntext \"3\" at (5, 1)\\ntext \"3\" at (6, 1)\\ntext \"6\" at (0, 2)\\ntext \"7\" at (1, 2)\\ntext \"7\" at (2, 2)\\ntext \"6\" at (3, 2)\\ntext \"7\" at (4, 2)\\ntext \"4\" at (5, 2)\\ntext \"3\" at (6, 2)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1, Week 2, Week 3')",
   "show": "heatmap: 6 7 7 6 7 3 3 / 7 6 6 7 6 3 3 / 6 7 7 6 7 4 3\ncolors: from 0 to 14\ncolormap: Oranges\ntext \"6\" at (0, 0)\ntext \"7\" at (1, 0)\ntext \"7\" at (2, 0)\ntext \"6\" at (3, 0)\ntext \"7\" at (4, 0)\ntext \"3\" at (5, 0)\ntext \"3\" at (6, 0)\ntext \"7\" at (0, 1)\ntext \"6\" at (1, 1)\ntext \"6\" at (2, 1)\ntext \"7\" at (3, 1)\ntext \"6\" at (4, 1)\ntext \"3\" at (5, 1)\ntext \"3\" at (6, 1)\ntext \"6\" at (0, 2)\ntext \"7\" at (1, 2)\ntext \"7\" at (2, 2)\ntext \"6\" at (3, 2)\ntext \"7\" at (4, 2)\ntext \"4\" at (5, 2)\ntext \"3\" at (6, 2)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1, Week 2, Week 3",
   "input": "draw(ax, [6, 7, 7, 6, 7, 3, 3, 7, 6, 6, 7, 6, 3, 3, 6, 7, 7, 6, 7, 4, 3])"
  },
  {
   "want": "Chart('heatmap: 1 2 3 4 5 6 7\\ncolors: from 0 to 14\\ncolormap: Oranges\\ntext \"1\" at (0, 0)\\ntext \"2\" at (1, 0)\\ntext \"3\" at (2, 0)\\ntext \"4\" at (3, 0)\\ntext \"5\" at (4, 0)\\ntext \"6\" at (5, 0)\\ntext \"7\" at (6, 0)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1')",
   "show": "heatmap: 1 2 3 4 5 6 7\ncolors: from 0 to 14\ncolormap: Oranges\ntext \"1\" at (0, 0)\ntext \"2\" at (1, 0)\ntext \"3\" at (2, 0)\ntext \"4\" at (3, 0)\ntext \"5\" at (4, 0)\ntext \"6\" at (5, 0)\ntext \"7\" at (6, 0)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1",
   "input": "draw(ax, [1, 2, 3, 4, 5, 6, 7])"
  },
  {
   "want": "Chart('heatmap: 5 5 5 5 5 1 1 / 6 6 6 6 6 2 2\\ncolors: from 0 to 12\\ncolormap: Oranges\\ntext \"5\" at (0, 0)\\ntext \"5\" at (1, 0)\\ntext \"5\" at (2, 0)\\ntext \"5\" at (3, 0)\\ntext \"5\" at (4, 0)\\ntext \"1\" at (5, 0)\\ntext \"1\" at (6, 0)\\ntext \"6\" at (0, 1)\\ntext \"6\" at (1, 1)\\ntext \"6\" at (2, 1)\\ntext \"6\" at (3, 1)\\ntext \"6\" at (4, 1)\\ntext \"2\" at (5, 1)\\ntext \"2\" at (6, 1)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1, Week 2')",
   "show": "heatmap: 5 5 5 5 5 1 1 / 6 6 6 6 6 2 2\ncolors: from 0 to 12\ncolormap: Oranges\ntext \"5\" at (0, 0)\ntext \"5\" at (1, 0)\ntext \"5\" at (2, 0)\ntext \"5\" at (3, 0)\ntext \"5\" at (4, 0)\ntext \"1\" at (5, 0)\ntext \"1\" at (6, 0)\ntext \"6\" at (0, 1)\ntext \"6\" at (1, 1)\ntext \"6\" at (2, 1)\ntext \"6\" at (3, 1)\ntext \"6\" at (4, 1)\ntext \"2\" at (5, 1)\ntext \"2\" at (6, 1)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1, Week 2",
   "input": "draw(ax, [5, 5, 5, 5, 5, 1, 1, 6, 6, 6, 6, 6, 2, 2])"
  },
  {
   "want": "Chart('heatmap: 0 0 0 0 0 0 9\\ncolors: from 0 to 18\\ncolormap: Oranges\\ntext \"0\" at (0, 0)\\ntext \"0\" at (1, 0)\\ntext \"0\" at (2, 0)\\ntext \"0\" at (3, 0)\\ntext \"0\" at (4, 0)\\ntext \"0\" at (5, 0)\\ntext \"9\" at (6, 0)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1')",
   "show": "heatmap: 0 0 0 0 0 0 9\ncolors: from 0 to 18\ncolormap: Oranges\ntext \"0\" at (0, 0)\ntext \"0\" at (1, 0)\ntext \"0\" at (2, 0)\ntext \"0\" at (3, 0)\ntext \"0\" at (4, 0)\ntext \"0\" at (5, 0)\ntext \"9\" at (6, 0)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1",
   "input": "draw(ax, [0, 0, 0, 0, 0, 0, 9])"
  },
  {
   "want": "Chart('heatmap: 9 8 7 6 5 4 3 / 2 1 0 1 2 3 4\\ncolors: from 0 to 18\\ncolormap: Oranges\\ntext \"9\" at (0, 0)\\ntext \"8\" at (1, 0)\\ntext \"7\" at (2, 0)\\ntext \"6\" at (3, 0)\\ntext \"5\" at (4, 0)\\ntext \"4\" at (5, 0)\\ntext \"3\" at (6, 0)\\ntext \"2\" at (0, 1)\\ntext \"1\" at (1, 1)\\ntext \"0\" at (2, 1)\\ntext \"1\" at (3, 1)\\ntext \"2\" at (4, 1)\\ntext \"3\" at (5, 1)\\ntext \"4\" at (6, 1)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1, Week 2')",
   "show": "heatmap: 9 8 7 6 5 4 3 / 2 1 0 1 2 3 4\ncolors: from 0 to 18\ncolormap: Oranges\ntext \"9\" at (0, 0)\ntext \"8\" at (1, 0)\ntext \"7\" at (2, 0)\ntext \"6\" at (3, 0)\ntext \"5\" at (4, 0)\ntext \"4\" at (5, 0)\ntext \"3\" at (6, 0)\ntext \"2\" at (0, 1)\ntext \"1\" at (1, 1)\ntext \"0\" at (2, 1)\ntext \"1\" at (3, 1)\ntext \"2\" at (4, 1)\ntext \"3\" at (5, 1)\ntext \"4\" at (6, 1)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1, Week 2",
   "input": "draw(ax, [9, 8, 7, 6, 5, 4, 3, 2, 1, 0, 1, 2, 3, 4])"
  },
  {
   "want": "Chart('heatmap: 10 20 30 40 50 60 70\\ncolors: from 0 to 140\\ncolormap: Oranges\\ntext \"10\" at (0, 0)\\ntext \"20\" at (1, 0)\\ntext \"30\" at (2, 0)\\ntext \"40\" at (3, 0)\\ntext \"50\" at (4, 0)\\ntext \"60\" at (5, 0)\\ntext \"70\" at (6, 0)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1')",
   "show": "heatmap: 10 20 30 40 50 60 70\ncolors: from 0 to 140\ncolormap: Oranges\ntext \"10\" at (0, 0)\ntext \"20\" at (1, 0)\ntext \"30\" at (2, 0)\ntext \"40\" at (3, 0)\ntext \"50\" at (4, 0)\ntext \"60\" at (5, 0)\ntext \"70\" at (6, 0)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1",
   "input": "draw(ax, [10, 20, 30, 40, 50, 60, 70])"
  },
  {
   "want": "Chart('heatmap: 3 1 4 1 5 9 2 / 6 5 3 5 8 9 7\\ncolors: from 0 to 18\\ncolormap: Oranges\\ntext \"3\" at (0, 0)\\ntext \"1\" at (1, 0)\\ntext \"4\" at (2, 0)\\ntext \"1\" at (3, 0)\\ntext \"5\" at (4, 0)\\ntext \"9\" at (5, 0)\\ntext \"2\" at (6, 0)\\ntext \"6\" at (0, 1)\\ntext \"5\" at (1, 1)\\ntext \"3\" at (2, 1)\\ntext \"5\" at (3, 1)\\ntext \"8\" at (4, 1)\\ntext \"9\" at (5, 1)\\ntext \"7\" at (6, 1)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1, Week 2')",
   "show": "heatmap: 3 1 4 1 5 9 2 / 6 5 3 5 8 9 7\ncolors: from 0 to 18\ncolormap: Oranges\ntext \"3\" at (0, 0)\ntext \"1\" at (1, 0)\ntext \"4\" at (2, 0)\ntext \"1\" at (3, 0)\ntext \"5\" at (4, 0)\ntext \"9\" at (5, 0)\ntext \"2\" at (6, 0)\ntext \"6\" at (0, 1)\ntext \"5\" at (1, 1)\ntext \"3\" at (2, 1)\ntext \"5\" at (3, 1)\ntext \"8\" at (4, 1)\ntext \"9\" at (5, 1)\ntext \"7\" at (6, 1)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1, Week 2",
   "input": "draw(ax, [3, 1, 4, 1, 5, 9, 2, 6, 5, 3, 5, 8, 9, 7])"
  },
  {
   "want": "Chart('heatmap: 2 2 2 2 2 2 3\\ncolors: from 0 to 6\\ncolormap: Oranges\\ntext \"2\" at (0, 0)\\ntext \"2\" at (1, 0)\\ntext \"2\" at (2, 0)\\ntext \"2\" at (3, 0)\\ntext \"2\" at (4, 0)\\ntext \"2\" at (5, 0)\\ntext \"3\" at (6, 0)\\nnames on the x axis: M, T, W, T, F, S, S\\nnames on the y axis: Week 1')",
   "show": "heatmap: 2 2 2 2 2 2 3\ncolors: from 0 to 6\ncolormap: Oranges\ntext \"2\" at (0, 0)\ntext \"2\" at (1, 0)\ntext \"2\" at (2, 0)\ntext \"2\" at (3, 0)\ntext \"2\" at (4, 0)\ntext \"2\" at (5, 0)\ntext \"3\" at (6, 0)\nnames on the x axis: M, T, W, T, F, S, S\nnames on the y axis: Week 1",
   "input": "draw(ax, [2, 2, 2, 2, 2, 2, 3])"
  }
 ],
 "myZoomBox": [
  {
   "want": "Chart('line: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.8), (7, 2.1)\\nupright band from 4 to 7\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.8), (7, 2.1)\\nx axis: from 4 to 7\\ny axis: from 1.7 to 2.1')",
   "show": "line: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.8), (7, 2.1)\nupright band from 4 to 7\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (0, 9), (1, 5), (2, 3), (3, 2.2), (4, 1.9), (5, 1.7), (6, 1.8), (7, 2.1)\nx axis: from 4 to 7\ny axis: from 1.7 to 2.1",
   "input": "draw(ax, [0, 1, 2, 3, 4, 5, 6, 7], [9, 5, 3, 2.2, 1.9, 1.7, 1.8, 2.1], 4, 7)"
  },
  {
   "want": "Chart('line: (1, 3), (2, 2), (3, 1)\\nupright band from 2 to 3\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (1, 3), (2, 2), (3, 1)\\nx axis: from 2 to 3\\ny axis: from 1 to 2')",
   "show": "line: (1, 3), (2, 2), (3, 1)\nupright band from 2 to 3\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (1, 3), (2, 2), (3, 1)\nx axis: from 2 to 3\ny axis: from 1 to 2",
   "input": "draw(ax, [1, 2, 3], [3, 2, 1], 2, 3)"
  },
  {
   "want": "Chart('line: (0, 4), (10, 5), (20, 8), (30, 7)\\nupright band from 10 to 30\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (0, 4), (10, 5), (20, 8), (30, 7)\\nx axis: from 10 to 30\\ny axis: from 5 to 8')",
   "show": "line: (0, 4), (10, 5), (20, 8), (30, 7)\nupright band from 10 to 30\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (0, 4), (10, 5), (20, 8), (30, 7)\nx axis: from 10 to 30\ny axis: from 5 to 8",
   "input": "draw(ax, [0, 10, 20, 30], [4, 5, 8, 7], 10, 30)"
  },
  {
   "want": "Chart('line: (1, 1), (2, 4), (3, 9), (4, 16)\\nupright band from 1 to 2\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (1, 1), (2, 4), (3, 9), (4, 16)\\nx axis: from 1 to 2\\ny axis: from 1 to 4')",
   "show": "line: (1, 1), (2, 4), (3, 9), (4, 16)\nupright band from 1 to 2\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (1, 1), (2, 4), (3, 9), (4, 16)\nx axis: from 1 to 2\ny axis: from 1 to 4",
   "input": "draw(ax, [1, 2, 3, 4], [1, 4, 9, 16], 1, 2)"
  },
  {
   "want": "Chart('line: (5, 0), (6, 2), (7, 1), (8, 5)\\nupright band from 5 to 7\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (5, 0), (6, 2), (7, 1), (8, 5)\\nx axis: from 5 to 7\\ny axis: from 0 to 2')",
   "show": "line: (5, 0), (6, 2), (7, 1), (8, 5)\nupright band from 5 to 7\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (5, 0), (6, 2), (7, 1), (8, 5)\nx axis: from 5 to 7\ny axis: from 0 to 2",
   "input": "draw(ax, [5, 6, 7, 8], [0, 2, 1, 5], 5, 7)"
  },
  {
   "want": "Chart('line: (0, 10), (1, 5), (2, 4), (3, 4.5)\\nupright band from 1 to 3\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (0, 10), (1, 5), (2, 4), (3, 4.5)\\nx axis: from 1 to 3\\ny axis: from 4 to 5')",
   "show": "line: (0, 10), (1, 5), (2, 4), (3, 4.5)\nupright band from 1 to 3\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (0, 10), (1, 5), (2, 4), (3, 4.5)\nx axis: from 1 to 3\ny axis: from 4 to 5",
   "input": "draw(ax, [0, 1, 2, 3], [10, 5, 4, 4.5], 1, 3)"
  },
  {
   "want": "Chart('line: (2, 7), (4, 6), (6, 5), (8, 4)\\nupright band from 4 to 8\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (2, 7), (4, 6), (6, 5), (8, 4)\\nx axis: from 4 to 8\\ny axis: from 4 to 6')",
   "show": "line: (2, 7), (4, 6), (6, 5), (8, 4)\nupright band from 4 to 8\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (2, 7), (4, 6), (6, 5), (8, 4)\nx axis: from 4 to 8\ny axis: from 4 to 6",
   "input": "draw(ax, [2, 4, 6, 8], [7, 6, 5, 4], 4, 8)"
  },
  {
   "want": "Chart('line: (1, 5), (2, 1), (3, 4), (4, 2), (5, 3)\\nupright band from 2 to 4\\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\\nline: (1, 5), (2, 1), (3, 4), (4, 2), (5, 3)\\nx axis: from 2 to 4\\ny axis: from 1 to 4')",
   "show": "line: (1, 5), (2, 1), (3, 4), (4, 2), (5, 3)\nupright band from 2 to 4\n--- small chart inside the chart: from (0.55, 0.55) to (0.95, 0.95)\nline: (1, 5), (2, 1), (3, 4), (4, 2), (5, 3)\nx axis: from 2 to 4\ny axis: from 1 to 4",
   "input": "draw(ax, [1, 2, 3, 4, 5], [5, 1, 4, 2, 3], 2, 4)"
  }
 ],
 "myForest": [
  {
   "want": "Chart('markers: (-9, Station) in tab:blue\\nmarkers: (-1, Market) in grey\\nmarkers: (0.5, Park) in grey\\nmarkers: (-2.5, Harbor) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (-10.96, Station) to (-7.04, Station)\\nshort lines: (-2.96, Market) to (0.96, Market)\\nshort lines: (-0.676, Park) to (1.676, Park)\\nshort lines: (-4.264, Harbor) to (-0.736, Harbor)\\ny axis: turned around')",
   "show": "markers: (-9, Station) in tab:blue\nmarkers: (-1, Market) in grey\nmarkers: (0.5, Park) in grey\nmarkers: (-2.5, Harbor) in tab:blue\nupright dashed line at 0 in black\nshort lines: (-10.96, Station) to (-7.04, Station)\nshort lines: (-2.96, Market) to (0.96, Market)\nshort lines: (-0.676, Park) to (1.676, Park)\nshort lines: (-4.264, Harbor) to (-0.736, Harbor)\ny axis: turned around",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\", \"Harbor\"], [-9, -1, 0.5, -2.5], [1, 1, 0.6, 0.9])"
  },
  {
   "want": "Chart('markers: (1, a) in grey\\nupright dashed line at 0 in black\\nshort lines: (-0.96, a) to (2.96, a)\\ny axis: turned around')",
   "show": "markers: (1, a) in grey\nupright dashed line at 0 in black\nshort lines: (-0.96, a) to (2.96, a)\ny axis: turned around",
   "input": "draw(ax, [\"a\"], [1], [1])"
  },
  {
   "want": "Chart('markers: (5, a) in tab:blue\\nmarkers: (-5, b) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (3.04, a) to (6.96, a)\\nshort lines: (-6.96, b) to (-3.04, b)\\ny axis: turned around')",
   "show": "markers: (5, a) in tab:blue\nmarkers: (-5, b) in tab:blue\nupright dashed line at 0 in black\nshort lines: (3.04, a) to (6.96, a)\nshort lines: (-6.96, b) to (-3.04, b)\ny axis: turned around",
   "input": "draw(ax, [\"a\", \"b\"], [5, -5], [1, 1])"
  },
  {
   "want": "Chart('markers: (0, x) in grey\\nmarkers: (3, y) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (-3.92, x) to (3.92, x)\\nshort lines: (2.02, y) to (3.98, y)\\ny axis: turned around')",
   "show": "markers: (0, x) in grey\nmarkers: (3, y) in tab:blue\nupright dashed line at 0 in black\nshort lines: (-3.92, x) to (3.92, x)\nshort lines: (2.02, y) to (3.98, y)\ny axis: turned around",
   "input": "draw(ax, [\"x\", \"y\"], [0, 3], [2, 0.5])"
  },
  {
   "want": "Chart('markers: (-1, p) in tab:blue\\nmarkers: (-2, q) in grey\\nmarkers: (-3, r) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (-1.784, p) to (-0.216, p)\\nshort lines: (-5.92, q) to (1.92, q)\\nshort lines: (-4.96, r) to (-1.04, r)\\ny axis: turned around')",
   "show": "markers: (-1, p) in tab:blue\nmarkers: (-2, q) in grey\nmarkers: (-3, r) in tab:blue\nupright dashed line at 0 in black\nshort lines: (-1.784, p) to (-0.216, p)\nshort lines: (-5.92, q) to (1.92, q)\nshort lines: (-4.96, r) to (-1.04, r)\ny axis: turned around",
   "input": "draw(ax, [\"p\", \"q\", \"r\"], [-1, -2, -3], [0.4, 2, 1])"
  },
  {
   "want": "Chart('markers: (10, m) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (0.2, m) to (19.8, m)\\ny axis: turned around')",
   "show": "markers: (10, m) in tab:blue\nupright dashed line at 0 in black\nshort lines: (0.2, m) to (19.8, m)\ny axis: turned around",
   "input": "draw(ax, [\"m\"], [10], [5])"
  },
  {
   "want": "Chart('markers: (0.2, one) in grey\\nmarkers: (-0.2, two) in tab:blue\\nupright dashed line at 0 in black\\nshort lines: (-0.388, one) to (0.788, one)\\nshort lines: (-0.298, two) to (-0.102, two)\\ny axis: turned around')",
   "show": "markers: (0.2, one) in grey\nmarkers: (-0.2, two) in tab:blue\nupright dashed line at 0 in black\nshort lines: (-0.388, one) to (0.788, one)\nshort lines: (-0.298, two) to (-0.102, two)\ny axis: turned around",
   "input": "draw(ax, [\"one\", \"two\"], [0.2, -0.2], [0.3, 0.05])"
  },
  {
   "want": "Chart('markers: (4, u) in tab:blue\\nmarkers: (4, v) in tab:blue\\nmarkers: (4, w) in grey\\nupright dashed line at 0 in black\\nshort lines: (2.04, u) to (5.96, u)\\nshort lines: (0.08, v) to (7.92, v)\\nshort lines: (-1.88, w) to (9.88, w)\\ny axis: turned around')",
   "show": "markers: (4, u) in tab:blue\nmarkers: (4, v) in tab:blue\nmarkers: (4, w) in grey\nupright dashed line at 0 in black\nshort lines: (2.04, u) to (5.96, u)\nshort lines: (0.08, v) to (7.92, v)\nshort lines: (-1.88, w) to (9.88, w)\ny axis: turned around",
   "input": "draw(ax, [\"u\", \"v\", \"w\"], [4, 4, 4], [1, 2, 3])"
  }
 ],
 "myElbow": [
  {
   "want": "Chart('line with markers: (1, 900), (2, 480), (3, 190), (4, 160), (5, 140), (6, 125), (7, 115)\\nupright dashed line at 3\\ntext \"k = 3\" at (3, 900)')",
   "show": "line with markers: (1, 900), (2, 480), (3, 190), (4, 160), (5, 140), (6, 125), (7, 115)\nupright dashed line at 3\ntext \"k = 3\" at (3, 900)",
   "input": "draw(ax, [1, 2, 3, 4, 5, 6, 7], [900, 480, 190, 160, 140, 125, 115])"
  },
  {
   "want": "Chart('line with markers: (1, 10), (2, 2), (3, 1)\\nupright dashed line at 2\\ntext \"k = 2\" at (2, 10)')",
   "show": "line with markers: (1, 10), (2, 2), (3, 1)\nupright dashed line at 2\ntext \"k = 2\" at (2, 10)",
   "input": "draw(ax, [1, 2, 3], [10, 2, 1])"
  },
  {
   "want": "Chart('line with markers: (1, 100), (2, 90), (3, 20), (4, 10)\\nupright dashed line at 3\\ntext \"k = 3\" at (3, 100)')",
   "show": "line with markers: (1, 100), (2, 90), (3, 20), (4, 10)\nupright dashed line at 3\ntext \"k = 3\" at (3, 100)",
   "input": "draw(ax, [1, 2, 3, 4], [100, 90, 20, 10])"
  },
  {
   "want": "Chart('line with markers: (2, 50), (4, 20), (6, 12), (8, 10)\\nupright dashed line at 4\\ntext \"k = 4\" at (4, 50)')",
   "show": "line with markers: (2, 50), (4, 20), (6, 12), (8, 10)\nupright dashed line at 4\ntext \"k = 4\" at (4, 50)",
   "input": "draw(ax, [2, 4, 6, 8], [50, 20, 12, 10])"
  },
  {
   "want": "Chart('line with markers: (1, 1000), (2, 400), (3, 350), (4, 320), (5, 300)\\nupright dashed line at 2\\ntext \"k = 2\" at (2, 1000)')",
   "show": "line with markers: (1, 1000), (2, 400), (3, 350), (4, 320), (5, 300)\nupright dashed line at 2\ntext \"k = 2\" at (2, 1000)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [1000, 400, 350, 320, 300])"
  },
  {
   "want": "Chart('line with markers: (1, 80), (3, 60), (5, 40), (7, 5), (9, 4)\\nupright dashed line at 7\\ntext \"k = 7\" at (7, 80)')",
   "show": "line with markers: (1, 80), (3, 60), (5, 40), (7, 5), (9, 4)\nupright dashed line at 7\ntext \"k = 7\" at (7, 80)",
   "input": "draw(ax, [1, 3, 5, 7, 9], [80, 60, 40, 5, 4])"
  },
  {
   "want": "Chart('line with markers: (1, 60), (2, 50), (3, 38), (4, 12), (5, 11), (6, 10)\\nupright dashed line at 4\\ntext \"k = 4\" at (4, 60)')",
   "show": "line with markers: (1, 60), (2, 50), (3, 38), (4, 12), (5, 11), (6, 10)\nupright dashed line at 4\ntext \"k = 4\" at (4, 60)",
   "input": "draw(ax, [1, 2, 3, 4, 5, 6], [60, 50, 38, 12, 11, 10])"
  },
  {
   "want": "Chart('line with markers: (3, 9), (4, 5), (5, 4)\\nupright dashed line at 4\\ntext \"k = 4\" at (4, 9)')",
   "show": "line with markers: (3, 9), (4, 5), (5, 4)\nupright dashed line at 4\ntext \"k = 4\" at (4, 9)",
   "input": "draw(ax, [3, 4, 5], [9, 5, 4])"
  }
 ],
 "mySchedule": [
  {
   "want": "Chart('line: (0, 0), (1, 0.025), (2, 0.05), (3, 0.075), (4, 0.1), (5, 0.09904), (6, 0.09619), (7, 0.09157), (8, 0.08536), (9, 0.07778), (10, 0.06913), (11, 0.05975), (12, 0.05), (13, 0.04025), (14, 0.03087), (15, 0.02222), (16, 0.01464), (17, 0.008427), (18, 0.003806), (19, 0.0009607), (20, 0)\\nupright band from 0 to 4\\ntext \"warm-up\" at (0, 0.1)')",
   "show": "line: (0, 0), (1, 0.025), (2, 0.05), (3, 0.075), (4, 0.1), (5, 0.09904), (6, 0.09619), (7, 0.09157), (8, 0.08536), (9, 0.07778), (10, 0.06913), (11, 0.05975), (12, 0.05), (13, 0.04025), (14, 0.03087), (15, 0.02222), (16, 0.01464), (17, 0.008427), (18, 0.003806), (19, 0.0009607), (20, 0)\nupright band from 0 to 4\ntext \"warm-up\" at (0, 0.1)",
   "input": "draw(ax, 20, 4, 0.1)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 1), (2, 0.75), (3, 0.25), (4, 0)\\nupright band from 0 to 1\\ntext \"warm-up\" at (0, 1)')",
   "show": "line: (0, 0), (1, 1), (2, 0.75), (3, 0.25), (4, 0)\nupright band from 0 to 1\ntext \"warm-up\" at (0, 1)",
   "input": "draw(ax, 4, 1, 1)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0.25), (2, 0.5), (3, 0.4268), (4, 0.25), (5, 0.07322), (6, 0)\\nupright band from 0 to 2\\ntext \"warm-up\" at (0, 0.5)')",
   "show": "line: (0, 0), (1, 0.25), (2, 0.5), (3, 0.4268), (4, 0.25), (5, 0.07322), (6, 0)\nupright band from 0 to 2\ntext \"warm-up\" at (0, 0.5)",
   "input": "draw(ax, 6, 2, 0.5)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0.4), (2, 0.8), (3, 1.2), (4, 1.6), (5, 2), (6, 1.809), (7, 1.309), (8, 0.691), (9, 0.191), (10, 0)\\nupright band from 0 to 5\\ntext \"warm-up\" at (0, 2)')",
   "show": "line: (0, 0), (1, 0.4), (2, 0.8), (3, 1.2), (4, 1.6), (5, 2), (6, 1.809), (7, 1.309), (8, 0.691), (9, 0.191), (10, 0)\nupright band from 0 to 5\ntext \"warm-up\" at (0, 2)",
   "input": "draw(ax, 10, 5, 2)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0.003333), (2, 0.006667), (3, 0.01), (4, 0.009045), (5, 0.006545), (6, 0.003455), (7, 0.0009549), (8, 0)\\nupright band from 0 to 3\\ntext \"warm-up\" at (0, 0.01)')",
   "show": "line: (0, 0), (1, 0.003333), (2, 0.006667), (3, 0.01), (4, 0.009045), (5, 0.006545), (6, 0.003455), (7, 0.0009549), (8, 0)\nupright band from 0 to 3\ntext \"warm-up\" at (0, 0.01)",
   "input": "draw(ax, 8, 3, 0.01)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0.25), (2, 0.5), (3, 0.75), (4, 1), (5, 0)\\nupright band from 0 to 4\\ntext \"warm-up\" at (0, 1)')",
   "show": "line: (0, 0), (1, 0.25), (2, 0.5), (3, 0.75), (4, 1), (5, 0)\nupright band from 0 to 4\ntext \"warm-up\" at (0, 1)",
   "input": "draw(ax, 5, 4, 1)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 1.5), (2, 3), (3, 2.927), (4, 2.714), (5, 2.382), (6, 1.964), (7, 1.5), (8, 1.036), (9, 0.6183), (10, 0.2865), (11, 0.07342), (12, 0)\\nupright band from 0 to 2\\ntext \"warm-up\" at (0, 3)')",
   "show": "line: (0, 0), (1, 1.5), (2, 3), (3, 2.927), (4, 2.714), (5, 2.382), (6, 1.964), (7, 1.5), (8, 1.036), (9, 0.6183), (10, 0.2865), (11, 0.07342), (12, 0)\nupright band from 0 to 2\ntext \"warm-up\" at (0, 3)",
   "input": "draw(ax, 12, 2, 3)"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0.04), (2, 0.08), (3, 0.12), (4, 0.16), (5, 0.2), (6, 0.1951), (7, 0.1809), (8, 0.1588), (9, 0.1309), (10, 0.1), (11, 0.0691), (12, 0.04122), (13, 0.0191), (14, 0.004894), (15, 0)\\nupright band from 0 to 5\\ntext \"warm-up\" at (0, 0.2)')",
   "show": "line: (0, 0), (1, 0.04), (2, 0.08), (3, 0.12), (4, 0.16), (5, 0.2), (6, 0.1951), (7, 0.1809), (8, 0.1588), (9, 0.1309), (10, 0.1), (11, 0.0691), (12, 0.04122), (13, 0.0191), (14, 0.004894), (15, 0)\nupright band from 0 to 5\ntext \"warm-up\" at (0, 0.2)",
   "input": "draw(ax, 15, 5, 0.2)"
  }
 ],
 "myMargin": [
  {
   "want": "Chart('dots: (7, 7), (8, 6), (9, 9)\\ndots: (2, 3), (3, 1), (3, 3)\\ncontour lines at -1, 0, 1\\nline -1: x from 0 to 6, y from 0 to 6\\nline 0: x from 0 to 10, y from 0 to 10\\nline 1: x from 4 to 10, y from 4 to 10\\ndots: (7, 7), (8, 6), (3, 3)')",
   "show": "dots: (7, 7), (8, 6), (9, 9)\ndots: (2, 3), (3, 1), (3, 3)\ncontour lines at -1, 0, 1\nline -1: x from 0 to 6, y from 0 to 6\nline 0: x from 0 to 10, y from 0 to 10\nline 1: x from 4 to 10, y from 4 to 10\ndots: (7, 7), (8, 6), (3, 3)",
   "input": "draw(ax, [[7, 7], [8, 6], [9, 9], [2, 3], [3, 1], [3, 3]], [1, 1, 1, -1, -1, -1], [0.25, 0.25], -2.5)"
  },
  {
   "want": "Chart('dots: (6, 5)\\ndots: (2, 5)\\ncontour lines at -1, 0, 1\\nline -1: x from 2 to 2, y from 0 to 10\\nline 0: x from 4 to 4, y from 0 to 10\\nline 1: x from 6 to 6, y from 0 to 10\\ndots: (6, 5), (2, 5)')",
   "show": "dots: (6, 5)\ndots: (2, 5)\ncontour lines at -1, 0, 1\nline -1: x from 2 to 2, y from 0 to 10\nline 0: x from 4 to 4, y from 0 to 10\nline 1: x from 6 to 6, y from 0 to 10\ndots: (6, 5), (2, 5)",
   "input": "draw(ax, [[6, 5], [2, 5]], [1, -1], [0.5, 0], -2)"
  },
  {
   "want": "Chart('dots: (5, 8)\\ndots: (5, 2), (1, 1)\\ncontour lines at -1, 0, 1\\nline -1: x from 0 to 10, y from 2 to 2\\nline 0: x from 0 to 10, y from 5.01 to 5.01\\nline 1: x from 0 to 10, y from 8.01 to 8.01\\ndots: (5, 8), (5, 2)')",
   "show": "dots: (5, 8)\ndots: (5, 2), (1, 1)\ncontour lines at -1, 0, 1\nline -1: x from 0 to 10, y from 2 to 2\nline 0: x from 0 to 10, y from 5.01 to 5.01\nline 1: x from 0 to 10, y from 8.01 to 8.01\ndots: (5, 8), (5, 2)",
   "input": "draw(ax, [[5, 8], [5, 2], [1, 1]], [1, -1, -1], [0, 0.333], -1.667)"
  },
  {
   "want": "Chart('dots: (8, 8), (9, 9), (6, 6)\\ndots: (2, 2)\\ncontour lines at -1, 0, 1\\nline -1: x from 0 to 4, y from 0 to 4\\nline 0: x from 0 to 8, y from 0 to 8\\nline 1: x from 2 to 10, y from 2 to 10\\ndots: (6, 6), (2, 2)')",
   "show": "dots: (8, 8), (9, 9), (6, 6)\ndots: (2, 2)\ncontour lines at -1, 0, 1\nline -1: x from 0 to 4, y from 0 to 4\nline 0: x from 0 to 8, y from 0 to 8\nline 1: x from 2 to 10, y from 2 to 10\ndots: (6, 6), (2, 2)",
   "input": "draw(ax, [[8, 8], [9, 9], [6, 6], [2, 2]], [1, 1, 1, -1], [0.25, 0.25], -2)"
  },
  {
   "want": "Chart('dots: (1, 9)\\ndots: (9, 1)\\ncontour lines at -1, 0, 1\\nline -1: x from 8 to 10, y from 0 to 2\\nline 0: x from 0 to 10, y from 0 to 10\\nline 1: x from 0 to 2, y from 8 to 10\\ndots: (1, 9), (9, 1)')",
   "show": "dots: (1, 9)\ndots: (9, 1)\ncontour lines at -1, 0, 1\nline -1: x from 8 to 10, y from 0 to 2\nline 0: x from 0 to 10, y from 0 to 10\nline 1: x from 0 to 2, y from 8 to 10\ndots: (1, 9), (9, 1)",
   "input": "draw(ax, [[1, 9], [9, 1]], [1, -1], [-0.125, 0.125], 0)"
  },
  {
   "want": "Chart('dots: (7, 1), (7, 9)\\ndots: (3, 5)\\ncontour lines at -1, 0, 1\\nline -1: x from 3 to 3, y from 0 to 10\\nline 0: x from 5 to 5, y from 0 to 10\\nline 1: x from 7 to 7, y from 0 to 10\\ndots: (7, 1), (7, 9), (3, 5)')",
   "show": "dots: (7, 1), (7, 9)\ndots: (3, 5)\ncontour lines at -1, 0, 1\nline -1: x from 3 to 3, y from 0 to 10\nline 0: x from 5 to 5, y from 0 to 10\nline 1: x from 7 to 7, y from 0 to 10\ndots: (7, 1), (7, 9), (3, 5)",
   "input": "draw(ax, [[7, 1], [7, 9], [3, 5]], [1, 1, -1], [0.5, 0], -2.5)"
  },
  {
   "want": "Chart('dots: (9, 9)\\ndots: (4, 4), (5, 5)\\ncontour lines at -1, 0, 1\\nline -1: x from 0 to 10, y from 0 to 10\\nline 0: x from 4 to 10, y from 4 to 10\\nline 1: x from 8 to 10, y from 8 to 10\\ndots: (5, 5), (9, 9)')",
   "show": "dots: (9, 9)\ndots: (4, 4), (5, 5)\ncontour lines at -1, 0, 1\nline -1: x from 0 to 10, y from 0 to 10\nline 0: x from 4 to 10, y from 4 to 10\nline 1: x from 8 to 10, y from 8 to 10\ndots: (5, 5), (9, 9)",
   "input": "draw(ax, [[4, 4], [5, 5], [9, 9]], [-1, -1, 1], [0.25, 0.25], -3.5)"
  },
  {
   "want": "Chart('dots: (10, 5), (6, 5)\\ndots: (4, 5), (0, 5)\\ncontour lines at -1, 0, 1\\nline -1: x from 4 to 4, y from 0 to 10\\nline 0: x from 5 to 5, y from 0 to 10\\nline 1: x from 6 to 6, y from 0 to 10\\ndots: (6, 5), (4, 5)')",
   "show": "dots: (10, 5), (6, 5)\ndots: (4, 5), (0, 5)\ncontour lines at -1, 0, 1\nline -1: x from 4 to 4, y from 0 to 10\nline 0: x from 5 to 5, y from 0 to 10\nline 1: x from 6 to 6, y from 0 to 10\ndots: (6, 5), (4, 5)",
   "input": "draw(ax, [[10, 5], [6, 5], [4, 5], [0, 5]], [1, 1, -1, -1], [1, 0], -5)"
  }
 ],
 "myBiplot": [
  {
   "want": "Chart('dots: (-5.836, 0.3134), (-3.053, -0.1922), (0.6441, 0.3809), (2.512, -1.203), (5.733, 0.7012)\\ntext \"\" at (1.868, -1.584), with an arrow\\ntext \"visits\" at (1.868, -1.584)\\ntext \"\" at (2.306, 0.8259), with an arrow\\ntext \"cups\" at (2.306, 0.8259)\\ntext \"\" at (0.4378, 2.41), with an arrow\\ntext \"wait\" at (0.4378, 2.41)\\none unit is equally long on both axes')",
   "show": "dots: (-5.836, 0.3134), (-3.053, -0.1922), (0.6441, 0.3809), (2.512, -1.203), (5.733, 0.7012)\ntext \"\" at (1.868, -1.584), with an arrow\ntext \"visits\" at (1.868, -1.584)\ntext \"\" at (2.306, 0.8259), with an arrow\ntext \"cups\" at (2.306, 0.8259)\ntext \"\" at (0.4378, 2.41), with an arrow\ntext \"wait\" at (0.4378, 2.41)\none unit is equally long on both axes",
   "input": "draw(ax, [[2, 3, 1], [4, 5, 1], [6, 8, 2], [8, 9, 1], [9, 12, 3]], [\"visits\", \"cups\", \"wait\"])"
  },
  {
   "want": "Chart('dots: (-1.765, -0.3269), (-0.5883, 0.4576), (2.353, -0.1307)\\ntext \"\" at (2.942, -0.5883), with an arrow\\ntext \"a\" at (2.942, -0.5883)\\ntext \"\" at (0.5883, 2.942), with an arrow\\ntext \"b\" at (0.5883, 2.942)\\none unit is equally long on both axes')",
   "show": "dots: (-1.765, -0.3269), (-0.5883, 0.4576), (2.353, -0.1307)\ntext \"\" at (2.942, -0.5883), with an arrow\ntext \"a\" at (2.942, -0.5883)\ntext \"\" at (0.5883, 2.942), with an arrow\ntext \"b\" at (0.5883, 2.942)\none unit is equally long on both axes",
   "input": "draw(ax, [[1, 0], [2, 1], [5, 1]], [\"a\", \"b\"])"
  },
  {
   "want": "Chart('dots: (-3.139, 0.5231), (-1.162, -0.5231), (1.627, -0.9881), (2.674, 0.9881)\\ntext \"\" at (2.441, 1.744), with an arrow\\ntext \"x\" at (2.441, 1.744)\\ntext \"\" at (-1.744, 2.441), with an arrow\\ntext \"y\" at (-1.744, 2.441)\\none unit is equally long on both axes')",
   "show": "dots: (-3.139, 0.5231), (-1.162, -0.5231), (1.627, -0.9881), (2.674, 0.9881)\ntext \"\" at (2.441, 1.744), with an arrow\ntext \"x\" at (2.441, 1.744)\ntext \"\" at (-1.744, 2.441), with an arrow\ntext \"y\" at (-1.744, 2.441)\none unit is equally long on both axes",
   "input": "draw(ax, [[1, 5], [2, 3], [4, 1], [6, 2]], [\"x\", \"y\"])"
  },
  {
   "want": "Chart('dots: (-2.826, 0.002959), (-1.688, -2.144), (0.09067, 3.02), (4.423, -0.8783)\\ntext \"\" at (2.906, -0.4666), with an arrow\\ntext \"p\" at (2.906, -0.4666)\\ntext \"\" at (0.3822, -1.071), with an arrow\\ntext \"q\" at (0.3822, -1.071)\\ntext \"\" at (0.6387, 2.763), with an arrow\\ntext \"r\" at (0.6387, 2.763)\\none unit is equally long on both axes')",
   "show": "dots: (-2.826, 0.002959), (-1.688, -2.144), (0.09067, 3.02), (4.423, -0.8783)\ntext \"\" at (2.906, -0.4666), with an arrow\ntext \"p\" at (2.906, -0.4666)\ntext \"\" at (0.3822, -1.071), with an arrow\ntext \"q\" at (0.3822, -1.071)\ntext \"\" at (0.6387, 2.763), with an arrow\ntext \"r\" at (0.6387, 2.763)\none unit is equally long on both axes",
   "input": "draw(ax, [[0, 0, 1], [1, 3, 0], [2, 1, 5], [7, 2, 2]], [\"p\", \"q\", \"r\"])"
  },
  {
   "want": "Chart('dots: (-10.04, -0.4956), (0.05031, 0.9987), (9.987, -0.5031)\\ntext \"\" at (2.996, -0.1509), with an arrow\\ntext \"m\" at (2.996, -0.1509)\\ntext \"\" at (0.1509, 2.996), with an arrow\\ntext \"n\" at (0.1509, 2.996)\\none unit is equally long on both axes')",
   "show": "dots: (-10.04, -0.4956), (0.05031, 0.9987), (9.987, -0.5031)\ntext \"\" at (2.996, -0.1509), with an arrow\ntext \"m\" at (2.996, -0.1509)\ntext \"\" at (0.1509, 2.996), with an arrow\ntext \"n\" at (0.1509, 2.996)\none unit is equally long on both axes",
   "input": "draw(ax, [[10, 1], [20, 3], [30, 2]], [\"m\", \"n\"])"
  },
  {
   "want": "Chart('dots: (-4.092, -0.7876), (2.579, -1.07), (0.0798, 2.31), (1.433, -0.4525)\\ntext \"\" at (-0.6174, -0.07005), with an arrow\\ntext \"u\" at (-0.6174, -0.07005)\\ntext \"\" at (1.938, 2.243), with an arrow\\ntext \"v\" at (1.938, 2.243)\\ntext \"\" at (2.205, -1.991), with an arrow\\ntext \"w\" at (2.205, -1.991)\\none unit is equally long on both axes')",
   "show": "dots: (-4.092, -0.7876), (2.579, -1.07), (0.0798, 2.31), (1.433, -0.4525)\ntext \"\" at (-0.6174, -0.07005), with an arrow\ntext \"u\" at (-0.6174, -0.07005)\ntext \"\" at (1.938, 2.243), with an arrow\ntext \"v\" at (1.938, 2.243)\ntext \"\" at (2.205, -1.991), with an arrow\ntext \"w\" at (2.205, -1.991)\none unit is equally long on both axes",
   "input": "draw(ax, [[3, 1, 4], [1, 5, 9], [2, 6, 5], [3, 5, 8]], [\"u\", \"v\", \"w\"])"
  },
  {
   "want": "Chart('dots: (-4.068, -0.5098), (-0.8246, 1.064), (-0.4688, -0.3045), (5.362, -0.2498)\\ntext \"\" at (2.587, -1.519), with an arrow\\ntext \"tea\" at (2.587, -1.519)\\ntext \"\" at (1.519, 2.587), with an arrow\\ntext \"cake\" at (1.519, 2.587)\\none unit is equally long on both axes')",
   "show": "dots: (-4.068, -0.5098), (-0.8246, 1.064), (-0.4688, -0.3045), (5.362, -0.2498)\ntext \"\" at (2.587, -1.519), with an arrow\ntext \"tea\" at (2.587, -1.519)\ntext \"\" at (1.519, 2.587), with an arrow\ntext \"cake\" at (1.519, 2.587)\none unit is equally long on both axes",
   "input": "draw(ax, [[1, 2], [3, 5], [4, 4], [9, 7]], [\"tea\", \"cake\"])"
  },
  {
   "want": "Chart('dots: (-3.887, -1.267), (-4.915, 0.9123), (3.916, -1.888), (5.552, 1.358), (-0.6661, 0.884)\\ntext \"\" at (-1.585, 1.095), with an arrow\\ntext \"hot\" at (-1.585, 1.095)\\ntext \"\" at (2.498, 0.1374), with an arrow\\ntext \"iced\" at (2.498, 0.1374)\\ntext \"\" at (0.4994, 2.789), with an arrow\\ntext \"wait\" at (0.4994, 2.789)\\none unit is equally long on both axes')",
   "show": "dots: (-3.887, -1.267), (-4.915, 0.9123), (3.916, -1.888), (5.552, 1.358), (-0.6661, 0.884)\ntext \"\" at (-1.585, 1.095), with an arrow\ntext \"hot\" at (-1.585, 1.095)\ntext \"\" at (2.498, 0.1374), with an arrow\ntext \"iced\" at (2.498, 0.1374)\ntext \"\" at (0.4994, 2.789), with an arrow\ntext \"wait\" at (0.4994, 2.789)\none unit is equally long on both axes",
   "input": "draw(ax, [[5, 1, 0], [6, 0, 2], [0, 7, 1], [1, 9, 4], [3, 3, 3]], [\"hot\", \"iced\", \"wait\"])"
  }
 ],
 "myRuns": [
  {
   "want": "Chart('line: (3, 6), (4, 3.667), (5, 2.5), (6, 1.633), (7, 1.267), (8, 1.033) in lightgrey\\nline: (3, 5.667), (4, 3.833), (5, 2.233), (6, 1.6), (7, 1.1), (8, 0.9) in lightgrey\\nline: (3, 5.833), (4, 3.167), (5, 2.433), (6, 1.6), (7, 1.167), (8, 0.8) in lightgrey\\nline: (3, 5.833), (4, 3.556), (5, 2.389), (6, 1.611), (7, 1.178), (8, 0.9111) in tab:blue\\ny scale: log')",
   "show": "line: (3, 6), (4, 3.667), (5, 2.5), (6, 1.633), (7, 1.267), (8, 1.033) in lightgrey\nline: (3, 5.667), (4, 3.833), (5, 2.233), (6, 1.6), (7, 1.1), (8, 0.9) in lightgrey\nline: (3, 5.833), (4, 3.167), (5, 2.433), (6, 1.6), (7, 1.167), (8, 0.8) in lightgrey\nline: (3, 5.833), (4, 3.556), (5, 2.389), (6, 1.611), (7, 1.178), (8, 0.9111) in tab:blue\ny scale: log",
   "input": "draw(ax, [[9, 5, 4, 2, 1.5, 1.4, 0.9, 0.8], [8, 6, 3, 2.5, 1.2, 1.1, 1, 0.6], [10, 4, 3.5, 2, 1.8, 1, 0.7, 0.7]], 3)"
  },
  {
   "want": "Chart('line: (2, 3), (3, 1.5) in lightgrey\\nline: (2, 3), (3, 1.5) in tab:blue\\ny scale: log')",
   "show": "line: (2, 3), (3, 1.5) in lightgrey\nline: (2, 3), (3, 1.5) in tab:blue\ny scale: log",
   "input": "draw(ax, [[4, 2, 1]], 2)"
  },
  {
   "want": "Chart('line: (1, 8), (2, 4), (3, 2), (4, 1) in lightgrey\\nline: (1, 6), (2, 6), (3, 2), (4, 2) in lightgrey\\nline: (1, 7), (2, 5), (3, 2), (4, 1.5) in tab:blue\\ny scale: log')",
   "show": "line: (1, 8), (2, 4), (3, 2), (4, 1) in lightgrey\nline: (1, 6), (2, 6), (3, 2), (4, 2) in lightgrey\nline: (1, 7), (2, 5), (3, 2), (4, 1.5) in tab:blue\ny scale: log",
   "input": "draw(ax, [[8, 4, 2, 1], [6, 6, 2, 2]], 1)"
  },
  {
   "want": "Chart('line: (4, 2.5) in lightgrey\\nline: (4, 2.5) in lightgrey\\nline: (4, 2.5) in tab:blue\\ny scale: log')",
   "show": "line: (4, 2.5) in lightgrey\nline: (4, 2.5) in lightgrey\nline: (4, 2.5) in tab:blue\ny scale: log",
   "input": "draw(ax, [[1, 2, 3, 4], [4, 3, 2, 1]], 4)"
  },
  {
   "want": "Chart('line: (2, 5.5), (3, 5.5), (4, 5.5), (5, 5.5) in lightgrey\\nline: (2, 5.5), (3, 5.5), (4, 5.5), (5, 5.5) in tab:blue\\ny scale: log')",
   "show": "line: (2, 5.5), (3, 5.5), (4, 5.5), (5, 5.5) in lightgrey\nline: (2, 5.5), (3, 5.5), (4, 5.5), (5, 5.5) in tab:blue\ny scale: log",
   "input": "draw(ax, [[10, 1, 10, 1, 10]], 2)"
  },
  {
   "want": "Chart('line: (2, 55), (3, 5.5) in lightgrey\\nline: (2, 35), (3, 11) in lightgrey\\nline: (2, 60), (3, 21.5) in lightgrey\\nline: (2, 50), (3, 12.67) in tab:blue\\ny scale: log')",
   "show": "line: (2, 55), (3, 5.5) in lightgrey\nline: (2, 35), (3, 11) in lightgrey\nline: (2, 60), (3, 21.5) in lightgrey\nline: (2, 50), (3, 12.67) in tab:blue\ny scale: log",
   "input": "draw(ax, [[100, 10, 1], [50, 20, 2], [80, 40, 3]], 2)"
  },
  {
   "want": "Chart('line: (3, 5), (4, 5), (5, 5) in lightgrey\\nline: (3, 1), (4, 1), (5, 1) in lightgrey\\nline: (3, 3), (4, 3), (5, 3) in tab:blue\\ny scale: log')",
   "show": "line: (3, 5), (4, 5), (5, 5) in lightgrey\nline: (3, 1), (4, 1), (5, 1) in lightgrey\nline: (3, 3), (4, 3), (5, 3) in tab:blue\ny scale: log",
   "input": "draw(ax, [[5, 5, 5, 5, 5], [1, 1, 1, 1, 1]], 3)"
  },
  {
   "want": "Chart('line: (3, 6), (4, 6), (5, 6), (6, 6) in lightgrey\\nline: (3, 6), (4, 6), (5, 6), (6, 6) in tab:blue\\ny scale: log')",
   "show": "line: (3, 6), (4, 6), (5, 6), (6, 6) in lightgrey\nline: (3, 6), (4, 6), (5, 6), (6, 6) in tab:blue\ny scale: log",
   "input": "draw(ax, [[3, 6, 9, 3, 6, 9]], 3)"
  }
 ],
 "myFits": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: degree 1\\nerror 2.36\\nline: (0, 3.089), (0.1224, 3.17), (0.2449, 3.251), (0.3673, 3.332), (0.4898, 3.413), (0.6122, 3.494), (0.7347, 3.575), (0.8571, 3.656), (0.9796, 3.737), (1.102, 3.817), (1.224, 3.898), (1.347, 3.979), (1.469, 4.06), (1.592, 4.141), (1.714, 4.222), (1.837, 4.303), (1.959, 4.384), (2.082, 4.465), (2.204, 4.546), (2.327, 4.626), (2.449, 4.707), (2.571, 4.788), (2.694, 4.869), (2.816, 4.95), (2.939, 5.031), (3.061, 5.112), (3.184, 5.193), (3.306, 5.274), (3.429, 5.355), (3.551, 5.435), (3.673, 5.516), (3.796, 5.597), (3.918, 5.678), (4.041, 5.759), (4.163, 5.84), (4.286, 5.921), (4.408, 6.002), (4.531, 6.083), (4.653, 6.164), (4.776, 6.245), (4.898, 6.325), (5.02, 6.406), (5.143, 6.487), (5.265, 6.568), (5.388, 6.649), (5.51, 6.73), (5.633, 6.811), (5.755, 6.892), (5.878, 6.973), (6, 7.054)\\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\\ny axis: from -1 to 9.5\\n--- chart 2 of 3, row 1, column 2\\ntitle: degree 2\\nerror 0.09\\nline: (0, 0.9167), (0.1224, 1.31), (0.2449, 1.691), (0.3673, 2.058), (0.4898, 2.413), (0.6122, 2.755), (0.7347, 3.083), (0.8571, 3.398), (0.9796, 3.701), (1.102, 3.99), (1.224, 4.267), (1.347, 4.53), (1.469, 4.78), (1.592, 5.018), (1.714, 5.242), (1.837, 5.453), (1.959, 5.651), (2.082, 5.836), (2.204, 6.008), (2.327, 6.167), (2.449, 6.314), (2.571, 6.447), (2.694, 6.567), (2.816, 6.674), (2.939, 6.767), (3.061, 6.848), (3.184, 6.916), (3.306, 6.971), (3.429, 7.013), (3.551, 7.042), (3.673, 7.057), (3.796, 7.06), (3.918, 7.05), (4.041, 7.026), (4.163, 6.99), (4.286, 6.941), (4.408, 6.878), (4.531, 6.803), (4.653, 6.714), (4.776, 6.613), (4.898, 6.498), (5.02, 6.371), (5.143, 6.23), (5.265, 6.076), (5.388, 5.91), (5.51, 5.73), (5.633, 5.537), (5.755, 5.332), (5.878, 5.113), (6, 4.881)\\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\\ny axis: from -1 to 9.5\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: degree 5\\nerror 0.07\\nline: (0, 0.9767), (0.1224, 1.36), (0.2449, 1.722), (0.3673, 2.067), (0.4898, 2.396), (0.6122, 2.711), (0.7347, 3.015), (0.8571, 3.309), (0.9796, 3.593), (1.102, 3.869), (1.224, 4.137), (1.347, 4.397), (1.469, 4.65), (1.592, 4.895), (1.714, 5.132), (1.837, 5.36), (1.959, 5.58), (2.082, 5.79), (2.204, 5.989), (2.327, 6.177), (2.449, 6.353), (2.571, 6.515), (2.694, 6.663), (2.816, 6.796), (2.939, 6.913), (3.061, 7.013), (3.184, 7.095), (3.306, 7.159), (3.429, 7.204), (3.551, 7.229), (3.673, 7.234), (3.796, 7.22), (3.918, 7.185), (4.041, 7.131), (4.163, 7.057), (4.286, 6.966), (4.408, 6.857), (4.531, 6.732), (4.653, 6.593), (4.776, 6.441), (4.898, 6.28), (5.02, 6.111), (5.143, 5.939), (5.265, 5.766), (5.388, 5.596), (5.51, 5.435), (5.633, 5.286), (5.755, 5.156), (5.878, 5.051), (6, 4.977)\\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\\ny axis: from -1 to 9.5\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: degree 1\nerror 2.36\nline: (0, 3.089), (0.1224, 3.17), (0.2449, 3.251), (0.3673, 3.332), (0.4898, 3.413), (0.6122, 3.494), (0.7347, 3.575), (0.8571, 3.656), (0.9796, 3.737), (1.102, 3.817), (1.224, 3.898), (1.347, 3.979), (1.469, 4.06), (1.592, 4.141), (1.714, 4.222), (1.837, 4.303), (1.959, 4.384), (2.082, 4.465), (2.204, 4.546), (2.327, 4.626), (2.449, 4.707), (2.571, 4.788), (2.694, 4.869), (2.816, 4.95), (2.939, 5.031), (3.061, 5.112), (3.184, 5.193), (3.306, 5.274), (3.429, 5.355), (3.551, 5.435), (3.673, 5.516), (3.796, 5.597), (3.918, 5.678), (4.041, 5.759), (4.163, 5.84), (4.286, 5.921), (4.408, 6.002), (4.531, 6.083), (4.653, 6.164), (4.776, 6.245), (4.898, 6.325), (5.02, 6.406), (5.143, 6.487), (5.265, 6.568), (5.388, 6.649), (5.51, 6.73), (5.633, 6.811), (5.755, 6.892), (5.878, 6.973), (6, 7.054)\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\ny axis: from -1 to 9.5\n--- chart 2 of 3, row 1, column 2\ntitle: degree 2\nerror 0.09\nline: (0, 0.9167), (0.1224, 1.31), (0.2449, 1.691), (0.3673, 2.058), (0.4898, 2.413), (0.6122, 2.755), (0.7347, 3.083), (0.8571, 3.398), (0.9796, 3.701), (1.102, 3.99), (1.224, 4.267), (1.347, 4.53), (1.469, 4.78), (1.592, 5.018), (1.714, 5.242), (1.837, 5.453), (1.959, 5.651), (2.082, 5.836), (2.204, 6.008), (2.327, 6.167), (2.449, 6.314), (2.571, 6.447), (2.694, 6.567), (2.816, 6.674), (2.939, 6.767), (3.061, 6.848), (3.184, 6.916), (3.306, 6.971), (3.429, 7.013), (3.551, 7.042), (3.673, 7.057), (3.796, 7.06), (3.918, 7.05), (4.041, 7.026), (4.163, 6.99), (4.286, 6.941), (4.408, 6.878), (4.531, 6.803), (4.653, 6.714), (4.776, 6.613), (4.898, 6.498), (5.02, 6.371), (5.143, 6.23), (5.265, 6.076), (5.388, 5.91), (5.51, 5.73), (5.633, 5.537), (5.755, 5.332), (5.878, 5.113), (6, 4.881)\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\ny axis: from -1 to 9.5\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: degree 5\nerror 0.07\nline: (0, 0.9767), (0.1224, 1.36), (0.2449, 1.722), (0.3673, 2.067), (0.4898, 2.396), (0.6122, 2.711), (0.7347, 3.015), (0.8571, 3.309), (0.9796, 3.593), (1.102, 3.869), (1.224, 4.137), (1.347, 4.397), (1.469, 4.65), (1.592, 4.895), (1.714, 5.132), (1.837, 5.36), (1.959, 5.58), (2.082, 5.79), (2.204, 5.989), (2.327, 6.177), (2.449, 6.353), (2.571, 6.515), (2.694, 6.663), (2.816, 6.796), (2.939, 6.913), (3.061, 7.013), (3.184, 7.095), (3.306, 7.159), (3.429, 7.204), (3.551, 7.229), (3.673, 7.234), (3.796, 7.22), (3.918, 7.185), (4.041, 7.131), (4.163, 7.057), (4.286, 6.966), (4.408, 6.857), (4.531, 6.732), (4.653, 6.593), (4.776, 6.441), (4.898, 6.28), (5.02, 6.111), (5.143, 5.939), (5.265, 5.766), (5.388, 5.596), (5.51, 5.435), (5.633, 5.286), (5.755, 5.156), (5.878, 5.051), (6, 4.977)\ndots: (0, 1), (1, 3.5), (2, 6), (3, 6.5), (4, 7.5), (5, 6), (6, 5)\ny axis: from -1 to 9.5\nshares its y axis with another chart",
   "input": "draw(fig, [0, 1, 2, 3, 4, 5, 6], [1, 3.5, 6, 6.5, 7.5, 6, 5], [1, 2, 5])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 1.27\\nline: (0, -1.1), (0.06122, -0.9071), (0.1224, -0.7143), (0.1837, -0.5214), (0.2449, -0.3286), (0.3061, -0.1357), (0.3673, 0.05714), (0.4286, 0.25), (0.4898, 0.4429), (0.551, 0.6357), (0.6122, 0.8286), (0.6735, 1.021), (0.7347, 1.214), (0.7959, 1.407), (0.8571, 1.6), (0.9184, 1.793), (0.9796, 1.986), (1.041, 2.179), (1.102, 2.371), (1.163, 2.564), (1.224, 2.757), (1.286, 2.95), (1.347, 3.143), (1.408, 3.336), (1.469, 3.529), (1.531, 3.721), (1.592, 3.914), (1.653, 4.107), (1.714, 4.3), (1.776, 4.493), (1.837, 4.686), (1.898, 4.879), (1.959, 5.071), (2.02, 5.264), (2.082, 5.457), (2.143, 5.65), (2.204, 5.843), (2.265, 6.036), (2.327, 6.229), (2.388, 6.421), (2.449, 6.614), (2.51, 6.807), (2.571, 7), (2.633, 7.193), (2.694, 7.386), (2.755, 7.579), (2.816, 7.771), (2.878, 7.964), (2.939, 8.157), (3, 8.35)\\ndots: (0, 0), (1, 1), (2, 4), (3, 9.5)\\ny axis: from -2 to 11.5\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 2\\nerror 0.00\\nline: (0, 0.025), (0.06122, 0.01544), (0.1224, 0.01432), (0.1837, 0.02163), (0.2449, 0.03737), (0.3061, 0.06155), (0.3673, 0.09416), (0.4286, 0.1352), (0.4898, 0.1847), (0.551, 0.2426), (0.6122, 0.3089), (0.6735, 0.3837), (0.7347, 0.4669), (0.7959, 0.5586), (0.8571, 0.6587), (0.9184, 0.7672), (0.9796, 0.8841), (1.041, 1.01), (1.102, 1.143), (1.163, 1.286), (1.224, 1.436), (1.286, 1.595), (1.347, 1.763), (1.408, 1.939), (1.469, 2.123), (1.531, 2.316), (1.592, 2.518), (1.653, 2.727), (1.714, 2.945), (1.776, 3.172), (1.837, 3.407), (1.898, 3.65), (1.959, 3.902), (2.02, 4.163), (2.082, 4.431), (2.143, 4.709), (2.204, 4.994), (2.265, 5.288), (2.327, 5.591), (2.388, 5.902), (2.449, 6.221), (2.51, 6.549), (2.571, 6.885), (2.633, 7.23), (2.694, 7.583), (2.755, 7.945), (2.816, 8.314), (2.878, 8.693), (2.939, 9.08), (3, 9.475)\\ndots: (0, 0), (1, 1), (2, 4), (3, 9.5)\\ny axis: from -2 to 11.5\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 1.27\nline: (0, -1.1), (0.06122, -0.9071), (0.1224, -0.7143), (0.1837, -0.5214), (0.2449, -0.3286), (0.3061, -0.1357), (0.3673, 0.05714), (0.4286, 0.25), (0.4898, 0.4429), (0.551, 0.6357), (0.6122, 0.8286), (0.6735, 1.021), (0.7347, 1.214), (0.7959, 1.407), (0.8571, 1.6), (0.9184, 1.793), (0.9796, 1.986), (1.041, 2.179), (1.102, 2.371), (1.163, 2.564), (1.224, 2.757), (1.286, 2.95), (1.347, 3.143), (1.408, 3.336), (1.469, 3.529), (1.531, 3.721), (1.592, 3.914), (1.653, 4.107), (1.714, 4.3), (1.776, 4.493), (1.837, 4.686), (1.898, 4.879), (1.959, 5.071), (2.02, 5.264), (2.082, 5.457), (2.143, 5.65), (2.204, 5.843), (2.265, 6.036), (2.327, 6.229), (2.388, 6.421), (2.449, 6.614), (2.51, 6.807), (2.571, 7), (2.633, 7.193), (2.694, 7.386), (2.755, 7.579), (2.816, 7.771), (2.878, 7.964), (2.939, 8.157), (3, 8.35)\ndots: (0, 0), (1, 1), (2, 4), (3, 9.5)\ny axis: from -2 to 11.5\n--- chart 2 of 2, row 1, column 2\ntitle: degree 2\nerror 0.00\nline: (0, 0.025), (0.06122, 0.01544), (0.1224, 0.01432), (0.1837, 0.02163), (0.2449, 0.03737), (0.3061, 0.06155), (0.3673, 0.09416), (0.4286, 0.1352), (0.4898, 0.1847), (0.551, 0.2426), (0.6122, 0.3089), (0.6735, 0.3837), (0.7347, 0.4669), (0.7959, 0.5586), (0.8571, 0.6587), (0.9184, 0.7672), (0.9796, 0.8841), (1.041, 1.01), (1.102, 1.143), (1.163, 1.286), (1.224, 1.436), (1.286, 1.595), (1.347, 1.763), (1.408, 1.939), (1.469, 2.123), (1.531, 2.316), (1.592, 2.518), (1.653, 2.727), (1.714, 2.945), (1.776, 3.172), (1.837, 3.407), (1.898, 3.65), (1.959, 3.902), (2.02, 4.163), (2.082, 4.431), (2.143, 4.709), (2.204, 4.994), (2.265, 5.288), (2.327, 5.591), (2.388, 5.902), (2.449, 6.221), (2.51, 6.549), (2.571, 6.885), (2.633, 7.23), (2.694, 7.583), (2.755, 7.945), (2.816, 8.314), (2.878, 8.693), (2.939, 9.08), (3, 9.475)\ndots: (0, 0), (1, 1), (2, 4), (3, 9.5)\ny axis: from -2 to 11.5\nshares its y axis with another chart",
   "input": "draw(fig, [0, 1, 2, 3], [0, 1, 4, 9.5], [1, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 0.12\\nline: (1, 2), (1.082, 2.176), (1.163, 2.351), (1.245, 2.527), (1.327, 2.702), (1.408, 2.878), (1.49, 3.053), (1.571, 3.229), (1.653, 3.404), (1.735, 3.58), (1.816, 3.755), (1.898, 3.931), (1.98, 4.106), (2.061, 4.282), (2.143, 4.457), (2.224, 4.633), (2.306, 4.808), (2.388, 4.984), (2.469, 5.159), (2.551, 5.335), (2.633, 5.51), (2.714, 5.686), (2.796, 5.861), (2.878, 6.037), (2.959, 6.212), (3.041, 6.388), (3.122, 6.563), (3.204, 6.739), (3.286, 6.914), (3.367, 7.09), (3.449, 7.265), (3.531, 7.441), (3.612, 7.616), (3.694, 7.792), (3.776, 7.967), (3.857, 8.143), (3.939, 8.318), (4.02, 8.494), (4.102, 8.669), (4.184, 8.845), (4.265, 9.02), (4.347, 9.196), (4.429, 9.371), (4.51, 9.547), (4.592, 9.722), (4.673, 9.898), (4.755, 10.07), (4.837, 10.25), (4.918, 10.42), (5, 10.6)\\ndots: (1, 2), (2, 4.5), (3, 6), (4, 8), (5, 11)\\ny axis: from 0 to 13\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 3\\nerror 0.00\\nline: (1, 2.014), (1.082, 2.266), (1.163, 2.506), (1.245, 2.736), (1.327, 2.955), (1.408, 3.165), (1.49, 3.365), (1.571, 3.557), (1.653, 3.74), (1.735, 3.916), (1.816, 4.085), (1.898, 4.248), (1.98, 4.405), (2.061, 4.556), (2.143, 4.702), (2.224, 4.845), (2.306, 4.983), (2.388, 5.118), (2.469, 5.251), (2.551, 5.381), (2.633, 5.51), (2.714, 5.638), (2.796, 5.766), (2.878, 5.893), (2.959, 6.021), (3.041, 6.151), (3.122, 6.282), (3.204, 6.415), (3.286, 6.551), (3.367, 6.69), (3.449, 6.833), (3.531, 6.981), (3.612, 7.134), (3.694, 7.292), (3.776, 7.456), (3.857, 7.627), (3.939, 7.804), (4.02, 7.99), (4.102, 8.184), (4.184, 8.386), (4.265, 8.598), (4.347, 8.82), (4.429, 9.052), (4.51, 9.295), (4.592, 9.55), (4.673, 9.817), (4.755, 10.1), (4.837, 10.39), (4.918, 10.69), (5, 11.01)\\ndots: (1, 2), (2, 4.5), (3, 6), (4, 8), (5, 11)\\ny axis: from 0 to 13\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 0.12\nline: (1, 2), (1.082, 2.176), (1.163, 2.351), (1.245, 2.527), (1.327, 2.702), (1.408, 2.878), (1.49, 3.053), (1.571, 3.229), (1.653, 3.404), (1.735, 3.58), (1.816, 3.755), (1.898, 3.931), (1.98, 4.106), (2.061, 4.282), (2.143, 4.457), (2.224, 4.633), (2.306, 4.808), (2.388, 4.984), (2.469, 5.159), (2.551, 5.335), (2.633, 5.51), (2.714, 5.686), (2.796, 5.861), (2.878, 6.037), (2.959, 6.212), (3.041, 6.388), (3.122, 6.563), (3.204, 6.739), (3.286, 6.914), (3.367, 7.09), (3.449, 7.265), (3.531, 7.441), (3.612, 7.616), (3.694, 7.792), (3.776, 7.967), (3.857, 8.143), (3.939, 8.318), (4.02, 8.494), (4.102, 8.669), (4.184, 8.845), (4.265, 9.02), (4.347, 9.196), (4.429, 9.371), (4.51, 9.547), (4.592, 9.722), (4.673, 9.898), (4.755, 10.07), (4.837, 10.25), (4.918, 10.42), (5, 10.6)\ndots: (1, 2), (2, 4.5), (3, 6), (4, 8), (5, 11)\ny axis: from 0 to 13\n--- chart 2 of 2, row 1, column 2\ntitle: degree 3\nerror 0.00\nline: (1, 2.014), (1.082, 2.266), (1.163, 2.506), (1.245, 2.736), (1.327, 2.955), (1.408, 3.165), (1.49, 3.365), (1.571, 3.557), (1.653, 3.74), (1.735, 3.916), (1.816, 4.085), (1.898, 4.248), (1.98, 4.405), (2.061, 4.556), (2.143, 4.702), (2.224, 4.845), (2.306, 4.983), (2.388, 5.118), (2.469, 5.251), (2.551, 5.381), (2.633, 5.51), (2.714, 5.638), (2.796, 5.766), (2.878, 5.893), (2.959, 6.021), (3.041, 6.151), (3.122, 6.282), (3.204, 6.415), (3.286, 6.551), (3.367, 6.69), (3.449, 6.833), (3.531, 6.981), (3.612, 7.134), (3.694, 7.292), (3.776, 7.456), (3.857, 7.627), (3.939, 7.804), (4.02, 7.99), (4.102, 8.184), (4.184, 8.386), (4.265, 8.598), (4.347, 8.82), (4.429, 9.052), (4.51, 9.295), (4.592, 9.55), (4.673, 9.817), (4.755, 10.1), (4.837, 10.39), (4.918, 10.69), (5, 11.01)\ndots: (1, 2), (2, 4.5), (3, 6), (4, 8), (5, 11)\ny axis: from 0 to 13\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3, 4, 5], [2, 4.5, 6, 8, 11], [1, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 3.54\\nline: (0, 3.05), (0.1224, 3.053), (0.2449, 3.056), (0.3673, 3.059), (0.4898, 3.062), (0.6122, 3.065), (0.7347, 3.068), (0.8571, 3.071), (0.9796, 3.074), (1.102, 3.078), (1.224, 3.081), (1.347, 3.084), (1.469, 3.087), (1.592, 3.09), (1.714, 3.093), (1.837, 3.096), (1.959, 3.099), (2.082, 3.102), (2.204, 3.105), (2.327, 3.108), (2.449, 3.111), (2.571, 3.114), (2.694, 3.117), (2.816, 3.12), (2.939, 3.123), (3.061, 3.127), (3.184, 3.13), (3.306, 3.133), (3.429, 3.136), (3.551, 3.139), (3.673, 3.142), (3.796, 3.145), (3.918, 3.148), (4.041, 3.151), (4.163, 3.154), (4.286, 3.157), (4.408, 3.16), (4.531, 3.163), (4.653, 3.166), (4.776, 3.169), (4.898, 3.172), (5.02, 3.176), (5.143, 3.179), (5.265, 3.182), (5.388, 3.185), (5.51, 3.188), (5.633, 3.191), (5.755, 3.194), (5.878, 3.197), (6, 3.2)\\ndots: (0, 5), (2, 1), (4, 1.5), (6, 5)\\ny axis: from -1 to 7\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 2\\nerror 0.03\\nline: (0, 4.925), (0.1224, 4.591), (0.2449, 4.27), (0.3673, 3.964), (0.4898, 3.672), (0.6122, 3.394), (0.7347, 3.13), (0.8571, 2.88), (0.9796, 2.644), (1.102, 2.422), (1.224, 2.215), (1.347, 2.021), (1.469, 1.841), (1.592, 1.676), (1.714, 1.524), (1.837, 1.386), (1.959, 1.263), (2.082, 1.154), (2.204, 1.058), (2.327, 0.977), (2.449, 0.9098), (2.571, 0.8566), (2.694, 0.8175), (2.816, 0.7925), (2.939, 0.7815), (3.061, 0.7845), (3.184, 0.8017), (3.306, 0.8328), (3.429, 0.8781), (3.551, 0.9373), (3.673, 1.011), (3.796, 1.098), (3.918, 1.2), (4.041, 1.315), (4.163, 1.445), (4.286, 1.588), (4.408, 1.746), (4.531, 1.918), (4.653, 2.103), (4.776, 2.303), (4.898, 2.517), (5.02, 2.745), (5.143, 2.987), (5.265, 3.243), (5.388, 3.513), (5.51, 3.798), (5.633, 4.096), (5.755, 4.408), (5.878, 4.735), (6, 5.075)\\ndots: (0, 5), (2, 1), (4, 1.5), (6, 5)\\ny axis: from -1 to 7\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 3.54\nline: (0, 3.05), (0.1224, 3.053), (0.2449, 3.056), (0.3673, 3.059), (0.4898, 3.062), (0.6122, 3.065), (0.7347, 3.068), (0.8571, 3.071), (0.9796, 3.074), (1.102, 3.078), (1.224, 3.081), (1.347, 3.084), (1.469, 3.087), (1.592, 3.09), (1.714, 3.093), (1.837, 3.096), (1.959, 3.099), (2.082, 3.102), (2.204, 3.105), (2.327, 3.108), (2.449, 3.111), (2.571, 3.114), (2.694, 3.117), (2.816, 3.12), (2.939, 3.123), (3.061, 3.127), (3.184, 3.13), (3.306, 3.133), (3.429, 3.136), (3.551, 3.139), (3.673, 3.142), (3.796, 3.145), (3.918, 3.148), (4.041, 3.151), (4.163, 3.154), (4.286, 3.157), (4.408, 3.16), (4.531, 3.163), (4.653, 3.166), (4.776, 3.169), (4.898, 3.172), (5.02, 3.176), (5.143, 3.179), (5.265, 3.182), (5.388, 3.185), (5.51, 3.188), (5.633, 3.191), (5.755, 3.194), (5.878, 3.197), (6, 3.2)\ndots: (0, 5), (2, 1), (4, 1.5), (6, 5)\ny axis: from -1 to 7\n--- chart 2 of 2, row 1, column 2\ntitle: degree 2\nerror 0.03\nline: (0, 4.925), (0.1224, 4.591), (0.2449, 4.27), (0.3673, 3.964), (0.4898, 3.672), (0.6122, 3.394), (0.7347, 3.13), (0.8571, 2.88), (0.9796, 2.644), (1.102, 2.422), (1.224, 2.215), (1.347, 2.021), (1.469, 1.841), (1.592, 1.676), (1.714, 1.524), (1.837, 1.386), (1.959, 1.263), (2.082, 1.154), (2.204, 1.058), (2.327, 0.977), (2.449, 0.9098), (2.571, 0.8566), (2.694, 0.8175), (2.816, 0.7925), (2.939, 0.7815), (3.061, 0.7845), (3.184, 0.8017), (3.306, 0.8328), (3.429, 0.8781), (3.551, 0.9373), (3.673, 1.011), (3.796, 1.098), (3.918, 1.2), (4.041, 1.315), (4.163, 1.445), (4.286, 1.588), (4.408, 1.746), (4.531, 1.918), (4.653, 2.103), (4.776, 2.303), (4.898, 2.517), (5.02, 2.745), (5.143, 2.987), (5.265, 3.243), (5.388, 3.513), (5.51, 3.798), (5.633, 4.096), (5.755, 4.408), (5.878, 4.735), (6, 5.075)\ndots: (0, 5), (2, 1), (4, 1.5), (6, 5)\ny axis: from -1 to 7\nshares its y axis with another chart",
   "input": "draw(fig, [0, 2, 4, 6], [5, 1, 1.5, 5], [1, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: degree 1\\nerror 2.92\\nline: (-2, -6.7), (-1.918, -6.422), (-1.837, -6.145), (-1.755, -5.867), (-1.673, -5.59), (-1.592, -5.312), (-1.51, -5.035), (-1.429, -4.757), (-1.347, -4.48), (-1.265, -4.202), (-1.184, -3.924), (-1.102, -3.647), (-1.02, -3.369), (-0.9388, -3.092), (-0.8571, -2.814), (-0.7755, -2.537), (-0.6939, -2.259), (-0.6122, -1.982), (-0.5306, -1.704), (-0.449, -1.427), (-0.3673, -1.149), (-0.2857, -0.8714), (-0.2041, -0.5939), (-0.1224, -0.3163), (-0.04082, -0.03878), (0.04082, 0.2388), (0.1224, 0.5163), (0.2041, 0.7939), (0.2857, 1.071), (0.3673, 1.349), (0.449, 1.627), (0.5306, 1.904), (0.6122, 2.182), (0.6939, 2.459), (0.7755, 2.737), (0.8571, 3.014), (0.9388, 3.292), (1.02, 3.569), (1.102, 3.847), (1.184, 4.124), (1.265, 4.402), (1.347, 4.68), (1.429, 4.957), (1.51, 5.235), (1.592, 5.512), (1.673, 5.79), (1.755, 6.067), (1.837, 6.345), (1.918, 6.622), (2, 6.9)\\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\\ny axis: from -10 to 10\\n--- chart 2 of 3, row 1, column 2\\ntitle: degree 2\\nerror 2.91\\nline: (-2, -6.843), (-1.918, -6.542), (-1.837, -6.243), (-1.755, -5.945), (-1.673, -5.647), (-1.592, -5.35), (-1.51, -5.055), (-1.429, -4.76), (-1.347, -4.466), (-1.265, -4.174), (-1.184, -3.882), (-1.102, -3.591), (-1.02, -3.301), (-0.9388, -3.012), (-0.8571, -2.724), (-0.7755, -2.437), (-0.6939, -2.151), (-0.6122, -1.866), (-0.5306, -1.581), (-0.449, -1.298), (-0.3673, -1.016), (-0.2857, -0.7344), (-0.2041, -0.454), (-0.1224, -0.1745), (-0.04082, 0.104), (0.04082, 0.3815), (0.1224, 0.6581), (0.2041, 0.9338), (0.2857, 1.208), (0.3673, 1.482), (0.449, 1.755), (0.5306, 2.027), (0.6122, 2.298), (0.6939, 2.568), (0.7755, 2.837), (0.8571, 3.105), (0.9388, 3.372), (1.02, 3.638), (1.102, 3.903), (1.184, 4.167), (1.265, 4.431), (1.347, 4.693), (1.429, 4.954), (1.51, 5.215), (1.592, 5.474), (1.673, 5.733), (1.755, 5.99), (1.837, 6.247), (1.918, 6.502), (2, 6.757)\\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\\ny axis: from -10 to 10\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: degree 3\\nerror 0.03\\nline: (-2, -8.043), (-1.918, -7.08), (-1.837, -6.195), (-1.755, -5.384), (-1.673, -4.644), (-1.592, -3.972), (-1.51, -3.364), (-1.429, -2.818), (-1.347, -2.33), (-1.265, -1.897), (-1.184, -1.516), (-1.102, -1.182), (-1.02, -0.894), (-0.9388, -0.6474), (-0.8571, -0.4394), (-0.7755, -0.2665), (-0.6939, -0.1256), (-0.6122, -0.01341), (-0.5306, 0.07335), (-0.449, 0.138), (-0.3673, 0.1836), (-0.2857, 0.2137), (-0.2041, 0.2314), (-0.1224, 0.24), (-0.04082, 0.2427), (0.04082, 0.2428), (0.1224, 0.2436), (0.2041, 0.2484), (0.2857, 0.2603), (0.3673, 0.2828), (0.449, 0.319), (0.5306, 0.3721), (0.6122, 0.4456), (0.6939, 0.5425), (0.7755, 0.6663), (0.8571, 0.8201), (0.9388, 1.007), (1.02, 1.231), (1.102, 1.495), (1.184, 1.801), (1.265, 2.154), (1.347, 2.557), (1.429, 3.013), (1.51, 3.524), (1.592, 4.095), (1.673, 4.729), (1.755, 5.429), (1.837, 6.198), (1.918, 7.04), (2, 7.957)\\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\\ny axis: from -10 to 10\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: degree 1\nerror 2.92\nline: (-2, -6.7), (-1.918, -6.422), (-1.837, -6.145), (-1.755, -5.867), (-1.673, -5.59), (-1.592, -5.312), (-1.51, -5.035), (-1.429, -4.757), (-1.347, -4.48), (-1.265, -4.202), (-1.184, -3.924), (-1.102, -3.647), (-1.02, -3.369), (-0.9388, -3.092), (-0.8571, -2.814), (-0.7755, -2.537), (-0.6939, -2.259), (-0.6122, -1.982), (-0.5306, -1.704), (-0.449, -1.427), (-0.3673, -1.149), (-0.2857, -0.8714), (-0.2041, -0.5939), (-0.1224, -0.3163), (-0.04082, -0.03878), (0.04082, 0.2388), (0.1224, 0.5163), (0.2041, 0.7939), (0.2857, 1.071), (0.3673, 1.349), (0.449, 1.627), (0.5306, 1.904), (0.6122, 2.182), (0.6939, 2.459), (0.7755, 2.737), (0.8571, 3.014), (0.9388, 3.292), (1.02, 3.569), (1.102, 3.847), (1.184, 4.124), (1.265, 4.402), (1.347, 4.68), (1.429, 4.957), (1.51, 5.235), (1.592, 5.512), (1.673, 5.79), (1.755, 6.067), (1.837, 6.345), (1.918, 6.622), (2, 6.9)\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\ny axis: from -10 to 10\n--- chart 2 of 3, row 1, column 2\ntitle: degree 2\nerror 2.91\nline: (-2, -6.843), (-1.918, -6.542), (-1.837, -6.243), (-1.755, -5.945), (-1.673, -5.647), (-1.592, -5.35), (-1.51, -5.055), (-1.429, -4.76), (-1.347, -4.466), (-1.265, -4.174), (-1.184, -3.882), (-1.102, -3.591), (-1.02, -3.301), (-0.9388, -3.012), (-0.8571, -2.724), (-0.7755, -2.437), (-0.6939, -2.151), (-0.6122, -1.866), (-0.5306, -1.581), (-0.449, -1.298), (-0.3673, -1.016), (-0.2857, -0.7344), (-0.2041, -0.454), (-0.1224, -0.1745), (-0.04082, 0.104), (0.04082, 0.3815), (0.1224, 0.6581), (0.2041, 0.9338), (0.2857, 1.208), (0.3673, 1.482), (0.449, 1.755), (0.5306, 2.027), (0.6122, 2.298), (0.6939, 2.568), (0.7755, 2.837), (0.8571, 3.105), (0.9388, 3.372), (1.02, 3.638), (1.102, 3.903), (1.184, 4.167), (1.265, 4.431), (1.347, 4.693), (1.429, 4.954), (1.51, 5.215), (1.592, 5.474), (1.673, 5.733), (1.755, 5.99), (1.837, 6.247), (1.918, 6.502), (2, 6.757)\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\ny axis: from -10 to 10\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: degree 3\nerror 0.03\nline: (-2, -8.043), (-1.918, -7.08), (-1.837, -6.195), (-1.755, -5.384), (-1.673, -4.644), (-1.592, -3.972), (-1.51, -3.364), (-1.429, -2.818), (-1.347, -2.33), (-1.265, -1.897), (-1.184, -1.516), (-1.102, -1.182), (-1.02, -0.894), (-0.9388, -0.6474), (-0.8571, -0.4394), (-0.7755, -0.2665), (-0.6939, -0.1256), (-0.6122, -0.01341), (-0.5306, 0.07335), (-0.449, 0.138), (-0.3673, 0.1836), (-0.2857, 0.2137), (-0.2041, 0.2314), (-0.1224, 0.24), (-0.04082, 0.2427), (0.04082, 0.2428), (0.1224, 0.2436), (0.2041, 0.2484), (0.2857, 0.2603), (0.3673, 0.2828), (0.449, 0.319), (0.5306, 0.3721), (0.6122, 0.4456), (0.6939, 0.5425), (0.7755, 0.6663), (0.8571, 0.8201), (0.9388, 1.007), (1.02, 1.231), (1.102, 1.495), (1.184, 1.801), (1.265, 2.154), (1.347, 2.557), (1.429, 3.013), (1.51, 3.524), (1.592, 4.095), (1.673, 4.729), (1.755, 5.429), (1.837, 6.198), (1.918, 7.04), (2, 7.957)\ndots: (-2, -8), (-1, -1), (0, 0.5), (1, 1), (2, 8)\ny axis: from -10 to 10\nshares its y axis with another chart",
   "input": "draw(fig, [-2, -1, 0, 1, 2], [-8, -1, 0.5, 1, 8], [1, 2, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 0.06\\nline: (1, 1.322), (1.143, 1.389), (1.286, 1.457), (1.429, 1.525), (1.571, 1.593), (1.714, 1.66), (1.857, 1.728), (2, 1.796), (2.143, 1.863), (2.286, 1.931), (2.429, 1.999), (2.571, 2.066), (2.714, 2.134), (2.857, 2.202), (3, 2.27), (3.143, 2.337), (3.286, 2.405), (3.429, 2.473), (3.571, 2.54), (3.714, 2.608), (3.857, 2.676), (4, 2.743), (4.143, 2.811), (4.286, 2.879), (4.429, 2.947), (4.571, 3.014), (4.714, 3.082), (4.857, 3.15), (5, 3.217), (5.143, 3.285), (5.286, 3.353), (5.429, 3.42), (5.571, 3.488), (5.714, 3.556), (5.857, 3.624), (6, 3.691), (6.143, 3.759), (6.286, 3.827), (6.429, 3.894), (6.571, 3.962), (6.714, 4.03), (6.857, 4.098), (7, 4.165), (7.143, 4.233), (7.286, 4.301), (7.429, 4.368), (7.571, 4.436), (7.714, 4.504), (7.857, 4.571), (8, 4.639)\\ndots: (1, 1), (2, 2), (4, 3), (8, 4.5)\\ny axis: from -1 to 6.5\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 2\\nerror 0.01\\nline: (1, 1.09), (1.143, 1.203), (1.286, 1.314), (1.429, 1.423), (1.571, 1.531), (1.714, 1.636), (1.857, 1.74), (2, 1.842), (2.143, 1.942), (2.286, 2.04), (2.429, 2.137), (2.571, 2.232), (2.714, 2.324), (2.857, 2.416), (3, 2.505), (3.143, 2.592), (3.286, 2.678), (3.429, 2.762), (3.571, 2.844), (3.714, 2.924), (3.857, 3.002), (4, 3.079), (4.143, 3.154), (4.286, 3.227), (4.429, 3.298), (4.571, 3.367), (4.714, 3.435), (4.857, 3.501), (5, 3.565), (5.143, 3.627), (5.286, 3.687), (5.429, 3.745), (5.571, 3.802), (5.714, 3.857), (5.857, 3.91), (6, 3.961), (6.143, 4.011), (6.286, 4.058), (6.429, 4.104), (6.571, 4.148), (6.714, 4.19), (6.857, 4.231), (7, 4.269), (7.143, 4.306), (7.286, 4.341), (7.429, 4.374), (7.571, 4.406), (7.714, 4.435), (7.857, 4.463), (8, 4.489)\\ndots: (1, 1), (2, 2), (4, 3), (8, 4.5)\\ny axis: from -1 to 6.5\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 0.06\nline: (1, 1.322), (1.143, 1.389), (1.286, 1.457), (1.429, 1.525), (1.571, 1.593), (1.714, 1.66), (1.857, 1.728), (2, 1.796), (2.143, 1.863), (2.286, 1.931), (2.429, 1.999), (2.571, 2.066), (2.714, 2.134), (2.857, 2.202), (3, 2.27), (3.143, 2.337), (3.286, 2.405), (3.429, 2.473), (3.571, 2.54), (3.714, 2.608), (3.857, 2.676), (4, 2.743), (4.143, 2.811), (4.286, 2.879), (4.429, 2.947), (4.571, 3.014), (4.714, 3.082), (4.857, 3.15), (5, 3.217), (5.143, 3.285), (5.286, 3.353), (5.429, 3.42), (5.571, 3.488), (5.714, 3.556), (5.857, 3.624), (6, 3.691), (6.143, 3.759), (6.286, 3.827), (6.429, 3.894), (6.571, 3.962), (6.714, 4.03), (6.857, 4.098), (7, 4.165), (7.143, 4.233), (7.286, 4.301), (7.429, 4.368), (7.571, 4.436), (7.714, 4.504), (7.857, 4.571), (8, 4.639)\ndots: (1, 1), (2, 2), (4, 3), (8, 4.5)\ny axis: from -1 to 6.5\n--- chart 2 of 2, row 1, column 2\ntitle: degree 2\nerror 0.01\nline: (1, 1.09), (1.143, 1.203), (1.286, 1.314), (1.429, 1.423), (1.571, 1.531), (1.714, 1.636), (1.857, 1.74), (2, 1.842), (2.143, 1.942), (2.286, 2.04), (2.429, 2.137), (2.571, 2.232), (2.714, 2.324), (2.857, 2.416), (3, 2.505), (3.143, 2.592), (3.286, 2.678), (3.429, 2.762), (3.571, 2.844), (3.714, 2.924), (3.857, 3.002), (4, 3.079), (4.143, 3.154), (4.286, 3.227), (4.429, 3.298), (4.571, 3.367), (4.714, 3.435), (4.857, 3.501), (5, 3.565), (5.143, 3.627), (5.286, 3.687), (5.429, 3.745), (5.571, 3.802), (5.714, 3.857), (5.857, 3.91), (6, 3.961), (6.143, 4.011), (6.286, 4.058), (6.429, 4.104), (6.571, 4.148), (6.714, 4.19), (6.857, 4.231), (7, 4.269), (7.143, 4.306), (7.286, 4.341), (7.429, 4.374), (7.571, 4.406), (7.714, 4.435), (7.857, 4.463), (8, 4.489)\ndots: (1, 1), (2, 2), (4, 3), (8, 4.5)\ny axis: from -1 to 6.5\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 4, 8], [1, 2, 3, 4.5], [1, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 0.24\\nline: (0, 2.6), (0.08163, 2.641), (0.1633, 2.682), (0.2449, 2.722), (0.3265, 2.763), (0.4082, 2.804), (0.4898, 2.845), (0.5714, 2.886), (0.6531, 2.927), (0.7347, 2.967), (0.8163, 3.008), (0.898, 3.049), (0.9796, 3.09), (1.061, 3.131), (1.143, 3.171), (1.224, 3.212), (1.306, 3.253), (1.388, 3.294), (1.469, 3.335), (1.551, 3.376), (1.633, 3.416), (1.714, 3.457), (1.796, 3.498), (1.878, 3.539), (1.959, 3.58), (2.041, 3.62), (2.122, 3.661), (2.204, 3.702), (2.286, 3.743), (2.367, 3.784), (2.449, 3.824), (2.531, 3.865), (2.612, 3.906), (2.694, 3.947), (2.776, 3.988), (2.857, 4.029), (2.939, 4.069), (3.02, 4.11), (3.102, 4.151), (3.184, 4.192), (3.265, 4.233), (3.347, 4.273), (3.429, 4.314), (3.51, 4.355), (3.592, 4.396), (3.673, 4.437), (3.755, 4.478), (3.837, 4.518), (3.918, 4.559), (4, 4.6)\\ndots: (0, 3), (1, 2.5), (2, 4), (3, 3.5), (4, 5)\\ny axis: from 0.5 to 7\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 2\\nerror 0.18\\nline: (0, 2.886), (0.08163, 2.881), (0.1633, 2.878), (0.2449, 2.877), (0.3265, 2.878), (0.4082, 2.88), (0.4898, 2.885), (0.5714, 2.892), (0.6531, 2.9), (0.7347, 2.91), (0.8163, 2.923), (0.898, 2.937), (0.9796, 2.953), (1.061, 2.971), (1.143, 2.991), (1.224, 3.012), (1.306, 3.036), (1.388, 3.062), (1.469, 3.089), (1.551, 3.119), (1.633, 3.15), (1.714, 3.183), (1.796, 3.218), (1.878, 3.255), (1.959, 3.294), (2.041, 3.335), (2.122, 3.378), (2.204, 3.422), (2.286, 3.469), (2.367, 3.517), (2.449, 3.568), (2.531, 3.62), (2.612, 3.674), (2.694, 3.73), (2.776, 3.788), (2.857, 3.848), (2.939, 3.91), (3.02, 3.973), (3.102, 4.039), (3.184, 4.106), (3.265, 4.176), (3.347, 4.247), (3.429, 4.32), (3.51, 4.395), (3.592, 4.472), (3.673, 4.551), (3.755, 4.632), (3.837, 4.715), (3.918, 4.799), (4, 4.886)\\ndots: (0, 3), (1, 2.5), (2, 4), (3, 3.5), (4, 5)\\ny axis: from 0.5 to 7\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 0.24\nline: (0, 2.6), (0.08163, 2.641), (0.1633, 2.682), (0.2449, 2.722), (0.3265, 2.763), (0.4082, 2.804), (0.4898, 2.845), (0.5714, 2.886), (0.6531, 2.927), (0.7347, 2.967), (0.8163, 3.008), (0.898, 3.049), (0.9796, 3.09), (1.061, 3.131), (1.143, 3.171), (1.224, 3.212), (1.306, 3.253), (1.388, 3.294), (1.469, 3.335), (1.551, 3.376), (1.633, 3.416), (1.714, 3.457), (1.796, 3.498), (1.878, 3.539), (1.959, 3.58), (2.041, 3.62), (2.122, 3.661), (2.204, 3.702), (2.286, 3.743), (2.367, 3.784), (2.449, 3.824), (2.531, 3.865), (2.612, 3.906), (2.694, 3.947), (2.776, 3.988), (2.857, 4.029), (2.939, 4.069), (3.02, 4.11), (3.102, 4.151), (3.184, 4.192), (3.265, 4.233), (3.347, 4.273), (3.429, 4.314), (3.51, 4.355), (3.592, 4.396), (3.673, 4.437), (3.755, 4.478), (3.837, 4.518), (3.918, 4.559), (4, 4.6)\ndots: (0, 3), (1, 2.5), (2, 4), (3, 3.5), (4, 5)\ny axis: from 0.5 to 7\n--- chart 2 of 2, row 1, column 2\ntitle: degree 2\nerror 0.18\nline: (0, 2.886), (0.08163, 2.881), (0.1633, 2.878), (0.2449, 2.877), (0.3265, 2.878), (0.4082, 2.88), (0.4898, 2.885), (0.5714, 2.892), (0.6531, 2.9), (0.7347, 2.91), (0.8163, 2.923), (0.898, 2.937), (0.9796, 2.953), (1.061, 2.971), (1.143, 2.991), (1.224, 3.012), (1.306, 3.036), (1.388, 3.062), (1.469, 3.089), (1.551, 3.119), (1.633, 3.15), (1.714, 3.183), (1.796, 3.218), (1.878, 3.255), (1.959, 3.294), (2.041, 3.335), (2.122, 3.378), (2.204, 3.422), (2.286, 3.469), (2.367, 3.517), (2.449, 3.568), (2.531, 3.62), (2.612, 3.674), (2.694, 3.73), (2.776, 3.788), (2.857, 3.848), (2.939, 3.91), (3.02, 3.973), (3.102, 4.039), (3.184, 4.106), (3.265, 4.176), (3.347, 4.247), (3.429, 4.32), (3.51, 4.395), (3.592, 4.472), (3.673, 4.551), (3.755, 4.632), (3.837, 4.715), (3.918, 4.799), (4, 4.886)\ndots: (0, 3), (1, 2.5), (2, 4), (3, 3.5), (4, 5)\ny axis: from 0.5 to 7\nshares its y axis with another chart",
   "input": "draw(fig, [0, 1, 2, 3, 4], [3, 2.5, 4, 3.5, 5], [1, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: degree 1\\nerror 1.57\\nline: (0, 9.7), (0.3061, 9.559), (0.6122, 9.418), (0.9184, 9.278), (1.224, 9.137), (1.531, 8.996), (1.837, 8.855), (2.143, 8.714), (2.449, 8.573), (2.755, 8.433), (3.061, 8.292), (3.367, 8.151), (3.673, 8.01), (3.98, 7.869), (4.286, 7.729), (4.592, 7.588), (4.898, 7.447), (5.204, 7.306), (5.51, 7.165), (5.816, 7.024), (6.122, 6.884), (6.429, 6.743), (6.735, 6.602), (7.041, 6.461), (7.347, 6.32), (7.653, 6.18), (7.959, 6.039), (8.265, 5.898), (8.571, 5.757), (8.878, 5.616), (9.184, 5.476), (9.49, 5.335), (9.796, 5.194), (10.1, 5.053), (10.41, 4.912), (10.71, 4.771), (11.02, 4.631), (11.33, 4.49), (11.63, 4.349), (11.94, 4.208), (12.24, 4.067), (12.55, 3.927), (12.86, 3.786), (13.16, 3.645), (13.47, 3.504), (13.78, 3.363), (14.08, 3.222), (14.39, 3.082), (14.69, 2.941), (15, 2.8)\\ndots: (0, 10), (5, 6), (10, 7), (15, 2)\\ny axis: from 0 to 12\\n--- chart 2 of 2, row 1, column 2\\ntitle: degree 2\\nerror 1.51\\nline: (0, 9.45), (0.3061, 9.354), (0.6122, 9.256), (0.9184, 9.157), (1.224, 9.055), (1.531, 8.952), (1.837, 8.847), (2.143, 8.74), (2.449, 8.631), (2.755, 8.52), (3.061, 8.407), (3.367, 8.293), (3.673, 8.176), (3.98, 8.058), (4.286, 7.938), (4.592, 7.816), (4.898, 7.692), (5.204, 7.566), (5.51, 7.438), (5.816, 7.309), (6.122, 7.177), (6.429, 7.044), (6.735, 6.909), (7.041, 6.772), (7.347, 6.633), (7.653, 6.492), (7.959, 6.349), (8.265, 6.205), (8.571, 6.058), (8.878, 5.91), (9.184, 5.76), (9.49, 5.608), (9.796, 5.454), (10.1, 5.298), (10.41, 5.14), (10.71, 4.981), (11.02, 4.819), (11.33, 4.656), (11.63, 4.491), (11.94, 4.324), (12.24, 4.155), (12.55, 3.984), (12.86, 3.811), (13.16, 3.637), (13.47, 3.46), (13.78, 3.282), (14.08, 3.102), (14.39, 2.92), (14.69, 2.736), (15, 2.55)\\ndots: (0, 10), (5, 6), (10, 7), (15, 2)\\ny axis: from 0 to 12\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: degree 1\nerror 1.57\nline: (0, 9.7), (0.3061, 9.559), (0.6122, 9.418), (0.9184, 9.278), (1.224, 9.137), (1.531, 8.996), (1.837, 8.855), (2.143, 8.714), (2.449, 8.573), (2.755, 8.433), (3.061, 8.292), (3.367, 8.151), (3.673, 8.01), (3.98, 7.869), (4.286, 7.729), (4.592, 7.588), (4.898, 7.447), (5.204, 7.306), (5.51, 7.165), (5.816, 7.024), (6.122, 6.884), (6.429, 6.743), (6.735, 6.602), (7.041, 6.461), (7.347, 6.32), (7.653, 6.18), (7.959, 6.039), (8.265, 5.898), (8.571, 5.757), (8.878, 5.616), (9.184, 5.476), (9.49, 5.335), (9.796, 5.194), (10.1, 5.053), (10.41, 4.912), (10.71, 4.771), (11.02, 4.631), (11.33, 4.49), (11.63, 4.349), (11.94, 4.208), (12.24, 4.067), (12.55, 3.927), (12.86, 3.786), (13.16, 3.645), (13.47, 3.504), (13.78, 3.363), (14.08, 3.222), (14.39, 3.082), (14.69, 2.941), (15, 2.8)\ndots: (0, 10), (5, 6), (10, 7), (15, 2)\ny axis: from 0 to 12\n--- chart 2 of 2, row 1, column 2\ntitle: degree 2\nerror 1.51\nline: (0, 9.45), (0.3061, 9.354), (0.6122, 9.256), (0.9184, 9.157), (1.224, 9.055), (1.531, 8.952), (1.837, 8.847), (2.143, 8.74), (2.449, 8.631), (2.755, 8.52), (3.061, 8.407), (3.367, 8.293), (3.673, 8.176), (3.98, 8.058), (4.286, 7.938), (4.592, 7.816), (4.898, 7.692), (5.204, 7.566), (5.51, 7.438), (5.816, 7.309), (6.122, 7.177), (6.429, 7.044), (6.735, 6.909), (7.041, 6.772), (7.347, 6.633), (7.653, 6.492), (7.959, 6.349), (8.265, 6.205), (8.571, 6.058), (8.878, 5.91), (9.184, 5.76), (9.49, 5.608), (9.796, 5.454), (10.1, 5.298), (10.41, 5.14), (10.71, 4.981), (11.02, 4.819), (11.33, 4.656), (11.63, 4.491), (11.94, 4.324), (12.24, 4.155), (12.55, 3.984), (12.86, 3.811), (13.16, 3.637), (13.47, 3.46), (13.78, 3.282), (14.08, 3.102), (14.39, 2.92), (14.69, 2.736), (15, 2.55)\ndots: (0, 10), (5, 6), (10, 7), (15, 2)\ny axis: from 0 to 12\nshares its y axis with another chart",
   "input": "draw(fig, [0, 5, 10, 15], [10, 6, 7, 2], [1, 2])"
  }
 ],
 "mySankey": [
  {
   "want": "Chart('upright dotted line at 3 in black\\nupright dashed line at 11 in black\\nbars to the right: time = 6 on top of 3 in tab:orange\\nbars to the right: weekday = 2.5 on top of 9 in tab:orange\\nbars to the right: helpers = -1 on top of 11.5 in tab:blue\\nbars to the right: rain = 0.5 on top of 10.5 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at 3 in black\nupright dashed line at 11 in black\nbars to the right: time = 6 on top of 3 in tab:orange\nbars to the right: weekday = 2.5 on top of 9 in tab:orange\nbars to the right: helpers = -1 on top of 11.5 in tab:blue\nbars to the right: rain = 0.5 on top of 10.5 in tab:orange\ny axis: turned around",
   "input": "draw(ax, 3, [\"time\", \"weekday\", \"helpers\", \"rain\"], [6, 2.5, -1, 0.5])"
  },
  {
   "want": "Chart('upright dotted line at 0 in black\\nupright dashed line at 1 in black\\nbars to the right: a = 1 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at 0 in black\nupright dashed line at 1 in black\nbars to the right: a = 1 in tab:orange\ny axis: turned around",
   "input": "draw(ax, 0, [\"a\"], [1])"
  },
  {
   "want": "Chart('upright dotted line at 10 in black\\nupright dashed line at 8 in black\\nbars to the right: a = -4 on top of 10 in tab:blue\\nbars to the right: b = 2 on top of 6 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at 10 in black\nupright dashed line at 8 in black\nbars to the right: a = -4 on top of 10 in tab:blue\nbars to the right: b = 2 on top of 6 in tab:orange\ny axis: turned around",
   "input": "draw(ax, 10, [\"a\", \"b\"], [-4, 2])"
  },
  {
   "want": "Chart('upright dotted line at 5 in black\\nupright dashed line at 11 in black\\nbars to the right: z = 3 on top of 5 in tab:orange\\nbars to the right: y = 2 on top of 8 in tab:orange\\nbars to the right: x = 1 on top of 10 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at 5 in black\nupright dashed line at 11 in black\nbars to the right: z = 3 on top of 5 in tab:orange\nbars to the right: y = 2 on top of 8 in tab:orange\nbars to the right: x = 1 on top of 10 in tab:orange\ny axis: turned around",
   "input": "draw(ax, 5, [\"x\", \"y\", \"z\"], [1, 2, 3])"
  },
  {
   "want": "Chart('upright dotted line at 1 in black\\nupright dashed line at 2 in black\\nbars to the right: r = 5 on top of 1 in tab:orange\\nbars to the right: q = -3 on top of 6 in tab:blue\\nbars to the right: p = -1 on top of 3 in tab:blue\\ny axis: turned around')",
   "show": "upright dotted line at 1 in black\nupright dashed line at 2 in black\nbars to the right: r = 5 on top of 1 in tab:orange\nbars to the right: q = -3 on top of 6 in tab:blue\nbars to the right: p = -1 on top of 3 in tab:blue\ny axis: turned around",
   "input": "draw(ax, 1, [\"p\", \"q\", \"r\"], [-1, -3, 5])"
  },
  {
   "want": "Chart('upright dotted line at 100 in black\\nupright dashed line at 130 in black\\nbars to the right: size = 50 on top of 100 in tab:orange\\nbars to the right: age = -20 on top of 150 in tab:blue\\ny axis: turned around')",
   "show": "upright dotted line at 100 in black\nupright dashed line at 130 in black\nbars to the right: size = 50 on top of 100 in tab:orange\nbars to the right: age = -20 on top of 150 in tab:blue\ny axis: turned around",
   "input": "draw(ax, 100, [\"size\", \"age\"], [50, -20])"
  },
  {
   "want": "Chart('upright dotted line at 2 in black\\nupright dashed line at 1.8 in black\\nbars to the right: k = -0.4 on top of 2 in tab:blue\\nbars to the right: o = 0.3 on top of 1.6 in tab:orange\\nbars to the right: n = -0.2 on top of 1.9 in tab:blue\\nbars to the right: m = 0.1 on top of 1.7 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at 2 in black\nupright dashed line at 1.8 in black\nbars to the right: k = -0.4 on top of 2 in tab:blue\nbars to the right: o = 0.3 on top of 1.6 in tab:orange\nbars to the right: n = -0.2 on top of 1.9 in tab:blue\nbars to the right: m = 0.1 on top of 1.7 in tab:orange\ny axis: turned around",
   "input": "draw(ax, 2, [\"m\", \"n\", \"o\", \"k\"], [0.1, -0.2, 0.3, -0.4])"
  },
  {
   "want": "Chart('upright dotted line at -3 in black\\nupright dashed line at 3 in black\\nbars to the right: v = 4 on top of -3 in tab:orange\\nbars to the right: u = 2 on top of 1 in tab:orange\\ny axis: turned around')",
   "show": "upright dotted line at -3 in black\nupright dashed line at 3 in black\nbars to the right: v = 4 on top of -3 in tab:orange\nbars to the right: u = 2 on top of 1 in tab:orange\ny axis: turned around",
   "input": "draw(ax, -3, [\"u\", \"v\"], [2, 4])"
  }
 ],
 "myDashboard": [
  {
   "want": "Chart('title of the page: Accuracy: 80%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 2), (2, 1.2), (3, 0.8), (4, 0.5), (5, 0.3)\\nline \"valid\": (1, 2.1), (2, 1.4), (3, 1.1), (4, 1.2), (5, 1.5)\\nupright dashed line at 3\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 18 2 0 / 3 15 2 / 1 4 15\\nnames on the x axis: tea, chai, lassi\\nnames on the y axis: tea, chai, lassi\\n--- chart 3 of 3, row 2, column 2\\nbars: tea = 0.9, chai = 0.75, lassi = 0.75\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 80%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 2), (2, 1.2), (3, 0.8), (4, 0.5), (5, 0.3)\nline \"valid\": (1, 2.1), (2, 1.4), (3, 1.1), (4, 1.2), (5, 1.5)\nupright dashed line at 3\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 18 2 0 / 3 15 2 / 1 4 15\nnames on the x axis: tea, chai, lassi\nnames on the y axis: tea, chai, lassi\n--- chart 3 of 3, row 2, column 2\nbars: tea = 0.9, chai = 0.75, lassi = 0.75\ny axis: from 0 to 1",
   "input": "draw(fig, [2, 1.2, 0.8, 0.5, 0.3], [2.1, 1.4, 1.1, 1.2, 1.5], [[18, 2, 0], [3, 15, 2], [1, 4, 15]], [\"tea\", \"chai\", \"lassi\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 100%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 1), (2, 0.5)\\nline \"valid\": (1, 1), (2, 0.8)\\nupright dashed line at 2\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 1 0 / 0 1\\nnames on the x axis: a, b\\nnames on the y axis: a, b\\n--- chart 3 of 3, row 2, column 2\\nbars: a = 1, b = 1\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 100%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 1), (2, 0.5)\nline \"valid\": (1, 1), (2, 0.8)\nupright dashed line at 2\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 1 0 / 0 1\nnames on the x axis: a, b\nnames on the y axis: a, b\n--- chart 3 of 3, row 2, column 2\nbars: a = 1, b = 1\ny axis: from 0 to 1",
   "input": "draw(fig, [1, 0.5], [1, 0.8], [[1, 0], [0, 1]], [\"a\", \"b\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 75%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 3), (2, 2), (3, 1)\\nline \"valid\": (1, 2), (2, 3), (3, 4)\\nupright dashed line at 1\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 5 5 / 0 10\\nnames on the x axis: no, yes\\nnames on the y axis: no, yes\\n--- chart 3 of 3, row 2, column 2\\nbars: no = 0.5, yes = 1\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 75%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 3), (2, 2), (3, 1)\nline \"valid\": (1, 2), (2, 3), (3, 4)\nupright dashed line at 1\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 5 5 / 0 10\nnames on the x axis: no, yes\nnames on the y axis: no, yes\n--- chart 3 of 3, row 2, column 2\nbars: no = 0.5, yes = 1\ny axis: from 0 to 1",
   "input": "draw(fig, [3, 2, 1], [2, 3, 4], [[5, 5], [0, 10]], [\"no\", \"yes\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 25%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 1), (2, 1), (3, 1)\\nline \"valid\": (1, 3), (2, 2), (3, 1)\\nupright dashed line at 3\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 0 4 / 2 2\\nnames on the x axis: x, y\\nnames on the y axis: x, y\\n--- chart 3 of 3, row 2, column 2\\nbars: x = 0, y = 0.5\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 25%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 1), (2, 1), (3, 1)\nline \"valid\": (1, 3), (2, 2), (3, 1)\nupright dashed line at 3\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 0 4 / 2 2\nnames on the x axis: x, y\nnames on the y axis: x, y\n--- chart 3 of 3, row 2, column 2\nbars: x = 0, y = 0.5\ny axis: from 0 to 1",
   "input": "draw(fig, [1, 1, 1], [3, 2, 1], [[0, 4], [2, 2]], [\"x\", \"y\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 81%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 4), (2, 3)\\nline \"valid\": (1, 3), (2, 4)\\nupright dashed line at 1\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 7 1 / 2 6\\nnames on the x axis: cat, dog\\nnames on the y axis: cat, dog\\n--- chart 3 of 3, row 2, column 2\\nbars: cat = 0.875, dog = 0.75\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 81%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 4), (2, 3)\nline \"valid\": (1, 3), (2, 4)\nupright dashed line at 1\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 7 1 / 2 6\nnames on the x axis: cat, dog\nnames on the y axis: cat, dog\n--- chart 3 of 3, row 2, column 2\nbars: cat = 0.875, dog = 0.75\ny axis: from 0 to 1",
   "input": "draw(fig, [4, 3], [3, 4], [[7, 1], [2, 6]], [\"cat\", \"dog\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 67%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 9), (2, 5), (3, 3), (4, 2)\\nline \"valid\": (1, 9), (2, 6), (3, 6.5), (4, 7)\\nupright dashed line at 2\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 3 0 0 / 0 3 0 / 3 0 0\\nnames on the x axis: p, q, r\\nnames on the y axis: p, q, r\\n--- chart 3 of 3, row 2, column 2\\nbars: p = 1, q = 1, r = 0\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 67%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 9), (2, 5), (3, 3), (4, 2)\nline \"valid\": (1, 9), (2, 6), (3, 6.5), (4, 7)\nupright dashed line at 2\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 3 0 0 / 0 3 0 / 3 0 0\nnames on the x axis: p, q, r\nnames on the y axis: p, q, r\n--- chart 3 of 3, row 2, column 2\nbars: p = 1, q = 1, r = 0\ny axis: from 0 to 1",
   "input": "draw(fig, [9, 5, 3, 2], [9, 6, 6.5, 7], [[3, 0, 0], [0, 3, 0], [3, 0, 0]], [\"p\", \"q\", \"r\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 85%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 2), (2, 1), (3, 0.5)\\nline \"valid\": (1, 2), (2, 1.5), (3, 1.4)\\nupright dashed line at 3\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 8 2 / 1 9\\nnames on the x axis: spam, ham\\nnames on the y axis: spam, ham\\n--- chart 3 of 3, row 2, column 2\\nbars: spam = 0.8, ham = 0.9\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 85%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 2), (2, 1), (3, 0.5)\nline \"valid\": (1, 2), (2, 1.5), (3, 1.4)\nupright dashed line at 3\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 8 2 / 1 9\nnames on the x axis: spam, ham\nnames on the y axis: spam, ham\n--- chart 3 of 3, row 2, column 2\nbars: spam = 0.8, ham = 0.9\ny axis: from 0 to 1",
   "input": "draw(fig, [2, 1, 0.5], [2, 1.5, 1.4], [[8, 2], [1, 9]], [\"spam\", \"ham\"])"
  },
  {
   "want": "Chart('title of the page: Accuracy: 60%\\n--- chart 1 of 3, row 1, column 1 to 2\\nline \"train\": (1, 1), (2, 0.9), (3, 0.8), (4, 0.7)\\nline \"valid\": (1, 1), (2, 0.9), (3, 1), (4, 1.1)\\nupright dashed line at 2\\nlegend: train, valid\\n--- chart 2 of 3, row 2, column 1\\nheatmap: 2 1 / 1 1\\nnames on the x axis: m, n\\nnames on the y axis: m, n\\n--- chart 3 of 3, row 2, column 2\\nbars: m = 0.6667, n = 0.5\\ny axis: from 0 to 1')",
   "show": "title of the page: Accuracy: 60%\n--- chart 1 of 3, row 1, column 1 to 2\nline \"train\": (1, 1), (2, 0.9), (3, 0.8), (4, 0.7)\nline \"valid\": (1, 1), (2, 0.9), (3, 1), (4, 1.1)\nupright dashed line at 2\nlegend: train, valid\n--- chart 2 of 3, row 2, column 1\nheatmap: 2 1 / 1 1\nnames on the x axis: m, n\nnames on the y axis: m, n\n--- chart 3 of 3, row 2, column 2\nbars: m = 0.6667, n = 0.5\ny axis: from 0 to 1",
   "input": "draw(fig, [1, 0.9, 0.8, 0.7], [1, 0.9, 1, 1.1], [[2, 1], [1, 1]], [\"m\", \"n\"])"
  }
 ]
};
