"use client";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Arrow } from "./Arrow";
import { Logo } from "./Logo";
import { ThemeButton } from "./Theme";
import { Who } from "./Who";

type Props = {
  /** Sections of this page ("#draw") or other pages ("/basics/..."). */
  links: { href: string; name: string }[];
  /** The current page, when the links are pages. */
  here?: string;
  /** The other lessons, when a book has too many for the header: a button that opens the contents. */
  more?: boolean;
  /** The next subject, on the last lesson of a book. */
  next?: { href: string; name: string };
  /** The main button, on the home page. */
  action?: ReactNode;
  /** Stands beside the logo: the open subject, and the way to the others. */
  subject?: ReactNode;
  /** Takes the place of the links where they don’t fit. */
  menu?: ReactNode;
};

export function Nav({ links, here: page, action, subject, more, next, menu }: Props) {
  const [here, setHere] = useState(page);
  const [dark, setDark] = useState(false);
  const [away, setAway] = useState(false);
  const [snap, setSnap] = useState(false);
  const [glass, setGlass] = useState(false);
  const key = links.map((l) => l.href).join();
  useEffect(() => {
    const spy = new IntersectionObserver((es) => es.forEach((e) => { const id = `#${e.target.id}`; setHere((h) => (e.isIntersecting ? id : h === id ? undefined : h)); }), { rootMargin: "-40% 0px -55% 0px" });
    key.split(",").forEach((h) => { const el = h.startsWith("#") && document.getElementById(h.slice(1)); if (el) spy.observe(el); });
    // The bar takes on the tone of whichever scene is behind it.
    const scenes = [...document.querySelectorAll<HTMLElement>(".scene")];
    const root = document.documentElement;
    let last = scrollY, from = last, down = false, tall = root.scrollHeight;
    const look = () => {
      // Out of the way while reading down, back when the reader scrolls up. Only their own scrolling counts:
      // not a jump from the contents list (data-jump), and not a page that grew or shrank above them.
      const h = root.scrollHeight, y = Math.max(0, Math.min(scrollY, h - innerHeight));
      setGlass(y > 24);
      // A new topic opens at the top. The bar is simply there again, without sliding in.
      if (y < 90) { if (last - y > 150) setSnap(true); setAway(false); from = y; }
      else if ("jump" in root.dataset || h !== tall) from = y;
      else if (y !== last) {
        if (y > last !== down) { down = y > last; from = last; }
        if (Math.abs(y - from) > (down ? 12 : 40)) { setAway(down); setSnap(false); }
      }
      last = y; tall = h;
      const s = scenes.find((el) => { const q = el.getBoundingClientRect(); return q.top <= 38 && q.bottom > 38; });
      if (s) setDark(s.classList.contains("dark"));
    };
    look();
    addEventListener("scroll", look, { passive: true });
    addEventListener("resize", look);
    return () => { spy.disconnect(); removeEventListener("scroll", look); removeEventListener("resize", look); };
  }, [key]);
  return (
    <>
      <i className="progress" aria-hidden />
      <header className={`nav${menu ? " with-menu" : ""}${dark ? " dark" : ""}${away ? " away" : ""}${snap ? " snap" : ""}${glass ? " glass" : ""}`} onFocus={() => setAway(false)}>
        <Link className="mark" href="/"><Logo /></Link>
        {subject}
        {links.length > 0 && <nav aria-label={page ? "Lessons" : "On this page"}>
          {links.map(({ href, name }) => href.startsWith("#")
            ? <a key={href} href={href} aria-current={here === href ? "true" : undefined}>{name}</a>
            : <Link key={href} href={href} className={href.startsWith("/curriculum") && page ? "up" : undefined} aria-current={here === href ? "page" : undefined}>{name}</Link>)}
          {next && <Link className="nav-next" href={next.href} aria-label={`Next subject: ${next.name}`}>{next.name}<Arrow /></Link>}
          {more && <button className="nav-more" popoverTarget="menu">More<svg viewBox="0 0 16 16" aria-hidden><path d="M4 6.5l4 4 4-4" /></svg></button>}
        </nav>}
        {menu}
        <Who />
        <ThemeButton />
        {action}
      </header>
    </>
  );
}
