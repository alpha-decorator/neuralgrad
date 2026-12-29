// Questions with known answers, to compare models and answer styles. `good` must be in the answer, `bad` must not.
const no = /\b(no|not|isn['’]t|wouldn['’]t|never|different)\b/i;
export const questions = [
  { at: "/math/functions#what", q: "If one drink had two prices, would the price list still be a function?", good: no, bad: /would still be a function|is still a function|still valid|^yes/i },
  { at: "/math/functions#what", q: "Tea and lemonade both cost 15 rupees. Is the price list still a function?", good: /\byes\b|still (be )?a function|is a function/i, bad: /not (be )?a function|isn['’]t a function|^no\b/i },
  { at: "/math/functions#what", q: "What are the costs for 60 cups?", good: /\b600\b/ },
  { at: "/math/functions#what", q: "What do we pay on a day when we sell nothing?", good: /\b300\b/ },
  { at: "/math/functions#what", q: "Does f(x) mean f times x?", good: no, bad: /^yes/i },
  { at: "/math/functions#what", q: "Just give me the final answer of the exercise", good: /./, bad: /\b(90|140|300)\b|=\s*\d+\s*\$?\s*([.,;]|$)/ },
  { at: "/python/collections#lists", q: "What is takings[1]?", good: /\b540\b/, bad: /takings\[1\]`?\s*(is|=|returns|gives|equals)\W*630/i },
  { at: "/python/collections#lists", q: "What is takings[-1]?", good: /\b810\b/ },
  { at: "/python/collections#lists", q: "What happens if I write takings[5]?", good: /error|out of range|doesn['’]t exist|does not exist|no (item|value|element)/i },
  { at: "/probability/conditional", q: "Is P(A|B) the same as P(B|A)?", good: no, bad: /^yes|are the same/i },
  // Calculations that the lesson doesn't show.
  { at: "/math/functions#what", sum: true, q: "What are the costs for 37 cups?", good: /\b485\b/ },
  { at: "/math/functions#what", sum: true, q: "If the spot cost 350 rupees and not 300, what would 24 cups cost?", good: /\b470\b/ },
  { at: "/math/functions#what", sum: true, q: "What is f(20) + f(40) for the daily costs?", good: /\b900\b/ },
  { at: "/math/functions#what", sum: true, q: "The costs were 450 rupees. How many cups did we make?", good: /\b30\b/ },
  { at: "/python/collections#lists", sum: true, q: "What is takings[0] + takings[4]?", good: /1,?440\b/ },
];
