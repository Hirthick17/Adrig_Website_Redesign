"use client";

import React, { useState, useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { createPortal } from "react-dom";
import { motion, AnimatePresence } from "framer-motion";
import { cn } from "@/lib/utils";

/* ------------------------------------------------------------------ types */

export interface NavItemType {
  name?: string;
  label?: string;
  link?: string;
  href?: string;
  children?: NavItemType[];
}

/* ================================================================ Navbar */

export function Navbar({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const pathname = usePathname();
  const isHomePage = pathname === "/";
  const [isVisible, setIsVisible] = useState(!isHomePage);

  useEffect(() => {
    if (!isHomePage) {
      setIsVisible(true);
      return;
    }

    // On the home page the hero owns the first screens outright: the nav stays off until
    // the hero's own scroll-driven story reports that it has played all the way through.
    // Scroll position alone is deliberately not a trigger — the story runs across several
    // viewports of scroll, and reacting to the first of them is what used to drop the nav
    // over the opening frames.
    if (document.documentElement.dataset.heroRevealed === "true") {
      setIsVisible(true);
    }

    function handleHeroRevealed() {
      setIsVisible(true);
    }

    function handleHeroHidden() {
      setIsVisible(false);
    }

    window.addEventListener("adrig-hero-revealed", handleHeroRevealed);
    window.addEventListener("adrig-hero-hidden", handleHeroHidden);

    return () => {
      window.removeEventListener("adrig-hero-revealed", handleHeroRevealed);
      window.removeEventListener("adrig-hero-hidden", handleHeroHidden);
    };
  }, [isHomePage]);

  return (
    <motion.header
      initial={false}
      animate={{
        y: isVisible ? 0 : -100,
        opacity: isVisible ? 1 : 0,
      }}
      transition={{
        duration: 0.65,
        ease: [0.22, 1, 0.36, 1],
      }}
      className={cn(
        "fixed inset-x-0 top-0 z-50 w-full h-[76px] sm:h-[84px] px-4 sm:px-8 lg:px-12 bg-white/85 backdrop-blur-xl border-b border-slate-200/60 shadow-[0_4px_24px_-4px_rgba(7,26,51,0.03)] flex items-center transition-colors pointer-events-auto",
        !isVisible && "pointer-events-none",
        className
      )}
    >
      <div className="w-full max-w-[1440px] mx-auto flex items-center justify-between">
        {children}
      </div>
    </motion.header>
  );
}

/* =============================================================== NavBody */

export function NavBody({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  scrolled?: number;
}) {
  return (
    <div
      className={cn(
        "hidden lg:flex w-full items-center justify-between gap-6",
        className
      )}
    >
      {children}
    </div>
  );
}

/* ============================================================== NavItems */

export function NavItems({
  items = [],
  className,
}: {
  items: NavItemType[];
  className?: string;
}) {
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [openDropdown, setOpenDropdown] = useState<number | null>(null);
  const [isClickPinned, setIsClickPinned] = useState<boolean>(false);
  const navContainerRef = useRef<HTMLDivElement>(null);
  const closeTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  // Close dropdown when clicking outside or scrolling
  useEffect(() => {
    function handleOutsideClick(e: MouseEvent | TouchEvent) {
      if (
        navContainerRef.current &&
        !navContainerRef.current.contains(e.target as Node)
      ) {
        setOpenDropdown(null);
        setIsClickPinned(false);
      }
    }

    function handleScroll() {
      if (openDropdown !== null) {
        setOpenDropdown(null);
        setIsClickPinned(false);
      }
    }

    window.addEventListener("mousedown", handleOutsideClick);
    window.addEventListener("touchstart", handleOutsideClick);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("mousedown", handleOutsideClick);
      window.removeEventListener("touchstart", handleOutsideClick);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [openDropdown]);

  const handleMouseEnter = (idx: number, hasChildren: boolean) => {
    if (closeTimeoutRef.current) {
      clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
    setHoveredIndex(idx);
    if (hasChildren && !isClickPinned) {
      setOpenDropdown(idx);
    }
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
    if (!isClickPinned) {
      closeTimeoutRef.current = setTimeout(() => {
        setOpenDropdown(null);
      }, 160);
    }
  };

  const handleItemClick = (
    e: React.MouseEvent,
    idx: number,
    hasChildren: boolean
  ) => {
    if (hasChildren) {
      e.preventDefault();
      if (openDropdown === idx && isClickPinned) {
        setOpenDropdown(null);
        setIsClickPinned(false);
      } else {
        setOpenDropdown(idx);
        setIsClickPinned(true);
      }
    }
  };

  const handleChildClick = () => {
    setOpenDropdown(null);
    setIsClickPinned(false);
  };

  return (
    <nav
      ref={navContainerRef}
      className={cn("flex items-center gap-1.5", className)}
    >
      {items.map((item, idx) => {
        const title = item.name ?? item.label ?? "";
        const targetHref = item.link ?? item.href ?? "/";
        const hasChildren = item.children && item.children.length > 0;
        const isDropdownOpen = openDropdown === idx;

        return (
          <div
            key={`${title}-${idx}`}
            className="relative"
            onMouseEnter={() => handleMouseEnter(idx, Boolean(hasChildren))}
            onMouseLeave={handleMouseLeave}
          >
            <Link
              href={targetHref}
              onClick={(e) => handleItemClick(e, idx, Boolean(hasChildren))}
              className={cn(
                "relative flex items-center gap-1.5 rounded-full px-4 py-2 text-[14.5px] font-semibold text-[#0E5CEE] hover:text-[#071A33] transition-colors cursor-pointer select-none",
                isDropdownOpen ? "text-[#071A33] bg-blue-50/80" : ""
              )}
            >
              {hoveredIndex === idx && !isDropdownOpen && (
                <motion.span
                  layoutId="navHover"
                  className="absolute inset-0 rounded-full bg-blue-50/70"
                  transition={{ type: "spring", bounce: 0.2, duration: 0.3 }}
                />
              )}
              <span className="relative z-10">{title}</span>
              {hasChildren && (
                <svg
                  width="9"
                  height="6"
                  viewBox="0 0 10 6"
                  fill="none"
                  className={cn(
                    "relative z-10 text-[#0E5CEE] transition-transform duration-200",
                    isDropdownOpen ? "rotate-180 text-[#071A33]" : ""
                  )}
                  aria-hidden
                >
                  <path
                    d="M1 1l4 4 4-4"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              )}
            </Link>

            {/* Dropdown Menu */}
            {hasChildren && isDropdownOpen && (
              <AnimatePresence>
                <div
                  className="absolute left-0 top-full pt-2 z-50 pointer-events-auto"
                  onMouseEnter={() => {
                    if (closeTimeoutRef.current) {
                      clearTimeout(closeTimeoutRef.current);
                      closeTimeoutRef.current = null;
                    }
                  }}
                >
                  <motion.div
                    initial={{ opacity: 0, y: 6, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, y: 6, scale: 0.97 }}
                    transition={{ duration: 0.18, ease: [0.22, 1, 0.36, 1] }}
                    className="grid w-80 gap-1 rounded-2xl border border-slate-200/90 bg-white/95 p-2.5 shadow-[0_20px_50px_-10px_rgba(7,26,51,0.15)] backdrop-blur-xl"
                  >
                    {item.children?.map((child, cIdx) => {
                      const childTitle = child.name ?? child.label ?? "";
                      const childHref = child.link ?? child.href ?? "/";
                      return (
                        <Link
                          key={`${childTitle}-${cIdx}`}
                          href={childHref}
                          onClick={handleChildClick}
                          className="group flex items-center justify-between rounded-xl px-3.5 py-2.5 text-[13.5px] font-medium text-slate-700 hover:text-[#0E5CEE] hover:bg-blue-50/70 transition-all"
                        >
                          <span className="group-hover:translate-x-0.5 transition-transform">
                            {childTitle}
                          </span>
                          <span className="text-[11px] font-mono text-[#0E5CEE] opacity-0 group-hover:opacity-100 transition-opacity">
                            →
                          </span>
                        </Link>
                      );
                    })}
                  </motion.div>
                </div>
              </AnimatePresence>
            )}
          </div>
        );
      })}
    </nav>
  );
}

/* ============================================================ NavbarLogo */

export function NavbarLogo({
  href = "/",
  src = "/logo.jpg",
  alt = "ADRIG",
  text = "ADRIG",
  className,
}: {
  href?: string;
  src?: string;
  alt?: string;
  text?: string;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "flex flex-none items-center gap-3 font-bold tracking-tight text-[#071A33] hover:opacity-90 transition-opacity",
        className
      )}
    >
      <span className="grid size-[37px] sm:size-[42px] place-items-center overflow-hidden rounded-full border border-slate-200/80 bg-white p-1 shadow-sm">
        <Image
          src={src}
          alt={alt}
          width={33}
          height={33}
          className="h-full w-full object-contain"
          priority
        />
      </span>
      {text && (
        <span className="text-[18.5px] sm:text-[21px] font-extrabold tracking-tight font-[family-name:var(--font-inter)] text-[#071A33]">
          {text}
        </span>
      )}
    </Link>
  );
}

/* ========================================================== NavbarButton */

export function NavbarButton({
  children,
  variant = "primary",
  onClick,
  href,
  className,
}: {
  children: React.ReactNode;
  variant?: "primary" | "secondary";
  onClick?: () => void;
  href?: string;
  className?: string;
}) {
  const baseClasses = cn(
    "inline-flex items-center justify-center gap-2 rounded-full px-5 py-2 text-[13.5px] font-semibold transition-all duration-200 cursor-pointer shadow-sm",
    variant === "primary"
      ? "bg-[#0E5CEE] text-white hover:bg-[#0b4acc] active:scale-95 shadow-[0_4px_14px_rgba(14,92,238,0.25)]"
      : "bg-blue-50 text-[#0E5CEE] hover:bg-blue-100/80 border border-blue-200 active:scale-95",
    className
  );

  if (href) {
    return (
      <Link href={href} onClick={onClick} className={baseClasses}>
        {children}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={baseClasses}>
      {children}
    </button>
  );
}

/* ============================================================= MobileNav */

export function MobileNav({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
  scrolled?: number;
}) {
  return (
    <div className={cn("flex lg:hidden w-full flex-col", className)}>
      {children}
    </div>
  );
}

/* ======================================================= MobileNavHeader */

export function MobileNavHeader({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("flex w-full items-center justify-between", className)}>
      {children}
    </div>
  );
}

/* ======================================================= MobileNavToggle */

export function MobileNavToggle({
  isOpen,
  onClick,
  className,
}: {
  isOpen: boolean;
  onClick: () => void;
  className?: string;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "grid size-9 place-items-center rounded-full text-[#0E5CEE] hover:bg-blue-50 transition-colors",
        className
      )}
      aria-label="Toggle navigation menu"
    >
      {isOpen ? (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M18 6 6 18" />
          <path d="m6 6 12 12" />
        </svg>
      ) : (
        <svg
          width="18"
          height="18"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <line x1="4" x2="20" y1="12" y2="12" />
          <line x1="4" x2="20" y1="6" y2="6" />
          <line x1="4" x2="20" y1="18" y2="18" />
        </svg>
      )}
    </button>
  );
}

