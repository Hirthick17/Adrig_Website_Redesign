"use client";

import React from "react";
import {
  ArrowDown,
  ArrowRight,
  Check,
  CircleAlert,
  Database,
  FileText,
  Globe2,
  Link2,
  Lock,
  Server,
  UserRound,
  X,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BRANDS } from "./brands";
import { Chip, DOCS, isBrand, type Ref } from "./problem-infographics";
import { PERSONAS, PersonaAvatar, type PersonaKey } from "./personas";

/*
 * Pipeline stage visuals for the "How it works" section of every service page.
 * Each stage shows a worked example of the thing it handles (a message, a
 * record, a query, a block) so the visitor sees what happens instead of
 * reading a label. Values are illustrative examples, never performance claims,
 * and the panel says so.
 */

type State = "pass" | "flag" | "miss";

export type PipelineVisual = { title: string } & (
  | { kind: "message"; channel: Ref; from: string; text: string; time?: string; attachment?: string }
  | { kind: "tagged"; text: string; tags: { text: string; label: string }[]; intent: string }
  | { kind: "ranked"; query?: string; items: { label: string; ref: Ref; score: number }[]; cutoff: number }
  | { kind: "checks"; items: { label: string; state: State; note?: string }[]; footer?: string }
  | { kind: "answer"; question?: string; text: string; sources: string[] }
  | { kind: "redact"; doc: string; lines: (string | { r: string })[][]; footer: string }
  | { kind: "pair"; input: string; output: string[] }
  | { kind: "compare"; columns: string[]; rows: { label: string; cells: State[] }[] }
  | { kind: "layers"; items: { label: string; detail: string; ref?: Ref }[] }
  | { kind: "request"; from?: Ref; method: string; path: string; lines: string[]; status?: string; response?: string[] }
  | { kind: "fields"; doc: Ref; docLabel: string; fields: { k: string; v: string; flag?: boolean }[] }
  | { kind: "approval"; persona: PersonaKey; question: string; detail: string; actions: [string, string] }
  | { kind: "log"; lines: { t?: string; ref?: Ref; text: string; tone?: "ok" | "warn" | "info" }[]; footer?: string }
  | { kind: "table"; columns: string[]; rows: { cells: string[]; tone?: "drop" | "ok" | "warn"; note?: string }[] }
  | { kind: "mapping"; from: Ref; to: Ref; rows: { a: string; b: string }[] }
  | { kind: "signals"; items: { label: string; unit: string; seed: number; alert?: boolean }[] }
  | { kind: "calendar"; label: string; selected: number }
  | { kind: "series"; label: string; note: string }
  | { kind: "hops"; items: { label: string; detail: string; icon: keyof typeof HOP_ICONS }[] }
  | { kind: "screen"; app: string; rows: { a: string; b: string; status: "Paid" | "Due" | "Overdue" }[] }
  | { kind: "scorecard"; items: { label: string; level: 1 | 2 | 3; note: string }[] }
  | { kind: "flow"; nodes: Ref[]; caption: string }
  | { kind: "split"; items: { label: string; share: number }[]; note: string }
  | { kind: "roadmap"; cols: string[]; rows: { label: string; start: number; span: number }[] }
  | { kind: "states"; states: string[]; current: number; rule: string }
  | { kind: "blocks"; blocks: { n: string; txs: string[] }[] }
  | { kind: "partitions"; topic: string; lanes: number[]; consumer: string }
  | { kind: "snapshots"; items: { v: string; when: string; note: string }[]; current: number }
  | { kind: "sql"; query: string[]; result: { label: string; value: number }[] }
);

const HOP_ICONS = { user: UserRound, edge: Globe2, server: Server, db: Database, lock: Lock, file: FileText } satisfies Record<
  string,
  LucideIcon
>;

/* ---------------------------------------------------------------- atoms */

const box = "rounded-[12px] border border-[var(--ds-line)] bg-white";
const mono = "font-mono text-[12.5px] leading-[1.55]";

function RefIcon({ r, className }: { r: Ref; className?: string }) {
  if (isBrand(r)) {
    const { Icon, color } = BRANDS[r];
    return <Icon aria-hidden="true" className={cn("h-4 w-4 shrink-0", className)} style={{ color }} />;
  }
  const Icon = DOCS[r].icon;
  return <Icon aria-hidden="true" className={cn("h-4 w-4 shrink-0 text-[var(--ds-accent)]", className)} />;
}

function refName(r: Ref) {
  return isBrand(r) ? BRANDS[r].name : DOCS[r].label;
}

function Badge({ state, children }: { state: State | "info"; children?: React.ReactNode }) {
  const tone = {
    pass: "border-[#ABEFC6] bg-[#ECFDF3] text-[#067647]",
    flag: "border-[#FEDF89] bg-[#FFFAEB] text-[#B54708]",
    miss: "border-[#E4E7EC] bg-[#F2F4F7] text-[#667085]",
    info: "border-[#BFD4FF] bg-[var(--ds-accent-soft)] text-[var(--ds-accent)]",
  }[state];
  const Icon = state === "pass" ? Check : state === "flag" ? CircleAlert : state === "miss" ? X : null;
  return (
    <span className={cn("inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[12px] font-medium", tone)}>
      {Icon && <Icon aria-hidden="true" className="h-3.5 w-3.5" strokeWidth={2.4} />}
      {children}
    </span>
  );
}

