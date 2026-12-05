"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";

/** Infinite CSS loops on the site. Each is paused while it is off-screen, so a page
    at rest does no animation work outside the viewport. */
const LOOPS = ".animate-marquee, .animate-marquee-vertical, .svg-travel, .svg-ping";

export function OffscreenAnimationPauser() {
  const pathname = usePathname();

  useEffect(() => {
    const io = new IntersectionObserver(
      (entries) => {
        for (const e of entries) {
          (e.target as HTMLElement).dataset.offscreen = e.isIntersecting ? "0" : "1";
        }
      },
      { rootMargin: "200px" }
    );
    const seen = new WeakSet<Element>();
    const scan = () => {
      document.querySelectorAll(LOOPS).forEach((el) => {
        if (seen.has(el)) return;
        seen.add(el);
        io.observe(el);
      });
    };
    scan();
    // Sections that mount after hydration (lazy or revealed on scroll) are picked up late.
    const late = window.setTimeout(scan, 1500);
    return () => {
      window.clearTimeout(late);
      io.disconnect();
    };
  }, [pathname]);

  return null;
}
