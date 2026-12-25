import Link from "next/link";
import { basics, sections } from "@/lib/course";
import { Logo } from "./Logo";

export function Footer() {
  return (
    <footer className="scene footer">
      <div className="wrap">
        <div className="footer-top">
          <div className="footer-brand">
            <Link href="/"><Logo /></Link>
            <p>Interactive lessons in artificial intelligence, from first principles to working models.</p>
          </div>
          <nav aria-label="Lessons">
            <h2>Basics of AI and ML</h2>
            <ul>{basics.map((l) => <li key={l.href}><Link href={l.href}>{l.name}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Curriculum">
            <h2>Curriculum</h2>
            <ul>{sections.map((s) => <li key={s.id}><a href={`/#${s.id}`}>{s.name}</a></li>)}</ul>
          </nav>
        </div>
        <div className="footer-end">
          <p>© 2026 NeuralGrad</p>
          <p>Lesson datasets are simulated for teaching.</p>
        </div>
      </div>
    </footer>
  );
}
