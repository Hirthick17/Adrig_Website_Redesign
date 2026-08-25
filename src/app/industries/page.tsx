"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  Train,
  Factory,
  Landmark,
  Activity,
  Truck,
  Building2,
  ArrowRight,
  ShieldCheck,
  Zap,
  Layers,
  Database,
  CheckCircle2,
  Cpu,
  BarChart3,
  Scale,
  FileText,
  Clock,
  ExternalLink,
} from "lucide-react";

/* =============================================================================
   SECTOR DATA
============================================================================= */

export type IndustryDetail = {
  id: string;
  number: string;
  name: string;
  icon: typeof Train;
  tagline: string;
  headline: string;
  challenge: string;
  solution: string;
  capabilities: string[];
  metrics: { label: string; value: string }[];
  caseStudyName?: string;
  caseStudyHref?: string;
  image: string;
};

const SECTORS: IndustryDetail[] = [
  {
    id: "railways",
    number: "01",
    name: "Railways & Transportation",
    icon: Train,
    tagline: "Safety-Critical Coordination & Dispatch",
    headline: "When coordination affects passenger safety, software cannot be approximate.",
    challenge:
      "Railway operations span track availability, block permissions, station masters, maintenance crews, and strict statutory rulebooks. A generic workflow tool cannot manage the real-time safety invariants required in railway block dispatch.",
    solution:
      "ADRIG builds centralized, real-time operating platforms engineered strictly around official railway rulebooks — providing conflict-free block management, instant rule clarification, and auditable line occupancy telemetry.",
    capabilities: [
      "Real-Time Block Management (RBMS)",
      "Conflict Prevention & Track Reservation",
      "AI Rulebook Clarifier (Rail Rules)",
      "Multi-Department Traceable Approvals",
      "Auditable Line Telemetry & Dispatch",
    ],
    metrics: [
      { label: "Dispatch Approval Latency", value: "< 5s" },
      { label: "Conflict State Detection", value: "Real-time" },
      { label: "Rulebook Clarity", value: "Instant AI" },
    ],
    caseStudyName: "Southern Railways RBMS & AI Rule Clarifier",
    caseStudyHref: "/work/southern-railways",
    image: "/images/work/RBMS.png",
  },
  {
    id: "manufacturing",
    number: "02",
    name: "Manufacturing & Industrial Operations",
    icon: Factory,
    tagline: "Shop-Floor Telemetry & Production Observability",
    headline: "The software has to understand what is physically happening on the plant floor.",
    challenge:
      "Industrial operations struggle when ERP planning disconnects from physical reality — machine downtime is discovered after lines stall, quality defects go unnoticed, and inventory reconciliations lag by days.",
    solution:
      "We build edge-connected manufacturing platforms combining machine sensor telemetry, automated vision quality checks, and real-time ERP sync to provide continuous plant floor visibility.",
    capabilities: [
      "Real-Time Shop-Floor Telemetry",
      "Predictive Machine Downtime Modeling",
      "Automated Computer Vision QA",
      "Live BOM & Inventory Synchronization",
      "Event-Driven Production Alerting",
    ],
    metrics: [
      { label: "Line Visibility", value: "Sub-second" },
      { label: "Defect Detection Rate", value: "99.8%" },
      { label: "ERP Sync Latency", value: "Instant" },
    ],
    caseStudyName: "Dagala Industrial Analytics",
    caseStudyHref: "/work/dagala-analytics",
    image: "/images/work/dagala-analysis.png",
  },
  {
    id: "fintech",
    number: "03",
    name: "Financial Operations & FinTech",
    icon: Landmark,
    tagline: "Zero-Drift Reconciliation & Audit Architecture",
    headline: "Every transaction, settlement, and approval eventually has to reconcile.",
    challenge:
      "Disparate payment gateways, invoicing systems, banking APIs, and accounting spreadsheets create reconciliation friction where small inconsistencies escalate into expensive regulatory audits.",
    solution:
      "We engineer double-entry ledger architectures, automated bank reconciliation pipelines, multi-tiered approval workflows, and immutable transaction logs designed for enterprise-scale compliance.",
    capabilities: [
      "Automated Multi-Gateway Reconciliation",
      "Multi-Tiered Executive Approval Engines",
      "Immutable Audit Logs & Traceability",
      "Automated Billing & Invoice Generation (BillsApp)",
      "Regulatory Compliance Data Governance",
    ],
    metrics: [
      { label: "Reconciliation Accuracy", value: "100%" },
      { label: "Audit Readiness", value: "Continuous" },
      { label: "Dispute Resolution", value: "-70% Time" },
    ],
    caseStudyName: "BillsApp Automated Financial Systems",
    caseStudyHref: "/work/billsapp",
    image: "/images/work/Billsapp.png",
  },
  {
    id: "healthcare",
    number: "04",
    name: "Healthcare & Clinical Operations",
    icon: Activity,
    tagline: "Governed Clinical Workflows & Verified Access",
    headline: "People, provider credentials, and medical privacy are core system constraints.",
    challenge:
      "Healthcare systems handle verified clinicians, sensitive patient data, complex institutional schedules, and rigorous compliance mandates where data leakage or scheduling collisions carry severe costs.",
    solution:
      "ADRIG builds privacy-governed clinical assistants, credential verification engines, and intelligent patient-doctor routing systems that keep complexity underneath while keeping interfaces simple.",
    capabilities: [
      "HIPAA/Privacy-Compliant Data Pipelines",
      "Verified Provider Credentialing Engines",
      "Intelligent Clinical Shift & Consultation Routing",
      "Secure Domain-Grounded Medical RAG",
      "Encrypted Role-Based Audit Trails",
    ],
    metrics: [
      { label: "Data Encryption", value: "End-to-End" },
      { label: "Schedule Conflict Rate", value: "0.0%" },
      { label: "Credential Verification", value: "Automated" },
    ],
    caseStudyName: "Miporis Healthcare Coordination",
    caseStudyHref: "/work/miporis",
    image: "/images/work/miporis.png",
  },
  {
    id: "logistics",
    number: "05",
    name: "Logistics & Fleet Operations",
    icon: Truck,
    tagline: "Field Visibility & Route Intelligence",
    headline: "Operations do not stop at the office door — assets move across real routes.",
    challenge:
      "Field teams, distributed fleet assets, delivery status checkpoints, and transit delays often disappear into black boxes until a customer complains or a shipment goes missing.",
    solution:
      "We design real-time fleet intelligence platforms (Track-On) with geofence event triggers, live driver telemetry, automated delivery status synchronization, and predictive arrival notifications.",
    capabilities: [
      "Real-Time Fleet & Asset Telemetry (Track-On)",
      "Geofenced Arrival & Departure Triggers",
      "Automated Milestone Status Updates",
      "Route Anomaly & Delay Prediction",
      "Mobile Operator & Driver Applications",
    ],
    metrics: [
      { label: "GPS Telemetry Latency", value: "< 2s" },
      { label: "Geofence Accuracy", value: "99.9%" },
      { label: "Status Automation", value: "100%" },
    ],
    caseStudyName: "Track-On Fleet Intelligence",
    caseStudyHref: "/work/track-on",
    image: "/images/work/track-on.png",
  },
  {
    id: "enterprise",
    number: "06",
    name: "Enterprise & Governance",
    icon: Building2,
    tagline: "Cross-System Orchestration & Policy Engines",
    headline: "Organizational complexity grows faster than internal org charts.",
    challenge:
      "Enterprises accumulate fragmented software tools, disjointed document repositories, competing access tiers, and manual approval chains that slow operational momentum to a crawl.",
    solution:
      "We turn software fragmentation into an observable operating model with AI document intelligence, centralized RBAC policy engines, and custom SaaS platforms built around enterprise workflows.",
    capabilities: [
      "Cross-System API & Workflow Orchestration",
      "Enterprise AI Document Intelligence",
      "Granular Role-Based Access Control (RBAC)",
      "Automated Multi-Department Approvals",
      "Custom Enterprise SaaS Product Development",
    ],
    metrics: [
      { label: "Process Velocity", value: "3.5x Faster" },
      { label: "Document Processing", value: "< 3s" },
      { label: "System Consolidation", value: "Unified" },
    ],
    caseStudyName: "Barron Tech-Serve Enterprise Platform",
    caseStudyHref: "/work/barron-tech-serve",
    image: "/images/work/Barron-tech.png",
  },
];

