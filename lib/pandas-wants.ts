/** Made by `npm run wants -- pandas` from the solutions in pandas-tasks.ts. Don’t edit it by hand. */
import type { Want } from "./lab.ts";
export const wants: Record<string, Want[] | undefined> = {
 "pdSize": [
  {
   "want": "4",
   "input": "size(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "3",
   "input": "size(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "3",
   "input": "size(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "1",
   "input": "size(table)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "3",
   "input": "size(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "4",
   "input": "size(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "5",
   "input": "size(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "5",
   "input": "size(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdMade": [
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi'], 'cups': [40, 30]}, index=[0, 1], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0   Asha    40\n1   Ravi    30",
   "input": "make([\"Asha\", \"Ravi\"], [40, 30])"
  },
  {
   "want": "DataFrame({'helper': ['Meera'], 'cups': [26]}, index=[0], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0  Meera    26",
   "input": "make([\"Meera\"], [26])"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Asha', 'Ravi'], 'cups': [1, 2, 3]}, index=[0, 1, 2], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0   Asha     1\n1   Asha     2\n2   Ravi     3",
   "input": "make([\"Asha\", \"Asha\", \"Ravi\"], [1, 2, 3])"
  },
  {
   "want": "DataFrame({'helper': ['Ravi', 'Meera'], 'cups': [0.0, 12.5]}, index=[0, 1], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0   Ravi   0.0\n1  Meera  12.5",
   "input": "make([\"Ravi\", \"Meera\"], [0, 12.5])"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi', 'Meera'], 'cups': [40, 30, 26]}, index=[0, 1, 2], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0   Asha    40\n1   Ravi    30\n2  Meera    26",
   "input": "make([\"Asha\", \"Ravi\", \"Meera\"], [40, 30, 26])"
  },
  {
   "want": "DataFrame({'helper': ['X'], 'cups': [0]}, index=[0], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0      X     0",
   "input": "make([\"X\"], [0])"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Asha'], 'cups': [7, 7]}, index=[0, 1], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0  Meera     7\n1   Asha     7",
   "input": "make([\"Meera\", \"Asha\"], [7, 7])"
  },
  {
   "want": "DataFrame({'helper': ['a', 'b', 'c', 'd'], 'cups': [4, 3, 2, 1]}, index=[0, 1, 2, 3], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0      a     4\n1      b     3\n2      c     2\n3      d     1",
   "input": "make([\"a\", \"b\", \"c\", \"d\"], [4, 3, 2, 1])"
  }
 ],
 "pdGaps": [
  {
   "want": "1",
   "input": "gaps(table, \"cups\")\n\ntable:\n   day  cups\n0  Mon  42.0\n1  Tue   NaN\n2  Wed  51.0"
  },
  {
   "want": "0",
   "input": "gaps(table, \"cups\")\n\ntable:\n   day  cups\n0  Mon    42\n1  Tue    36"
  },
  {
   "want": "3",
   "input": "gaps(table, \"cups\")\n\ntable:\n   day  cups\n0  Mon   NaN\n1  Tue   NaN\n2  Wed   NaN"
  },
  {
   "want": "1",
   "input": "gaps(table, \"day\")\n\ntable:\n   day  cups\n0  Mon   NaN\n1  NaN   5.0\n2  Wed   7.0"
  },
  {
   "want": "0",
   "input": "gaps(table, \"a\")\n\ntable:\n   a    b\n0  1  NaN\n1  2  NaN\n2  3  4.0"
  },
  {
   "want": "2",
   "input": "gaps(table, \"b\")\n\ntable:\n   a    b\n0  1  NaN\n1  2  NaN\n2  3  4.0"
  },
  {
   "want": "1",
   "input": "gaps(table, \"cups\")\n\ntable:\n   day  cups\n0  Mon   0.0\n1  Tue   NaN"
  },
  {
   "want": "3",
   "input": "gaps(table, \"day\")\n\ntable:\n   day  cups\n0  NaN     1\n1  NaN     2\n2  Wed     3\n3  NaN     4"
  }
 ],
 "pdWeekday": [
  {
   "want": "Series(['Monday', 'Tuesday'], index=[0, 1])",
   "show": "0     Monday\n1    Tuesday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2026-06-01    40\n1  2026-06-02    30"
  },
  {
   "want": "Series(['Saturday', 'Sunday'], index=[0, 1])",
   "show": "0    Saturday\n1      Sunday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2026-06-06    40\n1  2026-06-07    30"
  },
  {
   "want": "Series(['Friday'], index=[0])",
   "show": "0    Friday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2026-12-25     1"
  },
  {
   "want": "Series(['Thursday', 'Friday'], index=[0, 1])",
   "show": "0    Thursday\n1      Friday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2024-02-29     5\n1  2024-03-01     6"
  },
  {
   "want": "Series(['Saturday'], index=[0])",
   "show": "0    Saturday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2000-01-01     5"
  },
  {
   "want": "Series(['Monday', 'Monday'], index=[0, 1])",
   "show": "0    Monday\n1    Monday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2026-06-15     1\n1  2026-06-15     2"
  },
  {
   "want": "Series(['Friday', 'Saturday', 'Sunday'], index=[0, 1, 2])",
   "show": "0      Friday\n1    Saturday\n2      Sunday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  2025-07-04     1\n1  2026-07-04     2\n2  2027-07-04     3"
  },
  {
   "want": "Series(['Sunday'], index=[0])",
   "show": "0    Sunday",
   "input": "weekdays(table)\n\ntable:\n         date  cups\n0  1969-07-20     9"
  }
 ],
 "pdTwo": [
  {
   "want": "DataFrame({'stand': ['Station', 'Market', 'Park', 'Market'], 'cups': [40, 30, 26, 34]}, index=[0, 1, 2, 3], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station    40\n1   Market    30\n2     Park    26\n3   Market    34",
   "input": "short(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Park'], 'cups': [12, 45, 8]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0  Market    12\n1    Park    45\n2    Park     8",
   "input": "short(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station', 'Market'], 'cups': [20, 20, 41]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station    20\n1  Station    20\n2   Market    41",
   "input": "short(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'cups': [33]}, index=[0], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0  Park    33",
   "input": "short(table)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Market'], 'cups': [5, 9, 7]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0  Market     5\n1  Market     9\n2  Market     7",
   "input": "short(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Park', 'Station', 'Park'], 'cups': [0, 60, 15, 60]}, index=[0, 1, 2, 3], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station     0\n1     Park    60\n2  Station    15\n3     Park    60",
   "input": "short(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Station', 'Market', 'Park', 'Station'], 'cups': [50, 10, 40, 3, 22]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0   Market    50\n1  Station    10\n2   Market    40\n3     Park     3\n4  Station    22",
   "input": "short(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Market', 'Station', 'Market'], 'cups': [1, 2, 2, 41, 18]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0     Park     1\n1     Park     2\n2   Market     2\n3  Station    41\n4   Market    18",
   "input": "short(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdSome": [
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Market'], 'item': ['Coffee', 'Tea', 'Tea'], 'cups': [30, 26, 34]}, index=[1, 2, 3], columns=['stand', 'item', 'cups'])",
   "show": "    stand    item  cups\n1  Market  Coffee    30\n2    Park     Tea    26\n3  Market     Tea    34",
   "input": "skip_first(table, 1)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [8]}, index=[2], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n2  Park  Coffee     8",
   "input": "skip_first(table, 2)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station', 'Market'], 'item': ['Coffee', 'Tea', 'Tea'], 'cups': [20, 20, 41]}, index=[0, 1, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41",
   "input": "skip_first(table, 0)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "skip_first(table, 0)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [9, 7]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand   item  cups\n1  Market    Tea     9\n2  Market  Lassi     7",
   "input": "skip_first(table, 1)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Tea'], 'cups': [60]}, index=[3], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n3  Park  Tea    60",
   "input": "skip_first(table, 3)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Tea', 'Coffee', 'Coffee'], 'cups': [40, 3, 22]}, index=[2, 3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22",
   "input": "skip_first(table, 2)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Lassi'], 'cups': [18]}, index=[4], columns=['stand', 'item', 'cups'])",
   "show": "    stand   item  cups\n4  Market  Lassi    18",
   "input": "skip_first(table, 4)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdAt": [
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Coffee', 'Tea'], 'cups': [30, 34]}, index=[1, 3], columns=['stand', 'item', 'cups'])",
   "show": "    stand    item  cups\n1  Market  Coffee    30\n3  Market     Tea    34",
   "input": "at(table, \"Market\")\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'item': ['Tea', 'Coffee'], 'cups': [45, 8]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n1  Park     Tea    45\n2  Park  Coffee     8",
   "input": "at(table, \"Park\")\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station'], 'item': ['Coffee', 'Tea'], 'cups': [20, 20]}, index=[0, 1], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20",
   "input": "at(table, \"Station\")\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "at(table, \"Park\")\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Market'], 'item': ['Coffee', 'Tea', 'Lassi'], 'cups': [5, 9, 7]}, index=[0, 1, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7",
   "input": "at(table, \"Market\")\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station'], 'item': ['Tea', 'Lassi'], 'cups': [0, 15]}, index=[0, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n0  Station    Tea     0\n2  Station  Lassi    15",
   "input": "at(table, \"Station\")\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Tea'], 'cups': [50, 40]}, index=[0, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n0  Market  Tea    50\n2  Market  Tea    40",
   "input": "at(table, \"Market\")\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'item': ['Tea', 'Tea'], 'cups': [1, 2]}, index=[0, 1], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n0  Park  Tea     1\n1  Park  Tea     2",
   "input": "at(table, \"Park\")\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdBusy": [
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [34]}, index=[3], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n3  Market  Tea    34",
   "input": "busy(table, \"Market\", 32)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Tea'], 'cups': [45]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n1  Park  Tea    45",
   "input": "busy(table, \"Park\", 10)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station'], 'item': ['Coffee', 'Tea'], 'cups': [20, 20]}, index=[0, 1], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20",
   "input": "busy(table, \"Station\", 5)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "busy(table, \"Park\", 20)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [9, 7]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand   item  cups\n1  Market    Tea     9\n2  Market  Lassi     7",
   "input": "busy(table, \"Market\", 6)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'item': ['Lassi', 'Tea'], 'cups': [60, 60]}, index=[1, 3], columns=['stand', 'item', 'cups'])",
   "show": "  stand   item  cups\n1  Park  Lassi    60\n3  Park    Tea    60",
   "input": "busy(table, \"Park\", 59)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [50]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n0  Market  Tea    50",
   "input": "busy(table, \"Market\", 40)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Tea'], 'cups': [2]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n1  Park  Tea     2",
   "input": "busy(table, \"Park\", 1)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdIn": [
  {
   "want": "DataFrame({'stand': ['Station', 'Park', 'Market'], 'item': ['Tea', 'Tea', 'Tea'], 'cups': [40, 26, 34]}, index=[0, 2, 3], columns=['stand', 'item', 'cups'])",
   "show": "     stand item  cups\n0  Station  Tea    40\n2     Park  Tea    26\n3   Market  Tea    34",
   "input": "only(table, [\"Tea\", \"Lassi\"])\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [8]}, index=[2], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n2  Park  Coffee     8",
   "input": "only(table, [\"Coffee\"])\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station', 'Market'], 'item': ['Coffee', 'Tea', 'Tea'], 'cups': [20, 20, 41]}, index=[0, 1, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41",
   "input": "only(table, [\"Tea\", \"Coffee\"])\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "only(table, [\"Coffee\", \"Tea\"])\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Coffee', 'Lassi'], 'cups': [5, 7]}, index=[0, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand    item  cups\n0  Market  Coffee     5\n2  Market   Lassi     7",
   "input": "only(table, [\"Lassi\", \"Coffee\"])\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Station'], 'item': ['Lassi', 'Lassi'], 'cups': [60, 15]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n1     Park  Lassi    60\n2  Station  Lassi    15",
   "input": "only(table, [\"Lassi\"])\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Station'], 'item': ['Coffee', 'Coffee'], 'cups': [3, 22]}, index=[3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n3     Park  Coffee     3\n4  Station  Coffee    22",
   "input": "only(table, [\"Coffee\", \"Lassi\"])\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Station', 'Market'], 'item': ['Tea', 'Tea', 'Tea', 'Lassi'], 'cups': [1, 2, 41, 18]}, index=[0, 1, 3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n0     Park    Tea     1\n1     Park    Tea     2\n3  Station    Tea    41\n4   Market  Lassi    18",
   "input": "only(table, [\"Tea\", \"Lassi\"])\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdRevenue": [
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [40, 30], 'price': [15, 25], 'revenue': [600, 750]}, index=[0, 1], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "     item  cups  price  revenue\n0     Tea    40     15      600\n1  Coffee    30     25      750",
   "input": "with_revenue(table)\n\ntable:\n     item  cups  price\n0     Tea    40     15\n1  Coffee    30     25"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Tea', 'Coffee'], 'cups': [5, 10, 8], 'price': [40, 15, 25], 'revenue': [200, 150, 200]}, index=[0, 1, 2], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "     item  cups  price  revenue\n0   Lassi     5     40      200\n1     Tea    10     15      150\n2  Coffee     8     25      200",
   "input": "with_revenue(table)\n\ntable:\n     item  cups  price\n0   Lassi     5     40\n1     Tea    10     15\n2  Coffee     8     25"
  },
  {
   "want": "DataFrame({'item': ['Tea'], 'cups': [0], 'price': [15], 'revenue': [0]}, index=[0], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "  item  cups  price  revenue\n0  Tea     0     15        0",
   "input": "with_revenue(table)\n\ntable:\n  item  cups  price\n0  Tea     0     15"
  },
  {
   "want": "DataFrame({'item': ['Coffee', 'Coffee'], 'cups': [12, 12], 'price': [2.5, 25.0], 'revenue': [30.0, 300.0]}, index=[0, 1], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "     item  cups  price  revenue\n0  Coffee    12    2.5     30.0\n1  Coffee    12   25.0    300.0",
   "input": "with_revenue(table)\n\ntable:\n     item  cups  price\n0  Coffee    12    2.5\n1  Coffee    12   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Tea'], 'cups': [1, 2, 3], 'price': [15, 15, 15], 'revenue': [15, 30, 45]}, index=[0, 1, 2], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "  item  cups  price  revenue\n0  Tea     1     15       15\n1  Tea     2     15       30\n2  Tea     3     15       45",
   "input": "with_revenue(table)\n\ntable:\n  item  cups  price\n0  Tea     1     15\n1  Tea     2     15\n2  Tea     3     15"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Coffee'], 'cups': [7, 4], 'price': [39.5, 25.0], 'revenue': [276.5, 100.0]}, index=[0, 1], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "     item  cups  price  revenue\n0   Lassi     7   39.5    276.5\n1  Coffee     4   25.0    100.0",
   "input": "with_revenue(table)\n\ntable:\n     item  cups  price\n0   Lassi     7   39.5\n1  Coffee     4   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Lassi', 'Coffee', 'Chai'], 'cups': [100, 20, 60, 35], 'price': [15, 40, 25, 20], 'revenue': [1500, 800, 1500, 700]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "     item  cups  price  revenue\n0     Tea   100     15     1500\n1   Lassi    20     40      800\n2  Coffee    60     25     1500\n3    Chai    35     20      700",
   "input": "with_revenue(table)\n\ntable:\n     item  cups  price\n0     Tea   100     15\n1   Lassi    20     40\n2  Coffee    60     25\n3    Chai    35     20"
  },
  {
   "want": "DataFrame({'item': ['Chai', 'Chai'], 'cups': [18, 18], 'price': [20, 22], 'revenue': [360, 396]}, index=[0, 1], columns=['item', 'cups', 'price', 'revenue'])",
   "show": "   item  cups  price  revenue\n0  Chai    18     20      360\n1  Chai    18     22      396",
   "input": "with_revenue(table)\n\ntable:\n   item  cups  price\n0  Chai    18     20\n1  Chai    18     22"
  }
 ],
 "pdTopN": [
  {
   "want": "DataFrame({'stand': ['Station', 'Market'], 'item': ['Tea', 'Tea'], 'cups': [40, 34]}, index=[0, 3], columns=['stand', 'item', 'cups'])",
   "show": "     stand item  cups\n0  Station  Tea    40\n3   Market  Tea    34",
   "input": "best(table, 2)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Tea'], 'cups': [45]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n1  Park  Tea    45",
   "input": "best(table, 1)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [41]}, index=[2], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n2  Market  Tea    41",
   "input": "best(table, 1)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "best(table, 3)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [9, 7]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand   item  cups\n1  Market    Tea     9\n2  Market  Lassi     7",
   "input": "best(table, 2)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Lassi'], 'cups': [60]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "  stand   item  cups\n1  Park  Lassi    60",
   "input": "best(table, 1)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Station'], 'item': ['Tea', 'Tea', 'Coffee'], 'cups': [50, 40, 22]}, index=[0, 2, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0   Market     Tea    50\n2   Market     Tea    40\n4  Station  Coffee    22",
   "input": "best(table, 3)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [41, 18]}, index=[3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n3  Station    Tea    41\n4   Market  Lassi    18",
   "input": "best(table, 2)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdTidy": [
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Park'], 'cups': [30, 20, 10]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0  Market    30\n1  Market    20\n2    Park    10",
   "input": "tidy(table)\n\ntable:\n     stand  cups\n0   market    30\n1  Market     20\n2     Park    10"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'cups': [1, 2]}, index=[0, 1], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0  Park     1\n1  Park     2",
   "input": "tidy(table)\n\ntable:\n  stand  cups\n0  PARK     1\n1  park     2"
  },
  {
   "want": "DataFrame({'stand': ['Station'], 'cups': [5]}, index=[0], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station     5",
   "input": "tidy(table)\n\ntable:\n      stand  cups\n0   Station     5"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'cups': [7]}, index=[0], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0  Market     7",
   "input": "tidy(table)\n\ntable:\n    stand  cups\n0  Market     7"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Market'], 'cups': [1, 2]}, index=[0, 1], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station     1\n1   Market     2",
   "input": "tidy(table)\n\ntable:\n      stand  cups\n0  sTATION      1\n1   market      2"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Park', 'Park'], 'cups': [1, 2, 3, 4]}, index=[0, 1, 2, 3], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0  Park     1\n1  Park     2\n2  Park     3\n3  Park     4",
   "input": "tidy(table)\n\ntable:\n   stand  cups\n0   park     1\n1   Park     2\n2  park      3\n3   PARK     4"
  },
  {
   "want": "DataFrame({'stand': ['Old town'], 'cups': [9]}, index=[0], columns=['stand', 'cups'])",
   "show": "      stand  cups\n0  Old town     9",
   "input": "tidy(table)\n\ntable:\n      stand  cups\n0  old town     9"
  },
  {
   "want": "DataFrame({'stand': ['X', 'Y'], 'cups': [1, 2]}, index=[0, 1], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0     X     1\n1     Y     2",
   "input": "tidy(table)\n\ntable:\n  stand  cups\n0     x     1\n1     Y     2"
  }
 ],
 "pdFill": [
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu'], 'cups': [42.0, 42.0, 50.0, 40.0]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon  42.0\n1  Tue  42.0\n2  Wed  50.0\n3  Thu  40.0",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon  42.0\n1  Tue   NaN\n2  Wed  50.0\n3  Thu  40.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [10, 20]}, index=[0, 1], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon    10\n1  Tue    20",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon    10\n1  Tue    20"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [8.0, 8.0]}, index=[0, 1], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon   8.0\n1  Tue   8.0",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon   NaN\n1  Tue   8.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu'], 'cups': [1.0, 3.0, 100.0, 3.0]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day   cups\n0  Mon    1.0\n1  Tue    3.0\n2  Wed  100.0\n3  Thu    3.0",
   "input": "fill(table)\n\ntable:\n   day   cups\n0  Mon    1.0\n1  Tue    NaN\n2  Wed  100.0\n3  Thu    3.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu'], 'cups': [7.0, 7.0, 6.0, 8.0]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon   7.0\n1  Tue   7.0\n2  Wed   6.0\n3  Thu   8.0",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon   NaN\n1  Tue   NaN\n2  Wed   6.0\n3  Thu   8.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed'], 'cups': [0.0, 0.0, 0.0]}, index=[0, 1, 2], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon   0.0\n1  Tue   0.0\n2  Wed   0.0",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon   0.0\n1  Tue   NaN\n2  Wed   0.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], 'cups': [5.0, 7.0, 8.0, 90.0, 9.0, 8.0]}, index=[0, 1, 2, 3, 4, 5], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon   5.0\n1  Tue   7.0\n2  Wed   8.0\n3  Thu  90.0\n4  Fri   9.0\n5  Sat   8.0",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon   5.0\n1  Tue   7.0\n2  Wed   NaN\n3  Thu  90.0\n4  Fri   9.0\n5  Sat   8.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [2.5, 2.5]}, index=[0, 1], columns=['day', 'cups'])",
   "show": "   day  cups\n0  Mon   2.5\n1  Tue   2.5",
   "input": "fill(table)\n\ntable:\n   day  cups\n0  Mon   2.5\n1  Tue   NaN"
  }
 ],
 "pdCorrect": [
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [40, 30], 'price': [18, 25]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0     Tea    40     18\n1  Coffee    30     25",
   "input": "correct(table, \"Tea\", 18)\n\ntable:\n     item  cups  price\n0     Tea    40     15\n1  Coffee    30     25"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Tea', 'Coffee'], 'cups': [5, 10, 8], 'price': [45, 15, 25]}, index=[0, 1, 2], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0   Lassi     5     45\n1     Tea    10     15\n2  Coffee     8     25",
   "input": "correct(table, \"Lassi\", 45)\n\ntable:\n     item  cups  price\n0   Lassi     5     40\n1     Tea    10     15\n2  Coffee     8     25"
  },
  {
   "want": "DataFrame({'item': ['Tea'], 'cups': [0], 'price': [20]}, index=[0], columns=['item', 'cups', 'price'])",
   "show": "  item  cups  price\n0  Tea     0     20",
   "input": "correct(table, \"Tea\", 20)\n\ntable:\n  item  cups  price\n0  Tea     0     15"
  },
  {
   "want": "DataFrame({'item': ['Coffee', 'Coffee'], 'cups': [12, 12], 'price': [25.0, 25.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0  Coffee    12   25.0\n1  Coffee    12   25.0",
   "input": "correct(table, \"Coffee\", 25)\n\ntable:\n     item  cups  price\n0  Coffee    12    2.5\n1  Coffee    12   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Tea'], 'cups': [1, 2, 3], 'price': [10, 10, 10]}, index=[0, 1, 2], columns=['item', 'cups', 'price'])",
   "show": "  item  cups  price\n0  Tea     1     10\n1  Tea     2     10\n2  Tea     3     10",
   "input": "correct(table, \"Tea\", 10)\n\ntable:\n  item  cups  price\n0  Tea     1     15\n1  Tea     2     15\n2  Tea     3     15"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Coffee'], 'cups': [7, 4], 'price': [39.5, 30.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0   Lassi     7   39.5\n1  Coffee     4   30.0",
   "input": "correct(table, \"Coffee\", 30)\n\ntable:\n     item  cups  price\n0   Lassi     7   39.5\n1  Coffee     4   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Lassi', 'Coffee', 'Chai'], 'cups': [100, 20, 60, 35], 'price': [15, 40, 25, 22]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0     Tea   100     15\n1   Lassi    20     40\n2  Coffee    60     25\n3    Chai    35     22",
   "input": "correct(table, \"Chai\", 22)\n\ntable:\n     item  cups  price\n0     Tea   100     15\n1   Lassi    20     40\n2  Coffee    60     25\n3    Chai    35     20"
  },
  {
   "want": "DataFrame({'item': ['Chai', 'Chai'], 'cups': [18, 18], 'price': [21, 21]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "   item  cups  price\n0  Chai    18     21\n1  Chai    18     21",
   "input": "correct(table, \"Chai\", 21)\n\ntable:\n   item  cups  price\n0  Chai    18     20\n1  Chai    18     22"
  }
 ],
 "pdCosts": [
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [40, 30], 'cost': [4, 9]}, index=[0, 1], columns=['item', 'cups', 'cost'])",
   "show": "     item  cups  cost\n0     Tea    40     4\n1  Coffee    30     9",
   "input": "with_cost(table, menu)\n\ntable:\n     item  cups\n0     Tea    40\n1  Coffee    30\n\nmenu:\n     item  cost\n0  Coffee     9\n1     Tea     4"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Juice'], 'cups': [40, 5], 'cost': [4.0, nan]}, index=[0, 1], columns=['item', 'cups', 'cost'])",
   "show": "    item  cups  cost\n0    Tea    40   4.0\n1  Juice     5   NaN",
   "input": "with_cost(table, menu)\n\ntable:\n    item  cups\n0    Tea    40\n1  Juice     5\n\nmenu:\n     item  cost\n0     Tea     4\n1  Coffee     9"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Tea'], 'cups': [10, 20, 30], 'cost': [4, 4, 4]}, index=[0, 1, 2], columns=['item', 'cups', 'cost'])",
   "show": "  item  cups  cost\n0  Tea    10     4\n1  Tea    20     4\n2  Tea    30     4",
   "input": "with_cost(table, menu)\n\ntable:\n  item  cups\n0  Tea    10\n1  Tea    20\n2  Tea    30\n\nmenu:\n  item  cost\n0  Tea     4"
  },
  {
   "want": "DataFrame({'item': ['Juice'], 'cups': [7], 'cost': [nan]}, index=[0], columns=['item', 'cups', 'cost'])",
   "show": "    item  cups  cost\n0  Juice     7   NaN",
   "input": "with_cost(table, menu)\n\ntable:\n    item  cups\n0  Juice     7\n\nmenu:\n  item  cost\n0  Tea     4"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Tea', 'Lassi'], 'cups': [3, 8, 6], 'cost': [12, 4, 12]}, index=[0, 1, 2], columns=['item', 'cups', 'cost'])",
   "show": "    item  cups  cost\n0  Lassi     3    12\n1    Tea     8     4\n2  Lassi     6    12",
   "input": "with_cost(table, menu)\n\ntable:\n    item  cups\n0  Lassi     3\n1    Tea     8\n2  Lassi     6\n\nmenu:\n    item  cost\n0    Tea     4\n1  Lassi    12"
  },
  {
   "want": "DataFrame({'item': ['Coffee'], 'cups': [0], 'cost': [9.5]}, index=[0], columns=['item', 'cups', 'cost'])",
   "show": "     item  cups  cost\n0  Coffee     0   9.5",
   "input": "with_cost(table, menu)\n\ntable:\n     item  cups\n0  Coffee     0\n\nmenu:\n     item  cost\n0     Tea   4.0\n1  Coffee   9.5"
  },
  {
   "want": "DataFrame({'item': ['Water', 'Tea', 'Juice', 'Tea'], 'cups': [1, 2, 3, 4], 'cost': [nan, 5.0, nan, 5.0]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'cost'])",
   "show": "    item  cups  cost\n0  Water     1   NaN\n1    Tea     2   5.0\n2  Juice     3   NaN\n3    Tea     4   5.0",
   "input": "with_cost(table, menu)\n\ntable:\n    item  cups\n0  Water     1\n1    Tea     2\n2  Juice     3\n3    Tea     4\n\nmenu:\n   item  cost\n0   Tea     5\n1  Chai     7"
  },
  {
   "want": "DataFrame({'item': ['Chai', 'Coffee', 'Tea', 'Chai'], 'cups': [11, 12, 13, 14], 'cost': [7, 9, 4, 7]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'cost'])",
   "show": "     item  cups  cost\n0    Chai    11     7\n1  Coffee    12     9\n2     Tea    13     4\n3    Chai    14     7",
   "input": "with_cost(table, menu)\n\ntable:\n     item  cups\n0    Chai    11\n1  Coffee    12\n2     Tea    13\n3    Chai    14\n\nmenu:\n     item  cost\n0     Tea     4\n1  Coffee     9\n2    Chai     7\n3   Lassi    12"
  }
 ],
 "pdMonths": [
  {
   "want": "DataFrame({'day': [1, 2, 1], 'cups': [40, 36, 28]}, index=[0, 1, 2], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1    40\n1    2    36\n2    1    28",
   "input": "join(first, second)\n\nfirst:\n   day  cups\n0    1    40\n1    2    36\n\nsecond:\n   day  cups\n0    1    28"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'cups': [5, 6]}, index=[0, 1], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1     5\n1    2     6",
   "input": "join(first, second)\n\nfirst:\n   day  cups\n0    1     5\n\nsecond:\n   day  cups\n0    2     6"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee', 'Tea', 'Coffee'], 'cups': [40, 30, 28, 31]}, index=[0, 1, 2, 3], columns=['item', 'cups'])",
   "show": "     item  cups\n0     Tea    40\n1  Coffee    30\n2     Tea    28\n3  Coffee    31",
   "input": "join(first, second)\n\nfirst:\n     item  cups\n0     Tea    40\n1  Coffee    30\n\nsecond:\n     item  cups\n0     Tea    28\n1  Coffee    31"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 1, 2, 3], 'cups': [7, 8, 9, 7, 8, 9]}, index=[0, 1, 2, 3, 4, 5], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1     7\n1    2     8\n2    3     9\n3    1     7\n4    2     8\n5    3     9",
   "input": "join(first, second)\n\nfirst:\n   day  cups\n0    1     7\n1    2     8\n2    3     9\n\nsecond:\n   day  cups\n0    1     7\n1    2     8\n2    3     9"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Market', 'Station'], 'cups': [26, 34, 40]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0     Park    26\n1   Market    34\n2  Station    40",
   "input": "join(first, second)\n\nfirst:\n  stand  cups\n0  Park    26\n\nsecond:\n     stand  cups\n0   Market    34\n1  Station    40"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [0.0, 0.0, 12.5]}, index=[0, 1, 2], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1   0.0\n1    2   0.0\n2    3  12.5",
   "input": "join(first, second)\n\nfirst:\n   day  cups\n0    1     0\n1    2     0\n\nsecond:\n   day  cups\n0    3  12.5"
  },
  {
   "want": "DataFrame({'a': [1, 3, 5, 7], 'b': [2, 4, 6, 8]}, index=[0, 1, 2, 3], columns=['a', 'b'])",
   "show": "   a  b\n0  1  2\n1  3  4\n2  5  6\n3  7  8",
   "input": "join(first, second)\n\nfirst:\n   a  b\n0  1  2\n1  3  4\n\nsecond:\n   a  b\n0  5  6\n1  7  8"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Lassi'], 'cups': [9, 9]}, index=[0, 1], columns=['item', 'cups'])",
   "show": "    item  cups\n0  Lassi     9\n1  Lassi     9",
   "input": "join(first, second)\n\nfirst:\n    item  cups\n0  Lassi     9\n\nsecond:\n    item  cups\n0  Lassi     9"
  }
 ],
 "pdHowOften": [
  {
   "want": "Series([2, 1], index=['Asha', 'Ravi'])",
   "show": "helper\nAsha    2\nRavi    1",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "Series([2, 2], index=['Meera', 'Ravi'])",
   "show": "helper\nMeera    2\nRavi     2",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "Series([1], index=['Ravi'])",
   "show": "helper\nRavi    1",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "Series([1, 1, 1], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     1\nMeera    1\nRavi     1",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "Series([1, 2], index=['Asha', 'Meera'])",
   "show": "helper\nAsha     1\nMeera    2",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "Series([3], index=['Ravi'])",
   "show": "helper\nRavi    3",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "Series([2, 1, 2], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     2\nMeera    1\nRavi     2",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "Series([3, 1], index=['Asha', 'Meera'])",
   "show": "helper\nAsha     3\nMeera    1",
   "input": "entries(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdTotal": [
  {
   "want": "Series([60, 30], index=['Asha', 'Ravi'])",
   "show": "helper\nAsha    60\nRavi    30",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "Series([21, 35], index=['Meera', 'Ravi'])",
   "show": "helper\nMeera    21\nRavi     35",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "Series([50], index=['Ravi'])",
   "show": "helper\nRavi    50",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "Series([10, 10, 10], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     10\nMeera    10\nRavi     10",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "Series([3, 5], index=['Asha', 'Meera'])",
   "show": "helper\nAsha     3\nMeera    5",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "Series([27], index=['Ravi'])",
   "show": "helper\nRavi    27",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "Series([60, 27, 60], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     60\nMeera    27\nRavi     60",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "Series([6, 100], index=['Asha', 'Meera'])",
   "show": "helper\nAsha       6\nMeera    100",
   "input": "totals(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdReport": [
  {
   "want": "DataFrame({'days': [2, 1], 'total': [60, 30], 'average': [30.0, 30.0]}, index=['Asha', 'Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nAsha       2     60     30.0\nRavi       1     30     30.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "DataFrame({'days': [2, 2], 'total': [21, 35], 'average': [10.5, 17.5]}, index=['Meera', 'Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nMeera      2     21     10.5\nRavi       2     35     17.5",
   "input": "report(table)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "DataFrame({'days': [1], 'total': [50], 'average': [50.0]}, index=['Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nRavi       1     50     50.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "DataFrame({'days': [1, 1, 1], 'total': [10, 10, 10], 'average': [10.0, 10.0, 10.0]}, index=['Asha', 'Meera', 'Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nAsha       1     10     10.0\nMeera      1     10     10.0\nRavi       1     10     10.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "DataFrame({'days': [1, 2], 'total': [3, 5], 'average': [3.0, 2.5]}, index=['Asha', 'Meera'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nAsha       1      3      3.0\nMeera      2      5      2.5",
   "input": "report(table)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "DataFrame({'days': [3], 'total': [27], 'average': [9.0]}, index=['Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nRavi       3     27      9.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "DataFrame({'days': [2, 1, 2], 'total': [60, 27, 60], 'average': [30.0, 27.0, 30.0]}, index=['Asha', 'Meera', 'Ravi'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nAsha       2     60     30.0\nMeera      1     27     27.0\nRavi       2     60     30.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "DataFrame({'days': [3, 1], 'total': [6, 100], 'average': [2.0, 100.0]}, index=['Asha', 'Meera'], columns=['days', 'total', 'average'])",
   "show": "        days  total  average\nhelper                      \nAsha       3      6      2.0\nMeera      1    100    100.0",
   "input": "report(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdVerdict": [
  {
   "want": "Series([750.0, 650.0], index=['Ravi', 'Asha'])",
   "show": "helper\nRavi    750.0\nAsha    650.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0   Asha  Coffee    20   25.0\n1   Ravi  Coffee    30    2.5\n2   Asha     Tea    10   15.0"
  },
  {
   "want": "Series([180, 150], index=['Ravi', 'Asha'])",
   "show": "helper\nRavi    180\nAsha    150",
   "input": "takings(table)\n\ntable:\n  helper item  cups  price\n0   Asha  Tea    10     15\n1   Ravi  Tea    12     15"
  },
  {
   "want": "Series([100.0, 75.0], index=['Meera', 'Ravi'])",
   "show": "helper\nMeera    100.0\nRavi      75.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0  Meera  Coffee     4    2.5\n1   Ravi  Coffee     3   25.0"
  },
  {
   "want": "Series([25.0], index=['Ravi'])",
   "show": "helper\nRavi    25.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0   Ravi  Coffee     1    2.5"
  },
  {
   "want": "Series([300.0, 275.0, 250.0], index=['Meera', 'Ravi', 'Asha'])",
   "show": "helper\nMeera    300.0\nRavi     275.0\nAsha     250.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0   Asha  Coffee    10    2.5\n1  Meera     Tea    20   15.0\n2   Ravi  Coffee    11   25.0"
  },
  {
   "want": "Series([1525.0, 1250.0], index=['Meera', 'Asha'])",
   "show": "helper\nMeera    1525.0\nAsha     1250.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0  Meera     Tea   100   15.0\n1  Meera  Coffee     1    2.5\n2   Asha  Coffee    50    2.5"
  },
  {
   "want": "Series([100.0, 75.0], index=['Asha', 'Ravi'])",
   "show": "helper\nAsha    100.0\nRavi     75.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0   Asha  Coffee     2   25.0\n1   Asha  Coffee     2    2.5\n2   Ravi     Tea     5   15.0"
  },
  {
   "want": "Series([240.0, 225.0, 200.0], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     240.0\nMeera    225.0\nRavi     200.0",
   "input": "takings(table)\n\ntable:\n  helper    item  cups  price\n0   Ravi    Chai    10   20.0\n1   Asha    Chai    12   20.0\n2  Meera  Coffee     9    2.5"
  }
 ],
 "pdBestDay": [
  {
   "want": "'Tue'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Mon    42\n1  Tue    51\n2  Wed    36"
  },
  {
   "want": "'Mon'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Mon     9\n1  Tue     8"
  },
  {
   "want": "'Sat'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Sat    70"
  },
  {
   "want": "'Mon'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Mon     5\n1  Tue     5\n2  Wed     5"
  },
  {
   "want": "'Thu'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Mon     1\n1  Tue     2\n2  Wed     3\n3  Thu     4"
  },
  {
   "want": "'Sat'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Fri     0\n1  Sat    10\n2  Sun    10"
  },
  {
   "want": "'Tue'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Mon   NaN\n1  Tue   3.0\n2  Wed   2.0"
  },
  {
   "want": "'Thu'",
   "input": "best_day(table)\n\ntable:\n   day  cups\n0  Wed    12\n1  Thu    99\n2  Fri    98"
  }
 ],
 "pdAbove": [
  {
   "want": "DataFrame({'stand': ['Station', 'Market'], 'item': ['Tea', 'Tea'], 'cups': [40, 34]}, index=[0, 3], columns=['stand', 'item', 'cups'])",
   "show": "     stand item  cups\n0  Station  Tea    40\n3   Market  Tea    34",
   "input": "above(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Tea'], 'cups': [45]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "  stand item  cups\n1  Park  Tea    45",
   "input": "above(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [41]}, index=[2], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n2  Market  Tea    41",
   "input": "above(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [9]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n1  Market  Tea     9",
   "input": "above(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'item': ['Lassi', 'Tea'], 'cups': [60, 60]}, index=[1, 3], columns=['stand', 'item', 'cups'])",
   "show": "  stand   item  cups\n1  Park  Lassi    60\n3  Park    Tea    60",
   "input": "above(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Tea'], 'cups': [50, 40]}, index=[0, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n0  Market  Tea    50\n2  Market  Tea    40",
   "input": "above(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [41, 18]}, index=[3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n3  Station    Tea    41\n4   Market  Lassi    18",
   "input": "above(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  },
  {
   "want": "DataFrame({'helper': ['Meera'], 'cups': [100]}, index=[0], columns=['helper', 'cups'])",
   "show": "  helper  cups\n0  Meera   100",
   "input": "above(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdLabel": [
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi', 'Asha'], 'cups': [40, 30, 20], 'mood': ['busy', 'busy', 'quiet']}, index=[0, 1, 2], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0   Asha    40   busy\n1   Ravi    30   busy\n2   Asha    20  quiet",
   "input": "label(table, 30)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Ravi', 'Meera', 'Ravi'], 'cups': [12, 15, 9, 20], 'mood': ['quiet', 'busy', 'quiet', 'busy']}, index=[0, 1, 2, 3], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0  Meera    12  quiet\n1   Ravi    15   busy\n2  Meera     9  quiet\n3   Ravi    20   busy",
   "input": "label(table, 15)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "DataFrame({'helper': ['Ravi'], 'cups': [50], 'mood': ['quiet']}, index=[0], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0   Ravi    50  quiet",
   "input": "label(table, 60)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Meera', 'Ravi'], 'cups': [10, 10, 10], 'mood': ['busy', 'busy', 'busy']}, index=[0, 1, 2], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups  mood\n0   Asha    10  busy\n1  Meera    10  busy\n2   Ravi    10  busy",
   "input": "label(table, 10)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Meera', 'Asha'], 'cups': [0, 5, 3], 'mood': ['quiet', 'busy', 'quiet']}, index=[0, 1, 2], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0  Meera     0  quiet\n1  Meera     5   busy\n2   Asha     3  quiet",
   "input": "label(table, 4)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "DataFrame({'helper': ['Ravi', 'Ravi', 'Ravi'], 'cups': [7, 8, 12], 'mood': ['quiet', 'busy', 'busy']}, index=[0, 1, 2], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0   Ravi     7  quiet\n1   Ravi     8   busy\n2   Ravi    12   busy",
   "input": "label(table, 8)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi', 'Meera', 'Asha', 'Ravi'], 'cups': [31, 44, 27, 29, 16], 'mood': ['busy', 'busy', 'quiet', 'busy', 'quiet']}, index=[0, 1, 2, 3, 4], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0   Asha    31   busy\n1   Ravi    44   busy\n2  Meera    27  quiet\n3   Asha    29   busy\n4   Ravi    16  quiet",
   "input": "label(table, 29)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Asha', 'Asha', 'Asha'], 'cups': [100, 1, 2, 3], 'mood': ['busy', 'quiet', 'busy', 'busy']}, index=[0, 1, 2, 3], columns=['helper', 'cups', 'mood'])",
   "show": "  helper  cups   mood\n0  Meera   100   busy\n1   Asha     1  quiet\n2   Asha     2   busy\n3   Asha     3   busy",
   "input": "label(table, 2)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdPart": [
  {
   "want": "Series([66.66666666666666, 33.33333333333333], index=['Asha', 'Ravi'])",
   "show": "helper\nAsha    66.666667\nRavi    33.333333",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "Series([37.5, 62.5], index=['Meera', 'Ravi'])",
   "show": "helper\nMeera    37.5\nRavi     62.5",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "Series([100.0], index=['Ravi'])",
   "show": "helper\nRavi    100.0",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "Series([33.33333333333333, 33.33333333333333, 33.33333333333333], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     33.333333\nMeera    33.333333\nRavi     33.333333",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "Series([37.5, 62.5], index=['Asha', 'Meera'])",
   "show": "helper\nAsha     37.5\nMeera    62.5",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "Series([100.0], index=['Ravi'])",
   "show": "helper\nRavi    100.0",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "Series([40.816326530612244, 18.367346938775512, 40.816326530612244], index=['Asha', 'Meera', 'Ravi'])",
   "show": "helper\nAsha     40.816327\nMeera    18.367347\nRavi     40.816327",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "Series([5.660377358490567, 94.33962264150944], index=['Asha', 'Meera'])",
   "show": "helper\nAsha      5.660377\nMeera    94.339623",
   "input": "shares(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdOffer": [
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [40, 30], 'price': [15.0, 22.5]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0     Tea    40   15.0\n1  Coffee    30   22.5",
   "input": "offer(table, 20, 10)\n\ntable:\n     item  cups  price\n0     Tea    40     15\n1  Coffee    30     25"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Tea', 'Coffee'], 'cups': [5, 10, 8], 'price': [20.0, 15.0, 12.5]}, index=[0, 1, 2], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0   Lassi     5   20.0\n1     Tea    10   15.0\n2  Coffee     8   12.5",
   "input": "offer(table, 15, 50)\n\ntable:\n     item  cups  price\n0   Lassi     5     40\n1     Tea    10     15\n2  Coffee     8     25"
  },
  {
   "want": "DataFrame({'item': ['Tea'], 'cups': [0], 'price': [0.0]}, index=[0], columns=['item', 'cups', 'price'])",
   "show": "  item  cups  price\n0  Tea     0    0.0",
   "input": "offer(table, 10, 100)\n\ntable:\n  item  cups  price\n0  Tea     0     15"
  },
  {
   "want": "DataFrame({'item': ['Coffee', 'Coffee'], 'cups': [12, 12], 'price': [2.5, 20.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0  Coffee    12    2.5\n1  Coffee    12   20.0",
   "input": "offer(table, 5, 20)\n\ntable:\n     item  cups  price\n0  Coffee    12    2.5\n1  Coffee    12   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Tea'], 'cups': [1, 2, 3], 'price': [15.0, 15.0, 15.0]}, index=[0, 1, 2], columns=['item', 'cups', 'price'])",
   "show": "  item  cups  price\n0  Tea     1   15.0\n1  Tea     2   15.0\n2  Tea     3   15.0",
   "input": "offer(table, 15, 10)\n\ntable:\n  item  cups  price\n0  Tea     1     15\n1  Tea     2     15\n2  Tea     3     15"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Coffee'], 'cups': [7, 4], 'price': [35.550000000000004, 25.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0   Lassi     7  35.55\n1  Coffee     4  25.00",
   "input": "offer(table, 30, 10)\n\ntable:\n     item  cups  price\n0   Lassi     7   39.5\n1  Coffee     4   25.0"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Lassi', 'Coffee', 'Chai'], 'cups': [100, 20, 60, 35], 'price': [15.0, 32.0, 20.0, 16.0]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0     Tea   100   15.0\n1   Lassi    20   32.0\n2  Coffee    60   20.0\n3    Chai    35   16.0",
   "input": "offer(table, 15, 20)\n\ntable:\n     item  cups  price\n0     Tea   100     15\n1   Lassi    20     40\n2  Coffee    60     25\n3    Chai    35     20"
  },
  {
   "want": "DataFrame({'item': ['Chai', 'Chai'], 'cups': [18, 18], 'price': [20.0, 22.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "   item  cups  price\n0  Chai    18   20.0\n1  Chai    18   22.0",
   "input": "offer(table, 19, 0)\n\ntable:\n   item  cups  price\n0  Chai    18     20\n1  Chai    18     22"
  }
 ],
 "pdWeekend": [
  {
   "want": "50",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-05    10\n1  2026-06-06    20\n2  2026-06-07    30\n3  2026-06-08    40"
  },
  {
   "want": "0",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-01    10\n1  2026-06-02    20"
  },
  {
   "want": "7",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-13     7"
  },
  {
   "want": "15",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-14     7\n1  2026-06-20     8"
  },
  {
   "want": "1",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-19   100\n1  2026-06-20     1"
  },
  {
   "want": "7",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2024-02-24     3\n1  2024-02-25     4\n2  2024-02-29     5"
  },
  {
   "want": "6",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2026-06-07     2\n1  2026-06-06     2\n2  2026-06-07     2"
  },
  {
   "want": "11",
   "input": "weekend(table)\n\ntable:\n         date  cups\n0  2025-12-27    11\n1  2025-12-31    50"
  }
 ],
 "pdNames": [
  {
   "want": "DataFrame({'first': ['Asha', 'Ravi'], 'last': ['Rao', 'Nair']}, index=[0, 1], columns=['first', 'last'])",
   "show": "  first  last\n0  Asha   Rao\n1  Ravi  Nair",
   "input": "split_names(table)\n\ntable:\n        name  cups\n0   Asha Rao     3\n1  Ravi Nair     5"
  },
  {
   "want": "DataFrame({'first': ['Meera'], 'last': ['Das']}, index=[0], columns=['first', 'last'])",
   "show": "   first last\n0  Meera  Das",
   "input": "split_names(table)\n\ntable:\n        name  cups\n0  Meera Das     1"
  },
  {
   "want": "DataFrame({'first': ['Tim', 'Ana', 'Bo'], 'last': ['Lee', 'Diaz', 'Li']}, index=[0, 1, 2], columns=['first', 'last'])",
   "show": "  first  last\n0   Tim   Lee\n1   Ana  Diaz\n2    Bo    Li",
   "input": "split_names(table)\n\ntable:\n       name  cups\n0   Tim Lee     1\n1  Ana Diaz     2\n2     Bo Li     3"
  },
  {
   "want": "DataFrame({'first': ['X'], 'last': ['Y']}, index=[0], columns=['first', 'last'])",
   "show": "  first last\n0     X    Y",
   "input": "split_names(table)\n\ntable:\n  name  cups\n0  X Y     0"
  },
  {
   "want": "DataFrame({'first': ['Asha', 'Asha'], 'last': ['Rao', 'Das']}, index=[0, 1], columns=['first', 'last'])",
   "show": "  first last\n0  Asha  Rao\n1  Asha  Das",
   "input": "split_names(table)\n\ntable:\n       name  cups\n0  Asha Rao     1\n1  Asha Das     2"
  },
  {
   "want": "DataFrame({'first': ['Leo', 'Kim'], 'last': ['Park', 'Station']}, index=[0, 1], columns=['first', 'last'])",
   "show": "  first     last\n0   Leo     Park\n1   Kim  Station",
   "input": "split_names(table)\n\ntable:\n          name  cups\n0     Leo Park     9\n1  Kim Station     8"
  },
  {
   "want": "DataFrame({'first': ['A', 'C', 'E', 'G'], 'last': ['Bee', 'Dee', 'Eff', 'Aitch']}, index=[0, 1, 2, 3], columns=['first', 'last'])",
   "show": "  first   last\n0     A    Bee\n1     C    Dee\n2     E    Eff\n3     G  Aitch",
   "input": "split_names(table)\n\ntable:\n      name  cups\n0    A Bee     1\n1    C Dee     2\n2    E Eff     3\n3  G Aitch     4"
  },
  {
   "want": "DataFrame({'first': ['Noor', 'Omar'], 'last': ['Khan', 'Khan']}, index=[0, 1], columns=['first', 'last'])",
   "show": "  first  last\n0  Noor  Khan\n1  Omar  Khan",
   "input": "split_names(table)\n\ntable:\n        name  cups\n0  Noor Khan     6\n1  Omar Khan     7"
  }
 ],
 "pdVariety": [
  {
   "want": "Series([2, 1, 1], index=['Market', 'Park', 'Station'])",
   "show": "stand\nMarket     2\nPark       1\nStation    1",
   "input": "variety(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "Series([1, 2], index=['Market', 'Park'])",
   "show": "stand\nMarket    1\nPark      2",
   "input": "variety(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "Series([1, 2], index=['Market', 'Station'])",
   "show": "stand\nMarket     1\nStation    2",
   "input": "variety(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "Series([1], index=['Park'])",
   "show": "stand\nPark    1",
   "input": "variety(table)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "Series([3], index=['Market'])",
   "show": "stand\nMarket    3",
   "input": "variety(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "Series([2, 2], index=['Park', 'Station'])",
   "show": "stand\nPark       2\nStation    2",
   "input": "variety(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "Series([1, 1, 2], index=['Market', 'Park', 'Station'])",
   "show": "stand\nMarket     1\nPark       1\nStation    2",
   "input": "variety(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "Series([2, 1, 1], index=['Market', 'Park', 'Station'])",
   "show": "stand\nMarket     2\nPark       1\nStation    1",
   "input": "variety(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdFavorite": [
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Tea', 'Tea', 'Tea'], 'cups': [34, 26, 40]}, index=[3, 2, 0], columns=['stand', 'item', 'cups'])",
   "show": "     stand item  cups\n3   Market  Tea    34\n2     Park  Tea    26\n0  Station  Tea    40",
   "input": "favorites(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park'], 'item': ['Tea', 'Tea'], 'cups': [12, 45]}, index=[0, 1], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n0  Market  Tea    12\n1    Park  Tea    45",
   "input": "favorites(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Station'], 'item': ['Tea', 'Coffee'], 'cups': [41, 20]}, index=[2, 0], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n2   Market     Tea    41\n0  Station  Coffee    20",
   "input": "favorites(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "favorites(table)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'item': ['Tea'], 'cups': [9]}, index=[1], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n1  Market  Tea     9",
   "input": "favorites(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Station'], 'item': ['Lassi', 'Lassi'], 'cups': [60, 15]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n1     Park  Lassi    60\n2  Station  Lassi    15",
   "input": "favorites(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Tea', 'Coffee', 'Coffee'], 'cups': [50, 3, 22]}, index=[0, 3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0   Market     Tea    50\n3     Park  Coffee     3\n4  Station  Coffee    22",
   "input": "favorites(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Lassi', 'Tea', 'Tea'], 'cups': [18, 2, 41]}, index=[4, 1, 3], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n4   Market  Lassi    18\n1     Park    Tea     2\n3  Station    Tea    41",
   "input": "favorites(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdChange": [
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed'], 'cups': [42, 51, 36], 'change': [0.0, 9.0, -15.0]}, index=[0, 1, 2], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon    42     0.0\n1  Tue    51     9.0\n2  Wed    36   -15.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon    42\n1  Tue    51\n2  Wed    36"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [5, 5], 'change': [0.0, 0.0]}, index=[0, 1], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon     5     0.0\n1  Tue     5     0.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon     5\n1  Tue     5"
  },
  {
   "want": "DataFrame({'day': ['Mon'], 'cups': [7], 'change': [0.0]}, index=[0], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon     7     0.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon     7"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu'], 'cups': [1, 2, 4, 8], 'change': [0.0, 1.0, 2.0, 4.0]}, index=[0, 1, 2, 3], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon     1     0.0\n1  Tue     2     1.0\n2  Wed     4     2.0\n3  Thu     8     4.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon     1\n1  Tue     2\n2  Wed     4\n3  Thu     8"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [9, 0], 'change': [0.0, -9.0]}, index=[0, 1], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon     9     0.0\n1  Tue     0    -9.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon     9\n1  Tue     0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue'], 'cups': [2.5, 3.0], 'change': [0.0, 0.5]}, index=[0, 1], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon   2.5     0.0\n1  Tue   3.0     0.5",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon   2.5\n1  Tue   3.0"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed', 'Thu'], 'cups': [0, 10, 0, 10], 'change': [0.0, 10.0, -10.0, 10.0]}, index=[0, 1, 2, 3], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon     0     0.0\n1  Tue    10    10.0\n2  Wed     0   -10.0\n3  Thu    10    10.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon     0\n1  Tue    10\n2  Wed     0\n3  Thu    10"
  },
  {
   "want": "DataFrame({'day': ['Mon', 'Tue', 'Wed'], 'cups': [100, 90, 95], 'change': [0.0, -10.0, 5.0]}, index=[0, 1, 2], columns=['day', 'cups', 'change'])",
   "show": "   day  cups  change\n0  Mon   100     0.0\n1  Tue    90   -10.0\n2  Wed    95     5.0",
   "input": "change(table)\n\ntable:\n   day  cups\n0  Mon   100\n1  Tue    90\n2  Wed    95"
  }
 ],
 "pdRunning": [
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi', 'Asha'], 'cups': [40, 30, 20], 'so_far': [40, 30, 60]}, index=[0, 1, 2], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0   Asha    40      40\n1   Ravi    30      30\n2   Asha    20      60",
   "input": "running(table)\n\ntable:\n  helper  cups\n0   Asha    40\n1   Ravi    30\n2   Asha    20"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Ravi', 'Meera', 'Ravi'], 'cups': [12, 15, 9, 20], 'so_far': [12, 15, 21, 35]}, index=[0, 1, 2, 3], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0  Meera    12      12\n1   Ravi    15      15\n2  Meera     9      21\n3   Ravi    20      35",
   "input": "running(table)\n\ntable:\n  helper  cups\n0  Meera    12\n1   Ravi    15\n2  Meera     9\n3   Ravi    20"
  },
  {
   "want": "DataFrame({'helper': ['Ravi'], 'cups': [50], 'so_far': [50]}, index=[0], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0   Ravi    50      50",
   "input": "running(table)\n\ntable:\n  helper  cups\n0   Ravi    50"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Meera', 'Ravi'], 'cups': [10, 10, 10], 'so_far': [10, 10, 10]}, index=[0, 1, 2], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0   Asha    10      10\n1  Meera    10      10\n2   Ravi    10      10",
   "input": "running(table)\n\ntable:\n  helper  cups\n0   Asha    10\n1  Meera    10\n2   Ravi    10"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Meera', 'Asha'], 'cups': [0, 5, 3], 'so_far': [0, 5, 3]}, index=[0, 1, 2], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0  Meera     0       0\n1  Meera     5       5\n2   Asha     3       3",
   "input": "running(table)\n\ntable:\n  helper  cups\n0  Meera     0\n1  Meera     5\n2   Asha     3"
  },
  {
   "want": "DataFrame({'helper': ['Ravi', 'Ravi', 'Ravi'], 'cups': [7, 8, 12], 'so_far': [7, 15, 27]}, index=[0, 1, 2], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0   Ravi     7       7\n1   Ravi     8      15\n2   Ravi    12      27",
   "input": "running(table)\n\ntable:\n  helper  cups\n0   Ravi     7\n1   Ravi     8\n2   Ravi    12"
  },
  {
   "want": "DataFrame({'helper': ['Asha', 'Ravi', 'Meera', 'Asha', 'Ravi'], 'cups': [31, 44, 27, 29, 16], 'so_far': [31, 44, 27, 60, 60]}, index=[0, 1, 2, 3, 4], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0   Asha    31      31\n1   Ravi    44      44\n2  Meera    27      27\n3   Asha    29      60\n4   Ravi    16      60",
   "input": "running(table)\n\ntable:\n  helper  cups\n0   Asha    31\n1   Ravi    44\n2  Meera    27\n3   Asha    29\n4   Ravi    16"
  },
  {
   "want": "DataFrame({'helper': ['Meera', 'Asha', 'Asha', 'Asha'], 'cups': [100, 1, 2, 3], 'so_far': [100, 1, 3, 6]}, index=[0, 1, 2, 3], columns=['helper', 'cups', 'so_far'])",
   "show": "  helper  cups  so_far\n0  Meera   100     100\n1   Asha     1       1\n2   Asha     2       3\n3   Asha     3       6",
   "input": "running(table)\n\ntable:\n  helper  cups\n0  Meera   100\n1   Asha     1\n2   Asha     2\n3   Asha     3"
  }
 ],
 "pdGroupFill": [
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Market', 'Market', 'Market'], 'cups': [10.0, 10.0, 50.0, 60.0, 55.0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0    Park  10.0\n1    Park  10.0\n2  Market  50.0\n3  Market  60.0\n4  Market  55.0",
   "input": "fill(table)\n\ntable:\n    stand  cups\n0    Park  10.0\n1    Park   NaN\n2  Market  50.0\n3  Market  60.0\n4  Market   NaN"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Market'], 'cups': [4, 8]}, index=[0, 1], columns=['stand', 'cups'])",
   "show": "    stand  cups\n0    Park     4\n1  Market     8",
   "input": "fill(table)\n\ntable:\n    stand  cups\n0    Park     4\n1  Market     8"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'cups': [6.0, 6.0]}, index=[0, 1], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0  Park   6.0\n1  Park   6.0",
   "input": "fill(table)\n\ntable:\n  stand  cups\n0  Park   NaN\n1  Park   6.0"
  },
  {
   "want": "DataFrame({'stand': ['A', 'B', 'A', 'B', 'A'], 'cups': [1.0, 100.0, 2.0, 100.0, 3.0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups'])",
   "show": "  stand   cups\n0     A    1.0\n1     B  100.0\n2     A    2.0\n3     B  100.0\n4     A    3.0",
   "input": "fill(table)\n\ntable:\n  stand   cups\n0     A    1.0\n1     B  100.0\n2     A    NaN\n3     B    NaN\n4     A    3.0"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A', 'B'], 'cups': [0.0, 0.0, 9.0]}, index=[0, 1, 2], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0     A   0.0\n1     A   0.0\n2     B   9.0",
   "input": "fill(table)\n\ntable:\n  stand  cups\n0     A   0.0\n1     A   NaN\n2     B   9.0"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A', 'A', 'A'], 'cups': [2.0, 3.0, 5.0, 10.0]}, index=[0, 1, 2, 3], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0     A   2.0\n1     A   3.0\n2     A   5.0\n3     A  10.0",
   "input": "fill(table)\n\ntable:\n  stand  cups\n0     A   2.0\n1     A   3.0\n2     A   NaN\n3     A  10.0"
  },
  {
   "want": "DataFrame({'stand': ['X', 'Y', 'X', 'Y'], 'cups': [5.0, 7.0, 5.0, 7.0]}, index=[0, 1, 2, 3], columns=['stand', 'cups'])",
   "show": "  stand  cups\n0     X   5.0\n1     Y   7.0\n2     X   5.0\n3     Y   7.0",
   "input": "fill(table)\n\ntable:\n  stand  cups\n0     X   NaN\n1     Y   NaN\n2     X   5.0\n3     Y   7.0"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station', 'Park', 'Park', 'Station'], 'cups': [40.0, 44.0, 20.0, 20.0, 42.0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups'])",
   "show": "     stand  cups\n0  Station  40.0\n1  Station  44.0\n2     Park  20.0\n3     Park  20.0\n4  Station  42.0",
   "input": "fill(table)\n\ntable:\n     stand  cups\n0  Station  40.0\n1  Station  44.0\n2     Park  20.0\n3     Park   NaN\n4  Station   NaN"
  }
 ],
 "pdGrid": [
  {
   "want": "DataFrame({'Coffee': [30, 0, 0], 'Tea': [34, 26, 40]}, index=['Market', 'Park', 'Station'], columns=['Coffee', 'Tea'])",
   "show": "item     Coffee  Tea\nstand               \nMarket       30   34\nPark          0   26\nStation       0   40",
   "input": "grid(table)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'Coffee': [0, 8], 'Tea': [12, 45]}, index=['Market', 'Park'], columns=['Coffee', 'Tea'])",
   "show": "item    Coffee  Tea\nstand              \nMarket       0   12\nPark         8   45",
   "input": "grid(table)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'Coffee': [0, 20], 'Tea': [41, 20]}, index=['Market', 'Station'], columns=['Coffee', 'Tea'])",
   "show": "item     Coffee  Tea\nstand               \nMarket        0   41\nStation      20   20",
   "input": "grid(table)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'Coffee': [33]}, index=['Park'], columns=['Coffee'])",
   "show": "item   Coffee\nstand        \nPark       33",
   "input": "grid(table)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'Coffee': [5], 'Lassi': [7], 'Tea': [9]}, index=['Market'], columns=['Coffee', 'Lassi', 'Tea'])",
   "show": "item    Coffee  Lassi  Tea\nstand                     \nMarket       5      7    9",
   "input": "grid(table)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'Lassi': [60, 15], 'Tea': [60, 0]}, index=['Park', 'Station'], columns=['Lassi', 'Tea'])",
   "show": "item     Lassi  Tea\nstand              \nPark        60   60\nStation     15    0",
   "input": "grid(table)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'Coffee': [0, 3, 22], 'Tea': [90, 0, 10]}, index=['Market', 'Park', 'Station'], columns=['Coffee', 'Tea'])",
   "show": "item     Coffee  Tea\nstand               \nMarket        0   90\nPark          3    0\nStation      22   10",
   "input": "grid(table)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'Coffee': [2, 0, 0], 'Lassi': [18, 0, 0], 'Tea': [0, 3, 41]}, index=['Market', 'Park', 'Station'], columns=['Coffee', 'Lassi', 'Tea'])",
   "show": "item     Coffee  Lassi  Tea\nstand                      \nMarket        2     18    0\nPark          0      0    3\nStation       0      0   41",
   "input": "grid(table)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdEach": [
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Tea', 'Tea', 'Tea'], 'cups': [34, 26, 40]}, index=[3, 2, 0], columns=['stand', 'item', 'cups'])",
   "show": "     stand item  cups\n3   Market  Tea    34\n2     Park  Tea    26\n0  Station  Tea    40",
   "input": "top(table, 1)\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park'], 'item': ['Tea', 'Tea'], 'cups': [12, 45]}, index=[0, 1], columns=['stand', 'item', 'cups'])",
   "show": "    stand item  cups\n0  Market  Tea    12\n1    Park  Tea    45",
   "input": "top(table, 1)\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Station', 'Station'], 'item': ['Tea', 'Coffee', 'Tea'], 'cups': [41, 20, 20]}, index=[2, 0, 1], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n2   Market     Tea    41\n0  Station  Coffee    20\n1  Station     Tea    20",
   "input": "top(table, 2)\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'item': ['Coffee'], 'cups': [33]}, index=[0], columns=['stand', 'item', 'cups'])",
   "show": "  stand    item  cups\n0  Park  Coffee    33",
   "input": "top(table, 1)\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'item': ['Tea', 'Lassi'], 'cups': [9, 7]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "    stand   item  cups\n1  Market    Tea     9\n2  Market  Lassi     7",
   "input": "top(table, 2)\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Station'], 'item': ['Lassi', 'Lassi'], 'cups': [60, 15]}, index=[1, 2], columns=['stand', 'item', 'cups'])",
   "show": "     stand   item  cups\n1     Park  Lassi    60\n2  Station  Lassi    15",
   "input": "top(table, 1)\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Station'], 'item': ['Tea', 'Coffee', 'Coffee'], 'cups': [50, 3, 22]}, index=[0, 3, 4], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n0   Market     Tea    50\n3     Park  Coffee     3\n4  Station  Coffee    22",
   "input": "top(table, 1)\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Park', 'Park', 'Station'], 'item': ['Lassi', 'Coffee', 'Tea', 'Tea', 'Tea'], 'cups': [18, 2, 2, 1, 41]}, index=[4, 2, 1, 0, 3], columns=['stand', 'item', 'cups'])",
   "show": "     stand    item  cups\n4   Market   Lassi    18\n2   Market  Coffee     2\n1     Park     Tea     2\n0     Park     Tea     1\n3  Station     Tea    41",
   "input": "top(table, 2)\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdMoney": [
  {
   "want": "Series([1200, 15], index=[0, 1])",
   "show": "0    1200\n1      15",
   "input": "money(table)\n\ntable:\n   item     price\n0  Oven  Rs 1 200\n1   Cup     Rs 15"
  },
  {
   "want": "Series([300], index=[0])",
   "show": "0    300",
   "input": "money(table)\n\ntable:\n  item   price\n0  Pan  Rs 300"
  },
  {
   "want": "Series([1, 10, 100], index=[0, 1, 2])",
   "show": "0      1\n1     10\n2    100",
   "input": "money(table)\n\ntable:\n  item   price\n0    A    Rs 1\n1    B   Rs 10\n2    C  Rs 100"
  },
  {
   "want": "Series([1250000], index=[0])",
   "show": "0    1250000",
   "input": "money(table)\n\ntable:\n  item         price\n0  Van  Rs 1 250 000"
  },
  {
   "want": "Series([7, 7], index=[0, 1])",
   "show": "0    7\n1    7",
   "input": "money(table)\n\ntable:\n  item price\n0    A  Rs 7\n1    B   Rs7"
  },
  {
   "want": "Series([2000, 999], index=[0, 1])",
   "show": "0    2000\n1     999",
   "input": "money(table)\n\ntable:\n    item     price\n0  Table  Rs 2 000\n1  Chair    Rs 999"
  },
  {
   "want": "Series([0, 50], index=[0, 1])",
   "show": "0     0\n1    50",
   "input": "money(table)\n\ntable:\n  item  price\n0    A   Rs 0\n1    B  Rs 50"
  },
  {
   "want": "Series([18500, 1050], index=[0, 1])",
   "show": "0    18500\n1     1050",
   "input": "money(table)\n\ntable:\n     item      price\n0  Fridge  Rs 18 500\n1     Fan   Rs 1 050"
  }
 ],
 "pdRate": [
  {
   "want": "Series([50.0, 100.0], index=['A', 'B'])",
   "show": "group\nA     50.0\nB    100.0",
   "input": "pass_rate(table, 40)\n\ntable:\n  group  points\n0     A    50.0\n1     A    30.0\n2     B    80.0\n3     B     NaN"
  },
  {
   "want": "Series([50.0], index=['A'])",
   "show": "group\nA    50.0",
   "input": "pass_rate(table, 3)\n\ntable:\n  group  points\n0     A       1\n1     A       2\n2     A       3\n3     A       4"
  },
  {
   "want": "Series([0.0], index=['X'])",
   "show": "group\nX    0.0",
   "input": "pass_rate(table, 11)\n\ntable:\n  group  points\n0     X      10"
  },
  {
   "want": "Series([100.0, 0.0], index=['A', 'B'])",
   "show": "group\nA    100.0\nB      0.0",
   "input": "pass_rate(table, 50)\n\ntable:\n  group  points\n0     A     NaN\n1     A    60.0\n2     A     NaN\n3     B    20.0"
  },
  {
   "want": "Series([50.0, 100.0], index=['A', 'B'])",
   "show": "group\nA     50.0\nB    100.0",
   "input": "pass_rate(table, 5)\n\ntable:\n  group  points\n0     B       5\n1     A       5\n2     B       6\n3     A       4"
  },
  {
   "want": "Series([100.0, 0.0], index=['A', 'B'])",
   "show": "group\nA    100.0\nB      0.0",
   "input": "pass_rate(table, 40)\n\ntable:\n  group  points\n0     A      40\n1     A      40\n2     B      39"
  },
  {
   "want": "Series([100.0, 100.0, 50.0], index=['A', 'B', 'C'])",
   "show": "group\nA    100.0\nB    100.0\nC     50.0",
   "input": "pass_rate(table, 50)\n\ntable:\n  group  points\n0     C    90.0\n1     B    70.0\n2     A    50.0\n3     C    10.0\n4     B     NaN"
  },
  {
   "want": "Series([0.0, 66.66666666666666], index=['A', 'B'])",
   "show": "group\nA     0.000000\nB    66.666667",
   "input": "pass_rate(table, 50)\n\ntable:\n  group  points\n0     A       0\n1     B     100\n2     B       0\n3     B      50"
  }
 ],
 "pdDummies": [
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee', 'Tea', 'Tea'], 'cups': [40, 30, 26, 34], 'stand_Market': [0, 1, 0, 1], 'stand_Park': [0, 0, 1, 0], 'stand_Station': [1, 0, 0, 0]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'stand_Market', 'stand_Park', 'stand_Station'])",
   "show": "     item  cups  stand_Market  stand_Park  stand_Station\n0     Tea    40             0           0              1\n1  Coffee    30             1           0              0\n2     Tea    26             0           1              0\n3     Tea    34             1           0              0",
   "input": "encode(table, \"stand\")\n\ntable:\n     stand    item  cups\n0  Station     Tea    40\n1   Market  Coffee    30\n2     Park     Tea    26\n3   Market     Tea    34"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Park', 'Park'], 'cups': [12, 45, 8], 'item_Coffee': [0, 0, 1], 'item_Tea': [1, 1, 0]}, index=[0, 1, 2], columns=['stand', 'cups', 'item_Coffee', 'item_Tea'])",
   "show": "    stand  cups  item_Coffee  item_Tea\n0  Market    12            0         1\n1    Park    45            0         1\n2    Park     8            1         0",
   "input": "encode(table, \"item\")\n\ntable:\n    stand    item  cups\n0  Market     Tea    12\n1    Park     Tea    45\n2    Park  Coffee     8"
  },
  {
   "want": "DataFrame({'item': ['Coffee', 'Tea', 'Tea'], 'cups': [20, 20, 41], 'stand_Market': [0, 0, 1], 'stand_Station': [1, 1, 0]}, index=[0, 1, 2], columns=['item', 'cups', 'stand_Market', 'stand_Station'])",
   "show": "     item  cups  stand_Market  stand_Station\n0  Coffee    20             0              1\n1     Tea    20             0              1\n2     Tea    41             1              0",
   "input": "encode(table, \"stand\")\n\ntable:\n     stand    item  cups\n0  Station  Coffee    20\n1  Station     Tea    20\n2   Market     Tea    41"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'cups': [33], 'item_Coffee': [1]}, index=[0], columns=['stand', 'cups', 'item_Coffee'])",
   "show": "  stand  cups  item_Coffee\n0  Park    33            1",
   "input": "encode(table, \"item\")\n\ntable:\n  stand    item  cups\n0  Park  Coffee    33"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market', 'Market'], 'cups': [5, 9, 7], 'item_Coffee': [1, 0, 0], 'item_Lassi': [0, 0, 1], 'item_Tea': [0, 1, 0]}, index=[0, 1, 2], columns=['stand', 'cups', 'item_Coffee', 'item_Lassi', 'item_Tea'])",
   "show": "    stand  cups  item_Coffee  item_Lassi  item_Tea\n0  Market     5            1           0         0\n1  Market     9            0           0         1\n2  Market     7            0           1         0",
   "input": "encode(table, \"item\")\n\ntable:\n    stand    item  cups\n0  Market  Coffee     5\n1  Market     Tea     9\n2  Market   Lassi     7"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Lassi', 'Lassi', 'Tea'], 'cups': [0, 60, 15, 60], 'stand_Park': [0, 1, 0, 1], 'stand_Station': [1, 0, 1, 0]}, index=[0, 1, 2, 3], columns=['item', 'cups', 'stand_Park', 'stand_Station'])",
   "show": "    item  cups  stand_Park  stand_Station\n0    Tea     0           0              1\n1  Lassi    60           1              0\n2  Lassi    15           0              1\n3    Tea    60           1              0",
   "input": "encode(table, \"stand\")\n\ntable:\n     stand   item  cups\n0  Station    Tea     0\n1     Park  Lassi    60\n2  Station  Lassi    15\n3     Park    Tea    60"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Station', 'Market', 'Park', 'Station'], 'cups': [50, 10, 40, 3, 22], 'item_Coffee': [0, 0, 0, 1, 1], 'item_Tea': [1, 1, 1, 0, 0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'cups', 'item_Coffee', 'item_Tea'])",
   "show": "     stand  cups  item_Coffee  item_Tea\n0   Market    50            0         1\n1  Station    10            0         1\n2   Market    40            0         1\n3     Park     3            1         0\n4  Station    22            1         0",
   "input": "encode(table, \"item\")\n\ntable:\n     stand    item  cups\n0   Market     Tea    50\n1  Station     Tea    10\n2   Market     Tea    40\n3     Park  Coffee     3\n4  Station  Coffee    22"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Coffee', 'Tea', 'Lassi'], 'cups': [1, 2, 2, 41, 18], 'stand_Market': [0, 0, 1, 0, 1], 'stand_Park': [1, 1, 0, 0, 0], 'stand_Station': [0, 0, 0, 1, 0]}, index=[0, 1, 2, 3, 4], columns=['item', 'cups', 'stand_Market', 'stand_Park', 'stand_Station'])",
   "show": "     item  cups  stand_Market  stand_Park  stand_Station\n0     Tea     1             0           1              0\n1     Tea     2             0           1              0\n2  Coffee     2             1           0              0\n3     Tea    41             0           0              1\n4   Lassi    18             1           0              0",
   "input": "encode(table, \"stand\")\n\ntable:\n     stand    item  cups\n0     Park     Tea     1\n1     Park     Tea     2\n2   Market  Coffee     2\n3  Station     Tea    41\n4   Market   Lassi    18"
  }
 ],
 "pdScale": [
  {
   "want": "DataFrame({'item': ['Lassi', 'Tea', 'Coffee'], 'cups': [0.0, 1.0, 0.6], 'price': [1.0, 0.0, 0.4]}, index=[0, 1, 2], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0   Lassi   0.0    1.0\n1     Tea   1.0    0.0\n2  Coffee   0.6    0.4",
   "input": "scale(table)\n\ntable:\n     item  cups  price\n0   Lassi     5     40\n1     Tea    10     15\n2  Coffee     8     25"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [1.0, 0.0], 'price': [0.0, 1.0]}, index=[0, 1], columns=['item', 'cups', 'price'])",
   "show": "     item  cups  price\n0     Tea   1.0    0.0\n1  Coffee   0.0    1.0",
   "input": "scale(table)\n\ntable:\n     item  cups  price\n0     Tea    40     15\n1  Coffee    30     25"
  },
  {
   "want": "DataFrame({'a': [0.0, 0.5, 1.0], 'b': [0.0, 0.0, 0.0]}, index=[0, 1, 2], columns=['a', 'b'])",
   "show": "     a    b\n0  0.0  0.0\n1  0.5  0.0\n2  1.0  0.0",
   "input": "scale(table)\n\ntable:\n   a  b\n0  1  5\n1  2  5\n2  3  5"
  },
  {
   "want": "DataFrame({'name': ['p', 'q', 'r'], 'x': [0.0, 1.0, 0.5]}, index=[0, 1, 2], columns=['name', 'x'])",
   "show": "  name    x\n0    p  0.0\n1    q  1.0\n2    r  0.5",
   "input": "scale(table)\n\ntable:\n  name   x\n0    p  10\n1    q  20\n2    r  15"
  },
  {
   "want": "DataFrame({'x': [0.0]}, index=[0], columns=['x'])",
   "show": "     x\n0  0.0",
   "input": "scale(table)\n\ntable:\n   x\n0  7"
  },
  {
   "want": "DataFrame({'x': [0.0, 1.0, 0.5], 'y': [1.0, 0.0, 0.5]}, index=[0, 1, 2], columns=['x', 'y'])",
   "show": "     x    y\n0  0.0  1.0\n1  1.0  0.0\n2  0.5  0.5",
   "input": "scale(table)\n\ntable:\n    x    y\n0   0  100\n1  10    0\n2   5   50"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Coffee'], 'cups': [0.0, 1.0]}, index=[0, 1], columns=['item', 'cups'])",
   "show": "     item  cups\n0     Tea   0.0\n1  Coffee   1.0",
   "input": "scale(table)\n\ntable:\n     item  cups\n0     Tea    -5\n1  Coffee     5"
  },
  {
   "want": "DataFrame({'a': [0.0, 1.0, 0.5], 'b': ['x', 'y', 'z'], 'c': [0.0, 1.0, 0.25]}, index=[0, 1, 2], columns=['a', 'b', 'c'])",
   "show": "     a  b     c\n0  0.0  x  0.00\n1  1.0  y  1.00\n2  0.5  z  0.25",
   "input": "scale(table)\n\ntable:\n   a  b  c\n0  1  x  4\n1  3  y  8\n2  2  z  5"
  }
 ],
 "pdPast": [
  {
   "want": "(DataFrame({'date': ['2026-06-01'], 'cups': [1]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2026-06-02', '2026-06-03'], 'cups': [2, 3]}, index=[2, 0], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2026-06-01     1\n\n         date  cups\n2  2026-06-02     2\n0  2026-06-03     3",
   "input": "split(table, \"2026-06-02\")\n\ntable:\n         date  cups\n0  2026-06-03     3\n1  2026-06-01     1\n2  2026-06-02     2"
  },
  {
   "want": "(DataFrame({'date': ['2026-06-01'], 'cups': [5]}, index=[0], columns=['date', 'cups']), DataFrame({'date': ['2026-07-01'], 'cups': [6]}, index=[1], columns=['date', 'cups']), )",
   "show": "         date  cups\n0  2026-06-01     5\n\n         date  cups\n1  2026-07-01     6",
   "input": "split(table, \"2026-06-15\")\n\ntable:\n         date  cups\n0  2026-06-01     5\n1  2026-07-01     6"
  },
  {
   "want": "(DataFrame({'date': ['2025-01-01'], 'cups': [2]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2026-12-31'], 'cups': [1]}, index=[0], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2025-01-01     2\n\n         date  cups\n0  2026-12-31     1",
   "input": "split(table, \"2026-01-01\")\n\ntable:\n         date  cups\n0  2026-12-31     1\n1  2025-01-01     2"
  },
  {
   "want": "(DataFrame({'date': ['2026-06-04'], 'cups': [2]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2026-06-05', '2026-06-05'], 'cups': [1, 3]}, index=[0, 2], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2026-06-04     2\n\n         date  cups\n0  2026-06-05     1\n2  2026-06-05     3",
   "input": "split(table, \"2026-06-05\")\n\ntable:\n         date  cups\n0  2026-06-05     1\n1  2026-06-04     2\n2  2026-06-05     3"
  },
  {
   "want": "(DataFrame({'date': ['2026-01-01', '2026-01-02'], 'cups': [2, 1]}, index=[1, 0], columns=['date', 'cups']), DataFrame({'date': ['2026-01-03', '2026-01-04'], 'cups': [3, 4]}, index=[3, 2], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2026-01-01     2\n0  2026-01-02     1\n\n         date  cups\n3  2026-01-03     3\n2  2026-01-04     4",
   "input": "split(table, \"2026-01-03\")\n\ntable:\n         date  cups\n0  2026-01-02     1\n1  2026-01-01     2\n2  2026-01-04     4\n3  2026-01-03     3"
  },
  {
   "want": "(DataFrame({'date': ['2026-06-09'], 'cups': [2]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2026-06-10'], 'cups': [1]}, index=[0], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2026-06-09     2\n\n         date  cups\n0  2026-06-10     1",
   "input": "split(table, \"2026-06-10\")\n\ntable:\n         date  cups\n0  2026-06-10     1\n1  2026-06-09     2"
  },
  {
   "want": "(DataFrame({'date': ['2024-02-28'], 'cups': [2]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2024-02-29', '2024-03-01'], 'cups': [1, 3]}, index=[0, 2], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2024-02-28     2\n\n         date  cups\n0  2024-02-29     1\n2  2024-03-01     3",
   "input": "split(table, \"2024-02-29\")\n\ntable:\n         date  cups\n0  2024-02-29     1\n1  2024-02-28     2\n2  2024-03-01     3"
  },
  {
   "want": "(DataFrame({'date': ['2026-06-01'], 'cups': [8]}, index=[1], columns=['date', 'cups']), DataFrame({'date': ['2026-06-02', '2026-06-03'], 'cups': [9, 7]}, index=[0, 2], columns=['date', 'cups']), )",
   "show": "         date  cups\n1  2026-06-01     8\n\n         date  cups\n0  2026-06-02     9\n2  2026-06-03     7",
   "input": "split(table, \"2026-06-02\")\n\ntable:\n         date  cups\n0  2026-06-02     9\n1  2026-06-01     8\n2  2026-06-03     7"
  }
 ],
 "pdOutliers": [
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [40, 42, 41, 39]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1    40\n1    2    42\n2    3    41\n3    4    39",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1    40\n1    2    42\n2    3    41\n3    4    39\n4    5   400"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [10, 11, 12]}, index=[0, 1, 2], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1    10\n1    2    11\n2    3    12",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1    10\n1    2    11\n2    3    12"
  },
  {
   "want": "DataFrame({'day': [2, 3, 4, 5], 'cups': [50, 51, 52, 53]}, index=[1, 2, 3, 4], columns=['day', 'cups'])",
   "show": "   day  cups\n1    2    50\n2    3    51\n3    4    52\n4    5    53",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1     1\n1    2    50\n2    3    51\n3    4    52\n4    5    53"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [5, 5, 5, 5]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1     5\n1    2     5\n2    3     5\n3    4     5",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1     5\n1    2     5\n2    3     5\n3    4     5\n4    5     6"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4, 5], 'cups': [0, 10, 20, 30, 40]}, index=[0, 1, 2, 3, 4], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1     0\n1    2    10\n2    3    20\n3    4    30\n4    5    40",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1     0\n1    2    10\n2    3    20\n3    4    30\n4    5    40\n5    6    95"
  },
  {
   "want": "DataFrame({'day': [1], 'cups': [7]}, index=[0], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1     7",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1     7"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [20, 22, 24, 26]}, index=[0, 1, 2, 3], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1    20\n1    2    22\n2    3    24\n3    4    26",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1    20\n1    2    22\n2    3    24\n3    4    26\n4    5    33"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4, 5], 'cups': [20, 22, 24, 26, 32]}, index=[0, 1, 2, 3, 4], columns=['day', 'cups'])",
   "show": "   day  cups\n0    1    20\n1    2    22\n2    3    24\n3    4    26\n4    5    32",
   "input": "usual(table)\n\ntable:\n   day  cups\n0    1    20\n1    2    22\n2    3    24\n3    4    26\n4    5    32"
  }
 ],
 "pdSmooth": [
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [10, 20, 30, 40], 'trend': [10.0, 15.0, 20.0, 30.0]}, index=[0, 1, 2, 3], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1    10   10.0\n1    2    20   15.0\n2    3    30   20.0\n3    4    40   30.0",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1    10\n1    2    20\n2    3    30\n3    4    40"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [6, 0, 6], 'trend': [6.0, 3.0, 3.0]}, index=[0, 1, 2], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1     6    6.0\n1    2     0    3.0\n2    3     6    3.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1     6\n1    2     0\n2    3     6"
  },
  {
   "want": "DataFrame({'day': [1], 'cups': [5], 'trend': [5.0]}, index=[0], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1     5    5.0",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1     5"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4, 5], 'cups': [1, 3, 5, 7, 9], 'trend': [1.0, 2.0, 4.0, 6.0, 8.0]}, index=[0, 1, 2, 3, 4], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1     1    1.0\n1    2     3    2.0\n2    3     5    4.0\n3    4     7    6.0\n4    5     9    8.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1     1\n1    2     3\n2    3     5\n3    4     7\n4    5     9"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [10, 0, 10, 0], 'trend': [10.0, 5.0, 6.666666666666667, 5.0]}, index=[0, 1, 2, 3], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups      trend\n0    1    10  10.000000\n1    2     0   5.000000\n2    3    10   6.666667\n3    4     0   5.000000",
   "input": "smooth(table, 4)\n\ntable:\n   day  cups\n0    1    10\n1    2     0\n2    3    10\n3    4     0"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'cups': [4, 8], 'trend': [4.0, 8.0]}, index=[0, 1], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1     4    4.0\n1    2     8    8.0",
   "input": "smooth(table, 1)\n\ntable:\n   day  cups\n0    1     4\n1    2     8"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4, 5], 'cups': [3, 3, 30, 3, 3], 'trend': [3.0, 3.0, 12.0, 12.0, 12.0]}, index=[0, 1, 2, 3, 4], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1     3    3.0\n1    2     3    3.0\n2    3    30   12.0\n3    4     3   12.0\n4    5     3   12.0",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1     3\n1    2     3\n2    3    30\n3    4     3\n4    5     3"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [100, 50, 0], 'trend': [100.0, 75.0, 25.0]}, index=[0, 1, 2], columns=['day', 'cups', 'trend'])",
   "show": "   day  cups  trend\n0    1   100  100.0\n1    2    50   75.0\n2    3     0   25.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1   100\n1    2    50\n2    3     0"
  }
 ],
 "pdAges": [
  {
   "want": "{'child': 1, 'teen': 1, 'adult': 1}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A    5\n1    B   15\n2    C   40"
  },
  {
   "want": "{'child': 0, 'teen': 0, 'adult': 2}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A   30\n1    B   31"
  },
  {
   "want": "{'child': 1, 'teen': 1, 'adult': 0}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A   12\n1    B   13"
  },
  {
   "want": "{'child': 0, 'teen': 1, 'adult': 1}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A   19\n1    B   20"
  },
  {
   "want": "{'child': 1, 'teen': 0, 'adult': 0}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A    0"
  },
  {
   "want": "{'child': 2, 'teen': 1, 'adult': 2}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A   12\n1    B   12\n2    C   19\n3    D   20\n4    E   99"
  },
  {
   "want": "{'child': 0, 'teen': 3, 'adult': 0}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A   14\n1    B   15\n2    C   16"
  },
  {
   "want": "{'child': 2, 'teen': 1, 'adult': 1}",
   "input": "ages(table)\n\ntable:\n  name  age\n0    A    2\n1    B   64\n2    C    3\n3    D   18"
  }
 ],
 "pdBack": [
  {
   "want": "['Tim']",
   "input": "returning(table)\n\ntable:\n  customer        date\n0      Tim  2026-06-01\n1      Ana  2026-06-01\n2      Tim  2026-06-02"
  },
  {
   "want": "[]",
   "input": "returning(table)\n\ntable:\n  customer        date\n0      Tim  2026-06-01\n1      Tim  2026-06-01"
  },
  {
   "want": "['Ana', 'Bo']",
   "input": "returning(table)\n\ntable:\n  customer        date\n0       Bo  2026-06-01\n1       Bo  2026-06-02\n2      Ana  2026-06-01\n3      Ana  2026-06-05"
  },
  {
   "want": "[]",
   "input": "returning(table)\n\ntable:\n  customer        date\n0      Leo  2026-06-01"
  },
  {
   "want": "['A', 'C']",
   "input": "returning(table)\n\ntable:\n  customer  date\n0        A     1\n1        A     1\n2        A     2\n3        B     3\n4        B     3\n5        C     1\n6        C     2"
  },
  {
   "want": "['Zoe']",
   "input": "returning(table)\n\ntable:\n  customer  date\n0      Zoe     1\n1      Zoe     2\n2      Zoe     3"
  },
  {
   "want": "[]",
   "input": "returning(table)\n\ntable:\n  customer  date\n0        X     1\n1        Y     1\n2        Z     1"
  },
  {
   "want": "['Lee', 'Max']",
   "input": "returning(table)\n\ntable:\n  customer  date\n0      Kim     1\n1      Lee     1\n2      Kim     1\n3      Lee     2\n4      Max     4\n5      Max     5"
  }
 ],
 "pdPrepare": [
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [10.0, 30.0, 20.0], 'stand_Market': [0, 1, 0], 'stand_Park': [1, 0, 1]}, index=[0, 1, 2], columns=['day', 'cups', 'stand_Market', 'stand_Park'])",
   "show": "   day  cups  stand_Market  stand_Park\n0    1  10.0             0           1\n1    2  30.0             1           0\n2    3  20.0             0           1",
   "input": "prepare(table)\n\ntable:\n   day   stand  cups\n0    1    Park  10.0\n1    1    Park  10.0\n2    2  Market  30.0\n3    3    Park   NaN"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'cups': [5, 6], 'stand_A': [1, 0], 'stand_B': [0, 1]}, index=[0, 1], columns=['day', 'cups', 'stand_A', 'stand_B'])",
   "show": "   day  cups  stand_A  stand_B\n0    1     5        1        0\n1    2     6        0        1",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    1     A     5\n1    2     B     6"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [6.0, 4.0, 8.0], 'stand_A': [1, 1, 1]}, index=[0, 1, 2], columns=['day', 'cups', 'stand_A'])",
   "show": "   day  cups  stand_A\n0    1   6.0        1\n1    2   4.0        1\n2    3   8.0        1",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    1     A   NaN\n1    2     A   4.0\n2    3     A   8.0\n3    3     A   8.0"
  },
  {
   "want": "DataFrame({'day': [1], 'cups': [7], 'stand_X': [1]}, index=[0], columns=['day', 'cups', 'stand_X'])",
   "show": "   day  cups  stand_X\n0    1     7        1",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    1     X     7"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3], 'cups': [1.0, 9.0, 5.0], 'stand_A': [1, 0, 0], 'stand_B': [0, 1, 1]}, index=[0, 1, 2], columns=['day', 'cups', 'stand_A', 'stand_B'])",
   "show": "   day  cups  stand_A  stand_B\n0    1   1.0        1        0\n1    2   9.0        0        1\n2    3   5.0        0        1",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    1     A   1.0\n1    1     A   1.0\n2    1     A   1.0\n3    2     B   9.0\n4    3     B   NaN"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4], 'cups': [40.0, 24.0, 20.0, 24.0], 'stand_Market': [0, 1, 0, 0], 'stand_Park': [0, 0, 1, 1], 'stand_Station': [1, 0, 0, 0]}, index=[0, 1, 2, 3], columns=['day', 'cups', 'stand_Market', 'stand_Park', 'stand_Station'])",
   "show": "   day  cups  stand_Market  stand_Park  stand_Station\n0    1  40.0             0           0              1\n1    2  24.0             1           0              0\n2    3  20.0             0           1              0\n3    4  24.0             0           1              0",
   "input": "prepare(table)\n\ntable:\n   day    stand  cups\n0    1  Station  40.0\n1    2   Market   NaN\n2    3     Park  20.0\n3    4     Park  24.0"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'cups': [3.0, 3.0], 'stand_A': [1, 0], 'stand_B': [0, 1]}, index=[0, 1], columns=['day', 'cups', 'stand_A', 'stand_B'])",
   "show": "   day  cups  stand_A  stand_B\n0    1   3.0        1        0\n1    2   3.0        0        1",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    1     A   NaN\n1    1     A   NaN\n2    2     B   3.0"
  },
  {
   "want": "DataFrame({'day': [2, 1, 3], 'cups': [5.0, 5.0, 5.0], 'stand_A': [0, 0, 1], 'stand_B': [0, 1, 0], 'stand_C': [1, 0, 0]}, index=[0, 1, 2], columns=['day', 'cups', 'stand_A', 'stand_B', 'stand_C'])",
   "show": "   day  cups  stand_A  stand_B  stand_C\n0    2   5.0        0        0        1\n1    1   5.0        0        1        0\n2    3   5.0        1        0        0",
   "input": "prepare(table)\n\ntable:\n   day stand  cups\n0    2     C   5.0\n1    1     B   5.0\n2    2     C   5.0\n3    3     A   NaN"
  }
 ]
};
