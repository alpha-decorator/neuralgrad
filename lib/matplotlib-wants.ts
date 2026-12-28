/** Made by `npm run wants -- matplotlib` from the solutions in matplotlib-tasks.ts. Don’t edit it by hand. */
import type { Want } from "./lab.ts";
export const wants: Record<string, Want[] | undefined> = {
 "mpLine": [
  {
   "want": "Chart('line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)')",
   "show": "line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55])"
  },
  {
   "want": "Chart('line: (1, 10), (2, 20), (3, 15)')",
   "show": "line: (1, 10), (2, 20), (3, 15)",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15])"
  },
  {
   "want": "Chart('line: (5, 9), (6, 7), (7, 8), (8, 3)')",
   "show": "line: (5, 9), (6, 7), (7, 8), (8, 3)",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3])"
  },
  {
   "want": "Chart('line: (1, 100), (2, 50)')",
   "show": "line: (1, 100), (2, 50)",
   "input": "draw(ax, [1, 2], [100, 50])"
  },
  {
   "want": "Chart('line: (10, 1), (20, 4), (30, 9), (40, 16)')",
   "show": "line: (10, 1), (20, 4), (30, 9), (40, 16)",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16])"
  },
  {
   "want": "Chart('line: (2, 5), (4, 5), (8, 6)')",
   "show": "line: (2, 5), (4, 5), (8, 6)",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6])"
  },
  {
   "want": "Chart('line: (1, 0), (3, 12), (5, 4), (7, 30)')",
   "show": "line: (1, 0), (3, 12), (5, 4), (7, 30)",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30])"
  },
  {
   "want": "Chart('line: (3, 33), (4, 22), (5, 11)')",
   "show": "line: (3, 33), (4, 22), (5, 11)",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11])"
  }
 ],
 "mpLabels": [
  {
   "want": "Chart('title: A good week\\nx label: Day\\ny label: Cups\\nline: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)')",
   "show": "title: A good week\nx label: Day\ny label: Cups\nline: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], \"A good week\")"
  },
  {
   "want": "Chart('title: Three days\\nx label: Day\\ny label: Cups\\nline: (1, 10), (2, 20), (3, 15)')",
   "show": "title: Three days\nx label: Day\ny label: Cups\nline: (1, 10), (2, 20), (3, 15)",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15], \"Three days\")"
  },
  {
   "want": "Chart('title: Sales fell\\nx label: Day\\ny label: Cups\\nline: (5, 9), (6, 7), (7, 8), (8, 3)')",
   "show": "title: Sales fell\nx label: Day\ny label: Cups\nline: (5, 9), (6, 7), (7, 8), (8, 3)",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3], \"Sales fell\")"
  },
  {
   "want": "Chart('title: Two days\\nx label: Day\\ny label: Cups\\nline: (1, 100), (2, 50)')",
   "show": "title: Two days\nx label: Day\ny label: Cups\nline: (1, 100), (2, 50)",
   "input": "draw(ax, [1, 2], [100, 50], \"Two days\")"
  },
  {
   "want": "Chart('title: Growth\\nx label: Day\\ny label: Cups\\nline: (10, 1), (20, 4), (30, 9), (40, 16)')",
   "show": "title: Growth\nx label: Day\ny label: Cups\nline: (10, 1), (20, 4), (30, 9), (40, 16)",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16], \"Growth\")"
  },
  {
   "want": "Chart('title: Almost flat\\nx label: Day\\ny label: Cups\\nline: (2, 5), (4, 5), (8, 6)')",
   "show": "title: Almost flat\nx label: Day\ny label: Cups\nline: (2, 5), (4, 5), (8, 6)",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6], \"Almost flat\")"
  },
  {
   "want": "Chart('title: Up and down\\nx label: Day\\ny label: Cups\\nline: (1, 0), (3, 12), (5, 4), (7, 30)')",
   "show": "title: Up and down\nx label: Day\ny label: Cups\nline: (1, 0), (3, 12), (5, 4), (7, 30)",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30], \"Up and down\")"
  },
  {
   "want": "Chart('title: Every day less\\nx label: Day\\ny label: Cups\\nline: (3, 33), (4, 22), (5, 11)')",
   "show": "title: Every day less\nx label: Day\ny label: Cups\nline: (3, 33), (4, 22), (5, 11)",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11], \"Every day less\")"
  }
 ],
 "mpDots": [
  {
   "want": "Chart('dashed line with markers: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)')",
   "show": "dashed line with markers: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55])"
  },
  {
   "want": "Chart('dashed line with markers: (1, 10), (2, 20), (3, 15)')",
   "show": "dashed line with markers: (1, 10), (2, 20), (3, 15)",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15])"
  },
  {
   "want": "Chart('dashed line with markers: (5, 9), (6, 7), (7, 8), (8, 3)')",
   "show": "dashed line with markers: (5, 9), (6, 7), (7, 8), (8, 3)",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3])"
  },
  {
   "want": "Chart('dashed line with markers: (1, 100), (2, 50)')",
   "show": "dashed line with markers: (1, 100), (2, 50)",
   "input": "draw(ax, [1, 2], [100, 50])"
  },
  {
   "want": "Chart('dashed line with markers: (10, 1), (20, 4), (30, 9), (40, 16)')",
   "show": "dashed line with markers: (10, 1), (20, 4), (30, 9), (40, 16)",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16])"
  },
  {
   "want": "Chart('dashed line with markers: (2, 5), (4, 5), (8, 6)')",
   "show": "dashed line with markers: (2, 5), (4, 5), (8, 6)",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6])"
  },
  {
   "want": "Chart('dashed line with markers: (1, 0), (3, 12), (5, 4), (7, 30)')",
   "show": "dashed line with markers: (1, 0), (3, 12), (5, 4), (7, 30)",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30])"
  },
  {
   "want": "Chart('dashed line with markers: (3, 33), (4, 22), (5, 11)')",
   "show": "dashed line with markers: (3, 33), (4, 22), (5, 11)",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11])"
  }
 ],
 "mpTwo": [
  {
   "want": "Chart('line: (1, 112), (2, 104), (3, 98), (4, 90)\\nline: (1, 14), (2, 29), (3, 45), (4, 61)\\nline: (1, 126), (2, 133), (3, 143), (4, 151)')",
   "show": "line: (1, 112), (2, 104), (3, 98), (4, 90)\nline: (1, 14), (2, 29), (3, 45), (4, 61)\nline: (1, 126), (2, 133), (3, 143), (4, 151)",
   "input": "draw(ax, [1, 2, 3, 4], [112, 104, 98, 90], [14, 29, 45, 61])"
  },
  {
   "want": "Chart('line: (1, 5), (2, 6), (3, 7)\\nline: (1, 7), (2, 6), (3, 5)\\nline: (1, 12), (2, 12), (3, 12)')",
   "show": "line: (1, 5), (2, 6), (3, 7)\nline: (1, 7), (2, 6), (3, 5)\nline: (1, 12), (2, 12), (3, 12)",
   "input": "draw(ax, [1, 2, 3], [5, 6, 7], [7, 6, 5])"
  },
  {
   "want": "Chart('line: (1, 10), (2, 30)\\nline: (1, 20), (2, 25)\\nline: (1, 30), (2, 55)')",
   "show": "line: (1, 10), (2, 30)\nline: (1, 20), (2, 25)\nline: (1, 30), (2, 55)",
   "input": "draw(ax, [1, 2], [10, 30], [20, 25])"
  },
  {
   "want": "Chart('line: (4, 1), (5, 1), (6, 2)\\nline: (4, 3), (5, 2), (6, 3)\\nline: (4, 4), (5, 3), (6, 5)')",
   "show": "line: (4, 1), (5, 1), (6, 2)\nline: (4, 3), (5, 2), (6, 3)\nline: (4, 4), (5, 3), (6, 5)",
   "input": "draw(ax, [4, 5, 6], [1, 1, 2], [3, 2, 3])"
  },
  {
   "want": "Chart('line: (1, 80), (2, 70), (3, 75)\\nline: (1, 8), (2, 9), (3, 12)\\nline: (1, 88), (2, 79), (3, 87)')",
   "show": "line: (1, 80), (2, 70), (3, 75)\nline: (1, 8), (2, 9), (3, 12)\nline: (1, 88), (2, 79), (3, 87)",
   "input": "draw(ax, [1, 2, 3], [80, 70, 75], [8, 9, 12])"
  },
  {
   "want": "Chart('line: (10, 0), (11, 5)\\nline: (10, 5), (11, 1)\\nline: (10, 5), (11, 6)')",
   "show": "line: (10, 0), (11, 5)\nline: (10, 5), (11, 1)\nline: (10, 5), (11, 6)",
   "input": "draw(ax, [10, 11], [0, 5], [5, 1])"
  },
  {
   "want": "Chart('line: (1, 4), (2, 3), (3, 2), (4, 1)\\nline: (1, 1), (2, 2), (3, 3), (4, 5)\\nline: (1, 5), (2, 5), (3, 5), (4, 6)')",
   "show": "line: (1, 4), (2, 3), (3, 2), (4, 1)\nline: (1, 1), (2, 2), (3, 3), (4, 5)\nline: (1, 5), (2, 5), (3, 5), (4, 6)",
   "input": "draw(ax, [1, 2, 3, 4], [4, 3, 2, 1], [1, 2, 3, 5])"
  },
  {
   "want": "Chart('line: (7, 50), (8, 40), (9, 45)\\nline: (7, 41), (8, 42), (9, 43)\\nline: (7, 91), (8, 82), (9, 88)')",
   "show": "line: (7, 50), (8, 40), (9, 45)\nline: (7, 41), (8, 42), (9, 43)\nline: (7, 91), (8, 82), (9, 88)",
   "input": "draw(ax, [7, 8, 9], [50, 40, 45], [41, 42, 43])"
  }
 ],
 "mpScatter": [
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (25, 118), (27, 110), (30, 100), (33, 88), (36, 80)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (25, 118), (27, 110), (30, 100), (33, 88), (36, 80)",
   "input": "draw(ax, [25, 27, 30, 33, 36], [118, 110, 100, 88, 80])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (1, 2), (2, 4), (3, 7)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (1, 2), (2, 4), (3, 7)",
   "input": "draw(ax, [1, 2, 3], [2, 4, 7])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (10, 8), (20, 6), (30, 5), (40, 1)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (10, 8), (20, 6), (30, 5), (40, 1)",
   "input": "draw(ax, [10, 20, 30, 40], [8, 6, 5, 1])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (0, 5), (1, 9)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (0, 5), (1, 9)",
   "input": "draw(ax, [0, 1], [5, 9])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (3, 30), (1, 12), (2, 19)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (3, 30), (1, 12), (2, 19)",
   "input": "draw(ax, [3, 1, 2], [30, 12, 19])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (50, 1), (60, 3), (70, 2), (80, 5)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (50, 1), (60, 3), (70, 2), (80, 5)",
   "input": "draw(ax, [50, 60, 70, 80], [1, 3, 2, 5])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (5, 10), (6, 13), (7, 13), (9, 19)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (5, 10), (6, 13), (7, 13), (9, 19)",
   "input": "draw(ax, [5, 6, 7, 9], [10, 13, 13, 19])"
  },
  {
   "want": "Chart('x label: Temperature\\ny label: Cups\\ndots: (1.5, 3), (2.5, 2), (4, 0)')",
   "show": "x label: Temperature\ny label: Cups\ndots: (1.5, 3), (2.5, 2), (4, 0)",
   "input": "draw(ax, [1.5, 2.5, 4], [3, 2, 0])"
  }
 ],
 "mpBar": [
  {
   "want": "Chart('y label: Cups\\nbars: Station = 1954, Market = 2029, Park = 1286')",
   "show": "y label: Cups\nbars: Station = 1954, Market = 2029, Park = 1286",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [1954, 2029, 1286])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: Tea = 300, Coffee = 180')",
   "show": "y label: Cups\nbars: Tea = 300, Coffee = 180",
   "input": "draw(ax, [\"Tea\", \"Coffee\"], [300, 180])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: Mon = 42, Tue = 51, Wed = 36')",
   "show": "y label: Cups\nbars: Mon = 42, Tue = 51, Wed = 36",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [42, 51, 36])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: A = 4, B = 1, C = 3, D = 2')",
   "show": "y label: Cups\nbars: A = 4, B = 1, C = 3, D = 2",
   "input": "draw(ax, [\"A\", \"B\", \"C\", \"D\"], [4, 1, 3, 2])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: Cat = 7, Dog = 9')",
   "show": "y label: Cups\nbars: Cat = 7, Dog = 9",
   "input": "draw(ax, [\"Cat\", \"Dog\"], [7, 9])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: North = 0, South = 12, East = 5')",
   "show": "y label: Cups\nbars: North = 0, South = 12, East = 5",
   "input": "draw(ax, [\"North\", \"South\", \"East\"], [0, 12, 5])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: x = 10, y = 30, z = 20')",
   "show": "y label: Cups\nbars: x = 10, y = 30, z = 20",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 30, 20])"
  },
  {
   "want": "Chart('y label: Cups\\nbars: Lassi = 15, Chai = 48, Tea = 40, Coffee = 33')",
   "show": "y label: Cups\nbars: Lassi = 15, Chai = 48, Tea = 40, Coffee = 33",
   "input": "draw(ax, [\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"], [15, 48, 40, 33])"
  }
 ],
 "mpHist": [
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 2 to 4 = 4, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 4')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 2 to 4 = 4, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 4",
   "input": "draw(ax, [2, 3, 3, 4, 3, 9, 10, 9, 8], 4)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 1 to 2.5 = 2, 2.5 to 4 = 2')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 1 to 2.5 = 2, 2.5 to 4 = 2",
   "input": "draw(ax, [1, 2, 3, 4], 2)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 5 to 6 = 2, 6 to 7 = 1, 7 to 8 = 1, 8 to 9 = 1')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 5 to 6 = 2, 6 to 7 = 1, 7 to 8 = 1, 8 to 9 = 1",
   "input": "draw(ax, [5, 5, 6, 7, 9], 4)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 0 to 8 = 1, 8 to 16 = 1, 16 to 24 = 1, 24 to 32 = 1, 32 to 40 = 1')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 0 to 8 = 1, 8 to 16 = 1, 16 to 24 = 1, 24 to 32 = 1, 32 to 40 = 1",
   "input": "draw(ax, [0, 10, 20, 30, 40], 5)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 1 to 2 = 3, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 0, 6 to 7 = 0, 7 to 8 = 1')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 1 to 2 = 3, 2 to 3 = 0, 3 to 4 = 0, 4 to 5 = 0, 5 to 6 = 0, 6 to 7 = 0, 7 to 8 = 1",
   "input": "draw(ax, [1, 1, 1, 8], 7)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 2.5 to 4.5 = 3, 4.5 to 6.5 = 1')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 2.5 to 4.5 = 3, 4.5 to 6.5 = 1",
   "input": "draw(ax, [2.5, 3.5, 3, 6.5], 2)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 10 to 12 = 3, 12 to 14 = 1, 14 to 16 = 1, 16 to 18 = 0, 18 to 20 = 1')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 10 to 12 = 3, 12 to 14 = 1, 14 to 16 = 1, 16 to 18 = 0, 18 to 20 = 1",
   "input": "draw(ax, [10, 12, 11, 15, 20, 11], 5)"
  },
  {
   "want": "Chart('x label: Minutes\\ny label: Customers\\nhistogram: 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 3')",
   "show": "x label: Minutes\ny label: Customers\nhistogram: 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 3",
   "input": "draw(ax, [4, 8, 6, 2, 8], 3)"
  }
 ],
 "mpOrder": [
  {
   "want": "Chart('bars: Market = 2029, Station = 1954, Park = 1286')",
   "show": "bars: Market = 2029, Station = 1954, Park = 1286",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [1954, 2029, 1286])"
  },
  {
   "want": "Chart('bars: Tea = 300, Coffee = 180')",
   "show": "bars: Tea = 300, Coffee = 180",
   "input": "draw(ax, [\"Tea\", \"Coffee\"], [300, 180])"
  },
  {
   "want": "Chart('bars: Tue = 51, Mon = 42, Wed = 36')",
   "show": "bars: Tue = 51, Mon = 42, Wed = 36",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [42, 51, 36])"
  },
  {
   "want": "Chart('bars: A = 4, C = 3, D = 2, B = 1')",
   "show": "bars: A = 4, C = 3, D = 2, B = 1",
   "input": "draw(ax, [\"A\", \"B\", \"C\", \"D\"], [4, 1, 3, 2])"
  },
  {
   "want": "Chart('bars: Dog = 9, Cat = 7')",
   "show": "bars: Dog = 9, Cat = 7",
   "input": "draw(ax, [\"Cat\", \"Dog\"], [7, 9])"
  },
  {
   "want": "Chart('bars: South = 12, East = 5, North = 0')",
   "show": "bars: South = 12, East = 5, North = 0",
   "input": "draw(ax, [\"North\", \"South\", \"East\"], [0, 12, 5])"
  },
  {
   "want": "Chart('bars: y = 30, z = 20, x = 10')",
   "show": "bars: y = 30, z = 20, x = 10",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 30, 20])"
  },
  {
   "want": "Chart('bars: Chai = 48, Tea = 40, Coffee = 33, Lassi = 15')",
   "show": "bars: Chai = 48, Tea = 40, Coffee = 33, Lassi = 15",
   "input": "draw(ax, [\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"], [15, 48, 40, 33])"
  }
 ],
 "mpLegend": [
  {
   "want": "Chart('line \"Hot tea\": (1, 112), (2, 104), (3, 98), (4, 90)\\nline \"Iced tea\": (1, 14), (2, 29), (3, 45), (4, 61)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (1, 112), (2, 104), (3, 98), (4, 90)\nline \"Iced tea\": (1, 14), (2, 29), (3, 45), (4, 61)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [1, 2, 3, 4], [112, 104, 98, 90], [14, 29, 45, 61])"
  },
  {
   "want": "Chart('line \"Hot tea\": (1, 5), (2, 6), (3, 7)\\nline \"Iced tea\": (1, 7), (2, 6), (3, 5)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (1, 5), (2, 6), (3, 7)\nline \"Iced tea\": (1, 7), (2, 6), (3, 5)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [1, 2, 3], [5, 6, 7], [7, 6, 5])"
  },
  {
   "want": "Chart('line \"Hot tea\": (1, 10), (2, 30)\\nline \"Iced tea\": (1, 20), (2, 25)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (1, 10), (2, 30)\nline \"Iced tea\": (1, 20), (2, 25)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [1, 2], [10, 30], [20, 25])"
  },
  {
   "want": "Chart('line \"Hot tea\": (4, 1), (5, 1), (6, 2)\\nline \"Iced tea\": (4, 3), (5, 2), (6, 3)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (4, 1), (5, 1), (6, 2)\nline \"Iced tea\": (4, 3), (5, 2), (6, 3)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [4, 5, 6], [1, 1, 2], [3, 2, 3])"
  },
  {
   "want": "Chart('line \"Hot tea\": (1, 80), (2, 70), (3, 75)\\nline \"Iced tea\": (1, 8), (2, 9), (3, 12)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (1, 80), (2, 70), (3, 75)\nline \"Iced tea\": (1, 8), (2, 9), (3, 12)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [1, 2, 3], [80, 70, 75], [8, 9, 12])"
  },
  {
   "want": "Chart('line \"Hot tea\": (10, 0), (11, 5)\\nline \"Iced tea\": (10, 5), (11, 1)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (10, 0), (11, 5)\nline \"Iced tea\": (10, 5), (11, 1)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [10, 11], [0, 5], [5, 1])"
  },
  {
   "want": "Chart('line \"Hot tea\": (1, 4), (2, 3), (3, 2), (4, 1)\\nline \"Iced tea\": (1, 1), (2, 2), (3, 3), (4, 5)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (1, 4), (2, 3), (3, 2), (4, 1)\nline \"Iced tea\": (1, 1), (2, 2), (3, 3), (4, 5)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [1, 2, 3, 4], [4, 3, 2, 1], [1, 2, 3, 5])"
  },
  {
   "want": "Chart('line \"Hot tea\": (7, 50), (8, 40), (9, 45)\\nline \"Iced tea\": (7, 41), (8, 42), (9, 43)\\nlegend: Hot tea, Iced tea')",
   "show": "line \"Hot tea\": (7, 50), (8, 40), (9, 45)\nline \"Iced tea\": (7, 41), (8, 42), (9, 43)\nlegend: Hot tea, Iced tea",
   "input": "draw(ax, [7, 8, 9], [50, 40, 45], [41, 42, 43])"
  }
 ],
 "mpHighlight": [
  {
   "want": "Chart('bars: Station = 1954 in lightgrey, Market = 2029 in tab:orange, Park = 1286 in lightgrey')",
   "show": "bars: Station = 1954 in lightgrey, Market = 2029 in tab:orange, Park = 1286 in lightgrey",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [1954, 2029, 1286])"
  },
  {
   "want": "Chart('bars: Tea = 300 in tab:orange, Coffee = 180 in lightgrey')",
   "show": "bars: Tea = 300 in tab:orange, Coffee = 180 in lightgrey",
   "input": "draw(ax, [\"Tea\", \"Coffee\"], [300, 180])"
  },
  {
   "want": "Chart('bars: Mon = 42 in lightgrey, Tue = 51 in tab:orange, Wed = 36 in lightgrey')",
   "show": "bars: Mon = 42 in lightgrey, Tue = 51 in tab:orange, Wed = 36 in lightgrey",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [42, 51, 36])"
  },
  {
   "want": "Chart('bars: A = 4 in tab:orange, B = 1 in lightgrey, C = 3 in lightgrey, D = 2 in lightgrey')",
   "show": "bars: A = 4 in tab:orange, B = 1 in lightgrey, C = 3 in lightgrey, D = 2 in lightgrey",
   "input": "draw(ax, [\"A\", \"B\", \"C\", \"D\"], [4, 1, 3, 2])"
  },
  {
   "want": "Chart('bars: Cat = 7 in lightgrey, Dog = 9 in tab:orange')",
   "show": "bars: Cat = 7 in lightgrey, Dog = 9 in tab:orange",
   "input": "draw(ax, [\"Cat\", \"Dog\"], [7, 9])"
  },
  {
   "want": "Chart('bars: North = 0 in lightgrey, South = 12 in tab:orange, East = 5 in lightgrey')",
   "show": "bars: North = 0 in lightgrey, South = 12 in tab:orange, East = 5 in lightgrey",
   "input": "draw(ax, [\"North\", \"South\", \"East\"], [0, 12, 5])"
  },
  {
   "want": "Chart('bars: x = 10 in lightgrey, y = 30 in tab:orange, z = 20 in lightgrey')",
   "show": "bars: x = 10 in lightgrey, y = 30 in tab:orange, z = 20 in lightgrey",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 30, 20])"
  },
  {
   "want": "Chart('bars: Lassi = 15 in lightgrey, Chai = 48 in tab:orange, Tea = 40 in lightgrey, Coffee = 33 in lightgrey')",
   "show": "bars: Lassi = 15 in lightgrey, Chai = 48 in tab:orange, Tea = 40 in lightgrey, Coffee = 33 in lightgrey",
   "input": "draw(ax, [\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"], [15, 48, 40, 33])"
  }
 ],
 "mpZero": [
  {
   "want": "Chart('line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\ny axis: from 0 to 70\\ngrid')",
   "show": "line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\ny axis: from 0 to 70\ngrid",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], 70)"
  },
  {
   "want": "Chart('line: (1, 10), (2, 20), (3, 15)\\ny axis: from 0 to 25\\ngrid')",
   "show": "line: (1, 10), (2, 20), (3, 15)\ny axis: from 0 to 25\ngrid",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15], 25)"
  },
  {
   "want": "Chart('line: (5, 9), (6, 7), (7, 8), (8, 3)\\ny axis: from 0 to 12\\ngrid')",
   "show": "line: (5, 9), (6, 7), (7, 8), (8, 3)\ny axis: from 0 to 12\ngrid",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3], 12)"
  },
  {
   "want": "Chart('line: (1, 100), (2, 50)\\ny axis: from 0 to 120\\ngrid')",
   "show": "line: (1, 100), (2, 50)\ny axis: from 0 to 120\ngrid",
   "input": "draw(ax, [1, 2], [100, 50], 120)"
  },
  {
   "want": "Chart('line: (10, 1), (20, 4), (30, 9), (40, 16)\\ny axis: from 0 to 20\\ngrid')",
   "show": "line: (10, 1), (20, 4), (30, 9), (40, 16)\ny axis: from 0 to 20\ngrid",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16], 20)"
  },
  {
   "want": "Chart('line: (2, 5), (4, 5), (8, 6)\\ny axis: from 0 to 10\\ngrid')",
   "show": "line: (2, 5), (4, 5), (8, 6)\ny axis: from 0 to 10\ngrid",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6], 10)"
  },
  {
   "want": "Chart('line: (1, 0), (3, 12), (5, 4), (7, 30)\\ny axis: from 0 to 40\\ngrid')",
   "show": "line: (1, 0), (3, 12), (5, 4), (7, 30)\ny axis: from 0 to 40\ngrid",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30], 40)"
  },
  {
   "want": "Chart('line: (3, 33), (4, 22), (5, 11)\\ny axis: from 0 to 50\\ngrid')",
   "show": "line: (3, 33), (4, 22), (5, 11)\ny axis: from 0 to 50\ngrid",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11], 50)"
  }
 ],
 "mpSide": [
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (1, 112), (2, 104), (3, 98), (4, 90)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (1, 14), (2, 29), (3, 45), (4, 61)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (1, 112), (2, 104), (3, 98), (4, 90)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (1, 14), (2, 29), (3, 45), (4, 61)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3, 4], [112, 104, 98, 90], [14, 29, 45, 61])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (1, 5), (2, 6), (3, 7)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (1, 7), (2, 6), (3, 5)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (1, 5), (2, 6), (3, 7)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (1, 7), (2, 6), (3, 5)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], [5, 6, 7], [7, 6, 5])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (1, 10), (2, 30)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (1, 20), (2, 25)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (1, 10), (2, 30)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (1, 20), (2, 25)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2], [10, 30], [20, 25])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (4, 1), (5, 1), (6, 2)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (4, 3), (5, 2), (6, 3)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (4, 1), (5, 1), (6, 2)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (4, 3), (5, 2), (6, 3)\nshares its y axis with another chart",
   "input": "draw(fig, [4, 5, 6], [1, 1, 2], [3, 2, 3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (1, 80), (2, 70), (3, 75)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (1, 8), (2, 9), (3, 12)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (1, 80), (2, 70), (3, 75)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (1, 8), (2, 9), (3, 12)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], [80, 70, 75], [8, 9, 12])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (10, 0), (11, 5)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (10, 5), (11, 1)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (10, 0), (11, 5)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (10, 5), (11, 1)\nshares its y axis with another chart",
   "input": "draw(fig, [10, 11], [0, 5], [5, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (1, 4), (2, 3), (3, 2), (4, 1)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (1, 1), (2, 2), (3, 3), (4, 5)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (1, 4), (2, 3), (3, 2), (4, 1)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (1, 1), (2, 2), (3, 3), (4, 5)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3, 4], [4, 3, 2, 1], [1, 2, 3, 5])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot tea\\nline: (7, 50), (8, 40), (9, 45)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced tea\\nline: (7, 41), (8, 42), (9, 43)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot tea\nline: (7, 50), (8, 40), (9, 45)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced tea\nline: (7, 41), (8, 42), (9, 43)\nshares its y axis with another chart",
   "input": "draw(fig, [7, 8, 9], [50, 40, 45], [41, 42, 43])"
  }
 ],
 "mpBest": [
  {
   "want": "Chart('line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\ntext \"Best day\" at (4, 60)')",
   "show": "line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\ntext \"Best day\" at (4, 60)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55])"
  },
  {
   "want": "Chart('line: (1, 10), (2, 20), (3, 15)\\ntext \"Best day\" at (2, 20)')",
   "show": "line: (1, 10), (2, 20), (3, 15)\ntext \"Best day\" at (2, 20)",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15])"
  },
  {
   "want": "Chart('line: (5, 9), (6, 7), (7, 8), (8, 3)\\ntext \"Best day\" at (5, 9)')",
   "show": "line: (5, 9), (6, 7), (7, 8), (8, 3)\ntext \"Best day\" at (5, 9)",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3])"
  },
  {
   "want": "Chart('line: (1, 100), (2, 50)\\ntext \"Best day\" at (1, 100)')",
   "show": "line: (1, 100), (2, 50)\ntext \"Best day\" at (1, 100)",
   "input": "draw(ax, [1, 2], [100, 50])"
  },
  {
   "want": "Chart('line: (10, 1), (20, 4), (30, 9), (40, 16)\\ntext \"Best day\" at (40, 16)')",
   "show": "line: (10, 1), (20, 4), (30, 9), (40, 16)\ntext \"Best day\" at (40, 16)",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16])"
  },
  {
   "want": "Chart('line: (2, 5), (4, 5), (8, 6)\\ntext \"Best day\" at (8, 6)')",
   "show": "line: (2, 5), (4, 5), (8, 6)\ntext \"Best day\" at (8, 6)",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6])"
  },
  {
   "want": "Chart('line: (1, 0), (3, 12), (5, 4), (7, 30)\\ntext \"Best day\" at (7, 30)')",
   "show": "line: (1, 0), (3, 12), (5, 4), (7, 30)\ntext \"Best day\" at (7, 30)",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30])"
  },
  {
   "want": "Chart('line: (3, 33), (4, 22), (5, 11)\\ntext \"Best day\" at (3, 33)')",
   "show": "line: (3, 33), (4, 22), (5, 11)\ntext \"Best day\" at (3, 33)",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11])"
  }
 ],
 "mpBoxes": [
  {
   "want": "Chart('y label: Cups\\nbox plot: Station: median 41.5, box 40.25 to 44.25, whiskers 38 to 45, outliers 60; Park: median 26, box 25.25 to 26.75, whiskers 24 to 29')",
   "show": "y label: Cups\nbox plot: Station: median 41.5, box 40.25 to 44.25, whiskers 38 to 45, outliers 60; Park: median 26, box 25.25 to 26.75, whiskers 24 to 29",
   "input": "draw(ax, {\"Station\": [40, 42, 38, 45, 41, 60], \"Park\": [26, 24, 29, 25, 27, 26]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: A: median 3, box 2 to 4, whiskers 1 to 5; B: median 2, box 2 to 3.75, whiskers 2 to 3.75, outliers 9')",
   "show": "y label: Cups\nbox plot: A: median 3, box 2 to 4, whiskers 1 to 5; B: median 2, box 2 to 3.75, whiskers 2 to 3.75, outliers 9",
   "input": "draw(ax, {\"A\": [1, 2, 3, 4, 5], \"B\": [2, 2, 2, 9]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: only: median 6.5, box 5.75 to 7.25, whiskers 5 to 8')",
   "show": "y label: Cups\nbox plot: only: median 6.5, box 5.75 to 7.25, whiskers 5 to 8",
   "input": "draw(ax, {\"only\": [5, 6, 7, 8]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: x: median 20, box 15 to 25, whiskers 10 to 30; y: median 25, box 20 to 30, whiskers 15 to 35; z: median 1, box 0.5 to 1.5, whiskers 0 to 2')",
   "show": "y label: Cups\nbox plot: x: median 20, box 15 to 25, whiskers 10 to 30; y: median 25, box 20 to 30, whiskers 15 to 35; z: median 1, box 0.5 to 1.5, whiskers 0 to 2",
   "input": "draw(ax, {\"x\": [10, 20, 30], \"y\": [15, 25, 35], \"z\": [0, 1, 2]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: Mon: median 5, box 3.75 to 6.5, whiskers 3 to 8; Tue: median 7, box 5.5 to 7.25, whiskers 5.5 to 8, outliers 1')",
   "show": "y label: Cups\nbox plot: Mon: median 5, box 3.75 to 6.5, whiskers 3 to 8; Tue: median 7, box 5.5 to 7.25, whiskers 5.5 to 8, outliers 1",
   "input": "draw(ax, {\"Mon\": [3, 8, 4, 6], \"Tue\": [7, 7, 8, 1]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: old: median 2, box 1 to 3, whiskers 1 to 3, outliers 20; new: median 3, box 3 to 4, whiskers 2 to 5')",
   "show": "y label: Cups\nbox plot: old: median 2, box 1 to 3, whiskers 1 to 3, outliers 20; new: median 3, box 3 to 4, whiskers 2 to 5",
   "input": "draw(ax, {\"old\": [1, 1, 2, 3, 20], \"new\": [2, 3, 3, 4, 5]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: p: median 4, box 4 to 4, whiskers 4 to 4; q: median 7, box 6.5 to 7.5, whiskers 6 to 8')",
   "show": "y label: Cups\nbox plot: p: median 4, box 4 to 4, whiskers 4 to 4; q: median 7, box 6.5 to 7.5, whiskers 6 to 8",
   "input": "draw(ax, {\"p\": [4, 4], \"q\": [6, 8]})"
  },
  {
   "want": "Chart('y label: Cups\\nbox plot: Tea: median 37, box 35.25 to 38.5, whiskers 33 to 40; Lassi: median 13.5, box 11.75 to 18.75, whiskers 11 to 18.75, outliers 30; Chai: median 17.5, box 16.75 to 18.5, whiskers 16 to 20')",
   "show": "y label: Cups\nbox plot: Tea: median 37, box 35.25 to 38.5, whiskers 33 to 40; Lassi: median 13.5, box 11.75 to 18.75, whiskers 11 to 18.75, outliers 30; Chai: median 17.5, box 16.75 to 18.5, whiskers 16 to 20",
   "input": "draw(ax, {\"Tea\": [33, 40, 38, 36], \"Lassi\": [12, 15, 11, 30], \"Chai\": [18, 16, 17, 20]})"
  }
 ],
 "mpCorr": [
  {
   "want": "Chart('heatmap: 1 -0.8972 0.9982 / -0.8972 1 -0.8747 / 0.9982 -0.8747 1\\ncolors: from -1 to 1\\nnames on the x axis: heat, hot, iced\\nnames on the y axis: heat, hot, iced')",
   "show": "heatmap: 1 -0.8972 0.9982 / -0.8972 1 -0.8747 / 0.9982 -0.8747 1\ncolors: from -1 to 1\nnames on the x axis: heat, hot, iced\nnames on the y axis: heat, hot, iced",
   "input": "draw(ax, table)\n\ntable:\n   heat  hot  iced\n0    25  118     8\n1    27  104    20\n2    30  107    40\n3    33   88    55"
  },
  {
   "want": "Chart('heatmap: 1 -0.5 / -0.5 1\\ncolors: from -1 to 1\\nnames on the x axis: a, b\\nnames on the y axis: a, b')",
   "show": "heatmap: 1 -0.5 / -0.5 1\ncolors: from -1 to 1\nnames on the x axis: a, b\nnames on the y axis: a, b",
   "input": "draw(ax, table)\n\ntable:\n   a  b\n0  1  2\n1  2  3\n2  3  1"
  },
  {
   "want": "Chart('heatmap: 1 1 / 1 1\\ncolors: from -1 to 1\\nnames on the x axis: x, y\\nnames on the y axis: x, y')",
   "show": "heatmap: 1 1 / 1 1\ncolors: from -1 to 1\nnames on the x axis: x, y\nnames on the y axis: x, y",
   "input": "draw(ax, table)\n\ntable:\n   x   y\n0  1  10\n1  2  20\n2  3  30"
  },
  {
   "want": "Chart('heatmap: 1 -1 0.1414 / -1 1 -0.1414 / 0.1414 -0.1414 1\\nnames on the x axis: u, v, w\\nnames on the y axis: u, v, w')",
   "show": "heatmap: 1 -1 0.1414 / -1 1 -0.1414 / 0.1414 -0.1414 1\nnames on the x axis: u, v, w\nnames on the y axis: u, v, w",
   "input": "draw(ax, table)\n\ntable:\n   u  v  w\n0  1  3  2\n1  2  2  5\n2  3  1  1\n3  4  0  4"
  },
  {
   "want": "Chart('heatmap: 1 0.8801 / 0.8801 1\\ncolors: from -1 to 1\\nnames on the x axis: size, price\\nnames on the y axis: size, price')",
   "show": "heatmap: 1 0.8801 / 0.8801 1\ncolors: from -1 to 1\nnames on the x axis: size, price\nnames on the y axis: size, price",
   "input": "draw(ax, table)\n\ntable:\n   size  price\n0    40     90\n1    60    130\n2    75    120\n3    90    200"
  },
  {
   "want": "Chart('heatmap: 1 -0.7483 / -0.7483 1\\ncolors: from -1 to 1\\nnames on the x axis: p, q\\nnames on the y axis: p, q')",
   "show": "heatmap: 1 -0.7483 / -0.7483 1\ncolors: from -1 to 1\nnames on the x axis: p, q\nnames on the y axis: p, q",
   "input": "draw(ax, table)\n\ntable:\n   p  q\n0  5  1\n1  3  2\n2  4  4\n3  1  5"
  },
  {
   "want": "Chart('heatmap: 1 -0.982 0.9333 / -0.982 1 -0.9843 / 0.9333 -0.9843 1\\ncolors: from -1 to 1\\nnames on the x axis: sun, rain, cups\\nnames on the y axis: sun, rain, cups')",
   "show": "heatmap: 1 -0.982 0.9333 / -0.982 1 -0.9843 / 0.9333 -0.9843 1\ncolors: from -1 to 1\nnames on the x axis: sun, rain, cups\nnames on the y axis: sun, rain, cups",
   "input": "draw(ax, table)\n\ntable:\n   sun  rain  cups\n0    8     0    50\n1    2     9    20\n2    5     3    45"
  },
  {
   "want": "Chart('heatmap: 1 0.9844 / 0.9844 1\\ncolors: from -1 to 1\\nnames on the x axis: m, n\\nnames on the y axis: m, n')",
   "show": "heatmap: 1 0.9844 / 0.9844 1\ncolors: from -1 to 1\nnames on the x axis: m, n\nnames on the y axis: m, n",
   "input": "draw(ax, table)\n\ntable:\n   m   n\n0  1   1\n1  2   4\n2  3   9\n3  4  16"
  }
 ],
 "mpAgainst": [
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (80, 80), (112, 112)\\ndots: (80, 84), (88, 86), (95, 99), (104, 101), (112, 109)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (80, 80), (112, 112)\ndots: (80, 84), (88, 86), (95, 99), (104, 101), (112, 109)",
   "input": "draw(ax, [80, 88, 95, 104, 112], [84, 86, 99, 101, 109])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (1, 1), (3, 3)\\ndots: (1, 2), (2, 2), (3, 2)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (1, 1), (3, 3)\ndots: (1, 2), (2, 2), (3, 2)",
   "input": "draw(ax, [1, 2, 3], [2, 2, 2])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (10, 10), (20, 20)\\ndots: (10, 12), (20, 17)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (10, 10), (20, 20)\ndots: (10, 12), (20, 17)",
   "input": "draw(ax, [10, 20], [12, 17])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (1, 1), (5, 5)\\ndots: (5, 4), (1, 2), (3, 3.5)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (1, 1), (5, 5)\ndots: (5, 4), (1, 2), (3, 3.5)",
   "input": "draw(ax, [5, 1, 3], [4, 2, 3.5])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (50, 50), (100, 100)\\ndots: (100, 90), (50, 60), (75, 80)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (50, 50), (100, 100)\ndots: (100, 90), (50, 60), (75, 80)",
   "input": "draw(ax, [100, 50, 75], [90, 60, 80])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (0, 0), (8, 8)\\ndots: (0, 1), (4, 3), (8, 9)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (0, 0), (8, 8)\ndots: (0, 1), (4, 3), (8, 9)",
   "input": "draw(ax, [0, 4, 8], [1, 3, 9])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (6, 6), (9, 9)\\ndots: (7, 7), (9, 8), (8, 9), (6, 5)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (6, 6), (9, 9)\ndots: (7, 7), (9, 8), (8, 9), (6, 5)",
   "input": "draw(ax, [7, 9, 8, 6], [7, 8, 9, 5])"
  },
  {
   "want": "Chart('x label: Actual\\ny label: Predicted\\ndashed line: (2.5, 2.5), (4.5, 4.5)\\ndots: (2.5, 3), (4.5, 4)')",
   "show": "x label: Actual\ny label: Predicted\ndashed line: (2.5, 2.5), (4.5, 4.5)\ndots: (2.5, 3), (4.5, 4)",
   "input": "draw(ax, [2.5, 4.5], [3, 4])"
  }
 ],
 "mpMixups": [
  {
   "want": "Chart('heatmap: 2 1 0 / 0 2 0 / 1 0 0\\nnames on the x axis: tea, milk, juice\\nnames on the y axis: tea, milk, juice')",
   "show": "heatmap: 2 1 0 / 0 2 0 / 1 0 0\nnames on the x axis: tea, milk, juice\nnames on the y axis: tea, milk, juice",
   "input": "draw(ax, [\"tea\", \"tea\", \"tea\", \"milk\", \"milk\", \"juice\"], [\"tea\", \"tea\", \"milk\", \"milk\", \"milk\", \"tea\"], [\"tea\", \"milk\", \"juice\"])"
  },
  {
   "want": "Chart('heatmap: 1 0 / 1 1\\nnames on the x axis: a, b\\nnames on the y axis: a, b')",
   "show": "heatmap: 1 0 / 1 1\nnames on the x axis: a, b\nnames on the y axis: a, b",
   "input": "draw(ax, [\"a\", \"b\", \"b\"], [\"a\", \"a\", \"b\"], [\"a\", \"b\"])"
  },
  {
   "want": "Chart('heatmap: 2 1 / 1 0\\nnames on the x axis: no, yes\\nnames on the y axis: no, yes')",
   "show": "heatmap: 2 1 / 1 0\nnames on the x axis: no, yes\nnames on the y axis: no, yes",
   "input": "draw(ax, [\"no\", \"no\", \"no\", \"yes\"], [\"no\", \"no\", \"yes\", \"no\"], [\"no\", \"yes\"])"
  },
  {
   "want": "Chart('heatmap: 0 1 / 0 0\\nnames on the x axis: x, y\\nnames on the y axis: x, y')",
   "show": "heatmap: 0 1 / 0 0\nnames on the x axis: x, y\nnames on the y axis: x, y",
   "input": "draw(ax, [\"x\"], [\"y\"], [\"x\", \"y\"])"
  },
  {
   "want": "Chart('heatmap: 2 1 / 1 0\\nnames on the x axis: dog, cat\\nnames on the y axis: dog, cat')",
   "show": "heatmap: 2 1 / 1 0\nnames on the x axis: dog, cat\nnames on the y axis: dog, cat",
   "input": "draw(ax, [\"cat\", \"dog\", \"dog\", \"dog\"], [\"dog\", \"dog\", \"dog\", \"cat\"], [\"dog\", \"cat\"])"
  },
  {
   "want": "Chart('heatmap: 1 1 0 / 0 1 0 / 1 0 0\\nnames on the x axis: p, q, r\\nnames on the y axis: p, q, r')",
   "show": "heatmap: 1 1 0 / 0 1 0 / 1 0 0\nnames on the x axis: p, q, r\nnames on the y axis: p, q, r",
   "input": "draw(ax, [\"p\", \"q\", \"r\", \"p\"], [\"q\", \"q\", \"p\", \"p\"], [\"p\", \"q\", \"r\"])"
  },
  {
   "want": "Chart('heatmap: 0 2 / 0 1\\nnames on the x axis: m, n\\nnames on the y axis: m, n')",
   "show": "heatmap: 0 2 / 0 1\nnames on the x axis: m, n\nnames on the y axis: m, n",
   "input": "draw(ax, [\"m\", \"m\", \"n\"], [\"n\", \"n\", \"n\"], [\"m\", \"n\"])"
  },
  {
   "want": "Chart('heatmap: 1 2 / 1 1\\nnames on the x axis: u, v\\nnames on the y axis: u, v')",
   "show": "heatmap: 1 2 / 1 1\nnames on the x axis: u, v\nnames on the y axis: u, v",
   "input": "draw(ax, [\"u\", \"v\", \"u\", \"v\", \"u\"], [\"u\", \"u\", \"v\", \"v\", \"v\"], [\"u\", \"v\"])"
  }
 ],
 "mpPrecision": [
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0.3333, 1), (0.6667, 1), (0.6667, 0.6667), (1, 0.75), (1, 0.6), (1, 0.5)')",
   "show": "x label: Recall\ny label: Precision\nline: (0.3333, 1), (0.6667, 1), (0.6667, 0.6667), (1, 0.75), (1, 0.6), (1, 0.5)",
   "input": "draw(ax, [0.9, 0.8, 0.7, 0.6, 0.4, 0.2], [1, 1, 0, 1, 0, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (1, 1), (1, 0.5)')",
   "show": "x label: Recall\ny label: Precision\nline: (1, 1), (1, 0.5)",
   "input": "draw(ax, [0.9, 0.1], [1, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0, 0), (1, 0.5)')",
   "show": "x label: Recall\ny label: Precision\nline: (0, 0), (1, 0.5)",
   "input": "draw(ax, [0.2, 0.7], [1, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0, 0), (1, 0.5), (1, 0.3333)')",
   "show": "x label: Recall\ny label: Precision\nline: (0, 0), (1, 0.5), (1, 0.3333)",
   "input": "draw(ax, [0.5, 0.6, 0.7], [0, 1, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0.5, 1), (1, 1), (1, 0.6667), (1, 0.5)')",
   "show": "x label: Recall\ny label: Precision\nline: (0.5, 1), (1, 1), (1, 0.6667), (1, 0.5)",
   "input": "draw(ax, [0.1, 0.2, 0.3, 0.4], [0, 0, 1, 1])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0, 0), (0.5, 0.5), (1, 0.6667), (1, 0.5)')",
   "show": "x label: Recall\ny label: Precision\nline: (0, 0), (0.5, 0.5), (1, 0.6667), (1, 0.5)",
   "input": "draw(ax, [0.9, 0.5, 0.7, 0.3], [0, 1, 1, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0.5, 1), (0.5, 0.5), (1, 0.6667)')",
   "show": "x label: Recall\ny label: Precision\nline: (0.5, 1), (0.5, 0.5), (1, 0.6667)",
   "input": "draw(ax, [3, 1, 2], [1, 1, 0])"
  },
  {
   "want": "Chart('x label: Recall\\ny label: Precision\\nline: (0, 0), (0.3333, 0.5), (0.6667, 0.6667), (0.6667, 0.5), (1, 0.6)')",
   "show": "x label: Recall\ny label: Precision\nline: (0, 0), (0.3333, 0.5), (0.6667, 0.6667), (0.6667, 0.5), (1, 0.6)",
   "input": "draw(ax, [0.4, 0.8, 0.6, 0.2, 0.1], [1, 0, 1, 0, 1])"
  }
 ],
 "mpImportant": [
  {
   "want": "Chart('x label: Importance\\nbars to the right: rain = 0.12, weekday = 0.2, temperature = 0.55')",
   "show": "x label: Importance\nbars to the right: rain = 0.12, weekday = 0.2, temperature = 0.55",
   "input": "draw(ax, [\"temperature\", \"weekday\", \"rain\", \"price\", \"month\"], [0.55, 0.2, 0.12, 0.05, 0.08], 3)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: c = 2, b = 3')",
   "show": "x label: Importance\nbars to the right: c = 2, b = 3",
   "input": "draw(ax, [\"a\", \"b\", \"c\"], [1, 3, 2], 2)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: x = 5')",
   "show": "x label: Importance\nbars to the right: x = 5",
   "input": "draw(ax, [\"x\", \"y\"], [5, 4], 1)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: p = 0.1, q = 0.2, r = 0.7')",
   "show": "x label: Importance\nbars to the right: p = 0.1, q = 0.2, r = 0.7",
   "input": "draw(ax, [\"p\", \"q\", \"r\"], [0.1, 0.2, 0.7], 3)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: rooms = 12, size = 30')",
   "show": "x label: Importance\nbars to the right: rooms = 12, size = 30",
   "input": "draw(ax, [\"age\", \"size\", \"noise\", \"rooms\"], [8, 30, 2, 12], 2)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: w = 5, u = 9')",
   "show": "x label: Importance\nbars to the right: w = 5, u = 9",
   "input": "draw(ax, [\"u\", \"v\", \"w\"], [9, 1, 5], 2)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: n = 1, m = 2, l = 3, k = 4')",
   "show": "x label: Importance\nbars to the right: n = 1, m = 2, l = 3, k = 4",
   "input": "draw(ax, [\"k\", \"l\", \"m\", \"n\"], [4, 3, 2, 1], 4)"
  },
  {
   "want": "Chart('x label: Importance\\nbars to the right: wind = 0.6')",
   "show": "x label: Importance\nbars to the right: wind = 0.6",
   "input": "draw(ax, [\"sun\", \"wind\"], [0.3, 0.6], 1)"
  }
 ],
 "mpCurves": [
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 2), (2, 1.2), (3, 0.7), (4, 0.4), (5, 0.2)\\nline \"Validation\": (1, 2.1), (2, 1.4), (3, 1), (4, 0.9), (5, 1.1)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.3), (2, 0.6), (3, 0.8), (4, 0.9), (5, 0.97)\\nline \"Validation\": (1, 0.3), (2, 0.5), (3, 0.7), (4, 0.75), (5, 0.73)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 2), (2, 1.2), (3, 0.7), (4, 0.4), (5, 0.2)\nline \"Validation\": (1, 2.1), (2, 1.4), (3, 1), (4, 0.9), (5, 1.1)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.3), (2, 0.6), (3, 0.8), (4, 0.9), (5, 0.97)\nline \"Validation\": (1, 0.3), (2, 0.5), (3, 0.7), (4, 0.75), (5, 0.73)\nlegend: Training, Validation",
   "input": "draw(fig, [2, 1.2, 0.7, 0.4, 0.2], [2.1, 1.4, 1, 0.9, 1.1], [0.3, 0.6, 0.8, 0.9, 0.97], [0.3, 0.5, 0.7, 0.75, 0.73])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 1), (2, 0.5)\\nline \"Validation\": (1, 1.1), (2, 0.8)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.5), (2, 0.8)\\nline \"Validation\": (1, 0.4), (2, 0.7)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 1), (2, 0.5)\nline \"Validation\": (1, 1.1), (2, 0.8)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.5), (2, 0.8)\nline \"Validation\": (1, 0.4), (2, 0.7)\nlegend: Training, Validation",
   "input": "draw(fig, [1, 0.5], [1.1, 0.8], [0.5, 0.8], [0.4, 0.7])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 3), (2, 2), (3, 1)\\nline \"Validation\": (1, 3), (2, 2.5), (3, 2.4)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.1), (2, 0.4), (3, 0.6)\\nline \"Validation\": (1, 0.1), (2, 0.3), (3, 0.35)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 3), (2, 2), (3, 1)\nline \"Validation\": (1, 3), (2, 2.5), (3, 2.4)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.1), (2, 0.4), (3, 0.6)\nline \"Validation\": (1, 0.1), (2, 0.3), (3, 0.35)\nlegend: Training, Validation",
   "input": "draw(fig, [3, 2, 1], [3, 2.5, 2.4], [0.1, 0.4, 0.6], [0.1, 0.3, 0.35])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 0.9), (2, 0.9)\\nline \"Validation\": (1, 1), (2, 1)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.5), (2, 0.5)\\nline \"Validation\": (1, 0.5), (2, 0.4)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 0.9), (2, 0.9)\nline \"Validation\": (1, 1), (2, 1)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.5), (2, 0.5)\nline \"Validation\": (1, 0.5), (2, 0.4)\nlegend: Training, Validation",
   "input": "draw(fig, [0.9, 0.9], [1, 1], [0.5, 0.5], [0.5, 0.4])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 4), (2, 2), (3, 1), (4, 0.5)\\nline \"Validation\": (1, 4), (2, 3), (3, 2), (4, 2)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0), (2, 0.5), (3, 0.7), (4, 0.8)\\nline \"Validation\": (1, 0), (2, 0.4), (3, 0.5), (4, 0.5)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 4), (2, 2), (3, 1), (4, 0.5)\nline \"Validation\": (1, 4), (2, 3), (3, 2), (4, 2)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0), (2, 0.5), (3, 0.7), (4, 0.8)\nline \"Validation\": (1, 0), (2, 0.4), (3, 0.5), (4, 0.5)\nlegend: Training, Validation",
   "input": "draw(fig, [4, 2, 1, 0.5], [4, 3, 2, 2], [0, 0.5, 0.7, 0.8], [0, 0.4, 0.5, 0.5])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 1), (2, 2)\\nline \"Validation\": (1, 2), (2, 3)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.6), (2, 0.4)\\nline \"Validation\": (1, 0.5), (2, 0.3)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 1), (2, 2)\nline \"Validation\": (1, 2), (2, 3)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.6), (2, 0.4)\nline \"Validation\": (1, 0.5), (2, 0.3)\nlegend: Training, Validation",
   "input": "draw(fig, [1, 2], [2, 3], [0.6, 0.4], [0.5, 0.3])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 0.8), (2, 0.6), (3, 0.5)\\nline \"Validation\": (1, 0.7), (2, 0.6), (3, 0.6)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.7), (2, 0.75), (3, 0.8)\\nline \"Validation\": (1, 0.72), (2, 0.75), (3, 0.74)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 0.8), (2, 0.6), (3, 0.5)\nline \"Validation\": (1, 0.7), (2, 0.6), (3, 0.6)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.7), (2, 0.75), (3, 0.8)\nline \"Validation\": (1, 0.72), (2, 0.75), (3, 0.74)\nlegend: Training, Validation",
   "input": "draw(fig, [0.8, 0.6, 0.5], [0.7, 0.6, 0.6], [0.7, 0.75, 0.8], [0.72, 0.75, 0.74])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Loss\\nline \"Training\": (1, 5), (2, 1)\\nline \"Validation\": (1, 5), (2, 6)\\nlegend: Training, Validation\\n--- chart 2 of 2, row 1, column 2\\ntitle: Accuracy\\nline \"Training\": (1, 0.2), (2, 0.9)\\nline \"Validation\": (1, 0.2), (2, 0.3)\\nlegend: Training, Validation')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Loss\nline \"Training\": (1, 5), (2, 1)\nline \"Validation\": (1, 5), (2, 6)\nlegend: Training, Validation\n--- chart 2 of 2, row 1, column 2\ntitle: Accuracy\nline \"Training\": (1, 0.2), (2, 0.9)\nline \"Validation\": (1, 0.2), (2, 0.3)\nlegend: Training, Validation",
   "input": "draw(fig, [5, 1], [5, 6], [0.2, 0.9], [0.2, 0.3])"
  }
 ],
 "mpBoundary": [
  {
   "want": "Chart('line: (0, 10), (10, 0)\\ndots \"0\": (1, 2), (2, 4), (3, 1)\\ndots \"1\": (7, 8), (8, 5), (9, 9)\\nlegend: 0, 1')",
   "show": "line: (0, 10), (10, 0)\ndots \"0\": (1, 2), (2, 4), (3, 1)\ndots \"1\": (7, 8), (8, 5), (9, 9)\nlegend: 0, 1",
   "input": "draw(ax, [[1, 2], [2, 4], [3, 1]], [[7, 8], [8, 5], [9, 9]], 1, 1, -10)"
  },
  {
   "want": "Chart('line: (0, 3), (10, -2)\\ndots \"0\": (0, 1)\\ndots \"1\": (5, 5)\\nlegend: 0, 1')",
   "show": "line: (0, 3), (10, -2)\ndots \"0\": (0, 1)\ndots \"1\": (5, 5)\nlegend: 0, 1",
   "input": "draw(ax, [[0, 1]], [[5, 5]], 1, 2, -6)"
  },
  {
   "want": "Chart('line: (0, 5), (10, 5)\\ndots \"0\": (2, 2), (3, 3)\\ndots \"1\": (2, 8)\\nlegend: 0, 1')",
   "show": "line: (0, 5), (10, 5)\ndots \"0\": (2, 2), (3, 3)\ndots \"1\": (2, 8)\nlegend: 0, 1",
   "input": "draw(ax, [[2, 2], [3, 3]], [[2, 8]], 0, 1, -5)"
  },
  {
   "want": "Chart('line: (0, -8), (10, 12)\\ndots \"0\": (1, 1)\\ndots \"1\": (9, 1)\\nlegend: 0, 1')",
   "show": "line: (0, -8), (10, 12)\ndots \"0\": (1, 1)\ndots \"1\": (9, 1)\nlegend: 0, 1",
   "input": "draw(ax, [[1, 1]], [[9, 1]], 2, -1, -8)"
  },
  {
   "want": "Chart('line: (0, 2), (10, 12)\\ndots \"0\": (4, 0), (6, 1)\\ndots \"1\": (4, 9)\\nlegend: 0, 1')",
   "show": "line: (0, 2), (10, 12)\ndots \"0\": (4, 0), (6, 1)\ndots \"1\": (4, 9)\nlegend: 0, 1",
   "input": "draw(ax, [[4, 0], [6, 1]], [[4, 9]], -1, 1, -2)"
  },
  {
   "want": "Chart('line: (0, 5), (10, 2.5)\\ndots \"0\": (1, 9)\\ndots \"1\": (9, 9), (8, 7)\\nlegend: 0, 1')",
   "show": "line: (0, 5), (10, 2.5)\ndots \"0\": (1, 9)\ndots \"1\": (9, 9), (8, 7)\nlegend: 0, 1",
   "input": "draw(ax, [[1, 9]], [[9, 9], [8, 7]], 1, 4, -20)"
  },
  {
   "want": "Chart('line: (0, 8), (10, -2)\\ndots \"0\": (3, 2)\\ndots \"1\": (5, 7)\\nlegend: 0, 1')",
   "show": "line: (0, 8), (10, -2)\ndots \"0\": (3, 2)\ndots \"1\": (5, 7)\nlegend: 0, 1",
   "input": "draw(ax, [[3, 2]], [[5, 7]], 0.5, 0.5, -4)"
  },
  {
   "want": "Chart('line: (0, -1.5), (10, 8.5)\\ndots \"0\": (7, 1), (9, 3)\\ndots \"1\": (1, 6)\\nlegend: 0, 1')",
   "show": "line: (0, -1.5), (10, 8.5)\ndots \"0\": (7, 1), (9, 3)\ndots \"1\": (1, 6)\nlegend: 0, 1",
   "input": "draw(ax, [[7, 1], [9, 3]], [[1, 6]], -2, 2, 3)"
  }
 ],
 "mpPictures": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: 1\\nheatmap: 0 1 0 / 0 1 0 / 0 1 0\\naxes hidden\\n--- chart 2 of 3, row 1, column 2\\ntitle: 1 (7)\\nheatmap: 1 1 1 / 0 0 1 / 0 0 1\\naxes hidden\\n--- chart 3 of 3, row 1, column 3\\ntitle: 0\\nheatmap: 1 1 1 / 1 0 1 / 1 1 1\\naxes hidden')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: 1\nheatmap: 0 1 0 / 0 1 0 / 0 1 0\naxes hidden\n--- chart 2 of 3, row 1, column 2\ntitle: 1 (7)\nheatmap: 1 1 1 / 0 0 1 / 0 0 1\naxes hidden\n--- chart 3 of 3, row 1, column 3\ntitle: 0\nheatmap: 1 1 1 / 1 0 1 / 1 1 1\naxes hidden",
   "input": "draw(fig, [[[0, 1, 0], [0, 1, 0], [0, 1, 0]], [[1, 1, 1], [0, 0, 1], [0, 0, 1]], [[1, 1, 1], [1, 0, 1], [1, 1, 1]]], [1, 7, 0], [1, 1, 0])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: 3\\nheatmap: 0 1\\naxes hidden\\n--- chart 2 of 2, row 1, column 2\\ntitle: 4\\nheatmap: 1 0\\naxes hidden')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: 3\nheatmap: 0 1\naxes hidden\n--- chart 2 of 2, row 1, column 2\ntitle: 4\nheatmap: 1 0\naxes hidden",
   "input": "draw(fig, [[[0, 1]], [[1, 0]]], [3, 4], [3, 4])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: 9 (8)\\nheatmap: 1 0 / 0 1\\naxes hidden\\n--- chart 2 of 2, row 1, column 2\\ntitle: 8 (9)\\nheatmap: 0 1 / 1 0\\naxes hidden')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: 9 (8)\nheatmap: 1 0 / 0 1\naxes hidden\n--- chart 2 of 2, row 1, column 2\ntitle: 8 (9)\nheatmap: 0 1 / 1 0\naxes hidden",
   "input": "draw(fig, [[[1, 0], [0, 1]], [[0, 1], [1, 0]]], [8, 9], [9, 8])"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: 5\\nheatmap: 1 2\\naxes hidden\\n--- chart 2 of 3, row 1, column 2\\ntitle: 5 (6)\\nheatmap: 2 3\\naxes hidden\\n--- chart 3 of 3, row 1, column 3\\ntitle: 7\\nheatmap: 3 1\\naxes hidden')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: 5\nheatmap: 1 2\naxes hidden\n--- chart 2 of 3, row 1, column 2\ntitle: 5 (6)\nheatmap: 2 3\naxes hidden\n--- chart 3 of 3, row 1, column 3\ntitle: 7\nheatmap: 3 1\naxes hidden",
   "input": "draw(fig, [[[1, 2]], [[2, 3]], [[3, 1]]], [5, 6, 7], [5, 5, 7])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: 0\\nheatmap: 0 9\\naxes hidden\\n--- chart 2 of 2, row 1, column 2\\ntitle: 6 (0)\\nheatmap: 9 0\\naxes hidden')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: 0\nheatmap: 0 9\naxes hidden\n--- chart 2 of 2, row 1, column 2\ntitle: 6 (0)\nheatmap: 9 0\naxes hidden",
   "input": "draw(fig, [[[0, 9]], [[9, 0]]], [0, 0], [0, 6])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: 7 (2)\\nheatmap: 1 / 0\\naxes hidden\\n--- chart 2 of 2, row 1, column 2\\ntitle: 1\\nheatmap: 0 / 1\\naxes hidden')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: 7 (2)\nheatmap: 1 / 0\naxes hidden\n--- chart 2 of 2, row 1, column 2\ntitle: 1\nheatmap: 0 / 1\naxes hidden",
   "input": "draw(fig, [[[1], [0]], [[0], [1]]], [2, 1], [7, 1])"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: 1\\nheatmap: 4 5 / 6 7\\naxes hidden\\n--- chart 2 of 2, row 1, column 2\\ntitle: 2\\nheatmap: 7 6 / 5 4\\naxes hidden')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: 1\nheatmap: 4 5 / 6 7\naxes hidden\n--- chart 2 of 2, row 1, column 2\ntitle: 2\nheatmap: 7 6 / 5 4\naxes hidden",
   "input": "draw(fig, [[[4, 5], [6, 7]], [[7, 6], [5, 4]]], [1, 2], [1, 2])"
  },
  {
   "want": "Chart('--- chart 1 of 4, row 1, column 1\\ntitle: 1\\nheatmap: 1 0\\naxes hidden\\n--- chart 2 of 4, row 1, column 2\\ntitle: 2\\nheatmap: 0 1\\naxes hidden\\n--- chart 3 of 4, row 1, column 3\\ntitle: 8 (3)\\nheatmap: 1 3\\naxes hidden\\n--- chart 4 of 4, row 1, column 4\\ntitle: 9 (4)\\nheatmap: 2 0\\naxes hidden')",
   "show": "--- chart 1 of 4, row 1, column 1\ntitle: 1\nheatmap: 1 0\naxes hidden\n--- chart 2 of 4, row 1, column 2\ntitle: 2\nheatmap: 0 1\naxes hidden\n--- chart 3 of 4, row 1, column 3\ntitle: 8 (3)\nheatmap: 1 3\naxes hidden\n--- chart 4 of 4, row 1, column 4\ntitle: 9 (4)\nheatmap: 2 0\naxes hidden",
   "input": "draw(fig, [[[1, 0]], [[0, 1]], [[1, 3]], [[2, 0]]], [1, 2, 3, 4], [1, 2, 8, 9])"
  }
 ],
 "mpAttention": [
  {
   "want": "Chart('heatmap: 0.6103 0.2245 0.08259 0.08259 / 0.147 0.3995 0.05406 0.3995 / 0.07233 0.5344 0.1966 0.1966 / 0.0377 0.7573 0.1025 0.1025\\nnames on the x axis: the, tea, is, hot\\nnames on the y axis: the, tea, is, hot')",
   "show": "heatmap: 0.6103 0.2245 0.08259 0.08259 / 0.147 0.3995 0.05406 0.3995 / 0.07233 0.5344 0.1966 0.1966 / 0.0377 0.7573 0.1025 0.1025\nnames on the x axis: the, tea, is, hot\nnames on the y axis: the, tea, is, hot",
   "input": "draw(ax, [\"the\", \"tea\", \"is\", \"hot\"], [[2, 1, 0, 0], [1, 2, 0, 2], [0, 2, 1, 1], [0, 3, 1, 1]])"
  },
  {
   "want": "Chart('heatmap: 0.7311 0.2689 / 0.2689 0.7311\\nnames on the x axis: a, b\\nnames on the y axis: a, b')",
   "show": "heatmap: 0.7311 0.2689 / 0.2689 0.7311\nnames on the x axis: a, b\nnames on the y axis: a, b",
   "input": "draw(ax, [\"a\", \"b\"], [[1, 0], [0, 1]])"
  },
  {
   "want": "Chart('heatmap: 0.8808 0.1192 / 0.8808 0.1192\\nnames on the x axis: x, y\\nnames on the y axis: x, y')",
   "show": "heatmap: 0.8808 0.1192 / 0.8808 0.1192\nnames on the x axis: x, y\nnames on the y axis: x, y",
   "input": "draw(ax, [\"x\", \"y\"], [[2, 0], [3, 1]])"
  },
  {
   "want": "Chart('heatmap: 0.09003 0.2447 0.6652 / 0.2119 0.5761 0.2119 / 0.6652 0.09003 0.2447\\nnames on the x axis: it, ran, home\\nnames on the y axis: it, ran, home')",
   "show": "heatmap: 0.09003 0.2447 0.6652 / 0.2119 0.5761 0.2119 / 0.6652 0.09003 0.2447\nnames on the x axis: it, ran, home\nnames on the y axis: it, ran, home",
   "input": "draw(ax, [\"it\", \"ran\", \"home\"], [[1, 2, 3], [0, 1, 0], [2, 0, 1]])"
  },
  {
   "want": "Chart('heatmap: 0.01799 0.982 / 0.5 0.5\\nnames on the x axis: I, read\\nnames on the y axis: I, read')",
   "show": "heatmap: 0.01799 0.982 / 0.5 0.5\nnames on the x axis: I, read\nnames on the y axis: I, read",
   "input": "draw(ax, [\"I\", \"read\"], [[0, 4], [1, 1]])"
  },
  {
   "want": "Chart('heatmap: 0.1192 0.8808 / 0.9526 0.04743\\nnames on the x axis: up, down\\nnames on the y axis: up, down')",
   "show": "heatmap: 0.1192 0.8808 / 0.9526 0.04743\nnames on the x axis: up, down\nnames on the y axis: up, down",
   "input": "draw(ax, [\"up\", \"down\"], [[-1, 1], [3, 0]])"
  },
  {
   "want": "Chart('heatmap: 0.2119 0.2119 0.5761 / 0.9867 0.006648 0.006648 / 0.2447 0.6652 0.09003\\nnames on the x axis: p, q, r\\nnames on the y axis: p, q, r')",
   "show": "heatmap: 0.2119 0.2119 0.5761 / 0.9867 0.006648 0.006648 / 0.2447 0.6652 0.09003\nnames on the x axis: p, q, r\nnames on the y axis: p, q, r",
   "input": "draw(ax, [\"p\", \"q\", \"r\"], [[0, 0, 1], [5, 0, 0], [1, 2, 0]])"
  },
  {
   "want": "Chart('heatmap: 0.2689 0.7311 / 0.9526 0.04743\\nnames on the x axis: no, yes\\nnames on the y axis: no, yes')",
   "show": "heatmap: 0.2689 0.7311 / 0.9526 0.04743\nnames on the x axis: no, yes\nnames on the y axis: no, yes",
   "input": "draw(ax, [\"no\", \"yes\"], [[0.5, 1.5], [2, -1]])"
  }
 ],
 "mpMean": [
  {
   "want": "Chart('line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\nlevel dashed line at 48.8')",
   "show": "line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\nlevel dashed line at 48.8",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55])"
  },
  {
   "want": "Chart('line: (1, 10), (2, 20), (3, 15)\\nlevel dashed line at 15')",
   "show": "line: (1, 10), (2, 20), (3, 15)\nlevel dashed line at 15",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15])"
  },
  {
   "want": "Chart('line: (5, 9), (6, 7), (7, 8), (8, 3)\\nlevel dashed line at 6.75')",
   "show": "line: (5, 9), (6, 7), (7, 8), (8, 3)\nlevel dashed line at 6.75",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3])"
  },
  {
   "want": "Chart('line: (1, 100), (2, 50)\\nlevel dashed line at 75')",
   "show": "line: (1, 100), (2, 50)\nlevel dashed line at 75",
   "input": "draw(ax, [1, 2], [100, 50])"
  },
  {
   "want": "Chart('line: (10, 1), (20, 4), (30, 9), (40, 16)\\nlevel dashed line at 7.5')",
   "show": "line: (10, 1), (20, 4), (30, 9), (40, 16)\nlevel dashed line at 7.5",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16])"
  },
  {
   "want": "Chart('line: (2, 5), (4, 5), (8, 6)\\nlevel dashed line at 5.333')",
   "show": "line: (2, 5), (4, 5), (8, 6)\nlevel dashed line at 5.333",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6])"
  },
  {
   "want": "Chart('line: (1, 0), (3, 12), (5, 4), (7, 30)\\nlevel dashed line at 11.5')",
   "show": "line: (1, 0), (3, 12), (5, 4), (7, 30)\nlevel dashed line at 11.5",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30])"
  },
  {
   "want": "Chart('line: (3, 33), (4, 22), (5, 11)\\nlevel dashed line at 22')",
   "show": "line: (3, 33), (4, 22), (5, 11)\nlevel dashed line at 22",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11])"
  }
 ],
 "mpGoal": [
  {
   "want": "Chart('line \"Sold\": (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\nlevel dashed line at 50 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\nlevel dashed line at 50 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], 50)"
  },
  {
   "want": "Chart('line \"Sold\": (1, 10), (2, 20), (3, 15)\\nlevel dashed line at 18 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (1, 10), (2, 20), (3, 15)\nlevel dashed line at 18 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15], 18)"
  },
  {
   "want": "Chart('line \"Sold\": (5, 9), (6, 7), (7, 8), (8, 3)\\nlevel dashed line at 8 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (5, 9), (6, 7), (7, 8), (8, 3)\nlevel dashed line at 8 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3], 8)"
  },
  {
   "want": "Chart('line \"Sold\": (1, 100), (2, 50)\\nlevel dashed line at 75 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (1, 100), (2, 50)\nlevel dashed line at 75 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [1, 2], [100, 50], 75)"
  },
  {
   "want": "Chart('line \"Sold\": (10, 1), (20, 4), (30, 9), (40, 16)\\nlevel dashed line at 10 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (10, 1), (20, 4), (30, 9), (40, 16)\nlevel dashed line at 10 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16], 10)"
  },
  {
   "want": "Chart('line \"Sold\": (2, 5), (4, 5), (8, 6)\\nlevel dashed line at 5.5 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (2, 5), (4, 5), (8, 6)\nlevel dashed line at 5.5 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6], 5.5)"
  },
  {
   "want": "Chart('line \"Sold\": (1, 0), (3, 12), (5, 4), (7, 30)\\nlevel dashed line at 20 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (1, 0), (3, 12), (5, 4), (7, 30)\nlevel dashed line at 20 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30], 20)"
  },
  {
   "want": "Chart('line \"Sold\": (3, 33), (4, 22), (5, 11)\\nlevel dashed line at 25 \"Goal\"\\nlegend: Sold, Goal')",
   "show": "line \"Sold\": (3, 33), (4, 22), (5, 11)\nlevel dashed line at 25 \"Goal\"\nlegend: Sold, Goal",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11], 25)"
  }
 ],
 "mpStack": [
  {
   "want": "Chart('bars \"Hot\": Week 1 = 800, Week 2 = 600, Week 3 = 450\\nbars \"Iced\": Week 1 = 190 on top of 800, Week 2 = 120 on top of 600, Week 3 = 60 on top of 450\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": Week 1 = 800, Week 2 = 600, Week 3 = 450\nbars \"Iced\": Week 1 = 190 on top of 800, Week 2 = 120 on top of 600, Week 3 = 60 on top of 450\nlegend: Hot, Iced",
   "input": "draw(ax, [\"Week 1\", \"Week 2\", \"Week 3\"], [800, 600, 450], [190, 120, 60])"
  },
  {
   "want": "Chart('bars \"Hot\": A = 3, B = 5\\nbars \"Iced\": A = 2 on top of 3, B = 1 on top of 5\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": A = 3, B = 5\nbars \"Iced\": A = 2 on top of 3, B = 1 on top of 5\nlegend: Hot, Iced",
   "input": "draw(ax, [\"A\", \"B\"], [3, 5], [2, 1])"
  },
  {
   "want": "Chart('bars \"Hot\": Mon = 40, Tue = 35\\nbars \"Iced\": Mon = 10 on top of 40, Tue = 20 on top of 35\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": Mon = 40, Tue = 35\nbars \"Iced\": Mon = 10 on top of 40, Tue = 20 on top of 35\nlegend: Hot, Iced",
   "input": "draw(ax, [\"Mon\", \"Tue\"], [40, 35], [10, 20])"
  },
  {
   "want": "Chart('bars \"Hot\": x = 1, y = 2, z = 3\\nbars \"Iced\": x = 3 on top of 1, y = 2 on top of 2, z = 1 on top of 3\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": x = 1, y = 2, z = 3\nbars \"Iced\": x = 3 on top of 1, y = 2 on top of 2, z = 1 on top of 3\nlegend: Hot, Iced",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [1, 2, 3], [3, 2, 1])"
  },
  {
   "want": "Chart('bars \"Hot\": Park = 12, Market = 30\\nbars \"Iced\": Park = 12 on top of 12, Market = 6 on top of 30\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": Park = 12, Market = 30\nbars \"Iced\": Park = 12 on top of 12, Market = 6 on top of 30\nlegend: Hot, Iced",
   "input": "draw(ax, [\"Park\", \"Market\"], [12, 30], [12, 6])"
  },
  {
   "want": "Chart('bars \"Hot\": P = 5, Q = 5, R = 5\\nbars \"Iced\": P = 1 on top of 5, Q = 2 on top of 5, R = 3 on top of 5\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": P = 5, Q = 5, R = 5\nbars \"Iced\": P = 1 on top of 5, Q = 2 on top of 5, R = 3 on top of 5\nlegend: Hot, Iced",
   "input": "draw(ax, [\"P\", \"Q\", \"R\"], [5, 5, 5], [1, 2, 3])"
  },
  {
   "want": "Chart('bars \"Hot\": Jan = 90, Jul = 40\\nbars \"Iced\": Jan = 5 on top of 90, Jul = 70 on top of 40\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": Jan = 90, Jul = 40\nbars \"Iced\": Jan = 5 on top of 90, Jul = 70 on top of 40\nlegend: Hot, Iced",
   "input": "draw(ax, [\"Jan\", \"Jul\"], [90, 40], [5, 70])"
  },
  {
   "want": "Chart('bars \"Hot\": n = 4, s = 3, e = 2, w = 1\\nbars \"Iced\": n = 1 on top of 4, s = 1 on top of 3, e = 1 on top of 2, w = 2 on top of 1\\nlegend: Hot, Iced')",
   "show": "bars \"Hot\": n = 4, s = 3, e = 2, w = 1\nbars \"Iced\": n = 1 on top of 4, s = 1 on top of 3, e = 1 on top of 2, w = 2 on top of 1\nlegend: Hot, Iced",
   "input": "draw(ax, [\"n\", \"s\", \"e\", \"w\"], [4, 3, 2, 1], [1, 1, 1, 2])"
  }
 ],
 "mpLying": [
  {
   "want": "Chart('x label: Cups\\nbars to the right: Iced lemon tea = 33, Coffee with milk = 40, Masala chai = 48')",
   "show": "x label: Cups\nbars to the right: Iced lemon tea = 33, Coffee with milk = 40, Masala chai = 48",
   "input": "draw(ax, [\"Masala chai\", \"Coffee with milk\", \"Iced lemon tea\"], [48, 40, 33])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: New harbor = 8, Old town = 5')",
   "show": "x label: Cups\nbars to the right: New harbor = 8, Old town = 5",
   "input": "draw(ax, [\"Old town\", \"New harbor\"], [5, 8])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: c = 3, b = 2, a = 1')",
   "show": "x label: Cups\nbars to the right: c = 3, b = 2, a = 1",
   "input": "draw(ax, [\"a\", \"b\", \"c\"], [1, 2, 3])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: Four = 3, Three = 5, Two = 7, One = 9')",
   "show": "x label: Cups\nbars to the right: Four = 3, Three = 5, Two = 7, One = 9",
   "input": "draw(ax, [\"One\", \"Two\", \"Three\", \"Four\"], [9, 7, 5, 3])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: Lassi = 4, Tea = 0')",
   "show": "x label: Cups\nbars to the right: Lassi = 4, Tea = 0",
   "input": "draw(ax, [\"Tea\", \"Lassi\"], [0, 4])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: East gate = 11, South gate = 10, North gate = 12')",
   "show": "x label: Cups\nbars to the right: East gate = 11, South gate = 10, North gate = 12",
   "input": "draw(ax, [\"North gate\", \"South gate\", \"East gate\"], [12, 10, 11])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: q = 1, p = 2')",
   "show": "x label: Cups\nbars to the right: q = 1, p = 2",
   "input": "draw(ax, [\"p\", \"q\"], [2, 1])"
  },
  {
   "want": "Chart('x label: Cups\\nbars to the right: Blue = 20, Green = 10, Red = 30')",
   "show": "x label: Cups\nbars to the right: Blue = 20, Green = 10, Red = 30",
   "input": "draw(ax, [\"Red\", \"Green\", \"Blue\"], [30, 10, 20])"
  }
 ],
 "mpNumbers": [
  {
   "want": "Chart('bars: Station = 1954, Market = 2029, Park = 1286\\ntext \"1954\" at (Station, 1954)\\ntext \"2029\" at (Market, 2029)\\ntext \"1286\" at (Park, 1286)')",
   "show": "bars: Station = 1954, Market = 2029, Park = 1286\ntext \"1954\" at (Station, 1954)\ntext \"2029\" at (Market, 2029)\ntext \"1286\" at (Park, 1286)",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [1954, 2029, 1286])"
  },
  {
   "want": "Chart('bars: Tea = 300, Coffee = 180\\ntext \"300\" at (Tea, 300)\\ntext \"180\" at (Coffee, 180)')",
   "show": "bars: Tea = 300, Coffee = 180\ntext \"300\" at (Tea, 300)\ntext \"180\" at (Coffee, 180)",
   "input": "draw(ax, [\"Tea\", \"Coffee\"], [300, 180])"
  },
  {
   "want": "Chart('bars: Mon = 42, Tue = 51, Wed = 36\\ntext \"42\" at (Mon, 42)\\ntext \"51\" at (Tue, 51)\\ntext \"36\" at (Wed, 36)')",
   "show": "bars: Mon = 42, Tue = 51, Wed = 36\ntext \"42\" at (Mon, 42)\ntext \"51\" at (Tue, 51)\ntext \"36\" at (Wed, 36)",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [42, 51, 36])"
  },
  {
   "want": "Chart('bars: A = 4, B = 1, C = 3, D = 2\\ntext \"4\" at (A, 4)\\ntext \"1\" at (B, 1)\\ntext \"3\" at (C, 3)\\ntext \"2\" at (D, 2)')",
   "show": "bars: A = 4, B = 1, C = 3, D = 2\ntext \"4\" at (A, 4)\ntext \"1\" at (B, 1)\ntext \"3\" at (C, 3)\ntext \"2\" at (D, 2)",
   "input": "draw(ax, [\"A\", \"B\", \"C\", \"D\"], [4, 1, 3, 2])"
  },
  {
   "want": "Chart('bars: Cat = 7, Dog = 9\\ntext \"7\" at (Cat, 7)\\ntext \"9\" at (Dog, 9)')",
   "show": "bars: Cat = 7, Dog = 9\ntext \"7\" at (Cat, 7)\ntext \"9\" at (Dog, 9)",
   "input": "draw(ax, [\"Cat\", \"Dog\"], [7, 9])"
  },
  {
   "want": "Chart('bars: North = 0, South = 12, East = 5\\ntext \"0\" at (North, 0)\\ntext \"12\" at (South, 12)\\ntext \"5\" at (East, 5)')",
   "show": "bars: North = 0, South = 12, East = 5\ntext \"0\" at (North, 0)\ntext \"12\" at (South, 12)\ntext \"5\" at (East, 5)",
   "input": "draw(ax, [\"North\", \"South\", \"East\"], [0, 12, 5])"
  },
  {
   "want": "Chart('bars: x = 10, y = 30, z = 20\\ntext \"10\" at (x, 10)\\ntext \"30\" at (y, 30)\\ntext \"20\" at (z, 20)')",
   "show": "bars: x = 10, y = 30, z = 20\ntext \"10\" at (x, 10)\ntext \"30\" at (y, 30)\ntext \"20\" at (z, 20)",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 30, 20])"
  },
  {
   "want": "Chart('bars: Lassi = 15, Chai = 48, Tea = 40, Coffee = 33\\ntext \"15\" at (Lassi, 15)\\ntext \"48\" at (Chai, 48)\\ntext \"40\" at (Tea, 40)\\ntext \"33\" at (Coffee, 33)')",
   "show": "bars: Lassi = 15, Chai = 48, Tea = 40, Coffee = 33\ntext \"15\" at (Lassi, 15)\ntext \"48\" at (Chai, 48)\ntext \"40\" at (Tea, 40)\ntext \"33\" at (Coffee, 33)",
   "input": "draw(ax, [\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"], [15, 48, 40, 33])"
  }
 ],
 "mpChange": [
  {
   "want": "Chart('line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\nupright dashed line at 3\\ntext \"New price\" at (3, 60)')",
   "show": "line: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\nupright dashed line at 3\ntext \"New price\" at (3, 60)",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], 3)"
  },
  {
   "want": "Chart('line: (1, 10), (2, 20), (3, 15)\\nupright dashed line at 2\\ntext \"New price\" at (2, 20)')",
   "show": "line: (1, 10), (2, 20), (3, 15)\nupright dashed line at 2\ntext \"New price\" at (2, 20)",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15], 2)"
  },
  {
   "want": "Chart('line: (5, 9), (6, 7), (7, 8), (8, 3)\\nupright dashed line at 7\\ntext \"New price\" at (7, 9)')",
   "show": "line: (5, 9), (6, 7), (7, 8), (8, 3)\nupright dashed line at 7\ntext \"New price\" at (7, 9)",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3], 7)"
  },
  {
   "want": "Chart('line: (1, 100), (2, 50)\\nupright dashed line at 1.5\\ntext \"New price\" at (1.5, 100)')",
   "show": "line: (1, 100), (2, 50)\nupright dashed line at 1.5\ntext \"New price\" at (1.5, 100)",
   "input": "draw(ax, [1, 2], [100, 50], 1.5)"
  },
  {
   "want": "Chart('line: (10, 1), (20, 4), (30, 9), (40, 16)\\nupright dashed line at 25\\ntext \"New price\" at (25, 16)')",
   "show": "line: (10, 1), (20, 4), (30, 9), (40, 16)\nupright dashed line at 25\ntext \"New price\" at (25, 16)",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16], 25)"
  },
  {
   "want": "Chart('line: (2, 5), (4, 5), (8, 6)\\nupright dashed line at 4\\ntext \"New price\" at (4, 6)')",
   "show": "line: (2, 5), (4, 5), (8, 6)\nupright dashed line at 4\ntext \"New price\" at (4, 6)",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6], 4)"
  },
  {
   "want": "Chart('line: (1, 0), (3, 12), (5, 4), (7, 30)\\nupright dashed line at 5\\ntext \"New price\" at (5, 30)')",
   "show": "line: (1, 0), (3, 12), (5, 4), (7, 30)\nupright dashed line at 5\ntext \"New price\" at (5, 30)",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30], 5)"
  },
  {
   "want": "Chart('line: (3, 33), (4, 22), (5, 11)\\nupright dashed line at 4\\ntext \"New price\" at (4, 33)')",
   "show": "line: (3, 33), (4, 22), (5, 11)\nupright dashed line at 4\ntext \"New price\" at (4, 33)",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11], 4)"
  }
 ],
 "mpKinds": [
  {
   "want": "Chart('dots \"flat\": (40, 90), (60, 130)\\ndots \"house\": (120, 240), (150, 310)\\nlegend: flat, house')",
   "show": "dots \"flat\": (40, 90), (60, 130)\ndots \"house\": (120, 240), (150, 310)\nlegend: flat, house",
   "input": "draw(ax, table)\n\ntable:\n    kind  size  price\n0   flat    40     90\n1  house   120    240\n2   flat    60    130\n3  house   150    310"
  },
  {
   "want": "Chart('dots \"a\": (1, 2)\\ndots \"b\": (2, 1)\\nlegend: a, b')",
   "show": "dots \"a\": (1, 2)\ndots \"b\": (2, 1)\nlegend: a, b",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0    a     1      2\n1    b     2      1"
  },
  {
   "want": "Chart('dots \"x\": (5, 5), (6, 7), (7, 8)\\nlegend: x')",
   "show": "dots \"x\": (5, 5), (6, 7), (7, 8)\nlegend: x",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0    x     5      5\n1    x     6      7\n2    x     7      8"
  },
  {
   "want": "Chart('dots \"a\": (2, 2)\\ndots \"b\": (1, 1), (3, 3)\\nlegend: a, b')",
   "show": "dots \"a\": (2, 2)\ndots \"b\": (1, 1), (3, 3)\nlegend: a, b",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0    b     1      1\n1    a     2      2\n2    b     3      3"
  },
  {
   "want": "Chart('dots \"cat\": (4, 20), (5, 25)\\ndots \"dog\": (20, 30)\\nlegend: cat, dog')",
   "show": "dots \"cat\": (4, 20), (5, 25)\ndots \"dog\": (20, 30)\nlegend: cat, dog",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0  cat     4     20\n1  dog    20     30\n2  cat     5     25"
  },
  {
   "want": "Chart('dots \"a\": (3, 1)\\ndots \"b\": (2, 2)\\ndots \"c\": (1, 3)\\nlegend: a, b, c')",
   "show": "dots \"a\": (3, 1)\ndots \"b\": (2, 2)\ndots \"c\": (1, 3)\nlegend: a, b, c",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0    c     1      3\n1    b     2      2\n2    a     3      1"
  },
  {
   "want": "Chart('dots \"flat\": (30, 70), (35, 72)\\nlegend: flat')",
   "show": "dots \"flat\": (30, 70), (35, 72)\nlegend: flat",
   "input": "draw(ax, table)\n\ntable:\n   kind  size  price\n0  flat    30     70\n1  flat    35     72"
  },
  {
   "want": "Chart('dots \"new\": (10, 9), (20, 17)\\ndots \"old\": (10, 4), (20, 9)\\nlegend: new, old')",
   "show": "dots \"new\": (10, 9), (20, 17)\ndots \"old\": (10, 4), (20, 9)\nlegend: new, old",
   "input": "draw(ax, table)\n\ntable:\n  kind  size  price\n0  new    10      9\n1  old    10      4\n2  new    20     17\n3  old    20      9"
  }
 ],
 "mpTotals": [
  {
   "want": "Chart('bars: Market = 66, Park = 26, Station = 85')",
   "show": "bars: Market = 66, Park = 26, Station = 85",
   "input": "draw(ax, table)\n\ntable:\n     stand  cups\n0  Station    40\n1   Market    36\n2     Park    26\n3  Station    45\n4   Market    30"
  },
  {
   "want": "Chart('bars: A = 1, B = 5')",
   "show": "bars: A = 1, B = 5",
   "input": "draw(ax, table)\n\ntable:\n  stand  cups\n0     B     2\n1     A     1\n2     B     3"
  },
  {
   "want": "Chart('bars: Park = 30')",
   "show": "bars: Park = 30",
   "input": "draw(ax, table)\n\ntable:\n  stand  cups\n0  Park    10\n1  Park    20"
  },
  {
   "want": "Chart('bars: X = 6, Y = 5, Z = 5')",
   "show": "bars: X = 6, Y = 5, Z = 5",
   "input": "draw(ax, table)\n\ntable:\n  stand  cups\n0     X     5\n1     Y     5\n2     Z     5\n3     X     1"
  },
  {
   "want": "Chart('bars: North = 8, South = 7')",
   "show": "bars: North = 8, South = 7",
   "input": "draw(ax, table)\n\ntable:\n   stand  cups\n0  North     0\n1  South     7\n2  North     8"
  },
  {
   "want": "Chart('bars: a = 3, b = 2, c = 5')",
   "show": "bars: a = 3, b = 2, c = 5",
   "input": "draw(ax, table)\n\ntable:\n  stand  cups\n0     c     1\n1     b     2\n2     a     3\n3     c     4"
  },
  {
   "want": "Chart('bars: Market = 150, Station = 60')",
   "show": "bars: Market = 150, Station = 60",
   "input": "draw(ax, table)\n\ntable:\n     stand  cups\n0   Market   100\n1  Station    60\n2   Market    50"
  },
  {
   "want": "Chart('bars: P = 6, Q = 10, R = 2')",
   "show": "bars: P = 6, Q = 10, R = 2",
   "input": "draw(ax, table)\n\ntable:\n  stand  cups\n0     P     3\n1     Q     9\n2     P     3\n3     Q     1\n4     R     2"
  }
 ],
 "mpTwice": [
  {
   "want": "Chart('histogram: 0 to 2 = 0, 2 to 4 = 2, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 3, 10 to 12 = 1\\nhistogram: 0 to 2 = 0, 2 to 4 = 3, 4 to 6 = 4, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 0, 2 to 4 = 2, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 3, 10 to 12 = 1\nhistogram: 0 to 2 = 0, 2 to 4 = 3, 4 to 6 = 4, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [3, 9, 10, 8, 3, 9, 7, 5], [3, 4, 5, 3, 2, 5, 7, 4])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\\nhistogram: 0 to 2 = 2, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\nhistogram: 0 to 2 = 2, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [1, 3, 11], [1, 1, 5])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\\nhistogram: 0 to 2 = 0, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\nhistogram: 0 to 2 = 0, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [5, 7], [3, 5])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 3, 10 to 12 = 0\\nhistogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 3, 10 to 12 = 0\nhistogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [9, 9, 9], [1, 3, 5, 7])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nhistogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 1, 8 to 10 = 1, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nhistogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 1, 8 to 10 = 1, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [0.5, 2.5, 4.5], [6.5, 8.5])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\\nhistogram: 0 to 2 = 1, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 0, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 1\nhistogram: 0 to 2 = 1, 2 to 4 = 0, 4 to 6 = 0, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [11], [1])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 0, 2 to 4 = 2, 4 to 6 = 2, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nhistogram: 0 to 2 = 0, 2 to 4 = 1, 4 to 6 = 2, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 0, 2 to 4 = 2, 4 to 6 = 2, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nhistogram: 0 to 2 = 0, 2 to 4 = 1, 4 to 6 = 2, 6 to 8 = 1, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [3, 3, 5, 5], [3, 5, 5, 7])"
  },
  {
   "want": "Chart('histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 0, 6 to 8 = 2, 8 to 10 = 1, 10 to 12 = 0\\nhistogram: 0 to 2 = 3, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\\nlegend: Before, After')",
   "show": "histogram: 0 to 2 = 1, 2 to 4 = 1, 4 to 6 = 0, 6 to 8 = 2, 8 to 10 = 1, 10 to 12 = 0\nhistogram: 0 to 2 = 3, 2 to 4 = 1, 4 to 6 = 1, 6 to 8 = 0, 8 to 10 = 0, 10 to 12 = 0\nlegend: Before, After",
   "input": "draw(ax, [7, 1, 7, 9, 3], [1, 1, 3, 5, 1])"
  }
 ],
 "mpGrouped": [
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 970, 0.8 = 956, 1.8 = 624\\nbars, each 0.4 wide \"After\": 0.2 = 984, 1.2 = 1073, 2.2 = 662\\nnames on the x axis: Station, Market, Park\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 970, 0.8 = 956, 1.8 = 624\nbars, each 0.4 wide \"After\": 0.2 = 984, 1.2 = 1073, 2.2 = 662\nnames on the x axis: Station, Market, Park\nlegend: Before, After",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [970, 956, 624], [984, 1073, 662])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 1, 0.8 = 2\\nbars, each 0.4 wide \"After\": 0.2 = 2, 1.2 = 1\\nnames on the x axis: A, B\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 1, 0.8 = 2\nbars, each 0.4 wide \"After\": 0.2 = 2, 1.2 = 1\nnames on the x axis: A, B\nlegend: Before, After",
   "input": "draw(ax, [\"A\", \"B\"], [1, 2], [2, 1])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 5, 0.8 = 6, 1.8 = 7\\nbars, each 0.4 wide \"After\": 0.2 = 6, 1.2 = 6, 2.2 = 6\\nnames on the x axis: x, y, z\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 5, 0.8 = 6, 1.8 = 7\nbars, each 0.4 wide \"After\": 0.2 = 6, 1.2 = 6, 2.2 = 6\nnames on the x axis: x, y, z\nlegend: Before, After",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [5, 6, 7], [6, 6, 6])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 10, 0.8 = 0\\nbars, each 0.4 wide \"After\": 0.2 = 12, 1.2 = 4\\nnames on the x axis: Mon, Tue\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 10, 0.8 = 0\nbars, each 0.4 wide \"After\": 0.2 = 12, 1.2 = 4\nnames on the x axis: Mon, Tue\nlegend: Before, After",
   "input": "draw(ax, [\"Mon\", \"Tue\"], [10, 0], [12, 4])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 1, 0.8 = 2, 1.8 = 3, 2.8 = 4\\nbars, each 0.4 wide \"After\": 0.2 = 4, 1.2 = 3, 2.2 = 2, 3.2 = 1\\nnames on the x axis: p, q, r, s\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 1, 0.8 = 2, 1.8 = 3, 2.8 = 4\nbars, each 0.4 wide \"After\": 0.2 = 4, 1.2 = 3, 2.2 = 2, 3.2 = 1\nnames on the x axis: p, q, r, s\nlegend: Before, After",
   "input": "draw(ax, [\"p\", \"q\", \"r\", \"s\"], [1, 2, 3, 4], [4, 3, 2, 1])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 30, 0.8 = 12\\nbars, each 0.4 wide \"After\": 0.2 = 28, 1.2 = 25\\nnames on the x axis: Tea, Lassi\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 30, 0.8 = 12\nbars, each 0.4 wide \"After\": 0.2 = 28, 1.2 = 25\nnames on the x axis: Tea, Lassi\nlegend: Before, After",
   "input": "draw(ax, [\"Tea\", \"Lassi\"], [30, 12], [28, 25])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 8, 0.8 = 9\\nbars, each 0.4 wide \"After\": 0.2 = 9, 1.2 = 11\\nnames on the x axis: n, m\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 8, 0.8 = 9\nbars, each 0.4 wide \"After\": 0.2 = 9, 1.2 = 11\nnames on the x axis: n, m\nlegend: Before, After",
   "input": "draw(ax, [\"n\", \"m\"], [8, 9], [9, 11])"
  },
  {
   "want": "Chart('bars, each 0.4 wide \"Before\": -0.2 = 3, 0.8 = 1, 1.8 = 2\\nbars, each 0.4 wide \"After\": 0.2 = 2, 1.2 = 2, 2.2 = 5\\nnames on the x axis: u, v, w\\nlegend: Before, After')",
   "show": "bars, each 0.4 wide \"Before\": -0.2 = 3, 0.8 = 1, 1.8 = 2\nbars, each 0.4 wide \"After\": 0.2 = 2, 1.2 = 2, 2.2 = 5\nnames on the x axis: u, v, w\nlegend: Before, After",
   "input": "draw(ax, [\"u\", \"v\", \"w\"], [3, 1, 2], [2, 2, 5])"
  }
 ],
 "mpPanels": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: Station\\nline: (1, 40), (2, 42), (3, 39)\\n--- chart 2 of 3, row 1, column 2\\ntitle: Market\\nline: (1, 36), (2, 30), (3, 45)\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: Park\\nline: (1, 26), (2, 25), (3, 28)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: Station\nline: (1, 40), (2, 42), (3, 39)\n--- chart 2 of 3, row 1, column 2\ntitle: Market\nline: (1, 36), (2, 30), (3, 45)\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: Park\nline: (1, 26), (2, 25), (3, 28)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], {\"Station\": [40, 42, 39], \"Market\": [36, 30, 45], \"Park\": [26, 25, 28]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: A\\nline: (1, 1), (2, 2)\\n--- chart 2 of 2, row 1, column 2\\ntitle: B\\nline: (1, 2), (2, 1)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: A\nline: (1, 1), (2, 2)\n--- chart 2 of 2, row 1, column 2\ntitle: B\nline: (1, 2), (2, 1)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2], {\"A\": [1, 2], \"B\": [2, 1]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: x\\nline: (1, 0), (2, 1), (3, 0)\\n--- chart 2 of 2, row 1, column 2\\ntitle: y\\nline: (1, 5), (2, 5), (3, 6)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: x\nline: (1, 0), (2, 1), (3, 0)\n--- chart 2 of 2, row 1, column 2\ntitle: y\nline: (1, 5), (2, 5), (3, 6)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], {\"x\": [0, 1, 0], \"y\": [5, 5, 6]})"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: p\\nline: (4, 1), (5, 1)\\n--- chart 2 of 3, row 1, column 2\\ntitle: q\\nline: (4, 2), (5, 2)\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: r\\nline: (4, 3), (5, 3)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: p\nline: (4, 1), (5, 1)\n--- chart 2 of 3, row 1, column 2\ntitle: q\nline: (4, 2), (5, 2)\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: r\nline: (4, 3), (5, 3)\nshares its y axis with another chart",
   "input": "draw(fig, [4, 5], {\"p\": [1, 1], \"q\": [2, 2], \"r\": [3, 3]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: Hot\\nline: (1, 9), (2, 8), (3, 7), (4, 6)\\n--- chart 2 of 2, row 1, column 2\\ntitle: Iced\\nline: (1, 1), (2, 3), (3, 5), (4, 8)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: Hot\nline: (1, 9), (2, 8), (3, 7), (4, 6)\n--- chart 2 of 2, row 1, column 2\ntitle: Iced\nline: (1, 1), (2, 3), (3, 5), (4, 8)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3, 4], {\"Hot\": [9, 8, 7, 6], \"Iced\": [1, 3, 5, 8]})"
  },
  {
   "want": "Chart('--- chart 1 of 4, row 1, column 1\\ntitle: one\\nline: (10, 100), (20, 50)\\n--- chart 2 of 4, row 1, column 2\\ntitle: two\\nline: (10, 50), (20, 100)\\nshares its y axis with another chart\\n--- chart 3 of 4, row 1, column 3\\ntitle: three\\nline: (10, 75), (20, 75)\\nshares its y axis with another chart\\n--- chart 4 of 4, row 1, column 4\\ntitle: four\\nline: (10, 0), (20, 10)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 4, row 1, column 1\ntitle: one\nline: (10, 100), (20, 50)\n--- chart 2 of 4, row 1, column 2\ntitle: two\nline: (10, 50), (20, 100)\nshares its y axis with another chart\n--- chart 3 of 4, row 1, column 3\ntitle: three\nline: (10, 75), (20, 75)\nshares its y axis with another chart\n--- chart 4 of 4, row 1, column 4\ntitle: four\nline: (10, 0), (20, 10)\nshares its y axis with another chart",
   "input": "draw(fig, [10, 20], {\"one\": [100, 50], \"two\": [50, 100], \"three\": [75, 75], \"four\": [0, 10]})"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: up\\nline: (1, 1), (2, 2), (3, 3)\\n--- chart 2 of 2, row 1, column 2\\ntitle: down\\nline: (1, 3), (2, 2), (3, 1)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: up\nline: (1, 1), (2, 2), (3, 3)\n--- chart 2 of 2, row 1, column 2\ntitle: down\nline: (1, 3), (2, 2), (3, 1)\nshares its y axis with another chart",
   "input": "draw(fig, [1, 2, 3], {\"up\": [1, 2, 3], \"down\": [3, 2, 1]})"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: m\\nline: (7, 4), (8, 6)\\n--- chart 2 of 3, row 1, column 2\\ntitle: n\\nline: (7, 6), (8, 4)\\nshares its y axis with another chart\\n--- chart 3 of 3, row 1, column 3\\ntitle: o\\nline: (7, 5), (8, 5)\\nshares its y axis with another chart')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: m\nline: (7, 4), (8, 6)\n--- chart 2 of 3, row 1, column 2\ntitle: n\nline: (7, 6), (8, 4)\nshares its y axis with another chart\n--- chart 3 of 3, row 1, column 3\ntitle: o\nline: (7, 5), (8, 5)\nshares its y axis with another chart",
   "input": "draw(fig, [7, 8], {\"m\": [4, 6], \"n\": [6, 4], \"o\": [5, 5]})"
  }
 ],
 "mpHeat": [
  {
   "want": "Chart('heatmap: 9030 9920 6230 5915 / 5545 6085 6340 5945 / 9080 9260 9405 9130\\nnames on the x axis: 23, 24, 25, 26\\nnames on the y axis: Market, Park, Station')",
   "show": "heatmap: 9030 9920 6230 5915 / 5545 6085 6340 5945 / 9080 9260 9405 9130\nnames on the x axis: 23, 24, 25, 26\nnames on the y axis: Market, Park, Station",
   "input": "draw(ax, [[9030, 9920, 6230, 5915], [5545, 6085, 6340, 5945], [9080, 9260, 9405, 9130]], [\"Market\", \"Park\", \"Station\"], [\"23\", \"24\", \"25\", \"26\"])"
  },
  {
   "want": "Chart('heatmap: 1 2 / 3 4\\nnames on the x axis: c, d\\nnames on the y axis: a, b')",
   "show": "heatmap: 1 2 / 3 4\nnames on the x axis: c, d\nnames on the y axis: a, b",
   "input": "draw(ax, [[1, 2], [3, 4]], [\"a\", \"b\"], [\"c\", \"d\"])"
  },
  {
   "want": "Chart('heatmap: 5 0 5\\nnames on the x axis: x, y, z\\nnames on the y axis: only')",
   "show": "heatmap: 5 0 5\nnames on the x axis: x, y, z\nnames on the y axis: only",
   "input": "draw(ax, [[5, 0, 5]], [\"only\"], [\"x\", \"y\", \"z\"])"
  },
  {
   "want": "Chart('heatmap: 1 / 2 / 3\\nnames on the x axis: n\\nnames on the y axis: p, q, r')",
   "show": "heatmap: 1 / 2 / 3\nnames on the x axis: n\nnames on the y axis: p, q, r",
   "input": "draw(ax, [[1], [2], [3]], [\"p\", \"q\", \"r\"], [\"n\"])"
  },
  {
   "want": "Chart('heatmap: 0 1 / 1 0\\nnames on the x axis: no, yes\\nnames on the y axis: no, yes')",
   "show": "heatmap: 0 1 / 1 0\nnames on the x axis: no, yes\nnames on the y axis: no, yes",
   "input": "draw(ax, [[0, 1], [1, 0]], [\"no\", \"yes\"], [\"no\", \"yes\"])"
  },
  {
   "want": "Chart('heatmap: 3 6 9 / 2 4 6\\nnames on the x axis: 1, 2, 3\\nnames on the y axis: three, two')",
   "show": "heatmap: 3 6 9 / 2 4 6\nnames on the x axis: 1, 2, 3\nnames on the y axis: three, two",
   "input": "draw(ax, [[3, 6, 9], [2, 4, 6]], [\"three\", \"two\"], [\"1\", \"2\", \"3\"])"
  },
  {
   "want": "Chart('heatmap: 10 20 / 20 10 / 15 15\\nnames on the x axis: am, pm\\nnames on the y axis: Mon, Tue, Wed')",
   "show": "heatmap: 10 20 / 20 10 / 15 15\nnames on the x axis: am, pm\nnames on the y axis: Mon, Tue, Wed",
   "input": "draw(ax, [[10, 20], [20, 10], [15, 15]], [\"Mon\", \"Tue\", \"Wed\"], [\"am\", \"pm\"])"
  },
  {
   "want": "Chart('heatmap: 7 1 / 1 7\\nnames on the x axis: left, right\\nnames on the y axis: up, down')",
   "show": "heatmap: 7 1 / 1 7\nnames on the x axis: left, right\nnames on the y axis: up, down",
   "input": "draw(ax, [[7, 1], [1, 7]], [\"up\", \"down\"], [\"left\", \"right\"])"
  }
 ],
 "mpTrend": [
  {
   "want": "Chart('line \"Trend\": (1, 42), (2, 46.5), (3, 43), (4, 49), (5, 50.33)\\ndots: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\\nlegend: Trend')",
   "show": "line \"Trend\": (1, 42), (2, 46.5), (3, 43), (4, 49), (5, 50.33)\ndots: (1, 42), (2, 51), (3, 36), (4, 60), (5, 55)\nlegend: Trend",
   "input": "draw(ax, [1, 2, 3, 4, 5], [42, 51, 36, 60, 55], 3)"
  },
  {
   "want": "Chart('line \"Trend\": (1, 10), (2, 15), (3, 17.5)\\ndots: (1, 10), (2, 20), (3, 15)\\nlegend: Trend')",
   "show": "line \"Trend\": (1, 10), (2, 15), (3, 17.5)\ndots: (1, 10), (2, 20), (3, 15)\nlegend: Trend",
   "input": "draw(ax, [1, 2, 3], [10, 20, 15], 2)"
  },
  {
   "want": "Chart('line \"Trend\": (5, 9), (6, 8), (7, 8), (8, 6)\\ndots: (5, 9), (6, 7), (7, 8), (8, 3)\\nlegend: Trend')",
   "show": "line \"Trend\": (5, 9), (6, 8), (7, 8), (8, 6)\ndots: (5, 9), (6, 7), (7, 8), (8, 3)\nlegend: Trend",
   "input": "draw(ax, [5, 6, 7, 8], [9, 7, 8, 3], 3)"
  },
  {
   "want": "Chart('line \"Trend\": (1, 100), (2, 75)\\ndots: (1, 100), (2, 50)\\nlegend: Trend')",
   "show": "line \"Trend\": (1, 100), (2, 75)\ndots: (1, 100), (2, 50)\nlegend: Trend",
   "input": "draw(ax, [1, 2], [100, 50], 2)"
  },
  {
   "want": "Chart('line \"Trend\": (10, 1), (20, 2.5), (30, 6.5), (40, 12.5)\\ndots: (10, 1), (20, 4), (30, 9), (40, 16)\\nlegend: Trend')",
   "show": "line \"Trend\": (10, 1), (20, 2.5), (30, 6.5), (40, 12.5)\ndots: (10, 1), (20, 4), (30, 9), (40, 16)\nlegend: Trend",
   "input": "draw(ax, [10, 20, 30, 40], [1, 4, 9, 16], 2)"
  },
  {
   "want": "Chart('line \"Trend\": (2, 5), (4, 5), (8, 5.5)\\ndots: (2, 5), (4, 5), (8, 6)\\nlegend: Trend')",
   "show": "line \"Trend\": (2, 5), (4, 5), (8, 5.5)\ndots: (2, 5), (4, 5), (8, 6)\nlegend: Trend",
   "input": "draw(ax, [2, 4, 8], [5, 5, 6], 2)"
  },
  {
   "want": "Chart('line \"Trend\": (1, 0), (3, 6), (5, 5.333), (7, 11.5)\\ndots: (1, 0), (3, 12), (5, 4), (7, 30)\\nlegend: Trend')",
   "show": "line \"Trend\": (1, 0), (3, 6), (5, 5.333), (7, 11.5)\ndots: (1, 0), (3, 12), (5, 4), (7, 30)\nlegend: Trend",
   "input": "draw(ax, [1, 3, 5, 7], [0, 12, 4, 30], 4)"
  },
  {
   "want": "Chart('line \"Trend\": (3, 33), (4, 27.5), (5, 16.5)\\ndots: (3, 33), (4, 22), (5, 11)\\nlegend: Trend')",
   "show": "line \"Trend\": (3, 33), (4, 27.5), (5, 16.5)\ndots: (3, 33), (4, 22), (5, 11)\nlegend: Trend",
   "input": "draw(ax, [3, 4, 5], [33, 22, 11], 2)"
  }
 ],
 "mpShares": [
  {
   "want": "Chart('x label: Percent\\nbars to the right: Park = 24.41, Station = 37.08, Market = 38.51')",
   "show": "x label: Percent\nbars to the right: Park = 24.41, Station = 37.08, Market = 38.51",
   "input": "draw(ax, [\"Station\", \"Market\", \"Park\"], [1954, 2029, 1286])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: Coffee = 37.5, Tea = 62.5')",
   "show": "x label: Percent\nbars to the right: Coffee = 37.5, Tea = 62.5",
   "input": "draw(ax, [\"Tea\", \"Coffee\"], [300, 180])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: Wed = 27.91, Mon = 32.56, Tue = 39.53')",
   "show": "x label: Percent\nbars to the right: Wed = 27.91, Mon = 32.56, Tue = 39.53",
   "input": "draw(ax, [\"Mon\", \"Tue\", \"Wed\"], [42, 51, 36])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: B = 10, D = 20, C = 30, A = 40')",
   "show": "x label: Percent\nbars to the right: B = 10, D = 20, C = 30, A = 40",
   "input": "draw(ax, [\"A\", \"B\", \"C\", \"D\"], [4, 1, 3, 2])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: Cat = 43.75, Dog = 56.25')",
   "show": "x label: Percent\nbars to the right: Cat = 43.75, Dog = 56.25",
   "input": "draw(ax, [\"Cat\", \"Dog\"], [7, 9])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: North = 0, East = 29.41, South = 70.59')",
   "show": "x label: Percent\nbars to the right: North = 0, East = 29.41, South = 70.59",
   "input": "draw(ax, [\"North\", \"South\", \"East\"], [0, 12, 5])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: x = 16.67, z = 33.33, y = 50')",
   "show": "x label: Percent\nbars to the right: x = 16.67, z = 33.33, y = 50",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [10, 30, 20])"
  },
  {
   "want": "Chart('x label: Percent\\nbars to the right: Lassi = 11.03, Coffee = 24.26, Tea = 29.41, Chai = 35.29')",
   "show": "x label: Percent\nbars to the right: Lassi = 11.03, Coffee = 24.26, Tea = 29.41, Chai = 35.29",
   "input": "draw(ax, [\"Lassi\", \"Chai\", \"Tea\", \"Coffee\"], [15, 48, 40, 33])"
  }
 ],
 "mpFit": [
  {
   "want": "Chart('line: (25, 117.4), (36, 78.94)\\ndots: (25, 118), (27, 110), (30, 100), (33, 88), (36, 80)')",
   "show": "line: (25, 117.4), (36, 78.94)\ndots: (25, 118), (27, 110), (30, 100), (33, 88), (36, 80)",
   "input": "draw(ax, [25, 27, 30, 33, 36], [118, 110, 100, 88, 80])"
  },
  {
   "want": "Chart('line: (1, 1.833), (3, 6.833)\\ndots: (1, 2), (2, 4), (3, 7)')",
   "show": "line: (1, 1.833), (3, 6.833)\ndots: (1, 2), (2, 4), (3, 7)",
   "input": "draw(ax, [1, 2, 3], [2, 4, 7])"
  },
  {
   "want": "Chart('line: (10, 8.3), (40, 1.7)\\ndots: (10, 8), (20, 6), (30, 5), (40, 1)')",
   "show": "line: (10, 8.3), (40, 1.7)\ndots: (10, 8), (20, 6), (30, 5), (40, 1)",
   "input": "draw(ax, [10, 20, 30, 40], [8, 6, 5, 1])"
  },
  {
   "want": "Chart('line: (0, 5), (1, 9)\\ndots: (0, 5), (1, 9)')",
   "show": "line: (0, 5), (1, 9)\ndots: (0, 5), (1, 9)",
   "input": "draw(ax, [0, 1], [5, 9])"
  },
  {
   "want": "Chart('line: (1, 11.33), (3, 29.33)\\ndots: (3, 30), (1, 12), (2, 19)')",
   "show": "line: (1, 11.33), (3, 29.33)\ndots: (3, 30), (1, 12), (2, 19)",
   "input": "draw(ax, [3, 1, 2], [30, 12, 19])"
  },
  {
   "want": "Chart('line: (50, 1.1), (80, 4.4)\\ndots: (50, 1), (60, 3), (70, 2), (80, 5)')",
   "show": "line: (50, 1.1), (80, 4.4)\ndots: (50, 1), (60, 3), (70, 2), (80, 5)",
   "input": "draw(ax, [50, 60, 70, 80], [1, 3, 2, 5])"
  },
  {
   "want": "Chart('line: (5, 10), (9, 18.57)\\ndots: (5, 10), (6, 13), (7, 13), (9, 19)')",
   "show": "line: (5, 10), (9, 18.57)\ndots: (5, 10), (6, 13), (7, 13), (9, 19)",
   "input": "draw(ax, [5, 6, 7, 9], [10, 13, 13, 19])"
  },
  {
   "want": "Chart('line: (1.5, 3.079), (4, 0.05263)\\ndots: (1.5, 3), (2.5, 2), (4, 0)')",
   "show": "line: (1.5, 3.079), (4, 0.05263)\ndots: (1.5, 3), (2.5, 2), (4, 0)",
   "input": "draw(ax, [1.5, 2.5, 4], [3, 2, 0])"
  }
 ],
 "mpBand": [
  {
   "want": "Chart('line: (1, 9), (2, 6), (3, 4), (4, 3)\\nshaded area: x from 1 to 4, y from 3 to 9.816')",
   "show": "line: (1, 9), (2, 6), (3, 4), (4, 3)\nshaded area: x from 1 to 4, y from 3 to 9.816",
   "input": "draw(ax, [1, 2, 3, 4], [[9, 6, 4, 3], [8, 7, 5, 3], [10, 5, 3, 3]])"
  },
  {
   "want": "Chart('line: (1, 2), (2, 3)\\nshaded area: x from 1 to 2, y from 1 to 4')",
   "show": "line: (1, 2), (2, 3)\nshaded area: x from 1 to 2, y from 1 to 4",
   "input": "draw(ax, [1, 2], [[1, 2], [3, 4]])"
  },
  {
   "want": "Chart('line: (1, 6), (2, 5.5), (3, 5)\\nshaded area: x from 1 to 3, y from 5 to 7')",
   "show": "line: (1, 6), (2, 5.5), (3, 5)\nshaded area: x from 1 to 3, y from 5 to 7",
   "input": "draw(ax, [1, 2, 3], [[5, 5, 5], [7, 6, 5]])"
  },
  {
   "want": "Chart('line: (0, 2), (10, 8)\\nshaded area: x from 0 to 10, y from 0.367 to 9.633')",
   "show": "line: (0, 2), (10, 8)\nshaded area: x from 0 to 10, y from 0.367 to 9.633",
   "input": "draw(ax, [0, 10], [[0, 10], [2, 8], [4, 6]])"
  },
  {
   "want": "Chart('line: (1, 2), (2, 2), (3, 2)\\nshaded area: x from 1 to 3, y from 1 to 3')",
   "show": "line: (1, 2), (2, 2), (3, 2)\nshaded area: x from 1 to 3, y from 1 to 3",
   "input": "draw(ax, [1, 2, 3], [[3, 2, 1], [1, 2, 3]])"
  },
  {
   "want": "Chart('line: (4, 20), (5, 20)\\nshaded area: x from 4 to 5, y from 10 to 30')",
   "show": "line: (4, 20), (5, 20)\nshaded area: x from 4 to 5, y from 10 to 30",
   "input": "draw(ax, [4, 5], [[10, 20], [30, 20]])"
  },
  {
   "want": "Chart('line: (1, 2), (2, 4), (3, 7)\\nshaded area: x from 1 to 3, y from 1 to 9')",
   "show": "line: (1, 2), (2, 4), (3, 7)\nshaded area: x from 1 to 3, y from 1 to 9",
   "input": "draw(ax, [1, 2, 3], [[1, 4, 9], [3, 4, 5]])"
  },
  {
   "want": "Chart('line: (2, 7), (4, 3), (6, 3)\\nshaded area: x from 2 to 6, y from 2.184 to 7.816')",
   "show": "line: (2, 7), (4, 3), (6, 3)\nshaded area: x from 2 to 6, y from 2.184 to 7.816",
   "input": "draw(ax, [2, 4, 6], [[6, 3, 2], [8, 3, 4], [7, 3, 3]])"
  }
 ],
 "mpLog": [
  {
   "want": "Chart('line with markers: (2018, 10), (2019, 900), (2020, 40000), (2021, 9000000)\\ny scale: log')",
   "show": "line with markers: (2018, 10), (2019, 900), (2020, 40000), (2021, 9000000)\ny scale: log",
   "input": "draw(ax, [2018, 2019, 2020, 2021], [10, 900, 40000, 9000000])"
  },
  {
   "want": "Chart('line with markers: (1, 1), (2, 10), (3, 100)\\ny scale: log')",
   "show": "line with markers: (1, 1), (2, 10), (3, 100)\ny scale: log",
   "input": "draw(ax, [1, 2, 3], [1, 10, 100])"
  },
  {
   "want": "Chart('line with markers: (2000, 5), (2010, 50000)\\ny scale: log')",
   "show": "line with markers: (2000, 5), (2010, 50000)\ny scale: log",
   "input": "draw(ax, [2000, 2010], [5, 50000])"
  },
  {
   "want": "Chart('line with markers: (1, 2), (2, 4), (3, 8), (4, 16)\\ny scale: log')",
   "show": "line with markers: (1, 2), (2, 4), (3, 8), (4, 16)\ny scale: log",
   "input": "draw(ax, [1, 2, 3, 4], [2, 4, 8, 16])"
  },
  {
   "want": "Chart('line with markers: (1990, 300), (2000, 20000), (2010, 7000000)\\ny scale: log')",
   "show": "line with markers: (1990, 300), (2000, 20000), (2010, 7000000)\ny scale: log",
   "input": "draw(ax, [1990, 2000, 2010], [300, 20000, 7000000])"
  },
  {
   "want": "Chart('line with markers: (0, 1), (1, 1000)\\ny scale: log')",
   "show": "line with markers: (0, 1), (1, 1000)\ny scale: log",
   "input": "draw(ax, [0, 1], [1, 1000])"
  },
  {
   "want": "Chart('line with markers: (1, 7), (3, 70), (5, 7000)\\ny scale: log')",
   "show": "line with markers: (1, 7), (3, 70), (5, 7000)\ny scale: log",
   "input": "draw(ax, [1, 3, 5], [7, 70, 7000])"
  },
  {
   "want": "Chart('line with markers: (2020, 1000), (2021, 100), (2022, 10)\\ny scale: log')",
   "show": "line with markers: (2020, 1000), (2021, 100), (2022, 10)\ny scale: log",
   "input": "draw(ax, [2020, 2021, 2022], [1000, 100, 10])"
  }
 ],
 "mpLoss": [
  {
   "want": "Chart('line \"Training\": (1, 9), (2, 6), (3, 4), (4, 3), (5, 2), (6, 1.5)\\nline \"Validation\": (1, 10), (2, 7), (3, 5.5), (4, 5), (5, 5.6), (6, 6.5)\\nupright dashed line at 4 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 9), (2, 6), (3, 4), (4, 3), (5, 2), (6, 1.5)\nline \"Validation\": (1, 10), (2, 7), (3, 5.5), (4, 5), (5, 5.6), (6, 6.5)\nupright dashed line at 4 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [9, 6, 4, 3, 2, 1.5], [10, 7, 5.5, 5, 5.6, 6.5])"
  },
  {
   "want": "Chart('line \"Training\": (1, 3), (2, 2), (3, 1)\\nline \"Validation\": (1, 3), (2, 3), (3, 4)\\nupright dashed line at 1 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 3), (2, 2), (3, 1)\nline \"Validation\": (1, 3), (2, 3), (3, 4)\nupright dashed line at 1 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [3, 2, 1], [3, 3, 4])"
  },
  {
   "want": "Chart('line \"Training\": (1, 5), (2, 4), (3, 3)\\nline \"Validation\": (1, 6), (2, 5), (3, 4)\\nupright dashed line at 3 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 5), (2, 4), (3, 3)\nline \"Validation\": (1, 6), (2, 5), (3, 4)\nupright dashed line at 3 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [5, 4, 3], [6, 5, 4])"
  },
  {
   "want": "Chart('line \"Training\": (1, 1), (2, 1)\\nline \"Validation\": (1, 2), (2, 1)\\nupright dashed line at 2 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 1), (2, 1)\nline \"Validation\": (1, 2), (2, 1)\nupright dashed line at 2 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [1, 1], [2, 1])"
  },
  {
   "want": "Chart('line \"Training\": (1, 8), (2, 7), (3, 6), (4, 5)\\nline \"Validation\": (1, 9), (2, 6), (3, 6), (4, 8)\\nupright dashed line at 2 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 8), (2, 7), (3, 6), (4, 5)\nline \"Validation\": (1, 9), (2, 6), (3, 6), (4, 8)\nupright dashed line at 2 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [8, 7, 6, 5], [9, 6, 6, 8])"
  },
  {
   "want": "Chart('line \"Training\": (1, 4), (2, 3), (3, 2), (4, 1), (5, 0)\\nline \"Validation\": (1, 5), (2, 6), (3, 7), (4, 8), (5, 9)\\nupright dashed line at 1 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 4), (2, 3), (3, 2), (4, 1), (5, 0)\nline \"Validation\": (1, 5), (2, 6), (3, 7), (4, 8), (5, 9)\nupright dashed line at 1 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [4, 3, 2, 1, 0], [5, 6, 7, 8, 9])"
  },
  {
   "want": "Chart('line \"Training\": (1, 0.9), (2, 0.5), (3, 0.4)\\nline \"Validation\": (1, 0.8), (2, 0.55), (3, 0.6)\\nupright dashed line at 2 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 0.9), (2, 0.5), (3, 0.4)\nline \"Validation\": (1, 0.8), (2, 0.55), (3, 0.6)\nupright dashed line at 2 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [0.9, 0.5, 0.4], [0.8, 0.55, 0.6])"
  },
  {
   "want": "Chart('line \"Training\": (1, 10), (2, 5)\\nline \"Validation\": (1, 7), (2, 9)\\nupright dashed line at 1 \"Best\"\\nlegend: Training, Validation, Best')",
   "show": "line \"Training\": (1, 10), (2, 5)\nline \"Validation\": (1, 7), (2, 9)\nupright dashed line at 1 \"Best\"\nlegend: Training, Validation, Best",
   "input": "draw(ax, [10, 5], [7, 9])"
  }
 ],
 "mpConfusion": [
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 50 3 2 / 4 40 6 / 1 9 45\\ntext \"50\" at (0, 0)\\ntext \"3\" at (1, 0)\\ntext \"2\" at (2, 0)\\ntext \"4\" at (0, 1)\\ntext \"40\" at (1, 1)\\ntext \"6\" at (2, 1)\\ntext \"1\" at (0, 2)\\ntext \"9\" at (1, 2)\\ntext \"45\" at (2, 2)\\nnames on the x axis: cat, dog, fox\\nnames on the y axis: cat, dog, fox')",
   "show": "x label: Predicted\ny label: True\nheatmap: 50 3 2 / 4 40 6 / 1 9 45\ntext \"50\" at (0, 0)\ntext \"3\" at (1, 0)\ntext \"2\" at (2, 0)\ntext \"4\" at (0, 1)\ntext \"40\" at (1, 1)\ntext \"6\" at (2, 1)\ntext \"1\" at (0, 2)\ntext \"9\" at (1, 2)\ntext \"45\" at (2, 2)\nnames on the x axis: cat, dog, fox\nnames on the y axis: cat, dog, fox",
   "input": "draw(ax, [[50, 3, 2], [4, 40, 6], [1, 9, 45]], [\"cat\", \"dog\", \"fox\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 90 10 / 5 95\\ntext \"90\" at (0, 0)\\ntext \"10\" at (1, 0)\\ntext \"5\" at (0, 1)\\ntext \"95\" at (1, 1)\\nnames on the x axis: ham, spam\\nnames on the y axis: ham, spam')",
   "show": "x label: Predicted\ny label: True\nheatmap: 90 10 / 5 95\ntext \"90\" at (0, 0)\ntext \"10\" at (1, 0)\ntext \"5\" at (0, 1)\ntext \"95\" at (1, 1)\nnames on the x axis: ham, spam\nnames on the y axis: ham, spam",
   "input": "draw(ax, [[90, 10], [5, 95]], [\"ham\", \"spam\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 1 2 / 3 4\\ntext \"1\" at (0, 0)\\ntext \"2\" at (1, 0)\\ntext \"3\" at (0, 1)\\ntext \"4\" at (1, 1)\\nnames on the x axis: a, b\\nnames on the y axis: a, b')",
   "show": "x label: Predicted\ny label: True\nheatmap: 1 2 / 3 4\ntext \"1\" at (0, 0)\ntext \"2\" at (1, 0)\ntext \"3\" at (0, 1)\ntext \"4\" at (1, 1)\nnames on the x axis: a, b\nnames on the y axis: a, b",
   "input": "draw(ax, [[1, 2], [3, 4]], [\"a\", \"b\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 0 7 / 0 3\\ntext \"0\" at (0, 0)\\ntext \"7\" at (1, 0)\\ntext \"0\" at (0, 1)\\ntext \"3\" at (1, 1)\\nnames on the x axis: no, yes\\nnames on the y axis: no, yes')",
   "show": "x label: Predicted\ny label: True\nheatmap: 0 7 / 0 3\ntext \"0\" at (0, 0)\ntext \"7\" at (1, 0)\ntext \"0\" at (0, 1)\ntext \"3\" at (1, 1)\nnames on the x axis: no, yes\nnames on the y axis: no, yes",
   "input": "draw(ax, [[0, 7], [0, 3]], [\"no\", \"yes\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 8 1 0 / 2 9 3 / 0 0 7\\ntext \"8\" at (0, 0)\\ntext \"1\" at (1, 0)\\ntext \"0\" at (2, 0)\\ntext \"2\" at (0, 1)\\ntext \"9\" at (1, 1)\\ntext \"3\" at (2, 1)\\ntext \"0\" at (0, 2)\\ntext \"0\" at (1, 2)\\ntext \"7\" at (2, 2)\\nnames on the x axis: x, y, z\\nnames on the y axis: x, y, z')",
   "show": "x label: Predicted\ny label: True\nheatmap: 8 1 0 / 2 9 3 / 0 0 7\ntext \"8\" at (0, 0)\ntext \"1\" at (1, 0)\ntext \"0\" at (2, 0)\ntext \"2\" at (0, 1)\ntext \"9\" at (1, 1)\ntext \"3\" at (2, 1)\ntext \"0\" at (0, 2)\ntext \"0\" at (1, 2)\ntext \"7\" at (2, 2)\nnames on the x axis: x, y, z\nnames on the y axis: x, y, z",
   "input": "draw(ax, [[8, 1, 0], [2, 9, 3], [0, 0, 7]], [\"x\", \"y\", \"z\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 5 0 / 1 6\\ntext \"5\" at (0, 0)\\ntext \"0\" at (1, 0)\\ntext \"1\" at (0, 1)\\ntext \"6\" at (1, 1)\\nnames on the x axis: ill, well\\nnames on the y axis: ill, well')",
   "show": "x label: Predicted\ny label: True\nheatmap: 5 0 / 1 6\ntext \"5\" at (0, 0)\ntext \"0\" at (1, 0)\ntext \"1\" at (0, 1)\ntext \"6\" at (1, 1)\nnames on the x axis: ill, well\nnames on the y axis: ill, well",
   "input": "draw(ax, [[5, 0], [1, 6]], [\"ill\", \"well\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 12 4 / 2 30\\ntext \"12\" at (0, 0)\\ntext \"4\" at (1, 0)\\ntext \"2\" at (0, 1)\\ntext \"30\" at (1, 1)\\nnames on the x axis: 0, 1\\nnames on the y axis: 0, 1')",
   "show": "x label: Predicted\ny label: True\nheatmap: 12 4 / 2 30\ntext \"12\" at (0, 0)\ntext \"4\" at (1, 0)\ntext \"2\" at (0, 1)\ntext \"30\" at (1, 1)\nnames on the x axis: 0, 1\nnames on the y axis: 0, 1",
   "input": "draw(ax, [[12, 4], [2, 30]], [\"0\", \"1\"])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: True\\nheatmap: 3 1 1 / 1 3 2 / 0 2 3\\ntext \"3\" at (0, 0)\\ntext \"1\" at (1, 0)\\ntext \"1\" at (2, 0)\\ntext \"1\" at (0, 1)\\ntext \"3\" at (1, 1)\\ntext \"2\" at (2, 1)\\ntext \"0\" at (0, 2)\\ntext \"2\" at (1, 2)\\ntext \"3\" at (2, 2)\\nnames on the x axis: red, green, blue\\nnames on the y axis: red, green, blue')",
   "show": "x label: Predicted\ny label: True\nheatmap: 3 1 1 / 1 3 2 / 0 2 3\ntext \"3\" at (0, 0)\ntext \"1\" at (1, 0)\ntext \"1\" at (2, 0)\ntext \"1\" at (0, 1)\ntext \"3\" at (1, 1)\ntext \"2\" at (2, 1)\ntext \"0\" at (0, 2)\ntext \"2\" at (1, 2)\ntext \"3\" at (2, 2)\nnames on the x axis: red, green, blue\nnames on the y axis: red, green, blue",
   "input": "draw(ax, [[3, 1, 1], [1, 3, 2], [0, 2, 3]], [\"red\", \"green\", \"blue\"])"
  }
 ],
 "mpResiduals": [
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (10, 4), (20, -1), (30, -4), (40, -1), (50, 6)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (10, 4), (20, -1), (30, -4), (40, -1), (50, 6)",
   "input": "draw(ax, [10, 20, 30, 40, 50], [14, 19, 26, 39, 56])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (1, 0), (2, 1), (3, -1)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (1, 0), (2, 1), (3, -1)",
   "input": "draw(ax, [1, 2, 3], [1, 3, 2])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (5, 2), (6, 0)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (5, 2), (6, 0)",
   "input": "draw(ax, [5, 6], [7, 6])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (100, -10), (200, 10), (300, 30)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (100, -10), (200, 10), (300, 30)",
   "input": "draw(ax, [100, 200, 300], [90, 210, 330])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (0, 4), (1, 0), (2, 0), (3, 4)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (0, 4), (1, 0), (2, 0), (3, 4)",
   "input": "draw(ax, [0, 1, 2, 3], [4, 1, 2, 7])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (8, -3), (9, 1)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (8, -3), (9, 1)",
   "input": "draw(ax, [8, 9], [5, 10])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (2.5, 0.5), (3.5, -0.5), (4.5, 0.5)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (2.5, 0.5), (3.5, -0.5), (4.5, 0.5)",
   "input": "draw(ax, [2.5, 3.5, 4.5], [3, 3, 5])"
  },
  {
   "want": "Chart('x label: Predicted\\ny label: Residual\\nlevel line at 0\\ndots: (7, 2), (1, -1), (4, 0)')",
   "show": "x label: Predicted\ny label: Residual\nlevel line at 0\ndots: (7, 2), (1, -1), (4, 0)",
   "input": "draw(ax, [7, 1, 4], [9, 0, 4])"
  }
 ],
 "mpRoc": [
  {
   "want": "Chart('line: (0, 0), (0, 0.3333), (0, 0.6667), (0.3333, 0.6667), (0.3333, 1), (0.6667, 1), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0, 0.3333), (0, 0.6667), (0.3333, 0.6667), (0.3333, 1), (0.6667, 1), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.9, 0.8, 0.7, 0.6, 0.4, 0.2], [1, 1, 0, 1, 0, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (0, 1), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0, 1), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.9, 0.1], [1, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (1, 0), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (1, 0), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.2, 0.7], [1, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (0.5, 0), (0.5, 1), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0.5, 0), (0.5, 1), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.5, 0.6, 0.7], [0, 1, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (0, 0.5), (0, 1), (0.5, 1), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0, 0.5), (0, 1), (0.5, 1), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.1, 0.2, 0.3, 0.4], [0, 0, 1, 1])"
  },
  {
   "want": "Chart('line: (0, 0), (0.5, 0), (0.5, 0.5), (0.5, 1), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0.5, 0), (0.5, 0.5), (0.5, 1), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.9, 0.5, 0.7, 0.3], [0, 1, 1, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (0, 0.5), (1, 0.5), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0, 0.5), (1, 0.5), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [3, 1, 2], [1, 1, 0])"
  },
  {
   "want": "Chart('line: (0, 0), (0.5, 0), (0.5, 0.3333), (0.5, 0.6667), (1, 0.6667), (1, 1)\\ndashed line: (0, 0), (1, 1)')",
   "show": "line: (0, 0), (0.5, 0), (0.5, 0.3333), (0.5, 0.6667), (1, 0.6667), (1, 1)\ndashed line: (0, 0), (1, 1)",
   "input": "draw(ax, [0.4, 0.8, 0.6, 0.2, 0.1], [1, 0, 1, 0, 1])"
  }
 ],
 "mpWeights": [
  {
   "want": "Chart('bars to the right: rooms = 1.4 in tab:blue, age = -3.1 in tab:orange, noise = -4 in tab:orange, size = 5.2 in tab:blue')",
   "show": "bars to the right: rooms = 1.4 in tab:blue, age = -3.1 in tab:orange, noise = -4 in tab:orange, size = 5.2 in tab:blue",
   "input": "draw(ax, [\"size\", \"age\", \"rooms\", \"noise\"], [5.2, -3.1, 1.4, -4.0])"
  },
  {
   "want": "Chart('bars to the right: a = 1 in tab:blue, b = -2 in tab:orange')",
   "show": "bars to the right: a = 1 in tab:blue, b = -2 in tab:orange",
   "input": "draw(ax, [\"a\", \"b\"], [1, -2])"
  },
  {
   "want": "Chart('bars to the right: z = 1 in tab:blue, y = 2 in tab:blue, x = 3 in tab:blue')",
   "show": "bars to the right: z = 1 in tab:blue, y = 2 in tab:blue, x = 3 in tab:blue",
   "input": "draw(ax, [\"x\", \"y\", \"z\"], [3, 2, 1])"
  },
  {
   "want": "Chart('bars to the right: q = -4 in tab:orange, p = -5 in tab:orange')",
   "show": "bars to the right: q = -4 in tab:orange, p = -5 in tab:orange",
   "input": "draw(ax, [\"p\", \"q\"], [-5, -4])"
  },
  {
   "want": "Chart('bars to the right: day = 0.1 in tab:blue, heat = 0.5 in tab:blue, rain = -0.9 in tab:orange')",
   "show": "bars to the right: day = 0.1 in tab:blue, heat = 0.5 in tab:blue, rain = -0.9 in tab:orange",
   "input": "draw(ax, [\"heat\", \"rain\", \"day\"], [0.5, -0.9, 0.1])"
  },
  {
   "want": "Chart('bars to the right: n = -1 in tab:orange, m = 2 in tab:blue, k = -3 in tab:orange')",
   "show": "bars to the right: n = -1 in tab:orange, m = 2 in tab:blue, k = -3 in tab:orange",
   "input": "draw(ax, [\"n\", \"m\", \"k\"], [-1, 2, -3])"
  },
  {
   "want": "Chart('bars to the right: one = 4 in tab:blue')",
   "show": "bars to the right: one = 4 in tab:blue",
   "input": "draw(ax, [\"one\"], [4])"
  },
  {
   "want": "Chart('bars to the right: h = 5 in tab:blue, f = 10 in tab:blue, i = 15 in tab:blue, g = -20 in tab:orange')",
   "show": "bars to the right: h = 5 in tab:blue, f = 10 in tab:blue, i = 15 in tab:blue, g = -20 in tab:orange",
   "input": "draw(ax, [\"f\", \"g\", \"h\", \"i\"], [10, -20, 5, 15])"
  }
 ],
 "mpClusters": [
  {
   "want": "Chart('dots \"Group 0\": (1, 2), (2, 1), (1.5, 1.5)\\ndots \"Group 1\": (7, 8), (8, 7), (9, 9)\\ndots \"Centers\": (1.5, 1.5), (8, 8)\\nlegend: Group 0, Group 1, Centers')",
   "show": "dots \"Group 0\": (1, 2), (2, 1), (1.5, 1.5)\ndots \"Group 1\": (7, 8), (8, 7), (9, 9)\ndots \"Centers\": (1.5, 1.5), (8, 8)\nlegend: Group 0, Group 1, Centers",
   "input": "draw(ax, [[1, 2], [2, 1], [1.5, 1.5], [7, 8], [8, 7], [9, 9]], [0, 0, 0, 1, 1, 1])"
  },
  {
   "want": "Chart('dots \"Group 0\": (0, 0)\\ndots \"Group 1\": (4, 4)\\ndots \"Centers\": (0, 0), (4, 4)\\nlegend: Group 0, Group 1, Centers')",
   "show": "dots \"Group 0\": (0, 0)\ndots \"Group 1\": (4, 4)\ndots \"Centers\": (0, 0), (4, 4)\nlegend: Group 0, Group 1, Centers",
   "input": "draw(ax, [[0, 0], [4, 4]], [0, 1])"
  },
  {
   "want": "Chart('dots \"Group 0\": (1, 1), (3, 3), (5, 1)\\ndots \"Centers\": (3, 1.667)\\nlegend: Group 0, Centers')",
   "show": "dots \"Group 0\": (1, 1), (3, 3), (5, 1)\ndots \"Centers\": (3, 1.667)\nlegend: Group 0, Centers",
   "input": "draw(ax, [[1, 1], [3, 3], [5, 1]], [0, 0, 0])"
  },
  {
   "want": "Chart('dots \"Group 0\": (9, 9)\\ndots \"Group 1\": (2, 2), (4, 2)\\ndots \"Centers\": (9, 9), (3, 2)\\nlegend: Group 0, Group 1, Centers')",
   "show": "dots \"Group 0\": (9, 9)\ndots \"Group 1\": (2, 2), (4, 2)\ndots \"Centers\": (9, 9), (3, 2)\nlegend: Group 0, Group 1, Centers",
   "input": "draw(ax, [[2, 2], [4, 2], [9, 9]], [1, 1, 0])"
  },
  {
   "want": "Chart('dots \"Group 0\": (0, 5)\\ndots \"Group 1\": (5, 0)\\ndots \"Group 2\": (10, 10), (12, 14)\\ndots \"Centers\": (0, 5), (5, 0), (11, 12)\\nlegend: Group 0, Group 1, Group 2, Centers')",
   "show": "dots \"Group 0\": (0, 5)\ndots \"Group 1\": (5, 0)\ndots \"Group 2\": (10, 10), (12, 14)\ndots \"Centers\": (0, 5), (5, 0), (11, 12)\nlegend: Group 0, Group 1, Group 2, Centers",
   "input": "draw(ax, [[0, 5], [5, 0], [10, 10], [12, 14]], [0, 1, 2, 2])"
  },
  {
   "want": "Chart('dots \"Group 0\": (1, 0), (3, 0)\\ndots \"Group 1\": (2, 0), (4, 0)\\ndots \"Centers\": (2, 0), (3, 0)\\nlegend: Group 0, Group 1, Centers')",
   "show": "dots \"Group 0\": (1, 0), (3, 0)\ndots \"Group 1\": (2, 0), (4, 0)\ndots \"Centers\": (2, 0), (3, 0)\nlegend: Group 0, Group 1, Centers",
   "input": "draw(ax, [[1, 0], [2, 0], [3, 0], [4, 0]], [0, 1, 0, 1])"
  },
  {
   "want": "Chart('dots \"Group 2\": (6, 6), (8, 9)\\ndots \"Centers\": (7, 7.5)\\nlegend: Group 2, Centers')",
   "show": "dots \"Group 2\": (6, 6), (8, 9)\ndots \"Centers\": (7, 7.5)\nlegend: Group 2, Centers",
   "input": "draw(ax, [[6, 6], [8, 9]], [2, 2])"
  },
  {
   "want": "Chart('dots \"Group 0\": (9, 1), (8, 2)\\ndots \"Group 1\": (1, 9), (2, 8)\\ndots \"Centers\": (8.5, 1.5), (1.5, 8.5)\\nlegend: Group 0, Group 1, Centers')",
   "show": "dots \"Group 0\": (9, 1), (8, 2)\ndots \"Group 1\": (1, 9), (2, 8)\ndots \"Centers\": (8.5, 1.5), (1.5, 8.5)\nlegend: Group 0, Group 1, Centers",
   "input": "draw(ax, [[1, 9], [2, 8], [9, 1], [8, 2]], [1, 1, 0, 0])"
  }
 ],
 "mpRates": [
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: rate 0.1\\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12), (4, 4.096), (5, 3.277), (6, 2.621), (7, 2.097), (8, 1.678)\\n--- chart 2 of 3, row 1, column 2\\ntitle: rate 0.6\\nline: (0, 10), (1, -2), (2, 0.4), (3, -0.08), (4, 0.016), (5, -0.0032), (6, 0.00064), (7, -0.000128), (8, 2.56e-05)\\n--- chart 3 of 3, row 1, column 3\\ntitle: rate 1.05\\nline: (0, 10), (1, -11), (2, 12.1), (3, -13.31), (4, 14.64), (5, -16.11), (6, 17.72), (7, -19.49), (8, 21.44)')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: rate 0.1\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12), (4, 4.096), (5, 3.277), (6, 2.621), (7, 2.097), (8, 1.678)\n--- chart 2 of 3, row 1, column 2\ntitle: rate 0.6\nline: (0, 10), (1, -2), (2, 0.4), (3, -0.08), (4, 0.016), (5, -0.0032), (6, 0.00064), (7, -0.000128), (8, 2.56e-05)\n--- chart 3 of 3, row 1, column 3\ntitle: rate 1.05\nline: (0, 10), (1, -11), (2, 12.1), (3, -13.31), (4, 14.64), (5, -16.11), (6, 17.72), (7, -19.49), (8, 21.44)",
   "input": "draw(fig, [0.1, 0.6, 1.05], 8)"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: rate 0.1\\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12)\\n--- chart 2 of 2, row 1, column 2\\ntitle: rate 0.2\\nline: (0, 10), (1, 6), (2, 3.6), (3, 2.16)')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: rate 0.1\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12)\n--- chart 2 of 2, row 1, column 2\ntitle: rate 0.2\nline: (0, 10), (1, 6), (2, 3.6), (3, 2.16)",
   "input": "draw(fig, [0.1, 0.2], 3)"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: rate 0.5\\nline: (0, 10), (1, 0), (2, 0), (3, 0), (4, 0)\\n--- chart 2 of 2, row 1, column 2\\ntitle: rate 1\\nline: (0, 10), (1, -10), (2, 10), (3, -10), (4, 10)')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: rate 0.5\nline: (0, 10), (1, 0), (2, 0), (3, 0), (4, 0)\n--- chart 2 of 2, row 1, column 2\ntitle: rate 1\nline: (0, 10), (1, -10), (2, 10), (3, -10), (4, 10)",
   "input": "draw(fig, [0.5, 1], 4)"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: rate 0.25\\nline: (0, 10), (1, 5), (2, 2.5)\\n--- chart 2 of 2, row 1, column 2\\ntitle: rate 0.75\\nline: (0, 10), (1, -5), (2, 2.5)')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: rate 0.25\nline: (0, 10), (1, 5), (2, 2.5)\n--- chart 2 of 2, row 1, column 2\ntitle: rate 0.75\nline: (0, 10), (1, -5), (2, 2.5)",
   "input": "draw(fig, [0.25, 0.75], 2)"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: rate 0.01\\nline: (0, 10), (1, 9.8), (2, 9.604), (3, 9.412), (4, 9.224), (5, 9.039)\\n--- chart 2 of 3, row 1, column 2\\ntitle: rate 0.1\\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12), (4, 4.096), (5, 3.277)\\n--- chart 3 of 3, row 1, column 3\\ntitle: rate 0.4\\nline: (0, 10), (1, 2), (2, 0.4), (3, 0.08), (4, 0.016), (5, 0.0032)')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: rate 0.01\nline: (0, 10), (1, 9.8), (2, 9.604), (3, 9.412), (4, 9.224), (5, 9.039)\n--- chart 2 of 3, row 1, column 2\ntitle: rate 0.1\nline: (0, 10), (1, 8), (2, 6.4), (3, 5.12), (4, 4.096), (5, 3.277)\n--- chart 3 of 3, row 1, column 3\ntitle: rate 0.4\nline: (0, 10), (1, 2), (2, 0.4), (3, 0.08), (4, 0.016), (5, 0.0032)",
   "input": "draw(fig, [0.01, 0.1, 0.4], 5)"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: rate 0.9\\nline: (0, 10), (1, -8), (2, 6.4), (3, -5.12), (4, 4.096), (5, -3.277), (6, 2.621)\\n--- chart 2 of 2, row 1, column 2\\ntitle: rate 1.1\\nline: (0, 10), (1, -12), (2, 14.4), (3, -17.28), (4, 20.74), (5, -24.88), (6, 29.86)')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: rate 0.9\nline: (0, 10), (1, -8), (2, 6.4), (3, -5.12), (4, 4.096), (5, -3.277), (6, 2.621)\n--- chart 2 of 2, row 1, column 2\ntitle: rate 1.1\nline: (0, 10), (1, -12), (2, 14.4), (3, -17.28), (4, 20.74), (5, -24.88), (6, 29.86)",
   "input": "draw(fig, [0.9, 1.1], 6)"
  },
  {
   "want": "Chart('--- chart 1 of 2, row 1, column 1\\ntitle: rate 0.3\\nline: (0, 10), (1, 4)\\n--- chart 2 of 2, row 1, column 2\\ntitle: rate 0.05\\nline: (0, 10), (1, 9)')",
   "show": "--- chart 1 of 2, row 1, column 1\ntitle: rate 0.3\nline: (0, 10), (1, 4)\n--- chart 2 of 2, row 1, column 2\ntitle: rate 0.05\nline: (0, 10), (1, 9)",
   "input": "draw(fig, [0.3, 0.05], 1)"
  },
  {
   "want": "Chart('--- chart 1 of 3, row 1, column 1\\ntitle: rate 0\\nline: (0, 10), (1, 10), (2, 10), (3, 10)\\n--- chart 2 of 3, row 1, column 2\\ntitle: rate 0.5\\nline: (0, 10), (1, 0), (2, 0), (3, 0)\\n--- chart 3 of 3, row 1, column 3\\ntitle: rate 0.8\\nline: (0, 10), (1, -6), (2, 3.6), (3, -2.16)')",
   "show": "--- chart 1 of 3, row 1, column 1\ntitle: rate 0\nline: (0, 10), (1, 10), (2, 10), (3, 10)\n--- chart 2 of 3, row 1, column 2\ntitle: rate 0.5\nline: (0, 10), (1, 0), (2, 0), (3, 0)\n--- chart 3 of 3, row 1, column 3\ntitle: rate 0.8\nline: (0, 10), (1, -6), (2, 3.6), (3, -2.16)",
   "input": "draw(fig, [0, 0.5, 0.8], 3)"
  }
 ],
 "mpWaiting": [
  {
   "want": "Chart('title: 75% within 5 minutes\\nline: (2, 12.5), (3, 25), (3, 37.5), (4, 50), (5, 62.5), (5, 75), (9, 87.5), (10, 100)\\nupright dashed line at 5')",
   "show": "title: 75% within 5 minutes\nline: (2, 12.5), (3, 25), (3, 37.5), (4, 50), (5, 62.5), (5, 75), (9, 87.5), (10, 100)\nupright dashed line at 5",
   "input": "draw(ax, [3, 9, 2, 4, 10, 3, 5, 5], 5)"
  },
  {
   "want": "Chart('title: 75% within 3 minutes\\nline: (1, 25), (2, 50), (3, 75), (4, 100)\\nupright dashed line at 3')",
   "show": "title: 75% within 3 minutes\nline: (1, 25), (2, 50), (3, 75), (4, 100)\nupright dashed line at 3",
   "input": "draw(ax, [1, 2, 3, 4], 3)"
  },
  {
   "want": "Chart('title: 0% within 4 minutes\\nline: (5, 50), (6, 100)\\nupright dashed line at 4')",
   "show": "title: 0% within 4 minutes\nline: (5, 50), (6, 100)\nupright dashed line at 4",
   "input": "draw(ax, [6, 5], 4)"
  },
  {
   "want": "Chart('title: 100% within 7 minutes\\nline: (7, 100)\\nupright dashed line at 7')",
   "show": "title: 100% within 7 minutes\nline: (7, 100)\nupright dashed line at 7",
   "input": "draw(ax, [7], 7)"
  },
  {
   "want": "Chart('title: 60% within 5 minutes\\nline: (1, 20), (2, 40), (5, 60), (8, 80), (9, 100)\\nupright dashed line at 5')",
   "show": "title: 60% within 5 minutes\nline: (1, 20), (2, 40), (5, 60), (8, 80), (9, 100)\nupright dashed line at 5",
   "input": "draw(ax, [2, 8, 5, 1, 9], 5)"
  },
  {
   "want": "Chart('title: 67% within 25 minutes\\nline: (10, 33.33), (20, 66.67), (30, 100)\\nupright dashed line at 25')",
   "show": "title: 67% within 25 minutes\nline: (10, 33.33), (20, 66.67), (30, 100)\nupright dashed line at 25",
   "input": "draw(ax, [10, 20, 30], 25)"
  },
  {
   "want": "Chart('title: 50% within 2 minutes\\nline: (0.5, 25), (1.5, 50), (2.5, 75), (6, 100)\\nupright dashed line at 2')",
   "show": "title: 50% within 2 minutes\nline: (0.5, 25), (1.5, 50), (2.5, 75), (6, 100)\nupright dashed line at 2",
   "input": "draw(ax, [1.5, 2.5, 0.5, 6], 2)"
  },
  {
   "want": "Chart('title: 100% within 12 minutes\\nline: (1, 20), (3, 40), (4, 60), (11, 80), (12, 100)\\nupright dashed line at 12')",
   "show": "title: 100% within 12 minutes\nline: (1, 20), (3, 40), (4, 60), (11, 80), (12, 100)\nupright dashed line at 12",
   "input": "draw(ax, [4, 3, 12, 11, 1], 12)"
  }
 ]
};
