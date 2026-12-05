import Link from "next/link";
import Image from "next/image";
import { WORK_DEMO_NOTE, WORK_DEMO_SHORT, workImages } from "@/content/work-images";
import type { WorkItem } from "@/lib/site-data";
import { WORK_ITEMS } from "@/lib/site-data";

import Breadcrumb from "@/components/ui/Breadcrumb";
import CTASection from "@/components/ui/CTASection";
import { CaseMeta } from "@/components/work/CaseMeta";
import { ResultsSection, TechStackSection } from "@/components/work/CaseSections";
import { CHALLENGE_DIAGRAMS } from "@/components/ds/challenge-diagrams";

/* =============================================================================
   CONFIG
============================================================================= */

const IMPLEMENTATION_STEPS = [
  {
    title: "Planning",
    description:
      "Define the product objective, user roles, delivery boundaries and success criteria.",
  },
  {
    title: "Analysis",
    description:
      "Map workflows, dependencies, technical constraints and integration requirements.",
  },
  {
    title: "Development",
    description:
      "Build the core product modules and connect the system architecture.",
  },
  {
    title: "Testing",
    description:
      "Validate functionality, edge cases, usability and operational behaviour.",
  },
  {
    title: "Deployment",
    description:
      "Prepare the production environment and move the validated system live.",
  },
  {
    title: "Support",
    description:
      "Observe real-world usage, address issues and iterate where required.",
  },
];

/*
  VISUAL PLACEHOLDERS

  These are NOT meant to represent the client's actual product.

  Replace these URLs with:
  /work/<slug>/hero.webp
  /work/<slug>/feature-1.webp
  /work/<slug>/feature-2.webp
  /work/<slug>/gallery-1.webp
  ...

  once you have real screenshots/mockups.
*/

/* =============================================================================
   PAGE
============================================================================= */

// Hidden until the client supplies real screenshots (P1) and a verified quote (P3).
const SHOW_TESTIMONIAL = false;

