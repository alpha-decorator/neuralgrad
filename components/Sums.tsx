import type { Problem } from "@/lib/math-problems";
import { rich } from "@/lib/say";
import { Solve } from "./Solve";

/** Math problems with their formulas rendered on the server. `level` is for a whole set; otherwise each problem names its own. */
export const Sums = ({ of, level }: { of: Problem[]; level?: string }) => of.map((p) => (
  <Solve key={p.id} id={p.id} title={p.title} level={level ?? p.level ?? "Easy"} ask={rich(p.ask)} hint={rich(p.hint)} steps={p.steps.map(rich)}
    fields={p.fields.map((f) => ({ label: f.label && rich(f.label), answer: f.answer }))} slips={p.slips.map((s) => ({ got: s.got, teach: rich(s.teach) }))} />
));
