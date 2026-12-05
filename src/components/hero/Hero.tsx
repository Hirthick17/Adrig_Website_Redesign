"use client";

import { useEffect, useRef, useState, useCallback } from "react";
import Link from "next/link";
import { Cinema, arcPoint } from "./cinema-engine";
import { HERO_COPY, HERO_STORY_BEATS, HERO_PROBLEM_BUBBLES } from "@/lib/site-data";

function clamp(v: number, a: number, b: number) {
  return v < a ? a : v > b ? b : v;
}
function range(t: number, a: number, b: number) {
  return clamp((t - a) / (b - a), 0, 1);
}
function ease(t: number) {
  return 1 - Math.pow(1 - t, 3);
}
function easeInOutCubic(x: number) {
  const v = clamp(x, 0, 1);
  return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(-2 * v + 2, 3) / 2;
}
function smoothstep(x: number) {
  const v = clamp(x, 0, 1);
  return v * v * (3 - 2 * v);
}

const CHAPTERS = [
  { label: "Awakening", p: 0.02 },
  { label: "Formation", p: 0.22 },
  { label: "The Core", p: 0.44 },
  { label: "Transformation", p: 0.58 },
  { label: "Ecosystem", p: 0.78 },
];

/** Timeline point at which the hero has finished playing and the site nav may appear. */
const HERO_COMPLETE_AT = 0.985;

/** Problem bubbles timing window along the 0..1 timeline */
const BUBBLE_START = 0.44;
const BUBBLE_STAGGER = 0.032;
const BUBBLE_DURATION = 0.15;
const BUBBLE_ENTER_END = 0.10;
const BUBBLE_HOLD_END = 0.55;

/**
 * Scroll-driven interactive Hero — an authored software-3D "Industry City"
 * where scrolling progressively scrubs and reveals the 3D scene, narrative
 * beats, district emergence, problem bubble transitions, and resolves into
 * the full editorial hero composition.
 */