const REALITY_PILLARS = [
  {
    icon: Scale,
    title: "Operating Rulebooks & Regulations",
    description:
      "Statutory compliance, safety constraints, and institutional approvals are hardcoded directly into data structures rather than handled as manual afterthoughts.",
  },
  {
    icon: Database,
    title: "Real-Time State Reconciliation",
    description:
      "Eliminating divergence between physical assets, ledger entries, and digital software state with high-throughput event streaming and double-entry validation.",
  },
  {
    icon: Layers,
    title: "Edge-to-Core Observability",
    description:
      "Connecting field personnel, IoT telemetry, and line managers directly to executive dashboards with auditable, deterministic operational handoffs.",
  },
];

const ENGAGEMENT_STEPS = [
  {
    step: "01",
    title: "Map the Real Operation",
    description:
      "We inspect your physical workflows, handoffs, operating rulebooks, software stack, and points of breakdown alongside your frontline teams.",
  },
  {
    step: "02",
    title: "Model Boundary Constraints",
    description:
      "We quantify regulatory parameters, latency limits, data privacy boundaries, user access tiers, and the true cost of operational failure.",
  },
  {
    step: "03",
    title: "Engineer Custom Capabilities",
    description:
      "Software architectures, AI models, data pipelines, and automations are engineered specifically to solve identified operational constraints.",
  },
  {
    step: "04",
    title: "Deploy & Govern in Production",
    description:
      "We validate systems in production environments with continuous telemetry, auditability logs, operator onboarding, and long-term support.",
  },
];

