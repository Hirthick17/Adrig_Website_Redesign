import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { WORK_ITEMS } from "@/lib/site-data";
import CTASection from "@/components/ui/CTASection";
import { WORK_DEMO_NOTE, WORK_DEMO_SHORT, WORK_IMAGES, workImages } from "@/content/work-images";

export const metadata: Metadata = {
  title: "Our Work — ADRIG",
};

/* =============================================================================
   PROJECT VISUALS
============================================================================= */

/* =============================================================================
   PROJECT SCREEN
   BASED DIRECTLY ON YOUR PROVIDED CSS
============================================================================= */

const PROJECT_SCREEN_STYLE: CSSProperties = {
  // Width comes from .project-screen-entry (min(1440px, 100%)); a fixed inline
  // width here overrode it and pushed every project panel to 1440px on phones.
  width: "100%",
  maxWidth: "1440px",
  height: "min-content",

  display: "flex",
  flexDirection: "column",

  justifyContent: "flex-start",
  alignItems: "center",

  backgroundColor: "#ffffff",

  overflow: "hidden",

  padding: "0px",

  alignContent: "center",
  flexWrap: "nowrap",

  gap: "0px",

  /*
   * Relative is intentional.
   *
   * Absolute would put every WORK_ITEMS entry
   * on top of each other.
   */
  position: "relative",

  borderRadius: "0px",
};

/* =============================================================================
   PAGE
============================================================================= */

