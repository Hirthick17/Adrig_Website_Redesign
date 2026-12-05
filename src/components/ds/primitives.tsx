import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

/*
 * Unified component set (decision D11): blue headings with grey supporting
 * text, square-cornered solid blue buttons, bento cards with an illustration
 * panel. Every page composes sections from these parts only.
 */

export function SectionIntro({
  eyebrow,
  title,
  lead,
  align = "left",
  as: Tag = "h2",
  className,
}: {
  eyebrow?: string;
  title: React.ReactNode;
  lead?: React.ReactNode;
  align?: "left" | "center";
  as?: "h1" | "h2";
  className?: string;
}) {
  return (
    <div className={cn("max-w-[860px]", align === "center" && "mx-auto text-center", className)}>
      {eyebrow && <p className="mb-4 text-[15px] font-medium text-[var(--ds-text)]">{eyebrow}</p>}
      <Tag
        className={cn(
          "font-normal tracking-[-0.035em] text-[var(--ds-accent)] [text-wrap:balance]",
          Tag === "h1"
            ? "text-[clamp(2.6rem,5vw,4.75rem)] leading-[1.02]"
            : "text-[clamp(2rem,3.6vw,3.5rem)] leading-[1.06]"
        )}
      >
        {title}
      </Tag>
      {lead && (
        <p className={cn("mt-5 max-w-[680px] text-[clamp(1rem,1.15vw,1.125rem)] leading-[1.65] text-[var(--ds-text)]", align === "center" && "mx-auto")}>
          {lead}
        </p>
      )}
    </div>
  );
}

const BTN =
  "group inline-flex h-12 items-center justify-center gap-3 rounded-[4px] px-7 text-[16px] font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--ds-accent)] focus-visible:ring-offset-2";

export function Button({
  href,
  children,
  variant = "primary",
  arrow = true,
  className,
}: {
  href: string;
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        BTN,
        variant === "primary"
          ? "bg-[var(--ds-accent)] text-white hover:bg-[#0A4FE3]"
          : "border border-[var(--ds-line)] bg-white text-[var(--ds-accent)] hover:border-[var(--ds-accent)]",
        className
      )}
    >
      {children}
      {arrow && <ArrowRight aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}

/** Bento card (image 5): illustration panel on top, title, body, one action. */
export function BentoCard({
  illustration,
  title,
  body,
  action,
  highlight = false,
  className,
}: {
  illustration?: React.ReactNode;
  title: React.ReactNode;
  body: React.ReactNode;
  action?: { label: string; href: string };
  highlight?: boolean;
  className?: string;
}) {
  return (
    <article
      className={cn(
        "flex flex-col overflow-hidden rounded-[24px] border bg-white shadow-[0_18px_50px_rgba(7,26,51,0.06)]",
        highlight ? "border-[#BFD4FF]" : "border-[var(--ds-line)]",
        className
      )}
    >
      {illustration && (
        <div className="flex min-h-[220px] items-center justify-center border-b border-[var(--ds-line)] bg-[#F3F7FF] p-6">
          {illustration}
        </div>
      )}
      <div className="flex flex-1 flex-col p-8">
        <h3
          className={cn(
            "text-[clamp(1.4rem,1.9vw,1.85rem)] font-normal leading-[1.2] tracking-[-0.025em]",
            highlight ? "text-[var(--ds-accent)]" : "text-[var(--ds-ink)]"
          )}
        >
          {title}
        </h3>
        <p className="mt-4 text-[15.5px] leading-[1.7] text-[var(--ds-text)]">{body}</p>
        {action && (
          <div className="mt-auto border-t border-[var(--ds-line)] pt-6 [margin-top:max(1.5rem,auto)]">
            <Button href={action.href}>{action.label}</Button>
          </div>
        )}
      </div>
    </article>
  );
}

/** Row of facts. Only verified values go here (no invented metrics). */
export function StatRow({ items }: { items: { value: string; label: string }[] }) {
  return (
    <dl className="grid overflow-hidden rounded-[24px] border border-[var(--ds-line)] bg-white sm:grid-cols-2 lg:grid-cols-4">
      {items.map((s) => (
        <div key={s.label} className="border-b border-[var(--ds-line)] p-7 last:border-b-0 sm:[&:nth-child(odd)]:border-r lg:border-b-0 lg:border-r lg:last:border-r-0">
          <dd className="text-[clamp(2rem,3vw,2.75rem)] font-normal leading-none tracking-[-0.04em] text-[var(--ds-accent)]">{s.value}</dd>
          <dt className="mt-3 text-[14px] text-[var(--ds-text)]">{s.label}</dt>
        </div>
      ))}
    </dl>
  );
}