const CHANGES = [
  { label: "Statutory Regulations", desc: "Safety standards, compliance frameworks, and legal data residency rules." },
  { label: "Cost of Failure", desc: "From financial penalties to passenger safety and manufacturing line downtime." },
  { label: "Operating Rhythm", desc: "Sub-second industrial telemetry vs. scheduled batch accounting cycles." },
  { label: "User Environment", desc: "Desk workers, field locomotive crews, warehouse staff, or clinicians." },
];

const CONSTANTS = [
  { label: "Deterministic Data Integrity", desc: "Zero-drift data models that ensure all connected systems agree on state." },
  { label: "Traceable Governance", desc: "Every action, approval, edit, and dispatch logged in an immutable audit trail." },
  { label: "Clear Operational Ownership", desc: "Strict role-based permissions preventing accidental collisions." },
  { label: "Observable Production", desc: "Real-time health monitoring with telemetry alerting before failures occur." },
];

/* =============================================================================
   PAGE COMPONENT
============================================================================= */

export default function IndustriesPage() {
  const [activeSector, setActiveSector] = useState<string>("railways");
  const reduceMotion = useReducedMotion();

  const scrollToSector = (id: string) => {
    setActiveSector(id);
    const element = document.getElementById(id);
    if (element) {
      const yOffset = -90;
      const y = element.getBoundingClientRect().top + window.pageYOffset + yOffset;
      window.scrollTo({ top: y, behavior: "smooth" });
    }
  };

  return (
    <main className="overflow-x-clip bg-[#F7F9FC] text-[#07111F] [font-family:Inter,ui-sans-serif,system-ui,sans-serif]">
      {/* ================================================================= */}
      {/* 01 — HERO SECTION                                                */}
      {/* ================================================================= */}
      <section className="relative overflow-hidden border-b border-[#D9E2EE] bg-white pb-16 pt-32 sm:pb-24 sm:pt-40 lg:pb-28 lg:pt-44">
        {/* Technical Blueprint Grid */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(20,99,255,0.04)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,99,255,0.04)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(ellipse_80%_65%_at_50%_40%,#000_65%,transparent_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-32 left-1/2 h-[520px] w-[800px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,99,255,0.08)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            {/* Eyebrow badge */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 rounded-full border border-[#CFE0FF] bg-[#F3F7FF] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.14em] text-[#0D4FD7]"
            >
              <Cpu className="h-3.5 w-3.5 text-[#1463FF]" />
              <span>Sector-Specific Operational Intelligence</span>
            </motion.div>

            {/* Display Headline */}
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="mt-6 text-[clamp(2.5rem,5.2vw,4.5rem)] font-normal leading-[1.02] tracking-[-0.045em] text-[#07111F]"
            >
              Engineering intelligent systems built for{" "}
              <span className="font-semibold text-[#1463FF]">
                your industry's exact reality.
              </span>
            </motion.h1>

            {/* Supporting paragraph */}
            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="mx-auto mt-6 max-w-2xl text-base leading-[1.65] text-[#52627A] sm:text-lg sm:leading-[1.7]"
            >
              Generic software fails when operations have statutory regulations,
              physical workflows, and zero tolerance for failure. We engineer
              custom platforms around your operating rulebook.
            </motion.p>

            {/* CTAs */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="mt-8 flex flex-wrap items-center justify-center gap-3.5"
            >
              <Link
                href="/contact"
                className="inline-flex min-h-[48px] items-center gap-2.5 rounded-full bg-[#071A33] px-7 text-sm font-semibold text-white shadow-[0_12px_30px_rgba(7,26,51,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#1463FF]"
              >
                <span>Discuss your operation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <a
                href="#sector-showcase"
                className="inline-flex min-h-[48px] items-center gap-2 rounded-full border border-[#D9E2EE] bg-white px-7 text-sm font-semibold text-[#07111F] shadow-sm transition-all duration-200 hover:border-[#1463FF] hover:text-[#1463FF]"
              >
                Explore 6 Core Sectors
              </a>
            </motion.div>
          </div>

          {/* Quick Sector Filter Chips */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="mt-14 sm:mt-16"
          >
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {SECTORS.map((sector) => {
                const IconComponent = sector.icon;
                const isActive = activeSector === sector.id;
                return (
                  <button
                    key={sector.id}
                    onClick={() => scrollToSector(sector.id)}
                    className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold transition-all duration-200 sm:text-sm ${
                      isActive
                        ? "bg-[#071A33] text-white shadow-md"
                        : "border border-[#D9E2EE] bg-white text-[#52627A] hover:border-[#1463FF] hover:text-[#1463FF]"
                    }`}
                  >
                    <IconComponent className={`h-3.5 w-3.5 ${isActive ? "text-[#1463FF]" : "text-[#52627A]"}`} />
                    <span>{sector.name}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 02 — THE CORE INDUSTRY REALITY FRAMEWORK                          */}
      {/* ================================================================= */}
      <section className="relative border-b border-[#D9E2EE] bg-[#F7F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1463FF]">
              Operational Reality
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.035em] text-[#07111F]">
              Your industry is <span className="font-semibold text-[#071A33]">not a generic template.</span>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52627A]">
              Regulatory mandates, failure tolerance, and operating rhythms dictate what sound engineering looks like. We map these realities into the architecture before writing a single line of code.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {REALITY_PILLARS.map((pillar, idx) => {
              const PillarIcon = pillar.icon;
              return (
                <motion.div
                  key={pillar.title}
                  initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="group relative flex flex-col justify-between rounded-[24px] border border-[#D9E2EE] bg-white p-7 shadow-[0_18px_50px_rgba(7,26,51,0.04)] transition-all duration-300 hover:border-[#1463FF]/50 hover:shadow-[0_24px_70px_rgba(7,26,51,0.08)]"
                >
                  <div>
                    <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#CFE0FF] bg-[#F3F7FF] text-[#1463FF] transition-colors group-hover:bg-[#1463FF] group-hover:text-white">
                      <PillarIcon className="h-6 w-6" />
                    </div>
                    <h3 className="mt-6 text-lg font-semibold tracking-tight text-[#07111F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-[1.65] text-[#52627A]">
                      {pillar.description}
                    </p>
                  </div>
                  <div className="mt-6 flex items-center gap-1.5 text-xs font-semibold text-[#1463FF]">
                    <CheckCircle2 className="h-4 w-4" />
                    <span>Engineered by Design</span>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 03 — SECTOR SHOWCASE DEEP-DIVES (6 RICH MODULES)                  */}
      {/* ================================================================= */}
      <section id="sector-showcase" className="relative py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1463FF]">
              Sector Capabilities
            </span>
            <h2 className="mt-3 text-[clamp(2.2rem,3.8vw,3.4rem)] font-normal leading-[1.06] tracking-[-0.04em] text-[#07111F]">
              Proven systems engineered across <span className="font-semibold text-[#1463FF]">mission-critical sectors.</span>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52627A]">
              Explore how we solve operational bottlenecks, eliminate safety risks, and create live system visibility across high-stakes industries.
            </p>
          </div>

          <div className="mt-14 space-y-12 sm:space-y-16">
            {SECTORS.map((sector, idx) => {
              const isEven = idx % 2 === 0;
              const SectorIcon = sector.icon;

              return (
                <article
                  key={sector.id}
                  id={sector.id}
                  className="scroll-mt-28 relative overflow-hidden rounded-[28px] sm:rounded-[32px] lg:rounded-[36px] border border-[#D9E2EE] bg-white shadow-[0_20px_60px_rgba(7,26,51,0.06),0_1px_3px_rgba(0,0,0,0.03)]"
                >
                  <div className="grid grid-cols-1 items-stretch lg:grid-cols-12">
                    {/* Content Column */}
                    <div
                      className={`flex flex-col justify-between p-6 sm:p-9 lg:col-span-7 lg:p-11 ${
                        isEven ? "lg:order-1" : "lg:order-2"
                      }`}
                    >
                      <div>
                        {/* Eyebrow & Number */}
                        <div className="flex items-center justify-between border-b border-slate-100 pb-4">
                          <div className="inline-flex items-center gap-2.5">
                            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-[#F3F7FF] text-[#1463FF]">
                              <SectorIcon className="h-4 w-4" />
                            </div>
                            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#0D4FD7]">
                              {sector.name}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-semibold text-[#52627A]">
                            SECTOR {sector.number}
                          </span>
                        </div>

                        {/* Headline */}
                        <h3 className="mt-5 text-[clamp(1.5rem,2.2vw,2.15rem)] font-normal leading-[1.14] tracking-[-0.035em] text-[#07111F]">
                          {sector.headline}
                        </h3>

                        {/* Challenge & Solution */}
                        <div className="mt-4 space-y-3 text-sm leading-[1.65] text-[#52627A] sm:text-[15px]">
                          <p>{sector.solution}</p>
                        </div>

                        {/* Capabilities Checklist */}
                        <div className="mt-6">
                          <span className="text-xs font-bold uppercase tracking-wider text-[#07111F]">
                            Engineered Capabilities:
                          </span>
                          <div className="mt-3 grid grid-cols-1 gap-2 sm:grid-cols-2">
                            {sector.capabilities.map((cap) => (
                              <div key={cap} className="flex items-center gap-2 text-xs font-medium text-[#1B293D] sm:text-[13px]">
                                <CheckCircle2 className="h-3.5 w-3.5 shrink-0 text-[#1463FF]" />
                                <span>{cap}</span>
                              </div>
                            ))}
                          </div>
                        </div>

                        {/* Metrics Bar */}
                        <div className="mt-6 grid grid-cols-3 gap-3 rounded-2xl border border-[#D9E2EE] bg-[#F7F9FC] p-3.5 sm:p-4">
                          {sector.metrics.map((metric) => (
                            <div key={metric.label}>
                              <div className="font-mono text-base font-bold text-[#1463FF] sm:text-lg">
                                {metric.value}
                              </div>
                              <div className="text-[11px] font-medium text-[#52627A] sm:text-xs">
                                {metric.label}
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Footer Actions */}
                      <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-slate-100 pt-5">
                        <Link
                          href="/contact"
                          className="inline-flex min-h-[42px] items-center gap-2 rounded-full bg-[#071A33] px-6 text-xs font-semibold text-white transition-all hover:bg-[#1463FF]"
                        >
                          <span>Build for {sector.name}</span>
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>

                        {sector.caseStudyHref && (
                          <Link
                            href={sector.caseStudyHref}
                            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1463FF] transition-colors hover:text-[#0D4FD7]"
                          >
                            <span>Proven Case: {sector.caseStudyName}</span>
                            <ExternalLink className="h-3.5 w-3.5" />
                          </Link>
                        )}
                      </div>
                    </div>

                    {/* Visual / Screenshot Column */}
                    <div
                      className={`relative min-h-[300px] border-t border-[#D9E2EE] bg-[#071A33] sm:min-h-[380px] lg:col-span-5 lg:min-h-full lg:border-t-0 ${
                        isEven ? "lg:order-2 lg:border-l" : "lg:order-1 lg:border-r"
                      }`}
                    >
                      <div className="relative flex h-full w-full flex-col justify-between overflow-hidden p-6 sm:p-8">
                        {/* Background Image Container */}
                        <div className="relative h-[220px] w-full overflow-hidden rounded-[20px] border border-white/10 bg-slate-900 shadow-2xl sm:h-[280px] lg:h-[320px]">
                          <Image
                            src={sector.image}
                            alt={`${sector.name} operational screenshot`}
                            fill
                            sizes="(max-width: 1024px) 100vw, 40vw"
                            className="object-cover object-top transition-transform duration-500 hover:scale-105"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#071A33]/80 via-transparent to-transparent" />
                        </div>

                        {/* Live Architecture Status Badge */}
                        <div className="mt-4 flex items-center justify-between rounded-xl border border-white/10 bg-white/5 p-3 backdrop-blur-md">
                          <div className="flex items-center gap-2">
                            <div className="h-2 w-2 animate-pulse rounded-full bg-[#1463FF]" />
                            <span className="font-mono text-xs text-white/90">
                              System Architecture: Production Live
                            </span>
                          </div>
                          <span className="font-mono text-[11px] text-white/60">
                            {sector.id.toUpperCase()}_SYS
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 04 — CROSS-INDUSTRY MATRIX: WHAT CHANGES VS CONSTANTS             */}
      {/* ================================================================= */}
      <section className="relative border-y border-[#D9E2EE] bg-white py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1463FF]">
              Engineering Discipline
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.035em] text-[#07111F]">
              Different operational realities.{" "}
              <span className="font-semibold text-[#1463FF]">
                Same engineering rigor.
              </span>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52627A]">
              While regulations and workflows shift across sectors, our core engineering standards remain uncompromised.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Card: What Changes (Navy Surface) */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#0B213F] bg-[#071A33] p-7 text-white shadow-xl sm:p-9">
              <div className="flex items-center justify-between border-b border-white/10 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#6EA2FF]">
                  Variables By Sector
                </span>
                <span className="text-xs font-mono text-white/50">WHAT CHANGES</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-white">
                Sector-Specific Operational Parameters
              </h3>

              <div className="mt-6 space-y-4">
                {CHANGES.map((item, idx) => (
                  <div key={item.label} className="rounded-2xl border border-white/5 bg-white/[0.03] p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#6EA2FF]">
                        0{idx + 1}
                      </span>
                      <h4 className="text-sm font-semibold text-white">{item.label}</h4>
                    </div>
                    <p className="mt-1.5 pl-6 text-xs leading-[1.6] text-white/70">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Right Card: What Stays Constant (Clean White Surface) */}
            <div className="relative overflow-hidden rounded-[28px] border border-[#D9E2EE] bg-[#F7F9FC] p-7 shadow-xl sm:p-9">
              <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1463FF]">
                  ADRIG Standard
                </span>
                <span className="text-xs font-mono text-[#52627A]">WHAT STAYS CONSTANT</span>
              </div>
              <h3 className="mt-4 text-xl font-semibold tracking-tight text-[#07111F]">
                Non-Negotiable Architecture Invariants
              </h3>

              <div className="mt-6 space-y-4">
                {CONSTANTS.map((item, idx) => (
                  <div key={item.label} className="rounded-2xl border border-[#D9E2EE] bg-white p-4">
                    <div className="flex items-center gap-2.5">
                      <span className="font-mono text-xs font-semibold text-[#1463FF]">
                        0{idx + 1}
                      </span>
                      <h4 className="text-sm font-semibold text-[#07111F]">{item.label}</h4>
                    </div>
                    <p className="mt-1.5 pl-6 text-xs leading-[1.6] text-[#52627A]">
                      {item.desc}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 05 — THE 4-STAGE ENGAGEMENT METHODOLOGY                           */}
      {/* ================================================================= */}
      <section className="relative bg-[#F7F9FC] py-16 sm:py-20 lg:py-24">
        <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#1463FF]">
              Engagement Methodology
            </span>
            <h2 className="mt-3 text-[clamp(2rem,3.4vw,3rem)] font-normal leading-[1.08] tracking-[-0.035em] text-[#07111F]">
              How we engineer for <span className="font-semibold text-[#071A33]">your operational domain.</span>
            </h2>
            <p className="mt-4 text-base leading-[1.65] text-[#52627A]">
              We start by understanding your frontline realities, then determine what should be built, what should not, and how production readiness will be validated.
            </p>
          </div>

          <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {ENGAGEMENT_STEPS.map((step, idx) => (
              <motion.div
                key={step.step}
                initial={reduceMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                className="relative flex flex-col justify-between rounded-[24px] border border-[#D9E2EE] bg-white p-6 shadow-sm transition-all duration-300 hover:border-[#1463FF]/60 hover:shadow-md"
              >
                <div>
                  <div className="font-mono text-2xl font-bold text-[#1463FF]">
                    {step.step}
                  </div>
                  <h3 className="mt-4 text-base font-semibold text-[#07111F]">
                    {step.title}
                  </h3>
                  <p className="mt-2.5 text-xs leading-[1.65] text-[#52627A] sm:text-sm">
                    {step.description}
                  </p>
                </div>
                <div className="mt-6 border-t border-slate-100 pt-3">
                  <span className="text-[11px] font-mono uppercase text-[#52627A]">
                    PHASE {step.step} / 04
                  </span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================= */}
      {/* 06 — FINAL HIGH-CONVICTION CTA                                    */}
      {/* ================================================================= */}
      <section className="relative bg-[#071A33] py-20 sm:py-24 text-white">
        {/* Subtle grid line work */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:48px_48px]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[450px] w-[700px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(20,99,255,0.15)_0%,transparent_70%)] blur-3xl"
        />

        <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 text-center">
          <div className="mx-auto max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.14em] text-[#6EA2FF]">
              Engineering Consultation
            </span>

            <h2 className="mt-6 text-[clamp(2.4rem,4.5vw,4rem)] font-normal leading-[1.05] tracking-[-0.04em] text-white">
              Tell us how your operation{" "}
              <span className="font-semibold text-[#6EA2FF]">actually works.</span>
            </h2>

            <p className="mt-6 text-base leading-[1.7] text-white/75 sm:text-lg">
              Bring the workflow, constraints, regulation, and operational problem.
              We’ll determine what the right system should look like — and whether
              we are the right engineering partner to build it.
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/contact"
                className="inline-flex min-h-[50px] items-center gap-2.5 rounded-full bg-[#1463FF] px-8 text-sm font-semibold text-white shadow-[0_10px_25px_rgba(20,99,255,0.35)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-white hover:text-[#071A33]"
              >
                <span>Discuss your operation</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/work"
                className="inline-flex min-h-[50px] items-center gap-2 rounded-full border border-white/20 bg-white/5 px-8 text-sm font-semibold text-white backdrop-blur-md transition-all duration-200 hover:border-white hover:bg-white/10"
              >
                View our client work
              </Link>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}