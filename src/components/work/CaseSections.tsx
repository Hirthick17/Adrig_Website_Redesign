"use client";

import { Check, Layers3 } from "lucide-react";
import { BRANDS } from "@/components/ds/brands";
import type { WorkItem } from "@/lib/site-data";
import { TECH_KEY, featureIcon } from "./CaseMeta";

/* What each technology did in the build, shown under its logo. */
const TECH_ROLE: Record<string, string> = {
  React: "Frontend",
  "Node.js": "Backend services",
  PostgreSQL: "Database",
  AWS: "Cloud hosting",
  Python: "AI & data",
  LangChain: "LLM orchestration",
  OpenAI: "Language models",
  TensorFlow: "ML models",
  PyTorch: "ML models",
};

/** 07: the stack as a horizontal row of official logos. */
export function TechStackSection({ item }: { item: WorkItem }) {
  return (
    <section className="ds-section">
      <div className="shell">
        <div className="grid gap-6 lg:grid-cols-[1fr_1fr] lg:items-end lg:gap-[7vw]">
          <div>
            <p className="ds-eyebrow">Technology stack</p>
            <h2 className="ds-h2 mt-5">Built with the right tools for the job.</h2>
          </div>
          <p className="ds-lead">
            Chosen for the project&apos;s architecture and delivery needs, not to make a longer list.
          </p>
        </div>

        <ul
          className="mt-12 grid gap-4"
          style={{ gridTemplateColumns: `repeat(auto-fit, minmax(200px, 1fr))` }}
        >
          {item.technologies.map((t) => {
            const key = TECH_KEY[t];
            const brand = key ? BRANDS[key] : null;
            const Icon = brand?.Icon;
            return (
              <li
                key={t}
                className="ds-card ds-card--interactive flex flex-col items-start gap-5 p-6"
              >
                <span className="flex h-16 w-16 items-center justify-center rounded-[16px] border border-[var(--ds-line)] bg-white">
                  {Icon ? (
                    <Icon aria-hidden="true" className="h-9 w-9" style={{ color: brand.color }} />
                  ) : (
                    <Layers3 aria-hidden="true" className="h-8 w-8 text-[var(--ds-accent)]" />
                  )}
                </span>
                <div>
                  <p className="text-[19px] font-medium tracking-[-0.02em] text-[var(--ds-ink)]">{brand?.name ?? t}</p>
                  {TECH_ROLE[t] && <p className="ds-body mt-1">{TECH_ROLE[t]}</p>}
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------- results */

function CapabilitiesGraphic({ features }: { features: string[] }) {
  return (
    <div className="flex flex-wrap gap-2">
      {features.map((f) => {
        const I = featureIcon(f);
        return (
          <span key={f} title={f} className="flex h-10 w-10 items-center justify-center rounded-[10px] bg-[var(--ds-accent)] text-white">
            <I aria-hidden="true" className="h-[18px] w-[18px]" strokeWidth={1.9} />
          </span>
        );
      })}
    </div>
  );
}

function StackGraphic({ technologies }: { technologies: string[] }) {
  return (
    <div className="flex items-center">
      {technologies.map((t, i) => {
        const key = TECH_KEY[t];
        const Icon = key ? BRANDS[key].Icon : Layers3;
        return (
          <span
            key={t}
            title={t}
            className="flex h-11 w-11 items-center justify-center rounded-full border-2 border-white bg-[#EAF2FF] text-[var(--ds-accent)]"
            style={{ marginLeft: i ? -10 : 0, zIndex: technologies.length - i }}
          >
            <Icon aria-hidden="true" className="h-5 w-5" />
          </span>
        );
      })}
    </div>
  );
}

/** The real delivery path: every phase named, all completed. */
function PhasesGraphic({ phases }: { phases: string[] }) {
  return (
    <ol className="flex flex-wrap gap-1.5">
      {phases.map((p) => (
        <li key={p} className="inline-flex h-8 items-center gap-1.5 rounded-full bg-[#EAF2FF] pl-1 pr-3 text-[12.5px] font-medium text-[var(--ds-ink)]">
          <span className="flex h-6 w-6 items-center justify-center rounded-full bg-[var(--ds-accent)] text-white">
            <Check aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={3} />
          </span>
          {p}
        </li>
      ))}
    </ol>
  );
}

/** The project's own challenges, each marked as resolved. */
function SolvedGraphic({ problems }: { problems: string[] }) {
  return (
    <ul className="w-full space-y-2">
      {problems.map((p) => (
        <li key={p} className="flex items-start gap-2.5">
          <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--ds-accent)] text-white">
            <Check aria-hidden="true" className="h-3 w-3" strokeWidth={3} />
          </span>
          <span className="text-[13.5px] leading-snug text-[var(--ds-ink)]">{p}</span>
        </li>
      ))}
    </ul>
  );
}

/** 09: delivery facts, each with its own blue infographic. */
export function ResultsSection({ item, phases }: { item: WorkItem; phases: string[] }) {
  const stats = [
    { value: String(item.keyFeatures.length), label: "Core capabilities delivered", graphic: <CapabilitiesGraphic features={item.keyFeatures} /> },
    { value: String(item.technologies.length), label: "Technologies in the delivery stack", graphic: <StackGraphic technologies={item.technologies} /> },
    { value: "End to end", label: "From planning through launch to ongoing support", graphic: <PhasesGraphic phases={["Plan", "Analyse", "Build", "Test", "Deploy", "Support"].slice(0, phases.length)} /> },
    { value: String(item.challenge.length), label: item.challenge.length === 1 ? "Operational problem solved" : "Operational problems solved", graphic: <SolvedGraphic problems={item.challenge} /> },
  ];
  return (
    <section className="ds-section">
      <div className="shell">
        <div className="ds-head">
          <p className="ds-eyebrow">Results</p>
          <h2 className="ds-h2">What was actually delivered.</h2>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label} className="impact-stat ds-card flex flex-col p-6">
              <div className="flex min-h-[96px] items-start">{s.graphic}</div>
              <p className={`mt-auto pt-6 font-normal leading-none tracking-[-0.05em] text-[var(--ds-accent)] tabular-nums ${s.value.length > 3 ? "text-[40px]" : "text-[56px]"}`}>{s.value}</p>
              <p className="ds-body mt-3 min-h-[3.4em] max-w-[240px]">{s.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
