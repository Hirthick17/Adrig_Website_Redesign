"use client";

import type { ReactNode } from "react";
import {
  forwardRef,
  useRef,
} from "react";

import Link from "next/link";
import Image from "next/image";
import { ArrowRight } from "lucide-react";

import {
  motion,
  useScroll,
  useTransform,
  type MotionValue,
} from "framer-motion";

/* ============================================================
   PROJECT DATA
============================================================ */

export interface ProjectData {
  title: string;
  description: string;
  link: string;
  color: string;
  href?: string;
  tags?: string[];
}

/* ============================================================
   MEME STORY CONFIG
============================================================ */

type ServiceStory = {
  match: string[];

  image: string;

  hook: string;

  description: string;

  imagePosition: string;
};

const SERVICE_STORIES: ServiceStory[] = [
  {
    match: [
      "chatbot",
      "chatbot development",
      "conversational ai",
    ],

    image:
      "/visuals/services/meme-posters/01-chatbot.png",

    hook:
      "Your support team has answered this question 847 times.",

    description:
      "Intelligent conversational systems and RAG assistants connected directly to your documentation and CRM, resolving customer requests 24/7 across every channel.",

    imagePosition:
      "50% 45%",
  },

  {
    match: [
      "software development",
      "software",
      "full stack",
    ],

    image:
      "/visuals/services/meme-posters/02-software-development.png",

    hook:
      "You fixed one bug. Apparently its entire family lives here now.",

    description:
      "Custom SaaS and enterprise cloud platforms engineered end-to-end with scalable architectures, modern interfaces, API-first integration, and ongoing support.",

    imagePosition:
      "50% 43%",
  },

  {
    match: [
      "workflow automation",
      "workflow",
    ],

    image:
      "/visuals/services/meme-posters/03-workflow-automation.png",

    hook:
      "Your PDF has travelled farther than most employees.",

    description:
      "Deterministic workflow pipelines that orchestrate your operational software, eliminating manual handoffs, error-prone spreadsheets, and status-chasing.",

    imagePosition:
      "50% 45%",
  },

  {
    match: [
      "ai automation",
      "automation ai",
    ],

    image:
      "/visuals/services/meme-posters/04-ai-automation.png",

    hook:
      "Eight tabs. Seven repetitive tasks. One very tired human API.",

    description:
      "Autonomous AI agents and document automation pipelines that make contextual decisions and execute multi-step business operations reliably.",

    imagePosition:
      "50% 43%",
  },

  {
    match: [
      "generative ai",
      "llm",
      "large language model",
    ],

    image:
      "/visuals/services/meme-posters/05-generative-ai.png",

    hook:
      "The AI sounds extremely sure. The documents strongly disagree.",

    description:
      "Enterprise foundation model fine-tuning, retrieval-augmented generation (RAG), and agentic workflows built on private, verifiable corporate data.",

    imagePosition:
      "50% 43%",
  },

  {
    match: [
      "artificial intelligence & ml",
      "artificial intelligence",
      "machine learning",
      "ai & ml",
      "ai/ml",
      "ai-ml",
      "ai consultation",
      "consultation",
      "consulting",
    ],

    image:
      "/visuals/services/meme-posters/07-ai-consultation.png",

    hook:
      "Everyone has an AI roadmap. Nobody can explain where it is going.",

    description:
      "Custom machine learning models, predictive intelligence, and computer vision systems designed from raw datasets to production deployment and monitoring.",

    imagePosition:
      "50% 44%",
  },

  {
    match: [
      "data engineering",
      "data pipeline",
      "pipeline",
      "etl",
      "data architecture",
    ],

    image:
      "/visuals/services/meme-posters/06-data-analysis.png",

    hook:
      "The pipeline ran successfully. Finding the data is a different story.",

    description:
      "Scalable data lakehouses, real-time streaming architectures, and automated ETL pipelines delivering governed, trustworthy business intelligence.",

    imagePosition:
      "50% 45%",
  },

  {
    match: [
      "data analysis",
      "predictive analytics",
      "analytics",
    ],

    image:
      "/visuals/services/meme-posters/06-data-analysis.png",

    hook:
      "The insight is definitely here somewhere.",

    description:
      "Predictive forecasting, time-series analysis, and executive BI dashboards that translate high-dimensional data into operational clarity.",

    imagePosition:
      "50% 45%",
  },

  {
    match: [
      "blockchain",
      "distributed ledger",
    ],

    image:
      "/visuals/services/meme-posters/08-blockchain.png",

    hook:
      "Everybody has the correct transaction. Somehow none of them match.",

    description:
      "Secure smart contracts, enterprise distributed ledgers, and tamper-proof verification protocols built for verifiable multiparty trust and compliance.",

    imagePosition:
      "50% 44%",
  },
];

