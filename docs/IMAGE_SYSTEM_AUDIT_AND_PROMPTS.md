# ADRIG Image System: v0.3 Order Sheet (41 audited + 6 new posters + 9 home cards)

**Status:** v0.3, 5 Dec 2026. Replaces v0.2.
**What this file is for:** you generate the images, put them in one zip in the structure in §6, and send it. I unzip it into the site. Every slot's size and shape is fixed here, so nothing gets cropped or letterboxed.

**Changes in v0.3**
1. A verdict on each of the 41 images you generated: **15 KEEP, 26 REDO** (§2).
2. **6 new hero posters for 2 pages** (§4):
   - 3 for **Data Analysis / Predictive Analytics** (`/services/predictive-analytics`)
   - 3 for **Data Engineering** (`/services/data-engineering`)

   I read "data ethics" in your message as Data Engineering, because there is no Data Ethics page. Tell me if you meant something else.
3. **9 home service cards**, one per service (§5). Today Data Analysis and Data Engineering share the same picture.
4. **Frames in the site are now thin** (already built, see §0): a 4px white mat and a 1px hairline. Each image is cut to its slot, so the image must be delivered at the slot's exact shape.
5. The service hero is now a **newspaper spread**: one lead poster, two stacked posters and hairline column rules.

---

## 0. Layout slots (the contract)

Every image goes into exactly one of these slots. **Generate at the "Export" size.** The frame is a fixed shape and the image is cut to fill it, so a different shape loses its edges.

| Slot | Where on the site | Frame shape | Export size | Per service | Text in image |
|---|---|---|---|---|---|
| **H**: hero poster | Service page top, newspaper spread: Fig. 01 is large, Fig. 02 and 03 are stacked on the right | **2:3 portrait** | **1200×1800** | 3 | Yes: headline only (2–3 lines, top-left) |
| **P**: problem scene | "The problem" section, right side of the pinned card (about 640×400 on screen) | **16:10 landscape** | **1600×1000** | 3 | **No** |
| **U**: use case | "Where it's used" cards, 2 side by side (about 600×450 on screen) | **4:3 landscape** | **1600×1200** | 2 | **No** |
| **C**: home card | Home page "Engineering intelligent enterprise capabilities" stacking cards, right side | **4:5 portrait** | **1200×1500** | 1 | **No** (the caption is HTML) |
| **S**: listing spot | `/services` listing | **1:1** | **1200×1200** | 1 | No |
| **SH**: listing hero | `/services` top | **1:1** | **1600×1600** | 1 page | No |

