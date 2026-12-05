export type ServiceKey =
  | "chatbot"
  | "llm"
  | "ai-automation"
  | "workflow"
  | "data-analysis"
  | "software"
  | "consultation"
  | "blockchain"
  | "data-engineering";

export type ProblemStep = {
  title: string;
  description: string;
  visualState?: string; // deprecated — images used instead
};

export type CapabilityItem = {
  id: string;
  title: string;
  description: string;
  outcome: string;
  metrics?: string;
};

export type UseCaseItem = {
  title: string;
  description: string;
  impact?: string;
  image?: string;
};

export type ProofData = {
  metric: string;
  label: string;
  description: string;
  client?: string;
  image?: string;
};

export type ServiceConfig = {
  key: ServiceKey;
  slug: string;
  aliases?: string[];
  /** 4–6 hero parallax images. Use meme/relatable images per service context. */
  heroImages: string[];
  /** 2–4 problem section sticky images. One per scroll step. */
  problemImages: string[];
  hero: {
    eyebrow?: string;
    title: string;
    emphasis: string;
    description: string;
    primaryCta: string;
  };
  problem: {
    title: string;
    description: string;
    steps: ProblemStep[];
  };
  capabilities: CapabilityItem[];
  useCases: UseCaseItem[];
  proof?: ProofData;
};

