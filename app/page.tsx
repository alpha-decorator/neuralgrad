import { Curriculum } from "@/components/Curriculum";
import { Dust } from "@/components/Dust";
import { Nav } from "@/components/Nav";
import { Paint } from "@/components/Paint";

const start = "/basics/what-is-ml";

export default function Home() {
  return (
    <>
      <Nav links={[]} />
      <main id="top" className="home">
        <div className="air" aria-hidden><Dust /></div>
        <Paint start={start} />
        <section id="curriculum" className="scene">
          <div className="wrap">
            <h2 className="home-head">From your first idea to deep learning</h2>
            <Curriculum />
          </div>
        </section>
      </main>
    </>
  );
}
