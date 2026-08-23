# ADRIG Service Pages — Problem Section Visual & Image Specification
**Version:** 1.0 (Production Reference)  
**Target Resolution:** 1600 × 1000 px (16:10) / 1200 × 800 px (4:3)  
**UI Container Context:** 7-Column Right Stage in `ProblemStory.tsx` (Desktop Viewport max-h: 760px, min-h: 580px)

---

## 1. Global Visual & Architectural Guidelines

### 1.1 UI Canvas & Spatial Budget
- **Screen Occupancy:** 3–4 dominant components must occupy **90% of the active visual frame**. No tiny scattered widgets or unreadable micro-text.
- **Background:** Crisp white `#FFFFFF` or ultra-light cool canvas `#F7F9FC` with optional 48px blueprint grid (`rgba(20,99,255,0.035)`).
- **Elevation & Borders:** 1px hairline border `#D9E2EE` or `#C9D9F4`, 24px border radius, soft ambient shadow `0 24px 60px -12px rgba(7, 26, 51, 0.08)`.
- **Typography:** Inter (Body/Data) and Poppins/Inter (Headings/Numbers). Mixed sentence case for headings, uppercase reserved for short 2-word pill badges.
- **Zero Company Names:** No proprietary or fictional client names. All labels describe functional components (e.g., `Vector Router`, `Audit Gate`, `State Trie`).

### 1.2 Color Hierarchy
| Role | Color Hex | Usage |
| :--- | :--- | :--- |
| **Primary Structural** | `#071A33` (Navy 950) | Main container cards, active headers, bold values |
| **Active Highlight** | `#1463FF` / `#0E5CEE` (Electric Blue) | Verified nodes, active pipelines, primary metric callouts |
| **Supporting Surface** | `#F4F8FF` / `#EAF2FF` (Blue 050/100) | Card fills, node badges, data chips |
| **Neutral / Hairline** | `#D9E2EE` / `#6C7A90` | Structural connection lines, muted axis labels |
| **Friction / Warning** | `#E11D48` / `#F59E0B` (Subtle) | Used ONLY in Step 1/Step 2 to represent unverified or bottlenecked states |

---

## 2. Service-by-Service Image Specifications

---

### Service 01: Generative AI & LLM Solutions (`/services/generative-ai-solutions`)
*Problem Focus: Generic public models lack enterprise security, domain grounding, and cause hallucination risks.*

```
+---------------------------------------------------------------------------------------+
|  STEP 01: Hallucination Risk      STEP 02: Sensitive Data Leakage  STEP 03: Governed VPC Hub  |
|  [Unverified Output: 42% Error]   [Unsafe API Outflow Blocked]     [98.4% Domain Precision]   |
+---------------------------------------------------------------------------------------+
```

#### Image 1.1: Unanchored Public Model Output (Friction)
- **Problem Context:** Step 01 — *Hallucination risks on mission-critical workflows.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Main Card:** Large prompt-response window with an highlighted warning banner: `Confidence Score: 41.2% (Unverified Source)`.
  2. **Unanchored Source Chip:** Muted red/slate pill showing `No Citation Index Found`.
  3. **Drift Telemetry Dial:** Dial widget showing factual drift score `42% Variance`.
  4. **Blocked State Badge:** Pill label `Execution Halted — Unverified Rule Match`.
- **Highlighted Result Number:** `41.2%` (Low Confidence Indicator).
- **Style Benchmark:** Linear/Vercel error-state card, soft matte red-slate border, Inter medium typography.

#### Image 1.2: Unregulated Third-Party API Leakage (Escalation)
- **Problem Context:** Step 02 — *Sensitive data exposure and compliance risk.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Central Transmission Node:** Graphic diagram showing client payload attempting to route to public endpoints.
  2. **Security Intercept Shield:** Red-bordered modal card displaying `Data Breach Intercept: PII & Financial Records Detected`.
  3. **Egress Monitor Card:** Metric widget showing `3,420 Unencrypted Requests Blocked / hr`.
- **Highlighted Result Number:** `3,420` (Blocked Transmissions).
- **Style Benchmark:** Raycast security alert modal, cool grey backdrop, high-contrast typography.