/* ============================================================
   STORY RESOLVER
============================================================ */

function resolveStory(
  title: string,
  fallbackImage: string
) {
  const normalized =
    title.toLowerCase();

  const story =
    SERVICE_STORIES.find((item) =>
      item.match.some((match) =>
        normalized.includes(
          match.toLowerCase()
        )
      )
    );

  return (
    story ?? {
      image: fallbackImage,

      hook:
        "The technology is working. The workflow clearly is not.",

      description:
        "Custom enterprise intelligence and engineered automation systems built around your specific data, constraints, and operational workflows.",

      imagePosition:
        "50% 44%",
    }
  );
}

/* ============================================================
   CARD PROPS
============================================================ */

export interface CardProps {
  i: number;

  title: string;

  description: string;

  url: string;

  color: string;

  href?: string;

  progress: MotionValue<number>;

  range: [
    number,
    number
  ];

  targetScale: number;

  totalCards: number;
}

/* ============================================================
   CARD
============================================================ */

export const Card = ({
  i,
  title,
  description,
  url,
  href = "#",
  progress,
  range,
  targetScale,
}: CardProps) => {
  const container =
    useRef<HTMLDivElement>(
      null
    );

  const {
    scrollYProgress,
  } = useScroll({
    target: container,

    offset: [
      "start end",
      "start start",
    ],
  });

  const story =
    resolveStory(
      title,
      url
    );

  /* ==========================================================
     SUBTLE IMAGE MOVEMENT
  ========================================================== */

  const imageScale =
    useTransform(
      scrollYProgress,
      [0, 1],
      [1.035, 1]
    );

  const imageY =
    useTransform(
      scrollYProgress,
      [0, 1],
      [5, -5]
    );

  const scale =
    useTransform(
      progress,
      range,
      [1, targetScale]
    );

  const stackOffset = Math.min(i, 5) * 18;
  const cleanTitle = title.replace(/^\d+[\.\s-]+\s*/, "").trim();

  return (
    <div
      ref={container}
      style={{
        zIndex: i + 1,
      }}
      className="
        sticky
        top-0
        flex
        h-[92svh]
        w-full
        items-start
        justify-center
        px-4
        pt-[96px]
        sm:px-6
        lg:px-8
      "
    >
      <motion.article
        style={{
          scale,
          y: stackOffset,
        }}
        className="
          relative
          flex
          h-[min(560px,72svh)]
          w-full
          max-w-[1080px]
          origin-top
          flex-col
          overflow-hidden
          rounded-[28px]
          sm:rounded-[32px]
          lg:rounded-[36px]
          border
          border-[#DCE5F2]
          bg-white
          shadow-[0_20px_50px_-10px_rgba(7,26,51,0.08),0_1px_3px_rgba(0,0,0,0.03),0_0_0_1px_rgba(255,255,255,0.9)_inset]
        "
      >
        {/* ==================================================
            MAIN 80 / 20 CONTENT SYSTEM
        ================================================== */}

        <div
          className="
            grid
            min-h-0
            flex-1
            grid-cols-1
            gap-6
            p-6
            sm:p-7
            lg:grid-cols-12
            lg:gap-8
            lg:p-8
          "
        >
          {/* =================================================
              LEFT — SERVICE BADGE + HERO PROBLEM QUESTION
          ================================================= */}

          <div
            className="
              order-2
              flex
              min-h-0
              flex-col
              justify-between
              lg:order-1
              lg:col-span-7
            "
          >
            {/* SERVICE TITLE */}

            <div
              className="
                flex
                items-center
                justify-between
                border-b
                border-slate-100
                pb-3
              "
            >
              <div className="inline-flex items-center gap-2">
                <span className="text-xs font-bold tracking-[0.14em] uppercase text-[#0E5CEE]">
                  {cleanTitle}
                </span>
              </div>
            </div>

            {/* =================================================
                GIANT PROBLEM QUESTION HEADLINE + SERVICE PARAGRAPH
            ================================================= */}

            <div
              className="
                flex
                flex-1
                flex-col
                justify-center
                py-2
                sm:py-3
                lg:py-3
              "
            >
              <motion.h2
                initial={{
                  opacity: 0,
                  y: 16,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.55,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
                className="
                  max-w-[600px]
                  text-[clamp(1.5rem,2.3vw,2.35rem)]
                  font-normal
                  leading-[1.12]
                  tracking-[-0.04em]
                  text-[#0E5CEE]
                "
              >
                {story.hook}
              </motion.h2>

              {/* SERVICE EXPLANATION PARAGRAPH */}
              <motion.p
                initial={{
                  opacity: 0,
                  y: 10,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                }}
                transition={{
                  duration: 0.55,
                  delay: 0.08,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
                className="
                  mt-3
                  max-w-[560px]
                  text-[13.5px]
                  sm:text-[14.5px]
                  leading-[1.58]
                  text-slate-600
                  font-normal
                "
              >
                {story.description || description}
              </motion.p>
            </div>

            {/* =================================================
                CTA ONLY
            ================================================= */}

            <div
              className="
                flex
                items-center
                border-t
                border-slate-100
                pt-4
                sm:pt-5
              "
            >
              <Link
                href={href}
                className="
                  group
                  inline-flex
                  min-h-[46px]
                  items-center
                  gap-2.5
                  rounded-full
                  bg-[#0E5CEE]
                  px-6
                  text-sm
                  font-medium
                  text-white
                  shadow-[0_4px_14px_rgba(14,92,238,0.22)]
                  transition-all
                  duration-300
                  ease-in-out
                  hover:bg-[#071A33]
                  hover:shadow-[0_6px_20px_rgba(7,26,51,0.25)]
                "
              >
                <span>
                  Explore {cleanTitle}
                </span>

                <ArrowRight
                  className="
                    h-4
                    w-4
                    text-white
                    transition-all
                    duration-300
                    ease-in-out
                    group-hover:translate-x-1
                  "
                />
              </Link>
            </div>
          </div>

          {/* =================================================
              RIGHT — LARGE MEME IMAGE
          ================================================= */}

          <div
            className="
              order-1
              min-h-0
              lg:order-2
              lg:col-span-5
            "
          >
            <div
              className="
                relative
                h-[240px]
                w-full
                overflow-hidden
                rounded-[20px]
                sm:rounded-[24px]
                lg:rounded-[26px]
                border
                border-slate-200/80
                bg-slate-50
                sm:h-[290px]
                lg:h-full
              "
            >
              <motion.div
                style={{
                  scale:
                    imageScale,

                  y: imageY,
                }}
                className="absolute inset-0"
              >
                <Image
                  src={
                    story.image
                  }
                  alt={`${title} operational pain point`}
                  priority={i <= 1}
                  fill
                  sizes="(max-width: 768px) 100vw, 40vw"
                  style={{
                    objectPosition:
                      story.imagePosition,
                  }}
                  className="
                    object-cover
                  "
                />
              </motion.div>

              {/* SUBTLE CONTRAST ONLY */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-gradient-to-t
                  from-slate-900/10
                  via-transparent
                  to-transparent
                "
              />

              {/* INNER POSTER FRAME */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-[8px]
                  rounded-[14px]
                  sm:rounded-[18px]
                  border
                  border-slate-300/30
                "
              />
            </div>
          </div>
        </div>
      </motion.article>
    </div>
  );
};

/* ============================================================
   ROOT
============================================================ */

export interface StackingCardRootProps {
  projects: ProjectData[];

  headingTitle?: ReactNode;

  headingSubtitle?: string;
}

/* ============================================================
   STACKING CARDS
============================================================ */

const StackingCards =
  forwardRef<
    HTMLElement,
    StackingCardRootProps
  >(
    (
      {
        projects,
        headingTitle,
        headingSubtitle,
      },
      ref
    ) => {
      const container =
        useRef<HTMLDivElement>(
          null
        );

      const {
        scrollYProgress,
      } = useScroll({
        target: container,

        offset: [
          "start start",
          "end end",
        ],
      });

      return (
        <main
          ref={container}
          className="relative bg-transparent"
        >
          {/* ==================================================
              SECTION HEADER
          ================================================== */}

          {headingTitle !==
            null && (
            <section
              ref={ref}
              className="
                relative
                flex
                min-h-[48vh]
                w-full
                items-center
                justify-center
                overflow-hidden
                px-6
                py-16
                text-center
                sm:min-h-[52vh]
                sm:py-20
              "
            >
              {/* Blueprint */}

              <div
                aria-hidden="true"
                className="
                  pointer-events-none
                  absolute
                  inset-0
                  bg-[linear-gradient(to_right,rgba(20,99,255,0.05)_1px,transparent_1px),linear-gradient(to_bottom,rgba(20,99,255,0.05)_1px,transparent_1px)]
                  bg-[size:48px_48px]
                  [mask-image:radial-gradient(ellipse_75%_65%_at_50%_50%,#000_60%,transparent_100%)]
                "
              />

              <motion.div
                initial={{
                  opacity: 0,
                  y: 24,
                }}
                whileInView={{
                  opacity: 1,
                  y: 0,
                }}
                viewport={{
                  once: true,
                  amount: 0.3,
                }}
                transition={{
                  duration: 0.65,
                  ease: [
                    0.22,
                    1,
                    0.36,
                    1,
                  ],
                }}
                className="
                  relative
                  z-10
                  mx-auto
                  max-w-5xl
                "
              >
                <h2
                  className="
                    text-[clamp(3rem,5.2vw,6rem)]
                    font-normal
                    leading-[0.94]
                    tracking-[-0.065em]
                    text-slate-950
                  "
                >
                  {headingTitle ||
                    "Problems you probably recognise."}
                </h2>

                {headingSubtitle && (
                  <p
                    className="
                      mx-auto
                      mt-5
                      max-w-2xl
                      text-sm
                      leading-7
                      text-slate-600
                      sm:text-base
                    "
                  >
                    {
                      headingSubtitle
                    }
                  </p>
                )}
              </motion.div>
            </section>
          )}

          {/* ==================================================
              STACK
          ================================================== */}

          <section className="relative w-full pb-24">
            {projects.map(
              (
                project,
                i
              ) => {
                /*
                 * Restrained scaling.
                 */
                const targetScale =
                  1 -
                  (projects.length -
                    i) *
                    0.012;

                const step =
                  1 /
                  Math.max(
                    projects.length,
                    1
                  );

                return (
                  <Card
                    key={`stack_${project.title}_${i}`}
                    i={i}
                    url={
                      project.link
                    }
                    title={
                      project.title
                    }
                    description={
                      project.description
                    }
                    color={
                      project.color
                    }
                    href={
                      project.href
                    }
                    progress={
                      scrollYProgress
                    }
                    range={[
                      i * step,
                      Math.min(
                        1,
                        i *
                          step +
                          step *
                            1.12
                      ),
                    ]}
                    targetScale={
                      targetScale
                    }
                    totalCards={
                      projects.length
                    }
                  />
                );
              }
            )}
          </section>
        </main>
      );
    }
  );

StackingCards.displayName =
  "StackingCards";

export default StackingCards;