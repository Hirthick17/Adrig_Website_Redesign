# ADRIG website: change notes and plan to 9.5 / 10 (7 Dec 2026)

This continues `docs/UI_AUDIT_2026-12-07.md`. Part 1 lists what changed in this round. Part 2 lists what still separates the site from 9.5.

---

## Score

| Area | Audit start | Round 1 | Round 2 | Round 3 (now) | Target |
|---|---|---|---|---|---|
| Visual identity and polish (desktop) | 8.0 | 8.0 | 8.5 | 9.0 | 9.5 |
| Desktop layout and spacing | 7.5 | 7.5 | 7.5 | 8.8 | 9.5 |
| Mobile layout | 4.5 | 6.5 | 7.8 | 9.0 | 9.5 |
| Typography and readability | 6.5 | 6.5 | 7.0 | 8.6 | 9.5 |
| Motion and interaction | 6.5 | 7.0 | 7.5 | 8.8 | 9.5 |
| Consistency across pages | 7.0 | 7.0 | 7.0 | 8.7 | 9.5 |
| Performance | 6.0 | 8.0 | 8.0 | 8.5 | 9.5 |
| **Overall** | **6.2** | **7.0** | **7.6** | **8.8** | **9.5** |

Phone audit after round 3, on 11 key pages:
- no sideways overflow
- no console errors
- tap targets under 32px: 0 on most pages (was 14–15 on every page)
- text under 12px: only in the home hero (left untouched on purpose) and in the small dashboard mock-ups, where tiny text imitates a real interface

---

## Round 3: what changed

- **New product images** (`public/images/Work_Home_Card`, converted to `public/images/work/<project>/card.webp`, about 60 KB each instead of 1.5 MB):
  - **Home "Platforms built from real operations" cards** were rebuilt. The title sits on a pale panel and the full 16:10 image sits below it, so nothing is cropped.
  - **/products** now shows the matching image on every product card, with the demo-image note.
  - The stock Unsplash fallback was removed.
- **One CTA before the footer.**
  - The footer's "Have a problem worth engineering?" band is removed.
  - Each page's own CTA ("Let's build something together", "Deploy an ADRIG platform" and others) now leads straight into the footer.
- **Footer.**
  - It is about one screen tall on phones: Company and Legal sit side by side, and Explore shows below them in two columns.
  - Links are 44px tap targets.
  - Column labels went from 9px to 12px.
  - The social icons that pointed to "#" are hidden until real URLs are added to `SOCIAL_LINKS` in `Footer.tsx`.
- **Home statement screens on phones.** Below 980px, the 9 one-line bridges ("Did it actually work?" and the others) are now compact, fully legible blocks instead of full-screen scenes of faint text. Desktop keeps the scroll animation.
- **/services "If a process only works…"** shows the whole sentence below 1024px, with no blur and no pinned scroll.
- **Section rhythm.**
  - The shared section spacing was reduced from 88–136px to 56–104px per side.
  - Pages are tighter everywhere, and the large gaps on case-study pages are gone.
- **Desktop horizontal tracks** (/services, /team) settle on the nearest whole slide when scrolling stops (`src/lib/useSnapToSlides.ts`). This is off when reduced motion is on.
- **Readable labels.** Eyebrows, captions, tags, stat labels and step labels raised to 12px on:
  - team, work, services, industries, technologies and products
  - service-page figure captions
  - home process steps
- **/work hero:** on phones the caption sits below the illustration instead of on top of it.
- **/industries:**
  - sector descriptions wrap instead of being cut with "…"
  - stats use two columns below 420px
- **Service-page capability lists:** inactive rows went from 36% to 62% opacity, so they are readable.

## Remaining to reach 9.5

1. **Your inputs** (section E below):
   - the other 8 team photos
   - the office map link
   - social profile URLs
2. **Re-export the work cover images at 2400px.** /work and case studies still show soft, upscaled covers on large screens (9 flagged on /work).
3. **Higher-resolution team photos** (1600px or larger). The leadership cards zoom in to centre faces, which softens 640px photos (6 flagged on /team).
4. **One heading scale.** Section titles still vary between pages (26–38px on phones).
5. **Home hero small labels** (10.5–11px). These were left alone because the hero is locked; they need your approval to change.
6. **Phase 2: contact-form email** (bottom of this document).

---

## Part 1: what changed in round 2

### Team page (`src/app/team/page.tsx`, new `src/components/ui/FocalImage.tsx`)

- **Faces stay centred in every frame.**
  - Each photo has a recorded face position.
  - The new `FocalImage` crops so the face sits in the middle of whatever frame it lands in: hero tile, leadership card or grid cell, on phone or desktop.
  - It zooms only as far as needed to centre an off-centre face, and never past a per-person cap, so photos stay sharp.
  - It is pure CSS (container query units), so there is no layout jump after load.
  - Vijay, Jerome and Nishaanth are no longer cut at the head.
