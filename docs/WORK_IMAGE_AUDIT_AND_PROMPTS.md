# ADRIG Work Images: Audit + Regeneration Order (v0.1)

**Date:** 5 Dec 2026
**Scope:** every image that represents a client project, on the home page, `/work`, each case study, the products carousel and `/industries`.
**Deliverable from you:** `adrig-work-v01.zip`, built as in §6. I place every file and fix the frames.

---

## 1. Where project images appear today

There are 9 projects but only 8 images, and each image is cropped into **7 different frame shapes**. That's why the baked-in headlines get cut off and the same picture looks different on each page.

| Place | Component | Frame shape today | Projects shown |
|---|---|---|---|
| Home: case studies | `home/CaseStudiesShowcase.tsx` | carousel card, cover crop | 8 |
| Home: products | `home/ProductsCarousel.tsx` → `apple-cards-carousel` | tall card, cover crop | 6 (Aladdyn borrows `dagala.png`) |
| `/work` featured | `app/work/page.tsx:180` | 1.25 : 1 | 1 |
| `/work` grid | `app/work/page.tsx:387` | card, cover crop | 9 |
| Case study cover | `work/CaseStudyTemplate.tsx:239` | 16 : 9 | 9 |
| Case study banner and next project | `CaseStudyTemplate.tsx:333, 396, 675` | 16 : 7, 1.18 : 1 | 9 |
| Case study gallery (hidden now) | `CaseStudyTemplate.tsx:469–517` | 16 : 8, 1.15 : 1, 0.9 : 1 | none |
| `/industries` sector cards | `app/industries/page.tsx:542` | 40vw, top crop | 6 |

**Fix in code once the new images arrive:** every project frame becomes **16:10**, one size everywhere, with the thin 4px frame used on the service pages. Mobile apps get a second **4:5** slot.

---

## 2. Audit of the 8 current images

### 2.1 Problems every image shares
1. **One template eight times.** Each image is a big headline on the left, a floating UI on the right and a pale blue haze. Side by side, ADRIG looks like it made one poster and changed the words, which hurts credibility.
2. **Marketing text baked into the picture.** The headlines ("Smarter Blocks. Safer Rails…") repeat the HTML title right next to them, and every frame crops them differently.
3. **Unverified numbers baked in** (CLAUDE.md §29: never invent metrics). These can't be edited or removed without regenerating:
   - "0 overlapping block incidents", "70% drop in admin confusion", "50% reduction in approval time" and "2–3 hrs saved" (RBMS)
   - "₹500 Cr target turnover" (Dagala)
   - "90% reduction in manual errors" (Barron)
   - "70–80% reduction in manual data entry" (BillsApp)
   - "98%" and "86" (Miporis)
   - "3 live signals" (TrackOn)
4. **They don't look like real software.** Glossy 3D floating panels read as AI concept art, not shipped products, which is the opposite of what a Work page must prove.
5. **Weight:** 1.2–1.9 MB PNG each, about 12 MB in total for one carousel.

### 2.2 Verdict per image

| File | Used for | Verdict | Specific problem |
|---|---|---|---|
| `RBMS.png` | Southern Railways (RBMS) | **REDO** | 4 fake KPI tiles; headline baked in; the block chart is good and should be kept as the idea for the new screen |
| `ai-rule-classifier.png` | Rail Rules (AI Rule Clarifier) | **REDO** (best of the set) | Closest to real UI (question, rule source, plain-language answer). Rebuild flat, without the floating cards |
| `track-on.png` | TrackOn | **REDO** | A walkie-talkie is the subject; "3 live signals" is italic marketing; no tracking UI at all |
| `dagala-analysis.png` | Dagala Analytics | **REDO** | Titled "Risk Intelligence. Compliance Confidence.", which is Miporis's story. The two projects look the same |
| `dagala.png` | Dagala, and Aladdyn in the products carousel | **REDO** | Textile icons in 3D, "₹500 Cr" claim, no software visible; reused for Aladdyn, so two projects share one picture |
| `miporis.png` | Miporis | **REDO** | Purple funnel (off palette); fake 98% and 86; headline baked in |
| `Barron-tech.png` | Barron Tech Serve | **REDO** | Generic GPS phone; "90%" claim; almost the same layout as TrackOn |
| `Billsapp.png` | BillsApp | **REDO** | "70–80%" claim block; crowded; the bill UI is the good part to keep |
| none | **Aladdyn** | **NEW** | Has no image; currently shows Dagala's |

**Result: 8 REDO + 1 NEW. Nothing from the current set stays.**

---

## 3. The new system

### 3.1 Best option: real screenshots
Real product screenshots are the most credible thing a Work page can show. **For each project, ask the team or the client for 2 screenshots** (any working screen, with names and numbers blurred if needed). Where screenshots exist, use them in the `screen-a` and `screen-b` slots below and generate only the `cover`.

