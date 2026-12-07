"use client";

import React from "react";
import Image from "next/image";
import { motion } from "framer-motion";

interface LayoutGridCard {
  id: string | number;
  className: string;
  thumbnail: string;
  alt?: string;
  content: React.ReactNode;
}

interface LayoutGridProps {
  cards: LayoutGridCard[];
}

/**
 * Case-study grid. Covers are opaque 16:10 scenes, so they sit in their own
 * thin frame beside (wide card) or below (narrow card) the copy, never under it.
 */
export const LayoutGrid: React.FC<LayoutGridProps> = ({ cards }) => {
  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 sm:gap-5 lg:gap-6">
      {cards.map((card) => {
        const isWide = card.className.includes("col-span-2");

        return (
          <motion.div
            key={card.id}
            className={`group flex flex-col gap-6 overflow-hidden rounded-[24px] border border-slate-200/70 bg-white p-5 shadow-[0_20px_70px_rgba(15,23,42,0.06)] transition-shadow duration-300 sm:p-6 ${
              isWide ? "md:grid md:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] md:items-center md:gap-10" : ""
            } ${card.className}`}
            whileHover={{ y: -4 }}
          >
            <div className={`flex flex-col sm:min-h-[180px] [&>div]:gap-5 ${isWide ? "md:h-full md:min-h-[320px] md:py-2 md:pl-2" : ""}`}>
              {card.content}
            </div>

            <div className="ds-frame w-full">
              <div className="ds-media aspect-[16/10] w-full">
                <Image
                  src={encodeURI(card.thumbnail)}
                  alt={card.alt ?? ""}
                  fill
                  sizes={isWide ? "(max-width: 768px) 100vw, 680px" : "(max-width: 640px) 100vw, 600px"}
                  className="object-cover transition-transform duration-[800ms] ease-[cubic-bezier(.2,.8,.2,1)] group-hover:scale-[1.03]"
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
};
