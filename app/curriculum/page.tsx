import type { Metadata } from "next";
import { Contours } from "@/components/Contours";
import { Curriculum } from "@/components/Curriculum";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = { title: "Curriculum", description: "Every section of NeuralGrad, from the basics of AI to language models, agents and safety: what is open now, and what comes next." };

export default function Page() {
  return (
    <>
      <Nav links={[]} />
      <main id="top" className="home">
        <Contours />
        <section id="curriculum" className="scene">
          <div className="wrap">
            <h1 className="home-head">The whole curriculum</h1>
            <p className="home-sub">Start with the two live sections. The others open one after another.</p>
            <Curriculum />
          </div>
        </section>
      </main>
    </>
  );
}
