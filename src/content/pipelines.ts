import type { BrandKey } from "@/components/ds/brands";
import type { PipelineVisual } from "@/components/ds/pipeline-visuals";
import type { ServiceKey } from "./services";

/*
 * "How it works" pipelines for every service page.
 * Each stage says in plain words what happens, what goes in and what comes
 * out, which real tools do the work, and shows one worked example. Example
 * values (scores, names, times) illustrate the mechanism; they are not results.
 */

export type PipelineStage = {
  id: string;
  label: string;
  what: string;
  input: string;
  output: string;
  tools?: BrandKey[];
  visual: PipelineVisual;
};

export type Pipeline = { title: string; lead: string; stages: PipelineStage[] };

export const PIPELINES: Record<ServiceKey, Pipeline> = {
  /* ── Chatbot ─────────────────────────────────────────────────────────── */
  chatbot: {
    title: "From a customer's question to an answer you can verify.",
    lead: "Follow one real question through the system: where it comes in, how it is understood, where the answer is found and how it is checked before it is sent.",
    stages: [
      {
        id: "ask",
        label: "Question arrives",
        what: "A customer asks on WhatsApp, your website chat or Slack. Every channel feeds the same assistant.",
        input: "A message in any channel",
        output: "One conversation, with history",
        tools: ["whatsapp", "slack", "intercom"],
        visual: { title: "Incoming message", kind: "message", channel: "whatsapp", from: "Customer", time: "10:42", text: "Hi, can I still return the jacket I bought 40 days ago?" },
      },
      {
        id: "understand",
        label: "Understand it",
        what: "The assistant works out what the customer wants and picks out the details that matter for the answer.",
        input: "The raw message",
        output: "Intent and key details",
        tools: ["openai", "langchain"],
        visual: {
          title: "What the assistant picks out",
          kind: "tagged",
          text: "Hi, can I still return the jacket I bought 40 days ago?",
          tags: [
            { text: "return", label: "Request" },
            { text: "jacket", label: "Product" },
            { text: "40 days ago", label: "Bought" },
          ],
          intent: "Return request",
        },
      },
      {
        id: "search",
        label: "Find the policy",
        what: "It searches your own documents for the passages that answer this question, ranked by how closely they match.",
        input: "Intent and details",
        output: "The most relevant passages",
        tools: ["postgres", "confluence", "notion"],
        visual: {
          title: "Passages found in your documents",
          kind: "ranked",
          query: "return jacket after 40 days",
          cutoff: 0.7,
          items: [
            { label: "Returns policy, section 2", ref: "pdf", score: 0.91 },
            { label: "Exchanges and store credit", ref: "confluence", score: 0.84 },
            { label: "Shipping times", ref: "notion", score: 0.38 },
          ],
        },
      },
      {
        id: "check",
        label: "Check the answer",
        what: "The draft reply is checked before it is sent: every statement must come from a source, and anything uncertain goes to a person.",
        input: "A draft reply",
        output: "An approved reply or a handover",
        visual: {
          title: "Checks on the draft reply",
          kind: "checks",
          items: [
            { label: "Every statement is backed by a passage", state: "pass" },
            { label: "No personal data from other customers", state: "pass" },
            { label: "Matches the current returns policy", state: "pass" },
            { label: "Customer asked for a person", state: "miss", note: "not needed" },
          ],
          footer: "If any check fails, the chat is handed to your support team with the context attached.",
        },
      },
      {
        id: "reply",
        label: "Reply with sources",
        what: "The customer gets a clear answer, and your team can see exactly which documents it came from.",
        input: "The approved reply",
        output: "An answer with citations",
        visual: {
          title: "Reply sent to the customer",
          kind: "answer",
          question: "Can I still return the jacket I bought 40 days ago?",
          text: "Returns are accepted within 30 days, so a refund isn't possible now. You can still exchange it for store credit, and I can start that for you.",
          sources: ["Returns policy, section 2", "Exchanges and store credit"],
        },
      },
    ],
  },

  /* ── Generative AI & LLM ─────────────────────────────────────────────── */
  llm: {
    title: "From your documents to a private model your systems can use.",
    lead: "How a general model becomes one that knows your terms and formats, is tested on your own work, and runs inside your environment.",
    stages: [
      {
        id: "prepare",
        label: "Prepare your data",
        what: "Contracts, reports and manuals are cleaned, duplicates removed and personal details masked before any training.",
        input: "Your documents",
        output: "A clean, safe training set",
        tools: ["python", "drive"],
        visual: {
          title: "A contract after masking",
          kind: "redact",
          doc: "Supplier agreement.pdf",
          lines: [
            ["This agreement is between ", { r: "Arun Kumar" }, " (Supplier) and the Company."],
            ["Payment is due within 45 days of invoice to account ", { r: "50100234567" }, "."],
            ["Either party may end this agreement with 60 days' written notice."],
          ],
          footer: "Names and account numbers masked",
        },
      },
      {
        id: "tune",
        label: "Teach the model",
        what: "An open model is trained further on examples of your real tasks. With LoRA, only a small add-on is trained, so it is fast and the base model stays intact.",
        input: "Clean examples",
        output: "A model adapted to your work",
        tools: ["meta", "huggingface", "pytorch"],
        visual: {
          title: "One training example",
          kind: "pair",
          input: "Find the termination terms in this supplier agreement.",
          output: ["notice_period: 60 days", "who_can_end: either party", "form: written notice"],
        },
      },
      {
        id: "test",
        label: "Test before release",
        what: "The adapted model answers a fixed set of your real questions next to the original. It only ships if it does better on your work.",
        input: "The adapted model",
        output: "A release decision",
        visual: {
          title: "Same questions, both models",
          kind: "compare",
          columns: ["Original", "Adapted"],
          rows: [
            { label: "Finds the termination clause", cells: ["flag", "pass"] },
            { label: "Uses your contract terms", cells: ["miss", "pass"] },
            { label: "Returns the exact JSON format", cells: ["miss", "pass"] },
            { label: "Refuses questions outside scope", cells: ["pass", "pass"] },
          ],
        },
      },
      {
        id: "serve",
        label: "Run it privately",
        what: "The model runs on GPU servers inside your own cloud with vLLM, so your data never goes to a public AI service.",
        input: "The approved model",
        output: "A private model server",
        tools: ["vllm", "kubernetes", "aws"],
        visual: {
          title: "Where the model runs",
          kind: "layers",
          items: [
            { label: "Your cloud account", detail: "your network", ref: "aws" },
            { label: "Kubernetes cluster", detail: "scales with load", ref: "kubernetes" },
            { label: "vLLM server", detail: "GPU inference", ref: "vllm" },
            { label: "Your adapted model", detail: "private" },
          ],
        },
      },
      {
        id: "api",
        label: "Connect your apps",
        what: "Your apps call the model through a secure API, and each team only gets the access it is allowed.",
        input: "A request from your app",
        output: "A structured answer",
        tools: ["fastapi", "python"],
        visual: {
          title: "A request from your app",
          kind: "request",
          method: "POST",
          path: "/v1/contracts/extract",
          lines: ["Authorization: Bearer ••••••", "", '{ "document": "supplier-agreement.pdf",', '  "fields": ["termination", "payment_terms"] }'],
          status: "200 OK",
          response: ['{ "termination": { "notice_period": "60 days" },', '  "payment_terms": "45 days from invoice" }'],
        },
      },
    ],
  },

  /* ── AI Automation ───────────────────────────────────────────────────── */
  "ai-automation": {
    title: "From a client's email to every app updated, without re-typing.",
    lead: "One everyday request, followed from the inbox to the CRM, calendar and reply, with a person in the loop only when it matters.",
    stages: [
      {
        id: "trigger",
        label: "Request comes in",
        what: "An email lands, a call ends or a form is submitted. The automation starts on its own.",
        input: "Email, call notes or a form",
        output: "A new task to handle",
        tools: ["gmail", "whatsapp"],
        visual: { title: "Email from a client", kind: "message", channel: "gmail", from: "Client", time: "09:15", text: "Hi, can we move Thursday's demo to Monday at 11? Please also add our finance lead to the invite." },
      },
      {
        id: "extract",
        label: "Pick out the details",
        what: "AI reads the message and pulls out what needs to change, for whom and when.",
        input: "The email text",
        output: "Clear, structured details",
        tools: ["openai"],
        visual: {
          title: "Details pulled from the email",
          kind: "fields",
          doc: "email",
          docLabel: "Client email",
          fields: [
            { k: "Request", v: "Reschedule demo" },
            { k: "From", v: "Thursday" },
            { k: "To", v: "Monday, 11:00" },
            { k: "Add attendee", v: "Finance lead (no email given)", flag: true },
          ],
        },
      },
      {
        id: "rules",
        label: "Check your rules",
        what: "Each change is checked against how your team works: the slot is free, the contact exists and nothing is done twice.",
        input: "Structured details",
        output: "Safe changes, or a question",
        tools: ["hubspot", "gcal"],
        visual: {
          title: "Checks before anything changes",
          kind: "checks",
          items: [
            { label: "Monday 11:00 is free in the calendar", state: "pass" },
            { label: "Client found in HubSpot", state: "pass" },
            { label: "Not already rescheduled", state: "pass" },
            { label: "Finance lead not in the CRM", state: "flag", note: "needs a person" },
          ],
        },
      },
      {
        id: "review",
        label: "Ask when unsure",
        what: "Anything unusual goes to the right person as a one-click decision, instead of the system guessing.",
        input: "A flagged change",
        output: "Approved or corrected",
        tools: ["slack"],
        visual: {
          title: "Approval sent on Slack",
          kind: "approval",
          persona: "ops-manager",
          question: "Add the client's finance lead to the demo?",
          detail: "Their email isn't in the CRM. Reply-all to the client and ask for it?",
          actions: ["Yes, ask the client", "Skip"],
        },
      },
      {
        id: "act",
        label: "Update every app",
        what: "The CRM, calendar and tracking sheet are updated together, and the client gets a confirmation.",
        input: "Approved changes",
        output: "Updated records and a reply",
        tools: ["hubspot", "gcal", "sheets", "gmail"],
        visual: {
          title: "What the automation did",
          kind: "log",
          lines: [
            { t: "09:16", ref: "gcal", text: "Demo moved to Monday 11:00", tone: "ok" },
            { t: "09:16", ref: "hubspot", text: "Deal activity updated", tone: "ok" },
            { t: "09:16", ref: "sheets", text: "Pipeline tracker row updated", tone: "ok" },
            { t: "09:17", ref: "gmail", text: "Confirmation sent, finance lead's email requested", tone: "ok" },
          ],
          footer: "No one re-typed anything. Every step is logged.",
        },
      },
    ],
  },

  /* ── Workflow Automation ─────────────────────────────────────────────── */
  workflow: {
    title: "From one business event to every system updated, with a record of each step.",
    lead: "Follow a single online order as it moves through your stock, accounts and CRM, with each step logged and safe to retry.",
    stages: [
      {
        id: "event",
        label: "Event happens",
        what: "A new order, a low-stock alert or a form submission sends a webhook, which starts the workflow.",
        input: "A webhook from your app",
        output: "A workflow run",
        tools: ["shopify", "stripe"],
        visual: {
          title: "Webhook from your store",
          kind: "request",
          from: "shopify",
          method: "POST",
          path: "/hooks/orders/create",
          lines: ['{ "order_id": 10482,', '  "customer_email": "buyer@example.com",', '  "total_price": "2499.00",', '  "items": [{ "sku": "TS-BLK-M", "qty": 2 }] }'],
        },
      },
      {
        id: "route",
        label: "Check and route",
        what: "The event is validated, duplicates are dropped and it is sent to the right workflow.",
        input: "Incoming events",
        output: "Clean, unique events",
        visual: {
          title: "Events in the last minute",
          kind: "table",
          columns: ["Event", "Order"],
          rows: [
            { cells: ["orders/create", "#10482"], note: "routed" },
            { cells: ["orders/create", "#10482"], tone: "drop", note: "duplicate" },
            { cells: ["orders/paid", "#10479"], note: "routed" },
            { cells: ["orders/create", "—"], tone: "warn", note: "missing ID" },
          ],
        },
      },
      {
        id: "translate",
        label: "Translate fields",
        what: "Each app names and formats data differently. Fields are renamed and converted so every system gets data it understands.",
        input: "Store format",
        output: "Accounting and CRM format",
        tools: ["shopify", "quickbooks"],
        visual: {
          title: "Store fields to accounting fields",
          kind: "mapping",
          from: "shopify",
          to: "quickbooks",
          rows: [
            { a: "customer_email", b: "Customer.Email" },
            { a: 'total_price "2499.00"', b: "Amount 2499.00" },
            { a: "created_at (UTC)", b: "TxnDate (IST)" },
            { a: "items[].sku", b: "Line.ItemRef" },
          ],
        },
      },
      {
        id: "write",
        label: "Update your systems",
        what: "Stock, invoice and customer records are written together. If one write fails, the run is retried instead of leaving systems out of sync.",
        input: "Translated records",
        output: "Systems in sync",
        tools: ["zoho", "quickbooks", "hubspot"],
        visual: {
          title: "Writes for order #10482",
          kind: "log",
          lines: [
            { ref: "zoho", text: "Stock for TS-BLK-M reduced by 2", tone: "ok" },
            { ref: "quickbooks", text: "Invoice created", tone: "ok" },
            { ref: "hubspot", text: "Contact updated, deal marked won", tone: "ok" },
          ],
          footer: "All three succeeded, so the run is marked complete.",
        },
      },
      {
        id: "record",
        label: "Keep a record",
        what: "Every run is logged with what came in and what changed, so any step can be traced and safely re-run.",
        input: "The finished run",
        output: "An audit trail",
        tools: ["postgres", "grafana"],
        visual: {
          title: "Run history",
          kind: "log",
          lines: [
            { t: "14:02:11", text: "Run 8841 · order #10482 · 3 of 3 steps", tone: "ok" },
            { t: "14:01:47", text: "Run 8840 · order #10479 · 3 of 3 steps", tone: "ok" },
            { t: "13:58:30", text: "Run 8839 · invoice timed out, retried", tone: "warn" },
            { t: "13:58:41", text: "Run 8839 · retry succeeded", tone: "ok" },
          ],
        },
      },
    ],
  },

  /* ── Data Intelligence & Analytics ───────────────────────────────────── */
  "data-analysis": {
    title: "From live operational data to a warning someone can act on.",
    lead: "How readings from machines and transactions become a forecast, and how a forecast becomes a clear alert before something breaks.",
    stages: [
      {
        id: "collect",
        label: "Collect signals",
        what: "Sensor readings, machine logs and transactions are collected continuously, as they happen.",
        input: "Sensors, logs and sales",
        output: "Live data streams",
        tools: ["kafka", "aws"],
        visual: {
          title: "Live signals from one pump",
          kind: "signals",
          items: [
            { label: "Temperature", unit: "°C, every 10 s", seed: 0.4 },
            { label: "Vibration", unit: "mm/s, every 10 s", seed: 2.1, alert: true },
            { label: "Flow rate", unit: "L/min, every 10 s", seed: 4.2 },
          ],
        },
      },
      {
        id: "clean",
        label: "Clean in real time",
        what: "Faulty readings are removed, gaps are filled and values are averaged per minute before anything is stored.",
        input: "Raw readings",
        output: "Clean, aligned readings",
        tools: ["flink", "kafka"],
        visual: {
          title: "Raw readings, cleaned",
          kind: "table",
          columns: ["Time", "Vibration"],
          rows: [
            { cells: ["10:41:00", "4.1"], note: "kept" },
            { cells: ["10:41:10", "-999"], tone: "drop", note: "sensor error" },
            { cells: ["10:41:20", "4.3"], note: "kept" },
            { cells: ["10:41 avg", "4.2"], note: "stored" },
          ],
        },
      },
      {
        id: "store",
        label: "Store the history",
        what: "Months of clean history are kept in fast columnar storage, split by day so queries only read what they need.",
        input: "Clean readings",
        output: "Queryable history",
        tools: ["clickhouse", "snowflake"],
        visual: { title: "Daily partitions", kind: "calendar", label: "Pump 3 vibration history", selected: 24 },
      },
      {
        id: "predict",
        label: "Forecast and flag",
        what: "A forecasting model learns each machine's normal pattern and flags readings that move outside the expected range.",
        input: "History and live data",
        output: "A forecast and any risks",
        tools: ["python", "pytorch"],
        visual: { title: "Forecast vs. actual", kind: "series", label: "Pump 3 vibration", note: "reading outside expected range" },
      },
      {
        id: "alert",
        label: "Alert the right person",
        what: "The person responsible gets a short alert with the reason, and a maintenance task can be raised automatically.",
        input: "A flagged risk",
        output: "An alert and a work order",
        tools: ["teams", "slack", "jira"],
        visual: {
          title: "Alert on Microsoft Teams",
          kind: "message",
          channel: "teams",
          from: "Maintenance alerts",
          time: "10:46",
          text: "Pump 3 vibration has been rising for 3 hours and is now above its normal range. Inspect the bearing at the next shift change.",
          attachment: "Work order created in Jira",
        },
      },
    ],
  },

  /* ── Software Engineering ────────────────────────────────────────────── */
  software: {
    title: "What happens between a click and a saved record.",
    lead: "One request through the platform we build: from the user's browser to the database and back, fast and safe at every step.",
    stages: [
      {
        id: "edge",
        label: "Nearest server",
        what: "The request reaches the closest edge server, which secures the connection and serves cached pages instantly.",
        input: "A click in the browser",
        output: "A secure, fast connection",
        tools: ["cloudflare", "vercel"],
        visual: {
          title: "Path of one request",
          kind: "hops",
          items: [
            { label: "Your user", detail: "opens Invoices", icon: "user" },
            { label: "Edge server", detail: "nearest city, HTTPS", icon: "edge" },
            { label: "Your app", detail: "only if not cached", icon: "server" },
          ],
        },
      },
      {
        id: "interface",
        label: "Interface",
        what: "Pages are rendered on the server with Next.js and React, so they load quickly on any device and work well with search engines.",
        input: "Page request",
        output: "A ready-to-use screen",
        tools: ["nextjs", "react"],
        visual: {
          title: "The screen your user sees",
          kind: "screen",
          app: "app.yourcompany.com/invoices",
          rows: [
            { a: "INV-1042", b: "Retail order", status: "Paid" },
            { a: "INV-1043", b: "Service contract", status: "Due" },
            { a: "INV-1044", b: "Wholesale order", status: "Overdue" },
          ],
        },
      },
      {
        id: "api",
        label: "API and sign-in",
        what: "Each request is checked for a valid sign-in and the right permissions before any data is read or changed.",
        input: "Signed-in request",
        output: "Allowed data only",
        tools: ["node", "python"],
        visual: {
          title: "An API call from the screen",
          kind: "request",
          method: "GET",
          path: "/api/invoices?status=overdue",
          lines: ["Authorization: Bearer ••••••", "Role: accounts (can read invoices)"],
          status: "200 OK",
          response: ['[{ "id": "INV-1044", "status": "overdue" }]'],
        },
      },
      {
        id: "cache",
        label: "Cache",
        what: "Frequent reads are served from Redis memory instead of the database, so pages stay fast when many people use the app.",
        input: "Repeated reads",
        output: "Fast responses",
        tools: ["redis"],
        visual: {
          title: "Recent reads",
          kind: "table",
          columns: ["Request", "Source"],
          rows: [
            { cells: ["invoices?status=overdue", "Redis"], note: "from cache" },
            { cells: ["invoices/INV-1044", "Postgres"], tone: "warn", note: "first read" },
            { cells: ["invoices/INV-1044", "Redis"], note: "from cache" },
          ],
        },
      },
      {
        id: "data",
        label: "Database",
        what: "Records are saved in PostgreSQL and copied to a standby server, so nothing is lost if one server fails.",
        input: "A saved change",
        output: "Durable, backed-up data",
        tools: ["postgres", "aws"],
        visual: {
          title: "Where data is kept",
          kind: "hops",
          items: [
            { label: "Primary database", detail: "takes every write", icon: "db" },
            { label: "Standby copy", detail: "kept in sync, takes over on failure", icon: "db" },
            { label: "Daily backups", detail: "encrypted, restorable", icon: "lock" },
          ],
        },
      },
    ],
  },

  /* ── AI Consultation & Strategy ──────────────────────────────────────── */
  consultation: {
    title: "From an AI idea to a plan you can fund and deliver.",
    lead: "What we look at, test and hand over at each step, so the decision to build is based on your data and costs, not guesses.",
    stages: [
      {
        id: "audit",
        label: "Audit your data",
        what: "We check what data you have, how complete and reliable it is, and who owns it.",
        input: "Your systems and data",
        output: "A data readiness report",
        tools: ["salesforce", "excel", "postgres"],
        visual: {
          title: "Data readiness",
          kind: "scorecard",
          items: [
            { label: "Sales records", level: 3, note: "complete, 4 years" },
            { label: "Support tickets", level: 2, note: "free text, missing categories" },
            { label: "Product usage", level: 1, note: "not collected yet" },
          ],
        },
      },
      {
        id: "test",
        label: "Test what's possible",
        what: "Small prototypes test whether AI can do the job with your data, at the speed, cost and privacy level you need.",
        input: "A use case and sample data",
        output: "The option that fits",
        visual: {
          title: "Options tested on your data",
          kind: "compare",
          columns: ["Accuracy", "Cost", "Privacy"],
          rows: [
            { label: "Public AI API", cells: ["pass", "flag", "miss"] },
            { label: "Private open model", cells: ["pass", "pass", "pass"] },
            { label: "Rules and search only", cells: ["miss", "pass", "pass"] },
          ],
        },
      },
      {
        id: "design",
        label: "Design the system",
        what: "We map how it connects to your tools, where data lives and who can access what.",
        input: "The chosen option",
        output: "An architecture your team can review",
        visual: {
          title: "Proposed data path",
          kind: "flow",
          nodes: ["salesforce", "server", "meta", "slack"],
          caption: "Customer data stays on your servers. The model runs privately, and results reach the team in Slack.",
        },
      },
      {
        id: "cost",
        label: "Estimate running costs",
        what: "We forecast what the system will cost to run each month before you commit, so there are no surprise cloud bills.",
        input: "The architecture",
        output: "A monthly cost forecast",
        tools: ["aws"],
        visual: {
          title: "Where the monthly cost goes",
          kind: "split",
          items: [
            { label: "GPU and model hosting", share: 52 },
            { label: "App servers", share: 22 },
            { label: "Storage and backups", share: 16 },
            { label: "Monitoring", share: 10 },
          ],
          note: "Your report has real figures for your usage. This shows the shape only.",
        },
      },
      {
        id: "roadmap",
        label: "Plan delivery",
        what: "You get a phased plan with milestones, owners and the risks to watch, ready to hand to any build team.",
        input: "All findings",
        output: "A delivery roadmap",
        visual: {
          title: "Delivery roadmap",
          kind: "roadmap",
          cols: ["Month 1", "Month 2", "Month 3", "Month 4"],
          rows: [
            { label: "Data clean-up", start: 0, span: 1 },
            { label: "Pilot build", start: 1, span: 2 },
            { label: "Team rollout", start: 2, span: 2 },
            { label: "Monitoring", start: 3, span: 1 },
          ],
        },
      },
    ],
  },

  /* ── Blockchain ──────────────────────────────────────────────────────── */
  blockchain: {
    title: "From a business event to a record no one can quietly change.",
    lead: "Follow one shipment handover as it is signed, checked, run through the contract, agreed by the network and made searchable.",
    stages: [
      {
        id: "sign",
        label: "Sign the event",
        what: "A business event, such as a shipment changing hands, is signed with the sender's private key, which proves who sent it.",
        input: "A business event",
        output: "A signed transaction",
        tools: ["ethereum"],
        visual: {
          title: "Signed transaction",
          kind: "request",
          method: "SEND",
          path: "ShipmentRegistry.receive()",
          lines: ['{ "shipment": "SHP-2291",', '  "by": "Warehouse, Chennai",', '  "at": "2026-11-02T09:14Z",', '  "signature": "0x8f3a…c21e" }'],
        },
      },
      {
        id: "validate",
        label: "Validate",
        what: "Network nodes check the signature and confirm the sender is allowed to make this change before accepting it.",
        input: "A signed transaction",
        output: "An accepted transaction",
        visual: {
          title: "Checks by the network",
          kind: "checks",
          items: [
            { label: "Signature matches the sender", state: "pass" },
            { label: "Sender is a permitted member", state: "pass" },
            { label: "Not a replay of an old transaction", state: "pass" },
          ],
        },
      },
      {
        id: "contract",
        label: "Apply the rules",
        what: "The smart contract applies your business rules. A shipment can only be received after it was dispatched.",
        input: "An accepted transaction",
        output: "A valid state change",
        tools: ["solidity"],
        visual: {
          title: "Shipment SHP-2291",
          kind: "states",
          states: ["Created", "Dispatched", "Received", "Settled"],
          current: 2,
          rule: 'require(status == Dispatched, "Not yet dispatched");\nstatus = Received;',
        },
      },
      {
        id: "commit",
        label: "Agree and commit",
        what: "Validators agree on the order of transactions and add them to a new block. Each block links to the one before, so changing history breaks the chain.",
        input: "Valid state changes",
        output: "A permanent record",
        tools: ["ethereum", "polygon"],
        visual: {
          title: "Chain of blocks",
          kind: "blocks",
          blocks: [
            { n: "1,204", txs: ["SHP-2288 dispatched", "SHP-2290 created"] },
            { n: "1,205", txs: ["SHP-2289 settled", "SHP-2291 dispatched"] },
            { n: "1,206", txs: ["SHP-2291 received", "SHP-2292 created"] },
          ],
        },
      },
      {
        id: "index",
        label: "Make it searchable",
        what: "Committed events are copied into a normal database, so your ERP and dashboards can look them up instantly.",
        input: "New blocks",
        output: "Searchable shipment history",
        tools: ["postgres", "sap"],
        visual: {
          title: "Shipment history in your ERP",
          kind: "table",
          columns: ["Shipment", "Status", "Block"],
          rows: [
            { cells: ["SHP-2291", "Received", "1,206"], note: "verified" },
            { cells: ["SHP-2290", "Created", "1,204"], note: "verified" },
            { cells: ["SHP-2289", "Settled", "1,205"], note: "verified" },
          ],
        },
      },
    ],
  },

  /* ── Data Engineering ────────────────────────────────────────────────── */
  "data-engineering": {
    title: "From scattered databases to one governed source of truth.",
    lead: "How every change in your systems is captured, queued, cleaned, stored with history and made ready for reports and AI.",
    stages: [
      {
        id: "capture",
        label: "Capture changes",
        what: "Every new or changed row in your databases, plus logs and webhooks, is captured as it happens. This is called change data capture.",
        input: "Your app databases",
        output: "A stream of changes",
        tools: ["postgres", "mysql", "mongodb"],
        visual: {
          title: "Changes captured in the last second",
          kind: "log",
          lines: [
            { t: "+0.12s", ref: "postgres", text: "orders · new row #48211", tone: "info" },
            { t: "+0.31s", ref: "mysql", text: "customers · address updated", tone: "info" },
            { t: "+0.44s", ref: "mongodb", text: "sessions · new event", tone: "info" },
            { t: "+0.58s", ref: "postgres", text: "orders · #48207 marked shipped", tone: "info" },
          ],
        },
      },
      {
        id: "queue",
        label: "Queue events",
        what: "Kafka holds the changes in order, split into partitions, so nothing is lost even if a later step is slow or restarting.",
        input: "A stream of changes",
        output: "Ordered, durable events",
        tools: ["kafka"],
        visual: { title: "Events waiting in Kafka", kind: "partitions", topic: "orders.changes", lanes: [9, 7, 11], consumer: "read by Spark, in order" },
      },
      {
        id: "clean",
        label: "Clean and join",
        what: "Spark checks each record against the expected format, removes duplicates, sets aside bad rows and joins related data.",
        input: "Raw events",
        output: "Clean, joined tables",
        tools: ["spark", "databricks"],
        visual: {
          title: "One batch, cleaned",
          kind: "table",
          columns: ["Order", "Amount"],
          rows: [
            { cells: ["#48211", "1,250.00"], note: "valid" },
            { cells: ["#48211", "1,250.00"], tone: "drop", note: "duplicate" },
            { cells: ["#48212", "abc"], tone: "warn", note: "set aside" },
            { cells: ["#48213", "860.00"], note: "valid" },
          ],
        },
      },
      {
        id: "store",
        label: "Store with history",
        what: "Data lands in Iceberg tables on low-cost storage. Every load is a snapshot, so you can see the data exactly as it was on any day.",
        input: "Clean tables",
        output: "Versioned lakehouse tables",
        tools: ["parquet", "aws"],
        visual: {
          title: "Snapshots of the orders table",
          kind: "snapshots",
          current: 1,
          items: [
            { v: "snapshot 312", when: "today, 10:00", note: "latest load" },
            { v: "snapshot 311", when: "yesterday, 10:00", note: "re-run yesterday's report on exactly this data" },
            { v: "snapshot 310", when: "2 days ago", note: "kept for audit" },
          ],
        },
      },
      {
        id: "query",
        label: "Query and use",
        what: "Analysts, dashboards and AI tools query the same tables with SQL through Trino or ClickHouse.",
        input: "Lakehouse tables",
        output: "Reports, dashboards, AI",
        tools: ["trino", "clickhouse"],
        visual: {
          title: "A report query",
          kind: "sql",
          query: ["SELECT region, SUM(amount) AS revenue", "FROM orders", "WHERE order_date >= DATE '2026-11-01'", "GROUP BY region;"],
          result: [
            { label: "South", value: 9 },
            { label: "West", value: 7 },
            { label: "North", value: 5 },
            { label: "East", value: 3 },
          ],
        },
      },
    ],
  },
};
