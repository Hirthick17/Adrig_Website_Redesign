"use client";

import { useEffect, type RefObject } from "react";

/**
 * Pinned horizontal tracks (/services, /team) map vertical scroll to slides.
 * If the visitor stops between two slides, both are half visible with cut
 * headings. When scrolling settles inside the pinned range, ease to the
 * nearest whole slide. Slide k sits at progress k / (count - 1).
 */
export function useSnapToSlides(
  ref: RefObject<HTMLElement | null>,
  count: number,
  enabled: boolean,
) {
  useEffect(() => {
    if (!enabled || count < 2) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let timer: number | undefined;

    const settle = () => {
      const el = ref.current;
      if (!el) return;
      const range = el.offsetHeight - window.innerHeight;
      if (range <= 0) return;
      const scrolled = -el.getBoundingClientRect().top;
      if (scrolled <= 0 || scrolled >= range) return; // not pinned right now
      const step = range / (count - 1);
      const target = Math.round(scrolled / step) * step;
      if (Math.abs(target - scrolled) < 4) return;
      window.scrollTo({ top: window.scrollY + (target - scrolled), behavior: "smooth" });
    };

    const onScroll = () => {
      window.clearTimeout(timer);
      timer = window.setTimeout(settle, 180);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.clearTimeout(timer);
    };
  }, [ref, count, enabled]);
}
