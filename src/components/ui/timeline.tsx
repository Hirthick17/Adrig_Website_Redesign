"use client";

import {
  useScroll,
  useTransform,
  motion,
} from "framer-motion";
import React, { useEffect, useRef, useState } from "react";

interface TimelineEntry {
  title: string;
  content: React.ReactNode;
}

export const Timeline = ({ data }: { data: TimelineEntry[] }) => {
  const ref = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const [height, setHeight] = useState(0);

  useEffect(() => {
    if (!ref.current) return;
    const updateHeight = () => {
      if (ref.current) {
        setHeight(ref.current.offsetHeight);
      }
    };
    updateHeight();

    const resizeObserver = new ResizeObserver(updateHeight);
    resizeObserver.observe(ref.current);
    window.addEventListener("resize", updateHeight);

    return () => {
      resizeObserver.disconnect();
      window.removeEventListener("resize", updateHeight);
    };
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 15%", "end 85%"],
  });

  const heightTransform = useTransform(scrollYProgress, [0, 1], [0, height]);
  const opacityTransform = useTransform(scrollYProgress, [0, 0.1], [0, 1]);

  return (
    <div className="w-full px-5 font-sans sm:px-8 md:px-10" ref={containerRef}>
      <div ref={ref} className="relative mx-auto max-w-7xl pb-20">
        {data.map((item, index) => (
          <div
            key={index}
            className="relative min-h-[72vh] py-8 md:min-h-[76vh] md:py-10"
          >
            <div className="sticky top-24 z-20 flex justify-center">
              <div className="w-full max-w-6xl">
                <div className="mb-4 flex items-center gap-3 md:mb-6">
                  <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-slate-200/80 bg-white shadow-md">
                    <div className="h-4 w-4 rounded-full bg-[#1463FF]" />
                  </div>
                  <h3 className="text-xl font-semibold tracking-tight text-slate-900 md:text-3xl">
                    {item.title}
                  </h3>
                </div>

                <div className="origin-center">
                  {item.content}
                </div>
              </div>
            </div>
          </div>
        ))}

        <div
          style={{ height: height + "px" }}
          className="absolute left-8 top-0 hidden w-0.5 overflow-hidden bg-linear-to-b from-transparent from-0% via-slate-200 to-transparent to-99% mask-[linear-gradient(to_bottom,transparent_0%,black_10%,black_90%,transparent_100%)] md:block"
        >
          <motion.div
            style={{ height: heightTransform, opacity: opacityTransform }}
            className="absolute inset-x-0 top-0 w-0.5 rounded-full bg-linear-to-t from-[#1463FF] via-[#347DFF] to-transparent"
          />
        </div>
      </div>
    </div>
  );
};

export default Timeline;
