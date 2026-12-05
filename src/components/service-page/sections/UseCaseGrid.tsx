"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { UseCaseItem, ServiceKey } from "@/content/services";

const EASE = [0.22, 1, 0.36, 1] as const;

export function UseCaseGrid({
  items,
}: {
  items: UseCaseItem[];
  serviceKey?: ServiceKey;
}) {
  if (!items.length) return null;

  return (
    <section id="use-cases" className="ds-section">
      <div className="shell">
        <div className="ds-head">
          <p className="ds-eyebrow">Where it&apos;s used</p>
          <h2 className="ds-h2 mt-5">What this looks like in a real operation.</h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8">
          {items.map((item, idx) => (
            <motion.article
              key={item.title}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: idx * 0.08, ease: EASE }}
              className="ds-card ds-card--interactive flex h-full flex-col p-1"
            >
              {/* Use-case images are 4:3 (1600×1200): a 4px mat, then the image edge to edge. */}
              {item.image && (
                <div className="ds-media aspect-[4/3] w-full !rounded-[14px]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className="object-cover"
                  />
                </div>
              )}

              <div className="flex flex-1 flex-col px-5 pb-6 pt-6 sm:px-6">
                <span className="ds-meta tabular-nums text-[var(--ds-accent)]">
                  {String(idx + 1).padStart(2, "0")}
                </span>
                <h3 className="ds-title mt-2">{item.title}</h3>
                <p className="ds-body mt-3">{item.description}</p>

                {item.impact && (
                  <div className="mt-auto pt-6">
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--ds-accent-soft)] px-3 py-1.5 text-[13px] font-medium text-[#164ea9]">
                      <CheckCircle2 className="h-3.5 w-3.5" />
                      {item.impact}
                    </span>
                  </div>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default UseCaseGrid;