### 3.2 Slots per project

| Slot | File | Shape | Export | What it shows | Text |
|---|---|---|---|---|---|
| **Cover** | `cover.webp` | 16:10 | 1600×1000 | The product **in the place it is used**: the main screen on a laptop or monitor in that real setting (a rail control room, a textile office, an accounts desk). One or two people are allowed, from behind or at an angle | UI labels only |
| **Screen A** | `screen-a.webp` | 16:10 | 1600×1000 | The product's **main screen**, flat and full-bleed. No device, no perspective, no floating cards | UI labels only |
| **Screen B** | `screen-b.webp` | 16:10 | 1600×1000 | The **second key feature** screen, flat and full-bleed | UI labels only |
| **Mobile** (TrackOn, Barron, BillsApp only) | `mobile.webp` | 4:5 | 1200×1500 | One phone, upright, front-on, showing the app's key screen, on `#F3F7FF` | UI labels only |

**Total: 9 × 3 + 3 mobile = 30 images.**

### 3.3 Where each slot will be used
- **Cover:** home case studies, home products, the `/work` grid and featured card, the `/industries` cards, and "next project" cards.
- **Screen A:** the case study hero image, directly under the title.
- **Screen B:** a new "Inside the product" strip on the case study (alongside the Mobile image when there is one).
- **Mobile:** next to Screen B on mobile-first products.

### 3.4 Rules (what makes them look real and not repetitive)
- **No marketing text.** No headlines, taglines or slogans in any image. The page already has them in HTML.
- **No claim numbers.** No KPI tiles with percentages, "saved", "reduction", ₹ targets or uptime. UI may show neutral, everyday values (dates, a row count such as "24 requests", a time such as "09:30–11:15") in small type. Never a big hero stat.
- **Flat, real UI:** a light web-app look, white panels, `#E6ECF5` hairlines, ADRIG blue `#0E5CEE` for active states and navy `#0D1F3C` text. Inter-like sans. No glass, no 3D tilt, no glow, no floating card stacks, no purple.
- **One layout per project**, based on what the product does. Tables for billing, a map for tracking, a chat for rule lookup, a timeline for block scheduling. Never the same layout twice.
- **Covers differ by place.** Each cover is in that client's real environment, so the 9 covers can't look alike.
- **Plausible but generic data:** Indian names, places and ₹ amounts in small type. No real client people's names.
- **Background:** covers are full scenes edge to edge. Screens are UI edge to edge. Mobile is on flat `#F3F7FF`. Nothing is drawn around the image.

---

## 4. Master prompts

### 4.1 Screen A / Screen B (flat UI)
```
A flat, front-on screenshot of a real, modern B2B web application, filling the entire
1600×1000 canvas edge to edge (no device frame, no browser chrome except a thin top bar,
no perspective, no shadow, no floating cards). Light theme: white panels on #F7F9FC,
1px #E6ECF5 dividers, navy #0D1F3C text, ADRIG blue #0E5CEE for selected states,
buttons and the main line; one muted amber #D9822B only for a single warning state.
Left sidebar with 6 simple line icons, top bar with a search field and a small avatar.
Clean sans-serif UI type, realistic small labels, consistent 8px spacing grid.
NO headline, NO slogan, NO marketing copy, NO large percentage or KPI hero numbers,
NO "saved/reduction/growth" claims, NO 3D, NO glassmorphism, NO glow, NO gradient
backgrounds, NO purple, NO stock icons floating outside the app.
SCREEN CONTENT: <screen description>
```

### 4.2 Cover (product in place)
```
A clean flat-vector editorial illustration (same style family as the ADRIG service
illustrations: navy outlines, flat fills, blue #0E5CEE / navy #0D1F3C / light blue
#DCEAFF / pale #EEF4FF) of <place>. The product's screen is the focal point: a laptop
or wall monitor showing <short UI description>, rendered as a simplified but believable
flat UI (panels, rows, one chart or map, small blue highlights, no readable paragraphs).
<people>. The scene fills the full 16:10 canvas edge to edge, no border, no frame,
no empty sky. NO headline text, NO slogan, NO percentage or KPI claims, NO 3D,
NO glow, NO purple, NO isometric. Landscape 16:10, 1600×1000.
```

### 4.3 Mobile
```
One modern smartphone, upright and front-on, centred, filling about 80% of the height,
on a flat #F3F7FF background. The screen shows <screen description> as a flat light-
theme app UI (white cards, navy text, ADRIG blue #0E5CEE actions, bottom tab bar with
4 icons). Realistic small UI labels only. NO headline, NO slogan, NO KPI claims,
NO hands, NO 3D tilt, NO floating cards around the phone. Portrait 4:5, 1200×1500.
```

