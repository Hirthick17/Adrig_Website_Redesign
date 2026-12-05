"use client";

import React from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { LayoutGrid } from "../ui/layout-grid";
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button";
import { WORK_ITEMS } from "@/lib/site-data";
import { WORK_DEMO_NOTE } from "@/content/work-images";


const CASE_STUDY_ASSETS = [
  {
    keywords: ["southern-railways", "rbms", "rail", "railway", "train", "metro", "transport"],
    image: "/images/work/southern-railways/cover.webp",
    label: "RBMS Railway Intelligence",
  },
  {
    keywords: ["rail-rules", "clarifier", "classifier", "rule", "rail rules"],
    image: "/images/work/rail-rules/cover.webp",
    label: "AI Rule Clarifier",
  },
  {
    keywords: ["trackon", "track-on", "track on", "tracking"],
    image: "/images/work/trackon/cover.webp",
    label: "TrackOn Operations",
  },
  {
    keywords: ["dagala-analytics", "dagala analysis", "analytics", "forecasting", "predictive"],
    image: "/images/work/dagala-analytics/cover.webp",
    label: "Dagala Analytics",
  },
  {
    keywords: ["dagala", "platform", "operations"],
    image: "/images/work/dagala/cover.webp",
    label: "Dagala Platform",
  },
  {
    keywords: ["miporis", "decision", "telemetry"],
    image: "/images/work/miporis/cover.webp",
    label: "Miporis Analytics",
  },
  {
    keywords: ["barron-tech-serve", "barron", "fintech", "mobile"],
    image: "/images/work/barron-tech-serve/cover.webp",
    label: "Barron Tech Serve",
  },
  {
    keywords: ["billsapp", "billing", "invoice", "finance", "saas"],
    image: "/images/work/billsapp/cover.webp",
    label: "Billsapp Enterprise",
  },
];

function resolveVisual(
  work: {
    slug?: string;
    name?: string;
    client?: string;
    summary?: string;
  },
  index: number,
) {
  const text = [
    work.slug,
    work.name,
    work.client,
    work.summary,
  ]
    .filter(Boolean)
    .join(" ")
    .toLowerCase();

  return (
    CASE_STUDY_ASSETS.find((item) =>
      item.keywords.some((keyword) =>
        text.includes(keyword),
      ),
    ) ??
    CASE_STUDY_ASSETS[
      index % CASE_STUDY_ASSETS.length
    ]
  );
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
    const visual = resolveVisual(work, index);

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
            items-start
            justify-between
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
            className="text-[14px] mt-2"
          >
            Explore all case studies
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

        <div className="mt-6 flex justify-end md:hidden">
          <Link
            href="/work"
            className="
              inline-flex
              items-center
              gap-2
              font-inter
              text-[14px]
              font-medium
              text-slate-800
            "
          >
            Explore all work
            <ArrowUpRight className="h-4 w-4 text-[#0E5CEE]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
