import {
  ArrowDown,
  ArrowRight,
  Banknote,
  BookOpen,
  BriefcaseBusiness,
  Building2,
  Calculator,
  ChartColumn,
  ClipboardList,
  Clock,
  FileSpreadsheet,
  FileText,
  HardHat,
  Headset,
  Mail,
  NotebookPen,
  Phone,
  Receipt,
  ScrollText,
  TrainFront,
  TrainTrack,
  TriangleAlert,
  UserRound,
  Wrench,
  MapPin,
  Monitor,
  Smartphone,
  Users,
  FileDown,
  Send,
  Copy,
  ChartLine,
  PhoneCall,
  Inbox,
  Laptop,
  RotateCcw,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { BRANDS, type BrandKey } from "./brands";

/*
 * Case-study "Challenge" diagrams (decision D12: custom per project).
 *
 * The visitor has to see WHO is involved and WHERE before reading any text,
 * so every diagram is built around illustrated actors (people + places) and
 * the tools they touch. Four different patterns, chosen by the shape of the
 * problem:
 *
 *   Relay       work hops between places by phone and paper   (RBMS)
 *   Divergence  one question, several conflicting answers     (AI Rule Clarifier)
 *   Hub         one person surrounded by disagreeing tools    (Miporis)
 *   Loop        a manual cycle that restarts every period     (BillsApp)
 *
 * Shared grammar: blue = people/places/work, dashed = unreliable hand-off,
 * amber = where it breaks.
 */

/* ------------------------------------------------------------- shared parts */

function Frame({ title, caption, children }: { title: string; caption: string; children: React.ReactNode }) {
  return (
    <figure className="w-full rounded-[24px] border border-[var(--ds-line)] bg-white p-5 shadow-[0_18px_50px_rgba(7,26,51,0.06)] sm:p-8">
      <p className="text-[15px] font-medium text-[var(--ds-ink)]">{title}</p>
      <div className="mt-6">{children}</div>
      <figcaption className="mt-6 border-t border-[var(--ds-line)] pt-4 text-[13.5px] leading-relaxed text-[var(--ds-text)]">
        {caption}
      </figcaption>
    </figure>
  );
}

/** A person (round) or a place (rounded square), drawn as an icon tile + label. */
function Actor({
  icon: Icon,
  title,
  subtitle,
  kind = "person",
  size = "md",
  className,
}: {
  icon: LucideIcon;
  title: string;
  subtitle?: string;
  kind?: "person" | "place";
  size?: "md" | "lg";
  className?: string;
}) {
  return (
    <div className={cn("flex flex-col items-center text-center", className)}>
      <div
        className={cn(
          "flex items-center justify-center border border-[#BFD4FF] bg-[#EAF2FF] text-[var(--ds-accent)]",
          kind === "person" ? "rounded-full" : "rounded-[16px]",
          size === "lg" ? "h-20 w-20" : "h-14 w-14"
        )}
      >
        <Icon aria-hidden="true" className={size === "lg" ? "h-9 w-9" : "h-6 w-6"} strokeWidth={1.6} />
      </div>
      <p className="mt-2.5 text-[14px] font-medium leading-tight text-[var(--ds-ink)]">{title}</p>
      {subtitle && <p className="mt-0.5 text-[12.5px] leading-tight text-[var(--ds-text)]">{subtitle}</p>}
    </div>
  );
}

function Pain({ children, className }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={cn("inline-flex items-center gap-1.5 rounded-full border border-[#FFD8A8] bg-[#FFF4E5] px-2.5 py-1 text-[12px] font-medium text-[#8A4B0F]", className)}>
      <TriangleAlert aria-hidden="true" className="h-3.5 w-3.5 text-[#D9822B]" />
      {children}
    </span>
  );
}

function Bubble({ children, tone = "blue", className }: { children: React.ReactNode; tone?: "blue" | "white"; className?: string }) {
  return (
    <div
      className={cn(
        "relative rounded-[14px] border px-4 py-3 text-[13.5px] leading-snug text-[var(--ds-ink)]",
        tone === "blue" ? "border-[#BFD4FF] bg-[#F3F7FF]" : "border-[var(--ds-line)] bg-white",
        className
      )}
    >
      {children}
    </div>
  );
}