#### Image 1.3: Sovereign Air-Gapped LLM Engine (Resolved Solution)
- **Problem Context:** Step 03 — *Sovereign enterprise intelligence with deterministic verification.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Private VPC Cluster Container:** Deep navy `#071A33` card with glowing electric-blue perimeter `#1463FF`.
  2. **Deterministic Verification Gate:** High-contrast pill showing `100% Grounded Citations (Vector ID #8491)`.
  3. **Core Performance Metric:** Massive bold callout: `98.4%` `Domain Precision`.
  4. **Latency Indicator:** Real-time badge: `< 0.9s Inference Latency`.
- **Highlighted Result Number:** `98.4%` (Domain Precision) and `< 0.9s` (Response Time).
- **Style Benchmark:** Stripe/Framer Site of the Year architecture node, vibrant blue glow on matte dark surface.

---

### Service 02: AI Automation (`/services/ai-automation`)
*Problem Focus: Manual document transcription bottlenecks operational throughput as transaction volumes scale.*

#### Image 2.1: Manual Document Avalanche (Friction)
- **Problem Context:** Step 01 — *Unstructured document avalanche & manual transcription.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Document Queue Card:** Multi-layer card showing a stack of 5,000+ pending PDFs/Invoices with red pending badges.
  2. **Backlog Latency Card:** Large metric widget showing `Backlog Delay: 6.4 Business Days`.
  3. **Human Review Bottleneck:** Status row: `Manual Extraction Rate: 14 documents / hr`.
- **Highlighted Result Number:** `6.4 Days` (Processing Latency).
- **Style Benchmark:** Clean Dribbble SaaS dashboard, elevated layered paper cards, clear red-to-slate warnings.

#### Image 2.2: Linear Headcount Bottleneck (Escalation)
- **Problem Context:** Step 02 — *Scaling operations requires hiring unsustainable clerical headcount.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Operational Cost Curve Card:** Chart showing exponential salary/clerical cost vs flat transaction capacity.
  2. **Error Rate Gauge:** Prominent dial displaying `Human Input Error Rate: 8.2%`.
  3. **Unit Economics Card:** Metric box highlighting `Cost per Document: $18.50`.
- **Highlighted Result Number:** `$18.50` (Manual Unit Cost).
- **Style Benchmark:** Ramp/Brex financial telemetry card, clean geometric grid lines.

#### Image 2.3: Autonomous Multi-Agent Swarm (Resolved Solution)
- **Problem Context:** Step 03 — *Agent swarms parse, validate, and execute with human-in-the-loop oversight.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Triple Agent Execution Hub:** 3 interconnected cards (`Vision Extractor`, `Policy Validator`, `ERP Committer`) linked by electric-blue paths.
  2. **High-Velocity Throughput Badge:** Massive bold callout: `10x` `Throughput Multiplier`.
  3. **Accuracy Indicator:** Pill badge: `99.2% OCR Extraction Accuracy`.
  4. **Touchless Commit Metric:** Live counter: `94.6% Touchless Automation`.
- **Highlighted Result Number:** `94.6%` (Touchless Rate) and `10x` (Multiplier).
- **Style Benchmark:** Minimalist Apple/Linear workflow nodes, electric blue active glow, crisp white surfaces.

---

### Service 03: Workflow Automation (`/services/workflow-automation`)
*Problem Focus: Disconnected tools cause silent handoff failures and require manual CSV reconciliations.*

#### Image 3.1: Silent Handoff & Synchronization Drift (Friction)
- **Problem Context:** Step 01 — *Updates in CRM/Inventory fail to reach dispatch and accounting.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Disconnected System Nodes:** Two isolated cards (`CRM Database` and `Core Inventory`) with a broken severed pipeline link.
  2. **Data Drift Warning:** High-contrast alert card: `State Discrepancy: 1,420 Unsynced Records`.
  3. **Lag Counter:** Metric tag: `48hr Synchronization Delay`.
- **Highlighted Result Number:** `1,420` (Desynchronized Entities).
- **Style Benchmark:** Modern minimal Motion UI system status card, slate borders with amber accent lines.

#### Image 3.2: Manual Spreadsheet Reconciliation (Escalation)
- **Problem Context:** Step 02 — *Teams export CSVs daily to balance conflicting databases by hand.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **CSV Export Table:** Clean elevated spreadsheet card showing conflicting row values highlighted in amber.
  2. **Wasted Hours Metric:** Prominent widget: `28 Hours / Week Spent on Manual CSV Balancing`.
  3. **Conflict Flag Badge:** Status chip: `14 Column Schema Mismatches Detected`.
