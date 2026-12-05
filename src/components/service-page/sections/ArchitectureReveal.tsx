"use client";

import React, { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

import { cn } from "@/lib/utils";
import { BRANDS, LogoTag } from "@/components/ds/brands";
import { PipelineStageVisual } from "@/components/ds/pipeline-visuals";
import { PIPELINES } from "@/content/pipelines";
import type { ServiceKey } from "@/content/services";

const EASE = [0.22, 1, 0.36, 1] as const;
const AUTO_MS = 7000;

/**
 * "How it works": five stages, each shown as a worked example (the message,
 * record, query or block that stage handles), with the real tools that do the
 * work. Auto-advances while in view until the visitor picks a stage.
 */
export function ArchitectureReveal({ serviceKey }: { serviceKey: ServiceKey }) {
  const pipeline = PIPELINES[serviceKey];
  const stages = pipeline.stages;

  const [active, setActive] = useState(0);
  const [held, setHeld] = useState(false); // hover / focus pauses
  const [chosen, setChosen] = useState(false); // a click stops autoplay for good
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!inView || held || chosen || reduce || stages.length < 2) return;
    const t = window.setTimeout(() => setActive((i) => (i + 1) % stages.length), AUTO_MS);
    return () => window.clearTimeout(t);
  }, [active, inView, held, chosen, reduce, stages.length]);

  const listRef = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const list = listRef.current;
    const tab = list?.children[active + 2] as HTMLElement | undefined;
    if (!list || !tab || list.scrollWidth <= list.clientWidth) return;
    list.scrollTo({ left: tab.offsetLeft - 16, behavior: reduce ? "auto" : "smooth" });
  }, [active, reduce]);

  const go = (i: number) => {
    setChosen(true);
    setActive((i + stages.length) % stages.length);
  };

  const stage = stages[active];
  const n = (i: number) => String(i + 1).padStart(2, "0");

  return (
    <section id="architecture" className="ds-section">
      <div className="shell relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="ds-head"
        >
          <p className="ds-eyebrow">How it works</p>
          <h2 className="ds-h2 mt-5">{pipeline.title}</h2>
          <p className="ds-lead mt-6">{pipeline.lead}</p>
        </motion.div>

        <motion.div
          ref={ref}
          initial={{ opacity: 0, y: 36 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.8, ease: EASE }}
          onMouseEnter={() => setHeld(true)}
          onMouseLeave={() => setHeld(false)}
          onFocusCapture={() => setHeld(true)}
          onBlurCapture={() => setHeld(false)}
          className="ds-card overflow-hidden"
        >
          {/* Stepper */}
          <div className="border-b border-[var(--ds-line)] px-4 pt-6 sm:px-8 lg:px-10">
            <ol ref={listRef} className="relative -mx-1 flex snap-x gap-2 overflow-x-auto px-1 pb-6 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible" role="tablist" aria-label="Pipeline stages">
              <span aria-hidden="true" className="absolute left-[34px] right-[34px] top-[19px] hidden h-px bg-[var(--ds-line)] lg:block" />
              <motion.span
                aria-hidden="true"
                className="absolute left-[34px] top-[19px] hidden h-px origin-left bg-[var(--ds-accent)] lg:block"
                style={{ right: 34 }}
                animate={{ scaleX: stages.length > 1 ? active / (stages.length - 1) : 1 }}
                transition={{ duration: 0.5, ease: EASE }}
              />
              {stages.map((s, i) => {
                const on = i === active;
                const done = i < active;
                return (
                  <li key={s.id} className="relative min-w-[150px] snap-start lg:min-w-0">
                    <button
                      type="button"
                      role="tab"
                      aria-selected={on}
                      aria-controls="pipeline-stage"
                      onClick={() => go(i)}
                      className={cn(
                        "group flex w-full flex-col items-start rounded-[14px] p-2 text-left transition-colors duration-200",
                        on ? "bg-[var(--ds-accent-soft)]" : "hover:bg-[#F5F8FC]"
                      )}
                    >
                      <span
                        className={cn(
                          "relative z-10 flex h-[26px] min-w-[26px] items-center justify-center rounded-full border px-1.5 text-[12px] font-semibold tabular-nums transition-colors duration-300",
                          on && "border-[var(--ds-accent)] bg-[var(--ds-accent)] text-white",
                          done && "border-[#BFD4FF] bg-white text-[var(--ds-accent)]",
                          !on && !done && "border-[var(--ds-line)] bg-white text-[#8A97AD]"
                        )}
                      >
                        {n(i)}
                      </span>
                      <span className={cn("mt-3 text-[15px] font-semibold leading-snug transition-colors", on ? "text-[var(--ds-ink)]" : done ? "text-[#3B4A63]" : "text-[#8A97AD] group-hover:text-[#3B4A63]")}>
                        {s.label}
                      </span>
                      <span className="mt-2 flex h-4 items-center gap-1.5">
                        {s.tools?.slice(0, 4).map((t) => {
                          const { Icon, color, name } = BRANDS[t];
                          return <Icon key={t} aria-label={name} className={cn("h-4 w-4 transition-opacity", on ? "opacity-100" : "opacity-45 grayscale group-hover:opacity-80")} style={{ color }} />;
                        })}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ol>
          </div>

          {/* Active stage */}
          <div id="pipeline-stage" role="tabpanel" className="grid grid-cols-[minmax(0,1fr)] gap-8 px-5 py-8 sm:px-8 sm:py-10 lg:min-h-[470px] lg:grid-cols-12 lg:gap-12 lg:px-10">
            <AnimatePresence mode="wait" initial={false}>
              <motion.div
                key={`copy-${stage.id}`}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: EASE }}
                className="flex min-w-0 flex-col lg:col-span-5"
              >
                <p className="ds-meta text-[var(--ds-accent)]">
                  Stage {n(active)} of {n(stages.length - 1)}
                </p>
                <h3 className="ds-h3 mt-3">{stage.label}</h3>
                <p className="ds-body mt-4">{stage.what}</p>

                <dl className="mt-7 grid grid-cols-[1fr_auto_1fr] items-stretch gap-2">
                  <div className="rounded-[12px] border border-[var(--ds-line)] bg-white p-3">
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#8A97AD]">In</dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug text-[var(--ds-ink)]">{stage.input}</dd>
                  </div>
                  <ArrowRight aria-hidden="true" className="h-4 w-4 self-center text-[var(--ds-accent)]" />
                  <div className="rounded-[12px] border border-[#BFD4FF] bg-[var(--ds-accent-soft)] p-3">
                    <dt className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ds-accent)]">Out</dt>
                    <dd className="mt-1 text-[14px] font-medium leading-snug text-[var(--ds-ink)]">{stage.output}</dd>
                  </div>
                </dl>

                {stage.tools?.length ? (
                  <div className="mt-6">
                    <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#8A97AD]">Built with</p>
                    <div className="mt-2.5 flex flex-wrap gap-2">
                      {stage.tools.map((t) => (
                        <LogoTag key={t} brand={t} size="sm" />
                      ))}
                    </div>
                  </div>
                ) : null}

                <div className="mt-8 flex items-center gap-2 lg:mt-auto lg:pt-8">
                  <button type="button" onClick={() => go(active - 1)} aria-label="Previous stage" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ds-line)] bg-white text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]">
                    <ArrowLeft className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => go(active + 1)} aria-label="Next stage" className="flex h-10 w-10 items-center justify-center rounded-full border border-[var(--ds-line)] bg-white text-[var(--ds-ink)] transition-colors hover:border-[var(--ds-accent)] hover:text-[var(--ds-accent)]">
                    <ArrowRight className="h-4 w-4" />
                  </button>
                  <span className="ml-2 text-[13px] text-[#8A97AD]">Next: {stages[(active + 1) % stages.length].label}</span>
                </div>
              </motion.div>
            </AnimatePresence>

            <div className="min-w-0 lg:col-span-7">
              <AnimatePresence mode="wait" initial={false}>
                <motion.div
                  key={`visual-${stage.id}`}
                  initial={{ opacity: 0, scale: 0.985 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 1.01 }}
                  transition={{ duration: 0.4, ease: EASE }}
                  className="h-full"
                >
                  <PipelineStageVisual v={stage.visual} className="h-full" />
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
