# ADRIG Website: Requirements Log

The single list of what the client asked for, what we decided, and what we are still waiting on.
Add new entries at the bottom of each table, and never delete an entry; mark it superseded instead.
Detailed audit and image prompts: [IMAGE_SYSTEM_AUDIT_AND_PROMPTS.md](IMAGE_SYSTEM_AUDIT_AND_PROMPTS.md).

---

## 1. Client feedback (source requirements)

| ID | Date | Requirement (client's words, condensed) | Status |
|---|---|---|---|
| C1 | 2026-12-05 | The home page design is good, but its sections are not uniform. Use one font and the same spacing so the site feels like one system. | Open → work item W2 |
| C2 | 2026-12-05 | Other pages share a structure, but they look like "AI slop" and carry more AI-themed design than people expect. They should follow the home page's components, text and spacing. | Open → W2, W3 |
| C3 | 2026-12-05 | Move the adrig.co.in domain from Framer to our Vercel deployment. | Parked → W5 |
| C4 | 2026-12-05 | Images must be consistent across all pages and must fit the layout and background they sit on. | Open → W1 |

## 2. Decisions (confirmed by the project owner)

| ID | Date | Decision |
|---|---|---|
| D1 | 2026-12-05 | **The services are fixed at the 8 that are live in the Services menu:** Chatbot Development · Software Development · Workflow Automations · AI Automation · Generative AI · Artificial Intelligence & ML · Data Engineering · Data Analysis & Predictive Analytics. This supersedes the earlier 7-service scope. |
| D2 | 2026-12-05 | **Every page uses the home page's design system:** fonts, type scale, spacing, alignment, components, section transitions and scroll behaviour. A visitor moving from home to any service page must not feel they've entered a different site. |
| D3 | 2026-12-05 | **Image reference style:** the Chatbot Development and Software Development posters, a flat blue editorial style like Notion's or Stripe's illustrations. Each image shows a relatable user problem. |
| D4 | 2026-12-05 | **Robots are allowed** only in the flat poster style already used on the chatbot and software pages. The glossy 3D robots, chrome humanoids and dark isometric scenes don't fit that style and get replaced. |
| D5 | 2026-12-05 | **Images are generated with ChatGPT** (GPT Image) or a similar model, using the prompts in the image doc. |
| D6 | 2026-12-05 | **Work order:** (1) image system and prompts, plus a uniform design system across all pages; (2) client content; (3) hosting and domain. We move one item at a time. |
| D8 | 2026-12-05 | **Service pages are rewritten to the home design system.** All pages follow one design system. Work starts with the service pages. |
| D9 | 2026-12-05 | **Blockchain and Generative AI stay in the navigation bar and are also added to the services listing** (10 services in the listing). This extends D1. |
| D10 | 2026-12-05 | **Do not touch the homepage 3D hero.** It gets its own redesign later (small colour, shadow and uniformity changes inside the 3D). Every other homepage section follows the uniform design system. |
| D11 | 2026-12-05 | **One unified component system across every page, using images 4 and 5 (2026-12-05 feedback) as the reference.** Section headings are fully ADRIG blue with grey supporting text. Buttons are solid blue with a small radius and an arrow. Cards are bento cards with an illustration panel on top. This replaces the dark pill buttons and the black-plus-blue headings everywhere except the home 3D hero (D10). |
| D12 | 2026-12-05 | **Case-study "Challenge" diagrams are custom per project.** Each of the 9 projects gets a diagram of its own problem; the generic "Tool 01 / Disconnected / Data" sketch is retired. |
| D13 | 2026-12-05 | **Real logos are used:** (a) a product named in the copy (Zendesk, Notion, Slack…) appears as its logo tag or in an infographic; (b) service pages get "works with" integration strips; (c) **client logos may be used: the owner has the clients' permission** (this resolves P4 for logos). |
| D14 | 2026-12-05 | **Rollout: a component sheet comes first.** One local reference page with the unified components is approved before the home sections below the hero, services and case studies are rebuilt from it. |
| D15 | 2026-12-05 | **Client logos are scrapped** (supersedes D13 c). Product logos in the copy and the integration strips stay. |
| D16 | 2026-12-05 | **The component sheet (`/design-system`) never goes to production.** The page returns 404 when `VERCEL_ENV=production`. |
| D17 | 2026-12-05 | **Show the people, not just words.** Every problem graphic shows who has the problem (a role avatar with their situation and their question), where they work, and the tools they use (icons and real logos), so visitors recognise themselves. Case-study diagrams use 4 different patterns (relay, divergence, hub, loop) chosen by the shape of each problem. They give an overview of how the client operated; wording can be corrected later. |
| D7 | 2026-12-05 | **Text in images (my default, change if you disagree):** hero posters keep their headline inside the image, because that is part of the reference poster style. Problem and use-case scenes are textless, because their copy already sits beside them in the page. |

## 3. Work items

| ID | Item | Depends on | Status |
|---|---|---|---|
| W1 | **Image system and prompts** for the 8 service pages, the /services listing and the home problem cards: style rules, a fixed size per image slot, a master prompt plus one scene per image, and a QA checklist | D1, D3, D4, D5, D7 | Prompts drafted, waiting for generation |
| W2 | **Uniform design system** taken from the home page: one font, a type scale, spacing scale, section rhythm, container width, card and button styles, and section transitions. Apply it to the service template first, then to every other page. | D2 | **Built and checked locally (2026-12-05), not yet deployed.** One font (Geist); the `ds-*` classes; one shared page background mounted in the root layout; per-page opaque backgrounds, grid overlays and divider borders removed; every page ends on the shared light `CTASection` (the dark one-off CTAs are gone); the contact and team pages moved off dark navy; headings mapped to the type scale on all pages except the home 3D hero (D10). |
| W3 | **Service page alignment:** rebuild the service-page sections with home-page components, and remove the template copy and decoration that read as "AI slop" | W2 | Pending |
| W4 | **Fix image containers** so each frame's shape matches its image (problem stage and use-case card media), and use transparent WebP so images sit cleanly on any background | W1 | **Frames done** (both are 3:2 now). WebP waits for the new images. |
| W5 | **Domain move** from Framer to Vercel (client checklist below) | D6 step 3 | Parked |
| W6 | **Fix live bugs** (§5) | none | **In progress.** B1, B4 and B10 fixed. B3 fixed except the home carousel image (the missing contact background went with the dark hero). Open: B2, B5, B6, B8, B9. |

## 4. Waiting on the client

| ID | Item | Needed for |
|---|---|---|
| P1 | Real, anonymised screenshots of RBMS, BillsApp, Track-On, Dagala, Dagala Analytics, Miporis, Barron Tech, Aladdyn and AI Rule Clarifier | case-study and product covers |
| P2 | Team photos, names and roles | /team (it shows Unsplash stock models today) |
| P3 | Verified testimonials (quote, name, role, company, permission to publish) | home testimonials (stock faces today) |
| P4 | Real metrics and permission to name clients such as Southern Railways | service "proof" blocks, /work |
| P5 | Company phone number | /contact (it shows "+91 XXXX XXX XXX" today) |
| P6 | Domain registrar and DNS access, a full export of the DNS records (especially the email records: MX, SPF, DKIM, DMARC), Framer admin access, the list of live Framer URLs, Search Console and analytics access, the Framer renewal date, and who owns the Vercel account (Vercel's free Hobby plan is for non-commercial use, so a company site needs Pro) | W5 |

## 5. Known defects (found in the 2026-12-05 audit)

| ID | Defect | Location |
|---|---|---|
| B1 | `/services/data-engineering` shows the Data Analysis page, because the slug lookup in `getServiceBySlug` matches the Data Analysis service's aliases before it reaches Data Engineering. Data Engineering needs its own content. | `src/content/services.ts:1030` |
| B2 | `/services/ai-ml-development` shows "AI Consultation & Strategy" content, but the menu calls it "Artificial Intelligence & ML" | `src/content/services.ts:706` |
| B3 | Broken images: `/services/Ai_consultation.png`, `/services/SoftawareDevelopment.png`, `/images/contact/contact-bg.webp`, and `ai-rule-classifier.png` in the home carousel | see the image doc, §1.2 |
| B4 | Three fonts are loaded (Inter, Geist, Poppins). `layout.tsx` assigns Geist to `--font-sans` while `globals.css` declares Inter, so headings switch between the two. | `src/app/layout.tsx:8`, `src/app/globals.css:8` |
| B5 | `/work/rbms` returns a 404 because the product and case-study slugs differ | `src/lib/site-data.ts` |
| B6 | Unverified numbers in service content and team stats | `src/content/services.ts`, `src/app/team/page.tsx` |
| B7 | Every asset is a 0.6–2 MB PNG, and `logo.jpg` is 8400×8400. Folder names contain spaces. | `public/` |
| B8 | The contact page has an FAQ block, which CLAUDE.md §5 excludes unless requested. **Still there: keep or remove?** | `src/app/contact/page.tsx` |
| B9 | **The contact form sent nothing.** Submit waited 800 ms and then showed "Message sent". **Fixed (owner's choice, 2026-12-05):** Send now opens the visitor's mail client (Outlook) with a draft to contact@adrig.co.in, subject and message filled in. No email service is used. | `src/app/contact/page.tsx` (`handleSubmit`) |
| B11 | The technology marquee used hand-drawn logo SVGs: Docker and PostgreSQL had wrong marks, and the logos had different sizes and distorted widths. **Fixed:** official marks from react-icons, one pill style, and an edge fade that matches the page. | `src/components/ui/marquee-logos.tsx` |
| B12 | Mono, uppercase, widely tracked labels (for example "—— CONTACT ADRIG") read as template filler. **Fixed sitewide:** `ds-eyebrow` is now a plain sentence-case Geist label, `--font-mono` maps to Geist, and the remaining uppercase tracked labels became sentence case. The home 3D hero is untouched. | `globals.css`, industries, team, process section |
| B10 | Internal notes were visible to visitors: the contact page's design-spec paragraph, a "[ Real name ]" testimonial, and the case-study notes "These are visual placeholders…" and "Add a verified testimonial…". **Fixed:** the contact copy was rewritten, and the case-study gallery and testimonial are hidden behind `SHOW_GALLERY` and `SHOW_TESTIMONIAL` until P1 and P3 arrive. | contact page, `CaseStudyTemplate.tsx` |

## 6. Open questions

| ID | Question |
|---|---|
| Q1 | Blockchain and /generative-ai are top-menu pages outside the 8 services. Keep them as they are, restyle them, or remove them? |
| Q2 | Home problem cards: redraw them in the light poster style (recommended for uniformity), or keep the dark section on purpose? |