---

## 5. Prompts per project (fill the `<…>` parts above)

### 5.1 Southern Railways: RBMS, Railway Block Management System (`southern-railways/`)
- **Cover:** *place:* a railway divisional control room with a wall map of a track section and signal lights. *UI:* the block timeline. *people:* one controller in a uniform shirt at the desk, seen from behind at an angle.
- **Screen A:** a block-scheduling timeline. Stations along the top (MAS, TBM, CGL, VM). Horizontal blocks in rows per section, coloured by state (approved in blue, pending in light blue, one conflict in amber). Right panel: "Block request" form with section, date, time window, department, and an Approve button.
- **Screen B:** an approval workflow. A table of today's block requests with columns Request, Section, Window, Engineering, Traffic, S&T, Status. Status shown as small step pills.

### 5.2 Southern Railways: Rail Rules, AI Rule Clarifier (`rail-rules/`)
- **Cover:** *place:* a trackside cabin or station office. *UI:* a tablet showing a question and answer. *people:* a field supervisor in a safety vest holding the tablet and reading.
- **Screen A:** a chat-style rule lookup. A question at the top ("Can track maintenance begin during a signal block?"). The answer card has a short plain answer, a "Rule source" row (GR 5.14) and a "Why it matters" row. Left column: recent questions.
- **Screen B:** a rule browser. A searchable list of rule sections (GR, SR, IR) on the left. On the right, the selected rule's original text next to a plain-language summary, with "Applies to" tags (Station Master, Loco Pilot, Gangman).

### 5.3 Southern Railways: TrackOn (`trackon/`)
- **Cover:** *place:* a railway yard office with a window onto parked rakes. *UI:* a live map. *people:* a supervisor pointing at the monitor.
- **Screen A:** live tracking. A schematic map of a yard and section with device pins (blue = online, grey = offline). Right panel: a list of devices with battery bars and last-seen times.
- **Screen B:** an operations dashboard. A table of daily reports by station, a small bar chart of reports per day and a filter bar.
- **Mobile:** a device detail screen with the device name, location on a mini-map, battery, signal and the last 5 status events.

### 5.4 Miporis: governance and risk (`miporis/`)
- **Cover:** *place:* a boardroom with a glass wall. *UI:* the governance dashboard on a large display. *people:* two executives looking at the screen.
- **Screen A:** a governance overview. Cards: Open risks, Policies due, Board actions (neutral small counts). A heatmap of risk by department (blue scale only). A list of upcoming board items.
- **Screen B:** an automated board report. A report preview page (title, sections, one chart) with an "Export PDF" button and a sources panel listing connected tools.

### 5.5 Dagala Analytics (`dagala-analytics/`)
- **Cover:** *place:* an operations office of a textile manufacturer, with fabric rolls on shelves through a glass partition. *UI:* a forecast chart. *people:* an analyst at a desk.
- **Screen A:** forecasting. A line chart of actual vs. forecast with a shaded forecast band, product-line tabs (Knits, Shirting, Furnishing, Export) and a small table of next-month forecasts.
- **Screen B:** anomaly detection. A list of flagged anomalies (date, line, metric, a small sparkline), one row expanded showing the spike, and an Investigate button.

### 5.6 Dagala: platform (`dagala/`)
- **Cover:** *place:* a textile company office floor with several teams (sales, production, export). *UI:* one shared workspace on several monitors. *people:* two staff at different desks using the same screen layout.
- **Screen A:** a unified workspace. A left nav with modules (Orders, Production, Inventory, Export, Reports) and a home view with today's orders table and a status board.
- **Screen B:** roles and integrations. A user-roles matrix (Admin, Sales, Production, Accounts × permissions) and a row of connected-tool tiles (Excel, Gmail, WhatsApp, Tally) with "Connected" status.

### 5.7 Aladdyn: AI automation platform (`aladdyn/`) **(NEW)**
- **Cover:** *place:* a modern start-up office. *UI:* a workflow builder. *people:* an ops lead leaning back, relaxed, while a workflow runs.
- **Screen A:** a workflow builder. A canvas of connected nodes (Trigger: new email → AI agent: read and classify → Update CRM → Notify on Slack) with one node selected and its settings panel on the right.
- **Screen B:** a run log. A table of recent runs (time, workflow, status, steps) with one run expanded into a step-by-step trace, each step showing a tick.

### 5.8 Barron Tech Serve (`barron-tech-serve/`)
- **Cover:** *place:* a field-service office with technicians' bags and a parked two-wheeler visible outside. *UI:* a dispatch board on a monitor. *people:* a coordinator on a phone call.
- **Screen A:** a service-job board. Columns New, Assigned, On the way, Done, with job cards (customer area, service type, technician avatar).
- **Screen B:** a job detail. A customer address with a mini-map, the service checklist, photos attached, the status timeline and a Close job button.
- **Mobile:** the technician's app. Today's jobs list, the next job highlighted with Navigate and Start buttons.

