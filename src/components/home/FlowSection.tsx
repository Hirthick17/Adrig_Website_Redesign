"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

/**
 * Wraps homepage sections with subtle scroll-linked parallax.
 * 
 * As sections enter viewport:
 * - Slightly below (↑ ~70px)
 * - Dimmed (~0.55 opacity)
 * 
 * At center:
 * - Normal position
 * - Full opacity
 * - Full scale
 * 
 * As sections leave:
 * - Slightly upward (↓ ~55px)
 * - Dimmed (~0.55 opacity)
 * - Slight scale reduction
 * 
 * Motion is subtle to avoid visual noise.
 */
export function FlowSection({
  children,
  className = "",
  reduceMotion = false,
}: {
  children: React.ReactNode;
  className?: string;
  reduceMotion?: boolean;
}) {
  if (reduceMotion) {
    return (
      <div className={`relative ${className}`}>
        {children}
      </div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.08, margin: "0px 0px -40px 0px" }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`relative ${className}`}
    >
      {children}
    </motion.div>
  );
}
