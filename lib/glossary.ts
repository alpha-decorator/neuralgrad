import type { Args } from "./args";
import type { Book } from "./course";
import { args as matplotlibArgs } from "./matplotlib-args";
import { terms as matplotlibTerms } from "./matplotlib-terms";
import { args as matplotlibDeepArgs } from "./matplotlib-deep-args";
import { terms as matplotlibDeepTerms } from "./matplotlib-deep-terms";
import { args as numpyArgs } from "./numpy-args";
import { terms as numpyTerms } from "./numpy-terms";
import { args as numpyDeepArgs } from "./numpy-deep-args";
import { terms as numpyDeepTerms } from "./numpy-deep-terms";
import { args as pandasArgs } from "./pandas-args";
import { terms as pandasTerms } from "./pandas-terms";
import { args as pandasDeepArgs } from "./pandas-deep-args";
import { terms as pandasDeepTerms } from "./pandas-deep-terms";
import { args as pythonArgs } from "./python-args";
import { terms as pythonTerms } from "./python-terms";
import { args as pythonDeepArgs } from "./python-deep-args";
import { terms as pythonDeepTerms } from "./python-deep-terms";

type Terms = Record<string, [string, string][] | undefined>;
const all: Partial<Record<Book, { args: Args; terms: Terms }>> = {
  python: { args: pythonArgs, terms: pythonTerms },
  pythonDeep: { args: pythonDeepArgs, terms: pythonDeepTerms },
  numpy: { args: numpyArgs, terms: numpyTerms },
  numpyDeep: { args: numpyDeepArgs, terms: numpyDeepTerms },
  pandas: { args: pandasArgs, terms: pandasTerms },
  pandasDeep: { args: pandasDeepArgs, terms: pandasDeepTerms },
  matplotlib: { args: matplotlibArgs, terms: matplotlibTerms },
  matplotlibDeep: { args: matplotlibDeepArgs, terms: matplotlibDeepTerms },
};
/** The functions and terms of one lesson. Import this only on the server: together, the books are large, and a lesson needs only its own. */
export function glossary(book: Book, href: string) {
  const start = `${href.split("/").pop()}/`, own = <T,>(r: Record<string, T> = {}) => Object.fromEntries(Object.entries(r).filter(([k]) => k.startsWith(start)));
  return { args: own(all[book]?.args), terms: own(all[book]?.terms) };
}
