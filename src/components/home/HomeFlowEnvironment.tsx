"use client";

import React from "react";
import { HomeFlowBackground } from "./HomeFlowBackground";

/**
 * Wraps all homepage sections after Hero in a shared persistent background environment.
 * 
 * Architecture:
 * - Sticky background layer (1 viewport tall)
 * - Normal-flow content scrolling over it
 * - No content is fixed or pinned
 * - Background remains continuous throughout
 */
export function HomeFlowEnvironment({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative w-full">
      {/* Fixed background layer — zero layout footprint, hardware accelerated */}
      <div
        aria-hidden="true"
        className="
          fixed
          inset-0
          -z-10
          h-screen
          w-full
          overflow-hidden
          pointer-events-none
        "
      >
        <HomeFlowBackground />
      </div>

      {/* Main content container — pure natural document flow */}
      <main className="relative z-10 w-full bg-transparent">
        {children}
      </main>
    </div>
  );
}
