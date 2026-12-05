"use client";

import { useState } from "react";
import {
  BriefcaseBusiness,
  Calculator,
  Database,
  HardHat,
  Headset,
  Scale,
  Store,
  UserCog,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The people ADRIG solves problems for. Each persona has a portrait slot at
 * /images/personas/<id>.webp: when the file exists the real photo shows,
 * otherwise the role icon stays. Dropping the image file in is enough.
 */
export const PERSONAS = {
  "support-agent": { role: "Support agent", icon: Headset },
  "ops-manager": { role: "Operations manager", icon: BriefcaseBusiness },
  "accounts-exec": { role: "Accounts executive", icon: Calculator },
  "compliance-officer": { role: "Compliance officer", icon: Scale },
  "data-engineer": { role: "Data engineer", icon: Database },
  cto: { role: "Technology head", icon: UserCog },
  "field-officer": { role: "Field supervisor", icon: HardHat },
  "business-owner": { role: "Business owner", icon: Store },
} satisfies Record<string, { role: string; icon: LucideIcon }>;

export type PersonaKey = keyof typeof PERSONAS;

export function PersonaAvatar({ id, size = 48, className }: { id: PersonaKey; size?: number; className?: string }) {
  const [loaded, setLoaded] = useState(false);
  const Icon = PERSONAS[id].icon;
  return (
    <span
      className={cn("relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full border border-[#BFD4FF] bg-[#EAF2FF] text-[var(--ds-accent)]", className)}
      style={{ width: size, height: size }}
    >
      {!loaded && <Icon aria-hidden="true" style={{ width: size * 0.46, height: size * 0.46 }} strokeWidth={1.6} />}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={`/_next/image?url=${encodeURIComponent(`/images/personas/${id}.webp`)}&w=${size <= 48 ? 96 : size <= 64 ? 128 : 256}&q=75`}
        alt=""
        aria-hidden="true"
        onLoad={() => setLoaded(true)}
        onError={() => setLoaded(false)}
        className={cn("absolute inset-0 h-full w-full object-cover", loaded ? "opacity-100" : "opacity-0")}
      />
    </span>
  );
}
