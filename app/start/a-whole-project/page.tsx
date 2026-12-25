import type { Metadata } from "next";
import { Canteen } from "@/components/Canteen";
import { Lesson } from "@/components/Lesson";

export const metadata: Metadata = { title: "The machine learning workflow", description: "Take one machine learning idea from question to daily use." };

export default function Page() {
  return (
    <Lesson takeaway="Question, data, model, check, use. Then go around again.">
      <section className="scene tint hero"><div className="wrap">
        <h1>The machine learning workflow</h1>
        <p className="lead">You’re in charge of the school canteen’s first model. Make five decisions.</p>
        <Canteen />
        <p className="fine">The canteen data is simulated.</p>
      </div></section>
    </Lesson>
  );
}