- **The hero grid shows all 8 team members.** There are no empty cells: 4 × 3 on desktop and 3 × 4 on phones.
- **Leadership cards:**
  - The "Leadership / 01" eyebrow is removed.
  - Vijay and Jerome are centred.
- **"Different disciplines" shows the whole team (8 people).** It is 2 columns on phones and 4 on desktop, with no orphan card. Long names no longer break badly.

### Home: case studies (`CaseStudiesShowcase.tsx`, `ui/layout-grid.tsx`)

- The top button now reads **"Explore work"**. It sits on one line and goes below the heading on phones.
- The duplicate "Explore all work" link at the bottom of the section is removed.
- The empty gap between the project title and summary on phones is removed.

### Home: service stack cards (`ui/stacking-card.tsx`)

- On phones the card was taller than the screen, so the **"Explore <service>"** button was cut off. To fix it:
  - the image height now scales with the screen
  - the description is limited to 3 lines on phones
  - the card is allowed a little more height
- The button is now visible on every card.

### /services (`src/app/services/page.tsx`, `globals.css`)

- **"1 → 5" (phones):**
  - The floating icon circles (triangle, chat bubble, code window) are hidden below 768px, so the section is clean text.
  - Desktop and tablet are unchanged.
- **Workflow line (phones):**
  - This was rebuilt. The line used to be a stretched SVG while the text was positioned by percentage, so the two drifted apart and the text ran over the line.
  - It is now a rail with a dot for each statement, in the same column as the text, so they can never collide.
  - Line height and letter spacing were also loosened for phones.

### Mobile menu (`ui/resizable-navbar.tsx`, `CornerNav.tsx`)

- **The menu used to grow upward off the top of the screen**, because it sat inside the fixed header. It now drops down from just under the header and scrolls on its own when it is taller than the screen.
- **Tapping anywhere outside the menu closes it.** Esc and changing page also close it.
- The page behind does not scroll while the menu is open.
- Tap targets are 44px tall.

### Round 1 (already in the audit doc)

- Duplicate home case-study images were replaced.
- /work images now fit phone screens.
- Home timeline padding was fixed.
- /services and /team horizontal tracks stack on phones.
- The service-page system diagram fits phones.

---

## Part 2: the round-2 plan

Round 3 completed items 1–8, 10–12 and 16. Still open:
- 9: heading scale
- 13: reduced-motion review
- 14: re-exported covers
- 15: higher-resolution team photos
- 17: social links are hidden until URLs exist See "Remaining to reach 9.5" above for the current list.

Ordered by score impact. The P-numbers refer to the audit doc.

### A. Mobile (7.8 → 9.5)

1. **Near-empty story screens on home (audit P1-1).**
   - Problem: the four one-line "bridge" statements ("Did it actually work?" and similar) are each a full screen of faint text on phones.
   - Fix: below 980px, render them as solid 50–60vh statement blocks at full opacity.
   - Same treatment for the blurred "If a process only works…" paragraph on /services.
2. **Text under 12px (P2-5).** Raise to 12px minimum on phones:
   - FIG captions
   - EXAMPLE pills
   - product eyebrows
   - stat labels
   - PROD tags
   - the 9px Why ADRIG SVG labels
3. **Footer (P2-6, P2-12).**
   - Links and breadcrumbs need 44px tap targets.
   - Collapse Explore and Legal into a two-column grid so the footer is about one screen tall on phones, not two.
4. **/work hero caption (P2-10).** Move the overlaid caption below the illustration on phones.
5. **/industries (P2-13).**
   - Let sector labels wrap instead of truncating.
   - Use 2 columns for the metric grid below 400px.
6. **Product carousel covers (see image prompts below).**
   - Problem: the home product cards are 4:5 portraits with the title over the top third, but the covers are 16:10 landscapes. Only the middle half of each picture shows, and people are cut.
   - Fix: generate the 4:5 versions below and point the cards at them.

### B. Layout consistency (7.0 → 9.5)

7. **One CTA before the footer (P1-2).** Every page ends with its own CTA and then the footer's "Have a problem worth engineering?" band. Keep one, everywhere.
8. **One section rhythm.** Use 96px between sections on desktop and 64px on phones, on every page. Case study pages have the largest gaps today (P2-8).
9. **One heading scale.** Section titles range from 26 to 38px on phones. Use `ds-h2` everywhere (P3-16).
10. **Thin pages.**
    - /products and /technologies each have one list and then a large empty band.
    - Fix: tighten the band, or add one visual anchor per item (P2-14).

### C. Motion and interaction (7.5 → 9.5)

11. **Snap the horizontal scrollers on desktop (P1-4).**
    - Problem: on /services and /team, stopping mid-scroll leaves half of two slides with cut headings.
    - Fix: settle on the nearest slide when scrolling stops.
12. **Capability lists.** Inactive rows are at 35% opacity. Use a readable grey (about 60%) instead (P2-11).
13. **Reduced motion.**
    - The /services workflow line has a static fallback, but it has not been checked on phones.
    - Check every pinned scene with reduced motion turned on.

### D. Visual polish (8.5 → 9.5)

