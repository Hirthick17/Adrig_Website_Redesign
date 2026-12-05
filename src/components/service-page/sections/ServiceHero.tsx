"use client";

import React, { useRef } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";

import type { ServiceKey } from "@/content/services";

type HeroContent = {
  eyebrow?: string;
  title: string;
  emphasis: string;
  description: string;
  primaryCta: string;
};

const EASE = [0.22, 1, 0.36, 1] as const;

const FALLBACK_IMAGES = [
  "/images/chatbot posters/chatbot-meme-01-repetitive-faq-2x3.png",
  "/images/chatbot posters/chatbot-meme-02-understands-but-cant-act-2x3.png",
  "/images/chatbot posters/chatbot-meme-03-chatbot-support-team-2x3.png",
];

/**
 * One poster in the newspaper spread: a 4px white mat with a hairline, the
 * image cut to the slot (object-cover) so it fills the frame edge to edge.
 * Posters are 2:3 (1200×1800).
 */
function Poster({
  src,
  alt,
  index,
  priority = false,
  delay,
  className = "",
}: {
  src: string;
  alt: string;
  index: number;
  priority?: boolean;
  delay: number;
  className?: string;
}) {
  return (
    <motion.figure
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, delay, ease: EASE }}
      className={`flex min-h-0 flex-col ${className}`}
    >
      <div className="ds-frame min-h-0 flex-1">
        <div className="ds-media h-full w-full">
          <Image
            src={src}
            alt={alt}
            fill
            priority={priority}
            sizes={priority ? "(max-width: 1024px) 66vw, 38vw" : "(max-width: 1024px) 33vw, 19vw"}
            className="object-cover object-top"
            unoptimized={src.startsWith("http")}
          />
        </div>
      </div>
      <figcaption className="mt-2 text-[11px] font-medium uppercase tracking-[0.14em] text-[var(--ds-faint,rgba(11,18,32,.38))] tabular-nums">
        Fig. {String(index).padStart(2, "0")}
      </figcaption>
    </motion.figure>
  );
}

export function ServiceHero({
  serviceKey,
  content,
  heroImages,
}: {
  serviceKey: ServiceKey;
  content: HeroContent;
  heroImages?: string[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  const images = heroImages && heroImages.length ? heroImages : FALLBACK_IMAGES;
  const mainImage = images[0] ?? FALLBACK_IMAGES[0];
  const secondaryImage = images[1] ?? mainImage;
  const tertiaryImage = images[2] ?? secondaryImage;
  const label = content.eyebrow ?? serviceKey;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  /* One gentle drift for the whole spread; the columns stay locked together. */
  const spreadY = useTransform(scrollYProgress, [0, 1], [0, 28]);

  return (
    <section ref={sectionRef} className="relative min-h-svh overflow-hidden">
      <div className="shell relative z-10 grid min-h-svh grid-cols-1 items-center gap-14 pb-20 pt-36 lg:grid-cols-12 lg:gap-16 lg:pt-32">
        {/* LEFT: editorial copy */}
        <div className="lg:col-span-5">
          {content.eyebrow && (
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: EASE }}
              className="ds-eyebrow mb-7"
            >
              {content.eyebrow}
            </motion.p>
          )}

          <motion.h1
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.05, ease: EASE }}
            className="ds-display max-w-[680px]"
          >
            {content.title} <span className="ds-em">{content.emphasis}</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.14, ease: EASE }}
            className="ds-lead mt-7 max-w-[560px]"
          >
            {content.description}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.22 }}
            className="mt-9 flex flex-wrap gap-3"
          >
            <Link href="/contact" className="ds-btn ds-btn--primary">
              {content.primaryCta}
              <ArrowRight className="h-4 w-4" />
            </Link>
            <a href="#problem" className="ds-btn ds-btn--secondary">
              See the problem
            </a>
          </motion.div>
        </div>

        {/* RIGHT: newspaper spread. A double rule on top, a lead poster over two
            columns, two stacked posters in the third, hairline column rules. */}
        <motion.div style={{ y: spreadY }} className="relative lg:col-span-7">
          <div aria-hidden="true" className="border-t-[3px] border-[var(--ds-ink)] pt-[3px]">
            <div className="border-t border-[var(--ds-ink)]" />
          </div>

          <div className="grid grid-cols-[2fr_1fr] pt-4">
            <div className="border-r border-[var(--ds-line)] pr-4 sm:pr-5">
              <Poster
                src={mainImage}
                alt={`${label}: main poster`}
                index={1}
                priority
                delay={0.12}
                className="[&>.ds-frame]:aspect-[2/3] [&>.ds-frame]:flex-none"
              />
            </div>

            <div className="flex flex-col pl-4 sm:pl-5">
              <Poster
                src={secondaryImage}
                alt={`${label}: supporting poster`}
                index={2}
                delay={0.2}
                className="flex-1 border-b border-[var(--ds-line)] pb-4"
              />
              <Poster
                src={tertiaryImage}
                alt={`${label}: second supporting poster`}
                index={3}
                delay={0.27}
                className="flex-1 pt-4"
              />
            </div>
          </div>

          <div aria-hidden="true" className="mt-4 border-t border-[var(--ds-ink)]" />
        </motion.div>
      </div>
    </section>
  );
}

export default ServiceHero;
