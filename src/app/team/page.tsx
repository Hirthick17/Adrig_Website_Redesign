"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "@/components/ui/Reveal";
import CTASection from "@/components/ui/CTASection";
import FocalImage from "@/components/ui/FocalImage";
import { useSnapToSlides } from "@/lib/useSnapToSlides";

/* =============================================================================
   DATA
============================================================================= */

/* Real ADRIG team (photos and roles from adrig.co.in/team). */
/* Face position in each photo (fractions of the 640×800 image). FocalImage
   zooms only as much as needed to centre the face, up to maxZoom; zoom is a
   minimum, used where the face is small in the frame. */
type Person = { name: string; role: string; image: string; focus: [number, number]; zoom?: number; maxZoom: number };

const PEOPLE: Record<string, Person> = {
  vijay: { name: "Vijay Murugadoss", role: "Founder & CEO", image: "/images/team/vijay.webp", focus: [0.24, 0.16], maxZoom: 1.35 },
  sneha: { name: "Sneha", role: "Director", image: "/images/team/sneha.webp", focus: [0.54, 0.37], maxZoom: 1.2 },
  jerome: { name: "Jerome Ignatius", role: "Director", image: "/images/team/jerome.webp", focus: [0.39, 0.44], maxZoom: 1.3 },
  nishaanth: { name: "Nishaanth M S", role: "Senior Architect", image: "/images/team/nishaanth.webp", focus: [0.41, 0.3], maxZoom: 1.3 },
  devadharsan: { name: "Devadharsan P", role: "Sr. Project Manager", image: "/images/team/devadharsan.webp", focus: [0.46, 0.36], zoom: 1.25, maxZoom: 1.4 },
  sarakesh: { name: "Sarakesh Ramesh", role: "Sr. Project Manager", image: "/images/team/sarakesh.webp", focus: [0.37, 0.37], maxZoom: 1.3 },
  jagatheswar: { name: "Jagatheswar R V", role: "Sr. Data Analyst", image: "/images/team/jagatheswar.webp", focus: [0.44, 0.48], maxZoom: 1.3 },
  rohan: { name: "Rohan Murmu", role: "Senior Developer", image: "/images/team/rohan.webp", focus: [0.37, 0.46], maxZoom: 1.3 },
};

/* Hero bento: every team member. Auto-placed, so the order sets the layout:
   desktop 4×3, phone 3×4, no empty cells. */
const HERO_PEOPLE: { person: Person; className: string; maxZoom?: number }[] = [
  { person: PEOPLE.vijay, className: "col-span-2 row-span-2" },
  { person: PEOPLE.sneha, className: "" },
  { person: PEOPLE.jerome, className: "" },
  { person: PEOPLE.nishaanth, className: "" },
  { person: PEOPLE.jagatheswar, className: "" },
  { person: PEOPLE.devadharsan, className: "" },
  { person: PEOPLE.sarakesh, className: "" },
  { person: PEOPLE.rohan, className: "col-span-2", maxZoom: 1 }, // wide tile: no extra zoom
];

const STORY_BEATS = [
  {
    number: "01",
    title: "Start with the real operating problem.",
    text: "We begin with how the business actually works — not with a technology stack we want to sell.",
  },
  {
    number: "02",
    title: "Reduce complexity before adding intelligence.",
    text: "Good AI cannot rescue a broken workflow. We simplify the system first, then automate where leverage is real.",
  },
  {
    number: "03",
    title: "Keep engineering close to the decision.",
    text: "Architecture, product decisions and client context stay connected instead of being passed through layers of account management.",
  },
  {
    number: "04",
    title: "Ship systems that survive production.",
    text: "The outcome is not a presentation or prototype. It is a system designed around actual users, load and operational constraints.",
  },
];

const LEADERSHIP = [PEOPLE.vijay, PEOPLE.sneha, PEOPLE.jerome];

/* "Different disciplines" shows the whole team, leadership included. */
const TEAM = [PEOPLE.vijay, PEOPLE.sneha, PEOPLE.jerome, PEOPLE.nishaanth, PEOPLE.devadharsan, PEOPLE.sarakesh, PEOPLE.jagatheswar, PEOPLE.rohan];

const COMPARISON = [
  {
    typical: "Starts with a preferred stack.",
    adrig: "Starts with your operating problem.",
  },
  {
    typical: "Adds AI because it sounds valuable.",
    adrig: "Adds AI only where it removes measurable friction.",
  },
  {
    typical: "Architecture is separated from client context.",
    adrig: "Engineers stay close to the business decision.",
  },
  {
    typical: "Success means delivery completed.",
    adrig: "Success means the system works in production.",
  },
];

