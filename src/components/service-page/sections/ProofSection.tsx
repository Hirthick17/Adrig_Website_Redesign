"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ProofData } from "@/content/services";

export function ProofSection({ proof }: { proof: ProofData }) {
  return (
    <section className="ds-section pt-0">
      <div className="shell">
        <div className="ds-card grid grid-cols-1 items-center gap-8 p-8 sm:p-12 lg:grid-cols-12 lg:p-14">
          <div className="lg:col-span-4">
            <p className="ds-display text-[clamp(2.5rem,4.5vw,4.5rem)]">{proof.metric}</p>
            <p className="ds-eyebrow mt-4">{proof.label}</p>
          </div>

          <div className="lg:col-span-8">
            <p className="ds-h3">{proof.description}</p>
            {proof.client && (
              <div className="mt-8 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--ds-line)] pt-5">
                <span className="ds-meta">Deployed with {proof.client}</span>
                <Link href="/work" className="ds-btn ds-btn--secondary min-h-10 px-5 text-[13px]">
                  Read the case study
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}

export default ProofSection;
