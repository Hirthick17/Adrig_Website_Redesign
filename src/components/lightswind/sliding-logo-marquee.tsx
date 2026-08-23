"use client";

import React, { useId } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface SlidingLogoMarqueeItem {
  id: string | number;
  content: React.ReactNode;
  href?: string;
  className?: string;
  [key: string]: unknown;
}

export interface SlidingLogoMarqueeProps {
  items: SlidingLogoMarqueeItem[];
  speed?: number;
  height?: string | number;
  enableBlur?: boolean;
  blurIntensity?: number;
  pauseOnHover?: boolean;
  showGridBackground?: boolean;
  direction?: "left" | "right";
  className?: string;
  gap?: string | number;
  onItemClick?: (item: SlidingLogoMarqueeItem) => void;
}

export function SlidingLogoMarquee({
  items = [],
  speed = 40,
  height = "120px",
  enableBlur = true,
  blurIntensity = 2,
  pauseOnHover = true,
  showGridBackground = false,
  direction = "left",
  className,
  gap = "1.5rem",
  onItemClick,
}: SlidingLogoMarqueeProps) {
  const gridId = useId();
  const heightStyle = typeof height === "number" ? `${height}px` : height;
  const gapStyle = typeof gap === "number" ? `${gap}px` : gap;

  if (!items || items.length === 0) return null;

  return (
    <div
      className={cn(
        "relative w-full overflow-hidden select-none",
        className
      )}
      style={{
        height: heightStyle,
        ["--duration" as string]: `${speed}s`,
        ["--gap" as string]: gapStyle,
      }}
    >
      {/* Optional Grid Background */}
      {showGridBackground && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.05]"
        >
          <svg className="h-full w-full" width="100%" height="100%">
            <defs>
              <pattern
                id={gridId}
                width="32"
                height="32"
                patternUnits="userSpaceOnUse"
              >
                <path
                  d="M 32 0 L 0 0 0 32"
                  fill="none"
                  stroke="#0E5CEE"
                  strokeWidth="1"
                />
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill={`url(#${gridId})`} />
          </svg>
        </div>
      )}

      {/* Edge Gradient Mask / Blur */}
      {enableBlur && (
        <>
          <div
            className="pointer-events-none absolute inset-y-0 left-0 z-20 bg-gradient-to-r from-[#FAFCFF] via-[#FAFCFF]/80 to-transparent"
            style={{
              width: `${Math.max(blurIntensity * 40, 80)}px`,
            }}
          />
          <div
            className="pointer-events-none absolute inset-y-0 right-0 z-20 bg-gradient-to-l from-[#FAFCFF] via-[#FAFCFF]/80 to-transparent"
            style={{
              width: `${Math.max(blurIntensity * 40, 80)}px`,
            }}
          />
        </>
      )}

      {/* Sliding Track */}
      <div
        className={cn(
          "group flex h-full items-center overflow-hidden [gap:var(--gap)]",
          pauseOnHover && "hover:[animation-play-state:paused]"
        )}
      >
        {/* Render 4 repeated sets for uninterrupted infinite loop */}
        {[0, 1, 2, 3].map((setIndex) => (
          <div
            key={`marquee-set-${setIndex}`}
            className={cn(
              "flex shrink-0 items-center justify-around [gap:var(--gap)] min-w-full animate-marquee",
              direction === "right" && "[animation-direction:reverse]",
              pauseOnHover && "group-hover:[animation-play-state:paused]"
            )}
          >
            {items.map((item, itemIndex) => {
              const itemKey = `item-${setIndex}-${item.id ?? itemIndex}`;

              if (item.href) {
                return (
                  <Link
                    key={itemKey}
                    href={item.href}
                    onClick={() => onItemClick?.(item)}
                    className={cn(
                      "relative shrink-0 flex items-center justify-center transition-all duration-300 hover:scale-[1.03] cursor-pointer",
                      item.className
                    )}
                  >
                    {item.content}
                  </Link>
                );
              }

              return (
                <div
                  key={itemKey}
                  onClick={() => onItemClick?.(item)}
                  className={cn(
                    "relative shrink-0 flex items-center justify-center transition-all duration-300",
                    onItemClick && "cursor-pointer hover:scale-[1.03]",
                    item.className
                  )}
                >
                  {item.content}
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}

export default SlidingLogoMarquee;
