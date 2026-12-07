"use client";

import React, {
  forwardRef,
  useRef,
  useState,
} from "react";

import {
  AnimatePresence,
  motion,
} from "framer-motion";

import {
  BarChart3,
  Blocks,
  Bot,
  Cpu,
  Layers3,
  MessageSquareText,
  Workflow,
} from "lucide-react";

import { AnimatedBeam } from "@/components/ui/animated-beam";
import { NodeIcon, isProductLabel } from "@/components/ds/node-icons";
import { BadgeCheck } from "lucide-react";

import type {
  CapabilityItem,
  ServiceKey,
} from "@/content/services";

type VisualPreset = {
  center: string;
  sources: [
    string,
    string,
    string,
    string
  ];
  output: string;
};

const VISUALS: Record<
  ServiceKey,
  VisualPreset[]
> = {
  chatbot: [
    {
      center: "Retrieval Engine",
      sources: [
        "Notion",
        "Zendesk",
        "PDFs",
        "Knowledge Base",
      ],
      output: "Grounded Answer",
    },
    {
      center: "Unified Agent",
      sources: [
        "WhatsApp",
        "Web",
        "Slack",
        "Zendesk",
      ],
      output: "One Conversation",
    },
    {
      center: "Intent Router",
      sources: [
        "Billing",
        "Support",
        "Product",
        "Escalation",
      ],
      output: "Resolved / Routed",
    },
  ],

  llm: [
    {
      center: "Fine-Tuning",
      sources: [
        "Domain Corpus",
        "Examples",
        "Ontology",
        "Policies",
      ],
      output: "Domain Model",
    },
    {
      center: "Evaluation",
      sources: [
        "Factuality",
        "Safety",
        "Format",
        "Regression",
      ],
      output: "Release Gate",
    },
    {
      center: "Private Runtime",
      sources: [
        "Model Weights",
        "Private GPU",
        "RBAC",
        "Observability",
      ],
      output: "Secure API",
    },
  ],

  "ai-automation": [
    {
      center: "Agent Swarm",
      sources: [
        "Extractor",
        "Validator",
        "Planner",
        "Executor",
      ],
      output: "Completed Task",
    },
    {
      center: "Vision Engine",
      sources: [
        "PDF",
        "Scans",
        "Tables",
        "Email",
      ],
      output: "Structured Data",
    },
    {
      center: "Confidence Gate",
      sources: [
        "Score",
        "Policy",
        "Risk",
        "Exception",
      ],
      output: "Approve / Review",
    },
  ],

  workflow: [
    {
      center: "Event Bus",
      sources: [
        "Webhook",
        "ERP",
        "CRM",
        "Database",
      ],
      output: "Execution",
    },
    {
      center: "ERP Bridge",
      sources: [
        "SAP",
        "Oracle",
        "Legacy DB",
        "Cloud API",
      ],
      output: "Synced State",
    },
    {
      center: "Telemetry",
      sources: [
        "Latency",
        "Retries",
        "Errors",
        "Throughput",
      ],
      output: "Live Alert",
    },
  ],

  "data-analysis": [
    {
      center: "Lakehouse",
      sources: [
        "Events",
        "Sensors",
        "Transactions",
        "Logs",
      ],
      output: "Live Query",
    },
    {
      center: "Anomaly Model",
      sources: [
        "Temperature",
        "Vibration",
        "History",
        "Thresholds",
      ],
      output: "Prediction",
    },
    {
      center: "Decision Layer",
      sources: [
        "Revenue",
        "Operations",
        "Risk",
        "Inventory",
      ],
      output: "Executive View",
    },
  ],

  software: [
    {
      center: "Application Core",
      sources: [
        "Next.js",
        "Node.js",
        "Postgres",
        "Cloud",
      ],
      output: "Production App",
    },
    {
      center: "Tenant Core",
      sources: [
        "Auth",
        "Billing",
        "Audit",
        "Data",
      ],
      output: "Isolated Tenant",
    },
    {
      center: "API Gateway",
      sources: [
        "REST",
        "GraphQL",
        "Webhooks",
        "Events",
      ],
      output: "Platform API",
    },
  ],

  consultation: [
    {
      center: "Feasibility Audit",
      sources: [
        "Data",
        "Security",
        "Infra",
        "Business",
      ],
      output: "Go / No-Go",
    },
    {
      center: "Architecture",
      sources: [
        "Models",
        "APIs",
        "Compute",
        "Governance",
      ],
      output: "System Blueprint",
    },
    {
      center: "Execution Plan",
      sources: [
        "Impact",
        "Complexity",
        "Budget",
        "Risk",
      ],
      output: "Roadmap",
    },
  ],

  blockchain: [
    {
      center: "Smart Contracts",
      sources: [
        "Solidity",
        "Oracles",
        "Security",
        "Ledger",
      ],
      output: "Verified Contract",
    },
    {
      center: "Consensus Node",
      sources: [
        "Transactions",
        "State",
        "Signatures",
        "Validators",
      ],
      output: "Immutable Block",
    },
    {
      center: "Settlement Bridge",
      sources: [
        "Multi-Party",
        "Escrow",
        "Audit Log",
        "Webhooks",
      ],
      output: "Instant Settlement",
    },
  ],

  "data-engineering": [
    {
      center: "Streaming Core",
      sources: [
        "Kafka",
        "Spark",
        "CDC",
        "REST API",
      ],
      output: "Continuous Stream",
    },
    {
      center: "Governed Lakehouse",
      sources: [
        "Iceberg",
        "Parquet",
        "Delta Lake",
        "Schema Registry",
      ],
      output: "Governed Data",
    },
    {
      center: "Sub-Second Engine",
      sources: [
        "Trino",
        "ClickHouse",
        "BI Queries",
        "ML Inference",
      ],
      output: "Sub-100ms Query",
    },
  ],
};

