import type { ReactNode } from "react";

/** A remark beside the main text. Only these three kinds, so that readers learn to recognize them. */
export const Note = ({ is, children }: { is: "Common mistake" | "Good practice" | "In machine learning"; children: ReactNode }) => (
  <aside className={`aside ${is.split(" ").pop()}`}><strong>{is}</strong>{children}</aside>
);
