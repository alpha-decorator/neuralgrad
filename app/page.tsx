import { Curriculum } from "@/components/Curriculum";
import { Nav } from "@/components/Nav";
import { Paint } from "@/components/Paint";

const start = "/basics/what-is-ml";

export default function Home() {
  return (
    <>
      <Nav links={[{ href: "#curriculum", name: "Curriculum" }]} action={{ href: start, name: "Start" }} />
      <main id="top" className="home">
        <Paint start={start} />
        <section id="curriculum" className="scene">
          <div className="wrap">
            <header className="home-head"><h2>From your first idea <br />to deep learning</h2><p>Four sections, in order. Open one to see its lessons. Your progress is saved in this browser.</p></header>
            <Curriculum />
          </div>
        </section>
      </main>
    </>
  );
}
