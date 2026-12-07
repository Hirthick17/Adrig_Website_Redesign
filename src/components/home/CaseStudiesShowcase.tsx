"use client";

import React from "react";
import { ArrowUpRight } from "lucide-react";
import { LayoutGrid } from "../ui/layout-grid";
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button";
import { WORK_ITEMS } from "@/lib/site-data";
import { WORK_DEMO_NOTE, workImages } from "@/content/work-images";


/** Each card shows its own project's cover, resolved by slug (never by keyword, which
    matched every rail project to the RBMS cover). */
function resolveVisual(work: { slug: string; name: string }) {
  const set = workImages(work.slug);
  return { image: set?.cover ?? "", alt: set?.alt.cover ?? work.name };
}

function CaseStudyContent({
  title,
  client,
  summary,
  slug,
}: {
  title: string;
  client?: string;
  summary?: string;
  slug: string;
}) {
  return (
    <div className="flex h-full w-full flex-col justify-between">
      {/* TOP COPY */}
      <div className="max-w-xl">
        {client && (
          <p className="font-inter text-[13px] font-semibold tracking-wide text-slate-500 uppercase">
            {client}
          </p>
        )}

        <h3 className="mt-2 max-w-[560px] font-poppins text-[26px] font-medium leading-[1.06] tracking-[-0.035em] text-[#0E5CEE] sm:text-[32px] lg:text-[38px]">
          {title}
        </h3>
      </div>

      {/* BOTTOM COPY */}
      <div className="flex items-end justify-between gap-5">
        {summary && (
          <div className="max-w-[460px]">
            <p className="font-inter text-[14px] font-normal leading-[1.55] text-slate-600 sm:text-[15px]">
              {summary}
            </p>
          </div>
        )}

        <InteractiveHoverButton
          onClick={() => window.location.href = `/work/${slug}`}
          className="h-11 w-11 shrink-0"
          title={`View ${title}`}
        >
          <ArrowUpRight className="h-6 w-6" />
        </InteractiveHoverButton>
      </div>
    </div>
  );
}

export function CaseStudiesShowcase() {
  const featured = WORK_ITEMS.filter((w) => w.slug !== "miporis").slice(0, 3);

  const cards = featured.map((work, index) => {
    const visual = resolveVisual(work);

    const layoutClasses = [
      "md:col-span-2",
      "col-span-1",
      "col-span-1",
    ];

    return {
      id: index + 1,

      content: (
        <CaseStudyContent
          title={work.name}
          client={work.client}
          summary={work.summary}
          slug={work.slug}
        />
      ),

      className: layoutClasses[index] || "col-span-1",

      thumbnail: visual.image,
      alt: visual.alt,
    };
  });

  return (
    <section
      id="case-studies"
      className="
        relative
        overflow-hidden
        bg-transparent
        py-12
        sm:py-16
        lg:py-20
      "
    >
      <div className="shell">

        {/* TITLE SECTION — OUTSIDE THE GRID */}
        <div
          className="
            relative
            z-20
            mb-8
            flex
            flex-col
            items-start
            gap-5
            sm:flex-row
            sm:justify-between
            px-5
            pt-5
            sm:mb-10
            sm:px-8
            sm:pt-7
            lg:px-10
          "
        >
          <div className="pointer-events-none">
            <h2
              className="ds-h2 max-w-4xl mx-auto font-sans"
            >
              Work built around
              real operations.
            </h2>
          </div>

          <InteractiveHoverButton
            onClick={() => window.location.href = '/work'}
            className="mt-2 shrink-0 whitespace-nowrap text-[14px]"
          >
            Explore work
          </InteractiveHoverButton>
        </div>

        {/* HERO-LIKE GRID */}
        <div
          className="
            relative
            overflow-hidden
            rounded-[28px]
          "
        >
          <LayoutGrid cards={cards} />
        </div>

        <p className="mt-4 px-1 text-[13px] text-[#8A97AD]">{WORK_DEMO_NOTE}</p>
      </div>
    </section>
  );
}
