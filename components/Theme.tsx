"use client";
import { useEffect } from "react";
import { flip, tintBrowser } from "@/lib/theme";

export function ThemeButton() {
  useEffect(tintBrowser, []);
  return (
    <button className="theme" aria-label="Switch between light and dark" onClick={(e) => { const r = e.currentTarget.getBoundingClientRect(); flip(r.left + r.width / 2, r.top + r.height / 2); }}>
      <svg viewBox="0 0 24 24" aria-hidden><g className="sun"><circle cx="12" cy="12" r="4.200" /><path d="M12 2.800v2.400M12 18.800v2.400M2.800 12h2.400M18.800 12h2.400M5.500 5.500l1.700 1.700M16.800 16.800l1.700 1.700M5.500 18.500l1.700-1.700M16.800 7.200l1.700-1.700" /></g><path className="moon" transform="translate(0.4 -0.4)" d="M19.500 14.200A8 8 0 0 1 9.800 4.500a8 8 0 1 0 9.700 9.700Z" /></svg><span className="to-light">Light</span><span className="to-dark">Dark</span>
    </button>
  );
}
