"use client";
import Link from "next/link";
import { useEffect, useState, type ReactNode } from "react";
import { Logo } from "./Logo";
import { ThemeButton } from "./Theme";

type Props = {
  /** Sections of this page ("#draw") or other pages ("/basics/..."). */
  links: { href: string; name: string }[];
  /** The current page, when the links are pages. */
  here?: string;
  action?: { href: string; name: string };
  /** Takes the place of the links where they don’t fit. */
  menu?: ReactNode;
};

export function Nav({ links, here: page, action, menu }: Props) {
  const [here, setHere] = useState(page);
  const [dark, setDark] = useState(false);
  const [away, setAway] = useState(false);
  const [glass, setGlass] = useState(false);
  const key = links.map((l) => l.href).join();
  useEffect(() => {
    const spy = new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && setHere(`#${e.target.id}`)), { rootMargin: "-40% 0px -55% 0px" });
    key.split(",").forEach((h) => { const el = h.startsWith("#") && document.getElementById(h.slice(1)); if (el) spy.observe(el); });
    // The bar takes on the tone of whichever scene is behind it.
    const scenes = [...document.querySelectorAll<HTMLElement>(".scene")];
    let last = scrollY;
    const tone = () => {
      // Out of the way while reading down, back as soon as you scroll up.
      const y = scrollY;
      setGlass(y > 24);
      if (y < 90) setAway(false); else if (Math.abs(y - last) > 6) setAway(y > last);
      if (Math.abs(y - last) > 6) last = y;
      const s = scenes.find((el) => { const q = el.getBoundingClientRect(); return q.top <= 38 && q.bottom > 38; });
      if (s) setDark(s.classList.contains("dark"));
    };
    tone();
    addEventListener("scroll", tone, { passive: true });
    addEventListener("resize", tone);
    return () => { spy.disconnect(); removeEventListener("scroll", tone); removeEventListener("resize", tone); };
  }, [key]);
  return (
    <>
      <i className="progress" aria-hidden />
      <header className={`nav${menu ? " with-menu" : ""}${dark ? " dark" : ""}${away ? " away" : ""}${glass ? " glass" : ""}`} onFocus={() => setAway(false)}>
        <Link className="mark" href="/"><Logo /></Link>
        {links.length > 0 && <nav aria-label={page ? "Lessons" : "On this page"}>
          {links.map(({ href, name }) => href.startsWith("#")
            ? <a key={href} href={href} aria-current={here === href ? "true" : undefined}>{name}</a>
            : <Link key={href} href={href} className={href.startsWith("/#") ? "up" : undefined} aria-current={here === href ? "page" : undefined}>{name}</Link>)}
        </nav>}
        {menu}
        <ThemeButton />
        {action && <Link className="btn" href={action.href}>{action.name}</Link>}
      </header>
    </>
  );
}
