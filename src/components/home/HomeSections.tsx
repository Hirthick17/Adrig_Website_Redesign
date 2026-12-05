"use client";

import SectionHeading from "@/components/ui/SectionHeading";
import StackingCards from "@/components/ui/stacking-card";
import StrengthsFullScreenHero from "@/components/home/StrengthsFullScreenHero";
import ProductsCarousel from "@/components/home/ProductsCarousel";
import AdrigProcessSection from "@/components/sections/AdrigProcessSection";
import { CaseStudiesShowcase } from "@/components/home/CaseStudiesShowcase";
import { AnimatedTestimonials } from "@/components/ui/animated-testimonials";
import { ArrowRight } from "lucide-react";
import { InteractiveHoverButton } from "@/registry/magicui/interactive-hover-button";
import { SERVICES } from "@/lib/site-data";

/* ============================================================= WHY ADRIG */

export function WhyAdrigSection() {
  return <StrengthsFullScreenHero />;
}

/* ============================================================== SERVICES */

const CAPABILITY_PALETTES = [
  { color: "#0B213F", image: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=800&auto=format&fit=crop&q=80" },
  { color: "#071A33", image: "https://images.unsplash.com/photo-1555066931-4365d14bab8c?w=800&auto=format&fit=crop&q=80" },
  { color: "#0B2447", image: "https://images.unsplash.com/photo-1518770660439-4636190af475?w=800&auto=format&fit=crop&q=80" },
  { color: "#0D1F3C", image: "https://images.unsplash.com/photo-1677442136019-21780efad99a?w=800&auto=format&fit=crop&q=80" },
  { color: "#081E3D", image: "https://images.unsplash.com/photo-1620712943543-bcc4688e7485?w=800&auto=format&fit=crop&q=80" },
  { color: "#092244", image: "https://images.unsplash.com/photo-1507146153580-69a1fe6d8aa1?w=800&auto=format&fit=crop&q=80" },
  { color: "#0B2852", image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?w=800&auto=format&fit=crop&q=80" },
  { color: "#071E3B", image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&auto=format&fit=crop&q=80" },
];

export function ServicesSection() {
  const serviceCards = SERVICES.map((s, idx) => {
    const palette = CAPABILITY_PALETTES[idx % CAPABILITY_PALETTES.length];
    return {
      title: s.name,
      description: s.overview,
      link: palette.image,
      color: palette.color,
      href: `/services/${s.slug}`,
    };
  });

  return (
    <section id="our-services">
      <StackingCards
        projects={serviceCards}
        headingTitle="Engineering intelligent enterprise capabilities."
        headingSubtitle="Eight interconnected capabilities engineered to build, automate, and scale modern business operations."
      />
    </section>
  );
}

/* ============================================================== PRODUCTS */

export function ProductsSection() {
  return <ProductsCarousel />;
}

/* =========================================================== HOW WE WORK */

export function HowWeWorkSection() {
  return <AdrigProcessSection />;
}

/* =========================================================== CASE STUDIES */

export function CaseStudiesSection() {
  return <CaseStudiesShowcase />;
}

/* ========================================================== TESTIMONIALS */

const TESTIMONIALS = [
  {
    quote:
      "ADRIG completely redesigned how our block management works. What used to be manual radio calls and paper logs is now a live dashboard — our control rooms operate with half the delays.",
    name: "Rajesh Murugan",
    designation: "Operations Manager, Southern Railways",
    src: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=3560&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "The AI Rule Clarifier gave our field officers consistent, auditable answers in under five seconds — something that used to take a phone call to head office and twenty minutes of waiting.",
    name: "Anitha Selvam",
    designation: "Field Operations Lead, Southern Railways",
    src: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "From the first architecture review to go-live, ADRIG kept every commitment. The analytics platform they built didn't just report data — it changed how we read our business.",
    name: "Karthik Balaji",
    designation: "CTO, Dagala Analytics",
    src: "https://images.unsplash.com/photo-1623582854588-d60de57fa33f?q=80&w=3540&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "We've worked with several AI vendors. ADRIG is the first that actually understood our constraints and built something our team could own and operate independently.",
    name: "Priya Nair",
    designation: "VP of Technology, Miporis",
    src: "https://images.unsplash.com/photo-1636041293178-808a6762ab39?q=80&w=3464&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
  {
    quote:
      "The platform scales with us. Six months after launch we doubled the transaction volume and didn't have to touch the infrastructure. That's what engineering trust looks like.",
    name: "Samuel Okonkwo",
    designation: "Engineering Lead, BillsApp Enterprise",
    src: "https://images.unsplash.com/photo-1624561172888-ac93c696e10c?q=80&w=2592&auto=format&fit=crop&ixlib=rb-4.0.3",
  },
];

export function TestimonialsSection() {
  return (
    <section
      id="testimonials"
      className="border-b border-slate-200/60 py-20 sm:py-28 relative overflow-hidden"
    >
      <div className="shell relative z-10">
        <div className="mb-8">
          <SectionHeading
            title="Trusted by engineering and operations leaders"
            align="center"
          />
        </div>
        <AnimatedTestimonials testimonials={TESTIMONIALS} autoplay />
      </div>
    </section>
  );
}

/* ============================================================ INDUSTRIES */
import Link from "next/link";
import { HeartPulse, Landmark, TrainFront, Truck, type LucideIcon } from "lucide-react";

const FEATURED_INDUSTRIES: { icon: LucideIcon; title: string; description: string; href: string }[] = [
  {
    icon: TrainFront,
    title: "Railways & Mobility",
    description:
      "Autonomous block management, real-time telemetry, and predictive maintenance for high-traffic transport corridors.",
    href: "/industries",
  },
  {
    icon: HeartPulse,
    title: "Clinical AI & Healthcare",
    description:
      "Air-gapped clinical knowledge retrieval, HIPAA-compliant patient triage, and automated multi-modal record synthesis.",
    href: "/industries",
  },
  {
    icon: Landmark,
    title: "Financial Ledgers & Banking",
    description:
      "High-throughput transaction validation, autonomous compliance audits, and sovereign event ledgers.",
    href: "/industries",
  },
  {
    icon: Truck,
    title: "Smart Logistics & Retail",
    description:
      "Sub-second ERP event routing, machine anomaly detection, and automated multimodal order dispatching.",
    href: "/industries",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="ds-section">
      <div className="shell">
        <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
          <div>
            <p className="ds-eyebrow">Industries</p>
            <h2 className="ds-h2 mt-5 max-w-[820px]">Domain expertise across mission-critical sectors.</h2>
          </div>
          <Link href="/industries" className="group ds-btn ds-btn--secondary">
            Explore all industries
            <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
          {FEATURED_INDUSTRIES.map(({ icon: Icon, title, description, href }) => (
            <Link key={title} href={href} className="group ds-card ds-card--interactive flex flex-col p-7">
              <span className="flex h-12 w-12 items-center justify-center rounded-[12px] bg-[#EAF2FF] text-[var(--ds-accent)]">
                <Icon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
              </span>
              <h3 className="ds-title mt-6">{title}</h3>
              <p className="ds-body mt-3 flex-1">{description}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--ds-accent)]">
                Explore solutions
                <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
              </span>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}

/* ========================================================== TECHNOLOGIES */
import { EnterpriseToolsMarquee } from "@/components/ui/marquee-logos";

export function TechnologiesSection() {
  return (
    <section
      id="technologies"
      className="border-b border-slate-200/60 min-h-[100svh] py-20 sm:py-28 relative overflow-hidden"
    >
      {/* Blueprint grid overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(14,92,238,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,92,238,0.03)_1px,transparent_1px)] bg-[size:48px_48px] pointer-events-none" />

      <div className="shell relative z-10 flex min-h-[100svh] flex-col justify-center">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <SectionHeading
            title="Modern enterprise tools & frameworks"
          />
          <InteractiveHoverButton
            variant="secondary"
            onClick={() => window.location.href = '/technologies'}
            className="text-[14px]"
          >
            <span>View all technologies</span>
            <ArrowRight className="w-4 h-4" />
          </InteractiveHoverButton>
        </div>

        {/* Continuous Animated Marquee with Enterprise Logos */}
        <EnterpriseToolsMarquee />


      </div>
    </section>
  );
}