### 5.9 BillsApp: bill management and payments (`billsapp/`)
- **Cover:** *place:* a small-business owner's desk at home or in a shop, with a few paper bills in a tray. *UI:* the bills dashboard on a laptop. *people:* the owner holding a phone, calm.
- **Screen A:** a bills dashboard. An upcoming-bills list (electricity, internet, rent, water, with due dates and ₹ amounts in small type), a monthly cash-flow line chart and a Paid / Pending / Overdue split shown as a simple bar (no %).
- **Screen B:** reconciliation. Bank transactions on the left matched to bills on the right with link lines, one unmatched row in amber, and a Match button.
- **Mobile:** bill capture. A camera view of a bill with detected fields (biller, due date, amount) filled in below, and a Save bill button.

---

## 6. The zip

`adrig-work-v01.zip`, WebP quality 82–85, ≤ 220 KB each, kebab-case names.
```
adrig-work-v01/
├── manifest.csv
├── southern-railways/   cover, screen-a, screen-b
├── rail-rules/          cover, screen-a, screen-b
├── trackon/             cover, screen-a, screen-b, mobile
├── miporis/             cover, screen-a, screen-b
├── dagala-analytics/    cover, screen-a, screen-b
├── dagala/              cover, screen-a, screen-b
├── aladdyn/             cover, screen-a, screen-b
├── barron-tech-serve/   cover, screen-a, screen-b, mobile
└── billsapp/            cover, screen-a, screen-b, mobile
```
`manifest.csv`: `project,file,slot,source,alt`. Here `source` is `real-screenshot` or `generated`, and `alt` is a one-line plain description.

## 7. QA before zipping
- [ ] No headline, slogan or KPI claim anywhere in any image.
- [ ] Exact size (1600×1000 or 1200×1500), nothing drawn around the image.
- [ ] The 9 covers placed side by side show 9 different places.
- [ ] No two screens share the same layout.
- [ ] Palette is blue, navy and white only; amber only for one warning; no purple.
- [ ] Any readable text in the UI is spelled correctly.

## 8. Open questions (answer before generating)
1. **Dagala:** is it a textile business? The current image says so, but the site copy doesn't. §5.5 and §5.6 assume textile manufacturing and export. Correct me if that's wrong.
2. **Real screenshots:** which projects can supply them? Those projects need only a cover.
3. **Rail station codes** in §5.1 (MAS, TBM, CGL, VM) are generic Chennai-division examples. Replace them if the real system uses a different section.

## 9. After you send the zip
I will:
- move the files to `public/images/work/<project>/`
- replace the 5 scattered path maps (home case studies, products, `/work`, case study template, industries) with one shared map
- set every project frame to 16:10 with the 4px frame
- add the "Inside the product" strip (Screen B and Mobile) to the case study
- delete the old PNGs
- check every page at 1440, 1024 and 390 widths

---

## 10. Re-order: Aladdyn (v0.2)

Aladdyn is now positioned as **ADRIG's internal AI sales and marketing assistant**: it answers customer enquiries on Instagram, Facebook and WhatsApp and uses Shopify for product, stock and order details. The v0.1 Aladdyn images show an email-to-CRM workflow builder, so all three need replacing. Same slots, sizes and rules as §3 (16:10, 1600×1000, WebP, no headlines, no claim numbers, example data marked as example).

| File | What it must show |
|---|---|
| `aladdyn/cover.webp` | A small online-store team (one or two people) at a desk; a phone and a monitor show one inbox with Instagram, Facebook and WhatsApp conversations, and the AI assistant's replies. Shelves of packed products in the background. Same flat blue-and-navy illustration style as the other covers. |
| `aladdyn/screen-a.webp` | **Unified inbox.** Left: conversation list with channel icons (Instagram, Facebook, WhatsApp) and example customer names. Centre: an open chat ("Is the black tee in medium in stock?") with the assistant's reply quoting price and stock. Right: a Shopify product card (example product, price, stock count) the reply used. |
| `aladdyn/screen-b.webp` | **Order help and lead handover.** An open WhatsApp chat asking "Where is my order #1042?", the assistant's reply with order status from Shopify, and a side panel "Lead: interested in bulk order → assigned to sales" with a hand-over button. |

Prompt add-on for all three: *"Aladdyn, an AI sales and marketing assistant. Channels shown only as Instagram, Facebook and WhatsApp icons; store data from Shopify. Example names, products and order numbers only. No metrics, no percentages, no marketing headline."*
