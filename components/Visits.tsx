"use client";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { opened } from "@/lib/place";

export function Visits() {
  const path = usePathname();
  useEffect(() => opened(path), [path]);
  return null;
}
