"use client";
import Link, { useLinkStatus } from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { read, readFirst, watch } from "@/lib/account";
import { begun, latest } from "@/lib/place";
import { groups } from "@/lib/subjects";
import { Arrow } from "./Arrow";

const known = new Set(groups.flatMap((g) => g.subjects).flatMap((s) => [...s.lessons, ...s.deep]).map((l) => l.href));

/** While the lesson is on its way, a small ball moves in the place of the arrow. */
const Wait = ({ arrow }: { arrow: boolean }) => { const { pending } = useLinkStatus(); return <>{arrow && <Arrow />}{pending && <i className="btn-wait" aria-hidden />}</>; };

/** The main button of the home page. New visitors start with the first lesson. Whoever has begun, with or without an account, goes on with the last lesson, or chooses one if it can’t be found. */
export function Start({ className = "btn", arrow = false }: { className?: string; arrow?: boolean }) {
  const { user } = useSyncExternalStore(watch, read, readFirst), [last, setLast] = useState<string | null>(null), [old, setOld] = useState(false);
  useEffect(() => {
    const look = () => { const l = latest(); setLast(l && known.has(l) ? l : null); setOld(begun()); };
    look(); addEventListener("progress", look);
    return () => removeEventListener("progress", look);
  }, []);
  const on = !!user || old;
  return <Link className={className} href={on ? last ?? "/curriculum" : "/basics/what-is-ml"}>{on ? "Continue learning" : "Start learning"}<Wait arrow={arrow} /></Link>;
}