export default function CaseStudyTemplate({
  item,
}: {
  item: WorkItem;
}) {
  const currentIndex = WORK_ITEMS.findIndex(
    (work) => work.slug === item.slug
  );

  const ChallengeDiagram = CHALLENGE_DIAGRAMS[item.slug];

  const safeCurrentIndex =
    currentIndex >= 0 ? currentIndex : 0;

  const next =
    WORK_ITEMS[
      (safeCurrentIndex + 1) %
        WORK_ITEMS.length
    ];


  const imgs = workImages(item.slug);

  return (
    <>
      <main className="overflow-x-clip text-slate-950">
        {/* ================================================================= */}
        {/* BREADCRUMB                                                       */}
        {/* ================================================================= */}

        <Breadcrumb
          items={[
            {
              label: "Home",
              href: "/",
            },
            {
              label: "Work",
              href: "/work",
            },
            {
              label: item.name,
            },
          ]}
        />

        {/* ================================================================= */}
        {/* 01 — CASE STUDY HERO                                             */}
        {/* ================================================================= */}

        <section className="relative overflow-hidden">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(
                  circle at 82% 22%,
                  rgba(20,99,255,.14),
                  transparent 34%
                ),
                radial-gradient(
                  circle at 14% 90%,
                  rgba(107,164,255,.09),
                  transparent 32%
                ),
                linear-gradient(
                  180deg,
                  #ffffff 0%,
                  #f9fbff 100%
                )
              `,
            }}
          />

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.15]"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(14,92,238,.08) 1px,
                  transparent 1px
                ),
                linear-gradient(
                  90deg,
                  rgba(14,92,238,.08) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "72px 72px",
            }}
          />

          <div className="shell relative z-10 pt-16 sm:pt-20">
            {/* ------------------------------------------------------------ */}
            {/* TITLE                                                        */}
            {/* ------------------------------------------------------------ */}

            <div className="grid gap-8 lg:grid-cols-[1fr_auto] lg:items-end">
              <div>
                <h1 className="ds-display max-w-[1000px]">
                  {item.name}
                </h1>
                <p className="mt-5 text-[clamp(1.05rem,1.5vw,1.35rem)] leading-snug tracking-[-0.015em] text-[var(--ds-text)]">
                  {item.summary}
                </p>
              </div>

              <div className="lg:pb-1">
                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/contact"
                    className="group ds-btn ds-btn--primary"
                  >
                    Start a project

                    <span className="transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>

                  <a
                    href="#built"
                    className="ds-btn ds-btn--secondary"
                  >
                    View the work ↓
                  </a>
                </div>
              </div>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* META                                                         */}
            {/* ------------------------------------------------------------ */}

            <CaseMeta item={item} />

            {/* ------------------------------------------------------------ */}
            {/* PRIMARY PRODUCT VISUAL                                       */}
            {/* ------------------------------------------------------------ */}

            {imgs && (
              <figure className="case-visual mt-12">
                <div className="ds-frame w-full shadow-[0_35px_100px_rgba(14,53,110,.14)]">
                  <div className="ds-media aspect-[16/10] w-full">
                    <Image
                      src={imgs.screenA}
                      alt={imgs.alt.screenA}
                      fill
                      priority
                      sizes="(max-width: 1200px) 100vw, 1200px"
                      className="object-cover object-top"
                    />
                  </div>
                </div>
                <figcaption className="mt-3 flex flex-wrap justify-between gap-2 text-[12.5px] text-[#8A97AD]">
                  <span>{item.name} · demo screen</span>
                  <span>{WORK_DEMO_SHORT}</span>
                </figcaption>
              </figure>
            )}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 03 — CHALLENGE                                                   */}
        {/* ================================================================= */}

        <section className="ds-section">
          <div className="shell">
            <p className="ds-eyebrow">The challenge</p>
            <h2 className="ds-h2 mt-4 max-w-[900px]">What needed to be solved.</h2>
            <ul className="mt-6 flex flex-wrap gap-2.5">
              {item.challenge.map((challenge) => (
                <li key={challenge} className="inline-flex items-center gap-2 rounded-full border border-[#FFD8A8] bg-[#FFF8EF] px-4 py-2 text-[15px] text-[var(--ds-ink)]">
                  <span aria-hidden="true" className="h-2 w-2 rounded-full bg-[#D9822B]" />
                  {challenge}
                </li>
              ))}
            </ul>
            {ChallengeDiagram && (
              <div className="case-reveal mt-8">
                <ChallengeDiagram />
              </div>
            )}
          </div>
        </section>

        {/* ================================================================= */}
        {/* 04 — OUR SOLUTION                                                */}
        {/* ================================================================= */}

        <section className="ds-section">
          <div className="shell">
            <div className="grid gap-12 lg:grid-cols-[0.45fr_1.55fr] lg:gap-[8vw]">
              <div>
                <p className="ds-eyebrow">
                  Our Solution
                </p>
              </div>

              <div>
                <h2 className="ds-h2 max-w-[980px]">
                  A system built around
                  <span className="block text-[#1463FF]">
                    the operating reality.
                  </span>
                </h2>

                <p className="mt-8 max-w-[860px] text-xl leading-9 tracking-[-0.02em] text-slate-700">
                  {item.solution}
                </p>

                <p className="mt-6 max-w-[790px] text-base leading-8 text-slate-500 sm:text-lg">
                  The implementation was structured around the project&apos;s
                  actual workflow rather than simply translating requirements
                  into disconnected features. Each major capability was treated
                  as part of the same operating system so data, access and user
                  actions could work together predictably.
                </p>
              </div>
            </div>

            <div className="case-visual mt-14 grid items-center gap-8 rounded-[28px] border border-[var(--ds-line)] bg-white p-4 sm:p-6 lg:grid-cols-[1.1fr_0.9fr] lg:gap-12 lg:p-8">
              {imgs && (
                <div className="ds-frame w-full">
                  <div className="ds-media aspect-[16/10] w-full">
                    <Image
                      src={imgs.cover}
                      alt={imgs.alt.cover}
                      fill
                      sizes="(max-width: 1024px) 100vw, 640px"
                      className="object-cover"
                    />
                  </div>
                </div>
              )}
              <div className="lg:pr-4">
                <p className="ds-eyebrow">Solution direction</p>
                <p className="mt-4 text-3xl font-normal leading-tight tracking-[-0.045em] text-[var(--ds-ink)] sm:text-4xl">
                  {item.solution}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 05 — WHAT WE BUILT                                               */}
        {/* ================================================================= */}

        <section id="built" className="ds-section scroll-mt-24">
          <div className="shell">
            <div className="grid gap-8 lg:grid-cols-[1fr_0.6fr] lg:items-end">
              <h2 className="ds-h2 max-w-[900px]">
                What we
                <span className="text-[#1463FF]">
                  {" "}
                  built.
                </span>
              </h2>

              <p className="max-w-[470px] text-sm leading-7 text-slate-500">
                Each core capability becomes easier to understand when it is
                tied to a specific product surface instead of presented as a
                feature label alone.
              </p>
            </div>

            <div className="mt-12 grid gap-5 lg:grid-cols-3">
              {item.keyFeatures.map(
                (
                  feature,
                  index
                ) => (
                  <article
                    key={feature}
                    className="case-reveal group overflow-hidden rounded-[24px] border border-slate-200 bg-white"
                    style={{
                      animationDelay: `${index * 70}ms`,
                    }}
                  >
                    <div className="border-b border-slate-100 px-6 pt-5 pb-4">
                      <span className="ds-meta tabular-nums text-[var(--ds-accent)]">
                        Feature {String(index + 1).padStart(2, "0")}
                      </span>
                    </div>

                    <div className="p-6">
                      <h3 className="text-2xl font-normal tracking-[-0.045em] text-slate-950">
                        {feature}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-slate-500">
                        Designed as part of the connected {item.name} workflow,
                        with behaviour aligned to the project&apos;s users,
                        access model and operational requirements.
                      </p>
                    </div>
                  </article>
                )
              )}
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 06 — VISUAL SHOWCASE                                             */}
        {/* ================================================================= */}

        {imgs && (
        <section className="ds-section pt-0">
          <div className="shell">
            <p className="ds-eyebrow">Inside the product</p>
            <h2 className="ds-h2 mt-4 max-w-[900px]">A closer look at {item.name}.</h2>
            <div className={`mt-10 grid items-start gap-5 ${imgs.mobile ? "lg:grid-cols-[minmax(0,1fr)_340px]" : ""}`}>
              <figure>
                <div className="ds-frame w-full">
                  <div className="ds-media aspect-[16/10] w-full">
                    <Image src={imgs.screenB} alt={imgs.alt.screenB} fill sizes="(max-width: 1200px) 100vw, 860px" className="object-cover object-top" />
                  </div>
                </div>
                <figcaption className="mt-3 text-[12.5px] text-[#8A97AD]">{imgs.alt.screenB}</figcaption>
              </figure>
              {imgs.mobile && (
                <figure className="mx-auto w-full max-w-[340px]">
                  <div className="ds-frame w-full">
                    <div className="ds-media aspect-[4/5] w-full">
                      <Image src={imgs.mobile} alt={imgs.alt.mobile ?? ""} fill sizes="340px" className="object-cover" />
                    </div>
                  </div>
                  <figcaption className="mt-3 text-[12.5px] text-[#8A97AD]">Mobile app · demo screen</figcaption>
                </figure>
              )}
            </div>
            <p className="mt-5 text-[13px] text-[#8A97AD]">{WORK_DEMO_NOTE}</p>
          </div>
        </section>
      )}

        {/* ================================================================= */}
        {/* 07 — TECHNOLOGY STACK                                            */}
        {/* ================================================================= */}

        <TechStackSection item={item} />

        {/* ================================================================= */}
        {/* 08 — IMPLEMENTATION                                              */}
        {/* ================================================================= */}

        <section className="ds-section">
          <div className="shell">
            <div className="max-w-[900px]">
              <p className="ds-eyebrow">
                Implementation Approach
              </p>

              <h2 className="ds-h2 mt-6">
                How it moved from
                <span className="block text-[#1463FF]">
                  planning to production.
                </span>
              </h2>
            </div>

            {/* ------------------------------------------------------------ */}
            {/* CONNECTED PROCESS                                            */}
            {/* ------------------------------------------------------------ */}

            <div className="relative mt-16">
              {/* desktop rail */}

              <div className="absolute left-0 right-0 top-[24px] hidden h-px bg-slate-200 lg:block" />

              <div className="grid gap-8 lg:grid-cols-6 lg:gap-4">
                {IMPLEMENTATION_STEPS.map(
                  (
                    step,
                    index
                  ) => (
                    <article
                      key={
                        step.title
                      }
                      className="process-step relative"
                    >
                      <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full border border-[#1463FF]/25 bg-white font-mono text-[10px] font-semibold text-[#1463FF] shadow-[0_7px_20px_rgba(14,92,238,.08)]">
                        0
                        {index + 1}
                      </div>

                      <h3 className="mt-6 text-xl font-medium tracking-[-0.04em]">
                        {
                          step.title
                        }
                      </h3>

                      <p className="mt-3 text-sm leading-6 text-slate-500">
                        {
                          step.description
                        }
                      </p>
                    </article>
                  )
                )}
              </div>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 09 — RESULTS / IMPACT                                            */}
        {/* ================================================================= */}

        <ResultsSection item={item} phases={IMPLEMENTATION_STEPS.map((step) => step.title)} />

        {/* ================================================================= */}
        {/* 10 — CLIENT TESTIMONIAL PLACEHOLDER                              */}
        {/* ================================================================= */}

        {/*
          DO NOT fabricate a client testimonial.

          Once you have a verified client quote, replace this section's
          placeholder state with:

          quote
          client name
          job title
          company
          real headshot
        */}

        {SHOW_TESTIMONIAL && (
        <section className="ds-section">
          <div className="shell">
            <div className="grid gap-10 border-y border-slate-200 py-12 lg:grid-cols-[0.45fr_1.55fr] lg:gap-[7vw]">
              <div>
                <p className="ds-eyebrow">
                  Client Perspective
                </p>
              </div>

              <div>
                <p className="ds-h3 max-w-[950px] text-slate-300">
                  Add a verified testimonial from the {item.client} team here
                  before publishing this case study.
                </p>

                <p className="mt-8 text-sm text-slate-400">
                  Client quote intentionally not fabricated.
                </p>
              </div>
            </div>
          </div>
        </section>)}

        {/* ================================================================= */}
        {/* 11 — NEXT PROJECT                                                */}
        {/* ================================================================= */}

        <section className="ds-section">
          <div className="shell">
            <Link
              href={`/work/${next.slug}`}
              className="next-project group grid overflow-hidden rounded-[26px] border border-slate-200 bg-white lg:grid-cols-[0.7fr_1.3fr]"
            >
              {/* image */}

              <div className="relative min-h-[260px] overflow-hidden bg-[#EAF0FA] lg:min-h-[380px]">
                <Image
                  src={workImages(next.slug)?.cover ?? ""}
                  alt={workImages(next.slug)?.alt.cover ?? `${next.name} preview`}
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover transition-transform duration-700 group-hover:scale-[1.04]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-[#06162F]/35 via-transparent to-transparent" />
              </div>

              {/* copy */}

              <div className="flex min-h-[300px] flex-col justify-between p-7 sm:p-10">
                <div className="flex items-center justify-between">
                  <p className="ds-eyebrow">
                    Next Project
                  </p>

                  <span className="transition-transform duration-300 group-hover:translate-x-2">
                    →
                  </span>
                </div>

                <div>
                  <p className="ds-h2">
                    {next.name}
                  </p>

                  <p className="mt-3 text-base text-slate-500">
                    {next.client} / {next.category}
                  </p>
                </div>

                <span className="mt-7 text-sm font-semibold">
                  View case study →
                </span>
              </div>
            </Link>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 12 — FINAL CTA                                                   */}
        {/* ================================================================= */}

        <CTASection
          title="Have a project in mind?"
          description="Let's build something impactful together."
        />
      </main>

      {/* =================================================================== */}
      {/* MOTION                                                             */}
      {/* =================================================================== */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            /*
              ONE SHARED MOTION LANGUAGE:
              - fade
              - 14px rise
              - restrained duration

              No parallax.
              No scroll hijacking.
              No over-animation.
            */

            .case-reveal,
            .process-step,
            .impact-stat {
              opacity: 1;
              transform: translate3d(0,0,0);
            }

            @supports (animation-timeline: view()) {

              .case-reveal,
              .process-step,
              .impact-stat {
                animation:
                  caseStudyReveal
                  linear
                  both;

                animation-timeline:
                  view();

                animation-range:
                  entry 4%
                  cover 30%;
              }

              /*
                Gallery receives the same language,
                just slightly slower / more deliberate.
              */

              .gallery-reveal,
              .case-visual {
                animation:
                  caseStudyGalleryReveal
                  linear
                  both;

                animation-timeline:
                  view();

                animation-range:
                  entry 3%
                  cover 38%;
              }
            }


            @keyframes caseStudyReveal {

              from {
                opacity:
                  0;

                transform:
                  translate3d(
                    0,
                    14px,
                    0
                  );
              }

              to {
                opacity:
                  1;

                transform:
                  translate3d(
                    0,
                    0,
                    0
                  );
              }
            }


            @keyframes caseStudyGalleryReveal {

              from {
                opacity:
                  0;

                transform:
                  translate3d(
                    0,
                    20px,
                    0
                  )
                  scale(.99);
              }

              to {
                opacity:
                  1;

                transform:
                  translate3d(
                    0,
                    0,
                    0
                  )
                  scale(1);
              }
            }


            /* ============================================================
               NEXT PROJECT
            ============================================================ */

            .next-project {
              transition:
                transform 350ms cubic-bezier(.22,1,.36,1),
                box-shadow 350ms ease,
                border-color 350ms ease;
            }

            .next-project:hover {
              transform:
                translateY(-4px);

              border-color:
                rgba(
                  20,
                  99,
                  255,
                  .22
                );

              box-shadow:
                0
                28px
                80px
                rgba(
                  15,
                  55,
                  110,
                  .10
                );
            }


            /* ============================================================
               MOBILE PROCESS CONNECTION
            ============================================================ */

            @media (
              max-width:
              1023px
            ) {

              .process-step {
                padding-left:
                  70px;

                min-height:
                  130px;
              }

              .process-step > div:first-child {
                position:
                  absolute;

                left:
                  0;

                top:
                  0;
              }

              .process-step:not(:last-child)::after {
                content:
                  "";

                position:
                  absolute;

                left:
                  23px;

                top:
                  48px;

                bottom:
                  -32px;

                width:
                  1px;

                background:
                  #e2e8f0;
              }

              .process-step h3 {
                margin-top:
                  0;
              }
            }


            /* ============================================================
               REDUCED MOTION
            ============================================================ */

            @media (
              prefers-reduced-motion:
              reduce
            ) {

              .case-reveal,
              .process-step,
              .impact-stat,
              .gallery-reveal,
              .case-visual {
                animation:
                  none !important;

                opacity:
                  1 !important;

                transform:
                  none !important;
              }

              .next-project {
                transition:
                  none;
              }

              .next-project:hover {
                transform:
                  none;
              }
            }
          `,
        }}
      />
    </>
  );
}