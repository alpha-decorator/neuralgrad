import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "katex/dist/katex.min.css";
import "./globals.css";

// Apple devices use San Francisco. Its licence doesn't allow serving it to others, so they get Inter.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--inter" });

export const metadata: Metadata = {
  title: "Linear regression | NeuralGrad",
  description: "Learn linear regression by drawing the line yourself, then breaking it with difficult data.",
  // Quiet launch: remove this line when the site goes public.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#08090c" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={inter.variable}><body>{children}</body></html>;
}
