import { Touch } from "@/components/Touch";
import type { Metadata, Viewport } from "next";
import { Inter } from "next/font/google";
import "katex/dist/katex.min.css";
import { Footer } from "@/components/Footer";
import { TutorLoad } from "@/components/TutorLoad";
import { Visits } from "@/components/Visits";
import { earlyIn } from "@/lib/account";
import { earlyLite, earlyPhone } from "@/lib/power";
import { early } from "@/lib/theme";
import "./globals.css";

// Apple devices use San Francisco. Its licence doesn't allow serving it to others, so they get Inter.
const inter = Inter({ subsets: ["latin"], axes: ["opsz"], variable: "--inter" });

export const metadata: Metadata = {
  metadataBase: new URL("https://neuralgrad.com"),
  title: { default: "NeuralGrad | See how AI really works", template: "%s | NeuralGrad" },
  description: "NeuralGrad turns AI into lessons you can touch. See the idea, run the code, and work out the math.",
  // Quiet launch: remove this line when the site goes public.
  robots: { index: false, follow: false },
};
export const viewport: Viewport = { themeColor: "#0a0b0e" };

export default function Layout({ children }: { children: React.ReactNode }) {
  return <html lang="en" className={inter.variable} data-theme="dark" suppressHydrationWarning><body><script dangerouslySetInnerHTML={{ __html: [early, earlyLite, earlyPhone, earlyIn].join(";") }} />{children}<Touch /><Footer /><Visits /><TutorLoad /></body></html>;
}
