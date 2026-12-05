"use client";

import { useEffect, useRef, useState } from "react";
import {
  Activity,
  ChartPie,
  FileChartColumn,
  Merge,
  MonitorDot,
  Scale,
  ScanSearch,
  Bell,
  Bot,
  CalendarClock,
  ChartColumn,
  CircleCheck,
  CodeXml,
  FileText,
  Landmark,
  LayoutDashboard,
  MapPin,
  Plug,
  Receipt,
  RefreshCcw,
  Search,
  ShieldCheck,
  Smartphone,
  TrainFront,
  TrendingUp,
  Wallet,
  Workflow,
  type LucideIcon,
} from "lucide-react";
import { BRANDS, type BrandKey } from "@/components/ds/brands";
import type { WorkItem } from "@/lib/site-data";

/*
 * Case-study identity row: client, category, scope and stack shown as
 * marks (logo, icon, capability glyphs, tech logos) rather than plain text.
 */

const CATEGORY_ICON: Record<string, LucideIcon> = {
  Railways: TrainFront,
  Analytics: ChartColumn,
  Software: CodeXml,
  FinTech: Landmark,
  "AI Automation": Bot,
  "AI Sales & Marketing": Bot,
  "Governance & risk": Scale,
};

export const TECH_KEY: Record<string, BrandKey> = {
  React: "react",
  "Node.js": "node",
  PostgreSQL: "postgres",
  AWS: "aws",
  Python: "python",
  LangChain: "langchain",
  OpenAI: "openai",
  TensorFlow: "tensorflow",
  PyTorch: "pytorch",
};

/** Picks a glyph for a capability name by keyword. */
export function featureIcon(name: string): LucideIcon {
  const n = name.toLowerCase();
  const rules: [string[], LucideIcon][] = [
    [["unified analytics"], Merge],
    [["custom dashboard"], LayoutDashboard],
    [["operational dashboard"], MonitorDot],
    [["bi dashboard"], ChartPie],
    [["automated report"], FileChartColumn],
    [["reports & analytics"], ChartColumn],
    [["anomal"], ScanSearch],
    [["forecast"], TrendingUp],
    [["unified workflow"], Workflow],
    [["monitor"], Activity],
    [["schedul"], CalendarClock],
    [["tracking", "status"], MapPin],
    [["alert"], Bell],
    [["report", "analytics", "dashboard"], LayoutDashboard],
    [["forecast", "anomal"], TrendingUp],
    [["lookup", "reference"], Search],
    [["interpret"], FileText],
    [["role", "access"], ShieldCheck],
    [["integration"], Plug],
    [["workflow", "orchestration"], Workflow],
    [["agent"], Bot],
    [["mobile"], Smartphone],
    [["billing"], Receipt],
    [["payment"], Wallet],
    [["reconcil"], RefreshCcw],
  ];
  return rules.find(([keys]) => keys.some((k) => n.includes(k)))?.[1] ?? CircleCheck;
}

function ClientMark({ slug, client }: { slug: string; client: string }) {
  const [loaded, setLoaded] = useState(false);
  const img = useRef<HTMLImageElement>(null);
  useEffect(() => {
    const el = img.current;
    if (el?.complete && el.naturalWidth > 0) setLoaded(true);
  }, []);
  const initials = client
    .split(/\s+/)
    .map((w) => w[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();
  return (
    <span className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-[14px] border border-[var(--ds-line)] bg-white">
      {!loaded && <span className="text-[17px] font-semibold tracking-[-0.02em] text-[var(--ds-accent)]">{initials}</span>}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={img}
        src={`/images/clients/${slug}.png`}
        alt={loaded ? `${client} logo` : ""}
        onLoad={() => setLoaded(true)}
        className={loaded ? "h-full w-full object-contain p-1.5" : "hidden"}
      />
    </span>
  );
}

function Cell({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-[14px] text-[var(--ds-text)]">{label}</p>
      <div className="mt-4">{children}</div>
    </div>
  );
}

export function CaseMeta({ item }: { item: WorkItem }) {
  const CategoryIcon = CATEGORY_ICON[item.category] ?? CircleCheck;
  return (
    <div className="mt-12 grid gap-8 md:grid-cols-[0.9fr_0.8fr_1.5fr_1.1fr] md:gap-10">
      <Cell label="Client">
        <div className="flex items-center gap-4">
          <ClientMark slug={item.slug} client={item.client} />
          <span className="text-[19px] font-medium leading-tight tracking-[-0.02em] text-[var(--ds-ink)]">{item.client}</span>
        </div>
      </Cell>

      <Cell label="Category">
        <div className="flex items-center gap-4">
          <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-[14px] bg-[#EAF2FF] text-[var(--ds-accent)]">
            <CategoryIcon aria-hidden="true" className="h-6 w-6" strokeWidth={1.7} />
          </span>
          <span className="text-[19px] font-medium leading-tight tracking-[-0.02em] text-[var(--ds-ink)]">{item.category}</span>
        </div>
      </Cell>

      <Cell label="Scope">
        <p className="text-[19px] font-medium leading-tight tracking-[-0.02em] text-[var(--ds-ink)]">
          <span className="text-[var(--ds-accent)]">{item.keyFeatures.length}</span> core capabilities
        </p>
        <ul className="mt-3 flex flex-wrap gap-2">
          {item.keyFeatures.map((f) => {
            const I = featureIcon(f);
            return (
              <li key={f} className="inline-flex h-9 items-center gap-2 rounded-[10px] border border-[#BFD4FF] bg-white pl-1.5 pr-3 text-[13px] font-medium text-[var(--ds-ink)]">
                <span className="flex h-6 w-6 items-center justify-center rounded-[7px] bg-[#EAF2FF] text-[var(--ds-accent)]">
                  <I aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2} />
                </span>
                {f}
              </li>
            );
          })}
        </ul>
      </Cell>

      <Cell label="Technology">
        <ul className="flex flex-wrap gap-2">
          {item.technologies.map((t) => {
            const key = TECH_KEY[t];
            if (!key) {
              return (
                <li key={t} className="inline-flex h-10 items-center rounded-[10px] border border-[var(--ds-line)] bg-white px-3 text-[14px] font-medium text-[var(--ds-ink)]">
                  {t}
                </li>
              );
            }
            const { Icon, color, name } = BRANDS[key];
            return (
              <li key={t} className="inline-flex h-10 items-center gap-2 rounded-[10px] border border-[var(--ds-line)] bg-white px-3 text-[14px] font-medium text-[var(--ds-ink)]">
                <Icon aria-hidden="true" className="h-[18px] w-[18px]" style={{ color }} />
                {name}
              </li>
            );
          })}
        </ul>
      </Cell>
    </div>
  );
}
