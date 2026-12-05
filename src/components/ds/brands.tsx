import type { IconType } from "react-icons";
import {
  SiAirtable,
  SiDocker,
  SiGmail,
  SiGoogledrive,
  SiGooglesheets,
  SiLangchain,
  SiNextdotjs,
  SiPostgresql,
  SiPython,
  SiRazorpay,
  SiReact,
  SiNodedotjs,
  SiSap,
  SiShopify,
  SiZapier,
  SiZendesk,
  SiZoho,
  SiSnowflake,
  SiGooglebigquery,
  SiApachekafka,
  SiDatabricks,
  SiQuickbooks,
  SiApacheairflow,
  SiGooglegemini,
  SiMeta,
  SiEthereum,
  SiPolygon,
  SiMongodb,
  SiMysql,
  SiApachespark,
  SiXero,
  SiOdoo,
  SiTensorflow,
  SiPytorch,
  SiRedis,
  SiTrino,
  SiClickhouse,
  SiApacheflink,
  SiCloudflare,
  SiHuggingface,
  SiSolidity,
  SiVercel,
  SiKubernetes,
  SiVllm,
  SiGooglecalendar,
  SiApacheparquet,
  SiGrafana,
  SiFastapi,
  SiInstagram,
  SiFacebook,
} from "react-icons/si";
import {
  FaAws,
  FaConfluence,
  FaHubspot,
  FaIntercom,
  FaJira,
  FaSalesforce,
  FaSlack,
  FaStripe,
  FaWhatsapp,
} from "react-icons/fa";
import { PiNotionLogo } from "react-icons/pi";
import { RiOpenaiFill } from "react-icons/ri";
import { BsMicrosoftTeams } from "react-icons/bs";
import { RiFileExcel2Fill } from "react-icons/ri";
import { cn } from "@/lib/utils";

/**
 * One registry for every third-party product the site names.
 * Copy that mentions a product renders it through <LogoTag name="…" />,
 * so the logo, colour and spelling are identical everywhere.
 */
