---
name: Tourism Temagami
description: Official destination site for Temagami, Northeastern Ontario, drawn as a hand-inked canoe-route survey.
colors:
  paper: "#F2EFE4"
  paper-bright: "#F8F6EE"
  paper-deep: "#E7E2D2"
  plate-white: "#FCFBF5"
  ink: "#22403A"
  ink-soft: "#55685F"
  red: "#9E3B24"
  red-deep: "#7E2E1B"
  blue: "#31536B"
  ice: "#EEF2F2"
typography:
  display:
    fontFamily: "Amatic SC, cursive"
    fontSize: "clamp(5rem, 13vw, 11rem)"
    fontWeight: 700
    lineHeight: 0.85
    letterSpacing: "0.06em"
  headline:
    fontFamily: "Amatic SC, cursive"
    fontSize: "clamp(3.2rem, 6.5vw, 5.4rem)"
    fontWeight: 700
    lineHeight: 0.92
    letterSpacing: "0.03em"
  title:
    fontFamily: "Amatic SC, cursive"
    fontSize: "2.1rem"
    fontWeight: 700
    lineHeight: 0.95
    letterSpacing: "0.04em"
  body:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "1.06rem"
    fontWeight: 400
    lineHeight: 1.7
  label:
    fontFamily: "Alegreya, Georgia, serif"
    fontSize: "0.82rem"
    fontWeight: 500
    lineHeight: 1.7
    letterSpacing: "0.14em"
spacing:
  gutter: "76px"
  sheet-pad: "64px"
  section-y: "96px"
  grid-gap: "30px"
  row-gap: "14px"
components:
  button-blaze:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    typography: "{typography.title}"
    rounded: "0"
    padding: "12px 30px 10px"
  button-blaze-hover:
    backgroundColor: "{colors.red-deep}"
  nav-link:
    textColor: "{colors.ink}"
    padding: "4px 2px"
  nav-link-hover:
    textColor: "{colors.red}"
  portage-stamp:
    textColor: "{colors.red}"
    backgroundColor: "{colors.paper}"
    padding: "0 8px"
  sheet:
    backgroundColor: "{colors.paper-bright}"
    textColor: "{colors.ink}"
    rounded: "0"
    padding: "64px 64px 72px"
---

# Design System: Tourism Temagami

## Overview

**Creative North Star: "The Canoe-Route Survey"**

The whole site is one hand-inked survey of Temagami canoe country, drawn in the tradition of the old paddling guides. The page is the map paper itself — a warm cream sheet with a faint hand-drawn contour field running edge to edge — and every section is a neatline-framed survey sheet laid on that paper. A single red route line travels the left gutter down the entire document, drawing itself as the reader scrolls and stamping a portage mark at every sheet boundary. The hero is not a photograph: it is an authored SVG chart of Lake Temagami with water lining, contour hatching, a compass rose, a chart key, and a hand-lettered "Fig. 01 · not to scale" note.

The voice is two hands on one document: Amatic SC, a tall hand-lettered condensed script, does all display lettering, stamps, buttons, and navigation in bold uppercase; Alegreya, a warm guidebook serif, carries everything meant to be read — body text, ruled meta rows, and the italic water labels on the chart. Photography appears only as "plates": white-matted field photographs with Fig.-numbered captions, occasionally tilted a fraction of a degree as if pasted in. Organic wear is kept deliberately — coffee rings, a fish hook, tracked dirt, a mud scuff sit in the sheet margins, multiply-blended into the paper.

The world rejects the tourism-site defaults it was built against: no photo hero with cards on top, no generic interactive map widget, no rounded corners, no gradients, no pure white or pure black anywhere.

**Key Characteristics:**
- Everything is ink on paper: two paper tones, one ink, one accent red, one water blue.
- The red route line and its portage stamps are the site's connective tissue and its only scroll-driven motion.
- Sheets are framed by a double-rule neatline (border plus inset box-shadow rules), never by drop-shadow cards.
- Hand-lettered uppercase display against italic-serif cartographic labels.
- Square corners everywhere; slight rotations (stamps, plates, hero title) supply the hand-made warmth instead.
- Organic wear marks are a feature, not noise — kept from the field, blended into the paper.

## Colors

An ink-on-paper palette: two warm paper tones under one pine-dark ink, with a single route red for action and a lake blue reserved for water and winter.

