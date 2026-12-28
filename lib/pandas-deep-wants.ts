/** Made by `npm run wants -- pandas-deep` from the solutions in pandas-deep-tasks.ts. Don’t edit it by hand. */
import type { Want } from "./lab.ts";
export const wants: Record<string, Want[] | undefined> = {
 "pxAmount": [
  {
   "want": "Series([1250, 80, 45], index=[0, 1, 2])",
   "show": "0    1250\n1      80\n2      45",
   "input": "to_money(table)\n\ntable:\n      price\n0  Rs 1,250\n1        80\n2     Rs 45"
  },
  {
   "want": "Series([5, 15], index=[0, 1])",
   "show": "0     5\n1    15",
   "input": "to_money(table)\n\ntable:\n   price\n0   Rs 5\n1  Rs 15"
  },
  {
   "want": "Series([12500, 2000], index=[0, 1])",
   "show": "0    12500\n1     2000",
   "input": "to_money(table)\n\ntable:\n      price\n0    12,500\n1  Rs 2,000"
  },
  {
   "want": "Series([9.5, 10.0], index=[0, 1])",
   "show": "0     9.5\n1    10.0",
   "input": "to_money(table)\n\ntable:\n     price\n0  Rs 9.50\n1    Rs 10"
  },
  {
   "want": "Series([1000000, 1], index=[0, 1])",
   "show": "0    1000000\n1          1",
   "input": "to_money(table)\n\ntable:\n       price\n0  1,000,000\n1       Rs 1"
  },
  {
   "want": "Series([300], index=[0])",
   "show": "0    300",
   "input": "to_money(table)\n\ntable:\n    price\n0  Rs 300"
  },
  {
   "want": "Series([0, 7070, 33], index=[0, 1, 2])",
   "show": "0       0\n1    7070\n2      33",
   "input": "to_money(table)\n\ntable:\n      price\n0      Rs 0\n1  Rs 7,070\n2        33"
  },
  {
   "want": "Series([20, 40], index=[0, 1])",
   "show": "0    20\n1    40",
   "input": "to_money(table)\n\ntable:\n     price\n0   Rs 20 \n1   Rs  40"
  }
 ],
 "pxVolume": [
  {
   "want": "Series([250, 90], index=[0, 1])",
   "show": "0    250\n1     90",
   "input": "volume(table)\n\ntable:\n           item\n0  Lassi 250 ml\n1     Tea 90 ml"
  },
  {
   "want": "Series([1000.0, nan, 120.0], index=[0, 1, 2])",
   "show": "0    1000.0\n1       NaN\n2     120.0",
   "input": "volume(table)\n\ntable:\n            item\n0  Juice 1000 ml\n1         Samosa\n2     Tea 120 ml"
  },
  {
   "want": "Series([500], index=[0])",
   "show": "0    500",
   "input": "volume(table)\n\ntable:\n           item\n0  Water 500 ml"
  },
  {
   "want": "Series([80.0, 160.0, nan], index=[0, 1, 2])",
   "show": "0     80.0\n1    160.0\n2      NaN",
   "input": "volume(table)\n\ntable:\n          item\n0   Chai 80 ml\n1  Chai 160 ml\n2       Coffee"
  },
  {
   "want": "Series([330, 5], index=[0, 1])",
   "show": "0    330\n1      5",
   "input": "volume(table)\n\ntable:\n          item\n0  330 ml Soda\n1     Tea 5 ml"
  },
  {
   "want": "Series([7, 70, 700], index=[0, 1, 2])",
   "show": "0      7\n1     70\n2    700",
   "input": "volume(table)\n\ntable:\n           item\n0    Lassi 7 ml\n1   Lassi 70 ml\n2  Lassi 700 ml"
  },
  {
   "want": "Series([200, 60], index=[0, 1])",
   "show": "0    200\n1     60",
   "input": "volume(table)\n\ntable:\n                    item\n0  Milk 200 ml in 2 cups\n1              Tea 60 ml"
  },
  {
   "want": "Series([nan, 45.0], index=[0, 1])",
   "show": "0     NaN\n1    45.0",
   "input": "volume(table)\n\ntable:\n        item\n0        Bun\n1  Tea 45 ml"
  }
 ],
 "pxNewest": [
  {
   "want": "DataFrame({'parcel': [1, 2], 'time': ['12:00', '09:30'], 'state': ['arrived', 'sent']}, index=[2, 1], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time    state\n2       1  12:00  arrived\n1       2  09:30     sent",
   "input": "latest(table)\n\ntable:\n   parcel   time    state\n0       1  09:00     sent\n1       2  09:30     sent\n2       1  12:00  arrived"
  },
  {
   "want": "DataFrame({'parcel': [7], 'time': ['15:00'], 'state': ['arrived']}, index=[0], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time    state\n0       7  15:00  arrived",
   "input": "latest(table)\n\ntable:\n   parcel   time       state\n0       7  15:00     arrived\n1       7  08:00        sent\n2       7  11:00  on the way"
  },
  {
   "want": "DataFrame({'parcel': [3], 'time': ['10:00'], 'state': ['sent']}, index=[0], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time state\n0       3  10:00  sent",
   "input": "latest(table)\n\ntable:\n   parcel   time state\n0       3  10:00  sent"
  },
  {
   "want": "DataFrame({'parcel': [4, 5], 'time': ['11:00', '10:00'], 'state': ['sent', 'sent']}, index=[1, 0], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time state\n1       4  11:00  sent\n0       5  10:00  sent",
   "input": "latest(table)\n\ntable:\n   parcel   time   state\n0       5  10:00    sent\n1       4  11:00    sent\n2       5  09:00  packed"
  },
  {
   "want": "DataFrame({'parcel': [1, 2], 'time': ['18:00', '16:00'], 'state': ['arrived', 'found']}, index=[3, 2], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time    state\n3       1  18:00  arrived\n2       2  16:00    found",
   "input": "latest(table)\n\ntable:\n   parcel   time    state\n0       2  14:00     lost\n1       1  13:00     sent\n2       2  16:00    found\n3       1  18:00  arrived"
  },
  {
   "want": "DataFrame({'parcel': [8, 9], 'time': ['07:00', '07:00'], 'state': ['sent', 'sent']}, index=[1, 0], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time state\n1       8  07:00  sent\n0       9  07:00  sent",
   "input": "latest(table)\n\ntable:\n   parcel   time state\n0       9  07:00  sent\n1       8  07:00  sent"
  },
  {
   "want": "DataFrame({'parcel': [1, 2], 'time': ['20:00', '08:30'], 'state': ['arrived', 'sent']}, index=[0, 2], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time    state\n0       1  20:00  arrived\n2       2  08:30     sent",
   "input": "latest(table)\n\ntable:\n   parcel   time    state\n0       1  20:00  arrived\n1       1  08:00     sent\n2       2  08:30     sent\n3       2  08:10   packed"
  },
  {
   "want": "DataFrame({'parcel': [6], 'time': ['12:30'], 'state': ['sent']}, index=[1], columns=['parcel', 'time', 'state'])",
   "show": "   parcel   time state\n1       6  12:30  sent",
   "input": "latest(table)\n\ntable:\n   parcel   time state\n0       6  12:00  sent\n1       6  12:30  sent"
  }
 ],
 "pxOrdered": [
  {
   "want": "DataFrame({'cup': [2, 3, 1], 'size': ['small', 'medium', 'large']}, index=[1, 2, 0], columns=['cup', 'size'])",
   "show": "   cup    size\n1    2   small\n2    3  medium\n0    1   large",
   "input": "by_size(table, [\"small\", \"medium\", \"large\"])\n\ntable:\n   cup    size\n0    1   large\n1    2   small\n2    3  medium"
  },
  {
   "want": "DataFrame({'cup': [1, 3, 2], 'size': ['small', 'small', 'large']}, index=[0, 2, 1], columns=['cup', 'size'])",
   "show": "   cup   size\n0    1  small\n2    3  small\n1    2  large",
   "input": "by_size(table, [\"small\", \"medium\", \"large\"])\n\ntable:\n   cup   size\n0    1  small\n1    2  large\n2    3  small"
  },
  {
   "want": "DataFrame({'cup': [5], 'size': ['medium']}, index=[0], columns=['cup', 'size'])",
   "show": "   cup    size\n0    5  medium",
   "input": "by_size(table, [\"small\", \"medium\", \"large\"])\n\ntable:\n   cup    size\n0    5  medium"
  },
  {
   "want": "DataFrame({'cup': [3, 2, 4, 1], 'size': ['S', 'M', 'L', 'XL']}, index=[2, 1, 3, 0], columns=['cup', 'size'])",
   "show": "   cup size\n2    3    S\n1    2    M\n3    4    L\n0    1   XL",
   "input": "by_size(table, [\"S\", \"M\", \"L\", \"XL\"])\n\ntable:\n   cup size\n0    1   XL\n1    2    M\n2    3    S\n3    4    L"
  },
  {
   "want": "DataFrame({'cup': [2, 4, 1, 3], 'size': ['low', 'low', 'high', 'high']}, index=[1, 3, 0, 2], columns=['cup', 'size'])",
   "show": "   cup  size\n1    2   low\n3    4   low\n0    1  high\n2    3  high",
   "input": "by_size(table, [\"low\", \"high\"])\n\ntable:\n   cup  size\n0    1  high\n1    2   low\n2    3  high\n3    4   low"
  },
  {
   "want": "DataFrame({'cup': [1, 2, 3], 'size': ['medium', 'medium', 'large']}, index=[0, 1, 2], columns=['cup', 'size'])",
   "show": "   cup    size\n0    1  medium\n1    2  medium\n2    3   large",
   "input": "by_size(table, [\"small\", \"medium\", \"large\"])\n\ntable:\n   cup    size\n0    1  medium\n1    2  medium\n2    3   large"
  },
  {
   "want": "DataFrame({'cup': [1, 3, 2], 'size': ['cold', 'warm', 'hot']}, index=[0, 2, 1], columns=['cup', 'size'])",
   "show": "   cup  size\n0    1  cold\n2    3  warm\n1    2   hot",
   "input": "by_size(table, [\"cold\", \"warm\", \"hot\"])\n\ntable:\n   cup  size\n0    1  cold\n1    2   hot\n2    3  warm"
  },
  {
   "want": "DataFrame({'cup': [3, 2, 1], 'size': ['large', 'medium', 'small']}, index=[2, 1, 0], columns=['cup', 'size'])",
   "show": "   cup    size\n2    3   large\n1    2  medium\n0    1   small",
   "input": "by_size(table, [\"large\", \"medium\", \"small\"])\n\ntable:\n   cup    size\n0    1   small\n1    2  medium\n2    3   large"
  }
 ],
 "pxPhones": [
  {
   "want": "Series(['9876543210', '9876543210'], index=[0, 1])",
   "show": "0    9876543210\n1    9876543210",
   "input": "phones(table)\n\ntable:\n             phone\n0  +91 98765-43210\n1     098765 43210"
  },
  {
   "want": "Series(['9876543210', '9123456789'], index=[0, 1])",
   "show": "0    9876543210\n1    9123456789",
   "input": "phones(table)\n\ntable:\n              phone\n0       98765 43210\n1  (91) 91234 56789"
  },
  {
   "want": "Series(['9000000001'], index=[0])",
   "show": "0    9000000001",
   "input": "phones(table)\n\ntable:\n             phone\n0  +91-90000-00001"
  },
  {
   "want": "Series(['9876543210', '8888877777'], index=[0, 1])",
   "show": "0    9876543210\n1    8888877777",
   "input": "phones(table)\n\ntable:\n                   phone\n0  0 9 8 7 6 5 4 3 2 1 0\n1        +91 88888 77777"
  },
  {
   "want": "Series(['7012345678', '7012345678'], index=[0, 1])",
   "show": "0    7012345678\n1    7012345678",
   "input": "phones(table)\n\ntable:\n            phone\n0  91 70123 45678\n1     70123-45678"
  },
  {
   "want": "Series(['9999988888', '9999988888'], index=[0, 1])",
   "show": "0    9999988888\n1    9999988888",
   "input": "phones(table)\n\ntable:\n             phone\n0  +91.99999.88888\n1  +91/99999/88888"
  },
  {
   "want": "Series(['8123456780'], index=[0])",
   "show": "0    8123456780",
   "input": "phones(table)\n\ntable:\n              phone\n0  0091 81234 56780"
  },
  {
   "want": "Series(['9654321098', '9654321098'], index=[0, 1])",
   "show": "0    9654321098\n1    9654321098",
   "input": "phones(table)\n\ntable:\n                phone\n0     tel 96543 21098\n1  96543 21098 (home)"
  }
 ],
 "pxGood": [
  {
   "want": "(DataFrame({'day': ['Mon', 'Wed'], 'cups': [40.0, 36.0]}, index=[0, 2], columns=['day', 'cups']), 1, )",
   "show": "   day  cups\n0  Mon  40.0\n2  Wed  36.0\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day   cups\n0  Mon     40\n1  Tue  forty\n2  Wed     36"
  },
  {
   "want": "(DataFrame({'day': ['Mon'], 'cups': [12.0]}, index=[0], columns=['day', 'cups']), 2, )",
   "show": "   day  cups\n0  Mon  12.0\n\n2",
   "input": "sort_out(table)\n\ntable:\n   day cups\n0  Mon   12\n1  Tue    ?\n2  Wed   -5"
  },
  {
   "want": "(DataFrame({'day': [], 'cups': []}, index=[], columns=['day', 'cups']), 1, )",
   "show": "An empty table with the columns day, cups\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day  cups\n0  Mon  none"
  },
  {
   "want": "(DataFrame({'day': ['Mon', 'Wed'], 'cups': [0.0, 7.0]}, index=[0, 2], columns=['day', 'cups']), 1, )",
   "show": "   day  cups\n0  Mon   0.0\n2  Wed   7.0\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day cups\n0  Mon    0\n1  Tue    x\n2  Wed    7"
  },
  {
   "want": "(DataFrame({'day': ['Mon', 'Tue', 'Thu'], 'cups': [1.0, 2.0, 4.0]}, index=[0, 1, 3], columns=['day', 'cups']), 1, )",
   "show": "   day  cups\n0  Mon   1.0\n1  Tue   2.0\n3  Thu   4.0\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day   cups\n0  Mon      1\n1  Tue      2\n2  Wed  three\n3  Thu      4"
  },
  {
   "want": "(DataFrame({'day': [], 'cups': []}, index=[], columns=['day', 'cups']), 3, )",
   "show": "An empty table with the columns day, cups\n\n3",
   "input": "sort_out(table)\n\ntable:\n   day cups\n0  Mon   -1\n1  Tue   -2\n2  Wed    a"
  },
  {
   "want": "(DataFrame({'day': ['Mon', 'Wed'], 'cups': [30.0, 0.0]}, index=[0, 2], columns=['day', 'cups']), 1, )",
   "show": "   day  cups\n0  Mon  30.0\n2  Wed   0.0\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day cups\n0  Mon   30\n1  Tue    O\n2  Wed    0"
  },
  {
   "want": "(DataFrame({'day': ['Mon'], 'cups': [8.5]}, index=[0], columns=['day', 'cups']), 1, )",
   "show": "   day  cups\n0  Mon   8.5\n\n1",
   "input": "sort_out(table)\n\ntable:\n   day    cups\n0  Mon     8.5\n1  Tue  9 cups"
  }
 ],
 "pxSafe": [
  {
   "want": "DataFrame({'order': [1, 2, 3], 'customer': ['C1', 'C2', 'C1'], 'area': ['Hill', 'Lake', 'Hill']}, index=[0, 1, 2], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C1  Hill\n1      2       C2  Lake\n2      3       C1  Hill",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C1\n1      2       C2\n2      3       C1\n\ncustomers:\n  customer  area  since\n0       C1  Lake   2025\n1       C1  Hill   2026\n2       C2  Lake   2025"
  },
  {
   "want": "DataFrame({'order': [1, 2], 'customer': ['C1', 'C9'], 'area': ['Lake', nan]}, index=[0, 1], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C1  Lake\n1      2       C9   NaN",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C1\n1      2       C9\n\ncustomers:\n  customer  area  since\n0       C1  Lake   2025"
  },
  {
   "want": "DataFrame({'order': [5], 'customer': ['C3'], 'area': ['Hill']}, index=[0], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      5       C3  Hill",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      5       C3\n\ncustomers:\n  customer  area  since\n0       C3  Hill   2026\n1       C3  Lake   2024\n2       C3  Port   2025"
  },
  {
   "want": "DataFrame({'order': [1, 2], 'customer': ['C2', 'C2'], 'area': ['Port', 'Port']}, index=[0, 1], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C2  Port\n1      2       C2  Port",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C2\n1      2       C2\n\ncustomers:\n  customer  area  since\n0       C2  Port   2025\n1       C1  Hill   2025"
  },
  {
   "want": "DataFrame({'order': [1, 2, 3], 'customer': ['C1', 'C2', 'C3'], 'area': [nan, 'Lake', nan]}, index=[0, 1, 2], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C1   NaN\n1      2       C2  Lake\n2      3       C3   NaN",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C1\n1      2       C2\n2      3       C3\n\ncustomers:\n  customer  area  since\n0       C2  Hill   2025\n1       C2  Lake   2026"
  },
  {
   "want": "DataFrame({'order': [8, 9], 'customer': ['C4', 'C4'], 'area': ['Lake', 'Lake']}, index=[0, 1], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      8       C4  Lake\n1      9       C4  Lake",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      8       C4\n1      9       C4\n\ncustomers:\n  customer  area  since\n0       C4  Lake   2026\n1       C4  Port   2025"
  },
  {
   "want": "DataFrame({'order': [1], 'customer': ['C1'], 'area': ['Hill']}, index=[0], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C1  Hill",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C1\n\ncustomers:\n  customer  area  since\n0       C1  Hill   2023\n1       C1  Lake   2022"
  },
  {
   "want": "DataFrame({'order': [1, 2, 3], 'customer': ['C5', 'C6', 'C7'], 'area': ['Hill', 'Hill', 'Hill']}, index=[0, 1, 2], columns=['order', 'customer', 'area'])",
   "show": "   order customer  area\n0      1       C5  Hill\n1      2       C6  Hill\n2      3       C7  Hill",
   "input": "with_area(orders, customers)\n\norders:\n   order customer\n0      1       C5\n1      2       C6\n2      3       C7\n\ncustomers:\n  customer  area  since\n0       C5  Hill   2025\n1       C6  Hill   2025\n2       C7  Lake   2025\n3       C7  Hill   2026"
  }
 ],
 "pxNever": [
  {
   "want": "DataFrame({'customer': ['C2'], 'name': ['Bela']}, index=[2], columns=['customer', 'name'])",
   "show": "  customer  name\n2       C2  Bela",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C1  Anil\n1       C2  Bela\n2       C3   Dev\n\norders:\n   order customer\n0      1       C1\n1      2       C1\n2      3       C3"
  },
  {
   "want": "DataFrame({'customer': ['C1', 'C2'], 'name': ['Anil', 'Bela']}, index=[0, 1], columns=['customer', 'name'])",
   "show": "  customer  name\n0       C1  Anil\n1       C2  Bela",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C1  Anil\n1       C2  Bela\n\norders:\n   order customer\n0      1       C7"
  },
  {
   "want": "DataFrame({'customer': [], 'name': []}, index=[], columns=['customer', 'name'])",
   "show": "An empty table with the columns customer, name",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C1  Anil\n\norders:\n   order customer\n0      1       C1"
  },
  {
   "want": "DataFrame({'customer': ['C4', 'C6'], 'name': ['Esha', 'Gauri']}, index=[0, 4], columns=['customer', 'name'])",
   "show": "  customer   name\n0       C4   Esha\n4       C6  Gauri",
   "input": "never(customers, orders)\n\ncustomers:\n  customer   name\n0       C4   Esha\n1       C5  Farid\n2       C6  Gauri\n\norders:\n   order customer\n0      9       C5\n1      8       C5\n2      7       C5"
  },
  {
   "want": "DataFrame({'customer': ['C1', 'C3'], 'name': ['Anil', 'Dev']}, index=[0, 2], columns=['customer', 'name'])",
   "show": "  customer  name\n0       C1  Anil\n2       C3   Dev",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C1  Anil\n1       C2  Bela\n2       C3   Dev\n3       C4  Esha\n\norders:\n   order customer\n0      1       C2\n1      2       C4"
  },
  {
   "want": "DataFrame({'customer': ['C9'], 'name': ['Hema']}, index=[0], columns=['customer', 'name'])",
   "show": "  customer  name\n0       C9  Hema",
   "input": "never(customers, orders)\n\ncustomers:\n  customer   name\n0       C9   Hema\n1       C8  Imran\n\norders:\n   order customer\n0      1       C8\n1      2      C10"
  },
  {
   "want": "DataFrame({'customer': ['C1'], 'name': ['Anil']}, index=[0], columns=['customer', 'name'])",
   "show": "  customer  name\n0       C1  Anil",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C1  Anil\n1       C2  Bela\n2       C3   Dev\n\norders:\n   order customer\n0      1       C3\n1      2       C2"
  },
  {
   "want": "DataFrame({'customer': ['C2', 'C1'], 'name': ['Bela', 'Anil']}, index=[0, 1], columns=['customer', 'name'])",
   "show": "  customer  name\n0       C2  Bela\n1       C1  Anil",
   "input": "never(customers, orders)\n\ncustomers:\n  customer  name\n0       C2  Bela\n1       C1  Anil\n\norders:\n   order customer\n0      5       C3\n1      6       C4"
  }
 ],
 "pxRota": [
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Market'], 'shift': ['early', 'late', 'early'], 'cups': [20, 31, 44], 'helper': ['Asha', 'Ravi', 'Meera']}, index=[0, 1, 2], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "    stand  shift  cups helper\n0    Park  early    20   Asha\n1    Park   late    31   Ravi\n2  Market  early    44  Meera",
   "input": "who(sold, rota)\n\nsold:\n    stand  shift  cups\n0    Park  early    20\n1    Park   late    31\n2  Market  early    44\n\nrota:\n    place  shift helper\n0    Park  early   Asha\n1    Park   late   Ravi\n2  Market  early  Meera"
  },
  {
   "want": "DataFrame({'stand': ['Park'], 'shift': ['early'], 'cups': [12], 'helper': [nan]}, index=[0], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "  stand  shift  cups helper\n0  Park  early    12    NaN",
   "input": "who(sold, rota)\n\nsold:\n  stand  shift  cups\n0  Park  early    12\n\nrota:\n  place shift helper\n0  Park  late   Ravi"
  },
  {
   "want": "DataFrame({'stand': ['Market', 'Market'], 'shift': ['late', 'early'], 'cups': [9, 8], 'helper': ['Meera', 'Asha']}, index=[0, 1], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "    stand  shift  cups helper\n0  Market   late     9  Meera\n1  Market  early     8   Asha",
   "input": "who(sold, rota)\n\nsold:\n    stand  shift  cups\n0  Market   late     9\n1  Market  early     8\n\nrota:\n    place  shift helper\n0  Market  early   Asha\n1  Market   late  Meera"
  },
  {
   "want": "DataFrame({'stand': ['Harbor', 'Park'], 'shift': ['early', 'early'], 'cups': [5, 6], 'helper': [nan, 'Ravi']}, index=[0, 1], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "    stand  shift  cups helper\n0  Harbor  early     5    NaN\n1    Park  early     6   Ravi",
   "input": "who(sold, rota)\n\nsold:\n    stand  shift  cups\n0  Harbor  early     5\n1    Park  early     6\n\nrota:\n  place  shift helper\n0  Park  early   Ravi"
  },
  {
   "want": "DataFrame({'stand': ['Park', 'Park'], 'shift': ['late', 'late'], 'cups': [1, 2], 'helper': ['Ravi', 'Ravi']}, index=[0, 1], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "  stand shift  cups helper\n0  Park  late     1   Ravi\n1  Park  late     2   Ravi",
   "input": "who(sold, rota)\n\nsold:\n  stand shift  cups\n0  Park  late     1\n1  Park  late     2\n\nrota:\n  place  shift helper\n0  Park  early   Asha\n1  Park   late   Ravi"
  },
  {
   "want": "DataFrame({'stand': ['Station', 'Station'], 'shift': ['early', 'late'], 'cups': [70, 55], 'helper': ['Ravi', 'Ravi']}, index=[0, 1], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "     stand  shift  cups helper\n0  Station  early    70   Ravi\n1  Station   late    55   Ravi",
   "input": "who(sold, rota)\n\nsold:\n     stand  shift  cups\n0  Station  early    70\n1  Station   late    55\n\nrota:\n     place  shift helper\n0  Station  early   Ravi\n1  Station   late   Ravi"
  },
  {
   "want": "DataFrame({'stand': ['Market'], 'shift': ['early'], 'cups': [3], 'helper': ['Meera']}, index=[0], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "    stand  shift  cups helper\n0  Market  early     3  Meera",
   "input": "who(sold, rota)\n\nsold:\n    stand  shift  cups\n0  Market  early     3\n\nrota:\n    place  shift helper\n0  Market  early  Meera\n1    Park  early   Asha"
  },
  {
   "want": "DataFrame({'stand': ['A', 'B', 'A'], 'shift': ['x', 'y', 'y'], 'cups': [1, 2, 3], 'helper': ['Meera', 'Ravi', 'Asha']}, index=[0, 1, 2], columns=['stand', 'shift', 'cups', 'helper'])",
   "show": "  stand shift  cups helper\n0     A     x     1  Meera\n1     B     y     2   Ravi\n2     A     y     3   Asha",
   "input": "who(sold, rota)\n\nsold:\n  stand shift  cups\n0     A     x     1\n1     B     y     2\n2     A     y     3\n\nrota:\n  place shift helper\n0     A     y   Asha\n1     B     y   Ravi\n2     A     x  Meera"
  }
 ],
 "pxPriceThen": [
  {
   "want": "DataFrame({'day': [1, 5], 'item': ['Tea', 'Tea'], 'cups': [10, 10], 'revenue': [150, 180]}, index=[0, 1], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day item  cups  revenue\n0    1  Tea    10      150\n1    5  Tea    10      180",
   "input": "revenue(sales, prices)\n\nsales:\n   day item  cups\n0    1  Tea    10\n1    5  Tea    10\n\nprices:\n   day item  price\n0    1  Tea     15\n1    4  Tea     18"
  },
  {
   "want": "DataFrame({'day': [2, 2], 'item': ['Tea', 'Coffee'], 'cups': [3, 4], 'revenue': [45, 100]}, index=[0, 1], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day    item  cups  revenue\n0    2     Tea     3       45\n1    2  Coffee     4      100",
   "input": "revenue(sales, prices)\n\nsales:\n   day    item  cups\n0    2     Tea     3\n1    2  Coffee     4\n\nprices:\n   day    item  price\n0    1     Tea     15\n1    2  Coffee     25"
  },
  {
   "want": "DataFrame({'day': [9], 'item': ['Tea'], 'cups': [1], 'revenue': [20]}, index=[0], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day item  cups  revenue\n0    9  Tea     1       20",
   "input": "revenue(sales, prices)\n\nsales:\n   day item  cups\n0    9  Tea     1\n\nprices:\n   day item  price\n0    1  Tea     15\n1    9  Tea     20"
  },
  {
   "want": "DataFrame({'day': [3, 7], 'item': ['Tea', 'Coffee'], 'cups': [5, 2], 'revenue': [75, 50]}, index=[0, 1], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day    item  cups  revenue\n0    3     Tea     5       75\n1    7  Coffee     2       50",
   "input": "revenue(sales, prices)\n\nsales:\n   day    item  cups\n0    7  Coffee     2\n1    3     Tea     5\n\nprices:\n   day    item  price\n0    1     Tea     15\n1    1  Coffee     25\n2    6     Tea     16"
  },
  {
   "want": "DataFrame({'day': [1], 'item': ['Tea'], 'cups': [8], 'revenue': [nan]}, index=[0], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day item  cups  revenue\n0    1  Tea     8      NaN",
   "input": "revenue(sales, prices)\n\nsales:\n   day item  cups\n0    1  Tea     8\n\nprices:\n   day item  price\n0    2  Tea     15"
  },
  {
   "want": "DataFrame({'day': [4, 8, 12], 'item': ['Tea', 'Tea', 'Tea'], 'cups': [6, 6, 6], 'revenue': [60, 120, 180]}, index=[0, 1, 2], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day item  cups  revenue\n0    4  Tea     6       60\n1    8  Tea     6      120\n2   12  Tea     6      180",
   "input": "revenue(sales, prices)\n\nsales:\n   day item  cups\n0    4  Tea     6\n1    8  Tea     6\n2   12  Tea     6\n\nprices:\n   day item  price\n0   10  Tea     30\n1    1  Tea     10\n2    5  Tea     20"
  },
  {
   "want": "DataFrame({'day': [3, 3], 'item': ['Tea', 'Lassi'], 'cups': [2, 2], 'revenue': [30, 80]}, index=[0, 1], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day   item  cups  revenue\n0    3    Tea     2       30\n1    3  Lassi     2       80",
   "input": "revenue(sales, prices)\n\nsales:\n   day   item  cups\n0    3    Tea     2\n1    3  Lassi     2\n\nprices:\n   day   item  price\n0    1  Lassi     40\n1    2    Tea     15"
  },
  {
   "want": "DataFrame({'day': [2, 6], 'item': ['Coffee', 'Coffee'], 'cups': [10, 10], 'revenue': [200, 250]}, index=[0, 1], columns=['day', 'item', 'cups', 'revenue'])",
   "show": "   day    item  cups  revenue\n0    2  Coffee    10      200\n1    6  Coffee    10      250",
   "input": "revenue(sales, prices)\n\nsales:\n   day    item  cups\n0    6  Coffee    10\n1    2  Coffee    10\n\nprices:\n   day    item  price\n0    1  Coffee     20\n1    5  Coffee     25\n2    7  Coffee     30"
  }
 ],
 "pxFan": [
  {
   "want": "4",
   "input": "rows_after(left, right, \"id\")\n\nleft:\n   id  a\n0   1  x\n1   2  y\n2   2  z\n\nright:\n   id  b\n0   2  p\n1   2  q\n2   3  r"
  },
  {
   "want": "2",
   "input": "rows_after(left, right, \"id\")\n\nleft:\n   id  a\n0   1  x\n1   2  y\n\nright:\n   id  b\n0   1  p\n1   2  q"
  },
  {
   "want": "0",
   "input": "rows_after(left, right, \"id\")\n\nleft:\n   id  a\n0   1  x\n\nright:\n   id  b\n0   2  p"
  },
  {
   "want": "7",
   "input": "rows_after(left, right, \"k\")\n\nleft:\n   k  a\n0  A  1\n1  A  2\n2  B  3\n\nright:\n   k  b\n0  A  5\n1  A  6\n2  A  7\n3  B  8"
  },
  {
   "want": "9",
   "input": "rows_after(left, right, \"id\")\n\nleft:\n   id  a\n0   5  x\n1   5  y\n2   5  z\n\nright:\n   id  b\n0   5  p\n1   5  q\n2   5  r"
  },
  {
   "want": "2",
   "input": "rows_after(left, right, \"k\")\n\nleft:\n   k  a\n0  A  1\n1  B  2\n2  C  3\n\nright:\n   k  b\n0  C  5\n1  C  6"
  },
  {
   "want": "3",
   "input": "rows_after(left, right, \"id\")\n\nleft:\n   id  a\n0   7  x\n1   8  y\n\nright:\n   id  b\n0   8  p\n1   9  q\n2   8  r\n3   8  s"
  },
  {
   "want": "2",
   "input": "rows_after(left, right, \"k\")\n\nleft:\n   k  a\n0  Z  1\n\nright:\n   k  b\n0  Z  5\n1  Z  6\n2  Y  7\n3  Y  8"
  }
 ],
 "pxParse": [
  {
   "want": "Series([Timestamp('2026-09-03 00:00:00'), Timestamp('2026-09-04 00:00:00')], index=[0, 1])",
   "show": "0   2026-09-03\n1   2026-09-04",
   "input": "read_days(table)\n\ntable:\n          day\n0  03/09/2026\n1  04/09/2026"
  },
  {
   "want": "Series([Timestamp('2026-12-01 00:00:00')], index=[0])",
   "show": "0   2026-12-01",
   "input": "read_days(table)\n\ntable:\n          day\n0  01/12/2026"
  },
  {
   "want": "Series([Timestamp('2026-06-05 00:00:00'), Timestamp('2026-05-06 00:00:00')], index=[0, 1])",
   "show": "0   2026-06-05\n1   2026-05-06",
   "input": "read_days(table)\n\ntable:\n          day\n0  05/06/2026\n1  06/05/2026"
  },
  {
   "want": "Series([Timestamp('2025-10-11 00:00:00'), Timestamp('2025-11-10 00:00:00')], index=[0, 1])",
   "show": "0   2025-10-11\n1   2025-11-10",
   "input": "read_days(table)\n\ntable:\n          day\n0  11/10/2025\n1  10/11/2025"
  },
  {
   "want": "Series([Timestamp('2024-08-09 00:00:00')], index=[0])",
   "show": "0   2024-08-09",
   "input": "read_days(table)\n\ntable:\n          day\n0  09/08/2024"
  },
  {
   "want": "Series([Timestamp('2026-01-02 00:00:00'), Timestamp('2026-02-01 00:00:00'), Timestamp('2026-12-12 00:00:00')], index=[0, 1, 2])",
   "show": "0   2026-01-02\n1   2026-02-01\n2   2026-12-12",
   "input": "read_days(table)\n\ntable:\n          day\n0  02/01/2026\n1  01/02/2026\n2  12/12/2026"
  },
  {
   "want": "Series([Timestamp('2026-07-07 00:00:00')], index=[0])",
   "show": "0   2026-07-07",
   "input": "read_days(table)\n\ntable:\n          day\n0  07/07/2026"
  },
  {
   "want": "Series([Timestamp('2026-03-08 00:00:00'), Timestamp('2026-04-12 00:00:00')], index=[0, 1])",
   "show": "0   2026-03-08\n1   2026-04-12",
   "input": "read_days(table)\n\ntable:\n          day\n0  08/03/2026\n1  12/04/2026"
  }
 ],
 "pxTown": [
  {
   "want": "Series([1, 9], index=[0, 1])",
   "show": "0    1\n1    9",
   "input": "local_hour(table, \"+05:30\")\n\ntable:\n               time\n0  2026-09-01 20:15\n1  2026-09-01 03:40"
  },
  {
   "want": "Series([5], index=[0])",
   "show": "0    5",
   "input": "local_hour(table, \"+05:30\")\n\ntable:\n               time\n0  2026-09-01 23:50"
  },
  {
   "want": "Series([6, 22], index=[0, 1])",
   "show": "0     6\n1    22",
   "input": "local_hour(table, \"-04:00\")\n\ntable:\n               time\n0  2026-09-01 10:00\n1  2026-09-01 02:00"
  },
  {
   "want": "Series([9], index=[0])",
   "show": "0    9",
   "input": "local_hour(table, \"+09:00\")\n\ntable:\n               time\n0  2026-01-01 00:00"
  },
  {
   "want": "Series([23, 0], index=[0, 1])",
   "show": "0    23\n1     0",
   "input": "local_hour(table, \"+05:30\")\n\ntable:\n               time\n0  2026-05-05 18:29\n1  2026-05-05 18:30"
  },
  {
   "want": "Series([13, 13], index=[0, 1])",
   "show": "0    13\n1    13",
   "input": "local_hour(table, \"+01:00\")\n\ntable:\n               time\n0  2026-09-01 12:00\n1  2026-09-02 12:00"
  },
  {
   "want": "Series([23], index=[0])",
   "show": "0    23",
   "input": "local_hour(table, \"-05:00\")\n\ntable:\n               time\n0  2026-03-03 04:59"
  },
  {
   "want": "Series([5, 20], index=[0, 1])",
   "show": "0     5\n1    20",
   "input": "local_hour(table, \"+05:45\")\n\ntable:\n               time\n0  2026-12-31 23:59\n1  2026-12-31 15:00"
  }
 ],
 "pxQuiet": [
  {
   "want": "2",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-01    40\n1  2026-09-04    30"
  },
  {
   "want": "0",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-01    40\n1  2026-09-02    30"
  },
  {
   "want": "3",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-28     5\n1  2026-10-02     8"
  },
  {
   "want": "1",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-01     4\n1  2026-09-01     6\n2  2026-09-03     1"
  },
  {
   "want": "4",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-10     3\n1  2026-09-05     2"
  },
  {
   "want": "0",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-01     7"
  },
  {
   "want": "2",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-02-27     1\n1  2026-03-02     1"
  },
  {
   "want": "3",
   "input": "quiet_days(table)\n\ntable:\n         date  cups\n0  2026-09-01     2\n1  2026-09-03     2\n2  2026-09-06     2"
  }
 ],
 "pxMoving": [
  {
   "want": "Series([10.0, 15.0, 20.0, 30.0], index=[0, 1, 2, 3])",
   "show": "0    10.0\n1    15.0\n2    20.0\n3    30.0",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1    10\n1    2    20\n2    3    30\n3    4    40"
  },
  {
   "want": "Series([5.0, 6.0, 8.0], index=[0, 1, 2])",
   "show": "0    5.0\n1    6.0\n2    8.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1     5\n1    2     7\n2    3     9"
  },
  {
   "want": "Series([10.0, 5.0, 10.0, 10.0, 20.0], index=[0, 1, 2, 3, 4])",
   "show": "0    10.0\n1     5.0\n2    10.0\n3    10.0\n4    20.0",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1    10\n1    2     0\n2    3    20\n3    4    10\n4    5    30"
  },
  {
   "want": "Series([8.0], index=[0])",
   "show": "0    8.0",
   "input": "smooth(table, 7)\n\ntable:\n   day  cups\n0    1     8"
  },
  {
   "want": "Series([1.0, 1.5, 2.0, 2.5, 3.5, 4.5], index=[0, 1, 2, 3, 4, 5])",
   "show": "0    1.0\n1    1.5\n2    2.0\n3    2.5\n4    3.5\n5    4.5",
   "input": "smooth(table, 4)\n\ntable:\n   day  cups\n0    1     1\n1    2     2\n2    3     3\n3    4     4\n4    5     5\n5    6     6"
  },
  {
   "want": "Series([50.0, 30.0, 20.0], index=[0, 1, 2])",
   "show": "0    50.0\n1    30.0\n2    20.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1    50\n1    2    10\n2    3    30"
  },
  {
   "want": "Series([12.0, 15.0, 12.0, 15.0], index=[0, 1, 2, 3])",
   "show": "0    12.0\n1    15.0\n2    12.0\n3    15.0",
   "input": "smooth(table, 2)\n\ntable:\n   day  cups\n0    1    12\n1    2    18\n2    3     6\n3    4    24"
  },
  {
   "want": "Series([100.0, 50.0, 33.333333333333336, 0.0], index=[0, 1, 2, 3])",
   "show": "0    100.000000\n1     50.000000\n2     33.333333\n3      0.000000",
   "input": "smooth(table, 3)\n\ntable:\n   day  cups\n0    1   100\n1    2     0\n2    3     0\n3    4     0"
  }
 ],
 "pxGrowth": [
  {
   "want": "DataFrame({'week': [1, 2, 3], 'revenue': [100, 125, 100], 'growth': [nan, 25.0, -20.0]}, index=[0, 1, 2], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n0     1      100     NaN\n1     2      125    25.0\n2     3      100   -20.0",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     1      100\n1     2      125\n2     3      100"
  },
  {
   "want": "DataFrame({'week': [1, 2], 'revenue': [200, 220], 'growth': [nan, 10.0]}, index=[1, 0], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n1     1      200     NaN\n0     2      220    10.0",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     2      220\n1     1      200"
  },
  {
   "want": "DataFrame({'week': [5], 'revenue': [80], 'growth': [nan]}, index=[0], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n0     5       80     NaN",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     5       80"
  },
  {
   "want": "DataFrame({'week': [1, 2, 3], 'revenue': [100, 200, 300], 'growth': [nan, 100.0, 50.0]}, index=[1, 2, 0], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n1     1      100     NaN\n2     2      200   100.0\n0     3      300    50.0",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     3      300\n1     1      100\n2     2      200"
  },
  {
   "want": "DataFrame({'week': [1, 2], 'revenue': [60, 80], 'growth': [nan, 33.3]}, index=[0, 1], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n0     1       60     NaN\n1     2       80    33.3",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     1       60\n1     2       80"
  },
  {
   "want": "DataFrame({'week': [10, 11, 12], 'revenue': [50, 50, 25], 'growth': [nan, 0.0, -50.0]}, index=[0, 1, 2], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n0    10       50     NaN\n1    11       50     0.0\n2    12       25   -50.0",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0    10       50\n1    11       50\n2    12       25"
  },
  {
   "want": "DataFrame({'week': [1, 2], 'revenue': [1000, 1001], 'growth': [nan, 0.1]}, index=[0, 1], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n0     1     1000     NaN\n1     2     1001     0.1",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     1     1000\n1     2     1001"
  },
  {
   "want": "DataFrame({'week': [3, 4, 5], 'revenue': [30, 90, 45], 'growth': [nan, 200.0, -50.0]}, index=[1, 0, 2], columns=['week', 'revenue', 'growth'])",
   "show": "   week  revenue  growth\n1     3       30     NaN\n0     4       90   200.0\n2     5       45   -50.0",
   "input": "growth(table)\n\ntable:\n   week  revenue\n0     4       90\n1     3       30\n2     5       45"
  }
 ],
 "pxVisits": [
  {
   "want": "Series([10.0, 1.0], index=['C1', 'C2'])",
   "show": "customer\nC1    10.0\nC2     1.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C1  2026-09-01\n1       C1  2026-09-04\n2       C1  2026-09-14\n3       C2  2026-09-02\n4       C2  2026-09-03"
  },
  {
   "want": "Series([12.0], index=['C1'])",
   "show": "customer\nC1    12.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C1  2026-09-20\n1       C1  2026-09-01\n2       C1  2026-09-08"
  },
  {
   "want": "Series([nan], index=['C7'])",
   "show": "customer\nC7   NaN",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C7  2026-09-05"
  },
  {
   "want": "Series([2.0, nan], index=['C1', 'C2'])",
   "show": "customer\nC1    2.0\nC2    NaN",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C1  2026-09-30\n1       C1  2026-10-02\n2       C2  2026-09-01"
  },
  {
   "want": "Series([2.0, 6.0], index=['A', 'B'])",
   "show": "customer\nA    2.0\nB    6.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0        A  2026-01-01\n1        B  2026-01-02\n2        A  2026-01-03\n3        B  2026-01-08"
  },
  {
   "want": "Series([1.0], index=['C3'])",
   "show": "customer\nC3    1.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C3  2026-02-28\n1       C3  2026-03-01"
  },
  {
   "want": "Series([1.0, 0.0], index=['C1', 'C2'])",
   "show": "customer\nC1    1.0\nC2    0.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0       C2  2026-09-09\n1       C1  2026-09-09\n2       C2  2026-09-09\n3       C1  2026-09-10"
  },
  {
   "want": "Series([2.0], index=['A'])",
   "show": "customer\nA    2.0",
   "input": "longest_break(visits)\n\nvisits:\n  customer        date\n0        A  2026-06-01\n1        A  2026-06-02\n2        A  2026-06-04\n3        A  2026-06-05"
  }
 ],
 "pxLong": [
  {
   "want": "DataFrame({'pupil': ['Anil', 'Bela', 'Anil', 'Bela'], 'subject': ['math', 'math', 'art', 'art'], 'mark': [8, 9, 6, 7]}, index=[0, 1, 2, 3], columns=['pupil', 'subject', 'mark'])",
   "show": "  pupil subject  mark\n0  Anil    math     8\n1  Bela    math     9\n2  Anil     art     6\n3  Bela     art     7",
   "input": "long(table)\n\ntable:\n  pupil  math  art\n0  Anil     8    6\n1  Bela     9    7"
  },
  {
   "want": "DataFrame({'pupil': ['Anil'], 'subject': ['math'], 'mark': [5]}, index=[0], columns=['pupil', 'subject', 'mark'])",
   "show": "  pupil subject  mark\n0  Anil    math     5",
   "input": "long(table)\n\ntable:\n  pupil  math\n0  Anil     5"
  },
  {
   "want": "DataFrame({'pupil': ['Dev', 'Dev', 'Dev'], 'subject': ['math', 'art', 'music'], 'mark': [4, 5, 6]}, index=[0, 1, 2], columns=['pupil', 'subject', 'mark'])",
   "show": "  pupil subject  mark\n0   Dev    math     4\n1   Dev     art     5\n2   Dev   music     6",
   "input": "long(table)\n\ntable:\n  pupil  math  art  music\n0   Dev     4    5      6"
  },
  {
   "want": "DataFrame({'pupil': ['Esha', 'Farid', 'Esha', 'Farid'], 'subject': ['art', 'art', 'math', 'math'], 'mark': [7, 6, 8, 9]}, index=[0, 1, 2, 3], columns=['pupil', 'subject', 'mark'])",
   "show": "   pupil subject  mark\n0   Esha     art     7\n1  Farid     art     6\n2   Esha    math     8\n3  Farid    math     9",
   "input": "long(table)\n\ntable:\n   pupil  art  math\n0   Esha    7     8\n1  Farid    6     9"
  },
  {
   "want": "DataFrame({'pupil': ['X', 'Y', 'Z', 'X', 'Y', 'Z'], 'subject': ['a', 'a', 'a', 'b', 'b', 'b'], 'mark': [1, 3, 5, 2, 4, 6]}, index=[0, 1, 2, 3, 4, 5], columns=['pupil', 'subject', 'mark'])",
   "show": "  pupil subject  mark\n0     X       a     1\n1     Y       a     3\n2     Z       a     5\n3     X       b     2\n4     Y       b     4\n5     Z       b     6",
   "input": "long(table)\n\ntable:\n  pupil  a  b\n0     X  1  2\n1     Y  3  4\n2     Z  5  6"
  },
  {
   "want": "DataFrame({'pupil': ['Gauri', 'Hema'], 'subject': ['sport', 'sport'], 'mark': [10, 9]}, index=[0, 1], columns=['pupil', 'subject', 'mark'])",
   "show": "   pupil subject  mark\n0  Gauri   sport    10\n1   Hema   sport     9",
   "input": "long(table)\n\ntable:\n   pupil  sport\n0  Gauri     10\n1   Hema      9"
  },
  {
   "want": "DataFrame({'pupil': ['Imran', 'Jaya', 'Imran', 'Jaya'], 'subject': ['math', 'math', 'art', 'art'], 'mark': [3.0, nan, nan, 4.0]}, index=[0, 1, 2, 3], columns=['pupil', 'subject', 'mark'])",
   "show": "   pupil subject  mark\n0  Imran    math   3.0\n1   Jaya    math   NaN\n2  Imran     art   NaN\n3   Jaya     art   4.0",
   "input": "long(table)\n\ntable:\n   pupil  math  art\n0  Imran   3.0  NaN\n1   Jaya   NaN  4.0"
  },
  {
   "want": "DataFrame({'pupil': ['K', 'L', 'K', 'L', 'K', 'L'], 'subject': ['x', 'x', 'y', 'y', 'z', 'z'], 'mark': [0, 1, 0, 0, 1, 0]}, index=[0, 1, 2, 3, 4, 5], columns=['pupil', 'subject', 'mark'])",
   "show": "  pupil subject  mark\n0     K       x     0\n1     L       x     1\n2     K       y     0\n3     L       y     0\n4     K       z     1\n5     L       z     0",
   "input": "long(table)\n\ntable:\n  pupil  x  y  z\n0     K  0  0  1\n1     L  1  0  0"
  }
 ],
 "pxBoard": [
  {
   "want": "DataFrame({'Market': [30, 28], 'Park': [20, 22]}, index=['Mon', 'Tue'], columns=['Market', 'Park'])",
   "show": "stand  Market  Park\nday                \nMon        30    20\nTue        28    22",
   "input": "board(table)\n\ntable:\n   day   stand  cups\n0  Mon    Park    20\n1  Mon  Market    30\n2  Tue    Park    22\n3  Tue  Market    28"
  },
  {
   "want": "DataFrame({'Park': [5]}, index=['Mon'], columns=['Park'])",
   "show": "stand  Park\nday        \nMon       5",
   "input": "board(table)\n\ntable:\n   day stand  cups\n0  Mon  Park     5"
  },
  {
   "want": "DataFrame({'Park': [5], 'Station': [9]}, index=['Mon'], columns=['Park', 'Station'])",
   "show": "stand  Park  Station\nday                 \nMon       5        9",
   "input": "board(table)\n\ntable:\n   day    stand  cups\n0  Mon     Park     5\n1  Mon  Station     9"
  },
  {
   "want": "DataFrame({'Park': [1, 2, 3]}, index=['Mon', 'Tue', 'Wed'], columns=['Park'])",
   "show": "stand  Park\nday        \nMon       1\nTue       2\nWed       3",
   "input": "board(table)\n\ntable:\n   day stand  cups\n0  Mon  Park     1\n1  Tue  Park     2\n2  Wed  Park     3"
  },
  {
   "want": "DataFrame({'Harbor': [7.0, 9.0], 'Park': [4.0, nan]}, index=['Fri', 'Sat'], columns=['Harbor', 'Park'])",
   "show": "stand  Harbor  Park\nday                \nFri       7.0   4.0\nSat       9.0   NaN",
   "input": "board(table)\n\ntable:\n   day   stand  cups\n0  Fri  Harbor     7\n1  Sat  Harbor     9\n2  Fri    Park     4"
  },
  {
   "want": "DataFrame({'A': [1.0, nan], 'B': [nan, 2.0]}, index=['Mon', 'Tue'], columns=['A', 'B'])",
   "show": "stand    A    B\nday            \nMon    1.0  NaN\nTue    NaN  2.0",
   "input": "board(table)\n\ntable:\n   day stand  cups\n0  Mon     A     1\n1  Tue     B     2"
  },
  {
   "want": "DataFrame({'Market': [45, 40], 'Station': [55, 60]}, index=['Sat', 'Sun'], columns=['Market', 'Station'])",
   "show": "stand  Market  Station\nday                   \nSat        45       55\nSun        40       60",
   "input": "board(table)\n\ntable:\n   day    stand  cups\n0  Sun  Station    60\n1  Sun   Market    40\n2  Sat  Station    55\n3  Sat   Market    45"
  },
  {
   "want": "DataFrame({'Park': [6, 8]}, index=['Mon', 'Tue'], columns=['Park'])",
   "show": "stand  Park\nday        \nMon       6\nTue       8",
   "input": "board(table)\n\ntable:\n   day stand  cups\n0  Tue  Park     8\n1  Mon  Park     6"
  }
 ],
 "pxPick": [
  {
   "want": "15",
   "input": "look_up(table, \"Park\", 1)\n\ntable:\n    stand  week  cups\n0    Park     1    10\n1    Park     1     5\n2    Park     2     7\n3  Market     1     9"
  },
  {
   "want": "4",
   "input": "look_up(table, \"Market\", 2)\n\ntable:\n    stand  week  cups\n0    Park     1    10\n1  Market     2     4"
  },
  {
   "want": "6",
   "input": "look_up(table, \"A\", 1)\n\ntable:\n  stand  week  cups\n0     A     1     1\n1     A     1     2\n2     A     1     3"
  },
  {
   "want": "8",
   "input": "look_up(table, \"B\", 2)\n\ntable:\n  stand  week  cups\n0     A     1     5\n1     B     1     6\n2     A     2     7\n3     B     2     8"
  },
  {
   "want": "0",
   "input": "look_up(table, \"Park\", 3)\n\ntable:\n  stand  week  cups\n0  Park     3     0\n1  Park     4     9"
  },
  {
   "want": "6",
   "input": "look_up(table, \"X\", 9)\n\ntable:\n  stand  week  cups\n0     X     9     2\n1     Y     9     3\n2     X     9     4"
  },
  {
   "want": "45",
   "input": "look_up(table, \"Market\", 2)\n\ntable:\n    stand  week  cups\n0  Market     1    30\n1  Market     2    40\n2  Market     2     5"
  },
  {
   "want": "24",
   "input": "look_up(table, \"Park\", 1)\n\ntable:\n    stand  week  cups\n0    Park     1    11\n1  Market     1    12\n2    Park     1    13"
  }
 ],
 "pxSide": [
  {
   "want": "DataFrame({'open': [0, 1], 'paid': [1, 2]}, index=['Market', 'Park'], columns=['open', 'paid'])",
   "show": "status  open  paid\nstand             \nMarket     0     1\nPark       1     2",
   "input": "side_by_side(table)\n\ntable:\n    stand status\n0    Park   paid\n1    Park   paid\n2    Park   open\n3  Market   paid"
  },
  {
   "want": "DataFrame({'open': [0, 1], 'paid': [1, 0]}, index=['A', 'B'], columns=['open', 'paid'])",
   "show": "status  open  paid\nstand             \nA          0     1\nB          1     0",
   "input": "side_by_side(table)\n\ntable:\n  stand status\n0     A   paid\n1     B   open"
  },
  {
   "want": "DataFrame({'paid': [3]}, index=['A'], columns=['paid'])",
   "show": "status  paid\nstand       \nA          3",
   "input": "side_by_side(table)\n\ntable:\n  stand status\n0     A   paid\n1     A   paid\n2     A   paid"
  },
  {
   "want": "DataFrame({'canceled': [0, 1], 'open': [1, 0], 'paid': [1, 1]}, index=['A', 'B'], columns=['canceled', 'open', 'paid'])",
   "show": "status  canceled  open  paid\nstand                       \nA              0     1     1\nB              1     0     1",
   "input": "side_by_side(table)\n\ntable:\n  stand    status\n0     A      open\n1     A      paid\n2     B      paid\n3     B  canceled"
  },
  {
   "want": "DataFrame({'x': [0, 1], 'y': [1, 1], 'z': [0, 1]}, index=['Harbor', 'Park'], columns=['x', 'y', 'z'])",
   "show": "status  x  y  z\nstand          \nHarbor  0  1  0\nPark    1  1  1",
   "input": "side_by_side(table)\n\ntable:\n    stand status\n0    Park      x\n1    Park      y\n2    Park      z\n3  Harbor      y"
  },
  {
   "want": "DataFrame({'p': [1, 1, 0], 'q': [0, 0, 1]}, index=['A', 'B', 'C'], columns=['p', 'q'])",
   "show": "status  p  q\nstand       \nA       1  0\nB       1  0\nC       0  1",
   "input": "side_by_side(table)\n\ntable:\n  stand status\n0     A      p\n1     B      p\n2     C      q"
  },
  {
   "want": "DataFrame({'open': [2, 1]}, index=['M', 'N'], columns=['open'])",
   "show": "status  open\nstand       \nM          2\nN          1",
   "input": "side_by_side(table)\n\ntable:\n  stand status\n0     M   open\n1     M   open\n2     N   open"
  },
  {
   "want": "DataFrame({'p': [1, 1], 'q': [1, 1]}, index=['A', 'B'], columns=['p', 'q'])",
   "show": "status  p  q\nstand       \nA       1  1\nB       1  1",
   "input": "side_by_side(table)\n\ntable:\n  stand status\n0     A      p\n1     A      q\n2     B      p\n3     B      q"
  }
 ],
 "pxSurvey": [
  {
   "want": "Series(['math', 'art'], index=['Anil', 'Bela'])",
   "show": "pupil\nAnil    math\nBela     art",
   "input": "best(table)\n\ntable:\n  pupil  math  art\n0  Anil     8    6\n1  Bela     7    9"
  },
  {
   "want": "Series(['music'], index=['Dev'])",
   "show": "pupil\nDev    music",
   "input": "best(table)\n\ntable:\n  pupil  math  art  music\n0   Dev     4    5      6"
  },
  {
   "want": "Series(['a', 'b', 'a'], index=['X', 'Y', 'Z'])",
   "show": "pupil\nX    a\nY    b\nZ    a",
   "input": "best(table)\n\ntable:\n  pupil  a  b\n0     X  2  1\n1     Y  3  4\n2     Z  6  5"
  },
  {
   "want": "Series(['sport'], index=['Gauri'])",
   "show": "pupil\nGauri    sport",
   "input": "best(table)\n\ntable:\n   pupil  sport  math\n0  Gauri     10     3"
  },
  {
   "want": "Series(['y', 'x'], index=['K', 'L'])",
   "show": "pupil\nK    y\nL    x",
   "input": "best(table)\n\ntable:\n  pupil  x  y  z\n0     K  0  2  1\n1     L  3  0  1"
  },
  {
   "want": "Series(['math', 'art'], index=['Esha', 'Farid'])",
   "show": "pupil\nEsha     math\nFarid     art",
   "input": "best(table)\n\ntable:\n   pupil  art  math\n0   Esha    7     8\n1  Farid    9     6"
  },
  {
   "want": "Series(['math', 'art', 'math'], index=['Imran', 'Jaya', 'Kiran'])",
   "show": "pupil\nImran    math\nJaya      art\nKiran    math",
   "input": "best(table)\n\ntable:\n   pupil  math  art\n0  Imran     3    1\n1   Jaya     2    4\n2  Kiran     9    8"
  },
  {
   "want": "Series(['s', 'p'], index=['T', 'U'])",
   "show": "pupil\nT    s\nU    p",
   "input": "best(table)\n\ntable:\n  pupil  p  q  r  s\n0     T  1  2  3  4\n1     U  4  3  2  1"
  }
 ],
 "pxGaps": [
  {
   "want": "DataFrame({'week': [2], 'stand': ['B'], 'gap': [-5]}, index=[3], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n3     2     B   -5",
   "input": "differences(ours, theirs)\n\nours:\n   week   A   B\n0     1  10  20\n1     2  30  40\n\ntheirs:\n   week   A   B\n0     1  10  20\n1     2  30  45"
  },
  {
   "want": "DataFrame({'week': [1], 'stand': ['A'], 'gap': [-2]}, index=[0], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n0     1     A   -2",
   "input": "differences(ours, theirs)\n\nours:\n   week   A   B\n0     1  10  20\n1     2  30  40\n\ntheirs:\n   week   A   B\n0     2  30  40\n1     1  12  20"
  },
  {
   "want": "DataFrame({'week': [], 'stand': [], 'gap': []}, index=[], columns=['week', 'stand', 'gap'])",
   "show": "An empty table with the columns week, stand, gap",
   "input": "differences(ours, theirs)\n\nours:\n   week  A\n0     1  5\n\ntheirs:\n   week  A\n0     1  5"
  },
  {
   "want": "DataFrame({'week': [3, 4], 'stand': ['Park', 'Harbor'], 'gap': [1, -2]}, index=[0, 3], columns=['week', 'stand', 'gap'])",
   "show": "   week   stand  gap\n0     3    Park    1\n3     4  Harbor   -2",
   "input": "differences(ours, theirs)\n\nours:\n   week  Park  Harbor\n0     3     7       8\n1     4     9      10\n\ntheirs:\n   week  Park  Harbor\n0     3     6       8\n1     4     9      12"
  },
  {
   "want": "DataFrame({'week': [2], 'stand': ['A'], 'gap': [0.5]}, index=[1], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n1     2     A  0.5",
   "input": "differences(ours, theirs)\n\nours:\n   week      A  B\n0     1  1.005  2\n1     2  3.000  4\n\ntheirs:\n   week    A  B\n0     1  1.0  2\n1     2  2.5  4"
  },
  {
   "want": "DataFrame({'week': [1, 1, 1], 'stand': ['A', 'B', 'C'], 'gap': [1, 2, 3]}, index=[0, 1, 2], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n0     1     A    1\n1     1     B    2\n2     1     C    3",
   "input": "differences(ours, theirs)\n\nours:\n   week  A  B  C\n0     1  1  2  3\n\ntheirs:\n   week  A  B  C\n0     1  0  0  0"
  },
  {
   "want": "DataFrame({'week': [1, 1, 2, 2], 'stand': ['A', 'B', 'A', 'B'], 'gap': [1, 1, 1, 1]}, index=[2, 0, 3, 1], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n2     1     A    1\n0     1     B    1\n3     2     A    1\n1     2     B    1",
   "input": "differences(ours, theirs)\n\nours:\n   week  B  A\n0     2  5  5\n1     1  5  5\n\ntheirs:\n   week  B  A\n0     1  4  4\n1     2  4  4"
  },
  {
   "want": "DataFrame({'week': [1, 2], 'stand': ['A', 'A'], 'gap': [-75, 50]}, index=[0, 1], columns=['week', 'stand', 'gap'])",
   "show": "   week stand  gap\n0     1     A  -75\n1     2     A   50",
   "input": "differences(ours, theirs)\n\nours:\n   week    A\n0     1  100\n1     2  200\n2     3  300\n\ntheirs:\n   week    A\n0     3  300\n1     2  150\n2     1  175"
  }
 ],
 "pxSummary": [
  {
   "want": "DataFrame({'orders': [1, 2], 'total': [80, 350], 'largest': [80, 250]}, index=['Market', 'Park'], columns=['orders', 'total', 'largest'])",
   "show": "        orders  total  largest\nstand                         \nMarket       1     80       80\nPark         2    350      250",
   "input": "summary(table)\n\ntable:\n    stand  amount\n0    Park     100\n1    Park     250\n2  Market      80"
  },
  {
   "want": "DataFrame({'orders': [1], 'total': [60], 'largest': [60]}, index=['Harbor'], columns=['orders', 'total', 'largest'])",
   "show": "        orders  total  largest\nstand                         \nHarbor       1     60       60",
   "input": "summary(table)\n\ntable:\n    stand  amount\n0  Harbor      60"
  },
  {
   "want": "DataFrame({'orders': [3, 2], 'total': [9, 6], 'largest': [5, 4]}, index=['A', 'B'], columns=['orders', 'total', 'largest'])",
   "show": "       orders  total  largest\nstand                        \nA           3      9        5\nB           2      6        4",
   "input": "summary(table)\n\ntable:\n  stand  amount\n0     A       1\n1     B       2\n2     A       3\n3     B       4\n4     A       5"
  },
  {
   "want": "DataFrame({'orders': [2], 'total': [0], 'largest': [0]}, index=['Park'], columns=['orders', 'total', 'largest'])",
   "show": "       orders  total  largest\nstand                        \nPark        2      0        0",
   "input": "summary(table)\n\ntable:\n  stand  amount\n0  Park       0\n1  Park       0"
  },
  {
   "want": "DataFrame({'orders': [2, 1], 'total': [30.5, 7.0], 'largest': [20.0, 7.0]}, index=['X', 'Y'], columns=['orders', 'total', 'largest'])",
   "show": "       orders  total  largest\nstand                        \nX           2   30.5     20.0\nY           1    7.0      7.0",
   "input": "summary(table)\n\ntable:\n  stand  amount\n0     X    10.5\n1     X    20.0\n2     Y     7.0"
  },
  {
   "want": "DataFrame({'orders': [1, 1, 1], 'total': [9, 9, 9], 'largest': [9, 9, 9]}, index=['A', 'B', 'C'], columns=['orders', 'total', 'largest'])",
   "show": "       orders  total  largest\nstand                        \nA           1      9        9\nB           1      9        9\nC           1      9        9",
   "input": "summary(table)\n\ntable:\n  stand  amount\n0     A       9\n1     B       9\n2     C       9"
  },
  {
   "want": "DataFrame({'orders': [2, 2], 'total': [400, 600], 'largest': [300, 400]}, index=['Market', 'Park'], columns=['orders', 'total', 'largest'])",
   "show": "        orders  total  largest\nstand                         \nMarket       2    400      300\nPark         2    600      400",
   "input": "summary(table)\n\ntable:\n    stand  amount\n0  Market     300\n1    Park     200\n2  Market     100\n3    Park     400"
  },
  {
   "want": "DataFrame({'orders': [3], 'total': [45], 'largest': [25]}, index=['Q'], columns=['orders', 'total', 'largest'])",
   "show": "       orders  total  largest\nstand                        \nQ           3     45       25",
   "input": "summary(table)\n\ntable:\n  stand  amount\n0     Q       5\n1     Q      15\n2     Q      25"
  }
 ],
 "pxInside": [
  {
   "want": "Series([-0.7071067811865475, 0.7071067811865475, -0.7071067811865475, 0.7071067811865475], index=[0, 1, 2, 3])",
   "show": "0   -0.707107\n1    0.707107\n2   -0.707107\n3    0.707107",
   "input": "standardize(table)\n\ntable:\n     stand  cups\n0     Park    10\n1     Park    30\n2  Station    30\n3  Station    70"
  },
  {
   "want": "Series([-1.0, 0.0, 1.0], index=[0, 1, 2])",
   "show": "0   -1.0\n1    0.0\n2    1.0",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     A     1\n1     A     2\n2     A     3"
  },
  {
   "want": "Series([-0.7071067811865475, -0.7071067811865475, 0.7071067811865475, 0.7071067811865475], index=[0, 1, 2, 3])",
   "show": "0   -0.707107\n1   -0.707107\n2    0.707107\n3    0.707107",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     A     5\n1     B    50\n2     A    15\n3     B    70"
  },
  {
   "want": "Series([-1.0, 0.0, 1.0, -0.7071067811865475, 0.7071067811865475], index=[0, 1, 2, 3, 4])",
   "show": "0   -1.000000\n1    0.000000\n2    1.000000\n3   -0.707107\n4    0.707107",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     X     0\n1     X    10\n2     X    20\n3     Y     1\n4     Y     3"
  },
  {
   "want": "Series([-0.7071067811865475, 0.7071067811865475], index=[0, 1])",
   "show": "0   -0.707107\n1    0.707107",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     A     8\n1     A    12"
  },
  {
   "want": "Series([-0.8320502943378437, -0.2773500981126146, 1.1094003924504583, -0.7071067811865475, 0.7071067811865475], index=[0, 1, 2, 3, 4])",
   "show": "0   -0.832050\n1   -0.277350\n2    1.109400\n3   -0.707107\n4    0.707107",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     A     2\n1     A     4\n2     A     9\n3     B     6\n4     B     8"
  },
  {
   "want": "Series([-0.7071067811865475, -0.7071067811865475, 0.7071067811865475, 0.7071067811865475], index=[0, 1, 2, 3])",
   "show": "0   -0.707107\n1   -0.707107\n2    0.707107\n3    0.707107",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     M   100\n1     N     1\n2     M   200\n3     N     2"
  },
  {
   "want": "Series([0.0, 0.21997067253202995, 1.0998533626601497, -1.3198240351921797], index=[0, 1, 2, 3])",
   "show": "0    0.000000\n1    0.219971\n2    1.099853\n3   -1.319824",
   "input": "standardize(table)\n\ntable:\n  stand  cups\n0     P    40\n1     P    42\n2     P    50\n3     P    28"
  }
 ],
 "pxSecond": [
  {
   "want": "DataFrame({'customer': ['C1'], 'day': [4], 'amount': [70]}, index=[2], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n2       C1    4      70",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0       C1    1      50\n1       C2    2      60\n2       C1    4      70\n3       C1    9      80"
  },
  {
   "want": "DataFrame({'customer': ['C1'], 'day': [5], 'amount': [10]}, index=[0], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n0       C1    5      10",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0       C1    5      10\n1       C1    3      20\n2       C1    8      30"
  },
  {
   "want": "DataFrame({'customer': [], 'day': [], 'amount': []}, index=[], columns=['customer', 'day', 'amount'])",
   "show": "An empty table with the columns customer, day, amount",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0       C1    1      10\n1       C2    1      10"
  },
  {
   "want": "DataFrame({'customer': ['A', 'B'], 'day': [3, 4], 'amount': [6, 7]}, index=[1, 2], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n1        A    3       6\n2        B    4       7",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0        B    2       5\n1        A    3       6\n2        B    4       7\n3        A    1       8"
  },
  {
   "want": "DataFrame({'customer': ['Z'], 'day': [9], 'amount': [1]}, index=[0], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n0        Z    9       1",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0        Z    9       1\n1        Z    7       2"
  },
  {
   "want": "DataFrame({'customer': ['A', 'B'], 'day': [2, 2], 'amount': [2, 4]}, index=[1, 3], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n1        A    2       2\n3        B    2       4",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0        A    1       1\n1        A    2       2\n2        B    1       3\n3        B    2       4\n4        C    1       5"
  },
  {
   "want": "DataFrame({'customer': ['K', 'L'], 'day': [5, 3], 'amount': [50, 30]}, index=[2, 4], columns=['customer', 'day', 'amount'])",
   "show": "  customer  day  amount\n2        K    5      50\n4        L    3      30",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0        K    6      60\n1        K    4      40\n2        K    5      50\n3        L    1      10\n4        L    3      30"
  },
  {
   "want": "DataFrame({'customer': [], 'day': [], 'amount': []}, index=[], columns=['customer', 'day', 'amount'])",
   "show": "An empty table with the columns customer, day, amount",
   "input": "second(table)\n\ntable:\n  customer  day  amount\n0        A    1       5"
  }
 ],
 "pxRegular": [
  {
   "want": "DataFrame({'customer': ['A', 'A', 'A'], 'amount': [10, 30, 50]}, index=[0, 2, 4], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        A      10\n2        A      30\n4        A      50",
   "input": "regulars(table, 2)\n\ntable:\n  customer  amount\n0        A      10\n1        B      20\n2        A      30\n3        C      40\n4        A      50"
  },
  {
   "want": "DataFrame({'customer': ['A', 'B', 'A', 'B'], 'amount': [1, 2, 3, 4]}, index=[0, 1, 2, 3], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        A       1\n1        B       2\n2        A       3\n3        B       4",
   "input": "regulars(table, 2)\n\ntable:\n  customer  amount\n0        A       1\n1        B       2\n2        A       3\n3        B       4"
  },
  {
   "want": "DataFrame({'customer': ['A'], 'amount': [1]}, index=[0], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        A       1",
   "input": "regulars(table, 1)\n\ntable:\n  customer  amount\n0        A       1"
  },
  {
   "want": "DataFrame({'customer': ['C', 'C', 'C'], 'amount': [4, 5, 6]}, index=[3, 4, 5], columns=['customer', 'amount'])",
   "show": "  customer  amount\n3        C       4\n4        C       5\n5        C       6",
   "input": "regulars(table, 3)\n\ntable:\n  customer  amount\n0        A       1\n1        B       2\n2        B       3\n3        C       4\n4        C       5\n5        C       6"
  },
  {
   "want": "DataFrame({'customer': ['X', 'X'], 'amount': [5, 7]}, index=[0, 2], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        X       5\n2        X       7",
   "input": "regulars(table, 2)\n\ntable:\n  customer  amount\n0        X       5\n1        Y       6\n2        X       7"
  },
  {
   "want": "DataFrame({'customer': ['A', 'A'], 'amount': [1, 1]}, index=[0, 1], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        A       1\n1        A       1",
   "input": "regulars(table, 2)\n\ntable:\n  customer  amount\n0        A       1\n1        A       1\n2        B       1"
  },
  {
   "want": "DataFrame({'customer': ['K', 'K', 'K'], 'amount': [9, 7, 5]}, index=[0, 2, 4], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        K       9\n2        K       7\n4        K       5",
   "input": "regulars(table, 3)\n\ntable:\n  customer  amount\n0        K       9\n1        L       8\n2        K       7\n3        L       6\n4        K       5"
  },
  {
   "want": "DataFrame({'customer': ['A', 'B', 'C'], 'amount': [1, 2, 3]}, index=[0, 1, 2], columns=['customer', 'amount'])",
   "show": "  customer  amount\n0        A       1\n1        B       2\n2        C       3",
   "input": "regulars(table, 1)\n\ntable:\n  customer  amount\n0        A       1\n1        B       2\n2        C       3"
  }
 ],
 "pxWeighted": [
  {
   "want": "Series([25.0, 16.0], index=['Coffee', 'Tea'])",
   "show": "item\nCoffee    25.0\nTea       16.0",
   "input": "mean_price(table)\n\ntable:\n     item  cups  price\n0     Tea    30     15\n1     Tea    10     19\n2  Coffee     5     25"
  },
  {
   "want": "Series([17.5], index=['Tea'])",
   "show": "item\nTea    17.5",
   "input": "mean_price(table)\n\ntable:\n  item  cups  price\n0  Tea     1     10\n1  Tea     3     20"
  },
  {
   "want": "Series([40.0], index=['Lassi'])",
   "show": "item\nLassi    40.0",
   "input": "mean_price(table)\n\ntable:\n    item  cups  price\n0  Lassi     8     40"
  },
  {
   "want": "Series([29.0, 12.0], index=['Coffee', 'Tea'])",
   "show": "item\nCoffee    29.0\nTea       12.0",
   "input": "mean_price(table)\n\ntable:\n     item  cups  price\n0     Tea     5     15\n1  Coffee     5     25\n2     Tea    15     11\n3  Coffee    20     30"
  },
  {
   "want": "Series([2.0], index=['A'])",
   "show": "item\nA    2.0",
   "input": "mean_price(table)\n\ntable:\n  item  cups  price\n0    A   100      1\n1    A     1    102"
  },
  {
   "want": "Series([15.0], index=['Tea'])",
   "show": "item\nTea    15.0",
   "input": "mean_price(table)\n\ntable:\n  item  cups  price\n0  Tea     0     99\n1  Tea     4     15"
  },
  {
   "want": "Series([9.0, 5.0], index=['A', 'B'])",
   "show": "item\nA    9.0\nB    5.0",
   "input": "mean_price(table)\n\ntable:\n  item  cups  price\n0    B     2      8\n1    A     2      6\n2    B     6      4\n3    A     3     11"
  },
  {
   "want": "Series([13.75], index=['C'])",
   "show": "item\nC    13.75",
   "input": "mean_price(table)\n\ntable:\n  item  cups  price\n0    C    10    2.5\n1    C    10   25.0"
  }
 ],
 "pxTopShare": [
  {
   "want": "Series([1.0, 0.6], index=['Market', 'Park'])",
   "show": "stand\nMarket    1.0\nPark      0.6",
   "input": "top_share(table)\n\ntable:\n    stand customer  amount\n0    Park       C1      60\n1    Park       C2      40\n2  Market       C1      30"
  },
  {
   "want": "Series([0.6], index=['Park'])",
   "show": "stand\nPark    0.6",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0  Park       C1      30\n1  Park       C1      30\n2  Park       C2      40"
  },
  {
   "want": "Series([0.5], index=['A'])",
   "show": "stand\nA    0.5",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     A        x       1\n1     A        y       1\n2     A        z       2"
  },
  {
   "want": "Series([1.0, 0.75], index=['A', 'B'])",
   "show": "stand\nA    1.00\nB    0.75",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     A        x       5\n1     B        x       5\n2     B        y      15"
  },
  {
   "want": "Series([0.5], index=['H'])",
   "show": "stand\nH    0.5",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     H        p      10\n1     H        q      10\n2     H        p      10\n3     H        r      10"
  },
  {
   "want": "Series([1.0], index=['A'])",
   "show": "stand\nA    1.0",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     A        x     100"
  },
  {
   "want": "Series([0.5, 0.9], index=['M', 'N'])",
   "show": "stand\nM    0.5\nN    0.9",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     M        a      25\n1     M        b      25\n2     N        a      90\n3     N        b      10"
  },
  {
   "want": "Series([0.8], index=['A'])",
   "show": "stand\nA    0.8",
   "input": "top_share(table)\n\ntable:\n  stand customer  amount\n0     A        x       8\n1     A        y       1\n2     A        x       8\n3     A        y       3"
  }
 ],
 "pxChained": [
  {
   "want": "Series([194, 97], index=['Market', 'Park'])",
   "show": "stand\nMarket    194\nPark       97",
   "input": "report(table)\n\ntable:\n    stand  amount  fee status\n0    Park     100    3   paid\n1  Market     200    6   paid\n2    Park      50    1   open"
  },
  {
   "want": "Series([28], index=['A'])",
   "show": "stand\nA    28",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     A      10    1   paid\n1     A      20    1   paid"
  },
  {
   "want": "Series([18], index=['B'])",
   "show": "stand\nB    18",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     A      10    1   open\n1     B      20    2   paid"
  },
  {
   "want": "Series([30, 20, 10], index=['C', 'B', 'A'])",
   "show": "stand\nC    30\nB    20\nA    10",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     A      10    0   paid\n1     B      20    0   paid\n2     C      30    0   paid"
  },
  {
   "want": "Series([60, 50], index=['Y', 'X'])",
   "show": "stand\nY    60\nX    50",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     X     100   50   paid\n1     Y      60    0   paid"
  },
  {
   "want": "Series([6, 2], index=['M', 'N'])",
   "show": "stand\nM    6\nN    2",
   "input": "report(table)\n\ntable:\n  stand  amount  fee    status\n0     M       5    1  canceled\n1     M       7    1      paid\n2     N       3    1      paid"
  },
  {
   "want": "Series([343, 291], index=['S', 'H'])",
   "show": "stand\nS    343\nH    291",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     H     300    9   paid\n1     S     200    4   paid\n2     H     100    3   open\n3     S     150    3   paid"
  },
  {
   "want": "Series([8, 7], index=['B', 'A'])",
   "show": "stand\nB    8\nA    7",
   "input": "report(table)\n\ntable:\n  stand  amount  fee status\n0     A       1    0   paid\n1     B       9    1   paid\n2     A       8    2   paid"
  }
 ],
 "pxProblems": [
  {
   "want": "['order repeats']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1      50\n1      1      60\n2      2      70"
  },
  {
   "want": "[]",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1      50\n1      2      60"
  },
  {
   "want": "['amount missing']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1    50.0\n1      2     NaN"
  },
  {
   "want": "['order repeats', 'amount missing', 'amount negative']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1    -5.0\n1      2    10.0\n2      2     NaN"
  },
  {
   "want": "[]",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1       0\n1      2       3"
  },
  {
   "want": "['amount negative']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      3      -1"
  },
  {
   "want": "['order repeats', 'amount missing']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      1     NaN\n1      1     NaN"
  },
  {
   "want": "['amount missing', 'amount negative']",
   "input": "problems(table)\n\ntable:\n   order  amount\n0      5    10.0\n1      6    -2.0\n2      7     NaN"
  }
 ],
 "pxReconcile": [
  {
   "want": "DataFrame({'stand': ['Park', 'Market'], 'expected': [146, 194], 'paid_out': [146, 190], 'gap': [0, 4]}, index=[0, 1], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "    stand  expected  paid_out  gap\n0    Park       146       146    0\n1  Market       194       190    4",
   "input": "reconcile(orders, bank)\n\norders:\n   order   stand  amount  fee status\n0      1    Park     100    3   open\n1      1    Park     100    3   paid\n2      2    Park      50    1   paid\n3      3  Market     200    6   paid\n\nbank:\n    stand  paid_out\n0    Park       146\n1  Market       190"
  },
  {
   "want": "DataFrame({'stand': ['A'], 'expected': [0.0], 'paid_out': [9], 'gap': [-9.0]}, index=[0], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     A       0.0         9 -9.0",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee    status\n0      1     A      10    1      paid\n1      1     A      10    1  canceled\n\nbank:\n  stand  paid_out\n0     A         9"
  },
  {
   "want": "DataFrame({'stand': ['B', 'A'], 'expected': [0.0, 9.0], 'paid_out': [5, 9], 'gap': [-5.0, 0.0]}, index=[0, 1], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     B       0.0         5 -5.0\n1     A       9.0         9  0.0",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee status\n0      1     A      10    1   paid\n\nbank:\n  stand  paid_out\n0     B         5\n1     A         9"
  },
  {
   "want": "DataFrame({'stand': ['Y', 'X'], 'expected': [35, 30], 'paid_out': [35, 30], 'gap': [0, 0]}, index=[0, 1], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     Y        35        35    0\n1     X        30        30    0",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee status\n0      7     X      30    0   paid\n1      8     Y      40    5   paid\n2      9     X      20    5   open\n\nbank:\n  stand  paid_out\n0     Y        35\n1     X        30"
  },
  {
   "want": "DataFrame({'stand': ['A'], 'expected': [196], 'paid_out': [194], 'gap': [2]}, index=[0], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     A       196       194    2",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee status\n0      1     A     100    2   paid\n1      2     A     100    2   paid\n\nbank:\n  stand  paid_out\n0     A       194"
  },
  {
   "want": "DataFrame({'stand': ['H', 'S'], 'expected': [76.0, 0.0], 'paid_out': [76, 0], 'gap': [0.0, 0.0]}, index=[0, 1], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     H      76.0        76  0.0\n1     S       0.0         0  0.0",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee    status\n0      4     H      80    4      open\n1      4     H      80    4      paid\n2      5     S      60    3      paid\n3      5     S      60    3  canceled\n\nbank:\n  stand  paid_out\n0     H        76\n1     S         0"
  },
  {
   "want": "DataFrame({'stand': ['A'], 'expected': [0.0], 'paid_out': [5], 'gap': [-5.0]}, index=[0], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     A       0.0         5 -5.0",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee status\n0      1     A       5    0   open\n\nbank:\n  stand  paid_out\n0     A         5"
  },
  {
   "want": "DataFrame({'stand': ['M', 'P'], 'expected': [18, 41], 'paid_out': [18, 40], 'gap': [0, 1]}, index=[0, 1], columns=['stand', 'expected', 'paid_out', 'gap'])",
   "show": "  stand  expected  paid_out  gap\n0     M        18        18    0\n1     P        41        40    1",
   "input": "reconcile(orders, bank)\n\norders:\n   order stand  amount  fee status\n0      1     P      10    1   paid\n1      2     M      20    2   paid\n2      3     P      30    3   paid\n3      3     P      35    3   paid\n\nbank:\n  stand  paid_out\n0     M        18\n1     P        40"
  }
 ],
 "pqNames": [
  {
   "want": "DataFrame({'first_name': ['Asha'], 'total_cups': [40]}, index=[0], columns=['first_name', 'total_cups'])",
   "show": "  first_name  total_cups\n0       Asha          40",
   "input": "tidy_names(table)\n\ntable:\n  First Name  Total Cups \n0       Asha           40"
  },
  {
   "want": "DataFrame({'stand': ['Park']}, index=[0], columns=['stand'])",
   "show": "  stand\n0  Park",
   "input": "tidy_names(table)\n\ntable:\n  Stand\n0  Park"
  },
  {
   "want": "DataFrame({'a': [1], 'b_c_d': [2]}, index=[0], columns=['a', 'b_c_d'])",
   "show": "   a  b_c_d\n0  1      2",
   "input": "tidy_names(table)\n\ntable:\n   a  B C D\n0  1      2"
  },
  {
   "want": "DataFrame({'id': [1], 'phone_number': [555], 'city': ['Pune']}, index=[0], columns=['id', 'phone_number', 'city'])",
   "show": "   id  phone_number  city\n0   1           555  Pune",
   "input": "tidy_names(table)\n\ntable:\n   ID   Phone Number  City\n0    1           555  Pune"
  },
  {
   "want": "DataFrame({'already_good': [5]}, index=[0], columns=['already_good'])",
   "show": "   already_good\n0             5",
   "input": "tidy_names(table)\n\ntable:\n   already_good\n0             5"
  },
  {
   "want": "DataFrame({'x': [1, 3], 'y': [2, 4]}, index=[0, 1], columns=['x', 'y'])",
   "show": "   x  y\n0  1  2\n1  3  4",
   "input": "tidy_names(table)\n\ntable:\n   X   Y \n0   1   2\n1   3   4"
  },
  {
   "want": "DataFrame({'price_per_cup': [15, 20]}, index=[0, 1], columns=['price_per_cup'])",
   "show": "   price_per_cup\n0             15\n1             20",
   "input": "tidy_names(table)\n\ntable:\n   Price Per Cup\n0             15\n1             20"
  },
  {
   "want": "DataFrame({'one_two': [1], 'three': [2]}, index=[0], columns=['one_two', 'three'])",
   "show": "   one_two  three\n0        1      2",
   "input": "tidy_names(table)\n\ntable:\n   ONE TWO  Three\n0        1      2"
  }
 ],
 "pqCross": [
  {
   "want": "DataFrame({'Coffee': [0.0, 0.25], 'Tea': [1.0, 0.75]}, index=['Market', 'Park'], columns=['Coffee', 'Tea'])",
   "show": "item    Coffee   Tea\nstand               \nMarket    0.00  1.00\nPark      0.25  0.75",
   "input": "shares(table)\n\ntable:\n    stand    item\n0    Park     Tea\n1    Park     Tea\n2    Park  Coffee\n3    Park     Tea\n4  Market     Tea"
  },
  {
   "want": "DataFrame({'x': [0.5, 1.0], 'y': [0.5, 0.0]}, index=['A', 'B'], columns=['x', 'y'])",
   "show": "item     x    y\nstand          \nA      0.5  0.5\nB      1.0  0.0",
   "input": "shares(table)\n\ntable:\n  stand item\n0     A    x\n1     A    y\n2     B    x\n3     B    x"
  },
  {
   "want": "DataFrame({'x': [1.0]}, index=['A'], columns=['x'])",
   "show": "item     x\nstand     \nA      1.0",
   "input": "shares(table)\n\ntable:\n  stand item\n0     A    x"
  },
  {
   "want": "DataFrame({'x': [1.0, 0.0, 0.5], 'y': [0.0, 1.0, 0.5]}, index=['A', 'B', 'C'], columns=['x', 'y'])",
   "show": "item     x    y\nstand          \nA      1.0  0.0\nB      0.0  1.0\nC      0.5  0.5",
   "input": "shares(table)\n\ntable:\n  stand item\n0     A    x\n1     B    y\n2     C    x\n3     C    y"
  },
  {
   "want": "DataFrame({'Chai': [0.25, 0.0], 'Lassi': [0.25, 0.0], 'Tea': [0.5, 1.0]}, index=['H', 'S'], columns=['Chai', 'Lassi', 'Tea'])",
   "show": "item   Chai  Lassi  Tea\nstand                  \nH      0.25   0.25  0.5\nS      0.00   0.00  1.0",
   "input": "shares(table)\n\ntable:\n  stand   item\n0     H    Tea\n1     H   Chai\n2     H    Tea\n3     H  Lassi\n4     S    Tea"
  },
  {
   "want": "DataFrame({'q': [1.0, 1.0]}, index=['A', 'B'], columns=['q'])",
   "show": "item     q\nstand     \nA      1.0\nB      1.0",
   "input": "shares(table)\n\ntable:\n  stand item\n0     A    q\n1     A    q\n2     B    q"
  },
  {
   "want": "DataFrame({'Chai': [0.2, 1.0], 'Tea': [0.8, 0.0]}, index=['M', 'N'], columns=['Chai', 'Tea'])",
   "show": "item   Chai  Tea\nstand           \nM       0.2  0.8\nN       1.0  0.0",
   "input": "shares(table)\n\ntable:\n  stand  item\n0     M   Tea\n1     M   Tea\n2     M   Tea\n3     M   Tea\n4     M  Chai\n5     N  Chai"
  },
  {
   "want": "DataFrame({'a': [1.0, 0.0], 'b': [0.0, 1.0]}, index=['P', 'Q'], columns=['a', 'b'])",
   "show": "item     a    b\nstand          \nP      1.0  0.0\nQ      0.0  1.0",
   "input": "shares(table)\n\ntable:\n  stand item\n0     P    a\n1     Q    b"
  }
 ],
 "pqTags": [
  {
   "want": "Series([1, 2, 2], index=['cold', 'hot', 'sweet'])",
   "show": "tags\ncold     1\nhot      2\nsweet    2",
   "input": "count_tags(table)\n\ntable:\n    item        tags\n0   Chai   hot sweet\n1  Lassi  cold sweet\n2    Tea         hot"
  },
  {
   "want": "Series([1], index=['x'])",
   "show": "tags\nx    1",
   "input": "count_tags(table)\n\ntable:\n  item tags\n0    A    x"
  },
  {
   "want": "Series([1, 1, 2], index=['x', 'y', 'z'])",
   "show": "tags\nx    1\ny    1\nz    2",
   "input": "count_tags(table)\n\ntable:\n  item   tags\n0    A  x y z\n1    B      z"
  },
  {
   "want": "Series([3, 2], index=['a', 'b'])",
   "show": "tags\na    3\nb    2",
   "input": "count_tags(table)\n\ntable:\n  item tags\n0    A  b a\n1    B  a b\n2    C    a"
  },
  {
   "want": "Series([3, 1], index=['new', 'old'])",
   "show": "tags\nnew    3\nold    1",
   "input": "count_tags(table)\n\ntable:\n  item     tags\n0    P      new\n1    Q      new\n2    R  old new"
  },
  {
   "want": "Series([1, 1, 1, 1], index=['q', 'r', 's', 't'])",
   "show": "tags\nq    1\nr    1\ns    1\nt    1",
   "input": "count_tags(table)\n\ntable:\n  item     tags\n0    A  q r s t"
  },
  {
   "want": "Series([1, 1], index=['cold', 'hot'])",
   "show": "tags\ncold    1\nhot     1",
   "input": "count_tags(table)\n\ntable:\n  item  tags\n0    A   hot\n1    B  cold"
  },
  {
   "want": "Series([2, 2, 2], index=['x', 'y', 'z'])",
   "show": "tags\nx    2\ny    2\nz    2",
   "input": "count_tags(table)\n\ntable:\n  item tags\n0    A  z y\n1    B  y x\n2    C  x z"
  }
 ],
 "pqLastPrice": [
  {
   "want": "DataFrame({'day': [1, 2, 1, 2, 3], 'item': ['Coffee', 'Coffee', 'Tea', 'Tea', 'Tea'], 'price': [25.0, 25.0, 15.0, 15.0, 18.0]}, index=[3, 4, 0, 1, 2], columns=['day', 'item', 'price'])",
   "show": "   day    item  price\n3    1  Coffee   25.0\n4    2  Coffee   25.0\n0    1     Tea   15.0\n1    2     Tea   15.0\n2    3     Tea   18.0",
   "input": "fill_prices(table)\n\ntable:\n   day    item  price\n0    1     Tea   15.0\n1    2     Tea    NaN\n2    3     Tea   18.0\n3    1  Coffee   25.0\n4    2  Coffee    NaN"
  },
  {
   "want": "DataFrame({'day': [1, 2, 1], 'item': ['Coffee', 'Coffee', 'Tea'], 'price': [nan, 25.0, 15.0]}, index=[1, 2, 0], columns=['day', 'item', 'price'])",
   "show": "   day    item  price\n1    1  Coffee    NaN\n2    2  Coffee   25.0\n0    1     Tea   15.0",
   "input": "fill_prices(table)\n\ntable:\n   day    item  price\n0    1     Tea   15.0\n1    1  Coffee    NaN\n2    2  Coffee   25.0"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'item': ['Tea', 'Tea'], 'price': [12.0, 12.0]}, index=[1, 0], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n1    1  Tea   12.0\n0    2  Tea   12.0",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    2  Tea    NaN\n1    1  Tea   12.0"
  },
  {
   "want": "DataFrame({'day': [1, 2, 3, 4, 5], 'item': ['A', 'A', 'A', 'A', 'A'], 'price': [5.0, 5.0, 5.0, 6.0, 6.0]}, index=[0, 1, 2, 3, 4], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n0    1    A    5.0\n1    2    A    5.0\n2    3    A    5.0\n3    4    A    6.0\n4    5    A    6.0",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    1    A    5.0\n1    2    A    NaN\n2    3    A    NaN\n3    4    A    6.0\n4    5    A    NaN"
  },
  {
   "want": "DataFrame({'day': [1, 1, 2, 3], 'item': ['A', 'B', 'B', 'B'], 'price': [9.0, nan, nan, 4.0]}, index=[0, 1, 2, 3], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n0    1    A    9.0\n1    1    B    NaN\n2    2    B    NaN\n3    3    B    4.0",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    1    A    9.0\n1    1    B    NaN\n2    2    B    NaN\n3    3    B    4.0"
  },
  {
   "want": "DataFrame({'day': [1, 2], 'item': ['X', 'X'], 'price': [3, 4]}, index=[0, 1], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n0    1    X      3\n1    2    X      4",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    1    X      3\n1    2    X      4"
  },
  {
   "want": "DataFrame({'day': [1, 3, 1, 2], 'item': ['A', 'A', 'B', 'B'], 'price': [1.0, 1.0, 2.0, 2.0]}, index=[1, 0, 3, 2], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n1    1    A    1.0\n0    3    A    1.0\n3    1    B    2.0\n2    2    B    2.0",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    3    A    NaN\n1    1    A    1.0\n2    2    B    NaN\n3    1    B    2.0"
  },
  {
   "want": "DataFrame({'day': [1, 3, 2, 3], 'item': ['M', 'M', 'N', 'N'], 'price': [10.0, 10.0, nan, 7.0]}, index=[0, 2, 1, 3], columns=['day', 'item', 'price'])",
   "show": "   day item  price\n0    1    M   10.0\n2    3    M   10.0\n1    2    N    NaN\n3    3    N    7.0",
   "input": "fill_prices(table)\n\ntable:\n   day item  price\n0    1    M   10.0\n1    2    N    NaN\n2    3    M    NaN\n3    3    N    7.0"
  }
 ],
 "pqMonth": [
  {
   "want": "Series([150, 70], index=['2026-09', '2026-10'])",
   "show": "date\n2026-09    150\n2026-10     70",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2026-09-01     100\n1  2026-09-30      50\n2  2026-10-01      70"
  },
  {
   "want": "Series([1, 2], index=['2025-12', '2026-12'])",
   "show": "date\n2025-12    1\n2026-12    2",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2025-12-31       1\n1  2026-12-31       2"
  },
  {
   "want": "Series([9], index=['2026-01'])",
   "show": "date\n2026-01    9",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2026-01-05       9"
  },
  {
   "want": "Series([6, 12], index=['2026-01', '2026-03'])",
   "show": "date\n2026-01     6\n2026-03    12",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2026-03-01       5\n1  2026-01-01       6\n2  2026-03-09       7"
  },
  {
   "want": "Series([7], index=['2024-02'])",
   "show": "date\n2024-02    7",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2024-02-29       3\n1  2024-02-01       4"
  },
  {
   "want": "Series([20, 40], index=['2026-10', '2026-11'])",
   "show": "date\n2026-10    20\n2026-11    40",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2026-11-11      10\n1  2026-10-10      20\n2  2026-11-12      30"
  },
  {
   "want": "Series([8, 9], index=['2025-06', '2026-06'])",
   "show": "date\n2025-06    8\n2026-06    9",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2025-06-01       8\n1  2026-06-01       9"
  },
  {
   "want": "Series([3], index=['2026-07'])",
   "show": "date\n2026-07    3",
   "input": "monthly(table)\n\ntable:\n         date  amount\n0  2026-07-01       1\n1  2026-07-02       1\n2  2026-07-03       1"
  }
 ],
 "pqBack": [
  {
   "want": "([9], [3])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      1  50\n1      2  60\n2      9  70\n\nordered:\n   order  cups\n0      1     4\n1      2     5\n2      3     6"
  },
  {
   "want": "([], [])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      1   5\n\nordered:\n   order  cups\n0      1     5"
  },
  {
   "want": "([3, 4], [5, 7])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      4   1\n1      3   1\n\nordered:\n   order  cups\n0      7     1\n1      5     1"
  },
  {
   "want": "([], [1, 3])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      2   1\n\nordered:\n   order  cups\n0      1     1\n1      2     1\n2      3     1"
  },
  {
   "want": "([6, 8], [])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      8   1\n1      6   1\n2      7   1\n\nordered:\n   order  cups\n0      7     1"
  },
  {
   "want": "([10], [12])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0     10   1\n1     11   1\n\nordered:\n   order  cups\n0     11     1\n1     12     1"
  },
  {
   "want": "([], [0])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      5   2\n1      1   2\n\nordered:\n   order  cups\n0      1     1\n1      5     1\n2      0     1"
  },
  {
   "want": "([1, 3], [4, 9])",
   "input": "compare(paid, ordered)\n\npaid:\n   order  rs\n0      3   9\n1      2   9\n2      1   9\n\nordered:\n   order  cups\n0      2     1\n1      9     1\n2      4     1"
  }
 ],
 "pqGroupShare": [
  {
   "want": "DataFrame({'stand': ['Park', 'Park', 'Market'], 'amount': [30, 70, 50], 'percent': [30.0, 70.0, 100.0]}, index=[0, 1, 2], columns=['stand', 'amount', 'percent'])",
   "show": "    stand  amount  percent\n0    Park      30     30.0\n1    Park      70     70.0\n2  Market      50    100.0",
   "input": "slices(table)\n\ntable:\n    stand  amount\n0    Park      30\n1    Park      70\n2  Market      50"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A'], 'amount': [1, 2], 'percent': [33.3, 66.7]}, index=[0, 1], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     A       1     33.3\n1     A       2     66.7",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     A       1\n1     A       2"
  },
  {
   "want": "DataFrame({'stand': ['A', 'B', 'A', 'B'], 'amount': [5, 5, 15, 45], 'percent': [25.0, 10.0, 75.0, 90.0]}, index=[0, 1, 2, 3], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     A       5     25.0\n1     B       5     10.0\n2     A      15     75.0\n3     B      45     90.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     A       5\n1     B       5\n2     A      15\n3     B      45"
  },
  {
   "want": "DataFrame({'stand': ['X'], 'amount': [8], 'percent': [100.0]}, index=[0], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     X       8    100.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     X       8"
  },
  {
   "want": "DataFrame({'stand': ['H', 'S', 'H', 'S', 'H'], 'amount': [10, 10, 20, 30, 10], 'percent': [25.0, 25.0, 50.0, 75.0, 25.0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     H      10     25.0\n1     S      10     25.0\n2     H      20     50.0\n3     S      30     75.0\n4     H      10     25.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     H      10\n1     S      10\n2     H      20\n3     S      30\n4     H      10"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A'], 'amount': [0, 4], 'percent': [0.0, 100.0]}, index=[0, 1], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     A       0      0.0\n1     A       4    100.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     A       0\n1     A       4"
  },
  {
   "want": "DataFrame({'stand': ['M', 'M', 'M', 'N'], 'amount': [1, 1, 1, 7], 'percent': [33.3, 33.3, 33.3, 100.0]}, index=[0, 1, 2, 3], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     M       1     33.3\n1     M       1     33.3\n2     M       1     33.3\n3     N       7    100.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     M       1\n1     M       1\n2     M       1\n3     N       7"
  },
  {
   "want": "DataFrame({'stand': ['P', 'Q', 'P', 'Q'], 'amount': [25, 75, 75, 25], 'percent': [25.0, 75.0, 75.0, 25.0]}, index=[0, 1, 2, 3], columns=['stand', 'amount', 'percent'])",
   "show": "  stand  amount  percent\n0     P      25     25.0\n1     Q      75     75.0\n2     P      75     75.0\n3     Q      25     25.0",
   "input": "slices(table)\n\ntable:\n  stand  amount\n0     P      25\n1     Q      75\n2     P      75\n3     Q      25"
  }
 ],
 "pqDays": [
  {
   "want": "Series([5.0, 30.0], index=['Market', 'Park'])",
   "show": "stand\nMarket     5.0\nPark      30.0",
   "input": "minutes(table)\n\ntable:\n    stand              sent           arrived\n0    Park  2026-09-01 10:30  2026-09-01 10:50\n1    Park  2026-09-01 11:00  2026-09-01 11:40\n2  Market  2026-09-01 09:00  2026-09-01 09:05"
  },
  {
   "want": "Series([30.0], index=['A'])",
   "show": "stand\nA    30.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     A  2026-09-01 23:50  2026-09-02 00:20"
  },
  {
   "want": "Series([12.0], index=['A'])",
   "show": "stand\nA    12.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     A  2026-09-01 10:00  2026-09-01 10:10\n1     A  2026-09-01 10:00  2026-09-01 10:12\n2     A  2026-09-01 10:00  2026-09-01 12:00"
  },
  {
   "want": "Series([20.0, 30.0], index=['A', 'B'])",
   "show": "stand\nA    20.0\nB    30.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     B  2026-09-01 08:00  2026-09-01 08:30\n1     A  2026-09-01 08:00  2026-09-01 08:20"
  },
  {
   "want": "Series([1440.0], index=['H'])",
   "show": "stand\nH    1440.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     H  2026-09-01 08:00  2026-09-02 08:00"
  },
  {
   "want": "Series([0.0], index=['S'])",
   "show": "stand\nS    0.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     S  2026-09-05 12:00  2026-09-05 12:00"
  },
  {
   "want": "Series([120.0], index=['A'])",
   "show": "stand\nA    120.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     A  2026-09-30 23:00  2026-10-01 01:30\n1     A  2026-09-30 23:00  2026-10-01 00:30"
  },
  {
   "want": "Series([7.5, 9.0], index=['P', 'Q'])",
   "show": "stand\nP    7.5\nQ    9.0",
   "input": "minutes(table)\n\ntable:\n  stand              sent           arrived\n0     P  2026-09-01 10:00  2026-09-01 10:07\n1     Q  2026-09-01 10:00  2026-09-01 10:09\n2     P  2026-09-01 10:00  2026-09-01 10:08"
  }
 ],
 "pqSecond": [
  {
   "want": "DataFrame({'name': ['Dev'], 'team': ['A'], 'salary': [80]}, index=[2], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n2  Dev    A      80",
   "input": "second(table)\n\ntable:\n   name team  salary\n0  Anil    A      90\n1  Bela    A      70\n2   Dev    A      80\n3  Esha    B      50"
  },
  {
   "want": "DataFrame({'name': ['Dev'], 'team': ['A'], 'salary': [80]}, index=[2], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n2  Dev    A      80",
   "input": "second(table)\n\ntable:\n   name team  salary\n0  Anil    A      90\n1  Bela    A      90\n2   Dev    A      80"
  },
  {
   "want": "DataFrame({'name': [], 'team': [], 'salary': []}, index=[], columns=['name', 'team', 'salary'])",
   "show": "An empty table with the columns name, team, salary",
   "input": "second(table)\n\ntable:\n   name team  salary\n0  Anil    A      60\n1  Bela    B      60"
  },
  {
   "want": "DataFrame({'name': ['L', 'M'], 'team': ['X', 'X'], 'salary': [4, 4]}, index=[1, 2], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n1    L    X       4\n2    M    X       4",
   "input": "second(table)\n\ntable:\n  name team  salary\n0    K    X       5\n1    L    X       4\n2    M    X       4\n3    N    X       3"
  },
  {
   "want": "DataFrame({'name': ['A', 'D'], 'team': ['T', 'U'], 'salary': [1, 8]}, index=[0, 3], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n0    A    T       1\n3    D    U       8",
   "input": "second(table)\n\ntable:\n  name team  salary\n0    A    T       1\n1    B    T       2\n2    C    U       9\n3    D    U       8\n4    E    U       7"
  },
  {
   "want": "DataFrame({'name': [], 'team': [], 'salary': []}, index=[], columns=['name', 'team', 'salary'])",
   "show": "An empty table with the columns name, team, salary",
   "input": "second(table)\n\ntable:\n  name team  salary\n0    A    T      10\n1    B    T      10\n2    C    T      10"
  },
  {
   "want": "DataFrame({'name': ['T', 'U'], 'team': ['R', 'R'], 'salary': [200, 200]}, index=[3, 4], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n3    T    R     200\n4    U    R     200",
   "input": "second(table)\n\ntable:\n  name team  salary\n0    P    R     100\n1    Q    R     300\n2    S    R     300\n3    T    R     200\n4    U    R     200"
  },
  {
   "want": "DataFrame({'name': ['A', 'D'], 'team': ['M', 'N'], 'salary': [40, 20]}, index=[0, 3], columns=['name', 'team', 'salary'])",
   "show": "  name team  salary\n0    A    M      40\n3    D    N      20",
   "input": "second(table)\n\ntable:\n  name team  salary\n0    A    M      40\n1    B    N      30\n2    C    M      50\n3    D    N      20"
  }
 ],
 "pqManager": [
  {
   "want": "['Ravi']",
   "input": "above(table)\n\ntable:\n   id   name  salary  manager\n0   1   Asha      90      NaN\n1   2   Ravi      95      1.0\n2   3  Meera      60      1.0"
  },
  {
   "want": "[]",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   1    A      50      NaN\n1   2    B      50      1.0"
  },
  {
   "want": "[]",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   1    A      50      NaN"
  },
  {
   "want": "['B', 'C']",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   1    A      30      NaN\n1   2    B      40      1.0\n2   3    C      45      2.0\n3   4    D      35      2.0"
  },
  {
   "want": "['X', 'Z']",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   7    Z      10      9.0\n1   9    Y       5      NaN\n2   8    X       6      9.0"
  },
  {
   "want": "['C']",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   1    A     100      NaN\n1   2    B      90      1.0\n2   3    C      95      2.0"
  },
  {
   "want": "['Q']",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   5    P      20      6.0\n1   6    Q      30      7.0\n2   7    R      25      NaN"
  },
  {
   "want": "['B', 'C']",
   "input": "above(table)\n\ntable:\n   id name  salary  manager\n0   1    A      10      NaN\n1   2    B      11      1.0\n2   3    C      12      1.0\n3   4    D       9      1.0"
  }
 ],
 "pqLastSeen": [
  {
   "want": "DataFrame({'stand': ['A', 'A', 'A', 'A', 'A'], 'day': [1, 2, 3, 4, 5], 'cups': [10, 20, 30, 40, 50], 'before': [nan, 10.0, 15.0, 20.0, 30.0]}, index=[0, 1, 2, 3, 4], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n0     A    1    10     NaN\n1     A    2    20    10.0\n2     A    3    30    15.0\n3     A    4    40    20.0\n4     A    5    50    30.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     A    1    10\n1     A    2    20\n2     A    3    30\n3     A    4    40\n4     A    5    50"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A', 'B', 'B'], 'day': [1, 2, 1, 2], 'cups': [5, 9, 7, 11], 'before': [nan, 5.0, nan, 7.0]}, index=[0, 2, 1, 3], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n0     A    1     5     NaN\n2     A    2     9     5.0\n1     B    1     7     NaN\n3     B    2    11     7.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     A    1     5\n1     B    1     7\n2     A    2     9\n3     B    2    11"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A'], 'day': [1, 2], 'cups': [4, 8], 'before': [nan, 4.0]}, index=[1, 0], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n1     A    1     4     NaN\n0     A    2     8     4.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     A    2     8\n1     A    1     4"
  },
  {
   "want": "DataFrame({'stand': ['A'], 'day': [1], 'cups': [6], 'before': [nan]}, index=[0], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n0     A    1     6     NaN",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     A    1     6"
  },
  {
   "want": "DataFrame({'stand': ['P', 'P', 'P', 'P', 'Q'], 'day': [1, 2, 3, 4, 1], 'cups': [30, 0, 60, 30, 5], 'before': [nan, 30.0, 15.0, 30.0, nan]}, index=[0, 1, 2, 3, 4], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n0     P    1    30     NaN\n1     P    2     0    30.0\n2     P    3    60    15.0\n3     P    4    30    30.0\n4     Q    1     5     NaN",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     P    1    30\n1     P    2     0\n2     P    3    60\n3     P    4    30\n4     Q    1     5"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A', 'B', 'B', 'B'], 'day': [1, 2, 1, 2, 3], 'cups': [2, 4, 1, 3, 5], 'before': [nan, 2.0, nan, 1.0, 2.0]}, index=[1, 3, 0, 2, 4], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n1     A    1     2     NaN\n3     A    2     4     2.0\n0     B    1     1     NaN\n2     B    2     3     1.0\n4     B    3     5     2.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     B    1     1\n1     A    1     2\n2     B    2     3\n3     A    2     4\n4     B    3     5"
  },
  {
   "want": "DataFrame({'stand': ['A', 'A', 'A', 'A'], 'day': [1, 2, 3, 4], 'cups': [1, 2, 3, 4], 'before': [nan, 1.0, 1.5, 2.0]}, index=[3, 2, 1, 0], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n3     A    1     1     NaN\n2     A    2     2     1.0\n1     A    3     3     1.5\n0     A    4     4     2.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     A    4     4\n1     A    3     3\n2     A    2     2\n3     A    1     1"
  },
  {
   "want": "DataFrame({'stand': ['M', 'M', 'N', 'N'], 'day': [1, 2, 1, 2], 'cups': [100, 100, 0, 50], 'before': [nan, 100.0, nan, 0.0]}, index=[0, 1, 2, 3], columns=['stand', 'day', 'cups', 'before'])",
   "show": "  stand  day  cups  before\n0     M    1   100     NaN\n1     M    2   100   100.0\n2     N    1     0     NaN\n3     N    2    50     0.0",
   "input": "feature(table)\n\ntable:\n  stand  day  cups\n0     M    1   100\n1     M    2   100\n2     N    1     0\n3     N    2    50"
  }
 ],
 "pqSessions": [
  {
   "want": "Series([2, 1], index=['A', 'B'])",
   "show": "user\nA    2\nB    1",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    A       0\n1    A      10\n2    A      60\n3    B       5"
  },
  {
   "want": "Series([1], index=['A'])",
   "show": "user\nA    1",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    A       0\n1    A      30\n2    A      60"
  },
  {
   "want": "Series([2], index=['A'])",
   "show": "user\nA    2",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    A       0\n1    A      31"
  },
  {
   "want": "Series([2, 3], index=['A', 'B'])",
   "show": "user\nA    2\nB    3",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    B     100\n1    A       0\n2    B       0\n3    A     200\n4    B      50"
  },
  {
   "want": "Series([1], index=['A'])",
   "show": "user\nA    1",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    A       5"
  },
  {
   "want": "Series([1], index=['X'])",
   "show": "user\nX    1",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    X       0\n1    X      20\n2    X      40\n3    X      60\n4    X      80"
  },
  {
   "want": "Series([3, 1], index=['A', 'C'])",
   "show": "user\nA    3\nC    1",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    A      90\n1    A       0\n2    A      45\n3    C       1\n4    C       2"
  },
  {
   "want": "Series([2, 2], index=['P', 'Q'])",
   "show": "user\nP    2\nQ    2",
   "input": "visits(clicks)\n\nclicks:\n  user  minute\n0    P       0\n1    Q      10\n2    P      25\n3    Q      41\n4    P      56"
  }
 ],
 "pqStreak": [
  {
   "want": "Series([3, 1], index=['A', 'B'])",
   "show": "user\nA    3\nB    1",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    1\n1    A    2\n2    A    3\n3    A    7\n4    B    4\n5    B    6"
  },
  {
   "want": "Series([1], index=['A'])",
   "show": "user\nA    1",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    5"
  },
  {
   "want": "Series([3], index=['A'])",
   "show": "user\nA    3",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    3\n1    A    1\n2    A    2"
  },
  {
   "want": "Series([1], index=['A'])",
   "show": "user\nA    1",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    1\n1    A    3\n2    A    5"
  },
  {
   "want": "Series([4], index=['A'])",
   "show": "user\nA    4",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    1\n1    A    2\n2    A   10\n3    A   11\n4    A   12\n5    A   13"
  },
  {
   "want": "Series([2, 3], index=['X', 'Y'])",
   "show": "user\nX    2\nY    3",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    X    8\n1    Y    9\n2    X    9\n3    Y   10\n4    Y   11"
  },
  {
   "want": "Series([1, 1], index=['A', 'B'])",
   "show": "user\nA    1\nB    1",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    A    1\n1    B    2\n2    A    3\n3    B    4"
  },
  {
   "want": "Series([3], index=['K'])",
   "show": "user\nK    3",
   "input": "streaks(table)\n\ntable:\n  user  day\n0    K   20\n1    K   22\n2    K   21\n3    K   30\n4    K   31"
  }
 ],
 "pqTopTwo": [
  {
   "want": "Series(['Tea', 'Tea, Lassi'], index=['Market', 'Park'])",
   "show": "stand\nMarket           Tea\nPark      Tea, Lassi",
   "input": "top_two(table)\n\ntable:\n    stand    item  cups\n0    Park     Tea    30\n1    Park  Coffee    20\n2    Park   Lassi    25\n3  Market     Tea     9"
  },
  {
   "want": "Series(['y, x'], index=['A'])",
   "show": "stand\nA    y, x",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     A    x     1\n1     A    y     2"
  },
  {
   "want": "Series(['x'], index=['A'])",
   "show": "stand\nA    x",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     A    x     5"
  },
  {
   "want": "Series(['r, q', 'p, q'], index=['A', 'B'])",
   "show": "stand\nA    r, q\nB    p, q",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     A    p     1\n1     A    q     2\n2     A    r     3\n3     B    p     9\n4     B    q     8\n5     B    r     7"
  },
  {
   "want": "Series(['Tea, Bun'], index=['H'])",
   "show": "stand\nH    Tea, Bun",
   "input": "top_two(table)\n\ntable:\n  stand  item  cups\n0     H  Chai    40\n1     H   Tea    50\n2     H   Bun    45"
  },
  {
   "want": "Series(['x', 'y', 'z'], index=['A', 'B', 'C'])",
   "show": "stand\nA    x\nB    y\nC    z",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     A    x     3\n1     B    y     4\n2     C    z     5"
  },
  {
   "want": "Series(['d, b'], index=['S'])",
   "show": "stand\nS    d, b",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     S    a    10\n1     S    b    30\n2     S    c    20\n3     S    d    40"
  },
  {
   "want": "Series(['Pie, Tea', 'Bun, Tea'], index=['M', 'N'])",
   "show": "stand\nM    Pie, Tea\nN    Bun, Tea",
   "input": "top_two(table)\n\ntable:\n  stand item  cups\n0     M  Tea     7\n1     N  Tea     3\n2     M  Bun     6\n3     N  Bun     5\n4     M  Pie     8"
  }
 ],
 "pqInterpolate": [
  {
   "want": "Series([20.0, 22.0, 24.0], index=[Timestamp('2026-09-01 08:00:00'), Timestamp('2026-09-01 09:00:00'), Timestamp('2026-09-01 10:00:00')])",
   "show": "time\n2026-09-01 08:00:00    20.0\n2026-09-01 09:00:00    22.0\n2026-09-01 10:00:00    24.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 08:00    20\n1  2026-09-01 10:00    24"
  },
  {
   "want": "Series([20.0, 21.0], index=[Timestamp('2026-09-01 08:00:00'), Timestamp('2026-09-01 09:00:00')])",
   "show": "time\n2026-09-01 08:00:00    20.0\n2026-09-01 09:00:00    21.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 08:00    20\n1  2026-09-01 09:00    21"
  },
  {
   "want": "Series([18.0, 16.0, 14.0, 12.0, 10.0], index=[Timestamp('2026-09-01 22:00:00'), Timestamp('2026-09-01 23:00:00'), Timestamp('2026-09-02 00:00:00'), Timestamp('2026-09-02 01:00:00'), Timestamp('2026-09-02 02:00:00')])",
   "show": "time\n2026-09-01 22:00:00    18.0\n2026-09-01 23:00:00    16.0\n2026-09-02 00:00:00    14.0\n2026-09-02 01:00:00    12.0\n2026-09-02 02:00:00    10.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 22:00    18\n1  2026-09-02 02:00    10"
  },
  {
   "want": "Series([3.0], index=[Timestamp('2026-09-01 05:00:00')])",
   "show": "time\n2026-09-01 05:00:00    3.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 05:00     3"
  },
  {
   "want": "Series([24.0, 26.0, 28.0, 30.0], index=[Timestamp('2026-09-01 09:00:00'), Timestamp('2026-09-01 10:00:00'), Timestamp('2026-09-01 11:00:00'), Timestamp('2026-09-01 12:00:00')])",
   "show": "time\n2026-09-01 09:00:00    24.0\n2026-09-01 10:00:00    26.0\n2026-09-01 11:00:00    28.0\n2026-09-01 12:00:00    30.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 12:00    30\n1  2026-09-01 09:00    24"
  },
  {
   "want": "Series([0.0, 3.0, 6.0, 9.0, 7.0, 5.0], index=[Timestamp('2026-09-01 00:00:00'), Timestamp('2026-09-01 01:00:00'), Timestamp('2026-09-01 02:00:00'), Timestamp('2026-09-01 03:00:00'), Timestamp('2026-09-01 04:00:00'), Timestamp('2026-09-01 05:00:00')])",
   "show": "time\n2026-09-01 00:00:00    0.0\n2026-09-01 01:00:00    3.0\n2026-09-01 02:00:00    6.0\n2026-09-01 03:00:00    9.0\n2026-09-01 04:00:00    7.0\n2026-09-01 05:00:00    5.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 00:00     0\n1  2026-09-01 03:00     9\n2  2026-09-01 05:00     5"
  },
  {
   "want": "Series([7.0, 7.0, 7.0, 7.0], index=[Timestamp('2026-09-01 01:00:00'), Timestamp('2026-09-01 02:00:00'), Timestamp('2026-09-01 03:00:00'), Timestamp('2026-09-01 04:00:00')])",
   "show": "time\n2026-09-01 01:00:00    7.0\n2026-09-01 02:00:00    7.0\n2026-09-01 03:00:00    7.0\n2026-09-01 04:00:00    7.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-01 01:00     7\n1  2026-09-01 04:00     7"
  },
  {
   "want": "Series([10.0, 15.0, 20.0], index=[Timestamp('2026-09-30 23:00:00'), Timestamp('2026-10-01 00:00:00'), Timestamp('2026-10-01 01:00:00')])",
   "show": "time\n2026-09-30 23:00:00    10.0\n2026-10-01 00:00:00    15.0\n2026-10-01 01:00:00    20.0\nFreq: h",
   "input": "hourly(table)\n\ntable:\n               time  heat\n0  2026-09-30 23:00    10\n1  2026-10-01 01:00    20"
  }
 ],
 "pqTogether": [
  {
   "want": "DataFrame({'item_x': ['Bun', 'Bun', 'Chai'], 'item_y': ['Chai', 'Tea', 'Tea'], 'times': [1, 2, 1]}, index=[0, 1, 2], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0    Bun   Chai      1\n1    Bun    Tea      2\n2   Chai    Tea      1",
   "input": "pairs(table)\n\ntable:\n   order  item\n0      1   Tea\n1      1   Bun\n2      2   Tea\n3      2   Bun\n4      2  Chai\n5      3   Tea"
  },
  {
   "want": "DataFrame({'item_x': ['A'], 'item_y': ['B'], 'times': [1]}, index=[0], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      A      B      1",
   "input": "pairs(table)\n\ntable:\n   order item\n0      1    A\n1      1    B"
  },
  {
   "want": "DataFrame({'item_x': ['A', 'A', 'B'], 'item_y': ['B', 'C', 'C'], 'times': [1, 1, 1]}, index=[0, 1, 2], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      A      B      1\n1      A      C      1\n2      B      C      1",
   "input": "pairs(table)\n\ntable:\n   order item\n0      1    C\n1      1    B\n2      1    A"
  },
  {
   "want": "DataFrame({'item_x': ['A'], 'item_y': ['B'], 'times': [3]}, index=[0], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      A      B      3",
   "input": "pairs(table)\n\ntable:\n   order item\n0      1    A\n1      1    B\n2      2    B\n3      2    A\n4      3    B\n5      3    A"
  },
  {
   "want": "DataFrame({'item_x': ['Bun', 'Pie'], 'item_y': ['Pie', 'Tea'], 'times': [1, 1]}, index=[0, 1], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0    Bun    Pie      1\n1    Pie    Tea      1",
   "input": "pairs(table)\n\ntable:\n   order item\n0      5  Tea\n1      5  Pie\n2      6  Pie\n3      6  Bun"
  },
  {
   "want": "DataFrame({'item_x': ['X', 'X', 'Y'], 'item_y': ['Y', 'Z', 'Z'], 'times': [1, 1, 1]}, index=[0, 1, 2], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      X      Y      1\n1      X      Z      1\n2      Y      Z      1",
   "input": "pairs(table)\n\ntable:\n   order item\n0      1    X\n1      1    Y\n2      2    X\n3      2    Z\n4      3    Y\n5      3    Z"
  },
  {
   "want": "DataFrame({'item_x': ['C'], 'item_y': ['D'], 'times': [2]}, index=[0], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      C      D      2",
   "input": "pairs(table)\n\ntable:\n   order item\n0      9    D\n1      9    C\n2      8    C\n3      7    D\n4      7    C"
  },
  {
   "want": "DataFrame({'item_x': ['P', 'P', 'Q'], 'item_y': ['Q', 'R', 'R'], 'times': [1, 1, 3]}, index=[0, 1, 2], columns=['item_x', 'item_y', 'times'])",
   "show": "  item_x item_y  times\n0      P      Q      1\n1      P      R      1\n2      Q      R      3",
   "input": "pairs(table)\n\ntable:\n   order item\n0      1    P\n1      1    Q\n2      1    R\n3      2    Q\n4      2    R\n5      3    Q\n6      3    R"
  }
 ],
 "pqCohort": [
  {
   "want": "DataFrame({0: [2, 1], 1: [1, 0], 2: [0, 1]}, index=[1, 2], columns=[0, 1, 2])",
   "show": "age     0  1  2\ncohort         \n1       2  1  0\n2       1  0  1",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      1\n1        A      2\n2        B      1\n3        C      2\n4        C      4"
  },
  {
   "want": "DataFrame({0: [1]}, index=[1], columns=[0])",
   "show": "age     0\ncohort   \n1       1",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      1\n1        A      1\n2        A      1"
  },
  {
   "want": "DataFrame({0: [2], 1: [2]}, index=[3], columns=[0, 1])",
   "show": "age     0  1\ncohort      \n3       2  2",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      3\n1        B      3\n2        A      4\n3        B      4"
  },
  {
   "want": "DataFrame({0: [1], 3: [1]}, index=[2], columns=[0, 3])",
   "show": "age     0  3\ncohort      \n2       1  1",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      5\n1        A      2"
  },
  {
   "want": "DataFrame({0: [1, 1, 1]}, index=[1, 2, 3], columns=[0])",
   "show": "age     0\ncohort   \n1       1\n2       1\n3       1",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      1\n1        B      2\n2        C      3"
  },
  {
   "want": "DataFrame({0: [3], 2: [2]}, index=[1], columns=[0, 2])",
   "show": "age     0  2\ncohort      \n1       3  2",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        A      1\n1        A      3\n2        B      1\n3        B      3\n4        C      1"
  },
  {
   "want": "DataFrame({0: [2], 1: [1], 2: [1]}, index=[7], columns=[0, 1, 2])",
   "show": "age     0  1  2\ncohort         \n7       2  1  1",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        X      7\n1        Y      7\n2        X      8\n3        X      8\n4        Y      9"
  },
  {
   "want": "DataFrame({0: [2, 1], 1: [1, 1], 3: [1, 0]}, index=[1, 2], columns=[0, 1, 3])",
   "show": "age     0  1  3\ncohort         \n1       2  1  1\n2       1  1  0",
   "input": "cohorts(table)\n\ntable:\n  customer  month\n0        P      1\n1        Q      1\n2        R      2\n3        P      2\n4        R      3\n5        Q      4"
  }
 ],
 "pqTarget": [
  {
   "want": "Series([0.5, 1.0, 0.5, 0.75], index=[0, 1, 2, 3])",
   "show": "0    0.50\n1    1.00\n2    0.50\n3    0.75",
   "input": "encode(table)\n\ntable:\n   city  bought\n0  Pune       1\n1  Pune       0\n2  Pune       1\n3   Goa       1"
  },
  {
   "want": "Series([0.3333333333333333, 0.3333333333333333, 0.6666666666666666, 0.6666666666666666], index=[0, 1, 2, 3])",
   "show": "0    0.333333\n1    0.333333\n2    0.666667\n3    0.666667",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    A       1\n1    A       1\n2    A       0\n3    A       0"
  },
  {
   "want": "Series([0.5, 0.5], index=[0, 1])",
   "show": "0    0.5\n1    0.5",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    A       1\n1    B       0"
  },
  {
   "want": "Series([0.0, 0.0, 1.0, 1.0], index=[0, 1, 2, 3])",
   "show": "0    0.0\n1    0.0\n2    1.0\n3    1.0",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    A       0\n1    A       0\n2    B       1\n3    B       1"
  },
  {
   "want": "Series([0.0, 1.0, 0.5, 0.5, 0.5, 0.0], index=[0, 1, 2, 3, 4, 5])",
   "show": "0    0.0\n1    1.0\n2    0.5\n3    0.5\n4    0.5\n5    0.0",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    X       1\n1    X       0\n2    Y       1\n3    Z       0\n4    Z       0\n5    Z       1"
  },
  {
   "want": "Series([0.0, 1.0], index=[0, 1])",
   "show": "0    0.0\n1    1.0",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    A       1\n1    A       0"
  },
  {
   "want": "Series([1.0, 1.0, 1.0, 0.75], index=[0, 1, 2, 3])",
   "show": "0    1.00\n1    1.00\n2    1.00\n3    0.75",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    P       1\n1    P       1\n2    P       1\n3    Q       0"
  },
  {
   "want": "Series([1.0, 1.0, 0.5, 1.0, 0.5], index=[0, 1, 2, 3, 4])",
   "show": "0    1.0\n1    1.0\n2    0.5\n3    1.0\n4    0.5",
   "input": "encode(table)\n\ntable:\n  city  bought\n0    M       0\n1    N       1\n2    M       1\n3    N       1\n4    M       1"
  }
 ],
 "pqOverlap": [
  {
   "want": "2",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0     10   12\n1     11   13\n2     12   14"
  },
  {
   "want": "1",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0      9   10"
  },
  {
   "want": "1",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0     10   12\n1     12   14\n2     14   16"
  },
  {
   "want": "3",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0      8   18\n1      9   10\n2      9   11\n3     10   12"
  },
  {
   "want": "4",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0      1    5\n1      2    6\n2      3    7\n3      4    8"
  },
  {
   "want": "2",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0     10   11\n1     15   16\n2     10   11"
  },
  {
   "want": "3",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0     12   20\n1     13   14\n2     14   15\n3     13   15"
  },
  {
   "want": "2",
   "input": "most(bookings)\n\nbookings:\n   start  end\n0      5    9\n1      1    3\n2      2    6\n3      3    4"
  }
 ],
 "pqFunnel": [
  {
   "want": "DataFrame({'step': ['open', 'cart', 'pay'], 'users': [3, 2, 1], 'rate': [1.0, 0.67, 0.5]}, index=[0, 1, 2], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      3  1.00\n1  cart      2  0.67\n2   pay      1  0.50",
   "input": "funnel(events, [\"open\", \"cart\", \"pay\"])\n\nevents:\n  user  step\n0    A  open\n1    A  cart\n2    A   pay\n3    B  open\n4    B  cart\n5    C  open"
  },
  {
   "want": "DataFrame({'step': ['open', 'cart'], 'users': [2, 1], 'rate': [1.0, 0.5]}, index=[0, 1], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      2   1.0\n1  cart      1   0.5",
   "input": "funnel(events, [\"open\", \"cart\"])\n\nevents:\n  user  step\n0    A  open\n1    A  open\n2    B  open\n3    A  cart"
  },
  {
   "want": "DataFrame({'step': ['open', 'cart'], 'users': [3, 1], 'rate': [1.0, 0.33]}, index=[0, 1], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      3  1.00\n1  cart      1  0.33",
   "input": "funnel(events, [\"open\", \"cart\"])\n\nevents:\n  user  step\n0    A  open\n1    B  open\n2    C  open\n3    A  cart\n4    D  cart"
  },
  {
   "want": "DataFrame({'step': ['open', 'cart', 'pay'], 'users': [2, 1, 1], 'rate': [1.0, 0.5, 1.0]}, index=[0, 1, 2], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      2   1.0\n1  cart      1   0.5\n2   pay      1   1.0",
   "input": "funnel(events, [\"open\", \"cart\", \"pay\"])\n\nevents:\n  user  step\n0    A  open\n1    A   pay\n2    B  open\n3    B  cart\n4    B   pay"
  },
  {
   "want": "DataFrame({'step': ['s1', 's2', 's3'], 'users': [3, 2, 1], 'rate': [1.0, 0.67, 0.5]}, index=[0, 1, 2], columns=['step', 'users', 'rate'])",
   "show": "  step  users  rate\n0   s1      3  1.00\n1   s2      2  0.67\n2   s3      1  0.50",
   "input": "funnel(events, [\"s1\", \"s2\", \"s3\"])\n\nevents:\n  user step\n0    A   s1\n1    B   s1\n2    C   s1\n3    A   s2\n4    B   s2\n5    A   s3"
  },
  {
   "want": "DataFrame({'step': ['open'], 'users': [1], 'rate': [1.0]}, index=[0], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      1   1.0",
   "input": "funnel(events, [\"open\"])\n\nevents:\n  user  step\n0    X  open"
  },
  {
   "want": "DataFrame({'step': ['open', 'cart', 'pay'], 'users': [1, 1, 1], 'rate': [1.0, 1.0, 1.0]}, index=[0, 1, 2], columns=['step', 'users', 'rate'])",
   "show": "   step  users  rate\n0  open      1   1.0\n1  cart      1   1.0\n2   pay      1   1.0",
   "input": "funnel(events, [\"open\", \"cart\", \"pay\"])\n\nevents:\n  user  step\n0    A  open\n1    A  cart\n2    A  cart\n3    A   pay\n4    A   pay"
  },
  {
   "want": "DataFrame({'step': ['a', 'b', 'c'], 'users': [4, 3, 2], 'rate': [1.0, 0.75, 0.67]}, index=[0, 1, 2], columns=['step', 'users', 'rate'])",
   "show": "  step  users  rate\n0    a      4  1.00\n1    b      3  0.75\n2    c      2  0.67",
   "input": "funnel(events, [\"a\", \"b\", \"c\"])\n\nevents:\n  user step\n0    P    a\n1    Q    a\n2    R    a\n3    S    a\n4    P    b\n5    Q    b\n6    R    b\n7    P    c\n8    Q    c\n9    S    c"
  }
 ],
 "pqTwoKeys": [
  {
   "want": "Series([20.0, 20.0, 40.0, 30.0], index=[0, 1, 2, 3])",
   "show": "0    20.0\n1    20.0\n2    40.0\n3    30.0",
   "input": "fill(table)\n\ntable:\n    stand item  cups\n0    Park  Tea  20.0\n1    Park  Tea   NaN\n2  Market  Tea  40.0\n3  Harbor  Tea   NaN"
  },
  {
   "want": "Series([6.0, 4.0, 8.0], index=[0, 1, 2])",
   "show": "0    6.0\n1    4.0\n2    8.0",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     A    x   NaN\n1     A    x   4.0\n2     A    x   8.0"
  },
  {
   "want": "Series([10.0, 20.0, 30.0], index=[0, 1, 2])",
   "show": "0    10.0\n1    20.0\n2    30.0",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     A    x  10.0\n1     A    y   NaN\n2     B    x  30.0"
  },
  {
   "want": "Series([1.0, 3.0, 8.0, 3.0], index=[0, 1, 2, 3])",
   "show": "0    1.0\n1    3.0\n2    8.0\n3    3.0",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     A    x   1.0\n1     B    x   3.0\n2     C    x   8.0\n3     D    x   NaN"
  },
  {
   "want": "Series([5, 6], index=[0, 1])",
   "show": "0    5\n1    6",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     A    x     5\n1     B    y     6"
  },
  {
   "want": "Series([2.0, 2.0, 10.0, 10.0, 6.0], index=[0, 1, 2, 3, 4])",
   "show": "0     2.0\n1     2.0\n2    10.0\n3    10.0\n4     6.0",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     A    x   NaN\n1     A    x   2.0\n2     B    x  10.0\n3     B    x   NaN\n4     B    y   NaN"
  },
  {
   "want": "Series([7.0, 9.0, 8.0, 100.0, 3.0, 3.0], index=[0, 1, 2, 3, 4, 5])",
   "show": "0      7.0\n1      9.0\n2      8.0\n3    100.0\n4      3.0\n5      3.0",
   "input": "fill(table)\n\ntable:\n  stand item   cups\n0     M    t    7.0\n1     M    t    9.0\n2     M    t    NaN\n3     N    t  100.0\n4     N    c    3.0\n5     M    c    NaN"
  },
  {
   "want": "Series([0.0, 0.0, 50.0, 20.0, 20.0], index=[0, 1, 2, 3, 4])",
   "show": "0     0.0\n1     0.0\n2    50.0\n3    20.0\n4    20.0",
   "input": "fill(table)\n\ntable:\n  stand item  cups\n0     P    q   0.0\n1     P    q   NaN\n2     Q    q  50.0\n3     R    r  20.0\n4     Q    r   NaN"
  }
 ],
 "pqConfusion": [
  {
   "want": "DataFrame({'precision': [1.0, 0.6666666666666666], 'recall': [0.5, 1.0]}, index=['cat', 'dog'], columns=['precision', 'recall'])",
   "show": "       precision  recall\ntruth                   \ncat     1.000000     0.5\ndog     0.666667     1.0",
   "input": "scores(table)\n\ntable:\n  truth guess\n0   cat   cat\n1   cat   dog\n2   dog   dog\n3   dog   dog"
  },
  {
   "want": "DataFrame({'precision': [1.0, 1.0], 'recall': [1.0, 1.0]}, index=['a', 'b'], columns=['precision', 'recall'])",
   "show": "       precision  recall\ntruth                   \na            1.0     1.0\nb            1.0     1.0",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     a     a\n1     b     b"
  },
  {
   "want": "DataFrame({'precision': [0.0, 0.5], 'recall': [0.0, 1.0]}, index=['a', 'b'], columns=['precision', 'recall'])",
   "show": "       precision  recall\ntruth                   \na            0.0     0.0\nb            0.5     1.0",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     a     b\n1     b     b"
  },
  {
   "want": "DataFrame({'precision': [0.6666666666666666, 0.0, 1.0], 'recall': [0.6666666666666666, 0.0, 1.0]}, index=['x', 'y', 'z'], columns=['precision', 'recall'])",
   "show": "       precision    recall\ntruth                     \nx       0.666667  0.666667\ny       0.000000  0.000000\nz       1.000000  1.000000",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     x     x\n1     x     x\n2     x     y\n3     y     x\n4     z     z"
  },
  {
   "want": "DataFrame({'precision': [0.6666666666666666, 0.5], 'recall': [0.6666666666666666, 0.5]}, index=['ham', 'spam'], columns=['precision', 'recall'])",
   "show": "       precision    recall\ntruth                     \nham     0.666667  0.666667\nspam    0.500000  0.500000",
   "input": "scores(table)\n\ntable:\n  truth guess\n0  spam   ham\n1  spam  spam\n2   ham   ham\n3   ham   ham\n4   ham  spam"
  },
  {
   "want": "DataFrame({'precision': [0.0, 0.0], 'recall': [0.0, 0.0]}, index=['a', 'b'], columns=['precision', 'recall'])",
   "show": "       precision  recall\ntruth                   \na            0.0     0.0\nb            0.0     0.0",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     a     b\n1     b     a"
  },
  {
   "want": "DataFrame({'precision': [0.6666666666666666, 0.0, 0.5], 'recall': [0.6666666666666666, 0.0, 1.0]}, index=['a', 'b', 'c'], columns=['precision', 'recall'])",
   "show": "       precision    recall\ntruth                     \na       0.666667  0.666667\nb       0.000000  0.000000\nc       0.500000  1.000000",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     a     a\n1     a     a\n2     a     c\n3     b     a\n4     c     c"
  },
  {
   "want": "DataFrame({'precision': [0.6666666666666666, 0.6666666666666666], 'recall': [0.6666666666666666, 0.6666666666666666]}, index=['k', 'm'], columns=['precision', 'recall'])",
   "show": "       precision    recall\ntruth                     \nk       0.666667  0.666667\nm       0.666667  0.666667",
   "input": "scores(table)\n\ntable:\n  truth guess\n0     k     k\n1     k     m\n2     m     m\n3     m     k\n4     m     m\n5     k     k"
  }
 ],
 "pqPeriods": [
  {
   "want": "DataFrame({'item': ['Tea', 'Tea'], 'price': [15, 18], 'start': [1, 3], 'end': [3.0, nan]}, index=[0, 2], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0  Tea     15      1  3.0\n2  Tea     18      3  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0  Tea    1     15\n1  Tea    2     15\n2  Tea    3     18\n3  Tea    4     18"
  },
  {
   "want": "DataFrame({'item': ['Tea', 'Tea', 'Tea'], 'price': [15, 18, 15], 'start': [1, 2, 3], 'end': [2.0, 3.0, nan]}, index=[0, 1, 2], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0  Tea     15      1  2.0\n1  Tea     18      2  3.0\n2  Tea     15      3  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0  Tea    1     15\n1  Tea    2     18\n2  Tea    3     15"
  },
  {
   "want": "DataFrame({'item': ['Tea'], 'price': [15], 'start': [5], 'end': [nan]}, index=[0], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0  Tea     15      5  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0  Tea    5     15"
  },
  {
   "want": "DataFrame({'item': ['Lassi', 'Lassi', 'Tea', 'Tea'], 'price': [40, 45, 15, 18], 'start': [1, 2, 1, 3], 'end': [2.0, nan, 3.0, nan]}, index=[2, 3, 1, 0], columns=['item', 'price', 'start', 'end'])",
   "show": "    item  price  start  end\n2  Lassi     40      1  2.0\n3  Lassi     45      2  NaN\n1    Tea     15      1  3.0\n0    Tea     18      3  NaN",
   "input": "periods(log)\n\nlog:\n    item  day  price\n0    Tea    3     18\n1    Tea    1     15\n2  Lassi    1     40\n3  Lassi    2     45"
  },
  {
   "want": "DataFrame({'item': ['A', 'B', 'B'], 'price': [10, 10, 12], 'start': [1, 1, 2], 'end': [nan, 2.0, nan]}, index=[0, 1, 3], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0    A     10      1  NaN\n1    B     10      1  2.0\n3    B     12      2  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0    A    1     10\n1    B    1     10\n2    A    2     10\n3    B    2     12"
  },
  {
   "want": "DataFrame({'item': ['A'], 'price': [7], 'start': [1], 'end': [nan]}, index=[0], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0    A      7      1  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0    A    1      7\n1    A    2      7\n2    A    3      7"
  },
  {
   "want": "DataFrame({'item': ['A', 'A', 'A'], 'price': [2, 1, 2], 'start': [1, 2, 4], 'end': [2.0, 4.0, nan]}, index=[3, 1, 0], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n3    A      2      1  2.0\n1    A      1      2  4.0\n0    A      2      4  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0    A    4      2\n1    A    2      1\n2    A    3      1\n3    A    1      2"
  },
  {
   "want": "DataFrame({'item': ['X', 'X', 'Y', 'Y'], 'price': [5, 6, 6, 5], 'start': [1, 9, 2, 8], 'end': [9.0, nan, 8.0, nan]}, index=[0, 1, 2, 4], columns=['item', 'price', 'start', 'end'])",
   "show": "  item  price  start  end\n0    X      5      1  9.0\n1    X      6      9  NaN\n2    Y      6      2  8.0\n4    Y      5      8  NaN",
   "input": "periods(log)\n\nlog:\n  item  day  price\n0    X    1      5\n1    X    9      6\n2    Y    2      6\n3    Y    3      6\n4    Y    8      5"
  }
 ],
 "pqLeak": [
  {
   "want": "DataFrame({'customer': ['A', 'A', 'A', 'B'], 'day': [1, 4, 9, 2], 'amount': [50, 30, 20, 70], 'count': [0, 1, 2, 0], 'spent': [0, 50, 80, 0], 'since': [-1.0, 3.0, 5.0, -1.0]}, index=[0, 1, 2, 3], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n0        A    1      50      0      0   -1.0\n1        A    4      30      1     50    3.0\n2        A    9      20      2     80    5.0\n3        B    2      70      0      0   -1.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        A    1      50\n1        A    4      30\n2        A    9      20\n3        B    2      70"
  },
  {
   "want": "DataFrame({'customer': ['A', 'A'], 'day': [3, 5], 'amount': [20, 10], 'count': [0, 1], 'spent': [0, 20], 'since': [-1.0, 2.0]}, index=[1, 0], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n1        A    3      20      0      0   -1.0\n0        A    5      10      1     20    2.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        A    5      10\n1        A    3      20"
  },
  {
   "want": "DataFrame({'customer': ['C'], 'day': [7], 'amount': [99], 'count': [0], 'spent': [0], 'since': [-1.0]}, index=[0], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n0        C    7      99      0      0   -1.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        C    7      99"
  },
  {
   "want": "DataFrame({'customer': ['A', 'A', 'B', 'B'], 'day': [1, 2, 1, 5], 'amount': [10, 30, 20, 40], 'count': [0, 1, 0, 1], 'spent': [0, 10, 0, 20], 'since': [-1.0, 1.0, -1.0, 4.0]}, index=[0, 2, 1, 3], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n0        A    1      10      0      0   -1.0\n2        A    2      30      1     10    1.0\n1        B    1      20      0      0   -1.0\n3        B    5      40      1     20    4.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        A    1      10\n1        B    1      20\n2        A    2      30\n3        B    5      40"
  },
  {
   "want": "DataFrame({'customer': ['X', 'X', 'X'], 'day': [10, 20, 40], 'amount': [5, 5, 5], 'count': [0, 1, 2], 'spent': [0, 5, 10], 'since': [-1.0, 10.0, 20.0]}, index=[0, 1, 2], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n0        X   10       5      0      0   -1.0\n1        X   20       5      1      5   10.0\n2        X   40       5      2     10   20.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        X   10       5\n1        X   20       5\n2        X   40       5"
  },
  {
   "want": "DataFrame({'customer': ['A', 'B', 'B'], 'day': [2, 1, 3], 'amount': [2, 3, 1], 'count': [0, 0, 1], 'spent': [0, 0, 3], 'since': [-1.0, -1.0, 2.0]}, index=[1, 2, 0], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n1        A    2       2      0      0   -1.0\n2        B    1       3      0      0   -1.0\n0        B    3       1      1      3    2.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        B    3       1\n1        A    2       2\n2        B    1       3"
  },
  {
   "want": "DataFrame({'customer': ['M', 'M', 'M'], 'day': [1, 2, 3], 'amount': [0, 8, 0], 'count': [0, 1, 2], 'spent': [0, 0, 8], 'since': [-1.0, 1.0, 1.0]}, index=[0, 1, 2], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n0        M    1       0      0      0   -1.0\n1        M    2       8      1      0    1.0\n2        M    3       0      2      8    1.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        M    1       0\n1        M    2       8\n2        M    3       0"
  },
  {
   "want": "DataFrame({'customer': ['K', 'K', 'K', 'L', 'L'], 'day': [5, 6, 9, 6, 8], 'amount': [50, 60, 90, 70, 80], 'count': [0, 1, 2, 0, 1], 'spent': [0, 50, 110, 0, 70], 'since': [-1.0, 1.0, 3.0, -1.0, 2.0]}, index=[2, 0, 4, 1, 3], columns=['customer', 'day', 'amount', 'count', 'spent', 'since'])",
   "show": "  customer  day  amount  count  spent  since\n2        K    5      50      0      0   -1.0\n0        K    6      60      1     50    1.0\n4        K    9      90      2    110    3.0\n1        L    6      70      0      0   -1.0\n3        L    8      80      1     70    2.0",
   "input": "features(orders)\n\norders:\n  customer  day  amount\n0        K    6      60\n1        L    6      70\n2        K    5      50\n3        L    8      80\n4        K    9      90"
  }
 ]
};
