"use client";

import React from "react";

/**
 * Content wrapper for pages that flow over the site background.
 * The background itself (HomeFlowBackground) is mounted once in the root
 * layout, so every page shares the same surface. This wrapper only keeps
 * content above it.
 */
export function HomeFlowEnvironment({ children }: { children: React.ReactNode }) {
  return <div className="relative z-10 w-full">{children}</div>;
}