export default function WorkIndex() {
  return (
    <>
      <main className="overflow-x-clip text-slate-950">
        {/* ================================================================= */}
        {/* 01 — HERO                                                        */}
        {/* ================================================================= */}

        <section className="relative min-h-[76svh] overflow-hidden">
          {/* Ambient background */}

          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(
                  circle at 78% 35%,
                  rgba(20,99,255,0.12),
                  transparent 34%
                ),

                radial-gradient(
                  circle at 20% 80%,
                  rgba(110,165,255,0.10),
                  transparent 32%
                ),

                linear-gradient(
                  180deg,
                  #ffffff 0%,
                  #f9fbff 55%,
                  #f5f9ff 100%
                )
              `,
            }}
          />

          {/* Grid */}

          <div
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              backgroundImage: `
                linear-gradient(
                  rgba(14,92,238,0.08) 1px,
                  transparent 1px
                ),

                linear-gradient(
                  90deg,
                  rgba(14,92,238,0.08) 1px,
                  transparent 1px
                )
              `,
              backgroundSize: "72px 72px",
            }}
          />

          <div className="shell relative z-10 grid min-h-[76svh] items-center gap-12 py-14 lg:grid-cols-[0.82fr_1.18fr] lg:gap-16">
            {/* ------------------------------------------------------------- */}
            {/* LEFT                                                         */}
            {/* ------------------------------------------------------------- */}

            <div>
              <p className="ds-eyebrow">
                Selected Work
              </p>

              <h1 className="ds-display mt-6 max-w-[650px]">
                Proven
                <span className="block">deployments.</span>

                <span className="mt-2 block bg-gradient-to-r from-[#0E5CEE] via-[#1463FF] to-[#74A9FF] bg-clip-text text-transparent">
                  Real impact.
                </span>
              </h1>

              <p className="mt-8 max-w-[500px] text-base leading-7 text-slate-500 sm:text-lg">
                AI, automation and software systems engineered around real
                operational constraints.
              </p>


              <a
                href="#deployments"
                className="group mt-9 inline-flex items-center gap-3 text-sm font-semibold text-slate-950"
              >
                Explore deployments

                <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#0E5CEE] text-white transition-transform duration-300 group-hover:translate-y-1">
                  ↓
                </span>
              </a>
            </div>

            {/* ------------------------------------------------------------- */}
            {/* RIGHT HERO VISUAL                                             */}
            {/* ------------------------------------------------------------- */}

            <div className="relative mx-auto w-full max-w-[760px] [perspective:1200px]">
              <div className="work-hero-visual relative overflow-hidden rounded-[30px] border border-white bg-white p-1.5 shadow-[0_45px_110px_rgba(13,57,124,0.16)]">
                <div className="relative aspect-[16/10] overflow-hidden rounded-[25px] bg-slate-950">
                  <Image
                    src={WORK_IMAGES["southern-railways"].cover}
                    alt={WORK_IMAGES["southern-railways"].alt.cover}
                    fill
                    sizes="(max-width: 768px) 100vw, 760px"
                    className="object-cover"
                  />

                  <div className="absolute inset-0 hidden bg-gradient-to-t from-[#03142F]/80 via-transparent to-transparent sm:block" />
                </div>

                {/* Phones: caption sits below the image. Larger screens: overlaid on it. */}
                <div className="px-4 pb-4 pt-4 sm:absolute sm:inset-x-1.5 sm:bottom-1.5 sm:p-8">
                  <div className="flex items-end justify-between gap-8">
                    <div>
                      <p className="font-mono text-[12px] uppercase tracking-[0.2em] text-[#1463FF] sm:text-blue-200">
                        ADRIG / Selected work
                      </p>

                      <p className="mt-2 max-w-[470px] text-xl font-normal leading-tight tracking-[-0.04em] text-[#0D1F3C] sm:mt-3 sm:text-3xl sm:text-white">
                        Systems designed around the operation — not around a
                        template.
                      </p>
                    </div>

                    <span className="hidden h-12 w-12 shrink-0 items-center justify-center rounded-full border border-white/30 text-xl text-white sm:flex">
                      ↗
                    </span>
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-8 -right-8 -z-10 h-[70%] w-[70%] rounded-[36px] bg-[#DCEAFF]/70" />
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 02 — OVERVIEW                                                    */}
        {/* ================================================================= */}

        <section className="overview-reveal-section relative h-[180vh]">
  <div className="sticky top-0 flex h-screen items-center overflow-hidden">
    <div className="shell w-full">
      <div className="grid gap-10 lg:grid-cols-[180px_1fr] lg:gap-14">
        {/* Left utility rail */}
        <div className="flex flex-col justify-between py-4">
          <div>
            <p className="ds-eyebrow">
              Our Work
            </p>
          </div>

          <div className="hidden lg:block">
            <div className="h-28 w-px bg-slate-200" />
          </div>
        </div>

        {/* Main text reveal area */}
        <div className="max-w-[1180px]">
          <h2 className="ds-display">
            <span className="overview-line-wrap block overflow-hidden">
              <span className="overview-line-animate overview-line-1 block text-slate-400">
                We don&apos;t build technology
              </span>
            </span>

            <span className="overview-line-wrap block overflow-hidden">
              <span className="overview-line-animate overview-line-2 block text-slate-400">
                to fill a portfolio.
              </span>
            </span>

            <span className="overview-line-wrap mt-4 block overflow-hidden">
              <span className="overview-line-animate overview-line-3 block text-[#1463FF]">
                We build it to remove
              </span>
            </span>

            <span className="overview-line-wrap block overflow-hidden">
              <span className="overview-line-animate overview-line-4 block text-[#1463FF]">
                operational friction.
              </span>
            </span>
          </h2>

          <div className="mt-10 max-w-[720px] overflow-hidden">
            <p className="overview-copy-animate text-base leading-8 text-slate-500 sm:text-lg">
              Each engagement starts with the actual workflow, bottleneck,
              constraints and business outcome. The system is then engineered
              around that operating reality.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

        {/* ================================================================= */}
        {/* 03 — REAL DEPLOYMENTS INTRO                                      */}
        {/* ================================================================= */}

        <section
          id="deployments"
          className="relative ds-section"
        >
          <div className="shell">
            <div className="flex flex-col gap-8 border-b border-slate-200 pb-10 lg:flex-row lg:items-end lg:justify-between">
              <h2 className="ds-h2 max-w-[880px]">
                Real deployments.
                <span className="block text-[#1463FF]">
                  One project at a time.
                </span>
              </h2>

              <div className="max-w-[420px] lg:pb-2">
                <p className="text-sm leading-7 text-slate-500 sm:text-base">
                  Each project enters as its own screen. Scroll through the
                  deployment, understand the context, then open the complete case
                  study.
                </p>
              </div>
            </div>
            <p className="mt-5 text-[13px] text-[#8A97AD]">{WORK_DEMO_NOTE}</p>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 04 — INDIVIDUAL PROJECT SCREENS                                  */}
        {/* ================================================================= */}

        <section className="relative bg-[#EEF4FF]">
          {WORK_ITEMS.map((work, index) => (
            <div
              key={work.slug}
              className="project-screen-entry mx-auto w-full max-w-[1440px]"
              style={PROJECT_SCREEN_STYLE}
            >
              <Link
                href={`/work/${work.slug}`}
                className="group grid min-h-[calc(100svh-72px)] w-full overflow-hidden bg-white lg:grid-cols-[0.82fr_1.18fr]"
              >
                {/* ========================================================= */}
                {/* LEFT PROJECT INFORMATION                                  */}
                {/* ========================================================= */}

                <div className="relative flex min-h-[520px] flex-col justify-between px-6 py-10 sm:px-10 sm:py-12 lg:min-h-[calc(100svh-72px)] lg:px-[5.5vw] lg:py-[6vh]">
                  {/* Top */}

                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                      <span className="font-mono text-[12px] text-[#1463FF]">
                        {String(index + 1).padStart(2, "0")}
                      </span>

                      <span className="ds-meta text-slate-400">
                        {work.category}
                      </span>
                    </div>

                    <span className="font-mono text-[12px] uppercase tracking-[0.16em] text-slate-300">
                      ADRiG / Work
                    </span>
                  </div>

                  {/* Center */}

                  <div className="my-auto py-10">
                    <h3 className="ds-h2 max-w-[610px] transition-transform duration-500 ease-out group-hover:translate-x-2">
                      {work.name}
                    </h3>

                    <p className="mt-5 text-lg font-medium text-[#1463FF]">
                      {work.client}
                    </p>

                    <p className="mt-7 max-w-[520px] text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
                      {work.summary}
                    </p>
                  </div>

                  {/* Bottom */}

                  <div className="flex items-center justify-between border-t border-slate-200 pt-6">
                    <div className="flex items-center gap-4 text-sm font-semibold text-slate-950">
                      View case study

                      <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#0E5CEE] text-white transition-transform duration-300 group-hover:translate-x-2">
                        →
                      </span>
                    </div>

                    <span className="hidden font-mono text-[12px] uppercase tracking-[0.18em] text-slate-300 sm:block">
                      Scroll / Explore
                    </span>
                  </div>
                </div>

                {/* ========================================================= */}
                {/* RIGHT PROJECT VISUAL                                      */}
                {/* ========================================================= */}

                <div className="relative flex w-full flex-col justify-center bg-[#E9F0FB] p-5 sm:p-8 lg:min-h-[calc(100svh-72px)] lg:p-12">
                  <div className="ds-frame w-full shadow-[0_30px_80px_rgba(13,57,124,0.12)]">
                    <div className="ds-media aspect-[16/10] w-full">
                      <Image
                        src={workImages(work.slug)?.cover ?? WORK_IMAGES["southern-railways"].cover}
                        alt={workImages(work.slug)?.alt.cover ?? `${work.name} project`}
                        fill
                        sizes="(max-width: 1024px) 100vw, 50vw"
                        className="project-entry-image object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.02]"
                      />
                    </div>
                  </div>
                  <p className="mt-4 flex items-center justify-between gap-4 text-[12.5px] text-[#8A97AD]">
                    <span>Fig. {String(index + 1).padStart(2, "0")} · {work.name}</span>
                    <span>{WORK_DEMO_SHORT}</span>
                  </p>
                </div>
              </Link>
            </div>
          ))}
        </section>

        

        {/* ================================================================= */}
        {/* 06 — CLOSING STATEMENT                                           */}
        {/* ================================================================= */}

        <section className="relative overflow-hidden py-24 sm:py-32">
          <div
            className="pointer-events-none absolute inset-0"
            style={{
              background: `
                radial-gradient(
                  circle at 15% 30%,
                  rgba(20,99,255,0.10),
                  transparent 30%
                ),

                radial-gradient(
                  circle at 88% 70%,
                  rgba(116,169,255,0.12),
                  transparent 32%
                )
              `,
            }}
          />

          <div className="shell relative z-10">
            <div className="grid gap-10 lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
              <h2 className="ds-display max-w-[960px]">
                Different problems.
                <span className="block text-[#1463FF]">
                  Same engineering discipline.
                </span>
              </h2>

              <p className="max-w-[450px] text-base leading-7 text-slate-500 lg:pb-2">
                The interface changes. The architecture changes. The operating
                constraint changes. The standard of execution does not.
              </p>
            </div>
          </div>
        </section>

        {/* ================================================================= */}
        {/* 07 — CTA                                                         */}
        {/* ================================================================= */}

        <CTASection
          title="Let's build the next success story."
          description="Have a mission-critical project in mind? We're ready to engineer it."
          primary={{ label: "Start a project", href: "/contact" }}
          secondary={null}
        />
      </main>

      {/* =================================================================== */}
      {/* ANIMATION + LAYOUT CSS                                              */}
      {/* =================================================================== */}

      <style
        dangerouslySetInnerHTML={{
          __html: `
            /* ============================================================
               HERO 3D DEPTH
            ============================================================ */


            .work-hero-visual {
              transform:
                perspective(1200px)
                rotateX(2deg)
                rotateY(-4deg);

              transform-origin: center;

              transition:
                transform 600ms cubic-bezier(.22,1,.36,1),
                box-shadow 600ms cubic-bezier(.22,1,.36,1);
            }

            .work-hero-visual:hover {
              transform:
                perspective(1200px)
                rotateX(0deg)
                rotateY(0deg)
                translateY(-6px);

              box-shadow:
                0 55px 130px rgba(13,57,124,.20);
            }


            /* ============================================================
               OVERVIEW TEXT
            ============================================================ */

            @supports (animation-timeline: view()) {

              .overview-line {
                animation:
                  overviewReveal linear both;

                animation-timeline:
                  view();

                animation-range:
                  entry 12% cover 62%;
              }

              .overview-line:nth-child(2) {
                animation-range:
                  entry 20% cover 66%;
              }

              .overview-line:nth-child(3) {
                animation-range:
                  entry 28% cover 72%;
              }

              .overview-line:nth-child(4) {
                animation-range:
                  entry 36% cover 78%;
              }

              .overview-support {
                animation:
                  overviewSupport linear both;

                animation-timeline:
                  view();

                animation-range:
                  entry 32% cover 74%;
              }
            }


            @keyframes overviewReveal {

              from {
                opacity: .12;

                transform:
                  translate3d(
                    0,
                    36px,
                    0
                  );

                filter:
                  blur(5px);
              }

              to {
                opacity: 1;

                transform:
                  translate3d(
                    0,
                    0,
                    0
                  );

                filter:
                  blur(0);
              }
            }


            @keyframes overviewSupport {

              from {
                opacity: 0;

                transform:
                  translate3d(
                    0,
                    25px,
                    0
                  );
              }

              to {
                opacity: 1;

                transform:
                  translate3d(
                    0,
                    0,
                    0
                  );
              }
            }


            /* ============================================================
               PROJECT SCREEN STRUCTURE
               YOUR PROVIDED CSS MODEL
            ============================================================ */

            .project-screen-entry {
              width:
                min(
                  1440px,
                  100%
                );

              height:
                min-content;

              display:
                flex;

              flex-direction:
                column;

              justify-content:
                flex-start;

              align-items:
                center;

              background-color:
                #ffffff;

              overflow:
                hidden;

              padding:
                0;

              align-content:
                center;

              flex-wrap:
                nowrap;

              gap:
                0;

              position:
                relative;

              border-radius:
                0;
            }


            /* ============================================================
               DIVIDER BETWEEN SCREENS
            ============================================================ */

            .project-screen-entry +
            .project-screen-entry {
              border-top:
                1px solid
                rgba(
                  148,
                  163,
                  184,
                  0.22
                );
            }


            /* ============================================================
               INDIVIDUAL PROJECT SCREEN ENTRY
            ============================================================ */

            @supports (animation-timeline: view()) {

              .project-screen-entry {
                animation:
                  projectScreenEntry
                  linear
                  both;

                animation-timeline:
                  view();

                animation-range:
                  entry 0%
                  cover 38%;
              }
            }


            @keyframes projectScreenEntry {

              0% {
                opacity:
                  0;

                transform:
                  translate3d(
                    0,
                    105px,
                    0
                  )
                  scale(.968);

                filter:
                  blur(7px);
              }


              25% {
                opacity:
                  .35;

                transform:
                  translate3d(
                    0,
                    65px,
                    0
                  )
                  scale(.978);

                filter:
                  blur(5px);
              }


              55% {
                opacity:
                  .78;

                transform:
                  translate3d(
                    0,
                    24px,
                    0
                  )
                  scale(.992);

                filter:
                  blur(2px);
              }


              100% {
                opacity:
                  1;

                transform:
                  translate3d(
                    0,
                    0,
                    0
                  )
                  scale(1);

                filter:
                  blur(0);
              }
            }


            /* ============================================================
               IMAGE INTERNAL DEPTH
            ============================================================ */

            .project-entry-image {
              transform:
                scale(1.015);

              will-change:
                transform;
            }

            @supports (animation-timeline: view()) {

              .project-screen-entry
              .project-entry-image {
                animation:
                  projectImageDepth
                  linear
                  both;

                animation-timeline:
                  view();

                animation-range:
                  entry 0%
                  exit 100%;
              }
            }


            @keyframes projectImageDepth {

              0% {
                transform:
                  scale(1.08)
                  translate3d(
                    0,
                    30px,
                    0
                  );
              }

              45% {
                transform:
                  scale(1.025)
                  translate3d(
                    0,
                    0,
                    0
                  );
              }

              100% {
                transform:
                  scale(1.065)
                  translate3d(
                    0,
                    -26px,
                    0
                  );
              }
            }


            /* ============================================================
               CATEGORY MARQUEE
            ============================================================ */

            .work-marquee {
              animation:
                workMarquee
                26s
                linear
                infinite;
            }


            @keyframes workMarquee {

              from {
                transform:
                  translate3d(
                    0,
                    0,
                    0
                  );
              }

              to {
                transform:
                  translate3d(
                    -50%,
                    0,
                    0
                  );
              }
            }


            /* ============================================================
               CTA MARQUEE
            ============================================================ */

            .cta-marquee {
              animation:
                ctaMarquee
                24s
                linear
                infinite;
            }


            @keyframes ctaMarquee {

              from {
                transform:
                  translate3d(
                    0,
                    0,
                    0
                  );
              }

              to {
                transform:
                  translate3d(
                    -50%,
                    0,
                    0
                  );
              }
            }


            /* ============================================================
               LARGE DESKTOP — PRESENT PROJECTS LIKE 1440 DESIGN FRAMES
            ============================================================ */

            @media (
              min-width:
              1500px
            ) {

              .project-screen-entry {
                margin-top:
                  28px;

                margin-bottom:
                  28px;

                box-shadow:
                  0
                  24px
                  80px
                  rgba(
                    15,
                    55,
                    115,
                    0.08
                  );
              }
            }


            /* ============================================================
               MOBILE
            ============================================================ */

            @media (
              max-width:
              1023px
            ) {

              .project-screen-entry {
                width:
                  100%;
              }

              @keyframes projectScreenEntry {

                0% {
                  opacity:
                    0;

                  transform:
                    translate3d(
                      0,
                      55px,
                      0
                    );

                  filter:
                    blur(3px);
                }

                100% {
                  opacity:
                    1;

                  transform:
                    translate3d(
                      0,
                      0,
                      0
                    );

                  filter:
                    blur(0);
                }
              }
            }


            /* ============================================================
               REDUCED MOTION
            ============================================================ */

            @media (
              prefers-reduced-motion:
              reduce
            ) {

              html {
                scroll-behavior:
                  auto;
              }

              .work-hero-visual,
              .overview-line,
              .overview-support,
              .project-screen-entry,
              .project-entry-image,
              .work-marquee,
              .cta-marquee {
                animation:
                  none !important;

                transition:
                  none !important;

                transform:
                  none !important;

                filter:
                  none !important;
              }

              .overview-line,
              .overview-support,
              .project-screen-entry {
                opacity:
                  1 !important;
              }

              
            }
          `,
        }}
      />
    </>
  );
}