export const BRANDS = {
  zendesk: { name: "Zendesk", Icon: SiZendesk, color: "#03363D" },
  notion: { name: "Notion", Icon: PiNotionLogo, color: "#000000" },
  slack: { name: "Slack", Icon: FaSlack, color: "#4A154B" },
  teams: { name: "Microsoft Teams", Icon: BsMicrosoftTeams, color: "#5059C9" },
  excel: { name: "Excel", Icon: RiFileExcel2Fill, color: "#217346" },
  sheets: { name: "Google Sheets", Icon: SiGooglesheets, color: "#34A853" },
  drive: { name: "Google Drive", Icon: SiGoogledrive, color: "#1FA463" },
  gmail: { name: "Gmail", Icon: SiGmail, color: "#EA4335" },
  whatsapp: { name: "WhatsApp", Icon: FaWhatsapp, color: "#25D366" },
  salesforce: { name: "Salesforce", Icon: FaSalesforce, color: "#00A1E0" },
  hubspot: { name: "HubSpot", Icon: FaHubspot, color: "#FF7A59" },
  zoho: { name: "Zoho", Icon: SiZoho, color: "#E42527" },
  sap: { name: "SAP", Icon: SiSap, color: "#0FAAFF" },
  jira: { name: "Jira", Icon: FaJira, color: "#0052CC" },
  confluence: { name: "Confluence", Icon: FaConfluence, color: "#172B4D" },
  intercom: { name: "Intercom", Icon: FaIntercom, color: "#1F8DED" },
  airtable: { name: "Airtable", Icon: SiAirtable, color: "#18BFFF" },
  zapier: { name: "Zapier", Icon: SiZapier, color: "#FF4F00" },
  shopify: { name: "Shopify", Icon: SiShopify, color: "#7AB55C" },
  stripe: { name: "Stripe", Icon: FaStripe, color: "#635BFF" },
  razorpay: { name: "Razorpay", Icon: SiRazorpay, color: "#0C2451" },
  openai: { name: "OpenAI", Icon: RiOpenaiFill, color: "#000000" },
  langchain: { name: "LangChain", Icon: SiLangchain, color: "#1C3C3C" },
  python: { name: "Python", Icon: SiPython, color: "#3776AB" },
  react: { name: "React", Icon: SiReact, color: "#149ECA" },
  node: { name: "Node.js", Icon: SiNodedotjs, color: "#5FA04E" },
  nextjs: { name: "Next.js", Icon: SiNextdotjs, color: "#000000" },
  postgres: { name: "PostgreSQL", Icon: SiPostgresql, color: "#4169E1" },
  docker: { name: "Docker", Icon: SiDocker, color: "#2496ED" },
  aws: { name: "AWS", Icon: FaAws, color: "#FF9900" },
  snowflake: { name: "Snowflake", Icon: SiSnowflake, color: "#29B5E8" },
  bigquery: { name: "BigQuery", Icon: SiGooglebigquery, color: "#669DF6" },
  kafka: { name: "Kafka", Icon: SiApachekafka, color: "#231F20" },
  databricks: { name: "Databricks", Icon: SiDatabricks, color: "#FF3621" },
  spark: { name: "Spark", Icon: SiApachespark, color: "#E25A1C" },
  airflow: { name: "Airflow", Icon: SiApacheairflow, color: "#017CEE" },
  quickbooks: { name: "QuickBooks", Icon: SiQuickbooks, color: "#2CA01C" },
  xero: { name: "Xero", Icon: SiXero, color: "#13B5EA" },
  odoo: { name: "Odoo", Icon: SiOdoo, color: "#714B67" },
  gemini: { name: "Gemini", Icon: SiGooglegemini, color: "#8E75B2" },
  meta: { name: "Llama", Icon: SiMeta, color: "#0467DF" },
  ethereum: { name: "Ethereum", Icon: SiEthereum, color: "#3C3C3D" },
  polygon: { name: "Polygon", Icon: SiPolygon, color: "#7B3FE4" },
  mongodb: { name: "MongoDB", Icon: SiMongodb, color: "#47A248" },
  mysql: { name: "MySQL", Icon: SiMysql, color: "#4479A1" },
  tensorflow: { name: "TensorFlow", Icon: SiTensorflow, color: "#FF6F00" },
  pytorch: { name: "PyTorch", Icon: SiPytorch, color: "#EE4C2C" },
  redis: { name: "Redis", Icon: SiRedis, color: "#FF4438" },
  trino: { name: "Trino", Icon: SiTrino, color: "#DD00A1" },
  clickhouse: { name: "ClickHouse", Icon: SiClickhouse, color: "#B59A00" },
  flink: { name: "Flink", Icon: SiApacheflink, color: "#E6526F" },
  cloudflare: { name: "Cloudflare", Icon: SiCloudflare, color: "#F38020" },
  huggingface: { name: "Hugging Face", Icon: SiHuggingface, color: "#D4A000" },
  solidity: { name: "Solidity", Icon: SiSolidity, color: "#363636" },
  vercel: { name: "Vercel", Icon: SiVercel, color: "#000000" },
  kubernetes: { name: "Kubernetes", Icon: SiKubernetes, color: "#326CE5" },
  vllm: { name: "vLLM", Icon: SiVllm, color: "#30A2FF" },
  gcal: { name: "Google Calendar", Icon: SiGooglecalendar, color: "#4285F4" },
  parquet: { name: "Parquet", Icon: SiApacheparquet, color: "#50ABF1" },
  grafana: { name: "Grafana", Icon: SiGrafana, color: "#F46800" },
  fastapi: { name: "FastAPI", Icon: SiFastapi, color: "#009688" },
  instagram: { name: "Instagram", Icon: SiInstagram, color: "#E4405F" },
  facebook: { name: "Facebook", Icon: SiFacebook, color: "#0866FF" },
} satisfies Record<string, { name: string; Icon: IconType; color: string }>;

export type BrandKey = keyof typeof BRANDS;

/** Inline brand chip: logo + name. Use inside sentences or in rows. */
export function LogoTag({
  brand,
  size = "md",
  className,
}: {
  brand: BrandKey;
  size?: "sm" | "md";
  className?: string;
}) {
  const { name, Icon, color } = BRANDS[brand];
  return (
    <span
      className={cn(
        "inline-flex items-center gap-2 whitespace-nowrap rounded-md border border-[var(--ds-line)] bg-white align-middle font-medium text-[var(--ds-ink)]",
        size === "sm" ? "h-7 px-2 text-[13px]" : "h-9 px-3 text-[14px]",
        className
      )}
    >
      <Icon aria-hidden="true" className={size === "sm" ? "h-3.5 w-3.5" : "h-4 w-4"} style={{ color }} />
      {name}
    </span>
  );
}

/** "Works with" row for service pages: only tools the service really connects to. */
export function LogoStrip({ label = "Works with", brands }: { label?: string; brands: BrandKey[] }) {
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="mr-2 text-[14px] text-[var(--ds-text)]">{label}</span>
      {brands.map((b) => (
        <LogoTag key={b} brand={b} />
      ))}
    </div>
  );
}
