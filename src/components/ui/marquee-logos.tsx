"use client";

import React from "react";
import type { IconType } from "react-icons";
import {
  SiDocker,
  SiFramer,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiTailwindcss,
} from "react-icons/si";
import { FaAws } from "react-icons/fa";
import { RiOpenaiFill } from "react-icons/ri";
import {
  SlidingLogoMarquee,
  SlidingLogoMarqueeItem,
} from "@/components/lightswind/sliding-logo-marquee";

/**
 * Technology marquee. Every item uses the same pill: official brand mark
 * (Simple Icons / Font Awesome / Remix via react-icons) at one size, in its
 * brand colour, followed by the name in the site type. No hand-drawn SVGs,
 * so nothing is distorted or mis-sized.
 */
const TOOLS: { id: string; name: string; Icon: IconType; color: string }[] = [
  { id: "nextjs", name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  { id: "tailwindcss", name: "Tailwind CSS", Icon: SiTailwindcss, color: "#06B6D4" },
  { id: "aws", name: "AWS", Icon: FaAws, color: "#FF9900" },
  { id: "framer", name: "Framer", Icon: SiFramer, color: "#0055FF" },
  { id: "python", name: "Python", Icon: SiPython, color: "#3776AB" },
  { id: "openai", name: "OpenAI", Icon: RiOpenaiFill, color: "#000000" },
  { id: "docker", name: "Docker", Icon: SiDocker, color: "#2496ED" },
  { id: "postgres", name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
];

export function EnterpriseToolsMarquee() {
  const items: SlidingLogoMarqueeItem[] = TOOLS.map(({ id, name, Icon, color }) => ({
    id,
    content: (
      <div className="flex h-14 items-center gap-3 rounded-2xl border border-[var(--ds-line)] bg-white px-6 shadow-[0_6px_18px_rgba(7,26,51,0.05)] transition-colors hover:border-[var(--ds-accent)]/40">
        <Icon aria-hidden="true" className="h-6 w-6 shrink-0" style={{ color }} />
        <span className="whitespace-nowrap text-[16px] font-medium tracking-[-0.01em] text-[var(--ds-ink)]">
          {name}
        </span>
      </div>
    ),
  }));

  return (
    <div className="relative left-1/2 w-[100vw] -translate-x-1/2 overflow-hidden py-4">
      <SlidingLogoMarquee
        items={items}
        speed={45}
        height="96px"
        gap="1rem"
        enableBlur={true}
        blurIntensity={2}
        pauseOnHover={true}
        showGridBackground={false}
      />
    </div>
  );
}

export default EnterpriseToolsMarquee;
