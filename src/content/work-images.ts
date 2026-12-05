/*
 * One image map for every project, used by the home page, /work, case studies
 * and /industries. Pack: adrig-work-v01. All images are illustrative concepts
 * (generated cover scenes and rendered UI mockups with example data), not
 * screenshots of deployed products, so every use is captioned as illustrative.
 * Covers and screens are 16:10 (1600×1000); mobile screens are 4:5 (1200×1500).
 */

export type WorkImageSet = {
  cover: string;
  screenA: string;
  screenB: string;
  mobile?: string;
  alt: { cover: string; screenA: string; screenB: string; mobile?: string };
};

const set = (slug: string, alt: WorkImageSet["alt"]): WorkImageSet => ({
  cover: `/images/work/${slug}/cover.webp`,
  screenA: `/images/work/${slug}/screen-a.webp`,
  screenB: `/images/work/${slug}/screen-b.webp`,
  mobile: alt.mobile ? `/images/work/${slug}/mobile.webp` : undefined,
  alt,
});

export const WORK_IMAGES: Record<string, WorkImageSet> = {
  "southern-railways": set("southern-railways", {
    cover: "Rail controller in a divisional control room viewing a block schedule and wall track diagram.",
    screenA: "Illustrative railway block timeline and request review form.",
    screenB: "Illustrative railway block approval table with departmental review states.",
  }),
  "rail-rules": set("rail-rules", {
    cover: "Rail field supervisor reading a rule lookup tablet in a trackside cabin.",
    screenA: "Concept rule lookup chat with a sample source and verification note.",
    screenB: "Concept rule browser with original and summary panels.",
  }),
  trackon: set("trackon", {
    cover: "Rail yard supervisor viewing a device tracking map with parked rakes outside.",
    screenA: "Schematic yard tracking map with sample device status, battery and last-seen times.",
    screenB: "Example station reporting table and daily activity chart.",
    mobile: "Illustrative mobile device detail with a schematic map and recent status events.",
  }),
  miporis: set("miporis", {
    cover: "Two executives reviewing a governance dashboard in a boardroom.",
    screenA: "Illustrative governance dashboard with a department risk heatmap and board agenda.",
    screenB: "Draft board report preview and connected source list.",
  }),
  "dagala-analytics": set("dagala-analytics", {
    cover: "Textile operations analyst reviewing a forecast chart beside fabric rolls.",
    screenA: "Sample textile demand forecast chart with product-line tabs and planning table.",
    screenB: "Illustrative anomaly queue with a selected spike and investigation action.",
  }),
  dagala: set("dagala", {
    cover: "Textile office staff working with shared operations screens.",
    screenA: "Shared textile workspace with module navigation, orders and status board.",
    screenB: "Example permission matrix and connected-tool tiles.",
  }),
  aladdyn: set("aladdyn", {
    cover: "Operations lead relaxing beside an automated workflow builder.",
    screenA: "Illustrative workflow builder for email classification, CRM update and notification.",
    screenB: "Example automation run log with a step-by-step trace.",
  }),
  "barron-tech-serve": set("barron-tech-serve", {
    cover: "Field-service coordinator on a call at a dispatch screen with two-wheelers outside.",
    screenA: "Four-column field-service dispatch board with example job cards.",
    screenB: "Example field-service job details with location, checklist and status timeline.",
    mobile: "Illustrative technician app with next job, navigate and start controls.",
  }),
  billsapp: set("billsapp", {
    cover: "Small-business owner checking a phone beside a bills dashboard and paper bills.",
    screenA: "Illustrative upcoming bills, bill status bars and monthly cash-flow chart.",
    screenB: "Illustrative bank reconciliation with linked bill rows and one unmatched transaction.",
    mobile: "Illustrative mobile bill capture with extracted biller, due date and amount.",
  }),
};

const ALIASES: Record<string, string> = {
  rbms: "southern-railways",
  "ai-rule-clarifier": "rail-rules",
  "track-on": "trackon",
  barron: "barron-tech-serve",
};

export function workImages(slug?: string): WorkImageSet | undefined {
  if (!slug) return undefined;
  return WORK_IMAGES[slug] ?? WORK_IMAGES[ALIASES[slug] ?? ""];
}

export const workCover = (slug?: string) => workImages(slug)?.cover;

/** One-line note shown wherever project images appear on the live site. */
export const WORK_DEMO_NOTE =
  "All project images are demo representations of the systems, not screenshots of the live systems.";

/** Short form for image captions. */
export const WORK_DEMO_SHORT = "Demo representation, not the live system";
