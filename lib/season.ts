/** The season of the fourth stand, for Descriptive statistics: cups of tea on 90 days. Made up once and written down here, because the text and the exercises quote its numbers.
    Each list is in the order of the notebook. The first nine dry days are the example that returns in every lesson; 135 is the day of the town festival. */
export const dry = [48, 55, 42, 57, 135, 50, 45, 56, 52, 22, 25, 28, 55, 52, 52, 50, 45, 48, 57, 63, 60, 59, 56, 52, 55, 56, 49, 48, 54, 55, 59, 49, 51, 59, 45, 53, 53, 46, 45, 49, 63, 53, 53, 41, 52, 54, 55, 58, 57, 50, 48, 49, 48, 46, 51, 46, 51, 55, 59, 62];
export const rainy = [33, 30, 36, 31, 32, 37, 34, 35, 37, 26, 19, 25, 27, 25, 24, 24, 23, 25, 27, 17, 23, 22, 26, 20, 23, 25, 21, 28, 28, 27];
/** Umbrellas that the shop next door sold on the same days. Inside each kind of day, they have nothing to do with the cups. */
export const dryUmbrellas = [1, 0, 2, 0, 1, 4, 0, 3, 0, 2, 2, 0, 0, 0, 3, 1, 0, 0, 1, 1, 0, 0, 0, 1, 0, 0, 4, 0, 0, 0, 3, 1, 1, 1, 0, 1, 0, 1, 1, 0, 0, 0, 2, 2, 0, 4, 3, 1, 3, 4, 0, 1, 0, 0, 3, 0, 0, 0, 3, 4];
export const rainyUmbrellas = [6, 8, 9, 9, 9, 10, 10, 10, 7, 9, 10, 8, 9, 6, 8, 7, 10, 10, 8, 8, 10, 9, 9, 10, 9, 7, 7, 8, 8, 6];
export const season = [...dry, ...rainy];
export const nine = dry.slice(0, 9);

/** Below this number of cups, tea alone doesn’t pay the rent of 300 rupees (from the first lesson of Basic math). */
export const pays = 30;

export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0);
export const mean = (a: number[]) => sum(a) / a.length;
/** The mean of the squared deviations, divided by n. */
export const variance = (a: number[]) => { const m = mean(a); return sum(a.map((v) => (v - m) ** 2)) / a.length; };
export const sd = (a: number[]) => Math.sqrt(variance(a));
/** A quantile as in NumPy and Pandas: the position 1 + (n − 1)p in the sorted list, and between two values a part of the way. */
export const quantile = (a: number[], p: number) => { const s = [...a].sort((x, y) => x - y), h = (s.length - 1) * p, j = Math.floor(h + 1e-9), t = h - j; return s[j] + (t > 1e-9 ? t * (s[j + 1] - s[j]) : 0); };
export const correlation = (x: number[], y: number[]) => { const a = mean(x), b = mean(y); return sum(x.map((v, i) => (v - a) * (y[i] - b))) / x.length / (sd(x) * sd(y)); };