const IMPACT = [
  ["20+", "Products & systems shipped"],
  ["8+", "Technology domains"],
  ["100%", "Build-to-deployment focus"],
  ["24/7", "Production-minded systems"],
];

/* =============================================================================
   STORY TRACK COMPONENT (Container-Scoped, Natural Scroll)
============================================================================= */

/** Pinned horizontal story on desktop; stacked chapters below lg (phones and tablets). */
function useIsDesktop() {
  const [desktop, setDesktop] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setDesktop(mq.matches);
    on();
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return desktop;
}

function StoryTrack() {
  const containerRef = useRef<HTMLDivElement>(null);
  const desktop = useIsDesktop();
  useSnapToSlides(containerRef, STORY_BEATS.length, desktop);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Exactly translates through the 4 panels (0% to -75%) strictly when inside this section
  const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      ref={containerRef}
      className={desktop ? "story-track relative h-[300vh]" : "story-track relative py-16"}
    >
      <div className={desktop ? "sticky top-0 h-screen overflow-hidden" : "relative"}>
        <div className={desktop ? "absolute left-6 top-8 z-20 sm:left-10 lg:left-[6vw]" : "px-6 sm:px-10"}>
          <p className="ds-eyebrow">
            Our Story
          </p>
        </div>

        <motion.div style={desktop ? { x } : undefined} className={desktop ? "flex h-full w-[400vw]" : "flex flex-col"}>
          {STORY_BEATS.map((beat) => (
            <article
              key={beat.number}
              className={desktop ? "story-panel flex h-screen w-screen shrink-0 items-center px-6 sm:px-10 lg:px-[8vw]" : "story-panel border-b border-[var(--ds-line)] px-6 py-12 last:border-b-0 sm:px-10"}
            >
              <div className="grid w-full gap-10 lg:grid-cols-[180px_1fr] lg:items-end">
                <span className="font-mono text-[clamp(4rem,8vw,8rem)] leading-none tracking-[-0.08em] text-[var(--ds-accent)]/15">
                  {beat.number}
                </span>

                <div>
                  <h2 className="ds-display max-w-[1100px]">
                    {beat.title}
                  </h2>

                  <p className="ds-lead mt-8 max-w-[700px]">
                    {beat.text}
                  </p>
                </div>
              </div>
            </article>
          ))}
        </motion.div>

        <div className={desktop ? "absolute bottom-8 left-6 right-6 z-20 sm:left-10 sm:right-10 lg:left-[6vw] lg:right-[6vw]" : "hidden"}>
          <div className="h-px overflow-hidden bg-[var(--ds-line)]">
            <motion.div
              style={{ width: progressWidth }}
              className="h-full bg-[var(--ds-accent)]"
            />
          </div>
        </div>
      </div>
    </section>
  );
}

/* =============================================================================
   PAGE
============================================================================= */