- **Highlighted Result Number:** `28h` (Weekly Lost Operational Time).
- **Style Benchmark:** Notion/Linear audit log widget, crisp mono typography, elegant tabular layout.

#### Image 3.3: Synchronized Real-Time Event Bus (Resolved Solution)
- **Problem Context:** Step 03 — *Every state change broadcasts through an observable event pipeline in real time.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Central Kafka Event Broker:** Deep navy card with animated pulse indicators broadcasting to 4 connected API endpoints.
  2. **Latency Metric Callout:** Huge bold typography: `< 50ms` `End-to-End Propagation`.
  3. **Delivery SLA Badge:** Green/Blue pill: `99.99% Guaranteed Message Delivery`.
  4. **Delay Reduction Result:** Live telemetry badge: `42% Operational Delay Reduction`.
- **Highlighted Result Number:** `< 50ms` (Propagation Speed) and `42%` (Delay Reduction).
- **Style Benchmark:** Vercel/Stripe infrastructure diagrams, glowing vector paths on cool grey background.

---

### Service 04: Data Analysis & Predictive Analytics (`/services/predictive-analytics`)
*Problem Focus: Stale batch reporting and undetected equipment anomalies lead to catastrophic downtime.*

#### Image 4.1: Stale Retrospective Batch Reports (Friction)
- **Problem Context:** Step 01 — *Nightly batch scripts finish hours late, providing stale backwards-looking data.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Delayed Batch Card:** Timeline card showing `Batch Job #9021 Finished at 08:30 AM (7h Delay)`.
  2. **Stale Data Warning:** Large banner: `Data Freshness: 18.5 Hours Old`.
  3. **Missed Opportunity Metric:** KPI box: `14% Lost Yield from Delayed Market Pricing`.
- **Highlighted Result Number:** `18.5h` (Data Staleness Metric).
- **Style Benchmark:** Clean modern telemetry card, minimal bar chart showing batch processing lag.

#### Image 4.2: Undetected Equipment Anomaly (Escalation)
- **Problem Context:** Step 02 — *Mechanical anomalies manifest without alerting operators until failure.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Vibration Sensor Trend Card:** Waveform line chart showing subtle abnormal amplitude spike entering critical zone.
  2. **Critical Downtime Callout:** Prominent card: `Unplanned Stoppage: $120,000 / hr Revenue Loss`.
  3. **Warning Pill:** Tag: `Threshold Exceeded: Bearing Temperature +38°C`.
- **Highlighted Result Number:** `$120k/h` (Downtime Cost Impact).
- **Style Benchmark:** Grafana/Datadog executive dashboard simplified into 3 high-impact luxury UI cards.

#### Image 4.3: Real-Time Predictive Lakehouse Foresight (Resolved Solution)
- **Problem Context:** Step 03 — *Streaming pipelines calculate live anomaly risk scores and prevent failure.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Predictive Forecast Curve:** Clean blue gradient area chart forecasting maintenance requirements 3 days out.
  2. **Lead Time Metric Callout:** Massive editorial headline: `72h` `Predictive Failure Lead Time`.
  3. **Model Accuracy Badge:** Pill tag: `96.8% Anomaly Forecast Precision`.
  4. **Sub-second Query Indicator:** Speed badge: `< 10ms Lakehouse Query Speed`.
- **Highlighted Result Number:** `72h` (Advance Notice) and `96.8%` (Forecast Precision).
- **Style Benchmark:** Apple Health/Linear analytics aesthetics, electric blue glow on deep navy surface.

---

### Service 05: Artificial Intelligence & Machine Learning (`/services/ai-ml-development`)
*Problem Focus: 85% of AI POCs fail in production due to lack of upfront architectural rigor and feasibility modeling.*

#### Image 5.1: Hype-Driven Unanchored Prototype (Friction)
- **Problem Context:** Step 01 — *Projects build without validating data quality or latency constraints.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Fragile Notebook Sandbox Card:** Python sandbox widget displaying `Model Accuracy in Lab: 91% | Production: 54%`.
  2. **Latency Failure Alert:** Warning card: `Inference Timeout: 8.4s (Exceeds SLA by 7.2s)`.
  3. **Unfeasible Architecture Badge:** Pill tag: `GPU Cost Exceeds Annual Tooling Budget by 340%`.
