"use client";

import {
  ArrowRight,
  BadgeCheck,
  Bot,
  ChartColumn,
  CircleCheck,
  FileImage,
  FileSpreadsheet,
  FileText,
  Globe,
  Mail,
  MessageSquare,
  Receipt,
  ScrollText,
  ServerCog,
  TriangleAlert,
  Unplug,
  UserRound,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BRANDS, type BrandKey } from "./brands";
import { PERSONAS, PersonaAvatar, type PersonaKey } from "./personas";

/*
 * Problem infographics for service pages (decision D17).
 * Every problem shows the person who has it, the tools as real logos and the
 * documents as file icons, so the visitor recognises the situation before
 * reading. One renderer, eight shapes; specs live in content/services.ts.
 */

export const DOCS = {
  pdf: { label: "PDF", icon: FileText },
  scan: { label: "Scanned form", icon: FileImage },
  email: { label: "Email", icon: Mail },
  sheet: { label: "Spreadsheet", icon: FileSpreadsheet },
  invoice: { label: "Invoice", icon: Receipt },
  contract: { label: "Contract", icon: ScrollText },
  chat: { label: "Chat", icon: MessageSquare },
  dashboard: { label: "Dashboard", icon: ChartColumn },
  server: { label: "Your servers", icon: ServerCog },
  public: { label: "Public AI API", icon: Globe },
  bot: { label: "Bot", icon: Bot },
  customer: { label: "Customer", icon: UserRound },
} satisfies Record<string, { label: string; icon: LucideIcon }>;

export type DocKey = keyof typeof DOCS;
export type Ref = BrandKey | DocKey;

type Who = { persona: PersonaKey; context: string; quote: string };

export type ProblemVisual =
  | ({ kind: "sources"; items: Ref[]; doc: string; pain: string } & Who)
  | ({ kind: "pile"; items: Ref[]; target: Ref; pain: string } & Who)
  | ({ kind: "queue"; messages: string[]; channels: Ref[]; pain: string } & Who)
  | ({ kind: "handoff"; chain: Ref[]; breakAt: number; pain: string } & Who)
  | ({ kind: "chart"; variant: "stale" | "anomaly" | "noise"; pain: string } & Who)
  | ({ kind: "leak"; from: Ref; to: Ref; items: Ref[]; pain: string } & Who)
  | ({ kind: "seats"; used: number; total: number; pain: string } & Who)
  | ({ kind: "resolved"; items: Ref[]; result: string } & Who);

/* ---------------------------------------------------------------- atoms */

export function isBrand(r: Ref): r is BrandKey {
  return r in BRANDS;
}

export function Chip({ r, className }: { r: Ref; className?: string }) {
  if (isBrand(r)) {
    const { name, Icon, color } = BRANDS[r];
    return (
      <span className={cn("inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] border border-[var(--ds-line)] bg-white px-3 py-2 text-[13.5px] font-medium text-[var(--ds-ink)]", className)}>
        <Icon aria-hidden="true" className="h-[18px] w-[18px]" style={{ color }} />
        {name}
      </span>
    );
  }
  const { label, icon: Icon } = DOCS[r];
  return (
    <span className={cn("inline-flex items-center gap-2 whitespace-nowrap rounded-[10px] border border-[var(--ds-line)] bg-white px-3 py-2 text-[13.5px] font-medium text-[var(--ds-ink)]", className)}>
      <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[var(--ds-accent)]" />
      {label}
    </span>
  );
}

function Pain({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#FFD8A8] bg-[#FFF4E5] px-3 py-1.5 text-[13.5px] font-medium text-[#8A4B0F]">
      <TriangleAlert aria-hidden="true" className="h-4 w-4 text-[#D9822B]" />
      {children}
    </span>
  );
}

