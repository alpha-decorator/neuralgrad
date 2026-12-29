import type { Metadata } from "next";
import { Dust } from "@/components/Dust";
import { Account } from "@/components/Account";
import { Nav } from "@/components/Nav";

export const metadata: Metadata = { title: "Your account" };

export default function Page() {
  return (
    <>
      <Nav links={[{ href: "/#curriculum", name: "Curriculum" }]} />
      <main id="top" className="scene airy entry">
        <div className="air" aria-hidden><Dust /></div>
        <Account />
      </main>
    </>
  );
}