- **Highlighted Result Number:** `8.4s` (Latency SLA Violation).
- **Style Benchmark:** Minimalist code/benchmarking interface, slate-grey card with red warning tags.

#### Image 5.2: Costly Production Dead-End & Refactor (Escalation)
- **Problem Context:** Step 02 — *Prototypes collapse under real concurrency, security, and legacy ERP payloads.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Pipeline Collapse Card:** Architecture diagram showing 5 failed microservices with `504 Gateway Timeouts`.
  2. **Wasted Capital Metric:** Bold callout widget: `$340k Lost in Premature Cloud Compute & Licences`.
  3. **Rewrite Estimate Badge:** Status box: `Estimated Refactor Delay: 9 Months`.
- **Highlighted Result Number:** `$340k` (Wasted Spend).
- **Style Benchmark:** Dribbble cloud architecture failure audit card, high-contrast monetary callouts.

#### Image 5.3: Validated Enterprise Architectural Blueprint (Resolved Solution)
- **Problem Context:** Step 03 — *De-risked blueprints, risk registers, and phased milestone roadmaps.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Phased Milestone Roadmap:** Elegant 4-stage delivery timeline (`Audit` → `Benchmarking` → `VPC Engine` → `Deployment`).
  2. **Guaranteed Execution Metric:** Large typography highlight: `100%` `Production-Ready Specifications`.
  3. **Budget Savings Callout:** Verified outcome pill: `$340k Tooling Budget Saved`.
  4. **Timeline Guarantee:** Badge: `6-Week Ship Cadence per Milestone`.
- **Highlighted Result Number:** `100%` (Specification Accuracy) and `$340k` (Saved Budget).
- **Style Benchmark:** High-end architectural wireframe with electric blue connectors, Inter 600 typography.

---

### Service 06: Blockchain & Smart Contracts (`/services/blockchain`)
*Problem Focus: Multi-party agreements lack verifiable provenance, creating prolonged reconciliation disputes.*

#### Image 6.1: Disputed Reconciliation Ledgers (Friction)
- **Problem Context:** Step 01 — *Counterparties maintain conflicting records, causing settlement freezes.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Conflicting Ledgers Card:** Dual-split card showing `Carrier Ledger: 1,200 Units Delivered` vs `Buyer Ledger: 1,140 Units Received`.
  2. **Settlement Freeze Callout:** High-contrast modal: `Escrow Funds Frozen: $480,000 Pending Manual Audit`.
  3. **Resolution Delay Metric:** Tag: `Average Dispute Cycle: 28 Days`.
- **Highlighted Result Number:** `28 Days` (Settlement Delay).
- **Style Benchmark:** Modern fintech ledger conflict screen, subtle amber-red highlight on conflicting data.

#### Image 6.2: Fragile Centralized Intermediary Risk (Escalation)
- **Problem Context:** Step 02 — *Third-party clearing houses charge high fees and introduce single points of failure.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Intermediary Fee Siphon Card:** Diagram showing 4.5% clearing fees extracted per transaction.
  2. **Downtime Vulnerability Box:** Status alert: `Clearing Gateway Outage: 14h Total Freeze`.
  3. **Overhead Calculation KPI:** Metric: `$85,000 Annual Intermediary Fees Paid`.
- **Highlighted Result Number:** `4.5%` (Extracted Intermediary Fee).
- **Style Benchmark:** Minimalist crypto/enterprise banking card, clean slate borders.

#### Image 6.3: Cryptographic Smart Contract Consensus (Resolved Solution)
- **Problem Context:** Step 03 — *Deterministic smart contracts execute instantaneous atomic settlement.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Immutable State Commit Hub:** Navy card `#071A33` with cryptographic hash verification badge `#0x8f2a...`.
  2. **Instant Settlement Metric:** Massive bold callout: `< 1s` `Cryptographic Finality`.
  3. **Dispute Elimination Metric:** Green/Blue pill: `100% Audit Integrity & Zero Counterparty Disputes`.
  4. **Multi-Party Consensus Badge:** Tag: `4-of-4 Consortium Nodes Signed`.
- **Highlighted Result Number:** `< 1s` (Finality Speed) and `100%` (Audit Integrity).
- **Style Benchmark:** Polygon Supernet / Hyperledger enterprise dashboard, electric blue consensus nodes.

---

