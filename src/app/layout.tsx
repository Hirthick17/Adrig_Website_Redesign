import type { Metadata } from "next";
import { Geist } from "next/font/google";
import "./globals.css";
import CornerNav from "@/components/CornerNav";
import Footer from "@/components/Footer";
import { HomeFlowBackground } from "@/components/home/HomeFlowBackground";
import { OffscreenAnimationPauser } from "@/components/OffscreenAnimationPauser";
import { cn } from "@/lib/utils";

// The site's only typeface. Exposed as --font-sans; font-inter / font-poppins
// utilities are aliased to it in globals.css.
const geist = Geist({ subsets: ["latin"], variable: "--font-sans", display: "swap" });

export const metadata: Metadata = {
  title: {
    default: "ADRIG AI Technologies",
    template: "%s · ADRIG AI Technologies",
  },
  description:
    "ADRIG builds AI, automation, software and data systems for businesses that want to evolve.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={cn("font-sans", geist.variable)}>
      <body className="font-sans antialiased">
        {/* One shared background for every page (fixed, no layout footprint). */}
        <div aria-hidden="true" className="pointer-events-none fixed inset-0 -z-10 h-screen w-full overflow-hidden">
          <HomeFlowBackground />
        </div>
        <OffscreenAnimationPauser />
        <CornerNav />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
