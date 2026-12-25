import Link from "next/link";
import { basics } from "@/lib/course";

export function Footer() {
  return (
    <footer className="scene footer">
      <div className="wrap">
        <nav aria-label="Lessons">{basics.map((l) => <Link key={l.href} href={l.href}>{l.name}</Link>)}<a href="/#curriculum">Curriculum</a></nav>
        <p>Lesson data is simulated. © 2026 NeuralGrad</p>
      </div>
    </footer>
  );
}
