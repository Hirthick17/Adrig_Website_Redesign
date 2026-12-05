# ADRIG Website: Design System Rollout Log

Date: 2026-12-05. Decisions D11–D17 in [REQUIREMENTS_LOG.md](REQUIREMENTS_LOG.md).
Component sheet: `/design-system` (local review only, 404 on production).

## 0. Who reads this site, and what they must feel

| Visitor | Arrives from | What they need to see first | What makes them leave |
|---|---|---|---|
| Operations or business head (decision-maker) | Referral, LinkedIn, search | "These people understand *my* problem", then proof that ADRIG has shipped real systems | Generic AI wording; every page looking like a template |
| Technical evaluator (CTO, IT lead) | Sent by the decision-maker | How it works, which tools it connects to, and who owns the data | Vague diagrams; tools named but not shown |
| Procurement or partner | Direct link to /work or /contact | Real clients and projects, and a working way to get in touch | Placeholder text, fake numbers |

**The rule for every section:** show **who** has the problem (a person and their role), **where** they work (a place), and **what they use** (real logos and documents) *before* the text explains it. Each viewport gets one dominant visual, one message and one next action.

**Motion:** content reveals stay subtle (fade plus a 12–24px rise, 0.4–0.6s, ease `[0.22,1,0.36,1]`). Scroll-pinned stories change only on scroll and never loop. Hover gets 160–260ms colour and lift feedback. No continuous animation in an information section.

## 1. Unified parts (approved sheet)

| Part | Rule |
|---|---|
| Section intro | Heading fully ADRIG blue (`ds-h2`/`ds-display` now blue), grey supporting text, optional grey label |
| Buttons | Solid blue, 4px radius, 48px tall, arrow. Secondary: white with a blue label. Applied globally through `ds-btn` |
| Cards | Bento card: illustration panel on top, then title, text and one action |
| Logos | Any product the copy names is shown as its real logo (`LogoTag`); service pages get a "Works with" strip |
| People | A role avatar with their situation and their question. Uses a **real photo** when supplied (`public/images/personas/*.webp`); otherwise an icon |
| Documents | Shown as file icons (PDF, scan, email, sheet), never as words only |
| Case-study diagrams | Four patterns (relay, divergence, hub, loop), one custom diagram per project |
| Problem markers | Amber pill with a warning icon at the point of failure |
| Stats | Verified facts only |

## 2. Page-by-page audit

| Page | Who / need | Current problem | Change | Status |
|---|---|---|---|---|
| **Home** (below the 3D hero) | A decision-maker checking whether ADRIG is credible | Sections come from different kits: tools strip, "Engineering intelligence", "Platforms built from operations". The headings and buttons differ between them | Global heading and button switch; the tools marquee already rebuilt with real logos; section intros use one heading style | Headings and buttons done globally. Footer CTA now the square blue button. **Testimonials section hidden**: it used stock Unsplash faces with unverified names (CLAUDE.md §29); re-enable only with real, approved quotes. Product cards ("Platforms built from real operations") keep their dark images until the new images arrive |
| **Services listing** | Someone picking a service | Headings and buttons differ from the service pages | Global heading and button switch | Done globally |
| **Service pages** (10 routes) | A person with a specific pain | Problem cards were text only on the left | Every problem step now has an infographic: the persona with their question, the tools as real logos, the documents as icons. Problem posters stay on the right | **Done** (27 infographics) |
| **Work index** | A buyer looking for proof | Fine structurally | Global heading and button switch | Done globally |
| **Case study** (9 routes) | A buyer checking what was solved | The same generic "Tool 01 / Disconnected" sketch on every project | A custom diagram per project (9), with people, places and tools | **Done** |
| **Industries** | A buyer checking domain fit | Dark media panels in the cards | Global heading and button switch; replace the dark panels after images arrive | Partial |
| **Team** | A buyer checking the people | Stock photos, unverified stats | Waiting for real photos (P2) | Blocked on client |
| **Contact** | Someone ready to talk | Done earlier: light layout, Outlook draft on send | none | Done |
| **Products / Technologies / Careers / Legal / 404** | Supporting pages | Generic | Global heading and button switch | Done globally |
| **Nav and footer** | Everyone | Pill buttons | Footer CTA uses `ds-btn`; nav keeps its pill (it belongs to the header kit) | Footer done |

## 3. Copy flags (unchanged, need verification or removal before launch)

Unverified numbers in the service copy: "70% of their workday" (chatbot), "under 1.2s" (chatbot), "85% of enterprise AI proofs-of-concept" (AI & ML), "60% of their actual requirements" (software), "99.99% pipeline reliability" (data engineering). These are logged as B6; the owner will revise the content later.

## 4. Images needed from the owner (persona photos)

Real-looking portraits make the problem personal. Generate one per persona, 1:1, 512×512 WebP, natural office or field light, neutral background, the person looking slightly off-camera, no text, Indian workplace context. Save them to `public/images/personas/<file>`; the site picks them up automatically.

| File | Persona | Used in |
|---|---|---|
| `support-agent.webp` | Customer support agent with a headset, at a desk | Chatbot |
| `ops-manager.webp` | Operations manager, mid-40s, business casual | AI Automation, Workflow, Data Analysis |
| `accounts-exec.webp` | Accounts or finance executive with invoices | AI Automation, Workflow, BillsApp |
| `compliance-officer.webp` | Compliance or legal officer | Generative AI, Blockchain |
| `data-engineer.webp` | Data engineer at a laptop with monitors | Data Engineering |
| `cto.webp` | Technology head | Software, AI & ML |
| `field-officer.webp` | Field or site supervisor in a safety vest | Case studies (rail) |
| `business-owner.webp` | Small-business owner | Software, Barron Tech Serve |

## 5. Real assets added (2026-12-05)

| Asset | Source | Used in |
|---|---|---|
| 8 team photos (`public/images/team/*.webp`) | adrig.co.in/team (names and roles as published there) | Team page: hero grid, leadership (3), team (5) |
| 18 client logos (`public/images/clients/strip/*.webp`) | adrig.co.in client logo set | Home "Trusted by teams across India" |
| Case-study client marks (`public/images/clients/<slug>.png`) | Indian Railways emblem (adrig.co.in set), miporis.com, aladdyn.io, billsapp.com | Case-study info row |

| Image pack v0.3 (56 WebP, `adrig-images-v03`) | Owner-generated per IMAGE_SYSTEM_AUDIT_AND_PROMPTS.md v0.3 | `public/images/services/<slug>/` (hero, problem, use case), `public/images/home/card-*.webp` (home cards), `public/images/services/listing/` (/services hero, Blockchain spot) |

Not found online: Dagala, Barron Tech Serve (monogram stays). Drop `public/images/clients/<slug>.png` to replace.
Miporis category changed from "Analytics" to "Governance & risk" per miporis.com ("AI-Powered Corporate Governance Solutions"). Confirm with the client.