export default function Hero() {
  const trackRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const cinemaRef = useRef<Cinema | null>(null);

  const beatRefs = useRef<(HTMLDivElement | null)[]>([]);
  const tagCoreRef = useRef<HTMLDivElement>(null);
  const railRef = useRef<HTMLDivElement>(null);
  const railBtnRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const finalRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bubbleRefs = useRef<(HTMLDivElement | null)[]>([]);
  const bubbleTextRefs = useRef<(HTMLDivElement | null)[]>([]);

  const targetTRef = useRef<number>(0);
  const currentTRef = useRef<number>(0);
  const rafRef = useRef<number>(0);

  const [isReducedMotion, setIsReducedMotion] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);

  const getScrollProgress = useCallback(() => {
    if (!trackRef.current) return 0;
    const rect = trackRef.current.getBoundingClientRect();
    const trackHeight = rect.height;
    const windowHeight = typeof window !== "undefined" ? window.innerHeight : 800;
    const maxScroll = trackHeight - windowHeight;
    if (maxScroll <= 0) return 1;
    const scrolled = -rect.top;
    return clamp(scrolled / maxScroll, 0, 1);
  }, []);

  const applyOverlay = useCallback((t: number) => {
    // 1. Narrative Beats (01 Awakening, 02 Formation)
    HERO_STORY_BEATS.forEach((b, i) => {
      const el = beatRefs.current[i];
      if (!el) return;
      const inn = b.in[0] === b.in[1] ? 1 : ease(range(t, b.in[0], b.in[1]));
      const out = ease(range(t, b.out[0], b.out[1]));
      const live = inn * (1 - out);
      if (live <= 0.002) {
        el.style.opacity = "0";
        el.style.visibility = "hidden";
        return;
      }
      el.style.visibility = "visible";
      const totalSpan = b.out[1] - b.in[0];
      const span = totalSpan > 0 ? clamp((t - b.in[0]) / totalSpan, 0, 1) : 0;
      const y = (1 - inn) * 44 - span * 36 + out * -28;
      const scale = 0.95 + inn * 0.05 + out * 0.08;
      const blur = (1 - inn) * 8 + out * 12;
      el.style.opacity = String(live);
      el.style.filter = `blur(${blur.toFixed(2)}px)`;
      el.style.transform = `translateY(calc(-50% + ${y.toFixed(1)}px)) scale(${scale.toFixed(3)})`;
    });

    // 2. The Core 3D projected tag — permanently hidden.
    // The 3D extruded mark on the tower facade (rendered by cinema-engine) is the sole
    // ADRIG identity element in the scene. The DOM overlay caused a visible "second logo"
    // artefact as the camera-bias shift moved the tower across the screen.
    const cinema = cinemaRef.current;
    if (tagCoreRef.current) {
      tagCoreRef.current.style.opacity = "0";
    }

    // 3. Final editorial composition (headline, subtext, CTAs)
    const f0 = 0.66;
    finalRefs.current.forEach((el, k) => {
      if (!el) return;
      const fv = ease(range(t, f0 + k * 0.03, f0 + 0.10 + k * 0.03));
      el.style.opacity = String(fv);
      el.style.transform = `translateY(${((1 - fv) * 24).toFixed(1)}px)`;
    });

    // The site navigation belongs to the page, not to the film. It is held back until the
    // scroll-driven hero has played all the way through — the city assembled, the mark lit
    // on the tower and the editorial composition settled — so nothing crosses the story.
    const storyComplete = t >= HERO_COMPLETE_AT;

    if (typeof document !== "undefined") {
      if (storyComplete) {
        if (document.documentElement.dataset.heroRevealed !== "true") {
          document.documentElement.dataset.heroRevealed = "true";
          window.dispatchEvent(new CustomEvent("adrig-hero-revealed"));
        }
      } else {
        if (document.documentElement.dataset.heroRevealed === "true") {
          document.documentElement.dataset.heroRevealed = "false";
          window.dispatchEvent(new CustomEvent("adrig-hero-hidden"));
        }
      }
    }

    // 4. Chapter Rail indicator
    if (railRef.current) {
      railRef.current.style.opacity = t >= 0.01 && t < 0.99 ? "1" : "0.75";
    }

    // 5. Industry Problem Bubbles
    if (cinema) {
      HERO_PROBLEM_BUBBLES.forEach((_, i) => {
        const el = bubbleRefs.current[i];
        if (!el) return;
        const start = BUBBLE_START + i * BUBBLE_STAGGER;
        const end = start + BUBBLE_DURATION;
        const u = range(t, start, end);
        const active = t >= start - 0.01 && t <= end + 0.02;

        if (!active) {
          el.style.opacity = "0";
          el.style.pointerEvents = "none";
          return;
        }

        const travelU = range(u, BUBBLE_HOLD_END, 1);
        const posU = u <= BUBBLE_HOLD_END ? 1 : 1 - easeInOutCubic(travelU);
        const worldPos = arcPoint(i, posU);
        const projected = cinema.projectWorld(worldPos);
        if (!projected || !projected.vis) {
          el.style.opacity = "0";
          return;
        }

        const enter = smoothstep(range(u, 0, BUBBLE_ENTER_END));
        const exit = smoothstep(range(u, 0.92, 1));
        const opacity = enter * (1 - exit);
        const growScale = 0.85 + enter * 0.45;
        const scale = u <= BUBBLE_HOLD_END ? growScale : 1.3 - easeInOutCubic(travelU) * 0.95;

        el.style.opacity = String(opacity);
        el.style.pointerEvents = "none";
        el.style.transform = `translate3d(${projected.x.toFixed(1)}px, ${projected.y.toFixed(1)}px, 0) translate(-50%, -100%) translateY(-16px) scale(${scale.toFixed(3)})`;

        const textEl = bubbleTextRefs.current[i];
        if (textEl) {
          textEl.style.opacity = String(1 - smoothstep(range(u, BUBBLE_HOLD_END, BUBBLE_HOLD_END + 0.12)));
        }
      });
    }

    // 6. Active chapter highlight
    const act = t < 0.14 ? 0 : t < 0.34 ? 1 : t < 0.52 ? 2 : t < 0.68 ? 3 : 4;
    railBtnRefs.current.forEach((btn, i) => {
      if (btn) btn.dataset.on = i === act ? "1" : "0";
    });
  }, []);

  /** Track height in vh units — shorter on mobile so the full cinematic story
   *  completes in less scrolling distance, but the reveal still plays. */
  const [trackVh, setTrackVh] = useState(320);

  useEffect(() => {
    if (!canvasRef.current) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    setIsReducedMotion(reduce);

    // Compute responsive track height once on mount, and update on resize.
    const computeTrackVh = () => setTrackVh(window.innerWidth <= 768 ? 200 : 320);
    computeTrackVh();

    const cinema = new Cinema(canvasRef.current);
    cinemaRef.current = cinema;

    if (reduce) {
      cinema.render(1, 0);
      applyOverlay(1);
      setScrollProgress(1);
      return () => cinema.destroy();
    }

    // Initial compute
    const initialT = getScrollProgress();
    targetTRef.current = initialT;
    currentTRef.current = initialT;
    cinema.render(initialT, 0);
    applyOverlay(initialT);
    setScrollProgress(initialT < 0.65 ? 0 : initialT < 0.75 ? 0.7 : 1);

    // The scene is a pure function of scroll progress, so frames are drawn only while
    // progress is still easing toward its target. At rest the loop stops completely and the
    // next scroll restarts it: no idle redraws and no main-thread work once the user stops.
    const bucket = (t: number) => (t < 0.65 ? 0 : t < 0.75 ? 0.7 : 1);
    let running = false;
    const kick = () => {
      if (running) return;
      running = true;
      rafRef.current = requestAnimationFrame(frame);
    };

    const handleScroll = () => {
      const next = getScrollProgress();
      if (next === targetTRef.current && next === currentTRef.current) return;
      targetTRef.current = next;
      kick();
    };

    const handleResize = () => {
      computeTrackVh();
      if (cinemaRef.current) {
        cinemaRef.current.resize();
        cinemaRef.current.render(currentTRef.current, 0);
        applyOverlay(currentTRef.current);
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    window.addEventListener("resize", handleResize, { passive: true });

    function frame() {
      const diff = targetTRef.current - currentTRef.current;
      const settled = Math.abs(diff) <= 0.0002;
      currentTRef.current = settled ? targetTRef.current : currentTRef.current + diff * 0.14;

      const t = clamp(currentTRef.current, 0, 1);
      setScrollProgress(bucket(t));

      if (cinemaRef.current) {
        cinemaRef.current.render(t, 0);
      }
      applyOverlay(t);

      if (settled) {
        running = false;
        rafRef.current = 0;
        return;
      }
      rafRef.current = requestAnimationFrame(frame);
    }

    return () => {
      window.removeEventListener("scroll", handleScroll);
      window.removeEventListener("resize", handleResize);
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
      cinema.destroy();
    };
  }, [applyOverlay, getScrollProgress]);

  function seekToChapter(p: number) {
    if (!trackRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const maxScroll = trackRef.current.offsetHeight - window.innerHeight;
    const targetY = trackTop + p * maxScroll;
    window.scrollTo({ top: targetY, behavior: "smooth" });
  }

  function handleScrollDown() {
    if (!trackRef.current) return;
    if (scrollProgress < 0.65) {
      seekToChapter(0.78);
    } else {
      const nextSection = document.getElementById("why-adrig");
      if (nextSection) {
        nextSection.scrollIntoView({ behavior: "smooth" });
      } else {
        const rect = trackRef.current.getBoundingClientRect();
        const nextY = window.scrollY + rect.bottom;
        window.scrollTo({ top: nextY, behavior: "smooth" });
      }
    }
  }

  return (
    <div
      ref={trackRef}
      className="hero-scroll-track relative w-full"
      style={{ height: isReducedMotion ? "100svh" : `${trackVh}vh` }}
    >
      <section
        ref={stageRef}
        className="hero-stage sticky top-0 h-svh w-full overflow-hidden"
        aria-label="ADRIG — Engineering Intelligent Systems"
      >
        <canvas
          ref={canvasRef}
          className="hero-canvas"
          aria-label="ADRIG intelligent business ecosystem, revealed as you scroll"
        />
        <div className="hero-scrim" aria-hidden="true" />

        {/* 3D-projected label over the central tower */}
        <div ref={tagCoreRef} className="hero-tag3d" aria-hidden="true">
          <div className="hero-tag3d__rule" />
          <div className="hero-tag3d__t">The Intelligent Business Core</div>
          <div className="hero-tag3d__h">Understanding before engineering.</div>
        </div>

        {/* Narrative type layer: 2 story beats driven by scroll progress */}
        <div className="hero-type">
          <div className="shell">
            {HERO_STORY_BEATS.map((b, i) => (
              <div
                key={b.eyebrow}
                ref={(el) => {
                  beatRefs.current[i] = el;
                }}
                className="hero-tb"
              >
                <div className="hero-tb__eyebrow-label">{b.eyebrow}</div>
                <h2>
                  {b.heading}
                  <b>{b.accent}</b>
                </h2>
                <p>{b.body}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Industry problem bubbles rising and flying into the tower */}
        {HERO_PROBLEM_BUBBLES.map((b, i) => (
          <div
            key={b.label}
            ref={(el) => {
              bubbleRefs.current[i] = el;
            }}
            className="hero-bubble"
            aria-hidden="true"
            style={{ opacity: 0 }}
          >
            <span className="hero-bubble__label">{b.label}</span>
            <div
              className="hero-bubble__text"
              ref={(el) => {
                bubbleTextRefs.current[i] = el;
              }}
            >
              {b.text}
            </div>
          </div>
        ))}

        {/* Final editorial hero composition */}
        <div className="hero-final">
          <div className="shell">
            <div className="hero-final__in">
              <div
                className="hero-final__eyebrow"
                ref={(el) => {
                  finalRefs.current[0] = el;
                }}
                style={{ opacity: 0 }}
              >
                {HERO_COPY.eyebrow}
              </div>
              <h1
                ref={(el) => {
                  finalRefs.current[1] = el;
                }}
                style={{ opacity: 0 }}
              >
                {HERO_COPY.headline} <em>{HERO_COPY.headlineAccent}</em>
                <br />
                {HERO_COPY.headlineLine2}
              </h1>
              <p
                className="hero-final__sub"
                ref={(el) => {
                  finalRefs.current[2] = el;
                }}
                style={{ opacity: 0 }}
              >
                {HERO_COPY.description}
              </p>
              <div
                className="hero-final__cta"
                ref={(el) => {
                  finalRefs.current[3] = el;
                }}
                style={{ opacity: 0 }}
              >
                <Link className="hero-btn hero-btn--primary" href={HERO_COPY.primaryCta.href}>
                  {HERO_COPY.primaryCta.label}
                </Link>
                <Link className="hero-btn hero-btn--secondary" href={HERO_COPY.secondaryCta.href}>
                  {HERO_COPY.secondaryCta.label}
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Chapter Rail Navigation */}
        <nav
          className="hero-rail"
          ref={railRef}
          aria-label="Story chapters"
          style={{ opacity: 0 }}
        >
          {CHAPTERS.map((c, i) => (
            <button
              key={c.label}
              type="button"
              data-on={i === 0 ? "1" : "0"}
              onClick={() => seekToChapter(c.p)}
              ref={(el) => {
                railBtnRefs.current[i] = el;
              }}
              title={`Jump to ${c.label}`}
            >
              <span>{c.label}</span>
              <i />
            </button>
          ))}
        </nav>

        {/* Dynamic Scroll Cue Button */}
        <button
          type="button"
          onClick={handleScrollDown}
          aria-label={scrollProgress < 0.75 ? "Scroll to explore story" : "Scroll to Why ADRIG"}
          className="absolute bottom-6 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-[11px] font-semibold tracking-wider uppercase text-slate-500 hover:text-[#0E5CEE] transition-all cursor-pointer group"
        >
          <span className="opacity-75 group-hover:opacity-100 transition-opacity">
            {scrollProgress < 0.75 ? "Scroll to Explore" : "Why ADRIG"}
          </span>
          <svg
            width="16"
            height="16"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeLinejoin="round"
            className="animate-bounce text-[#0E5CEE]"
          >
            <path d="M7 13l5 5 5-5" />
            <path d="M7 6l5 5 5-5" />
          </svg>
        </button>
      </section>
    </div>
  );
}
