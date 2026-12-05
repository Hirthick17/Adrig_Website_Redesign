import { FileText, Lock, TriangleAlert, type LucideIcon } from "lucide-react";
import { BRANDS, type BrandKey } from "./brands";

/*
 * Infographics for the left side of service problem cards and for bento
 * illustration panels. HTML + inline SVG only: real text, real brand marks,
 * no raster, no invented numbers.
 */

/**
 * "Answers live in N places": real tool logos, each holding a version of the
 * same document, all pointing at one unanswered question.
 */
export function ScatteredSources({
  sources,
  question,
  asker,
  doc = "Refund policy",
}: {
  sources: BrandKey[];
  question: string;
  /** The real person who hits this problem: their role and situation. */
  asker: { icon: LucideIcon; role: string; context: string };
  doc?: string;
}) {
  return (
    <figure className="w-full rounded-[20px] border border-[var(--ds-line)] bg-[#F7FAFF] p-5 sm:p-6">
      <div className="grid gap-3 sm:grid-cols-3">
        {sources.map((key, i) => {
          const { name, Icon, color } = BRANDS[key];
          return (
            <div key={key} className="rounded-[14px] border border-[var(--ds-line)] bg-white p-4">
              <div className="flex items-center gap-2">
                <Icon aria-hidden="true" className="h-5 w-5" style={{ color }} />
                <span className="text-[14px] font-medium text-[var(--ds-ink)]">{name}</span>
              </div>
              <div className="mt-3 flex items-center gap-2 rounded-md bg-[#F3F6FB] px-2.5 py-2 text-[12.5px] text-[var(--ds-text)]">
                <FileText aria-hidden="true" className="h-3.5 w-3.5 shrink-0" />
                <span className="min-w-0 leading-snug">{doc}</span>
                <span className="ml-auto shrink-0 rounded bg-white px-1.5 text-[11px] font-medium text-[var(--ds-text)]">v{i + 1}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* converging connectors */}
      <svg aria-hidden="true" viewBox="0 0 300 40" preserveAspectRatio="none" className="my-1 hidden h-10 w-full sm:block">
        <path d="M50 0 C50 24, 150 16, 150 40" fill="none" stroke="#BFD4FF" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        <path d="M150 0 L150 40" fill="none" stroke="#BFD4FF" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
        <path d="M250 0 C250 24, 150 16, 150 40" fill="none" stroke="#BFD4FF" strokeWidth="1.5" strokeDasharray="4 4" vectorEffect="non-scaling-stroke" />
      </svg>

      <figcaption className="mt-3 flex flex-col items-center gap-4 sm:mt-0 sm:flex-row sm:items-start sm:justify-center">
        <div className="flex shrink-0 flex-col items-center text-center">
          <span className="flex h-16 w-16 items-center justify-center rounded-full border border-[#BFD4FF] bg-[#EAF2FF] text-[var(--ds-accent)]">
            <asker.icon aria-hidden="true" className="h-8 w-8" strokeWidth={1.6} />
          </span>
          <span className="mt-2 text-[14px] font-medium text-[var(--ds-ink)]">{asker.role}</span>
          <span className="max-w-[150px] text-[12.5px] leading-tight text-[var(--ds-text)]">{asker.context}</span>
        </div>
        <div className="max-w-[340px]">
          <div className="relative rounded-[16px] rounded-tl-[4px] border border-[#BFD4FF] bg-white px-4 py-3">
            <p className="text-[15px] font-medium text-[var(--ds-ink)]">&ldquo;{question}&rdquo;</p>
          </div>
          <span className="mt-3 inline-flex items-center gap-1.5 rounded-full border border-[#FFD8A8] bg-[#FFF4E5] px-2.5 py-1 text-[12px] font-medium text-[#8A4B0F]">
            <TriangleAlert aria-hidden="true" className="h-3.5 w-3.5 text-[#D9822B]" />
            {sources.length} places, {sources.length} versions, no clear answer
          </span>
        </div>
      </figcaption>
    </figure>
  );
}

/** Bento illustration: connected systems running live (image 5, left card). */
export function LiveSystemsIllustration() {
  return (
    <svg viewBox="0 0 340 170" className="h-auto w-full max-w-[340px]" role="img" aria-label="Several connected systems feeding one live service">
      {[0, 1, 2, 3].map((i) => (
        <g key={i} transform={`translate(20 ${18 + i * 34})`}>
          <rect width="128" height="24" rx="5" fill="#fff" stroke="#BFD4FF" />
          <circle cx="14" cy="12" r="4" fill="#1463FF" />
          <rect x="26" y="9" width={46 + (i % 2) * 18} height="6" rx="3" fill="#BFD4FF" />
        </g>
      ))}
      <path d="M148 64 C200 64, 210 92, 252 92" fill="none" stroke="#1463FF" strokeWidth="1.5" strokeDasharray="5 5" />
      <circle cx="276" cy="92" r="30" fill="#fff" stroke="#BFD4FF" />
      <circle cx="276" cy="92" r="38" fill="none" stroke="#DCE8FF" />
      <text x="276" y="96" textAnchor="middle" fontSize="11" fontWeight="600" fill="#071126">LIVE</text>
    </svg>
  );
}

/** Bento illustration: private deployment (image 5, right card). */
export function PrivateDeploymentIllustration() {
  return (
    <div className="flex flex-col items-center">
      <svg viewBox="0 0 240 150" className="h-auto w-full max-w-[240px]" role="img" aria-label="A shield around your data">
        {[
          [40, 30],
          [200, 30],
          [20, 80],
          [220, 80],
          [40, 130],
          [200, 130],
        ].map(([x, y]) => (
          <g key={`${x}-${y}`}>
            <line x1="120" y1="80" x2={x} y2={y} stroke="#BFD4FF" strokeDasharray="3 4" />
            <circle cx={x} cy={y} r="5" fill="#fff" stroke="#9DBBFF" />
          </g>
        ))}
        <path d="M120 22 L162 38 V78 C162 104 144 122 120 132 C96 122 78 104 78 78 V38 Z" fill="#EAF2FF" stroke="#7DA6FF" strokeWidth="1.5" />
        <path d="M120 36 L150 48 V78 C150 97 137 110 120 118 C103 110 90 97 90 78 V48 Z" fill="#fff" stroke="#1463FF" strokeWidth="1.5" />
      </svg>
      <Lock aria-hidden="true" className="-mt-[86px] mb-[60px] h-6 w-6 text-[var(--ds-accent)]" />
    </div>
  );
}
