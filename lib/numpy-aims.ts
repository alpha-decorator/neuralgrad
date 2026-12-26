/** Puzzles in which the learner types an index, and the cells it selects light up. `answer` is checked by `npm run check-code`. */
export type Aim = { say: string; hint: string; answer: string; on: (row: number, column: number) => boolean };
export const AIM_ROWS = 6, AIM_COLUMNS = 8;
export const aims: Record<"slices" | "masks", Aim[]> = {
  slices: [
    { say: "One cell", hint: "First the row, then the column. Both start at 0.", answer: "2, 5", on: (r, c) => r === 2 && c === 5 },
    { say: "One whole row", hint: "One number is enough. It always means the row.", answer: "4", on: (r) => r === 4 },
    { say: "One whole column", hint: "A colon stands for all the rows.", answer: ":, 3", on: (_, c) => c === 3 },
    { say: "The first two rows", hint: ":2 means up to, but not including, 2.", answer: ":2", on: (r) => r < 2 },
    { say: "A block in the middle", hint: "Two slices, one for the rows and one for the columns.", answer: "2:4, 3:6", on: (r, c) => r >= 2 && r < 4 && c >= 3 && c < 6 },
    { say: "The last two columns", hint: "-2: means from the second to last on.", answer: ":, -2:", on: (_, c) => c >= 6 },
    { say: "Every second column", hint: "The third part of a slice is the step: ::2.", answer: ":, ::2", on: (_, c) => c % 2 === 0 },
    { say: "A grid of dots", hint: "Both slices need a start of 1 and a step of 2.", answer: "1::2, 1::2", on: (r, c) => r % 2 === 1 && c % 2 === 1 },
  ],
  masks: [
    { say: "Everything above 40", hint: "Write the condition itself between the brackets: a > 40.", answer: "a > 40", on: (r, c) => r * 8 + c > 40 },
    { say: "Every multiple of 5", hint: "The remainder is 0: a % 5 == 0.", answer: "a % 5 == 0", on: (r, c) => (r * 8 + c) % 5 === 0 },
    { say: "From 10 to 20, both included", hint: "Two conditions, each in its own brackets, joined with &.", answer: "(a >= 10) & (a <= 20)", on: (r, c) => r * 8 + c >= 10 && r * 8 + c <= 20 },
    { say: "Below 4, or above 43", hint: "Join two conditions with |, each in brackets.", answer: "(a < 4) | (a > 43)", on: (r, c) => r * 8 + c < 4 || r * 8 + c > 43 },
  ],
};