const Node = forwardRef<
  HTMLDivElement,
  {
    label: string;
    variant?: "normal" | "center" | "output";
    icon?: React.ReactNode;
  }
>(function Node(
  {
    label,
    variant = "normal",
    icon,
  },
  ref
) {
  if (variant === "center") {
    return (
      <div
        ref={ref}
        className="relative z-20 flex min-h-[96px] min-w-[96px] max-w-[180px] flex-col items-center justify-center rounded-[20px] border border-[#1463FF] bg-white px-2 text-center sm:min-h-[108px] sm:min-w-[150px] sm:rounded-[24px] sm:px-5 shadow-[0_18px_50px_rgba(20,99,255,0.10)]"
      >
        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-[#EEF4FF] text-[#1463FF]">
          {icon}
        </div>

        <span className="mt-3 text-sm font-semibold tracking-[-0.02em] text-slate-950">
          {label}
        </span>
      </div>
    );
  }

  if (variant === "output") {
    return (
      <div
        ref={ref}
        className="relative z-20 flex min-w-[88px] max-w-[170px] flex-col items-center justify-center gap-2 rounded-[18px] border border-[#1463FF]/40 bg-[#F4F7FF] px-2 py-3 text-center sm:min-w-[130px] sm:px-4 sm:py-4"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[var(--ds-accent)] text-white">
          <BadgeCheck aria-hidden="true" className="h-4.5 w-4.5" />
        </span>
        <span className="text-[13px] font-semibold leading-tight text-[#1463FF]">
          {label}
        </span>
      </div>
    );
  }

  return (
    <div
      ref={ref}
      className="relative z-20 flex min-h-[48px] w-[118px] items-center gap-2 rounded-[14px] border border-slate-200 bg-white px-2 shadow-[0_7px_22px_rgba(15,23,42,0.035)] sm:min-h-[52px] sm:w-[168px] sm:gap-3 sm:px-3"
    >
      <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-[10px] ${isProductLabel(label) ? "border border-slate-200 bg-white" : "bg-[#EEF4FF]"}`}>
        <NodeIcon label={label} className="h-4.5 w-4.5" />
      </span>
      <span className="text-[12px] font-medium leading-tight text-[var(--ds-ink)] sm:text-[13px]">
        {label}
      </span>
    </div>
  );
});

function CapabilityCanvas({
  preset,
  serviceKey,
}: {
  preset: VisualPreset;
  serviceKey: ServiceKey;
}) {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const source1 =
    useRef<HTMLDivElement>(null);

  const source2 =
    useRef<HTMLDivElement>(null);

  const source3 =
    useRef<HTMLDivElement>(null);

  const source4 =
    useRef<HTMLDivElement>(null);

  const center =
    useRef<HTMLDivElement>(null);

  const output =
    useRef<HTMLDivElement>(null);

  const CenterIcon =
    serviceKey === "chatbot"
      ? MessageSquareText
      : serviceKey === "llm"
        ? Cpu
        : serviceKey ===
            "ai-automation"
          ? Bot
          : serviceKey ===
              "workflow"
            ? Workflow
            : serviceKey ===
                "data-analysis"
              ? BarChart3
              : serviceKey ===
                  "software"
                ? Blocks
                : Layers3;

  return (
    <div
      ref={containerRef}
      className="relative flex min-h-[380px] w-full items-center justify-between overflow-hidden px-3 py-10 sm:px-8"
    >
      {/* SOURCES */}

      <div className="relative z-20 flex flex-col gap-5">
        <Node
          ref={source1}
          label={preset.sources[0]}
        />

        <Node
          ref={source2}
          label={preset.sources[1]}
        />

        <Node
          ref={source3}
          label={preset.sources[2]}
        />

        <Node
          ref={source4}
          label={preset.sources[3]}
        />
      </div>

      {/* CENTER */}

      <Node
        ref={center}
        label={preset.center}
        variant="center"
        icon={
          <CenterIcon className="h-4 w-4" />
        }
      />

      {/* OUTPUT */}

      <Node
        ref={output}
        label={preset.output}
        variant="output"
      />

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={source1}
        toRef={center}
        curvature={-80}
        endYOffset={-18}
        duration={4}
        pathColor="#CBD5E1"
        pathOpacity={0.45}
        gradientStartColor="#1463FF"
        gradientStopColor="#75A8FF"
      />

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={source2}
        toRef={center}
        curvature={-28}
        endYOffset={-7}
        duration={4.4}
        delay={0.25}
        pathColor="#CBD5E1"
        pathOpacity={0.45}
        gradientStartColor="#1463FF"
        gradientStopColor="#75A8FF"
      />

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={source3}
        toRef={center}
        curvature={28}
        endYOffset={7}
        duration={4.2}
        delay={0.5}
        pathColor="#CBD5E1"
        pathOpacity={0.45}
        gradientStartColor="#1463FF"
        gradientStopColor="#75A8FF"
      />

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={source4}
        toRef={center}
        curvature={80}
        endYOffset={18}
        duration={4.6}
        delay={0.75}
        pathColor="#CBD5E1"
        pathOpacity={0.45}
        gradientStartColor="#1463FF"
        gradientStopColor="#75A8FF"
      />

      <AnimatedBeam
        containerRef={containerRef}
        fromRef={center}
        toRef={output}
        duration={3.4}
        pathColor="#CBD5E1"
        pathOpacity={0.5}
        gradientStartColor="#1463FF"
        gradientStopColor="#1463FF"
      />
    </div>
  );
}

export function CapabilityStage({
  capabilities,
  serviceKey,
}: {
  capabilities: CapabilityItem[];
  serviceKey: ServiceKey;
}) {
  const [activeIndex, setActiveIndex] =
    useState(0);

  const activeCapability =
    capabilities[activeIndex] ??
    capabilities[0];

  if (!activeCapability) return null;

  const presets =
    VISUALS[serviceKey] ??
    VISUALS.consultation;

  const preset =
    presets[
      activeIndex % presets.length
    ];

  return (
    <section
      id="capabilities"
      className="ds-section"
    >


      <div className="shell relative z-10">
        {/* INTRO */}

        <motion.div
          initial={{
            opacity: 0,
            y: 30,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.25,
          }}
          transition={{
            duration: 0.75,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="ds-head"
        >
          <p className="ds-eyebrow">
            Core capabilities
          </p>

          <h2 className="ds-h2 mt-5">
            What we build.
            <span className="block text-slate-400">
              Each part solves one piece of the problem.
            </span>
          </h2>
        </motion.div>

        <motion.div
          initial={{
            opacity: 0,
            y: 34,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
            amount: 0.15,
          }}
          transition={{
            duration: 0.8,
            ease: [0.22, 1, 0.36, 1],
          }}
          className="grid gap-10 lg:grid-cols-[0.74fr_1.26fr] lg:gap-[7vw]"
        >
          {/* LEFT LIST */}

          <div className="border-t border-slate-200">
            {capabilities.map(
              (capability, index) => {
                const active =
                  index === activeIndex;

                return (
                  <button
                    key={capability.id}
                    type="button"
                    onMouseEnter={() =>
                      setActiveIndex(index)
                    }
                    onClick={() =>
                      setActiveIndex(index)
                    }
                    className="relative block w-full border-b border-slate-200 py-7 text-left"
                  >
                    {active && (
                      <motion.div
                        layoutId="capability-active"
                        className="absolute bottom-0 left-0 top-0 w-[3px] bg-[var(--ds-accent)]"
                        transition={{
                          duration: 0.35,
                          ease: [
                            0.22,
                            1,
                            0.36,
                            1,
                          ],
                        }}
                      />
                    )}

                    <motion.div
                      animate={{
                        opacity: active
                          ? 1
                          : 0.62,
                        x: active ? 10 : 0,
                      }}
                      transition={{
                        duration: 0.3,
                      }}
                      className="grid grid-cols-[46px_1fr] gap-3"
                    >
                      <span className="ds-meta pt-1 tabular-nums text-[var(--ds-accent)]">
                        {String(
                          index + 1
                        ).padStart(2, "0")}
                      </span>

                      <div>
                        <h3 className="ds-title">
                          {
                            capability.title
                          }
                        </h3>

                        <p className="ds-body mt-2 max-w-[440px]">
                          {
                            capability.description
                          }
                        </p>
                      </div>
                    </motion.div>
                  </button>
                );
              }
            )}
          </div>

          {/* RIGHT PANEL */}

          <div className="ds-card overflow-hidden">
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5 sm:px-8">
              <span className="ds-meta">
                System view
              </span>

              <span className="ds-meta tabular-nums text-[var(--ds-accent)]">
                {String(
                  activeIndex + 1
                ).padStart(2, "0")}
                {" / "}
                {String(
                  capabilities.length
                ).padStart(2, "0")}
              </span>
            </div>

            <AnimatePresence mode="wait">
              <motion.div
                key={
                  activeCapability.id
                }
                initial={{
                  opacity: 0,
                  scale: 0.985,
                }}
                animate={{
                  opacity: 1,
                  scale: 1,
                }}
                exit={{
                  opacity: 0,
                  scale: 0.985,
                }}
                transition={{
                  duration: 0.42,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
              >
                <CapabilityCanvas
                  preset={preset}
                  serviceKey={serviceKey}
                />

                <div className="grid gap-6 border-t border-slate-200 px-6 py-6 sm:grid-cols-[0.38fr_0.62fr] sm:px-8">
                  <div>
                    <p className="ds-meta">
                      Performance
                    </p>

                    <p className="ds-title mt-2 text-[var(--ds-accent)]">
                      {activeCapability.metrics ??
                        "Production ready"}
                    </p>
                  </div>

                  <div>
                    <p className="ds-meta">
                      Operational outcome
                    </p>

                    <p className="ds-body mt-2">
                      {
                        activeCapability.outcome
                      }
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

export default CapabilityStage;