import Link from "next/link";
import { Logo } from "./Logo";
import { WhoLink } from "./Who";

export function Footer() {
  return (
    <footer className="scene footer">
      <div className="wrap">
        <Link className="footer-mark" href="/"><Logo /></Link>
        <nav aria-label="Site"><Link href="/curriculum">Curriculum</Link><Link href="/#vision">Vision</Link><WhoLink /></nav>
        <p>Lesson data is simulated. © 2026 NeuralGrad</p>
      </div>
    </footer>
  );
}
