"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";

import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useScroll,
  useSpring,
} from "framer-motion";

import type { ProblemStep, ServiceKey } from "@/content/services";
import { PROBLEM_VISUALS } from "@/content/problem-visuals";
import { ProblemInfographic } from "@/components/ds/problem-infographics";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Problem scenes are 16:10 (1600×1000). Thin 4px frame; the image fills it edge to edge. */
function ProblemImage({ src, alt }: { src: string; alt: string }) {
  return (
    <div className="ds-frame w-full">
      <div className="ds-media aspect-[16/10] w-full">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="(max-width: 1024px) 100vw, 760px"
          className="object-cover"
          unoptimized={src.startsWith("http")}
        />
      </div>
    </div>
  );
}

function StepIndex({ index, total }: { index: number; total: number }) {
  return (
    <span className="ds-meta tabular-nums">
      {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
    </span>
  );
}

export function ProblemStory({
  title,
  description,
  steps,
  serviceKey,
  problemImages,
}: {
  title: string;
  description: string;
  steps: ProblemStep[];
  serviceKey?: string;
  problemImages?: string[];
}) {
  const storyRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const images = problemImages?.length ? problemImages : [];
  const imageFor = (i: number) => (images.length ? images[i % images.length] : undefined);
  const activeStep = steps[activeIndex] ?? steps[0];
  const activeImage = imageFor(activeIndex);
  const visuals = serviceKey ? PROBLEM_VISUALS[serviceKey as ServiceKey] : undefined;
  const visualFor = (i: number) => visuals?.[i];

  const { scrollYProgress } = useScroll({
    target: storyRef,
    offset: ["start start", "end end"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 90,
    damping: 24,
    mass: 0.35,
  });

  useMotionValueEvent(scrollYProgress, "change", (progress) => {
    if (!steps.length) return;
    const next = Math.max(0, Math.min(steps.length - 1, Math.floor(progress * steps.length)));
    setActiveIndex(next);
  });

  if (!steps.length) return null;

  const jumpTo = (index: number) => {
    const root = storyRef.current;
    if (!root) return;
    const available = root.offsetHeight - window.innerHeight;
    const ratio = steps.length <= 1 ? 0 : index / (steps.length - 1);
    window.scrollTo({ top: root.offsetTop + available * ratio, behavior: "smooth" });
  };

  return (
    <section id="problem" className="relative">
      {/* ── Intro ─────────────────────────────────────────── */}
      <div className="shell pt-[var(--ds-section)]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.35 }}
          transition={{ duration: 0.6, ease: EASE }}
          className="ds-head"
        >
          <p className="ds-eyebrow">The problem</p>
          <h2 className="ds-h2 mt-5">{title}</h2>
          <p className="ds-lead mt-6">{description}</p>
        </motion.div>
      </div>

      {/* ── Desktop: pinned story ─────────────────────────── */}
      <div
        ref={storyRef}
        className="relative hidden lg:block"
        style={{ height: `${Math.max(steps.length * 92, 276)}vh` }}
      >
        <div className="sticky top-[88px] flex h-[calc(100svh-88px)] items-center">
          <div className="shell w-full">
            <div className="ds-card grid grid-cols-12 items-stretch gap-12 overflow-hidden p-10 xl:p-12">
              {/* Copy */}
              <div className="col-span-5 flex h-full min-h-[460px] flex-col">
                <StepIndex index={activeIndex} total={steps.length} />

                <div className="mt-5 mb-8">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeStep.title}
                      initial={{ opacity: 0, y: 14 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -14 }}
                      transition={{ duration: 0.38, ease: EASE }}
                    >
                      <h3 className="ds-h3">{activeStep.title}</h3>
                      <p className="ds-body mt-3">{activeStep.description}</p>
                      {visualFor(activeIndex) && (
                        <ProblemInfographic v={visualFor(activeIndex)!} className="mt-8" />
                      )}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <div className="mt-auto">
                  <div className="h-[3px] w-full overflow-hidden rounded-full bg-[var(--ds-accent-soft)]">
                    <motion.div
                      style={{ scaleX: smoothProgress, transformOrigin: "left" }}
                      className="h-full w-full bg-[var(--ds-accent)]"
                    />
                  </div>

                  <div className="mt-4 flex items-center gap-6">
                    {steps.map((step, index) => (
                      <button
                        key={`${step.title}-progress`}
                        type="button"
                        onClick={() => jumpTo(index)}
                        aria-label={`Show problem ${index + 1}: ${step.title}`}
                        className={`text-[13px] font-medium tabular-nums transition-colors duration-300 ${
                          index === activeIndex
                            ? "text-[var(--ds-accent)]"
                            : "text-slate-400 hover:text-slate-700"
                        }`}
                      >
                        {String(index + 1).padStart(2, "0")}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Image */}
              <div className="col-span-7 self-center">
                <AnimatePresence mode="wait">
                  {activeImage && (
                    <motion.div
                      key={`${activeIndex}-${activeImage}`}
                      initial={{ opacity: 0, scale: 0.985 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 1.015 }}
                      transition={{ duration: 0.45, ease: EASE }}
                    >
                      <ProblemImage src={activeImage} alt={activeStep.title} />
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* ── Mobile / tablet: stacked panels ───────────────── */}
      <div className="shell space-y-14 pb-[var(--ds-section)] lg:hidden">
        {steps.map((step, index) => {
          const image = imageFor(index);
          return (
            <motion.article
              key={step.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="ds-card p-5 sm:p-7"
            >
              {image && <ProblemImage src={image} alt={step.title} />}
              <div className="mt-6">
                <StepIndex index={index} total={steps.length} />
                <h3 className="ds-title mt-2">{step.title}</h3>
                <p className="ds-body mt-3">{step.description}</p>
                {visualFor(index) && <ProblemInfographic v={visualFor(index)!} className="mt-7" />}
              </div>
            </motion.article>
          );
        })}
      </div>

      {/* Desktop spacing after the pinned story */}
      <div className="hidden h-[var(--ds-section)] lg:block" aria-hidden="true" />
    </section>
  );
}

export default ProblemStory;
