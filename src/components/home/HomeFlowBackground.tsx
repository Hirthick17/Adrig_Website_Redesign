"use client";

import React from "react";

/**
 * High-performance shared persistent background for homepage sections after Hero.
 * Uses lightweight pure-CSS radial gradients, architectural grid, and soft lighting
 * with zero continuous WebGL loop overhead for 60fps smooth scrolling.
 */
export function HomeFlowBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none bg-[#F7F9FC]">
      {/* Soft top ambient blue illumination */}
      <div
        className="
          absolute
          top-[10%]
          left-1/2
          -translate-x-1/2
          w-[1000px]
          h-[500px]
          rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(20,99,255,0.08)_0%,rgba(147,197,253,0.04)_45%,transparent_70%)]
          blur-[80px]
        "
      />

      {/* Subtle bottom accent glow */}
      <div
        className="
          absolute
          bottom-[12%]
          right-[5%]
          w-[600px]
          h-[400px]
          rounded-full
          bg-[radial-gradient(ellipse_at_center,rgba(20,99,255,0.06)_0%,rgba(207,224,255,0.03)_50%,transparent_75%)]
          blur-[90px]
        "
      />

      {/* Architectural blueprint grid overlay */}
      <div
        className="
          absolute
          inset-0
          bg-[linear-gradient(to_right,rgba(14,92,238,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(14,92,238,0.03)_1px,transparent_1px)]
          bg-[size:48px_48px]
          [mask-image:radial-gradient(ellipse_85%_70%_at_50%_45%,#000_50%,transparent_100%)]
        "
      />

      {/* Smooth gradient transition at top (Hero -> Content) */}
      <div
        className="
          absolute
          top-0
          inset-x-0
          h-28
          bg-gradient-to-b
          from-white/40
          to-transparent
        "
      />
    </div>
  );
}