export default function TeamPage() {
  return (
    <>
      <main className="overflow-x-clip text-slate-950">
        {/* ================================================================= */}
        {/* 01 — TEAM HERO                                                   */}
        {/* ================================================================= */}

        <section className="relative min-h-[88svh] overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(circle at 82% 25%, rgba(20,99,255,.14), transparent 34%),
                radial-gradient(circle at 15% 90%, rgba(115,170,255,.10), transparent 30%),
                linear-gradient(180deg,#ffffff 0%,#f8fbff 100%)
              `,
            }}
          />

          <div className="shell relative z-10 grid min-h-[88svh] items-center gap-14 py-16 lg:grid-cols-[0.82fr_1.18fr] lg:gap-[6vw]">
            <div>
              <p className="ds-eyebrow">
                ADRIG / Team
              </p>

              <h1 className="ds-display mt-6 max-w-[720px]">
                People who
                <span className="block">build close to</span>

                <span className="block bg-gradient-to-r from-[#0E5CEE] via-[#1463FF] to-[#75A8FF] bg-clip-text text-transparent">
                  the problem.
                </span>
              </h1>

              <p className="mt-8 max-w-[560px] text-base leading-8 text-slate-500 sm:text-lg">
                Engineering, AI, automation and product thinking working as one
                delivery team — without the layers that usually separate
                technical decisions from business context.
              </p>

              <div className="mt-10 flex flex-wrap gap-x-8 gap-y-3 border-t border-slate-200 pt-5">
                <span className="text-xs text-slate-500">
                  Engineering-led
                </span>

                <span className="text-xs text-slate-500">
                  Production-focused
                </span>

                <span className="text-xs text-slate-500">
                  Client-close
                </span>
              </div>
            </div>

            {/* BENTO PEOPLE GRID */}
            <div className="team-bento grid h-[560px] grid-cols-3 grid-rows-4 gap-2.5 sm:h-[660px] sm:gap-3 lg:h-[610px] lg:grid-cols-4 lg:grid-rows-3">
              {HERO_PEOPLE.map(({ person, className, maxZoom }, index) => (
                <div
                  key={person.name}
                  className={`${className} team-bento-cell group relative overflow-hidden rounded-[18px] bg-[#EAF1FC] sm:rounded-[24px]`}
                >
                  <FocalImage
                    src={person.image}
                    alt={`${person.name} · ${person.role}`}
                    focus={person.focus}
                    zoom={person.zoom}
                    maxZoom={maxZoom ?? person.maxZoom}
                    anchorY={0.45}
                    priority={index < 3}
                    sizes={index === 0 ? "(max-width: 1024px) 66vw, 30vw" : "(max-width: 1024px) 33vw, 15vw"}
                    className="grayscale transition-all duration-700 ease-out group-hover:scale-[1.045] group-hover:grayscale-0"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-[#06162F]/60 via-transparent to-transparent opacity-70" />

                  <div className="absolute bottom-3 left-3 right-3 translate-y-2 opacity-0 transition-all duration-400 group-hover:translate-y-0 group-hover:opacity-100">
                    <span className="inline-block rounded-full border border-white/30 bg-slate-950/20 px-3 py-1.5 text-[12px] font-medium text-white backdrop-blur-md">
                      {person.name}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 02 — OUR STORY / CONTAINER-SCOPED SMOOTH HORIZONTAL SCROLL       */}
        {/* ================================================================= */}
        <StoryTrack />

        {/* ================================================================= */}
        {/* 03 — LEADERSHIP                                                  */}
        {/* ================================================================= */}

        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="mb-14 grid gap-7 lg:grid-cols-[1fr_0.7fr] lg:items-end">
              <h2 className="ds-h2 max-w-[950px]">
                Leadership that stays
                <span className="block text-[#1463FF]">
                  close to the work.
                </span>
              </h2>

              <p className="max-w-[480px] text-base leading-7 text-slate-500">
                Technical and product decisions do not disappear through layers
                of management. The people responsible for direction remain
                involved in delivery.
              </p>
            </div>

            <div className="grid gap-6 lg:grid-cols-3">
              {LEADERSHIP.map((member, index) => (
                <Reveal key={index} delay={index * 0.08}>
                  <article className="leadership-card group relative min-h-[580px] overflow-hidden rounded-[26px] bg-[#06162F] shadow-lg">
                    <FocalImage
                      src={member.image}
                      alt={member.name}
                      focus={member.focus}
                      zoom={member.zoom}
                      maxZoom={member.maxZoom}
                      anchorY={0.42}
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="grayscale transition-all duration-700 group-hover:scale-[1.035] group-hover:grayscale-0"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#06162F]/95 via-[#06162F]/15 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-7">
                      <h3 className="text-3xl tracking-[-0.045em] text-white">
                        {member.name}
                      </h3>

                      <p className="mt-2 text-sm text-blue-200">{member.role}</p>

                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 04 — THE TEAM                                                    */}
        {/* ================================================================= */}

        <section className="py-24 sm:py-32">
          <div className="shell">
            <div className="mb-12 flex flex-col gap-6 border-b border-slate-200 pb-8 md:flex-row md:items-end md:justify-between">
              <h2 className="ds-h2">
                Different disciplines.
                <span className="block text-[#1463FF]">One delivery team.</span>
              </h2>

              <p className="max-w-[430px] text-sm leading-7 text-slate-500">
                The architects, analysts, project managers and developers who build and run ADRIG systems.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {TEAM.map((member, index) => (
                <Reveal key={index} delay={(index % 4) * 0.04}>
                  <article
                    className={`team-cell group relative overflow-hidden rounded-2xl bg-[#EDF3FC] aspect-[4/5]`}
                  >
                    <FocalImage
                      src={member.image}
                      alt={member.name}
                      focus={member.focus}
                      zoom={member.zoom}
                      maxZoom={Math.min(member.maxZoom, 1.2)}
                      anchorY={0.38}
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 33vw, 20vw"
                      className="grayscale transition-all duration-500 group-hover:scale-[1.04] group-hover:grayscale-0"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-[#06162F]/90 via-[#06162F]/10 to-transparent" />

                    <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                      <h3 className="text-[15px] font-medium leading-tight tracking-[-0.02em] text-white sm:text-lg">
                        {member.name}
                      </h3>

                      <p className="mt-1 text-xs text-white/60">{member.role}</p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 05 — WHY ADRIG / COMPARISON                                     */}
        {/* ================================================================= */}

        <section className="relative py-24 sm:py-32">
          <div className="shell">
            <div className="max-w-[900px]">
              <p className="ds-eyebrow">
                Why ADRIG
              </p>

              <h2 className="ds-h2 mt-6">
                Don&apos;t trust the claim.
                <span className="block text-[#1463FF]">
                  Look at the contrast.
                </span>
              </h2>
            </div>

            <div className="mt-14 overflow-hidden border-y border-slate-200">
              <div className="grid grid-cols-[1fr_1fr] border-b border-slate-200">
                <div className="border-r border-slate-200 px-5 py-4 sm:px-8">
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-slate-400">
                    Typical delivery model
                  </span>
                </div>

                <div className="px-5 py-4 sm:px-8">
                  <span className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#1463FF]">
                    ADRIG
                  </span>
                </div>
              </div>

              {COMPARISON.map((item, index) => (
                <Reveal key={index} delay={index * 0.05}>
                  <div className="comparison-row grid min-h-[140px] grid-cols-[1fr_1fr] border-b border-slate-100 last:border-b-0">
                    <div className="flex items-center border-r border-slate-200 px-5 py-7 sm:px-8">
                      <p className="ds-h3 max-w-[520px] text-slate-400">
                        {item.typical}
                      </p>
                    </div>

                    <div className="flex items-center px-5 py-7 sm:px-8">
                      <p className="ds-h3 max-w-[560px]">
                        {item.adrig}
                      </p>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 06 — IMPACT                                                      */}
        {/* ================================================================= */}

        <section className="ds-section">
          <div className="shell">
            <div className="grid border-y border-slate-200 sm:grid-cols-2 lg:grid-cols-4">
              {IMPACT.map(([value, label], index) => (
                <Reveal key={label} delay={index * 0.05}>
                  <div className="impact-cell min-h-[220px] border-b border-slate-200 p-6 sm:border-r lg:border-b-0">
                    <span className="font-mono text-[12px] text-slate-400">
                      0{index + 1}
                    </span>

                    <p className="ds-h2 mt-12 text-[#0E5CEE]">
                      {value}
                    </p>

                    <p className="mt-4 max-w-[220px] text-sm leading-6 text-slate-500">
                      {label}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 07 — CAREERS                                                     */}
        {/* ================================================================= */}

        <section className="py-14">
          <div className="shell">
            <div className="flex flex-col gap-8 border-y border-slate-200 py-8 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="font-mono text-[12px] uppercase tracking-[0.18em] text-[#1463FF]">
                  Careers / Opening Soon
                </p>

                <h2 className="mt-3 text-2xl tracking-[-0.04em] sm:text-3xl">
                  Want to build difficult things with us?
                </h2>
              </div>

              <form className="flex w-full max-w-[520px] border-b border-slate-300">
                <input
                  type="email"
                  required
                  placeholder="Your email address"
                  className="min-h-12 flex-1 bg-transparent text-sm outline-none placeholder:text-slate-400"
                />

                <button
                  type="submit"
                  className="text-sm font-semibold text-[#0E5CEE]"
                >
                  Notify me →
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 08 — CTA                                                         */}
        {/* ================================================================= */}

        <CTASection
          title="Want to work with this team?"
          description="Bring the real problem. We'll work out what the system needs to become."
          primary={{ label: "Start a conversation", href: "/contact" }}
          secondary={null}
        />
      </main>

      <style
        dangerouslySetInnerHTML={{
          __html: `
            .team-bento-cell {
              transform: translateZ(0);
            }

            .leadership-reveal {
              max-height: 0;
              opacity: 0;
              transform: translateY(14px);
              transition:
                max-height 500ms cubic-bezier(.22,1,.36,1),
                opacity 350ms ease,
                transform 450ms cubic-bezier(.22,1,.36,1);
            }

            .leadership-card:hover .leadership-reveal {
              max-height: 220px;
              opacity: 1;
              transform: translateY(0);
            }

            @media (prefers-reduced-motion: reduce) {
              .story-track {
                height: auto;
              }
              .story-track > div {
                position: relative;
                height: auto;
              }
              .leadership-reveal {
                max-height: 220px;
                opacity: 1;
                transform: none;
              }
            }
          `,
        }}
      />
    </>
  );
}