### Primary
- **Route Red** (#9E3B24): the canoe route. Draws the gutter route line and the hero chart's route; marks Fig. numbers, portage stamps, nav hover state, link hover, "Open →" affordances, focus rings, and text selection. It is the page's only warm color and always means "the route / take action."
- **Route Red Deep** (#7E2E1B): pressed and hover state of the blaze button; the button's own border. Never used at rest elsewhere.

### Secondary
- **Lake Blue** (#31536B): water and winter only. Fills and lines the lake on the hero chart (at 0.16 fill-opacity with the waterline pattern over it), colors the italic water labels, and takes over the winter sheet — its neatline, Fig. numbers, and ice-hatch pattern.
- **Ice Sheet** (#EEF2F2): the winter sheet's cold paper, overlaid with a 45°-rotated blue ice-hatch line pattern (stroke #31536B at 0.10 opacity, 26px repeat).

### Neutral
- **Map Paper** (#F2EFE4): the page ground. Carries the faint contour-field background SVG (ink strokes at 0.055 opacity, 420px tile). Also the text color on red surfaces (button, selection).
- **Paper Bright** (#F8F6EE): sheet surfaces — every `.entry-inner`, the cartouche, the chart key, logo mats.
- **Plate White** (#FCFBF5): the whitest tone, reserved for photograph mats (plates) and widget wells; reads as a pasted-in card against the sheet.
- **Paper Deep** (#E7E2D2): recessed paper — image placeholders behind loading photos, the scrollbar track.
- **Pine Ink** (#22403A): all text, all neatlines, all chart linework. The single drawing ink.
- **Ink Soft** (#55685F): secondary ink — meta rows, captions, plate body copy, footer lines, register notes.

### Named Rules
**The One Route Rule.** Route red is scarce and always means the route or the action: route line, stamps, Fig. numbers, hovers, the one button. It never tints a background larger than a button.

**The Water Blue Rule.** Lake blue appears only where there is water or ice: the chart's lake, water labels, and the winter sheet's variant. It is never a second accent on summer sheets.

**The Faded Rule Rule.** Hairlines and dotted rules are never full-strength ink; they are mixed down with `color-mix(in srgb, currentColor/ink N%, transparent)` at 25–55%, so every rule reads as a drawn line, not a UI border.

## Typography

**Display Font:** Amatic SC (with cursive fallback) — Google Fonts, weights 400/700 loaded, only 700 used.
**Body Font:** Alegreya (with Georgia, serif) — weights 400/500/700 plus italics 400/500.

**Character:** A surveyor's hand and a guidebook's voice. Amatic SC is tall, narrow, uppercase, hand-lettered — it letters the map. Alegreya is warm and bookish — it writes the guide. Nothing else appears.

### Hierarchy
- **Display** (700, clamp(5rem, 13vw, 11rem), 0.85): the hero title only, rotated -2° over the chart, with a four-way paper text-shadow halo so it stays legible over linework (a recorded legibility adaptation).
- **Headline** (700, clamp(3.2rem, 6.5vw, 5.4rem), 0.92): sheet titles (`.entry-title`); the take-out close title runs clamp(3.4rem, 7vw, 6rem).
- **Title** (700, 2.1rem, 0.95): plate headings; the lead plate scales to clamp(2.6rem, 4vw, 3.6rem), register titles to clamp(2.2rem, 3.4vw, 3rem).
- **Body** (400, 1.06rem, 1.7): all reading copy; about body at 1.08rem, max 62ch. Plate body copy drops to 0.98rem in ink-soft.
- **Label** (500, 0.82rem, 0.14em tracking, uppercase, tabular-nums): the ruled rows — sheet meta lines, manifests, fact ledgers. Alegreya uppercase with a dotted rule-fill between the two ends of each row.

### Named Rules
**The Two Hands Rule.** Amatic SC is always 700, always uppercase, always tracked (0.03–0.16em); it never sets running text. Alegreya sets everything read; it never sets a heading.

**The Water Italic Rule.** Labels on water are always italic Alegreya (cartographic convention): chart water labels, chart-key entries, ledger notes, and the hero tag / close text.

**The Tabular Figure Rule.** Any row that carries numbers (rule rows, stamps, Fig. captions, nav numerals) sets `font-variant-numeric: tabular-nums`.

## Layout

The page is a single vertical survey. A fixed left **route gutter** (76px; 18px under 900px) reserves the margin where the red route line and portage stamps live; all section padding clears it (`padding-left: calc(var(--gutter) + 48px)`, +10px on mobile).

Sections are **sheets**: `.entry` provides 96px/104px vertical air, and `.entry-inner` is the framed sheet — max-width 900px for prose sheets, 1260px for `.wide` plate and register sheets, centered, padded 64px (40px/26px under 900px).

Inside the wide sheets:
- **Plate lead**: a 7fr/5fr grid (44px gap, items aligned end) pairing a 3:2 lead photograph with its text and a red-ruled data row.
- **Plate grid**: 6-column grid, 30px gap; the first two plates span 3 columns, the rest span 2. Under 1080px everything spans 3 (two-up); under 900px it is single-column. Winter uses `.plate-grid.two`, a plain two-column variant.
- **Registers** stack with 84px between them (60px mobile).

The fixed nav is a paper strip bottom-ruled in ink (2px) with a stacked paper seam shadow; `scroll-padding-top: 92px` keeps anchors clear of it. Breakpoints observed: **1080px** (plate grid two-up), **900px** (gutter collapse, burger nav, single column, chart key hidden, inline meta-stamps appear), **560px** (rule rows shrink and wrap; ledger notes wrap full-width).

**The Gutter Rule.** Nothing but the route line and portage stamps occupies the gutter; content never crosses into it.

## Elevation & Depth

Depth is drawn, not cast. Surfaces sit flat on the paper and are separated by **neatlines** — an ink border plus inset box-shadow rules that read as a double-ruled map frame (see Shapes). Real shadows exist in exactly three places, all soft and ink-tinted rather than black:

### Shadow Vocabulary
- **Plate lift** (`box-shadow: 0 10px 24px -10px color-mix(in srgb, var(--ink) 45%, transparent)`): under plates only — the pasted-photograph effect.
- **Cartouche lift** (`0 10px 26px -12px color-mix(in srgb, var(--ink) 50%, transparent)`, appended after its neatline insets): the hero cartouche floats slightly off the chart.
- **Nav seam** (`0 2px 0 0 var(--paper), 0 3px 0 0 color-mix(in srgb, var(--ink) 35%, transparent)`): a hard 1px double-rule seam, not a blur — the nav is a strip of the same paper.

### Named Rules
**The Drawn Depth Rule.** New surfaces get a neatline, not a shadow. A soft ink-tinted lift shadow is permitted only for the pasted-in artifacts (plates, the cartouche). Never a black or offset decorative shadow.

## Shapes

Square everything: **border-radius is 0 on every element** — buttons, sheets, plates, wells, stamps, images. The hand-made warmth comes from rotation and drawn irregularity instead:

- **Neatline frames**: the signature surface treatment. A 1.5px ink border with inset box-shadows building an inner rule — sheets use `inset 0 0 0 5px var(--paper-bright), inset 0 0 0 6px color-mix(in srgb, var(--ink) 45%, transparent)`; the chart key and widget wells use tighter 3px/4px insets; the cartouche 4px/5px. The winter sheet swaps ink for blue at 55%.
- **Rotation as texture**: portage stamps rest at -6° (inline meta-stamps -4°), one plate per grid tilts -0.7° (`.tilt-l`), the hero title -2°, the Fig. note -2°.
- **Hand filters**: authored SVG linework passes through an feTurbulence + feDisplacementMap "hand" filter (chart: baseFrequency 0.012, scale 7; wear marks use rougher per-mark variants) so no line is ruler-straight.
- **Dotted and dashed rules**: rule-fills are 1px dotted; hand-kept list rows are solid hairlines at 25% ink; the mobile nav uses dotted row separators.

**The Square Corner Rule.** No border-radius, ever. If a shape must soften, it rotates or gets the hand filter instead.

## Components

### Blaze Button (`.blaze-btn`)
The page's only button — the trail marker.
- **Shape:** square, 2px border in red-deep.
- **Primary:** route red fill, map-paper text; Amatic SC 700 at 1.5rem, 0.14em tracking, uppercase; padding 12px 30px 10px.
- **Hover / Active:** fill snaps to red-deep in 0.12s linear — binary, no lift, no scale.

### Ruled Row (`.rule-row`)
The survey's margin note: an uppercase Alegreya label row (0.82rem, 0.14em, tabular-nums) with a dotted `.rule-fill` leader stretching between left and right entries (nudged up -0.3em to sit like a baseline rule). Used for sheet meta lines, the cartouche manifest, fact ledgers (`dl` rows with bold right-aligned `dd`), and plate data rows (where the fill and value turn red).

### Portage Stamp (`.portage-stamp` / `.meta-stamp`)
A red-bordered (1.5px), red hand-lettered uppercase tag on paper, rotated -6°, marking each sheet boundary in the gutter ("P · 01" … "Take-out"). JS positions one per section and stamps it in on scroll: opacity 0 at rotate(-14°) scale(1.35) settling to rest in 0.28s. Under 900px the gutter stamps hide and an inline `.meta-stamp` variant (-4°) appears at the head of each sheet's meta row. Winter's stamp swaps red for blue.

### Plate (`.plate`)
A field photograph: plate-white mat (12px padding), hairline ink-mix border, plate-lift shadow; the image itself gets a 1px full-ink border, 4:3 (lead plate 3:2), paper-deep placeholder behind lazy loads. Caption is a hand-lettered ink-soft row with the Fig. number in red, below the image by default, above it on `.cap-top` plates; one plate per grid carries `.tilt-l`. **Winter variant** (`.plate-winter`): image border and Fig. number turn lake blue. Fig. numbering is continuous across the site (the chart is Fig. 01; plates run Fig. 02–09).

### Ledger List (`.ledger-list`)
The hand-kept registers: a 1.5px ink top rule, 25%-ink hairline row separators; each row a baseline flex of bold name, dotted fill, and a hand-lettered red "Open →" (`.ledger-go`). Row hover turns the name red and inverts the go-mark to red-on-paper (0.12s linear). Linkless entries use `.ledger-local` — ink-soft with a dotted 50%-ink border ("In town"). Optional italic `.ledger-note` for caveats.

### Widget Well (`.widget-well`)
The frame around third-party Whereabouts registers: plate-white, neatlined (3px/4px insets), min-height 130px, with a centered uppercase ink-soft label rendered by `::before` — "Loading the live register…" at rest, removed once JS marks the well `.loaded` (widget grew or populated its shadow root), or replaced with "Register unavailable — please check back." on `.failed` after ~28s of polling.

**Theme bridge.** The widget's markup and layout stay third-party, but its Panda CSS design tokens live on `:host`, and host-level custom properties set from this stylesheet (`.widget-well whereabouts-operators-widget { --wa-* }`) win over shadow `:host` defaults. The bridge re-inks: fonts → Alegreya everywhere; the neutral `--wa-colors-ink-0…1000` scale → plate white through pine ink (greenish tints, never gray); `--wa-colors-white/black` → plate paper / pine ink; blue/red/green accent scales → lake blue, route red, pine; cream scale → map paper; all radii → 0 (`full` → 2px) per the Square Corner rule; shadows → single ink-tinted drops. Never style widget internals by class — `wa-*` utility classes are build artifacts that can change on any widget release; tokens are the only supported surface. If a widget update repaints in Outfit or gray, the token names changed upstream: re-inspect the shadow styles and remap.

### Navigation (`.nav`)
Fixed paper strip, 2px ink bottom rule plus the seam shadow; the municipal logo sits in a paper-bright mat with a 30%-ink hairline. Links are Amatic SC 700, 1.3rem, 0.14em, uppercase, each prefixed by a red tabular numeral ("01 About"); hover turns text and a 2px bottom border red in 0.12s. Under 900px a square ink-bordered burger opens a full-screen paper index (2.4rem entries, dotted separators) sliding in from the right over 0.3s.

### The Hero Chart (signature)
An authored, full-viewport SVG chart of Lake Temagami (`viewBox 0 0 1440 900`, slice-fit), aria-hidden with the real heading in the overlay. Its anatomy is the world's reference drawing:
- **Defs as bare geometry:** lake and arm outlines are `<path>` defs; each water body is built from layered `<use>` elements — blue fill at 0.16 opacity, then the `waterline` pattern (a 120×14 blue wave line at 0.5 opacity), then a 2–2.2px ink stroke.
- **Hand filter** on all linework (feTurbulence fractalNoise 0.012 / displacement 7).
- **Vocabulary:** contour lines on land (1px ink at 0.12–0.16 opacity), pine symbols (1.3px ink strokes at 0.35), islands in paper fill with ink strokes, the red route (2.6px, round caps) with double-tick portages, red direction arrows, a filled red access dot and an open ink town circle.
- **Labels:** italic Alegreya on water (blue, tracked, rotated with the water), roman for settlements; hand-lettered Amatic notes for the compass "N" and the corner note "Fig. 01 · not to scale — after the old canoe guides."
- **Furniture:** compass rose (ink circle, quartered needle with paper-filled west/south/east points), the chart key (neatlined legend, hidden under 900px), and the title cartouche lower-left carrying the manifest rows, the homeland acknowledgement, and the blaze button.
- **The Real Features Rule.** The chart labels only real, verifiable features (Lake Temagami, Bear Island, North-West Arm, the town, access); no decorative invented geography or fictitious place names.

### The Route Line (signature)
One red 2.5px SVG path down the gutter for the full document height, rebuilt by JS on load/resize: it zigzags (amplitude ≤16px) to touch each section boundary. Its stroke-dash is tied to scroll progress via requestAnimationFrame, so the route draws itself as the reader travels; portage stamps ink in as their sheet is reached.

### Ephemera (`.object`)
Physical things left on the map, distinct from the multiply-blended wear marks: they cast drop shadows because they sit on the paper rather than soaking into it. Current set — two embroidered snowmobile patches on the Freeze-up sheet (a round felt patch: ink ground, paper thread, stitched dashed border, snowflake and generic sled, "TEMAGAMI / HARD-WATER SEASON" arc lettering; and a red rocker banner, "GROOMED TRAILS"); on the take-out sheet a paddle-repair order sheet (paper form, Alegreya labels, Amatic hand-filled answers, red rotated RECEIVED stamp) with a drawn steel nut and bolt beside it; a matchbook on the About sheet (route-red cover, pine glyph, "TEMAGAMI / the heart of the forest", classic "close cover before striking" fold band, striker strip, staple); and a wooden minnow lure on the Activities sheet (red head, ink back, paper belly, line-tie eye, two drawn treble hooks in steel gray). Rules: patch text stays generic and place-based — never a maker, club, or brand name; the order sheet carries no prices and no personal names; all ephemera are `aria-hidden`, `pointer-events: none`, z-index 2, positioned absolute in the section. The rocker and order sheet hide under 900px; the round patch and bolt shrink. Ephemera are seasoning like the wear marks — a sheet carries at most two objects.

### Named Rules (motion)
**The Surveyed-In Rule.** Content arrives once, on first view: below-fold elements start at opacity 0 / translateY(16px) and ink in over 0.6s with `cubic-bezier(0.16, 1, 0.3, 1)` (IntersectionObserver, unobserved after firing). Nothing re-animates.

**The Binary Hover Rule.** Hover states are instant ink decisions — color/background swaps at 0.12s linear. No lifts, scales, glows, or eased flourishes on hover.

**The Reduced-Motion Rule.** Under `prefers-reduced-motion: reduce`, everything is already in place: smooth scroll off, pre-states visible, stamps rested, the route fully drawn (`stroke-dashoffset: 0 !important`), all transitions ~0ms.

## Do's and Don'ts

### Do:
- **Do** frame every new surface with a neatline (1.5px ink border + paper/ink inset box-shadow rules) on paper-bright or plate-white.
- **Do** set all display lettering in Amatic SC 700 uppercase with tracking, and all reading text in Alegreya; italic Alegreya for anything "on the water."
- **Do** keep route red for the route and actions only, and lake blue for water and winter only.
- **Do** draw rules with `color-mix` fades (25–55% ink) — dotted for leaders, hairline for list rows.
- **Do** give numbered figures continuous Fig. numbers and tabular numerals.
- **Do** keep the route gutter clear and let JS rebuild the route path whenever the document height changes (e.g., after a widget loads).
- **Do** honour reduced motion by presenting the finished, fully-drawn state.

### Don't:
- **Don't** use border-radius, gradients, pure white (#FFF), or pure black (#000) — the palette's ten paper/ink tones are the whole material world.
- **Don't** cast decorative or black shadows; only the three ink-tinted shadows above exist (plates, cartouche, nav seam).
- **Don't** add invented or decorative geography to the chart — real, verifiable features only.
- **Don't** style Whereabouts widget internals; the well frame and its loading/failed states are the site's only claim on them.
- **Don't** alter the homeland acknowledgement — "Traditional Homeland of the Teme Augama Anishinabek" is client-supplied copy, preserved verbatim.
- **Don't** replace CDN imagery paths — photography and logos live on the client's Webflow CDN (`cdn.prod.website-files.com`).
- **Don't** ease hovers or animate on scroll beyond the route line and the one-time surveyed-in reveal.
