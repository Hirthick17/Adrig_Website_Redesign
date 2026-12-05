"use client";

import React from "react";
import { Carousel, Card } from "@/components/ui/apple-cards-carousel";
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button";
import { PRODUCTS } from "@/lib/site-data";
import { WORK_DEMO_NOTE } from "@/content/work-images";

/* ---- Per-product expanded content ---- */

const PRODUCT_DETAILS: Record<
  string,
  { features: string[]; tech: string[]; image: string }
> = {
  rbms: {
    features: [
      "Real-time block operations monitoring across railway zones",
      "Automated coordination between control rooms and field staff",
      "Digital reporting that replaces manual paper-based workflows",
      "Live tracking dashboards with incident alerts",
    ],
    tech: ["React", "Node.js", "PostgreSQL", "AWS"],
    image: "/images/work/southern-railways/screen-a.webp",
  },
  billsapp: {
    features: [
      "Unified billing and payment processing for businesses of any scale",
      "Automated invoice generation and reconciliation",
      "Multi-channel payment acceptance with live reporting",
      "Compliance-ready audit trails and exportable records",
    ],
    tech: ["React", "Node.js", "PostgreSQL"],
    image: "/images/work/billsapp/screen-a.webp",
  },
  aladdyn: {
    features: [
      "Answers customer enquiries on Instagram, Facebook and WhatsApp",
      "Connects to Shopify for products, prices, stock and order status",
      "Captures interested buyers and hands them to the sales team",
      "Built and used in-house as ADRIG's own internal product",
    ],
    tech: ["Python", "LangChain", "React", "AWS"],
    image: "/images/work/aladdyn/screen-a.webp",
  },
  "track-on": {
    features: [
      "Live asset and operations tracking with sub-minute refresh",
      "Configurable alert thresholds and escalation rules",
      "Integrated map view with historical replay",
      "Role-based dashboards for field, management, and executive teams",
    ],
    tech: ["React", "Node.js", "AWS"],
    image: "/images/work/trackon/screen-a.webp",
  },
  "dagala-analytics": {
    features: [
      "Self-serve analytics platform with drag-and-drop exploration",
      "Anomaly detection and trend forecasting on operational data",
      "Scheduled reports with automated distribution",
      "Embeddable dashboards for internal and client-facing use",
    ],
    tech: ["Python", "TensorFlow", "React", "AWS"],
    image: "/images/work/dagala-analytics/screen-a.webp",
  },
  "ai-rule-clarifier": {
    features: [
      "Natural-language lookup trained on complex operational rule books",
      "Consistent, auditable answers for field decision-making",
      "Context-aware responses that cite specific rule sections",
      "Deployable on-premise for secure, air-gapped environments",
    ],
    tech: ["Python", "LangChain", "OpenAI"],
    image: "/images/work/rail-rules/screen-a.webp",
  },
};

function ProductContent({ slug }: { slug: string }) {
  const product = PRODUCTS.find((p) => p.slug === slug);
  const details = PRODUCT_DETAILS[slug];
  if (!product || !details) return null;

  return (
    <div className="space-y-6">
      {/* Description block */}
      <div className="rounded-3xl bg-[#f7f9fc] p-8 md:p-12">
        <p className="mx-auto max-w-3xl text-base leading-relaxed text-[#1b293d] md:text-lg">
          <span className="font-semibold text-[#0B1220]">
            {product.tagline}.
          </span>{" "}
          {product.description}
        </p>
      </div>

      {/* Features */}
      <div className="rounded-3xl bg-[#f7f9fc] p-8 md:p-12">
        <h4 className="mb-6 text-xs font-bold uppercase tracking-[.18em] text-[#0E5CEE]">
          Key capabilities
        </h4>
        <ul className="mx-auto max-w-3xl space-y-4">
          {details.features.map((f, i) => (
            <li key={i} className="flex items-start gap-3 text-[#1b293d]">
              <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#0E5CEE]" />
              <span className="text-[15px] leading-relaxed">{f}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Tech + CTA */}
      <div className="rounded-3xl bg-[#f7f9fc] p-8 md:p-12">
        <div className="mx-auto flex max-w-3xl flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h4 className="mb-3 text-xs font-bold uppercase tracking-[.18em] text-[#0E5CEE]">
              Built with
            </h4>
            <div className="flex flex-wrap gap-2">
              {details.tech.map((t) => (
                <span
                  key={t}
                  className="rounded-full border border-[rgba(11,18,32,.12)] bg-white px-4 py-1.5 text-[13px] font-medium text-[#0B1220]"
                >
                  {t}
                </span>
              ))}
            </div>
          </div>
          <InteractiveHoverButton
            onClick={() => window.location.href = `/products#${slug}`}
            className="text-[14px]"
          >
            Explore {product.name}
            <svg
              width="14"
              height="14"
              viewBox="0 0 16 16"
              fill="none"
            >
              <path
                d="M2.5 8h11m0 0L9 3.5M13.5 8 9 12.5"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </InteractiveHoverButton>
        </div>
      </div>
    </div>
  );
}

/* ---- Card images matched per product ---- */
const PRODUCT_IMAGES: Record<string, string> = {
  rbms: "/images/work/southern-railways/cover.webp",
  billsapp: "/images/work/billsapp/cover.webp",
  aladdyn: "/images/work/aladdyn/cover.webp",
  "track-on": "/images/work/trackon/cover.webp",
  "dagala-analytics": "/images/work/dagala-analytics/cover.webp",
  "ai-rule-clarifier": "/images/work/rail-rules/cover.webp",
};

/* ================================================================ Export */

export default function ProductsCarousel() {
  const cardsData = PRODUCTS.map((product) => ({
    category: product.tagline,
    title: product.name,
    src:
      PRODUCT_IMAGES[product.slug] ??
      "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80",
    content: <ProductContent slug={product.slug} />,
  }));

  const cards = cardsData.map((card, index) => (
    <Card key={card.src + index} card={card} index={index} />
  ));

  return (
    <section
      id="our-products"
      className="border-b border-adrig-hairline bg-transparent ds-section"
    >
      {/* Section header — aligned to the shell container */}
      <div className="shell">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-2">
          <div className="max-w-2xl">
            <h2 className="ds-h2 max-w-4xl mx-auto font-sans">
              Platforms built from real operations
            </h2>
            <p className="mt-4 max-w-xl text-[15.5px] leading-[1.65] text-adrig-muted">
              Each product emerged from solving a real enterprise challenge — then
              engineered into a platform others can deploy.
            </p>
          </div>
          <InteractiveHoverButton
            variant="secondary"
            onClick={() => window.location.href = '/products'}
            className="text-[14px]"
          >
            View all products →
          </InteractiveHoverButton>
        </div>
      </div>

      {/* Carousel — full-bleed scroll, aligned to shell on left edge */}
      <Carousel items={cards} />
      <div className="shell">
        <p className="mt-2 text-[13px] text-[#8A97AD]">{WORK_DEMO_NOTE}</p>
      </div>
    </section>
  );
}