### Service 07: Data Engineering & Lakehouses (`/services/data-engineering`)
*Problem Focus: Fragmented ETL pipelines break silently under enterprise ingestion volume, inflating compute costs.*

#### Image 7.1: Silent Schema Mutation & Broken ETL (Friction)
- **Problem Context:** Step 01 — *Schema mutations break overnight ETL runs without alerting data teams.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Pipeline Severance Card:** Diagram showing broken Spark stream with `Fatal Schema Drift: Column 'timestamp_utc' Missing`.
  2. **Silent Failure Alert:** Warning card: `ETL Job Terminated Silently 4.2 Hours Ago`.
  3. **Downstream Impact Metric:** Tag: `18 Executive Dashboards Displaying Corrupted Data`.
- **Highlighted Result Number:** `18 Dashboards` (Downstream Impact).
- **Style Benchmark:** Datadog pipeline monitor card, dark slate container with high-contrast red error trace.

#### Image 7.2: Unoptimized Compute & Query Cost Explosion (Escalation)
- **Problem Context:** Step 02 — *Unpartitioned full-table scans inflate cloud data warehouse invoices exponentially.*
- **Core Visual Layout (3 Components, 90% area):**
  1. **Cloud Invoice Growth Chart:** Area graph showing cloud compute spending spiking by 240% in 90 days.
  2. **Full-Table Scan Alert:** KPI widget: `Unindexed Scan: 4.8 TB Scanned for a 12-Row Query`.
  3. **Budget Overflow Card:** Warning tag: `Monthly Cloud Warehouse Overrun: +$42,000`.
- **Highlighted Result Number:** `+$42k` (Monthly Cost Inefficiency).
- **Style Benchmark:** Snowflake/AWS cost management card, bold typography, clean geometric grid.

#### Image 7.3: High-Throughput Streaming Lakehouse (Resolved Solution)
- **Problem Context:** Step 03 — *Zero-copy columnar storage and automated schema governance ensure 99.99% reliability.*
- **Core Visual Layout (4 Components, 90% area):**
  1. **Distributed Lakehouse Pipeline Hub:** High-speed Kafka-to-Iceberg stream with live throughput telemetry.
  2. **Ingestion Speed Callout:** Massive bold headline: `40k/s` `Continuous Sensor Ingestion Rate`.
  3. **Compute Efficiency Metric:** Pill badge: `60% Cloud Compute Cost Reduction`.
  4. **Pipeline SLA Guarantee:** Tag: `99.99% Uptime with Sub-100ms Latency`.
- **Highlighted Result Number:** `40k/s` (Ingestion Throughput) and `60%` (Cost Savings).
- **Style Benchmark:** ClickHouse/Apache Iceberg infrastructure dashboard, vibrant electric blue metrics on deep navy.

---

## 3. Summary Reference Table

| Service Page | Image 01 (Friction) | Image 02 (Escalation) | Image 03 (Resolved Solution) |
| :--- | :--- | :--- | :--- |
| **Generative AI** | Prompt Hallucination (`41.2% Conf`) | Data Leakage Shield (`3,420 Blocked`) | Sovereign VPC Hub (`98.4% Precision`, `< 0.9s`) |
| **AI Automation** | Document Backlog (`6.4 Days Delay`) | Headcount Bottleneck (`$18.50 / doc`) | Autonomous Swarm (`94.6% Touchless`, `10x`) |
| **Workflow Auto** | Handoff Drift (`1,420 Unsynced`) | CSV Reconciliation (`28h / week`) | Kafka Event Bus (`< 50ms`, `42% Delay Cut`) |
| **Predictive Analytics** | Stale Batch (`18.5h Old Data`) | Anomaly Failure (`$120k/hr Loss`) | Predictive Foresight (`72h Lead`, `96.8% Acc`) |
| **AI Consultation** | Hype POC (`8.4s Latency Failure`) | Capital Waste (`$340k Lost Spend`) | Architectural Plan (`100% Specs`, `$340k Saved`) |
| **Blockchain** | Ledger Dispute (`28-Day Freeze`) | Intermediary Fee (`4.5% Siphon`) | Smart Contracts (`< 1s Finality`, `100% Trust`) |
| **Data Engineering** | Broken ETL (`18 Broken Dashboards`)| Cost Explosion (`+$42k Overrun`) | Streaming Lakehouse (`40k/s Ingest`, `60% Cut`) |