function Good({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-1.5 rounded-full border border-[#BFE6CC] bg-[#EEFAF2] px-3 py-1.5 text-[13.5px] font-medium text-[#1D6B3A]">
      <CircleCheck aria-hidden="true" className="h-4 w-4 text-[#2E9B57]" />
      {children}
    </span>
  );
}

function PersonaRow({ persona, context, quote, tone = "problem" }: Who & { tone?: "problem" | "good" }) {
  return (
    <div className="flex items-start gap-3">
      <PersonaAvatar id={persona} size={52} />
      <div className="min-w-0">
        <p className="text-[14px] leading-tight">
          <span className="font-medium text-[var(--ds-ink)]">{PERSONAS[persona].role}</span>
          <span className="text-[var(--ds-text)]"> · {context}</span>
        </p>
        <p
          className={cn(
            "mt-2 inline-block rounded-[12px] rounded-tl-[3px] border px-3.5 py-2.5 text-[15px] leading-snug text-[var(--ds-ink)]",
            tone === "good" ? "border-[#BFE6CC] bg-[#F5FCF7]" : "border-[#BFD4FF] bg-white"
          )}
        >
          &ldquo;{quote}&rdquo;
        </p>
      </div>
    </div>
  );
}

function Stage({ children }: { children: React.ReactNode }) {
  return <div className="flex flex-wrap items-center justify-start gap-2.5">{children}</div>;
}

/* ---------------------------------------------------------------- shapes */

function Visual({ v }: { v: ProblemVisual }) {
  switch (v.kind) {
    case "sources":
      return (
        <Stage>
          <div className="grid w-full grid-cols-3 gap-2">
            {v.items.map((r, i) => (
              <div key={r} className="rounded-[12px] border border-[var(--ds-line)] bg-white p-2.5">
                <Chip r={r} className="border-0 p-0" />
                <div className="mt-2 flex items-center gap-1.5 rounded-md bg-[#F3F6FB] px-2 py-1.5 text-[11.5px] text-[var(--ds-text)]">
                  <FileText aria-hidden="true" className="h-3 w-3 shrink-0" />
                  <span className="truncate">{v.doc}</span>
                  <span className="ml-auto text-[10.5px] font-medium">v{i + 1}</span>
                </div>
              </div>
            ))}
          </div>
        </Stage>
      );
    case "pile":
      return (
        <Stage>
          <div className="relative h-[104px] w-[176px]">
            {v.items.map((r, i) => (
              <span key={r} className="absolute" style={{ left: i * 14, top: i * 18, transform: `rotate(${(i - 1) * 4}deg)` }}>
                <Chip r={r} className="shadow-[0_6px_14px_rgba(7,26,51,0.08)]" />
              </span>
            ))}
          </div>
          <ArrowRight aria-hidden="true" className="mx-2 h-5 w-5 text-[#9DB3D6]" />
          <div className="flex flex-col items-center gap-1">
            <Chip r={v.target} />
            <span className="text-[12.5px] text-[var(--ds-text)]">typed in by hand</span>
          </div>
        </Stage>
      );
    case "queue":
      return (
        <Stage>
          <div className="grid w-full grid-cols-[auto_1fr] items-center gap-x-2.5 gap-y-2">
            {v.messages.map((m, i) => (
              <div key={i} className="contents">
                <Chip r={v.channels[i % v.channels.length]} className="w-full justify-start px-2.5 py-1.5 text-[12px]" />
                <span className="truncate rounded-[10px] border border-[var(--ds-line)] bg-white px-3 py-1.5 text-[12.5px] text-[var(--ds-ink)]">{m}</span>
              </div>
            ))}
          </div>
        </Stage>
      );
    case "handoff":
      return (
        <div className="flex flex-wrap items-center gap-1.5 lg:flex-nowrap">
          {v.chain.map((r, i) => (
            <span key={r} className="inline-flex shrink-0 items-center gap-1.5">
              <Chip r={r} className="px-2.5" />
              {i < v.chain.length - 1 &&
                (i === v.breakAt ? (
                  <span className="inline-flex items-center gap-0.5 text-[#D9822B]">
                    <span className="h-px w-2 bg-[#FFD8A8]" />
                    <Unplug aria-hidden="true" className="h-4 w-4" />
                    <span className="h-px w-2 bg-[#FFD8A8]" />
                  </span>
                ) : (
                  <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#9DB3D6]" />
                ))}
            </span>
          ))}
        </div>
      );
    case "chart": {
      const pts = [30, 34, 31, 36, 33, 38, 35, 37, 62, 40, 36];
      return (
        <Stage>
          <svg viewBox="0 0 300 100" className="h-[104px] w-full max-w-[440px]" role="img" aria-label="Chart of an operational metric">
            {v.variant === "noise" ? (
              [0, 1, 2, 3, 4, 5].map((i) => (
                <rect key={i} x={10 + (i % 3) * 98} y={i < 3 ? 6 : 54} width="88" height="40" rx="6" fill="#fff" stroke="#D9E2EE" />
              ))
            ) : (
              <>
                <polyline
                  fill="none"
                  stroke="#1463FF"
                  strokeWidth="2"
                  points={pts.map((p, i) => `${10 + i * 28},${100 - p}`).join(" ")}
                  strokeDasharray={v.variant === "stale" ? "0" : undefined}
                />
                {v.variant === "stale" && <rect x="178" y="0" width="122" height="100" fill="#F3F7FF" opacity="0.92" />}
                {v.variant === "anomaly" && <circle cx={10 + 8 * 28} cy={100 - 62} r="7" fill="none" stroke="#D9822B" strokeWidth="2" />}
              </>
            )}
            {v.variant === "stale" && (
              <text x="239" y="54" textAnchor="middle" fontSize="11" fill="#52627A">report not ready</text>
            )}
            {v.variant === "noise" &&
              [0, 1, 2, 3, 4, 5].map((i) => (
                <polyline key={i} fill="none" stroke="#9DBBFF" strokeWidth="1.5" points={`${18 + (i % 3) * 98},${(i < 3 ? 36 : 84)} ${40 + (i % 3) * 98},${(i < 3 ? 22 : 70) + (i % 2) * 8} ${62 + (i % 3) * 98},${(i < 3 ? 30 : 76)} ${88 + (i % 3) * 98},${(i < 3 ? 16 : 64)}`} />
              ))}
          </svg>
        </Stage>
      );
    }
    case "leak":
      return (
        <Stage>
          <div className="flex flex-col items-center gap-1.5 rounded-[12px] border border-dashed border-[#9DBBFF] p-2.5">
            <Chip r={v.from} />
            <div className="flex gap-1">
              {v.items.map((r) => (
                <Chip key={r} r={r} className="px-2 py-1 text-[11px]" />
              ))}
            </div>
          </div>
          <span className="inline-flex items-center gap-1 text-[#D9822B]">
            <span className="h-px w-5 bg-[#FFD8A8]" />
            <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </span>
          <Chip r={v.to} />
        </Stage>
      );
    case "seats": {
      return (
        <Stage>
          <div className="grid grid-cols-10 gap-1.5">
            {Array.from({ length: v.total }).map((_, i) => (
              <span
                key={i}
                className={cn("flex h-6 w-6 items-center justify-center rounded-md border", i < v.used ? "border-[#BFD4FF] bg-white text-[var(--ds-accent)]" : "border-dashed border-[#FFD8A8] bg-[#FFF8EF] text-[#E5B07A]")}
              >
                <UserRound aria-hidden="true" className="h-3.5 w-3.5" />
              </span>
            ))}
          </div>
          <span className="text-[12px] text-[var(--ds-text)]">Paid seats · used vs. unused (illustrative)</span>
        </Stage>
      );
    }
    case "resolved":
      return (
        <Stage>
          <div className="flex w-full flex-wrap items-center gap-2 lg:flex-nowrap lg:justify-between">
            {v.items.map((r) => (
              <Chip key={r} r={r} className="px-2 py-1.5 text-[12px]" />
            ))}
            <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-[var(--ds-accent)]" />
            <span className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap rounded-[10px] border border-[#BFD4FF] bg-[#F3F7FF] px-2.5 py-1.5 text-[12px] font-medium text-[var(--ds-accent)]">
              <BadgeCheck aria-hidden="true" className="h-4 w-4" />
              {v.result}
            </span>
          </div>
        </Stage>
      );
  }
}

/* One rail, three rows on the same left edge: where it happens, who feels it,
   what it costs. Fixed 20px rhythm so every service reads the same way. */
function RailRow({ n, label, children, last = false }: { n: number; label: string; children: React.ReactNode; last?: boolean }) {
  return (
    <li className="relative grid grid-cols-[28px_1fr] gap-x-4">
      {!last && <span aria-hidden="true" className="absolute left-[13.5px] top-8 bottom-[-20px] w-px bg-[#D9E4F5]" />}
      <span className="relative z-10 flex h-7 w-7 items-center justify-center rounded-full border border-[#BFD4FF] bg-white text-[12px] font-semibold tabular-nums text-[var(--ds-accent)]">
        {n}
      </span>
      <div className="min-w-0 pt-[3px]">
        <p className="text-[11.5px] font-semibold uppercase tracking-[0.12em] text-[#8A97AD]">{label}</p>
        <div className="mt-2.5">{children}</div>
      </div>
    </li>
  );
}

export function ProblemInfographic({ v, className }: { v: ProblemVisual; className?: string }) {
  const good = v.kind === "resolved";
  return (
    <figure className={cn("w-full", className)}>
      <ol className="space-y-5">
        <RailRow n={1} label={good ? "How it works now" : "Where it happens"}>
          <Visual v={v} />
        </RailRow>
        <RailRow n={2} label={good ? "Who it helps" : "Who feels it"}>
          <PersonaRow persona={v.persona} context={v.context} quote={v.quote} tone={good ? "good" : "problem"} />
        </RailRow>
        <RailRow n={3} label={good ? "What changes" : "What it costs"} last>
          {good ? <Good>What changes with ADRIG</Good> : <Pain>{(v as { pain: string }).pain}</Pain>}
        </RailRow>
      </ol>
    </figure>
  );
}