/* --------------------------------------------------- pattern 1: RELAY (RBMS) */

const RELAY: {
  place: { icon: LucideIcon; title: string };
  action: { icon: LucideIcon; text: string };
  handoff?: "phone" | "paper";
  pain?: string;
}[] = [
  { place: { icon: TrainTrack, title: "Field station" }, action: { icon: NotebookPen, text: "Writes the block request in a paper register" }, handoff: "phone" },
  { place: { icon: Headset, title: "Section controller" }, action: { icon: Phone, text: "Takes the request over the phone" }, pain: "Errors in hand-off" },
  { place: { icon: Headset, title: "Section controller" }, action: { icon: ClipboardList, text: "Checks the paper block chart" }, handoff: "phone", pain: "Delay" },
  { place: { icon: TrainTrack, title: "Field station" }, action: { icon: Phone, text: "Gets the approval back by phone" }, pain: "No written trail" },
  { place: { icon: Building2, title: "Division office" }, action: { icon: Clock, text: "Hears the status after the shift" }, pain: "No live view" },
];

/** RBMS (Southern Railways): a line block relayed by paper and phone. */
export function RbmsChallengeDiagram() {
  return (
    <Frame
      title="Before RBMS: how a line block was requested"
      caption="One block request moved between the field station, the section controller and the division office through paper registers and phone calls. Nobody had a shared, live record of where it stood."
    >
      {/* who is involved */}
      <div className="mb-8 flex flex-wrap justify-center gap-x-12 gap-y-4 rounded-[18px] bg-[#F7FAFF] px-4 py-5">
        <Actor kind="place" icon={TrainTrack} title="Field station" subtitle="Station master on duty" />
        <Actor kind="place" icon={Headset} title="Section controller" subtitle="Controls the line section" />
        <Actor kind="place" icon={Building2} title="Division office" subtitle="Plans and reports" />
      </div>

      {/* the relay */}
      <ol className="grid gap-3 lg:grid-cols-5 lg:gap-0">
        {RELAY.map((s, i) => {
          const PlaceIcon = s.place.icon;
          const ActionIcon = s.action.icon;
          return (
            <li key={i} className="relative flex flex-col items-center lg:px-2">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ds-accent)]">
                <PlaceIcon aria-hidden="true" className="h-3.5 w-3.5" />
                {s.place.title}
              </div>
              <div className="mt-2 flex w-full flex-1 flex-col items-center rounded-[14px] border border-[#BFD4FF] bg-white p-4 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2FF] text-[var(--ds-accent)]">
                  <ActionIcon aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[13.5px] leading-snug text-[var(--ds-ink)]">{s.action.text}</p>
              </div>
              <div className="mt-2 h-7">{s.pain && <Pain>{s.pain}</Pain>}</div>
              {i < RELAY.length - 1 && (
                <>
                  <span aria-hidden="true" className="absolute -right-2.5 top-[58px] z-10 hidden h-5 w-5 items-center justify-center rounded-full bg-white text-[#9DB3D6] lg:flex">
                    {s.handoff === "phone" ? <Phone className="h-3.5 w-3.5" /> : <ArrowRight className="h-4 w-4" />}
                  </span>
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#9DB3D6] lg:hidden" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </Frame>
  );
}

/* ------------------------------------- pattern 2: DIVERGENCE (Rule Clarifier) */

/** AI Rule Clarifier (Southern Railways): one rule, three readings. */
export function RuleClarifierChallengeDiagram() {
  const readers = [
    { icon: UserRound, role: "Station master", answer: "Allowed with a caution order" },
    { icon: TrainFront, role: "Loco pilot", answer: "Wait for a written memo" },
    { icon: Wrench, role: "Track maintenance", answer: "Not without a block" },
  ];
  return (
    <Frame
      title="Before: one rule, read three ways"
      caption="Field staff searched long rule books and correction slips while work waited, and each team came away with its own reading of the same rule. The answers shown are illustrative."
    >
      <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_auto_1fr_auto_1.1fr]">
        {/* sources */}
        <div className="space-y-2.5">
          <p className="text-[12px] font-medium text-[var(--ds-accent)]">Where the answer lives</p>
          {[
            { icon: BookOpen, t: "General & Subsidiary Rules" },
            { icon: ScrollText, t: "Accident Manual" },
            { icon: FileText, t: "Correction slips" },
          ].map(({ icon: I, t }) => (
            <div key={t} className="flex items-center gap-3 rounded-[12px] border border-[var(--ds-line)] bg-white px-3 py-2.5">
              <I aria-hidden="true" className="h-5 w-5 shrink-0 text-[var(--ds-accent)]" />
              <span className="text-[13px] text-[var(--ds-ink)]">{t}</span>
            </div>
          ))}
          <Pain>Slow to search on site</Pain>
        </div>

        <ArrowRight aria-hidden="true" className="mx-auto hidden h-5 w-5 text-[#9DB3D6] lg:block" />

        {/* the person asking */}
        <div className="flex flex-col items-center gap-3">
          <Actor size="lg" icon={HardHat} title="Track supervisor" subtitle="On the line, work crew waiting" />
          <Bubble>&ldquo;Can track maintenance begin during a signal block?&rdquo;</Bubble>
        </div>

        <ArrowRight aria-hidden="true" className="mx-auto hidden h-5 w-5 text-[#9DB3D6] lg:block" />

        {/* conflicting readings */}
        <div className="space-y-3">
          {readers.map(({ icon, role, answer }) => (
            <div key={role} className="flex items-center gap-3">
              <Actor icon={icon} title="" className="shrink-0 [&>p]:hidden" />
              <Bubble tone="white" className="flex-1">
                <span className="block text-[12px] text-[var(--ds-text)]">{role}</span>
                {answer}
              </Bubble>
            </div>
          ))}
          <Pain>Three readings of one rule</Pain>
        </div>
      </div>
    </Frame>
  );
}

/* --------------------------------------------------------- pattern 3: HUB (Miporis) */

/** Miporis: one decision-maker, four tools, four different numbers. */
export function MiporisChallengeDiagram() {
  return (
    <Frame
      title="Before: the same number, four answers"
      caption="Operational data sat in separate tools that each reported a different figure, so decisions started with an argument about which number was right. Tools and figures shown are illustrative."
    >
      <Hub
        actor={{ icon: BriefcaseBusiness, title: "Operations head", subtitle: "Weekly review in an hour" }}
        quote="Which number do I take to the meeting?"
        pain="No single source of truth"
        tiles={[
          <MiniApp key="a" brand="excel" file="orders_may.xlsx" kind="sheet" value="1,240" note="Orders this month" />,
          <MiniApp key="b" brand="sheets" file="Orders tracker" kind="sheet" value="1,198" note="Orders this month" />,
          <MiniApp key="c" icon={ChartColumn} name="BI dashboard" file="Sales overview" kind="chart" value="1,305" note="Orders this month" />,
          <MiniApp key="d" brand="gmail" file="Monthly report" kind="mail" value="1,221" note="Emailed report" />,
        ]}
      />
    </Frame>
  );
}

/* ------------------------------------------------------- pattern 4: LOOP (BillsApp) */

/** BillsApp: a manual billing cycle that restarts every period. */
export function BillsAppChallengeDiagram() {
  const steps = [
    { icon: Receipt, t: "Bills prepared by hand", pain: "Slow" },
    { icon: Mail, t: "Sent to customers one by one" },
    { icon: Banknote, t: "Payments arrive through different channels" },
    { icon: FileSpreadsheet, t: "Matched line by line in a spreadsheet", pain: "Reconciliation lags" },
  ];
  return (
    <Frame
      title="Before: a billing cycle that restarts by hand"
      caption="Every billing period the accounts team rebuilt the same cycle manually: prepare, send, collect, then reconcile payments against bills in spreadsheets."
    >
      <div className="relative mx-auto max-w-[880px]">
        <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-[12%] hidden h-[76%] w-[76%] lg:block">
          <ellipse cx="50" cy="50" rx="48" ry="46" fill="none" stroke="#BFD4FF" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
        </svg>
        <ol className="relative grid gap-4 sm:grid-cols-2 lg:gap-x-56 lg:gap-y-24">
          {steps.map(({ icon: I, t, pain }, i) => (
            <li key={t} className={cn("rounded-[14px] border border-[#BFD4FF] bg-white p-4", i === 2 && "lg:order-4", i === 3 && "lg:order-3")}>
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[var(--ds-accent)]">
                  <I aria-hidden="true" className="h-5 w-5" />
                </span>
                <div>
                  <span className="text-[12px] tabular-nums text-[var(--ds-text)]">Step {i + 1}</span>
                  <p className="text-[13.5px] leading-snug text-[var(--ds-ink)]">{t}</p>
                  {pain && <Pain className="mt-2">{pain}</Pain>}
                </div>
              </div>
            </li>
          ))}
        </ol>
        <div className="mt-6 flex justify-center lg:absolute lg:inset-0 lg:mt-0 lg:items-center">
          <div className="rounded-[20px] bg-white/90 px-4 py-3">
            <Actor size="lg" icon={Calculator} title="Accounts team" subtitle="Repeats every billing cycle" />
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------ generic builders (v2 diagrams) */

type RelayStep = { place: { icon: LucideIcon; title: string }; action: { icon: LucideIcon; text: string }; via?: LucideIcon; pain?: string };

/** Horizontal relay: work hops between people/places; the hop icon shows how. */
function Relay({ actors, steps }: { actors: { icon: LucideIcon; title: string; subtitle: string; kind?: "person" | "place" }[]; steps: RelayStep[] }) {
  const cols = steps.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-5";
  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-x-12 gap-y-4 rounded-[18px] bg-[#F7FAFF] px-4 py-5">
        {actors.map((a) => (
          <Actor key={a.title} kind={a.kind ?? "place"} icon={a.icon} title={a.title} subtitle={a.subtitle} />
        ))}
      </div>
      <ol className={cn("grid gap-3 lg:gap-0", cols)}>
        {steps.map((s, i) => {
          const PlaceIcon = s.place.icon;
          const ActionIcon = s.action.icon;
          const Via = s.via ?? ArrowRight;
          return (
            <li key={i} className="relative flex flex-col items-center lg:px-2">
              <div className="flex items-center gap-1.5 text-[12px] font-medium text-[var(--ds-accent)]">
                <PlaceIcon aria-hidden="true" className="h-3.5 w-3.5" />
                {s.place.title}
              </div>
              <div className="mt-2 flex w-full flex-1 flex-col items-center rounded-[14px] border border-[#BFD4FF] bg-white p-4 text-center">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF2FF] text-[var(--ds-accent)]">
                  <ActionIcon aria-hidden="true" className="h-5 w-5" />
                </span>
                <p className="mt-3 text-[13.5px] leading-snug text-[var(--ds-ink)]">{s.action.text}</p>
              </div>
              <div className="mt-2 h-7">{s.pain && <Pain>{s.pain}</Pain>}</div>
              {i < steps.length - 1 && (
                <>
                  <span aria-hidden="true" className="absolute -right-2.5 top-[58px] z-10 hidden h-5 w-5 items-center justify-center rounded-full bg-white text-[#9DB3D6] lg:flex">
                    <Via className="h-3.5 w-3.5" />
                  </span>
                  <ArrowDown aria-hidden="true" className="h-4 w-4 text-[#9DB3D6] lg:hidden" />
                </>
              )}
            </li>
          );
        })}
      </ol>
    </>
  );
}

/** A manual cycle of four steps around the person who repeats it. */
function Loop({ steps, actor }: { steps: { icon: LucideIcon; t: string; pain?: string }[]; actor: { icon: LucideIcon; title: string; subtitle: string } }) {
  return (
    <div className="relative mx-auto max-w-[880px]">
      <svg aria-hidden="true" viewBox="0 0 100 100" preserveAspectRatio="none" className="pointer-events-none absolute inset-[12%] hidden h-[76%] w-[76%] lg:block">
        <ellipse cx="50" cy="50" rx="48" ry="46" fill="none" stroke="#BFD4FF" strokeWidth="1.5" strokeDasharray="6 6" vectorEffect="non-scaling-stroke" />
      </svg>
      <ol className="relative grid gap-4 sm:grid-cols-2 lg:gap-x-56 lg:gap-y-24">
        {steps.map(({ icon: I, t, pain }, i) => (
          <li key={t} className={cn("rounded-[14px] border border-[#BFD4FF] bg-white p-4", i === 2 && "lg:order-4", i === 3 && "lg:order-3")}>
            <div className="flex items-start gap-3">
              <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#EAF2FF] text-[var(--ds-accent)]">
                <I aria-hidden="true" className="h-5 w-5" />
              </span>
              <div>
                <span className="text-[12px] tabular-nums text-[var(--ds-text)]">Step {i + 1}</span>
                <p className="text-[13.5px] leading-snug text-[var(--ds-ink)]">{t}</p>
                {pain && <Pain className="mt-2">{pain}</Pain>}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <div className="mt-6 flex justify-center lg:absolute lg:inset-0 lg:mt-0 lg:items-center">
        <div className="flex flex-col items-center gap-1 rounded-[20px] bg-white/90 px-4 py-3">
          <Actor size="lg" icon={actor.icon} title={actor.title} subtitle={actor.subtitle} />
          <span className="mt-1 inline-flex items-center gap-1 text-[12px] text-[var(--ds-accent)]">
            <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" /> Starts again next period
          </span>
        </div>
      </div>
    </div>
  );
}

/**
 * Circuit-style connections: solid pipes with a blue core, routed at right
 * angles into a bus on each side of the centre, with junction nodes.
 * Coordinates are % of the hub box (tiles sit in the corners).
 */
function Pipes() {
  const routes = ["M31,11 H40 V50 H46", "M31,89 H40 V50", "M69,11 H60 V50 H54", "M69,89 H60 V50"];
  const nodes: [number, number][] = [[31, 11], [31, 89], [69, 11], [69, 89], [40, 50], [60, 50]];
  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 hidden lg:block">
      <svg viewBox="0 0 100 100" preserveAspectRatio="none" className="absolute inset-0 h-full w-full">
        {routes.map((d) => (
          <path key={d} d={d} fill="none" stroke="#DCE8FF" strokeWidth="9" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
        {routes.map((d) => (
          <path key={d + "c"} d={d} fill="none" stroke="#1463FF" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
        ))}
      </svg>
      {nodes.map(([x, y]) => (
        <span
          key={`${x}-${y}`}
          className="absolute h-3 w-3 -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-[#1463FF] bg-white"
          style={{ left: `${x}%`, top: `${y}%` }}
        />
      ))}
    </div>
  );
}

/** A tool shown as a miniature of what it looks like: a sheet, a chart or an email. */
function MiniApp({
  brand,
  icon: Icon,
  name,
  file,
  kind,
  value,
  note,
}: {
  brand?: BrandKey;
  icon?: LucideIcon;
  name?: string;
  file: string;
  kind: "sheet" | "chart" | "mail";
  value: string;
  note: string;
}) {
  const b = brand ? BRANDS[brand] : null;
  const BrandIcon = b?.Icon;
  const tint = b?.color ?? "#1463FF";
  return (
    <div className="relative z-10 overflow-hidden rounded-[14px] border border-[var(--ds-line)] bg-white shadow-[0_10px_28px_rgba(7,26,51,0.07)]">
      <div className="flex items-center gap-2 border-b border-[var(--ds-line)] bg-[#FAFCFF] px-3.5 py-2.5">
        {BrandIcon ? <BrandIcon aria-hidden="true" className="h-[18px] w-[18px]" style={{ color: tint }} /> : Icon ? <Icon aria-hidden="true" className="h-[18px] w-[18px] text-[var(--ds-accent)]" /> : null}
        <span className="text-[13px] font-medium text-[var(--ds-ink)]">{b?.name ?? name}</span>
        <span className="ml-auto truncate text-[11.5px] text-[var(--ds-text)]">{file}</span>
      </div>
      <div className="flex items-center gap-4 px-3.5 py-3">
        <div className="w-[118px] shrink-0">
          {kind === "sheet" && (
            <div className="grid grid-cols-3 overflow-hidden rounded-[6px] border border-[#E3E9F2] text-[9px] text-[#8A97AB]">
              {["A", "B", "C"].map((h) => (
                <span key={h} className="border-b border-r border-[#E3E9F2] bg-[#F5F7FA] py-0.5 text-center last:border-r-0">{h}</span>
              ))}
              {Array.from({ length: 6 }).map((_, i) => (
                <span
                  key={i}
                  className="h-[13px] border-b border-r border-[#EEF2F7] last:border-r-0"
                  style={i === 4 ? { background: `${tint}22`, outline: `1.5px solid ${tint}`, outlineOffset: -1.5 } : undefined}
                />
              ))}
            </div>
          )}
          {kind === "chart" && (
            <div className="flex h-[44px] items-end gap-1.5 border-b border-l border-[#E3E9F2] px-1.5">
              {[45, 70, 52, 88, 64].map((h, i) => (
                <span key={i} className="w-full rounded-t-[2px]" style={{ height: `${h}%`, background: i === 3 ? "#1463FF" : "#BFD4FF" }} />
              ))}
            </div>
          )}
          {kind === "mail" && (
            <div className="space-y-1 rounded-[6px] border border-[#E3E9F2] p-1.5">
              <span className="block h-1.5 w-3/4 rounded-full bg-[#D5DDE8]" />
              <span className="block h-1.5 w-full rounded-full bg-[#EEF2F7]" />
              <span className="block h-1.5 w-5/6 rounded-full bg-[#EEF2F7]" />
              <span className="block h-1.5 w-1/2 rounded-full" style={{ background: `${tint}55` }} />
            </div>
          )}
        </div>
        <div className="min-w-0">
          <p className="text-[24px] font-normal leading-none tabular-nums tracking-[-0.03em] text-[var(--ds-ink)]">{value}</p>
          <p className="mt-1.5 text-[12px] leading-tight text-[var(--ds-text)]">{note}</p>
        </div>
      </div>
    </div>
  );
}

/** One person in the middle, four tools around them. */
function Hub({ tiles, actor, quote, pain }: { tiles: React.ReactNode[]; actor: { icon: LucideIcon; title: string; subtitle: string }; quote: string; pain: string }) {
  const pos = ["lg:col-start-1 lg:row-start-1", "lg:col-start-3 lg:row-start-1", "lg:col-start-1 lg:row-start-3", "lg:col-start-3 lg:row-start-3"];
  return (
    <div className="relative">
      <Pipes />
      <div className="relative grid gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_1.2fr_1fr] lg:grid-rows-[auto_auto_auto] lg:gap-y-6">
        {tiles.slice(0, 2).map((t, i) => <div key={i} className={pos[i]}>{t}</div>)}
        <div className="relative z-10 flex flex-col items-center gap-3 rounded-[20px] border border-[#BFD4FF] bg-white px-6 py-5 shadow-[0_12px_32px_rgba(20,99,255,0.08)] sm:col-span-2 lg:col-span-1 lg:col-start-2 lg:row-start-2">
          <Actor size="lg" icon={actor.icon} title={actor.title} subtitle={actor.subtitle} />
          <Bubble>&ldquo;{quote}&rdquo;</Bubble>
          <Pain>{pain}</Pain>
        </div>
        {tiles.slice(2, 4).map((t, i) => <div key={i + 2} className={pos[i + 2]}>{t}</div>)}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------- TrackOn: RELAY */

/** TrackOn (Southern Railways): tracking split across systems, reported late. */
export function TrackOnChallengeDiagram() {
  return (
    <Frame
      title="Before TrackOn: where is it now?"
      caption="Movements were recorded in separate systems and registers, so the control room pieced the picture together by phone and the division office saw it only in the next report. The steps shown are illustrative."
    >
      <Relay
        actors={[
          { icon: MapPin, title: "On the ground", subtitle: "Staff at each location" },
          { icon: Monitor, title: "Control room", subtitle: "Needs the live picture" },
          { icon: Building2, title: "Division office", subtitle: "Plans from reports" },
        ]}
        steps={[
          { place: { icon: MapPin, title: "On the ground" }, action: { icon: NotebookPen, text: "Movement noted in a local register" }, via: Phone },
          { place: { icon: Monitor, title: "Control room" }, action: { icon: PhoneCall, text: "Status collected by calling each location" }, pain: "Slow, partial" },
          { place: { icon: Monitor, title: "Control room" }, action: { icon: FileSpreadsheet, text: "Merged by hand from separate systems" }, pain: "Fragmented" },
          { place: { icon: Monitor, title: "Control room" }, action: { icon: FileText, text: "Report compiled at end of shift" } },
          { place: { icon: Building2, title: "Division office" }, action: { icon: Clock, text: "Sees what happened hours ago" }, pain: "Delayed reporting" },
        ]}
      />
    </Frame>
  );
}

/* ---------------------------------------------------- Dagala Analytics: LOOP */

/** Dagala Analytics: a monthly reporting cycle done by hand. */
export function DagalaAnalyticsChallengeDiagram() {
  return (
    <Frame
      title="Before: the reporting cycle, rebuilt by hand"
      caption="Each reporting period the same work repeated: pull the data, clean it in spreadsheets, rebuild the charts and send a static report that was already out of date. Trends between reports went unseen."
    >
      <Loop
        actor={{ icon: ChartLine, title: "Analyst", subtitle: "Builds every report manually" }}
        steps={[
          { icon: FileDown, t: "Export data from each system" },
          { icon: FileSpreadsheet, t: "Clean and merge it in spreadsheets", pain: "Days of manual work" },
          { icon: ChartColumn, t: "Rebuild the same charts again" },
          { icon: Send, t: "Email a static report to managers", pain: "Trends missed in between" },
        ]}
      />
    </Frame>
  );
}

/* ------------------------------------------------------------------ Dagala: HUB */

function NoteTile({ brand, icon: Icon, name, line, note }: { brand?: BrandKey; icon?: LucideIcon; name?: string; line: string; note: string }) {
  const b = brand ? BRANDS[brand] : null;
  const BrandIcon = b?.Icon;
  return (
    <div className="rounded-[14px] border border-[var(--ds-line)] bg-white p-3.5 shadow-[0_6px_18px_rgba(7,26,51,0.05)]">
      <div className="flex items-center gap-2">
        {BrandIcon ? <BrandIcon aria-hidden="true" className="h-4.5 w-4.5" style={{ color: b.color }} /> : Icon ? <Icon aria-hidden="true" className="h-4.5 w-4.5 text-[var(--ds-accent)]" /> : null}
        <span className="text-[13px] font-medium text-[var(--ds-ink)]">{b?.name ?? name}</span>
      </div>
      <p className="mt-2 text-[15px] leading-snug text-[var(--ds-ink)]">{line}</p>
      <p className="mt-0.5 flex items-center gap-1 text-[12px] text-[var(--ds-text)]">
        <Copy aria-hidden="true" className="h-3 w-3" /> {note}
      </p>
    </div>
  );
}

/** Dagala: one team, several internal tools that don't talk to each other. */
export function DagalaChallengeDiagram() {
  return (
    <Frame
      title="Before: one update, typed four times"
      caption="Internal work ran across separate tools that didn't share data, so the team re-entered the same information in each and nobody was sure which copy was current. Tools shown are illustrative."
    >
      <Hub
        actor={{ icon: Users, title: "Operations team", subtitle: "Keeps every tool in step" }}
        quote="Did anyone update the other sheet?"
        pain="Disconnected internal tools"
        tiles={[
          <NoteTile key="a" brand="excel" line="Customer list (v7)" note="Re-typed by hand" />,
          <NoteTile key="b" brand="sheets" line="Order tracker" note="Copied from Excel" />,
          <NoteTile key="c" brand="whatsapp" line="Status updates in groups" note="Not recorded anywhere" />,
          <NoteTile key="d" brand="gmail" line="Approvals in threads" note="Hard to find later" />,
        ]}
      />
    </Frame>
  );
}

/* ------------------------------------------------- Barron Tech Serve: RELAY */

/** Barron Tech Serve: a service request passed along by phone and an old app. */
export function BarronChallengeDiagram() {
  return (
    <Frame
      title="Before: a service request, passed along by hand"
      caption="A customer's request moved from a phone call to a service desk to a technician, with the old mobile app covering only part of the journey. Customers had to call again to learn the status. The steps shown are illustrative."
    >
      <Relay
        actors={[
          { icon: UserRound, title: "Customer", subtitle: "Needs a service visit", kind: "person" },
          { icon: Headset, title: "Service desk", subtitle: "Logs and assigns jobs" },
          { icon: Wrench, title: "Technician", subtitle: "Works on site", kind: "person" },
        ]}
        steps={[
          { place: { icon: UserRound, title: "Customer" }, action: { icon: PhoneCall, text: "Calls to raise a request" }, via: Phone, pain: "Old app hard to use" },
          { place: { icon: Headset, title: "Service desk" }, action: { icon: NotebookPen, text: "Writes it down and finds a technician" }, via: Smartphone },
          { place: { icon: Wrench, title: "Technician" }, action: { icon: Smartphone, text: "Gets the job by phone message" }, pain: "Manual workflow" },
          { place: { icon: UserRound, title: "Customer" }, action: { icon: Clock, text: "Calls back to ask for the status" }, pain: "No live status" },
        ]}
      />
    </Frame>
  );
}

/* ----------------------------------------------------- Aladdyn: FAN-OUT */

/** Aladdyn: one customer question arrives on several channels and is answered by hand. */
export function AladdynChallengeDiagram() {
  const hops: { brand: BrandKey; t: string }[] = [
    { brand: "instagram", t: "Reply to the Instagram DM" },
    { brand: "facebook", t: "Reply to the Facebook message" },
    { brand: "whatsapp", t: "Reply on WhatsApp" },
    { brand: "shopify", t: "Check price, stock and order status" },
  ];
  return (
    <Frame
      title="Before: customer questions on every channel, answered by hand"
      caption="Enquiries arrived on Instagram, Facebook and WhatsApp, and each answer meant looking up the product or order in Shopify by hand."
    >
      <div className="grid items-center gap-6 lg:grid-cols-[0.8fr_auto_1.6fr]">
        <div className="flex flex-col items-center gap-3">
          <span className="flex h-14 w-14 items-center justify-center rounded-[16px] border border-[#BFD4FF] bg-[#EAF2FF] text-[var(--ds-accent)]">
            <Inbox aria-hidden="true" className="h-6 w-6" strokeWidth={1.6} />
          </span>
          <p className="text-[14px] font-medium text-[var(--ds-ink)]">A customer question</p>
          <Actor icon={Laptop} title="Sales & marketing team" subtitle="Replies by hand" />
          <Bubble>&ldquo;Is this in stock? Where is my order?&rdquo;</Bubble>
        </div>
        <ArrowRight aria-hidden="true" className="mx-auto hidden h-5 w-5 text-[#9DB3D6] lg:block" />
        <div className="space-y-3">
          {hops.map(({ brand, t }, i) => {
            const { Icon, color, name } = BRANDS[brand];
            return (
              <div key={brand} className="flex items-center gap-3 rounded-[14px] border border-[var(--ds-line)] bg-white px-4 py-3">
                <span className="text-[12px] tabular-nums text-[var(--ds-text)]">{String(i + 1).padStart(2, "0")}</span>
                <Icon aria-hidden="true" className="h-5 w-5 shrink-0" style={{ color }} />
                <span className="text-[13.5px] text-[var(--ds-ink)]">{t}</span>
                <span className="ml-auto text-[12px] text-[var(--ds-text)]">{name}</span>
              </div>
            );
          })}
          <div className="flex flex-wrap gap-2">
            <Pain>Slow replies on busy days</Pain>
            <Pain>Interested buyers go cold</Pain>
          </div>
        </div>
      </div>
    </Frame>
  );
}

/* ------------------------------------------------------------------ slug map */

export const CHALLENGE_DIAGRAMS: Record<string, () => React.JSX.Element> = {
  "southern-railways": RbmsChallengeDiagram,
  "rail-rules": RuleClarifierChallengeDiagram,
  trackon: TrackOnChallengeDiagram,
  miporis: MiporisChallengeDiagram,
  "dagala-analytics": DagalaAnalyticsChallengeDiagram,
  dagala: DagalaChallengeDiagram,
  "barron-tech-serve": BarronChallengeDiagram,
  aladdyn: AladdynChallengeDiagram,
  billsapp: BillsAppChallengeDiagram,
};