/* ========================================================= MobileNavMenu */

/* Rendered in a portal: the header is fixed, 76px tall and transformed, so a menu
   inside it grew upward off-screen and could not scroll. The panel now hangs from
   just under the header, scrolls on its own, and a tap outside (or Esc) closes it. */
export function MobileNavMenu({
  isOpen,
  onClose,
  children,
  className,
}: {
  isOpen: boolean;
  onClose?: () => void;
  children: React.ReactNode;
  className?: string;
}) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  useEffect(() => {
    if (!isOpen) return;
    const html = document.documentElement;
    const prev = html.style.overflow;
    html.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose?.();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      html.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [isOpen, onClose]);

  if (!mounted) return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            key="mobile-nav-backdrop"
            aria-hidden="true"
            onClick={onClose}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[48] bg-[#06162F]/25 lg:hidden"
          />
          <motion.nav
            key="mobile-nav-panel"
            aria-label="Site navigation"
            data-lenis-prevent
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
            className={cn(
              "fixed inset-x-3 top-[84px] z-[49] flex max-h-[calc(100dvh-96px)] sm:top-[92px] sm:max-h-[calc(100dvh-104px)] flex-col gap-1 overflow-y-auto overscroll-contain rounded-2xl border border-slate-200/90 bg-white p-4 text-slate-800 shadow-xl lg:hidden",
              className
            )}
          >
            {children}
          </motion.nav>
        </>
      )}
    </AnimatePresence>,
    document.body
  );
}