function StateDot({ state }: { state: State }) {
  const label = state === "pass" ? "Passes" : state === "flag" ? "Partly" : "Fails";
  return (
    <span className="flex justify-center" title={label}>
      <Badge state={state} />
      <span className="sr-only">{label}</span>
    </span>
  );
}

/** Deterministic sparkline points, so the same stage always draws the same line. */
function wave(seed: number, n = 28, spike?: number) {
  return Array.from({ length: n }, (_, i) => {
    let y = 0.5 + 0.22 * Math.sin(i * 0.62 + seed) + 0.1 * Math.sin(i * 1.7 + seed * 2.3);
    if (spike !== undefined && i >= spike) y += (i - spike + 1) * 0.07;
    return Math.max(0.06, Math.min(0.96, y));
  });
}

function pathFrom(ys: number[], w: number, h: number) {
  return ys.map((y, i) => `${i ? "L" : "M"}${((i / (ys.length - 1)) * w).toFixed(1)},${(h - y * h).toFixed(1)}`).join(" ");
}

/* ---------------------------------------------------------------- kinds */

function Visual({ v }: { v: PipelineVisual }) {
  switch (v.kind) {
    case "message":
      return (
        <div className={cn(box, "p-4")}>
          <div className="flex items-center gap-2 text-[13px] font-medium text-[var(--ds-ink)]">
            <RefIcon r={v.channel} className="h-[18px] w-[18px]" />
            {refName(v.channel)}
            <span className="font-normal text-[#8A97AD]">· {v.from}</span>
            {v.time && <span className="ml-auto text-[12px] font-normal text-[#8A97AD]">{v.time}</span>}
          </div>
          <p className="mt-3 rounded-[12px] rounded-tl-[4px] bg-[#F2F5FA] px-4 py-3 text-[15px] leading-[1.5] text-[var(--ds-ink)]">{v.text}</p>
          {v.attachment && (
            <div className="mt-3 inline-flex items-center gap-2 rounded-[10px] border border-[var(--ds-line)] px-3 py-2 text-[13px] text-[var(--ds-ink)]">
              <FileText aria-hidden="true" className="h-4 w-4 text-[var(--ds-accent)]" />
              {v.attachment}
            </div>
          )}
        </div>
      );

    case "tagged": {
      const parts: React.ReactNode[] = [];
      let rest = v.text;
      v.tags.forEach((t, i) => {
        const at = rest.indexOf(t.text);
        if (at < 0) return;
        parts.push(rest.slice(0, at));
        parts.push(
          <mark key={i} className="rounded-[5px] bg-[var(--ds-accent-soft)] px-1 py-0.5 text-[var(--ds-accent)] ring-1 ring-[#BFD4FF]">
            {t.text}
            <sup className="ml-0.5 text-[10px] font-semibold">{i + 1}</sup>
          </mark>
        );
        rest = rest.slice(at + t.text.length);
      });
      parts.push(rest);
      return (
        <div className="space-y-3">
          <p className={cn(box, "px-4 py-3.5 text-[15px] leading-[1.7] text-[var(--ds-ink)]")}>{parts}</p>
          <div className="flex flex-wrap gap-2">
            {v.tags.map((t, i) => (
              <span key={t.label} className="inline-flex items-center gap-1.5 rounded-[8px] border border-[var(--ds-line)] bg-white px-2.5 py-1.5 text-[13px]">
                <span className="text-[10px] font-semibold text-[var(--ds-accent)]">{i + 1}</span>
                <span className="text-[#8A97AD]">{t.label}</span>
                <span className="font-medium text-[var(--ds-ink)]">{t.text}</span>
              </span>
            ))}
          </div>
          <div className="flex items-center gap-2 text-[13px] text-[#8A97AD]">
            Detected intent <Badge state="info">{v.intent}</Badge>
          </div>
        </div>
      );
    }

    case "ranked":
      return (
        <div className={cn(box, "p-4")}>
          {v.query && <p className="mb-3 text-[13px] text-[#8A97AD]">Searching for “{v.query}”</p>}
          <ul className="space-y-3">
            {v.items.map((it) => {
              const used = it.score >= v.cutoff;
              return (
                <li key={it.label} className={cn("grid grid-cols-[1fr_auto] items-center gap-x-3 gap-y-1.5", !used && "opacity-55")}>
                  <span className="flex min-w-0 items-center gap-2 text-[14px] font-medium text-[var(--ds-ink)]">
                    <RefIcon r={it.ref} />
                    <span className="truncate">{it.label}</span>
                  </span>
                  <span className={cn(mono, used ? "text-[var(--ds-accent)]" : "text-[#8A97AD]")}>{it.score.toFixed(2)}</span>
                  <span className="col-span-2 h-1.5 overflow-hidden rounded-full bg-[#EEF2F7]">
                    <span className={cn("block h-full rounded-full", used ? "bg-[var(--ds-accent)]" : "bg-[#C5CEDB]")} style={{ width: `${it.score * 100}%` }} />
                  </span>
                </li>
              );
            })}
          </ul>
          <p className="mt-4 border-t border-dashed border-[var(--ds-line)] pt-3 text-[12.5px] text-[#8A97AD]">
            Only passages above {v.cutoff.toFixed(2)} similarity are used to answer.
          </p>
        </div>
      );

    case "checks":
      return (
        <div className={cn(box, "divide-y divide-[var(--ds-line)]")}>
          {v.items.map((it) => (
            <div key={it.label} className="flex items-center gap-3 px-4 py-3">
              <Badge state={it.state} />
              <span className="min-w-0 flex-1 text-[14px] text-[var(--ds-ink)]">{it.label}</span>
              {it.note && <span className="text-[12.5px] text-[#8A97AD]">{it.note}</span>}
            </div>
          ))}
          {v.footer && <p className="bg-[#FAFBFD] px-4 py-3 text-[12.5px] text-[#8A97AD]">{v.footer}</p>}
        </div>
      );

    case "answer":
      return (
        <div className="space-y-3">
          {v.question && (
            <p className="ml-auto w-fit max-w-[85%] rounded-[12px] rounded-tr-[4px] bg-[var(--ds-accent)] px-4 py-2.5 text-[14px] text-white">{v.question}</p>
          )}
          <div className={cn(box, "max-w-[92%] p-4")}>
            <p className="text-[15px] leading-[1.55] text-[var(--ds-ink)]">{v.text}</p>
            <div className="mt-3 flex flex-wrap gap-2">
              {v.sources.map((s, i) => (
                <span key={s} className="inline-flex items-center gap-1.5 rounded-[8px] bg-[var(--ds-accent-soft)] px-2.5 py-1 text-[12.5px] font-medium text-[var(--ds-accent)]">
                  <Link2 aria-hidden="true" className="h-3.5 w-3.5" />[{i + 1}] {s}
                </span>
              ))}
            </div>
          </div>
        </div>
      );

    case "redact":
      return (
        <div className={cn(box, "p-4")}>
          <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[var(--ds-ink)]">
            <FileText aria-hidden="true" className="h-4 w-4 text-[var(--ds-accent)]" />
            {v.doc}
          </div>
          <div className="space-y-2 text-[14px] leading-[1.6] text-[var(--ds-text)]">
            {v.lines.map((line, i) => (
              <p key={i}>
                {line.map((seg, j) =>
                  typeof seg === "string" ? (
                    <span key={j}>{seg}</span>
                  ) : (
                    <span key={j} className="mx-0.5 inline-block h-[1.05em] translate-y-[2px] rounded-[3px] bg-[var(--ds-ink)] align-baseline" style={{ width: `${seg.r.length * 0.55}em` }}>
                      <span className="sr-only">hidden: {seg.r}</span>
                    </span>
                  )
                )}
              </p>
            ))}
          </div>
          <div className="mt-4">
            <Badge state="pass">{v.footer}</Badge>
          </div>
        </div>
      );

    case "pair":
      return (
        <div className="grid gap-3">
          <div className={cn(box, "p-4")}>
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[#8A97AD]">Instruction</p>
            <p className="mt-1.5 text-[14.5px] text-[var(--ds-ink)]">{v.input}</p>
          </div>
          <ArrowDown aria-hidden="true" className="mx-auto h-4 w-4 text-[#9DB4DA]" />
          <div className="rounded-[12px] border border-[#BFD4FF] bg-[#F7FAFF] p-4">
            <p className="text-[11.5px] font-semibold uppercase tracking-[0.1em] text-[var(--ds-accent)]">Answer the model learns to give</p>
            <ul className="mt-1.5 space-y-1">
              {v.output.map((o) => (
                <li key={o} className={cn(mono, "text-[var(--ds-ink)]")}>{o}</li>
              ))}
            </ul>
          </div>
        </div>
      );

    case "compare":
      return (
        <div className={cn(box, "overflow-hidden")}>
          <div className="grid border-b border-[var(--ds-line)] bg-[#FAFBFD] px-4 py-2.5 text-[12px] font-semibold text-[#8A97AD]" style={{ gridTemplateColumns: `minmax(120px,1fr) repeat(${v.columns.length}, minmax(56px,96px))` }}>
            <span />
            {v.columns.map((c) => (
              <span key={c} className="text-center">{c}</span>
            ))}
          </div>
          {v.rows.map((r) => (
            <div key={r.label} className="grid items-center border-b border-[var(--ds-line)] px-4 py-3 last:border-b-0" style={{ gridTemplateColumns: `minmax(120px,1fr) repeat(${v.columns.length}, minmax(56px,96px))` }}>
              <span className="pr-2 text-[14px] text-[var(--ds-ink)]">{r.label}</span>
              {r.cells.map((c, i) => (
                <StateDot key={i} state={c} />
              ))}
            </div>
          ))}
        </div>
      );

    case "layers": {
      const render = (i: number): React.ReactNode => {
        const it = v.items[i];
        if (!it) return null;
        const last = i === v.items.length - 1;
        return (
          <div className={cn("rounded-[12px] border p-3", last ? "border-[var(--ds-accent)] bg-[var(--ds-accent-soft)]" : "border-dashed border-[#C9D6EA] bg-white/70")}>
            <div className="flex items-center gap-2 text-[13.5px] font-medium text-[var(--ds-ink)]">
              {it.ref && <RefIcon r={it.ref} />}
              {it.label}
              <span className="ml-auto text-[12px] font-normal text-[#8A97AD]">{it.detail}</span>
            </div>
            {!last && <div className="mt-3">{render(i + 1)}</div>}
          </div>
        );
      };
      return <div className="bg-[#FAFBFD] p-1">{render(0)}</div>;
    }

    case "request":
      return (
        <div className="overflow-hidden rounded-[12px] border border-[#1E2A44] bg-[#0B1424]">
          <div className="flex items-center gap-2 border-b border-white/10 px-4 py-2.5 text-[12.5px] text-white/60">
            {v.from && <RefIcon r={v.from} className="h-3.5 w-3.5" />}
            <span className="rounded bg-[#1D4ED8] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">{v.method}</span>
            <span className="font-mono text-white/85">{v.path}</span>
          </div>
          <pre className={cn(mono, "overflow-x-auto px-4 py-3 text-[#C7D7F5]")}>{v.lines.join("\n")}</pre>
          {v.status && (
            <div className="border-t border-white/10 px-4 py-3">
              <span className="rounded bg-[#067647] px-1.5 py-0.5 font-mono text-[11px] font-semibold text-white">{v.status}</span>
              {v.response && <pre className={cn(mono, "mt-2 overflow-x-auto text-[#9FE3BF]")}>{v.response.join("\n")}</pre>}
            </div>
          )}
        </div>
      );

    case "fields":
      return (
        <div className={cn(box, "p-4")}>
          <div className="mb-3 flex items-center gap-2 text-[13px] font-medium text-[var(--ds-ink)]">
            <RefIcon r={v.doc} />
            {v.docLabel}
            <ArrowRight aria-hidden="true" className="h-3.5 w-3.5 text-[#9DB4DA]" />
            <span className="text-[#8A97AD]">extracted fields</span>
          </div>
          <dl className="divide-y divide-dashed divide-[var(--ds-line)]">
            {v.fields.map((f) => (
              <div key={f.k} className="flex items-center gap-3 py-2.5">
                <dt className="w-[132px] shrink-0 text-[13px] text-[#8A97AD]">{f.k}</dt>
                <dd className={cn("min-w-0 flex-1 text-[14px] font-medium", f.flag ? "text-[#B54708]" : "text-[var(--ds-ink)]")}>{f.v}</dd>
                {f.flag ? <Badge state="flag">check</Badge> : <Badge state="pass" />}
              </div>
            ))}
          </dl>
        </div>
      );

    case "approval":
      return (
        <div className={cn(box, "p-4")}>
          <div className="flex flex-wrap items-center gap-3">
            <PersonaAvatar id={v.persona} size={44} />
            <div>
              <p className="text-[14px] font-medium text-[var(--ds-ink)]">{PERSONAS[v.persona].role}</p>
              <p className="text-[12.5px] text-[#8A97AD]">Approval request</p>
            </div>
            <span className="ml-auto"><Badge state="flag">Needs a decision</Badge></span>
          </div>
          <p className="mt-4 text-[15px] font-medium text-[var(--ds-ink)]">{v.question}</p>
          <p className="mt-1 text-[14px] text-[var(--ds-text)]">{v.detail}</p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-[9px] bg-[var(--ds-accent)] px-3.5 py-2 text-[13px] font-medium text-white">{v.actions[0]}</span>
            <span className="rounded-[9px] border border-[var(--ds-line)] px-3.5 py-2 text-[13px] font-medium text-[var(--ds-ink)]">{v.actions[1]}</span>
          </div>
        </div>
      );

    case "log":
      return (
        <div className={cn(box, "overflow-hidden")}>
          {v.lines.map((l, i) => (
            <div key={i} className="flex items-center gap-3 border-b border-[var(--ds-line)] px-4 py-2.5 last:border-b-0">
              {l.t && <span className={cn(mono, "w-[64px] shrink-0 text-[#8A97AD]")}>{l.t}</span>}
              {l.ref && <RefIcon r={l.ref} />}
              <span className="min-w-0 flex-1 text-[13.5px] text-[var(--ds-ink)]">{l.text}</span>
              {l.tone && l.tone !== "info" && <Badge state={l.tone === "ok" ? "pass" : "flag"} />}
            </div>
          ))}
          {v.footer && <p className="bg-[#FAFBFD] px-4 py-2.5 text-[12.5px] text-[#8A97AD]">{v.footer}</p>}
        </div>
      );

    case "table":
      return (
        <div className={cn(box, "overflow-hidden")}>
          <div className="grid border-b border-[var(--ds-line)] bg-[#FAFBFD] px-4 py-2.5 text-[12px] font-semibold text-[#8A97AD]" style={{ gridTemplateColumns: `repeat(${v.columns.length}, minmax(0,1fr)) 128px` }}>
            {v.columns.map((c) => (
              <span key={c}>{c}</span>
            ))}
            <span />
          </div>
          {v.rows.map((r, i) => (
            <div
              key={i}
              className={cn("grid items-center border-b border-[var(--ds-line)] px-4 py-2.5 last:border-b-0", r.tone === "drop" && "bg-[#FEF3F2]/60")}
              style={{ gridTemplateColumns: `repeat(${v.columns.length}, minmax(0,1fr)) 128px` }}
            >
              {r.cells.map((c, j) => (
                <span key={j} className={cn(mono, "truncate pr-2 text-[var(--ds-ink)]", r.tone === "drop" && "text-[#98A2B3] line-through")}>{c}</span>
              ))}
              <span className="justify-self-end">
                {r.note && <Badge state={r.tone === "drop" ? "miss" : r.tone === "warn" ? "flag" : "pass"}>{r.note}</Badge>}
              </span>
            </div>
          ))}
        </div>
      );

    case "mapping":
      return (
        <div className={cn(box, "p-4")}>
          <div className="mb-2 grid grid-cols-[1fr_24px_1fr] items-center gap-2">
            <Chip r={v.from} className="justify-self-start" />
            <span />
            <Chip r={v.to} className="justify-self-start" />
          </div>
          {v.rows.map((r) => (
            <div key={r.a} className="grid grid-cols-[1fr_24px_1fr] items-center gap-2 py-1.5">
              <span className={cn(mono, "truncate rounded-[7px] bg-[#F2F5FA] px-2.5 py-1.5 text-[var(--ds-ink)]")}>{r.a}</span>
              <ArrowRight aria-hidden="true" className="h-4 w-4 text-[var(--ds-accent)]" />
              <span className={cn(mono, "truncate rounded-[7px] bg-[var(--ds-accent-soft)] px-2.5 py-1.5 text-[var(--ds-accent)]")}>{r.b}</span>
            </div>
          ))}
        </div>
      );

    case "signals":
      return (
        <div className="grid gap-3 sm:grid-cols-3">
          {v.items.map((s) => (
            <div key={s.label} className={cn(box, "p-3.5", s.alert && "border-[#FEC84B]")}>
              <p className="text-[12.5px] text-[#8A97AD]">{s.label}</p>
              <p className="mt-0.5 text-[13px] font-medium text-[var(--ds-ink)]">{s.unit}</p>
              <svg viewBox="0 0 120 44" className="mt-2 h-11 w-full" aria-hidden="true">
                <path d={pathFrom(wave(s.seed, 28, s.alert ? 21 : undefined), 120, 44)} fill="none" stroke={s.alert ? "#F79009" : "var(--ds-accent)"} strokeWidth="1.6" strokeLinejoin="round" />
              </svg>
              <p className="mt-1 flex items-center gap-1.5 text-[12px] text-[#8A97AD]">
                <span className={cn("h-1.5 w-1.5 rounded-full", s.alert ? "bg-[#F79009]" : "bg-[#12B76A]")} />
                live
              </p>
            </div>
          ))}
        </div>
      );

    case "calendar":
      return (
        <div className={cn(box, "p-4")}>
          <p className="text-[13px] font-medium text-[var(--ds-ink)]">{v.label}</p>
          <div className="mt-3 grid grid-cols-[repeat(26,minmax(0,1fr))] gap-[3px]">
            {Array.from({ length: 26 * 7 }, (_, i) => {
              const col = i % 26;
              const level = 0.25 + 0.75 * Math.abs(Math.sin(i * 0.37) * Math.cos(col * 0.21));
              const sel = col === v.selected;
              return (
                <span
                  key={i}
                  className={cn("aspect-square rounded-[2px]", sel && "ring-1 ring-[var(--ds-accent)]")}
                  style={{ background: sel ? "var(--ds-accent)" : `rgba(14,92,238,${(level * 0.55).toFixed(2)})` }}
                />
              );
            })}
          </div>
          <div className="mt-3 flex items-center justify-between text-[12px] text-[#8A97AD]">
            <span>26 weeks of daily partitions</span>
            <span className="flex items-center gap-1.5">
              <span className="h-2 w-2 rounded-[2px] bg-[var(--ds-accent)]" /> read by this query
            </span>
          </div>
        </div>
      );

    case "series": {
      const hist = wave(1.3, 22);
      const W = 520;
      const H = 170;
      const step = W / 32;
      const pts = hist.map((y, i) => [i * step, H - y * H * 0.7 - 20] as const);
      const lastPt = pts[pts.length - 1];
      const fc = Array.from({ length: 11 }, (_, k) => [lastPt[0] + k * step, lastPt[1] - Math.sin(k * 0.5) * 8] as const);
      const band = [...fc.map(([x, y], k) => `${x},${y - 10 - k * 2}`), ...fc.slice().reverse().map(([x, y], k) => `${x},${y + 10 + (10 - k) * 2}`)].join(" ");
      const anomaly = [fc[6][0], Math.max(24, fc[6][1] - 34)] as const;
      return (
        <div className={cn(box, "p-4")}>
          <p className="text-[13px] font-medium text-[var(--ds-ink)]">{v.label}</p>
          <svg viewBox={`0 0 ${W} ${H}`} className="mt-2 h-auto w-full" role="img" aria-label={v.note}>
            <line x1={lastPt[0]} x2={lastPt[0]} y1="0" y2={H} stroke="#D9E2EE" strokeDasharray="3 4" />
            <polygon points={band} fill="rgba(14,92,238,0.10)" />
            <path d={pts.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke="var(--ds-accent)" strokeWidth="2" />
            <path d={fc.map(([x, y], i) => `${i ? "L" : "M"}${x.toFixed(1)},${y.toFixed(1)}`).join(" ")} fill="none" stroke="var(--ds-accent)" strokeWidth="1.6" strokeDasharray="5 5" />
            <circle cx={anomaly[0]} cy={anomaly[1]} r="6" fill="#F79009" stroke="#fff" strokeWidth="2" />
            <text x={lastPt[0] - 6} y="14" textAnchor="end" fontSize="11" fill="#8A97AD">history</text>
            <text x={lastPt[0] + 6} y="14" fontSize="11" fill="#8A97AD">forecast</text>
          </svg>
          <div className="mt-2 flex flex-wrap items-center gap-3 text-[12.5px] text-[#8A97AD]">
            <span className="flex items-center gap-1.5"><span className="h-2 w-4 rounded-sm bg-[rgba(14,92,238,0.18)]" /> expected range</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-full bg-[#F79009]" /> {v.note}</span>
          </div>
        </div>
      );
    }

    case "hops":
      return (
        <div className="flex flex-col items-stretch gap-2 sm:flex-row">
          {v.items.map((h, i) => {
            const Icon = HOP_ICONS[h.icon];
            const last = i === v.items.length - 1;
            return (
              <React.Fragment key={h.label}>
                <div className={cn(box, "flex flex-1 flex-col items-center px-3 py-5 text-center", last && "border-[var(--ds-accent)] bg-[var(--ds-accent-soft)]")}>
                  <span className="flex h-10 w-10 items-center justify-center rounded-full border border-[#BFD4FF] bg-white text-[var(--ds-accent)]">
                    <Icon aria-hidden="true" className="h-[18px] w-[18px]" />
                  </span>
                  <p className="mt-3 text-[14px] font-medium text-[var(--ds-ink)]">{h.label}</p>
                  <p className="mt-1 text-[12.5px] leading-snug text-[#8A97AD]">{h.detail}</p>
                </div>
                {!last && <ArrowRight aria-hidden="true" className="mx-auto h-4 w-4 shrink-0 rotate-90 self-center text-[#9DB4DA] sm:rotate-0" />}
              </React.Fragment>
            );
          })}
        </div>
      );

    case "screen":
      return (
        <div className="overflow-hidden rounded-[12px] border border-[var(--ds-line)] bg-white shadow-[0_10px_30px_rgba(7,17,38,0.06)]">
          <div className="flex items-center gap-1.5 border-b border-[var(--ds-line)] bg-[#FAFBFD] px-3 py-2">
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7EC]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7EC]" />
            <span className="h-2.5 w-2.5 rounded-full bg-[#E4E7EC]" />
            <span className="ml-3 flex-1 rounded-md bg-white px-2 py-0.5 text-[11.5px] text-[#8A97AD] ring-1 ring-[var(--ds-line)]">{v.app}</span>
          </div>
          <div className="grid grid-cols-[minmax(0,1fr)] sm:grid-cols-[92px_minmax(0,1fr)]">
            <div className="hidden space-y-2 border-r border-[var(--ds-line)] p-3 sm:block">
              <span className="block h-2 w-12 rounded bg-[var(--ds-accent)]" />
              {[40, 52, 34, 46].map((w) => (
                <span key={w} className="block h-2 rounded bg-[#E9EEF5]" style={{ width: w }} />
              ))}
            </div>
            <div className="p-3">
              <div className="flex items-center justify-between">
                <span className="text-[13px] font-semibold text-[var(--ds-ink)]">Invoices</span>
                <span className="rounded-md bg-[var(--ds-accent)] px-2 py-1 text-[11px] font-medium text-white">New invoice</span>
              </div>
              <div className="mt-3 divide-y divide-[var(--ds-line)] rounded-[8px] border border-[var(--ds-line)]">
                {v.rows.map((r) => (
                  <div key={r.a} className="flex items-center gap-2 px-2.5 py-2 text-[12.5px]">
                    <span className="font-mono text-[var(--ds-ink)]">{r.a}</span>
                    <span className="flex-1 truncate text-[#8A97AD]">{r.b}</span>
                    <Badge state={r.status === "Paid" ? "pass" : r.status === "Due" ? "miss" : "flag"}>{r.status}</Badge>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    case "scorecard":
      return (
        <div className={cn(box, "divide-y divide-[var(--ds-line)]")}>
          {v.items.map((it) => (
            <div key={it.label} className="grid grid-cols-[1fr_120px] items-center gap-4 px-4 py-3">
              <div className="min-w-0">
                <p className="text-[14px] font-medium text-[var(--ds-ink)]">{it.label}</p>
                <p className="text-[12.5px] text-[#8A97AD]">{it.note}</p>
              </div>
              <div className="flex gap-1">
                {[1, 2, 3].map((n) => (
                  <span
                    key={n}
                    className={cn("h-2 flex-1 rounded-full", n <= it.level ? (it.level === 3 ? "bg-[#12B76A]" : it.level === 2 ? "bg-[#F79009]" : "bg-[#F04438]") : "bg-[#EEF2F7]")}
                  />
                ))}
              </div>
            </div>
          ))}
        </div>
      );

    case "flow":
      return (
        <div className="rounded-[12px] border border-dashed border-[#C9D6EA] bg-[#FAFBFD] p-5">
          <div className="flex flex-wrap items-center gap-2.5">
            {v.nodes.map((n, i) => (
              <React.Fragment key={n}>
                <Chip r={n} />
                {i < v.nodes.length - 1 && <ArrowRight aria-hidden="true" className="h-4 w-4 text-[var(--ds-accent)]" />}
              </React.Fragment>
            ))}
          </div>
          <p className="mt-4 text-[13px] text-[var(--ds-text)]">{v.caption}</p>
        </div>
      );

    case "split": {
      const colors = ["#0E5CEE", "#5B8DF6", "#9DBBFA", "#D4E2FD"];
      return (
        <div className={cn(box, "p-4")}>
          <div className="flex h-3 overflow-hidden rounded-full">
            {v.items.map((it, i) => (
              <span key={it.label} style={{ width: `${it.share}%`, background: colors[i % colors.length] }} />
            ))}
          </div>
          <ul className="mt-4 space-y-2.5">
            {v.items.map((it, i) => (
              <li key={it.label} className="flex items-center gap-2.5 text-[14px] text-[var(--ds-ink)]">
                <span className="h-2.5 w-2.5 rounded-[3px]" style={{ background: colors[i % colors.length] }} />
                {it.label}
                <span className="ml-auto text-[13px] text-[#8A97AD]">{it.share >= 40 ? "largest share" : it.share >= 20 ? "moderate" : "small"}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 border-t border-dashed border-[var(--ds-line)] pt-3 text-[12.5px] text-[#8A97AD]">{v.note}</p>
        </div>
      );
    }

    case "roadmap":
      return (
        <div className={cn(box, "p-4")}>
          <div className="grid text-[11.5px] font-semibold text-[#8A97AD]" style={{ gridTemplateColumns: `120px repeat(${v.cols.length}, minmax(0,1fr))` }}>
            <span />
            {v.cols.map((c) => (
              <span key={c} className="border-l border-[var(--ds-line)] pl-1.5">{c}</span>
            ))}
          </div>
          <div className="mt-2 space-y-2">
            {v.rows.map((r, i) => (
              <div key={r.label} className="grid items-center" style={{ gridTemplateColumns: `120px repeat(${v.cols.length}, minmax(0,1fr))` }}>
                <span className="truncate pr-2 text-[13px] text-[var(--ds-ink)]">{r.label}</span>
                <span
                  className={cn("h-6 rounded-[6px]", i === 0 ? "bg-[var(--ds-accent)]" : "bg-[#BFD4FF]")}
                  style={{ gridColumn: `${r.start + 2} / span ${r.span}` }}
                />
              </div>
            ))}
          </div>
        </div>
      );

    case "states":
      return (
        <div className={cn(box, "p-4")}>
          <div className="flex flex-wrap items-center gap-2">
            {v.states.map((s, i) => (
              <React.Fragment key={s}>
                <span
                  className={cn(
                    "rounded-full border px-3 py-1.5 text-[13px] font-medium",
                    i < v.current && "border-[#BFD4FF] bg-white text-[var(--ds-accent)]",
                    i === v.current && "border-[var(--ds-accent)] bg-[var(--ds-accent)] text-white",
                    i > v.current && "border-dashed border-[#C9D6EA] text-[#8A97AD]"
                  )}
                >
                  {i < v.current && <Check aria-hidden="true" className="mr-1 inline h-3.5 w-3.5" />}
                  {s}
                </span>
                {i < v.states.length - 1 && <ArrowRight aria-hidden="true" className="h-4 w-4 text-[#9DB4DA]" />}
              </React.Fragment>
            ))}
          </div>
          <pre className={cn(mono, "mt-4 overflow-x-auto whitespace-pre-wrap break-words rounded-[10px] bg-[#0B1424] px-4 py-3 text-[#C7D7F5]")}>{v.rule}</pre>
        </div>
      );

    case "blocks":
      return (
        <div className="flex flex-col gap-2 sm:flex-row sm:items-stretch">
          {v.blocks.map((b, i) => {
            const last = i === v.blocks.length - 1;
            return (
              <React.Fragment key={b.n}>
                <div className={cn(box, "flex-1 p-3", last && "border-[var(--ds-accent)] shadow-[0_10px_30px_rgba(14,92,238,0.12)]")}>
                  <div className="flex items-center justify-between">
                    <span className="text-[13px] font-semibold text-[var(--ds-ink)]">Block {b.n}</span>
                    {last ? <Badge state="info">new</Badge> : <Lock aria-hidden="true" className="h-3.5 w-3.5 text-[#8A97AD]" />}
                  </div>
                  <ul className="mt-2.5 space-y-1.5">
                    {b.txs.map((t) => (
                      <li key={t} className={cn(mono, "truncate rounded-[6px] bg-[#F2F5FA] px-2 py-1 text-[11.5px] text-[var(--ds-ink)]")}>{t}</li>
                    ))}
                  </ul>
                  <p className={cn(mono, "mt-2.5 text-[11px] text-[#8A97AD]")}>prev: 0x{(0x3f9a + i * 0x1b7).toString(16)}…</p>
                </div>
                {!last && <Link2 aria-hidden="true" className="mx-auto h-4 w-4 shrink-0 self-center text-[var(--ds-accent)]" />}
              </React.Fragment>
            );
          })}
        </div>
      );

    case "partitions":
      return (
        <div className={cn(box, "p-4")}>
          <p className={cn(mono, "text-[var(--ds-ink)]")}>topic: {v.topic}</p>
          <div className="mt-3 space-y-2.5">
            {v.lanes.map((count, i) => (
              <div key={i} className="flex items-center gap-3">
                <span className="w-[64px] sm:w-[74px] shrink-0 text-[12.5px] text-[#8A97AD]">partition {i}</span>
                <div className="flex flex-1 gap-1 overflow-hidden">
                  {Array.from({ length: count }, (_, k) => (
                    <span key={k} className={cn("h-5 w-5 shrink-0 rounded-[4px] sm:h-6 sm:w-6 sm:rounded-[5px]", k < count - 2 ? "bg-[#BFD4FF]" : "bg-[var(--ds-accent)]")} />
                  ))}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-dashed border-[var(--ds-line)] pt-3 text-[12.5px] text-[#8A97AD]">
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-[#BFD4FF]" /> read</span>
            <span className="flex items-center gap-1.5"><span className="h-2.5 w-2.5 rounded-[3px] bg-[var(--ds-accent)]" /> waiting</span>
            <span className="ml-auto">{v.consumer}</span>
          </div>
        </div>
      );

    case "snapshots":
      return (
        <div className={cn(box, "p-4")}>
          <ol className="relative space-y-3 pl-6">
            <span aria-hidden="true" className="absolute bottom-3 left-[7px] top-3 w-px bg-[#D9E4F5]" />
            {v.items.map((s, i) => (
              <li key={s.v} className="relative">
                <span className={cn("absolute -left-6 top-1 h-3.5 w-3.5 rounded-full border-2 border-white", i === v.current ? "bg-[var(--ds-accent)] ring-2 ring-[#BFD4FF]" : "bg-[#C5CEDB]")} />
                <div className="flex items-center gap-2">
                  <span className={cn(mono, "font-semibold text-[var(--ds-ink)]")}>{s.v}</span>
                  <span className="text-[12.5px] text-[#8A97AD]">{s.when}</span>
                  {i === v.current && <Badge state="info">queried</Badge>}
                </div>
                <p className="text-[13px] text-[var(--ds-text)]">{s.note}</p>
              </li>
            ))}
          </ol>
        </div>
      );

    case "sql": {
      const max = Math.max(...v.result.map((r) => r.value));
      return (
        <div className="grid gap-3">
          <pre className={cn(mono, "overflow-x-auto rounded-[12px] bg-[#0B1424] px-4 py-3 text-[#C7D7F5]")}>{v.query.join("\n")}</pre>
          <div className={cn(box, "space-y-2.5 p-4")}>
            {v.result.map((r) => (
              <div key={r.label} className="grid grid-cols-[110px_1fr] items-center gap-3">
                <span className="text-[13px] text-[var(--ds-ink)]">{r.label}</span>
                <span className="h-3 rounded-full bg-[var(--ds-accent)]" style={{ width: `${(r.value / max) * 100}%`, opacity: 0.35 + 0.65 * (r.value / max) }} />
              </div>
            ))}
          </div>
        </div>
      );
    }
  }
}

/** Framed example panel: a header naming what is shown, then the visual. */
export function PipelineStageVisual({ v, className }: { v: PipelineVisual; className?: string }) {
  return (
    <figure className={cn("flex flex-col rounded-[18px] border border-[var(--ds-line)] bg-[#F7F9FC] p-4 sm:p-5", className)}>
      <figcaption className="mb-4 flex shrink-0 items-center gap-2">
        <span className="rounded-full border border-[var(--ds-line)] bg-white px-2 py-0.5 text-[11px] font-semibold uppercase tracking-[0.1em] text-[#8A97AD]">
          Example
        </span>
        <span className="text-[13.5px] font-medium text-[var(--ds-ink)]">{v.title}</span>
      </figcaption>
      <div className="flex min-w-0 flex-1 flex-col justify-center overflow-x-auto">
        <Visual v={v} />
      </div>
    </figure>
  );
}
