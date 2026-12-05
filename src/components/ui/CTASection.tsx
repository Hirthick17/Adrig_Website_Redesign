import Link from "next/link";
import Reveal from "./Reveal";

export default function CTASection({
  title = "Let's build the future together.",
  description = "Have a project in mind? We're ready to bring it to life.",
  primary = { label: "Let's Talk", href: "/contact" },
  secondary = { label: "Schedule a Call", href: "/contact#schedule" },
}: {
  title?: string;
  description?: string;
  primary?: { label: string; href: string };
  /** Pass null to show a single button. */
  secondary?: { label: string; href: string } | null;
}) {
  return (
    <section className="relative overflow-hidden border-t border-[#D9E2EE] bg-[#F4F8FF]">
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(20,99,255,0.10),transparent_30%),radial-gradient(circle_at_bottom_right,rgba(52,125,255,0.08),transparent_28%)]" />

      <div className="shell ds-section relative z-10">
        <Reveal>
          <div className="mx-auto max-w-3xl text-center">
            <h2 className="ds-h2">
              {title}
            </h2>
            <p className="ds-lead mx-auto mt-5">
              {description}
            </p>

            <div className="mt-9 flex flex-wrap items-center justify-center gap-3">
              <Link href={primary.href} className="ds-btn ds-btn--primary">
                {primary.label}
              </Link>
              {secondary && (
                <Link href={secondary.href} className="ds-btn ds-btn--secondary">
                  {secondary.label}
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