/* ─────────────────────────────────────────────────────────────────────────────
   1. Chatbot Development
───────────────────────────────────────────────────────────────────────────── */
export const chatbotService: ServiceConfig = {
  key: "chatbot",
  slug: "chatbot-development",
  aliases: ["chatbot"],
  heroImages: [
    "/images/chatbot posters/chatbot-meme-01-repetitive-faq-2x3.png",
    "/images/chatbot posters/chatbot-meme-02-understands-but-cant-act-2x3.png",
    "/images/chatbot posters/chatbot-meme-03-chatbot-support-team-2x3.png",
  ],
  problemImages: [
    "/images/chatbot-problems/img1.png",
    "/images/chatbot-problems/img2.png",
    "/images/chatbot-problems/img3.png",
  ],
  hero: {
    eyebrow: "Chatbot Development",
    title: "Conversational systems built around",
    emphasis: "verified business knowledge.",
    description:
      "Enterprise RAG chatbots that understand intent, query your private knowledge base, and resolve customer and internal requests across every channel.",
    primaryCta: "Discuss your chatbot",
  },
  problem: {
    title: "Support teams are overwhelmed by disconnected knowledge.",
    description:
      "When internal documents live in fragmented silos, response latency spikes and inconsistent information damages client trust.",
    steps: [
      {
        title: "Fragmented knowledge silos",
        description:
          "Documentation, product manuals, and policies live across Zendesk, Notion, and Slack.",
        visualState: "fragmented",
      },
      {
        title: "Repetitive Tier-1 logjam",
        description:
          "Human support agents spend 70% of their workday copy-pasting answers to standard questions.",
        visualState: "logjam",
      },
      {
        title: "Grounded conversational intelligence",
        description:
          "ADRIG's RAG engine indexes internal docs and returns verified, cited answers in under 1.2s.",
        visualState: "resolved",
      },
    ],
  },
  capabilities: [
    {
      id: "rag",
      title: "Retrieval-Augmented Generation (RAG)",
      description:
        "Connect live document repositories with real-time vector embeddings and semantic search.",
      outcome: "Answers strictly grounded in your verified internal source files.",
      metrics: "< 1.2s average latency",
    },
    {
      id: "omnichannel",
      title: "Omnichannel Connectors",
      description:
        "Deploy unified conversational agents across WhatsApp, Web Portal, Slack, and Zendesk.",
      outcome: "One brain powering customer touchpoints across all channels.",
      metrics: "99.9% uptime SLA",
    },
    {
      id: "triage",
      title: "Autonomous Escalation Engine",
      description:
        "Deterministic intent recognition that resolves Tier-1 queries and routes complex cases to human staff.",
      outcome: "Zero dead-end conversations with full conversation context handed to agents.",
      metrics: "64% autonomous resolution rate",
    },
  ],
  useCases: [
    {
      title: "Enterprise Customer Support Agent",
      description: "Automate Tier-1 resolution across WhatsApp and web with real-time CRM integration.",
      impact: "74% reduction in first-response time",
      image: "/images/services/chatbot-development/usecase-1.webp",
    },
    {
      title: "Internal Technical Knowledge Bot",
      description: "Allow engineers and field workers to query internal architectural rules in natural language.",
      impact: "Zero dependency on senior engineer triage",
      image: "/images/services/chatbot-development/usecase-2.webp",
    },
  ],
  proof: {
    metric: "4.8s → 0.9s",
    label: "Resolution Speed",
    description: "Deployed for railway field operations, answering complex regulatory questions in seconds.",
    client: "Southern Railways Operations",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   2. LLM Development & Generative AI
───────────────────────────────────────────────────────────────────────────── */
export const llmService: ServiceConfig = {
  key: "llm",
  slug: "generative-ai-solutions",
  aliases: ["generative-ai", "llm-development", "llm"],
  heroImages: [
    "/images/generative-ai/img1.png",
    "/images/generative-ai/img2.png",
    "/images/generative-ai/img3.png",
  ],
  problemImages: [
    "/images/services/generative-ai-solutions/problem-1.webp",
    "/images/services/generative-ai-solutions/problem-2.webp",
    "/images/services/generative-ai-solutions/problem-3.webp",
  ],
  hero: {
    eyebrow: "Generative AI & LLM Systems",
    title: "Language systems built around",
    emphasis: "your proprietary data.",
    description:
      "Private, observable LLM applications and domain-tuned foundation models designed around your data, workflows, and operating constraints.",
    primaryCta: "Discuss your model",
  },
  problem: {
    title: "Generic public models lack enterprise context and data governance.",
    description:
      "Useful business intelligence requires air-gapped security, deterministic verification, and full model weight ownership.",
    steps: [
      {
        title: "Hallucination risks",
        description:
          "Public LLMs confidently produce plausible but factually flawed assertions that cannot be trusted in mission-critical workflows.",
        visualState: "hallucination",
      },
      {
        title: "Sensitive data exposure",
        description:
          "Unregulated API calls risk leaking proprietary algorithms, customer records, and trade secrets to third-party model trainers.",
        visualState: "leakage",
      },
      {
        title: "Lack of domain context",
        description:
          "Off-the-shelf models fail to understand proprietary corporate ontology, internal acronyms, and highly specific industry regulations.",
        visualState: "domain_gap",
      },
    ],
  },
  capabilities: [
    {
      id: "finetuning",
      title: "Domain-Specific Fine-Tuning",
      description: "Specialize open-weights models (Llama 3, Mistral) on your company's domain ontology.",
      outcome: "High-accuracy outputs tailored to your internal terminology and formats.",
      metrics: "98.4% domain precision",
    },
    {
      id: "evaluation",
      title: "Automated LLM Evaluation",
      description: "Continuous benchmark suite evaluating hallucination, safety, and operational adherence.",
      outcome: "Measurable model performance verified before production deployments.",
      metrics: "0% external data leaks",
    },
    {
      id: "airgap",
      title: "Air-Gapped Private Deployment",
      description: "Containerized deployment in your dedicated cloud or on-premise GPU clusters.",
      outcome: "Full IP ownership with zero third-party token surveillance.",
      metrics: "Air-gapped compliance",
    },
  ],
  useCases: [
    {
      title: "Financial Audit & Clause Extraction",
      description: "Parse multi-hundred-page loan covenants and flag covenant breach risks automatically.",
      impact: "90% faster compliance reviews",
      image: "/images/services/generative-ai-solutions/usecase-1.webp",
    },
    {
      title: "Clinical Protocol Assistant",
      description: "Assist healthcare practitioners in retrieving treatment protocols grounded in medical journals.",
      impact: "100% auditable citation links",
      image: "/images/services/generative-ai-solutions/usecase-2.webp",
    },
  ],
  proof: {
    metric: "100%",
    label: "Air-Gapped Privacy",
    description: "Sovereign on-premise LLM deployed with verifiable weights and zero telemetry callbacks.",
    client: "Healthcare Systems Partner",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   3. AI Automation
───────────────────────────────────────────────────────────────────────────── */
export const aiAutomationService: ServiceConfig = {
  key: "ai-automation",
  slug: "ai-automation",
  aliases: ["ai-automation"],
  heroImages: [
    "/images/ai automation/img1.png",
    "/images/ai automation/img2.png",
    "/images/ai automation/img3.png",
  ],
  problemImages: [
    "/images/services/ai-automation/problem-1.webp",
    "/images/services/ai-automation/problem-2.webp",
    "/images/services/ai-automation/problem-3.webp",
  ],
  hero: {
    eyebrow: "AI Automation",
    title: "Intelligent agent swarms built for",
    emphasis: "autonomous execution.",
    description:
      "Multi-agent systems and intelligent process automation that extract unstructured data, execute decision trees, and orchestrate complex tasks.",
    primaryCta: "Explore automation",
  },
  problem: {
    title: "Your team is doing the work your tools should do.",
    description:
      "Copying records between apps, repeating the same tasks every day and chasing follow-ups by hand slows every team down.",
    steps: [
      {
        title: "Disconnected apps, manual work",
        description:
          "Customer details live in the CRM, the calendar and a spreadsheet, and someone copies them between all three by hand.",
        visualState: "manual_backlog",
      },
      {
        title: "Repetitive tasks eat the day",
        description:
          "The same checklists, sheet updates and status emails are done by hand every day, leaving little time for real work.",
        visualState: "bottleneck",
      },
      {
        title: "Follow-ups slip through",
        description:
          "Reminders, callbacks and pending tasks live in heads and inboxes, so requests wait and customers have to chase.",
        visualState: "brittle_exceptions",
      },
    ],
  },
  capabilities: [
    {
      id: "agents",
      title: "Autonomous Agent Swarms",
      description: "Collaborative specialized agents (Extractor, Validator, Executor) handling end-to-end tasks.",
      outcome: "Complex multi-step workflows executed without human fatigue.",
      metrics: "10x throughput multiplier",
    },
    {
      id: "vision",
      title: "Document Vision Extraction",
      description: "Multi-modal vision models parsing messy tables, handwritten notes, and complex layouts.",
      outcome: "High-fidelity structured JSON output from any document format.",
      metrics: "99.2% OCR extraction accuracy",
    },
    {
      id: "hitl",
      title: "Human-in-the-Loop Review",
      description: "Automated confidence scoring that auto-approves high-confidence items and flags edge cases.",
      outcome: "Complete risk control with zero blind automated errors.",
      metrics: "100% auditable log trace",
    },
  ],
  useCases: [
    {
      title: "Automated CRM Updates & Tasks",
      description: "Calls, emails and form entries update the customer record and create the next tasks on their own, across CRM, calendar and sheets.",
      impact: "No re-typing after every call",
      image: "/images/services/ai-automation/usecase-1.webp",
    },
    {
      title: "Intelligent Request Routing",
      description: "Incoming requests are read, sorted and sent to the right person, with a follow-up scheduled automatically.",
      impact: "Every request gets an owner and a follow-up date",
      image: "/images/services/ai-automation/usecase-2.webp",
    },
  ],
  proof: {
    metric: "94.6%",
    label: "Touchless Processing",
    description: "High-volume claims platform processing thousands of unstructured records autonomously.",
    client: "National Logistics Enterprise",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   4. Workflow Automation
───────────────────────────────────────────────────────────────────────────── */
export const workflowService: ServiceConfig = {
  key: "workflow",
  slug: "workflow-automation",
  aliases: ["workflow-automations", "workflow-automation"],
  heroImages: [
    "/images/workflow_posters/img1.png",
    "/images/workflow_posters/img2.png",
    "/images/workflow_posters/img3.png",
  ],
  problemImages: [
    "/images/workflow-problems/img1.png",
    "/images/workflow-problems/img2.png",
    "/images/workflow-problems/img3.png",
  ],
  hero: {
    eyebrow: "Workflow Automation",
    title: "Connecting fragmented tools into",
    emphasis: "one synchronized system.",
    description:
      "Event-driven automation pipelines that eliminate manual handoffs, bridge legacy ERPs, and provide real-time operational telemetry.",
    primaryCta: "Automate your workflows",
  },
  problem: {
    title: "Disconnected software systems create silent delays and data drift.",
    description:
      "When CRM, inventory, and accounting operate on separate schedules, teams spend their time fixing sync errors rather than moving forward.",
    steps: [
      {
        title: "Silent handoff failures",
        description: "Updates in one system fail to propagate, leaving field teams working on stale numbers.",
        visualState: "drift",
      },
      {
        title: "Manual spreadsheet reconciliation",
        description: "Teams export CSVs daily to manually balance databases across departments.",
        visualState: "manual_csv",
      },
      {
        title: "Synchronized event bus",
        description: "Every state change broadcasts through an observable event pipeline in real time.",
        visualState: "synchronized",
      },
    ],
  },
  capabilities: [
    {
      id: "event_bus",
      title: "Event-Driven Architecture",
      description: "High-throughput message brokers (Kafka/RabbitMQ) broadcasting state changes instantaneously.",
      outcome: "Zero lag between business triggers and execution.",
      metrics: "< 50ms propagation time",
    },
    {
      id: "erp_bridge",
      title: "Legacy ERP Connectors",
      description: "Custom bi-directional adapters bridging SAP, Oracle, and modern cloud APIs.",
      outcome: "Extend modern automation onto legacy infrastructure without total rewrites.",
      metrics: "Zero API downtime",
    },
    {
      id: "telemetry",
      title: "Real-Time Telemetry & Alerting",
      description: "Live operational dashboards displaying pipeline health, retry queues, and latency.",
      outcome: "Immediate automated alerting before operational bottlenecks impact clients.",
      metrics: "99.99% message delivery SLA",
    },
  ],
  useCases: [
    {
      title: "Multi-Zone Railway Block Operations",
      description: "Real-time coordination between station masters, track managers, and central dispatch.",
      impact: "Reduced operational train hold delays by 42%",
      image: "/images/services/workflow-automation/usecase-1.webp",
    },
    {
      title: "Automated Supply Chain Reordering",
      description: "Trigger manufacturer purchase orders automatically when warehouse stock drops below safety buffers.",
      impact: "Zero stockouts across 18 regional hubs",
      image: "/images/services/workflow-automation/usecase-2.webp",
    },
  ],
  proof: {
    metric: "42%",
    label: "Delay Reduction",
    description: "Real-time block management automation deployed across high-traffic rail networks.",
    client: "Southern Railways Network",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   5. Data Analysis & Predictive Analytics
───────────────────────────────────────────────────────────────────────────── */
export const dataAnalysisService: ServiceConfig = {
  key: "data-analysis",
  slug: "predictive-analytics",
  // "data-engineering" must not be an alias here: it shadowed the Data Engineering service.
  aliases: ["data-analysis", "data-analysis-predictive-analytics"],
  heroImages: [
    "/images/services/predictive-analytics/hero-1.webp",
    "/images/services/predictive-analytics/hero-2.webp",
    "/images/services/predictive-analytics/hero-3.webp",
  ],
  problemImages: [
    "/images/services/predictive-analytics/problem-1.webp",
    "/images/services/predictive-analytics/problem-2.webp",
    "/images/services/predictive-analytics/problem-3.webp",
  ],
  hero: {
    eyebrow: "Data Intelligence & Analytics",
    title: "Transforming raw operational noise into",
    emphasis: "predictive foresight.",
    description:
      "High-performance streaming data lakehouses, real-time analytics engines, and predictive anomaly models that give leaders verified operational clarity.",
    primaryCta: "Analyze your data",
  },
  problem: {
    title: "Companies drown in raw data while starving for timely decisions.",
    description:
      "When reports take days to compile, leaders make decisions based on what happened last week instead of what is happening right now.",
    steps: [
      {
        title: "Stale batch reporting",
        description:
          "Nightly batch scripts finish hours late, providing retrospective post-mortems rather than proactive, actionable signals.",
        visualState: "stale_batch",
      },
      {
        title: "Unnoticed anomalies",
        description:
          "Equipment failure patterns, supply chain delays, or financial deviations go undetected until unexpected catastrophic downtime actually occurs.",
        visualState: "unnoticed_failure",
      },
      {
        title: "Drowning in dashboard noise",
        description:
          "Executives are overwhelmed by fragmented metrics that show what happened, but offer zero predictive context on why it happened or what to do next.",
        visualState: "dashboard_noise",
      },
    ],
  },
  capabilities: [
    {
      id: "lakehouse",
      title: "Real-Time Streaming Lakehouse",
      description: "Columnar data architecture (ClickHouse, Snowflake, DuckDB) optimized for sub-second queries.",
      outcome: "Query millions of raw records in milliseconds without compute bottlenecks.",
      metrics: "10x query acceleration",
    },
    {
      id: "anomaly",
      title: "Predictive Anomaly Detection",
      description: "Time-series machine learning models forecasting mechanical or financial deviations.",
      outcome: "Prevent equipment downtime 72 hours before failures manifest.",
      metrics: "96.8% anomaly forecast accuracy",
    },
    {
      id: "dashboards",
      title: "Executive Decision Dashboards",
      description: "Custom drag-and-drop dashboards and embeddable telemetry components.",
      outcome: "Unified operational visibility for C-suite and field engineers alike.",
      metrics: "Live sub-minute refresh",
    },
  ],
  useCases: [
    {
      title: "Predictive Train Track Maintenance",
      description: "Analyze vibration and heat sensor feeds along rail corridors to schedule proactive repairs.",
      impact: "72 hours advance failure warning",
      image: "/images/services/predictive-analytics/usecase-1.webp",
    },
    {
      title: "Real-Time Retail Revenue Forecasting",
      description: "Aggregate point-of-sale data across 200+ stores with dynamic inventory allocation.",
      impact: "18% reduction in inventory holding costs",
      image: "/images/services/predictive-analytics/usecase-2.webp",
    },
  ],
  proof: {
    metric: "72h",
    label: "Predictive Lead Time",
    description: "Sensor telemetry pipeline predicting mechanical failure risks before track disruption.",
    client: "Dagala Analytics Platform",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   6. Custom Software Engineering
───────────────────────────────────────────────────────────────────────────── */
export const softwareService: ServiceConfig = {
  key: "software",
  slug: "software-development",
  aliases: ["software", "software-engineering"],
  heroImages: [
    "/images/software posters/img1.png",
    "/images/software posters/img2.png",
    "/images/software posters/img3.png",
  ],
  problemImages: [
    "/images/software-problems/img1.png",
    "/images/software-problems/img2.png",
    "/images/software-problems/img3.png",
  ],
  hero: {
    eyebrow: "Software Engineering",
    title: "Custom SaaS platforms built for",
    emphasis: "resilience and high concurrency.",
    description:
      "Enterprise software products engineered end-to-end — from system architecture and UI/UX design to fault-tolerant distributed cloud infrastructure.",
    primaryCta: "Build your platform",
  },
  problem: {
    title: "Off-the-shelf software forces businesses into unnatural workflows.",
    description:
      "Rigid SaaS tools create workarounds, high monthly per-seat licensing fees, and lack the performance required for proprietary business scale.",
    steps: [
      {
        title: "Bloated per-seat subscriptions",
        description: "Companies pay six figures annually for software that only meets 60% of their actual requirements.",
        visualState: "licensing_cost",
      },
      {
        title: "Clunky integration workarounds",
        description: "Teams rely on brittle manual spreadsheets to bridge features missing in commercial SaaS.",
        visualState: "brittle_bridge",
      },
      {
        title: "Purpose-built proprietary software",
        description: "Custom software aligned 100% to your workflows, deployed in your private cloud with zero per-seat fees.",
        visualState: "custom_saas",
      },
    ],
  },
  capabilities: [
    {
      id: "fullstack",
      title: "Cloud-Native Fullstack Architecture",
      description: "Engineered with Next.js, Node.js, Go, and PostgreSQL for blistering speed and low latency.",
      outcome: "Sub-100ms UI interactions and predictable horizontal cloud autoscaling.",
      metrics: "99.99% uptime availability",
    },
    {
      id: "multi_tenant",
      title: "Multi-Tenant SaaS Infrastructure",
      description: "Secure data isolation, role-based access control (RBAC), and compliance-ready audit logging.",
      outcome: "Scale to thousands of enterprise accounts with strict tenant boundaries.",
      metrics: "SOC2-aligned architecture",
    },
    {
      id: "api_first",
      title: "API-First Microservices",
      description: "Expose clean REST and GraphQL endpoints designed for seamless third-party ecosystem integration.",
      outcome: "Your software becomes a platform other systems can build upon.",
      metrics: "100% documented endpoints",
    },
  ],
  useCases: [
    {
      title: "Enterprise Billing & Invoice Engine",
      description: "Multi-currency SaaS billing platform processing recurring subscriptions and automated GST invoices.",
      impact: "Processed $14M+ in annual transactions",
      image: "/images/services/software-development/usecase-1.webp",
    },
    {
      title: "Fleet & Asset Telemetry Dashboard",
      description: "Real-time interactive GPS and sensor mapping platform tracking industrial transport assets.",
      impact: "Sub-second live map updates for 2,400+ vehicles",
      image: "/images/services/software-development/usecase-2.webp",
    },
  ],
  proof: {
    metric: "$14M+",
    label: "Processed Volume",
    description: "Custom fintech SaaS billing platform running in production with zero downtime incidents.",
    client: "BillsApp Enterprise",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   7. AI Consultation & Systems Architecture
───────────────────────────────────────────────────────────────────────────── */
export const consultationService: ServiceConfig = {
  key: "consultation",
  slug: "ai-ml-development",
  aliases: ["consultation", "ai-consultation", "ai-ml"],
  heroImages: [
    "/images/aiml/img1.png",
    "/images/aiml/img2.png",
    "/images/aiml/img3.png",
  ],
  problemImages: [
    "/images/services/ai-ml-development/problem-1.webp",
    "/images/services/ai-ml-development/problem-2.webp",
    "/images/services/ai-ml-development/problem-3.webp",
  ],
  hero: {
    eyebrow: "AI Consultation & Strategy",
    title: "Turning vague AI ambition into",
    emphasis: "executable system roadmaps.",
    description:
      "Deep technical reviews, architecture design, and feasibility roadmaps led by senior AI architects — preventing expensive mistakes before code is written.",
    primaryCta: "Schedule architecture review",
  },
  problem: {
    title: "85% of enterprise AI proofs-of-concept fail to reach production.",
    description:
      "Without rigorous upfront architecture, companies spend hundreds of thousands on lab prototypes that fail real-world data constraints.",
    steps: [
      {
        title: "Hype-driven prototyping",
        description:
          "Projects start building without validating data quality, latency thresholds, or regulatory constraints, resulting in unusable lab toys.",
        visualState: "unfocused_poc",
      },
      {
        title: "Costly production dead-ends",
        description:
          "Models built in isolation fail immediately when exposed to real-world concurrency, strict security requirements, and legacy ERP integrations.",
        visualState: "failed_handover",
      },
      {
        title: "Misaligned ROI expectations",
        description:
          "AI projects are launched as technical experiments without clear, measurable business metrics or operational integration plans.",
        visualState: "misaligned_roi",
      },
    ],
  },
  capabilities: [
    {
      id: "audit",
      title: "AI Feasibility & Data Audit",
      description: "Assess existing data quality, infrastructure maturity, and security compliance.",
      outcome: "A definitive go/no-go report backed by technical proof.",
      metrics: "2-week audit cycle",
    },
    {
      id: "architecture_blueprint",
      title: "System Architecture Blueprint",
      description: "End-to-end technical diagrams specifying model selection, hardware requirements, and APIs.",
      outcome: "An engineering plan your internal team or vendors can build without ambiguity.",
      metrics: "100% verified specifications",
    },
    {
      id: "roi_roadmap",
      title: "Phased Execution Roadmap",
      description: "Prioritized milestones organized by business impact vs technical complexity.",
      outcome: "Ship high-impact wins in 6-week increments instead of multi-year blind bets.",
      metrics: "Guaranteed milestone timeline",
    },
  ],
  useCases: [
    {
      title: "Enterprise AI Readiness & Strategy",
      description: "Complete architectural review and technology selection for an international logistics provider.",
      impact: "Saved estimated $340k in misguided tooling purchases",
      image: "/images/services/ai-ml-development/usecase-1.webp",
    },
    {
      title: "Security & Sovereignty Review",
      description: "Audit compliance requirements for deploying proprietary LLMs in regulated financial environments.",
      impact: "Approved for production air-gapped deployment",
      image: "/images/services/ai-ml-development/usecase-2.webp",
    },
  ],
  proof: {
    metric: "$340k",
    label: "Tooling Budget Saved",
    description: "Upfront architecture audit prevented premature cloud compute purchases and lock-in.",
    client: "Enterprise Logistics Client",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   8. Blockchain & Smart Contract Engineering
───────────────────────────────────────────────────────────────────────────── */
export const blockchainService: ServiceConfig = {
  key: "blockchain",
  slug: "blockchain",
  aliases: ["blockchain-development", "web3", "smart-contracts"],
  heroImages: [
    "/images/services/blockchain/hero-1.webp",
    "/images/services/blockchain/hero-2.webp",
    "/images/services/blockchain/hero-3.webp",
  ],
  problemImages: [
    "/images/services/blockchain/problem-1.webp",
    "/images/services/blockchain/problem-2.webp",
    "/images/services/blockchain/problem-3.webp",
  ],
  hero: {
    eyebrow: "Blockchain & Smart Contracts",
    title: "Permissioned distributed ledgers built for",
    emphasis: "tamper-proof operational trust.",
    description:
      "Enterprise blockchain networks, auditable smart contract automation, and cryptographic settlement systems designed for verifiable multi-party workflows.",
    primaryCta: "Discuss blockchain architecture",
  },
  problem: {
    title: "Multi-party operational agreements suffer from lack of verified provenance.",
    description:
      "When external vendors, logistics carriers, and finance teams maintain disparate databases, settling disputes takes weeks of costly manual audits.",
    steps: [
      {
        title: "Opaque audit trails",
        description:
          "A lack of immutable, cryptographic proof makes compliance auditing, provenance tracking, and dispute resolution slow and wildly expensive.",
        visualState: "opaque_audit",
      },
      {
        title: "Intermediary friction",
        description:
          "Relying on centralized third parties and manual consensus processes causes severe delays and fees in cross-border settlements or multi-vendor operations.",
        visualState: "intermediary_friction",
      },
      {
        title: "Disputed source of truth",
        description:
          "Without a shared distributed ledger, competing companies in a supply chain constantly argue over whose isolated, siloed database has the correct data.",
        visualState: "disputed_truth",
      },
    ],
  },
  capabilities: [
    {
      id: "smart_contracts",
      title: "Audited Smart Contract Development",
      description: "Formal verification and security-audited Solidity / Rust smart contracts.",
      outcome: "Deterministic execution of contractual clauses with zero human tampering.",
      metrics: "100% formal test coverage",
    },
    {
      id: "permissioned_ledgers",
      title: "Enterprise Permissioned Networks",
      description: "Hyperledger Besu / Polygon Supernets configured for compliant multi-stakeholder consortiums.",
      outcome: "High-throughput, private blockchain infrastructure with customizable access control.",
      metrics: "< 1s finality time",
    },
    {
      id: "tokenization",
      title: "Asset Tokenization & Settlement",
      description: "Tokenize real-world assets (RWA) and automate instant cross-border treasury settlements.",
      outcome: "Drastic liquidity optimization and automated audit compliance.",
      metrics: "Instant atomic settlement",
    },
  ],
  useCases: [
    {
      title: "Multi-Carrier Supply Chain Provenance",
      description: "Track pharmaceutical cold-chain sensor data on an immutable distributed ledger.",
      impact: "Zero counterfeit or compromised batch disputes",
      image: "/images/services/blockchain/usecase-1.webp",
    },
    {
      title: "Automated Royalty & Escrow Settlement",
      description: "Release vendor escrow payments automatically when milestone delivery webhooks fire.",
      impact: "Reduced dispute resolution cycle from 28 days to instantaneous",
      image: "/images/services/blockchain/usecase-2.webp",
    },
  ],
  proof: {
    metric: "100%",
    label: "Audit Integrity",
    description: "Immutable ledger tracking compliance records across multiple independent transport carriers.",
    client: "Global Logistics Consortium",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   9. Data Engineering & Lakehouses
───────────────────────────────────────────────────────────────────────────── */
export const dataEngineeringService: ServiceConfig = {
  key: "data-engineering",
  slug: "data-engineering",
  aliases: ["data-engineering-solutions", "lakehouse"],
  heroImages: [
    "/images/services/data-engineering/hero-1.webp",
    "/images/services/data-engineering/hero-2.webp",
    "/images/services/data-engineering/hero-3.webp",
  ],
  problemImages: [
    "/images/services/data-engineering/problem-1.webp",
    "/images/services/data-engineering/problem-2.webp",
    "/images/services/data-engineering/problem-3.webp",
  ],
  hero: {
    eyebrow: "Data Engineering",
    title: "Streaming data pipelines built for",
    emphasis: "high-velocity enterprise scale.",
    description:
      "Robust data lakehouses, distributed ETL pipelines, and real-time Kafka streams engineered for zero data loss and sub-second analytical queries.",
    primaryCta: "Architect your data pipeline",
  },
  problem: {
    title: "Fragmented pipelines break under modern enterprise ingestion velocity.",
    description:
      "Legacy batch ETL jobs fail silently, leaving analytics dashboards out of sync and machine learning models starved of clean data.",
    steps: [
      {
        title: "Brittle pipeline failures",
        description: "Schema mutations break overnight ETL runs without alerting data teams.",
        visualState: "broken_pipeline",
      },
      {
        title: "Compute cost explosion",
        description: "Unoptimized full-table scans inflate cloud data warehouse invoices exponentially.",
        visualState: "cost_explosion",
      },
      {
        title: "Observable streaming lakehouse",
        description: "Zero-copy columnar storage and automated schema governance ensure 99.99% pipeline reliability.",
        visualState: "reliable_lakehouse",
      },
    ],
  },
  capabilities: [
    {
      id: "streaming_etl",
      title: "Real-Time Streaming ETL",
      description: "Apache Kafka and Spark Streaming pipelines processing gigabytes per second with zero message loss.",
      outcome: "Analytics and AI models fed with real-time, clean data.",
      metrics: "< 100ms end-to-end latency",
    },
    {
      id: "lakehouse_arch",
      title: "Modern Data Lakehouse Design",
      description: "Delta Lake / Iceberg architectures combining the reliability of data warehouses with lake scalability.",
      outcome: "Unified single source of truth for both BI reporting and ML training.",
      metrics: "60% cloud compute cost savings",
    },
    {
      id: "data_governance",
      title: "Automated Data Governance & Lineage",
      description: "Automated data quality assertions (Great Expectations) and end-to-end lineage tracking.",
      outcome: "Total confidence in data correctness and regulatory compliance.",
      metrics: "99.99% pipeline uptime",
    },
  ],
  useCases: [
    {
      title: "High-Throughput IoT Telemetry Pipeline",
      description: "Ingest and process 40,000 sensor telemetry messages per second from industrial machinery.",
      impact: "Zero message loss with 90ms query response",
      image: "/images/services/data-engineering/usecase-1.webp",
    },
    {
      title: "Real-Time Financial Transaction Aggregator",
      description: "Unified CDC pipeline synchronizing 12 regional core-banking databases into a central lakehouse.",
      impact: "Replaced 6-hour batch jobs with sub-minute continuous sync",
      image: "/images/services/data-engineering/usecase-2.webp",
    },
  ],
  proof: {
    metric: "40k/s",
    label: "Ingestion Rate",
    description: "Distributed streaming pipeline running continuous ingestion with sub-second analytical querying.",
    client: "Industrial IoT Infrastructure",
  },
};

/* ─────────────────────────────────────────────────────────────────────────────
   Registry of all services
───────────────────────────────────────────────────────────────────────────── */
export const ALL_SERVICES: ServiceConfig[] = [
  chatbotService,
  llmService,
  aiAutomationService,
  workflowService,
  dataAnalysisService,
  softwareService,
  consultationService,
  blockchainService,
  dataEngineeringService,
];

export function getServiceBySlug(slug: string): ServiceConfig | undefined {
  const normalized = slug.toLowerCase().trim();
  return ALL_SERVICES.find(
    (s) => s.slug === normalized || s.key === normalized || s.aliases?.includes(normalized)
  );
}
