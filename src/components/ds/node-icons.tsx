import type { IconType } from "react-icons";
import { SiApacheparquet, SiChainlink, SiClickhouse, SiGraphql, SiSolidity, SiTrino } from "react-icons/si";
import {
  Activity,
  ArrowUpRight,
  BadgeCheck,
  BookOpen,
  Boxes,
  Braces,
  Brain,
  Cloud,
  Coins,
  Cpu,
  CreditCard,
  Database,
  Eye,
  FileCheck2,
  FileSearch,
  FileText,
  Fingerprint,
  Gauge,
  GitBranch,
  Globe,
  Hash,
  Headset,
  History,
  IndianRupee,
  KeyRound,
  Landmark,
  Layers,
  LayoutDashboard,
  ListChecks,
  Lock,
  Mail,
  Map,
  Microchip,
  Network,
  Package,
  Play,
  Radio,
  Receipt,
  RefreshCcw,
  Route,
  Scale,
  ScanLine,
  ScrollText,
  Server,
  Share2,
  ShieldCheck,
  SlidersHorizontal,
  Sparkles,
  Table,
  Target,
  Thermometer,
  TrendingUp,
  TriangleAlert,
  UserCheck,
  Users,
  Vibrate,
  Webhook,
  Zap,
  type LucideIcon,
} from "lucide-react";
import { BRANDS, type BrandKey } from "./brands";

/**
 * Resolves a diagram label to a visual: the real product logo when the label
 * names a product, otherwise a concept icon. Used by service "System view"
 * diagrams so no node is a bare word in a box.
 */
const BRAND_LABELS: Record<string, BrandKey> = {
  notion: "notion",
  zendesk: "zendesk",
  whatsapp: "whatsapp",
  slack: "slack",
  sap: "sap",
  kafka: "kafka",
  spark: "spark",
  "next.js": "nextjs",
  "node.js": "node",
  postgres: "postgres",
  cloud: "aws",
};

const EXTRA_BRANDS: Record<string, { Icon: IconType; color: string }> = {
  solidity: { Icon: SiSolidity, color: "#363636" },
  oracles: { Icon: SiChainlink, color: "#375BD2" },
  clickhouse: { Icon: SiClickhouse, color: "#151515" },
  trino: { Icon: SiTrino, color: "#DD00A1" },
  parquet: { Icon: SiApacheparquet, color: "#50ABF1" },
  graphql: { Icon: SiGraphql, color: "#E10098" },
};

const CONCEPTS: Record<string, LucideIcon> = {
  pdfs: FileText, pdf: FileText, "knowledge base": BookOpen, web: Globe, billing: Receipt, support: Headset,
  product: Package, escalation: ArrowUpRight, "domain corpus": BookOpen, examples: ListChecks, ontology: Network,
  policies: ScrollText, factuality: FileCheck2, safety: ShieldCheck, format: Braces, regression: History,
  "model weights": Brain, "private gpu": Microchip, rbac: KeyRound, observability: Eye, extractor: FileSearch,
  validator: BadgeCheck, planner: Route, executor: Play, scans: ScanLine, tables: Table, email: Mail,
  score: Gauge, policy: ScrollText, risk: TriangleAlert, exception: TriangleAlert, webhook: Webhook, webhooks: Webhook,
  database: Database, oracle: Database, "legacy db": Database, "cloud api": Cloud, latency: Gauge, retries: RefreshCcw,
  errors: TriangleAlert, throughput: Activity, events: Radio, sensors: Radio, transactions: CreditCard, logs: ScrollText,
  temperature: Thermometer, vibration: Vibrate, history: History, thresholds: SlidersHorizontal, revenue: IndianRupee,
  operations: LayoutDashboard, inventory: Boxes, auth: Lock, audit: FileSearch, data: Database, rest: Braces,
  security: ShieldCheck, infra: Server, business: Target, models: Brain, apis: Braces, compute: Cpu, governance: Scale,
  impact: TrendingUp, complexity: GitBranch, budget: IndianRupee, ledger: Landmark, state: Layers, signatures: Fingerprint,
  validators: UserCheck, "multi-party": Users, escrow: Lock, "audit log": ScrollText, cdc: RefreshCcw, "rest api": Braces,
  iceberg: Layers, "delta lake": Layers, "schema registry": Hash, "bi queries": LayoutDashboard, "ml inference": Sparkles,
  crm: Users, erp: Boxes, coins: Coins, map: Map, share: Share2, zap: Zap,
};

export function NodeIcon({ label, className = "h-4.5 w-4.5" }: { label: string; className?: string }) {
  const key = label.trim().toLowerCase();
  const brand = BRAND_LABELS[key];
  if (brand) {
    const { Icon, color } = BRANDS[brand];
    return <Icon aria-hidden="true" className={className} style={{ color }} />;
  }
  const extra = EXTRA_BRANDS[key];
  if (extra) return <extra.Icon aria-hidden="true" className={className} style={{ color: extra.color }} />;
  const Concept = CONCEPTS[key] ?? Sparkles;
  return <Concept aria-hidden="true" className={`${className} text-[var(--ds-accent)]`} strokeWidth={1.8} />;
}

/** True when the label is a real product (so the tile shows a brand logo). */
export function isProductLabel(label: string) {
  const key = label.trim().toLowerCase();
  return key in BRAND_LABELS || key in EXTRA_BRANDS;
}