**Composition rules for every slot** (this is what made AA, GA and ML work):
- **Fill the canvas.** People and props fill **85–90% of the canvas height**. The main person is large: their head and shoulders take at least ⅓ of the height. No big white sky above and no empty strip below.
- **Bleed, no border.** Nothing is drawn around the image: no rounded card, no white margin, no drop shadow, no frame. The site adds the frame. Keep the background colour edge to edge.
- **Background:** flat `#F3F7FF` (the site's image tint) across the whole canvas. No transparency and no pure white, so the edges meet the frame cleanly.
- **Safe area:** faces and the key prop sit inside the central **84%**, an 8% margin on each side. Floor and props can run off the edges.
- **One moment, at least 2 props, a readable face.** The emotion is shown by the face and posture (a hand on the head, slumped shoulders, a raised hand, relief with hands behind the head) and not only by an icon.

---

## 1. What already works (keep it)

What **AA-01..05, GA-01..05 and ML-01..05** do right, so it can be copied:
- The person is **big and in the foreground** (desk, laptop and plant at the bottom; the head about 40% up the canvas).
- **The emotion is on the face:** stress in AA-01/02, guilt in GA-02, being unimpressed in GA-03, relief in AA-04/05.
- **Props tell the story without words:** the clock, the 3 tools linked by arrows, the binder with a cross, the hard-hat engineer with a rulebook.
- **Dense but organised:** 3–6 UI cards or icons arranged around the person, each meaningful.
- **Line weight, blue and navy** are the same across the set.

What the REDO set (DA, DE, CB, SD, WA, BC, SL) gets wrong:
- **Tiny people at the bottom edge** with a large empty canvas above. The person takes 20–30% of the height instead of 60%.
- **Blank, neutral faces.** "Outdated reports" and "Too many dashboards" look the same as "Revenue forecasting".
- **A floating chart window is the subject**, not a person in a situation.
- **The same 3-people-in-a-row composition** repeats (DA-01, DA-02, BC-05, BC-06, CB-01).
- **BC-01/02/03 (blockchain posters)** are mostly white space with a small headline and tiny figures. They don't fill a 2:3 poster.

---

## 2. Verdict on each of the 41 images

`Slot` uses the §0 codes. *Redo* means: regenerate with the §3 master prompt and the scene in §7.

| Code | Shown as | Slot | Verdict | Why |
|---|---|---|---|---|
| AA-01 | Disconnected apps and manual work | P | **KEEP** | Big stressed person, 3 tools, clear story |
| AA-02 | Repetitive tasks consuming employees | P | **KEEP** | Clock, stacked tasks, tired face |
| AA-03 | Manual follow-ups and pending tasks | P | **KEEP** | Phone, notifications, overload |
| AA-04 | Automated CRM updates and tasks | U | **KEEP** | Relief pose, robot as helper |
| AA-05 | Intelligent request routing | U | **KEEP** | Routing to 3 people reads at a glance |
| GA-01 | Confident AI answers without sources | P | **KEEP** | Two people, a tick against a cross |
| GA-02 | Sensitive business data exposure | P | **KEEP** | The "stop" gesture shows the emotion |
| GA-03 | Generic AI without business context | P | **KEEP** | Hard hat, rulebook, unimpressed face |
| GA-04 | Intelligent financial documents | U | **KEEP** | Clear, dense, on topic |
| GA-05 | Context-aware clinical protocol | U | **KEEP** | Doctor with a tablet, on topic |
| ML-01 | AI hype without a clear business case | P | **KEEP** | Meeting with a question mark, good |
| ML-02 | Successful prototypes that never ship | P | **KEEP** (weak) | Figures are a little small; acceptable |
| ML-03 | AI investment without aligned goals | P | **KEEP** (weak) | Same; acceptable |
| ML-04 | Intelligent demand forecasting | U | **KEEP** | Fine |
| ML-05 | Automated visual quality inspection | U | **KEEP** | Fine |
| DA-01 | Outdated business reports | P | **REDO** | 3 small neutral people, empty top half |
| DA-02 | Important anomalies going unnoticed | P | **REDO** | Same row-of-3 layout; the spike is too small |
| DA-03 | Too many dashboards, too few decisions | P | **REDO** | Person is tiny; the "noise" has no weight |
| DA-04 | Predictive railway track maintenance | U | **REDO** | Railway lines are faint; the worker is small |
| DA-05 | Retail revenue forecasting | U | **REDO** | Floating chart, no setting |
| DE-01 | Unreliable data pipelines | P | **REDO** | The 3 am night-alert idea is lost; mostly empty |
| DE-02 | Increasing cloud infrastructure cost | P | **REDO** | The bill isn't dramatic; faces are flat |
| DE-03 | Observable and reliable data | P | **REDO** | Icon row plus a small person, generic |
| DE-04 | IoT data collection and processing | U | **REDO** | No factory feel |
| DE-05 | Unified financial transactions | U | **REDO** | Icons in a line, no story |
| CB-01 | Automated customer support | U | **REDO** | Sparse; the robot is small; no customer moment |
| CB-02 | Internal knowledge assistant | U | **REDO** | Sparse; the technician is small |
| SD-01 | Automated billing and invoicing | U | **REDO** | Sparse; the owner is small |
| SD-02 | Fleet and asset management | U | **REDO** | Map window is the subject; no setting |
| WA-01 | Railway operational approvals | U | **REDO** | Train widget only; no control-room feel |
| WA-02 | Automated supply-chain reordering | U | **REDO** | Icon chain plus a tiny person |
| BC-01 | Poster: "One shared version of the truth" | H | **REDO** | About 70% white space; tiny headline and figures |
| BC-02 | Poster: "Fewer intermediaries. More trust." | H | **REDO** | Same |
| BC-03 | Poster: "Shared records. Shared confidence." | H | **REDO** | Same |
| BC-04 | Unverifiable audit trails | P | **REDO** | Sparse |
| BC-05 | Too many intermediaries | P | **REDO** | Row-of-3 again; no hand-to-hand moment |
| BC-06 | Conflicting business records | P | **REDO** | Row-of-3 again |
| BC-07 | Supply-chain traceability | U | **REDO** | Icon chain |
| BC-08 | Royalty and escrow settlement | U | **REDO** | Flat; no "same moment" relief |
| BC-09 | Trusted shared business records | S | **REDO** | Fine idea; figures too small for a 1:1 spot |
| SL-01 | Connected tools without manual work | SH | **REDO** | Sparse; the "human API" joke is missing |

**Count: 15 KEEP + 26 REDO = 41.**

> **One mismatch to decide:** AA-01..05 were drawn for *disconnected apps, repetitive tasks, follow-ups, CRM updates, request routing*. The AI Automation page copy says *Unstructured document avalanche, Linear headcount dependency, Brittle exception handling* (problems) and *Accounts payable, Insurance claims* (use cases). The images are good, so **I recommend changing the page copy to match them**. Tell me and I'll update the copy, or regenerate AA to match the current copy.

---

## 3. Master prompt v0.3 (paste in front of every scene)

```
STYLE: Flat 2D editorial vector illustration, modern SaaS marketing style, gentle workplace
humor. Match the attached reference images exactly: line weight, blue, faces, flat fills.
Palette only: royal blue #0E5CEE, deep navy #0D1F3C, light blue #DCEAFF, pale blue #EEF4FF,
white, natural muted skin tones. Clean navy outlines of one medium weight, flat fills,
at most one soft flat tint shadow per object.
PEOPLE: adult Indian office professionals, natural proportions, large and in the foreground,
expressive faces whose emotion is obvious at thumbnail size (stress, guilt, disbelief,
relief), simple blue/white/navy clothes.
COMPOSITION: one clear moment. The main person is BIG: head and shoulders fill at least a
third of the canvas height, figure placed slightly off-centre. People and props together
fill 85-90% of the canvas height; no empty sky above, no empty strip below. Desk, laptop,
mug and plant may run off the bottom edge. Three to six meaningful props or simplified UI
cards arranged around the person (UI uses grey placeholder bars, icons and ticks, never
words). Keep faces and the key prop inside the central 84%.
BACKGROUND: flat #F3F7FF across the entire canvas, edge to edge. No border, no frame, no
rounded card, no white margin, no drop shadow, no vignette.
ROBOT (only if the scene asks): small flat assistant, white body, navy outline, round dark
visor face, same line weight as people, supporting role, never the subject.
NEGATIVE: no text, no letters, no numbers, no logos, no watermark, no tiny figures at the
bottom of a large empty canvas, no row of three identical people, no floating chart as the
subject, no glossy 3D, no chrome humanoid, no robotic head, no glowing brain, no hologram,
no circuit board, no neon, no purple, no gradients, no isometric, no photorealism,
no dark background.
```

**Hero posters (slot H) only:** replace the first NEGATIVE item ("no text, no letters, no numbers") with:
`A bold headline at top-left in a clean grotesk sans-serif, 2–3 short lines, navy, last line in #0E5CEE: "<headline>". The headline block fills the top 28% of the canvas. The illustration fills the remaining 72% edge to edge. No other readable text.`
Proofread every headline. Image models misspell text.

**Size line to add at the end of each prompt:**
- H: `Portrait 2:3, 1200×1800.`
- P: `Landscape 16:10, 1600×1000.`
- U: `Landscape 4:3, 1600×1200.`
- C: `Portrait 4:5, 1200×1500.`
- S: `Square 1:1, 1200×1200.`
- SH: `Square 1:1, 1600×1600.`

**How to generate (ChatGPT):**
1. Use one chat per service.
2. Attach 2 references every time: **AA-01** and **GA-03** from your set. These are the best density examples.
3. Paste the master prompt, one scene, and the size line.
4. If the result comes out sparse, reply: *"Make the person twice as large, fill the canvas, remove the empty space, same style."*

---

## 4. NEW: 6 hero posters for 2 pages (slot H, 2:3, 1200×1800)

These replace the current posters on these two pages. The current ones mix sizes (2:3 and 4:5) and have a white border drawn into the image. In the newspaper spread, **Fig. 01 is shown large** and Fig. 02 and 03 at about half size, so put the strongest image in Fig. 01.

### 4.1 Data Analysis / Predictive Analytics: `predictive-analytics/hero-1..3`
| File | Fig. | Headline (baked in) | Scene |
|---|---|---|---|
| `hero-1.webp` | 01 (lead) | "Catch the issue / **before it becomes the meeting.**" | An operations manager at her desk spots a small rising line on her laptop and raises a hand calmly. In the glass-walled meeting room behind her, colleagues are still relaxed. A wall calendar shows next Monday circled. She is large, front-left; the laptop and a mug run off the bottom. |
| `hero-2.webp` | 02 | "A dashboard tells you yesterday. / **We help you see next.**" | An analyst looks out of a car windscreen that is shaped like a dashboard: the rear-view mirror shows an old bar chart, the road ahead shows a forecast line with a small flag. Both hands are on the wheel; confident. |
| `hero-3.webp` | 03 | "Raw data in. / **Decisions out.**" | A shop owner stands behind a counter holding a tablet that shows one clear upward arrow. Behind him, a staff member restocks exactly the shelf the arrow points to. Shelves fill the background edge to edge. |

### 4.2 Data Engineering: `data-engineering/hero-1..3`
| File | Fig. | Headline (baked in) | Scene |
|---|---|---|---|
| `hero-1.webp` | 01 (lead) | "Your data should arrive. / **Not get lost on the way.**" | A data engineer stands at a wall of simple pipes (navy outlines, blue joints), opening a valve. Clean blue flow runs from many small source icons (sheet, database, phone, factory) into one tidy tank labelled only with a tick. Calm, confident pose; he is large in the frame. |
| `hero-2.webp` | 02 | "The job said success. / **The report said nothing.**" | A puzzled engineer holds a printout with a big green-style tick (draw it in blue) in one hand and an empty report page in the other, looking between them. Laptop and coffee on the desk in front. |
| `hero-3.webp` | 03 | "One pipeline. / **Everyone on the same numbers.**" | Three colleagues (finance, sales, operations: lanyards, a folder, a headset) look at the same single chart on one big screen and nod. Relieved faces. The screen and people fill the frame. |

---

## 5. NEW: 9 home service cards (slot C, 4:5, 1200×1500, no text)

The caption ("Your support team has answered this question 847 times.") is HTML on the left of the card. The image is the visual joke only. Today **Data Analysis and Data Engineering both use `06-data-analysis.png`**; this set gives each service its own card.

| File | Service | Caption on the site (stays as HTML) | Scene |
|---|---|---|---|
| `home/card-chatbot.webp` | Chatbot | "…answered this question 847 times." | A support agent with a headset, deadpan, at a monitor fully covered in tally-mark sticky notes; one more note is in her hand. |
| `home/card-software.webp` | Software | "You fixed one bug. Its entire family lives here now." | A developer lifts his keyboard and finds several small cute beetles under it; disbelief. |
| `home/card-workflow.webp` | Workflow | "Your PDF has travelled farther than most employees." | A paper document with a passport and luggage tag is handed from desk to desk across an office; a tired traveller face drawn on the document. |
| `home/card-ai-automation.webp` | AI Automation | "Eight tabs. Seven repetitive tasks. One very tired human API." | A person with eight browser windows fanned around them, copying between two with both hands. |
| `home/card-generative-ai.webp` | Generative AI | "The AI sounds extremely sure. The documents strongly disagree." | A laptop showing one confident tick next to a stack of binders, each with a small cross; an employee looks between them. |
| `home/card-ai-ml.webp` | AI & ML | "Everyone has an AI roadmap. Nobody can explain where it is going." | A team in a small car whose windscreen is a whiteboard, all pointing different ways, with the map upside down. |
| `home/card-data-engineering.webp` | Data Engineering | "The pipeline ran successfully. Finding the data is a different story." | An engineer with a torch searching a maze of pipes, holding a notice with a tick. |
| `home/card-data-analysis.webp` | Data Analysis | "The insight is definitely here somewhere." | An analyst knee-deep in printed charts, holding one up to the light. |
| `home/card-blockchain.webp` | Blockchain | "Everybody has the correct transaction. Somehow none of them match." | Three people each proudly holding up their own receipt; the receipts are clearly different lengths. |

---

## 6. The zip: structure, names and manifest

**Zip name:** `adrig-images-v03.zip`. **Format:** WebP, quality 82–85. **Max size:** H 220 KB, P 200 KB, U 180 KB, C 200 KB, S/SH 160 KB. Kebab-case names only, with no spaces and no dates.

```
adrig-images-v03/
├── manifest.csv
├── ai-automation/            problem-1..3 (AA-01..03 KEEP), usecase-1..2 (AA-04..05 KEEP)
├── generative-ai-solutions/  problem-1..3 (GA-01..03 KEEP), usecase-1..2 (GA-04..05 KEEP)
├── ai-ml-development/        problem-1..3 (ML-01..03 KEEP), usecase-1..2 (ML-04..05 KEEP)
├── predictive-analytics/     hero-1..3 (NEW), problem-1..3 (DA-01..03 REDO), usecase-1..2 (DA-04..05 REDO)
├── data-engineering/         hero-1..3 (NEW), problem-1..3 (DE-01..03 REDO), usecase-1..2 (DE-04..05 REDO)
├── chatbot-development/      usecase-1..2 (CB-01..02 REDO)
├── software-development/     usecase-1..2 (SD-01..02 REDO)
├── workflow-automation/      usecase-1..2 (WA-01..02 REDO)
├── blockchain/               hero-1..3 (BC-01..03), problem-1..3 (BC-04..06), usecase-1..2 (BC-07..08)  all REDO
├── services/                 hero.webp (SL-01 REDO), spot-blockchain.webp (BC-09 REDO)
└── home/                     card-<service>.webp ×9 (NEW)
```

**What goes in the zip:**

| Part | What | Count |
|---|---|---|
| A | The 41 audited images: the 15 KEEP images re-exported at the §0 size (16:10 or 4:3, re-cropped or outpainted if needed) and the 26 REDO images | 41 |
| B | New hero posters: Data Analysis ×3, Data Engineering ×3 | 6 |
| C | New home cards | 9 |
| | **Total** | **56** |

**KEEP images must still be re-exported:** your 41 were generated at mixed sizes. Re-export each KEEP image at its §0 size. If it's the wrong shape, extend the `#F3F7FF` background ("outpaint") instead of squashing it.

**`manifest.csv`** (one row per file; I use it to place every image):
```
code,file,slot,service,status,alt
AA-01,ai-automation/problem-1.webp,P,ai-automation,KEEP,"Office worker juggling three disconnected apps by hand"
DAH-01,predictive-analytics/hero-1.webp,H,predictive-analytics,NEW,"Manager spotting a rising trend before the Monday meeting"
HC-chatbot,home/card-chatbot.webp,C,chatbot,NEW,"Support agent at a monitor covered in tally-mark sticky notes"
```
`alt` is a plain one-line description of the scene. I'll write any you leave empty.

Not in the zip (they stay as they are): the hero posters for Chatbot, Software, Workflow, AI Automation, Generative AI and AI & ML; the problem scenes for Chatbot, Software and Workflow; the 8 listing spots.

---

## 7. Scenes for the 26 REDO images (append to the §3 master prompt)

### Data Analysis (`predictive-analytics`)
- **DA-01 (P) Outdated reports:** A Monday meeting. The manager, large in the foreground, holds up a thick printed report while the wall calendar behind shows that page is from weeks ago (old dates crossed out). Two colleagues glance at their phones, worried. Table, mugs and papers fill the bottom.
- **DA-02 (P) Unnoticed anomalies:** A wall screen with one sharp blue spike. Everyone in the office is busy: one person on a call, one with coffee, one typing. Only a small office plant leans towards the spike. One person is large in the foreground, back half-turned, missing it.
- **DA-03 (P) Too many dashboards:** An analyst in a swivel chair, large, arms wide in a "so what do we do?" gesture, surrounded by a curved wall of twelve chart panels that fills the whole background.
- **DA-04 (U) Predictive track maintenance:** A railway engineer in a safety vest walks the tracks (bold perspective rails filling the lower half) holding a tablet that highlights one spot ahead with a small marker. Signal post and gravel are visible.
- **DA-05 (U) Retail revenue forecasting:** A store manager at the counter with a laptop showing one forecast line. Behind her, a staff member restocks the exact shelf the forecast points to. Shelves fill the background.

### Data Engineering (`data-engineering`)
- **DE-01 (P) Broken pipeline at night:** A data engineer sitting up in bed with a laptop on her knees, face lit by the screen, phone buzzing with an alert icon, the wall clock at 3. The bed, duvet and lamp fill the frame.
- **DE-02 (P) Cloud cost explosion:** A finance manager holds up a cloud bill that unrolls across the whole floor. The engineer beside him rubs the back of his neck, sheepish. Both large.
- **DE-03 (P) Observable pipeline (resolved):** The same engineer leans back, calm, with tea, looking at one clean flow diagram on a big screen (sources → pipe → one storage icon → chart).
- **DE-04 (U) IoT telemetry:** A factory floor with 3 machines in bold perspective sending simple signal lines into one tidy collector box. A supervisor in a hard hat checks a tablet in the foreground.
- **DE-05 (U) Unified transactions:** A finance analyst at a desk. Many small transaction cards (card, UPI, bank, cash icons) stream from the left and merge into one neat ledger on her big screen.

### Chatbot, Software, Workflow (use cases)
- **CB-01 (U) Customer support:** Split frame. Left: a customer at home on the sofa with a phone, smiling at an instant reply bubble. Right: the support agent in the office, relaxed, sipping tea, with the flat robot assistant beside the monitor.
- **CB-02 (U) Internal knowledge bot:** A field technician at an electrical panel asks a question on a tablet. A reply card with a small "document" icon appears, and he nods.
- **SD-01 (U) Billing engine:** A small-business owner sends invoices with one click and smiles. Behind her, a faded past version of herself drowns in paper bills.
- **SD-02 (U) Fleet dashboard:** An operations lead at one screen with a simple map and pins. Through the big window behind, trucks are lined up in a yard.
- **WA-01 (U) Railway block approvals:** A railway control-room operator in uniform approves a block request on a screen. A wall diagram of tracks with a train icon fills the background.
- **WA-02 (U) Supply-chain reordering:** A warehouse manager with a tablet watches shelves restock themselves. A delivery van backs in as a stock bar turns full; racks fill the frame.

### Blockchain
- **BC-01 (H) "One shared version / of the truth.":** Two partners on opposite sides of a desk look at the same single document on one shared screen. One tick between them; relaxed. The illustration fills the bottom 72%.
- **BC-02 (H) "Fewer intermediaries. / More trust.":** A woman at her laptop. Four empty approval circles turn into one tick. A long email thread collapses into one message.
- **BC-03 (H) "Shared records. / Shared confidence.":** Three representatives from different companies stand around one table and look at the same single ledger book, all nodding.
- **BC-04 (P) Unverifiable audit trails:** An auditor with a magnifying glass between towering folder stacks with mismatched stamps, holding two pages that don't agree.
- **BC-05 (P) Too many intermediaries:** One shipping document passes hand to hand along a long table (bank officer, broker, agent, clerk), each adding a stamp. The person at the far end checks a watch.
- **BC-06 (P) Conflicting records:** Three representatives each hold up their own printed spreadsheet with different bar heights, arguing politely across a table.
- **BC-07 (U) Supply-chain provenance:** A pharmacist scans a medicine box. A short line of 4 checkpoints (factory, truck, warehouse, shop) appears on the screen, all ticked.
- **BC-08 (U) Royalty and escrow:** Split frame. A musician and a distributor both receive the same payment notification at the same moment and both smile.
- **BC-09 (S) Trusted shared records:** Two partners give a thumbs-up across one shared document. A small chain-link and a tick float above it. The figures fill the square.

### `/services` listing
- **SL-01 (SH) "Your team shouldn't be the API between your tools":** An office worker between three laptops carries papers from one screen to the next, arms full, with a sticky note on her forehead. She is large and central, and the laptops fill the corners.

---

## 8. QA before zipping (per image)
- [ ] Exact export size from §0; nothing is drawn around the image; background `#F3F7FF` edge to edge.
- [ ] The main person is big (head and shoulders ≥ ⅓ of the height); there is no empty band above or below.
- [ ] The emotion is readable at thumbnail size.
- [ ] No text (posters: headline only, spelled correctly).
- [ ] Next to AA-01 it looks like the same illustrator.
- [ ] The file name and manifest row match §6.

## 9. After you send the zip
I unzip it into `public/images/services/<slug>/` and `public/images/home/`, point `src/content/services.ts` and the home cards at the new files, delete the old mixed-size folders, then rebuild and check every page at 1440, 1024 and 390 widths.