14. **Re-export work covers at 2400px.** Today's covers are upscaled about 3× and look soft on large screens (P3-15).
15. **Team photos.**
    - The 8 photos are 640 × 800 and some faces are small in the frame.
    - Originals at 1600px or larger would let the leadership cards be crisp on retina screens.
16. **Remove the stock Unsplash fallback image** in `ProductsCarousel.tsx`. It is a non-ADRIG photo and should never show.
17. **Social icons in the footer link to "#".** Add the real LinkedIn, Instagram and X URLs, or remove the icons. Dead links read as unfinished.

### E. What I need from you

- **The other team photos.** The codebase has photos for only 8 people: Vijay, Sneha, Jerome, Nishaanth, Devadharsan, Sarakesh, Jagatheswar and Rohan. To show 16:
  - Drop the other 8 into `public/images/team/` as `firstname.webp`.
  - Use 640 × 800 or larger, portrait.
  - Send their names and roles.
  - I will add each person's face position.
- **The office location link** for the map on /contact. Today it is only a "Chennai, India" search link, and the footer has no location link yet. With the exact Google Maps link I can embed the map on the contact page and add the address to the footer.
- **Social profile URLs** (item 17).

---

## Image prompts (4:5 product cards)

Use these for the home product carousel.

**Format:**
- 1200 × 1500, 4:5 portrait, saved as `public/images/work/<slug>/card.webp`.

**Composition rules for every prompt:**
- Keep the top 35% calm: plain wall or soft background, because the title sits there in white.
- Keep the person and screen in the lower 65%.
- Keep faces fully inside the frame.

**Style line (append to every prompt):**

> Editorial flat illustration, clean navy ink outlines, monochrome blue palette (#0E5CEE royal blue, #0D1F3C navy, #DCEAFF pale blue, white), soft blue wash shading, minimal detail, no text, no logos, no real brand UI, calm professional mood, vertical 4:5 composition, generous empty space in the upper third.

The prompts:

1. **RBMS** (`southern-railways/card.webp`)
   > A railway control-room operator seen from behind and slightly to the side, sitting at a desk with a monitor showing a block schedule timeline, a wall track diagram with signals faintly visible above, upper third is plain control-room wall.
2. **BillsApp** (`billsapp/card.webp`)
   > A small-business owner with a moustache looking at a smartphone, a laptop beside him showing a bills list, a short stack of paper bills on the desk, potted plant in the background, upper third is a plain office wall.
3. **Aladdyn** (`aladdyn/card.webp`)
   > An operations lead leaning back relaxed with hands behind his head, a monitor in front showing a simple automated workflow of connected boxes and a play icon, a coffee mug on the desk, colleagues softly blurred far behind, upper third is soft open office space.
4. **Track-On** (`trackon/card.webp`)
   > A rail yard supervisor at a desk pointing at a monitor that shows a map with route pins and a connected line, a handheld radio on the desk, a window behind showing parked train wagons low in the frame, upper third is plain sky through the window.
5. **Dagala Analytics** (`dagala-analytics/card.webp`)
   > A textile operations analyst standing beside a screen with a rising forecast line chart, rolls of fabric stacked to one side, upper third is a plain warehouse wall.
6. **AI Rule Clarifier** (`rail-rules/card.webp`)
   > A rail field supervisor in a trackside cabin reading a tablet that shows a chat-style answer with a source card, a rule book on the table, window behind with a track and signal low in the frame, upper third is plain cabin wall.

**Wiring once the images exist:**
- In `ProductsCarousel.tsx`, change each card image from `cover.webp` to `card.webp`.
- It is a one-line change per product.

---

## Phase 2: automatic email on form submit

Today the contact form opens the visitor's own mail app with a pre-filled draft (`mailto:`). If they don't press Send, nothing arrives.

**Plan:**

1. **Endpoint.** Add a server route, `src/app/api/contact/route.ts`. It:
   - checks name, email and message
   - rejects spam with a hidden honeypot field and a per-IP rate limit
   - sends the enquiry
2. **Sending.** Use [Resend](https://resend.com). Its free tier is 3,000 emails a month, and it works natively on Vercel.
   - The alternative is Nodemailer with a Gmail app password. It is free, but Gmail limits it and messages are more likely to land in spam.
3. **Two emails per submission:**
   - one to the company inbox (the address you choose), with the enquiry and a reply-to set to the visitor
   - one short acknowledgement to the visitor ("We received your message and will reply within one business day")
4. **Configuration on Vercel.** These environment variables keep keys out of the code:
   - `RESEND_API_KEY`
   - `CONTACT_TO`: the receiving inbox
   - `CONTACT_FROM`: a sender on a domain you have verified, for example `hello@adrig.co.in`
5. **Form changes:**
   - the form posts to `/api/contact`
   - it shows sending, sent and error states inline
   - on an error it keeps the visitor's text, and the `mailto:` link stays as a fallback

**What you will need:** a Resend account, plus access to the adrig.co.in DNS so the sender domain can be verified. Without a verified domain, emails can only come from Resend's test sender.
