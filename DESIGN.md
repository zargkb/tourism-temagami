---
name: Tourism Temagami
description: Official destination site for Temagami, Northeastern Ontario, composed as one continuous canoe-trip logbook.
colors:
  spruce: "#1E2B20"
  spruce-deep: "#131C15"
  paper: "#EDF2EE"
  paper-mat: "#F7FAF6"
  paper-deep: "#DFE8E1"
  paper-soft: "#AFC2B2"
  ink: "#17211A"
  ink-soft: "#47584C"
  red: "#B3402A"
  red-deep: "#8F3220"
  red-light: "#E29A86"
  lamp: "#E8B04B"
  buckram-plate: "#1A2620"
typography:
  display:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(4.2rem, 11vw, 9rem)"
    fontWeight: 800
    lineHeight: 0.86
    letterSpacing: "0.015em"
  headline:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "clamp(2.6rem, 5.4vw, 4.6rem)"
    fontWeight: 800
    lineHeight: 0.95
    letterSpacing: "0.01em"
  title:
    fontFamily: "Big Shoulders Display, Arial Narrow, sans-serif"
    fontSize: "1.65rem"
    fontWeight: 700
    lineHeight: 1
    letterSpacing: "0.02em"
  body:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.75
  label:
    fontFamily: "Courier Prime, Courier New, monospace"
    fontSize: "0.78rem"
    fontWeight: 400
    lineHeight: 1.75
    letterSpacing: "0.12em"
rounded:
  none: "0px"
spacing:
  gutter: "76px"
  gutter-narrow: "18px"
  entry-top: "110px"
  entry-bottom: "120px"
  plate-gap: "30px"
  plate-mat: "12px"
components:
  button-stamp:
    backgroundColor: "transparent"
    textColor: "{colors.red}"
    rounded: "{rounded.none}"
    padding: "15px 30px"
  button-stamp-hover:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
  button-stamp-solid:
    backgroundColor: "{colors.red}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "15px 30px"
  button-stamp-solid-hover:
    backgroundColor: "{colors.red-deep}"
    textColor: "{colors.paper}"
  button-stamp-night:
    backgroundColor: "transparent"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "15px 30px"
  button-stamp-night-hover:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.spruce-deep}"
  plate:
    backgroundColor: "{colors.paper-mat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "12px 12px 16px"
  plate-dark:
    backgroundColor: "{colors.buckram-plate}"
    textColor: "{colors.paper}"
    rounded: "{rounded.none}"
    padding: "12px 12px 16px"
  widget-well:
    backgroundColor: "{colors.paper-mat}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "22px"
  portage-stamp:
    backgroundColor: "{colors.paper}"
    textColor: "{colors.red}"
    rounded: "{rounded.none}"
    padding: "3px 7px"
---

# Design System: Tourism Temagami

## Overview

**Creative North Star: "The Trip Log"**

The whole site is one continuous canoe-trip ledger: dated entries instead of marketing sections, tipped-in photo plates instead of hero images and card grids, ruled route data beside every claim. The surfaces are physical materials — spruce buckram (the dark board of the log's cover, textured with an inline SVG noise grain) and cool chart paper (a green-white ground with faint horizontal ruled lines every 35px). One canoe-hull-red route line is drawn down a reserved left gutter for the full height of the page, crossing a portage stamp at every section boundary, and the log closes on a single lantern-lit night page. The build deliberately refuses the tourism-site defaults: no full-bleed hero, no rounded cards, no soft pastel gradients.

States are binary and inked: an element is stamped on the page or it is not. Hover flips outline stamps to solid red in 0.12s linear — no soft fades, no translucent in-betweens. Quantities (2,400 km, coordinates, entry counts) always sit at the end of a dotted ruled row, set in tabular figures, like a line in a manifest.

**Key Characteristics:**
- Two voices only: Big Shoulders Display in heavy uppercase for headings; Courier Prime for every other word on the page.
- One accent: canoe-hull red carries the route line, stamps, plate numbers, links, buttons, selection, and focus.
- Square corners everywhere; borders and dotted rules do the structural work, not shadows or radius.
- Materials, not surfaces: grained dark buckram for cover/winter/night pages, ruled chart paper for daytime entries.
- Motion happens once, on arrival — ink-in, stamp settle, route draw — then the page holds still.

## Colors

A three-material palette — dark spruce board, cool chart paper, canoe-hull red — with a single gold exception on the last page.

### Primary
- **Canoe-Hull Red** (#B3402A): the log's only accent. The route line, portage stamps, plate numbers, stamp buttons, ledger "Open →" actions, hovered scrollbar thumb, text selection, and focus outlines. It marks route, data, and action — never large decorative fields.
- **Hull Red Deep** (#8F3220): the pressed state — solid stamp buttons darken to it on hover/active.
- **Hull Red Light** (#E29A86): red's legible form on dark buckram — nav entry numbers, dark portage stamps, dark plate numbers.

### Secondary
- **Lantern Gold** (#E8B04B): appears exactly once, as the radial lantern glow on the closing night page (at 24% → 8% → transparent). Never used as text, border, or button color.

### Neutral
- **Spruce Buckram** (#1E2B20): the dark board — hero cover and winter (freeze-up) section backgrounds, scrollbar thumb.
- **Spruce Deep** (#131C15): the darkest board — fixed nav bar, night page background, night-button hover text.
- **Chart Paper** (#EDF2EE): the light page ground and the text color on all red/dark fills. Cool and green-tinged, never cream.
- **Paper Mat** (#F7FAF6): the brighter mat behind tipped-in plates and widget wells.
- **Paper Deep** (#DFE8E1): scrollbar track and the placeholder ground behind plate images while they load.
- **Paper Soft** (#AFC2B2): muted ink on dark grounds — nav links at rest, meta rows and captions on buckram/night pages.
- **Typewriter Ink** (#17211A): body text on paper. Ruled lines on chart paper are this ink at 6%.
- **Ink Soft** (#47584C): secondary ink — meta rows, plate captions, plate body copy, loading labels.
- **Buckram Plate** (#1A2620): the mat of dark plates on the freeze-up spread (the one tokenless hex in the stylesheet, recorded here).

### Named Rules
**The One Red Line Rule.** Red means route, data, or action. It is drawn in lines, borders, stamps, and type — never poured as a background field larger than a button.

**The Cold Paper Rule.** The light ground is cool green-white chart paper (#EDF2EE) with 1px ruled lines every 35px (ink at 6%). Never cream, never warm beige, never pure white.

**The Lantern Rule.** Lantern Gold exists only in the closing night page's radial glow. A second gold anywhere else breaks the log's ending.

## Typography

**Display Font:** Big Shoulders Display (with Arial Narrow, sans-serif) — weights 600/700/800 loaded; 700 and 800 used.
**Body Font:** Courier Prime (with Courier New, monospace) — 400, 700, and 400 italic loaded and used.

**Character:** A field ledger written by someone with a rubber stamp kit: towering condensed uppercase headings pressed onto the page, with every other word — body, labels, captions, buttons, navigation — in the typewriter's monospace log voice. There is no third face and no neutral UI sans anywhere.

### Hierarchy
- **Display** (800, clamp(4.2rem, 11vw, 9rem), 0.86 line-height, uppercase): the hero title only — TEMAGAMI stamped across the cover.
- **Headline** (800, clamp(2.6rem, 5.4vw, 4.6rem), 0.95, uppercase, `text-wrap: balance`): entry titles (h2). The night page variant runs clamp(2.8rem, 6vw, 5.4rem).
- **Title** (700, 1.65rem, 1.0, uppercase): plate headings (h3). Scales up for lead plates (clamp(1.9rem, 3vw, 2.7rem)) and register titles (clamp(1.7rem, 2.6vw, 2.4rem)).
- **Body** (400, 1rem, 1.75): Courier Prime running text. Entry bodies cap at 62ch; ledger notes are the only italic use.
- **Label** (400–700, 0.78rem, 0.12em tracking, uppercase, `font-variant-numeric: tabular-nums`): the ruled-row grammar — entry meta, manifests, data rows. Denser cousins: plate captions 0.72rem, nav links 0.74rem/700/0.16em, buttons 0.82rem/700/0.16em, portage stamps 0.6–0.62rem/700/0.1em.

### Named Rules
**The Two Voices Rule.** Big Shoulders Display speaks only in headings, always uppercase, always heavy (700–800). Courier Prime says everything else. No third typeface, ever.

**The Ruled Quantity Rule.** Every factual claim gets a ruled row: uppercase mono label, dotted leader line (`1px dotted` currentColor at 38%, baseline-aligned via `translateY(-0.3em)`), right-set bold value in tabular figures. Claims never float in prose alone when a quantity exists.

## Layout

The page is a single vertical logbook with a reserved route gutter. A fixed `--gutter` (76px desktop, 18px at ≤900px) is held on the left edge of every section for the full-height red route line; all entries pad left by `gutter + 48px` (desktop) or `gutter + 20px` (mobile).

- **Entries (sections):** `padding: 110px 48px 120px` desktop, `84px 24px 90px` at ≤900px. Content columns: 860px max for prose entries, 1220px for `wide` spreads (activities, winter, places).
- **Hero:** `min-height: 100svh`, two-column grid (1.04fr / 0.96fr, 64px gap) — text left, tipped-in plate right; collapses to one column at ≤900px.
- **Plate spreads:** a lead story grid (7fr / 5fr, 44px gap, items aligned `end`) followed by a 6-column plate grid, 30px gap — first two plates span 3 columns, the rest span 2. At ≤1080px all plates span 3; at ≤900px everything is one column. The winter spread uses a 2-column variant (`plate-grid.two`).
- **Breakpoints:** 1080px (plate grid loosens), 900px (gutter narrows to 18px, gutter stamps swap to inline meta stamps, nav collapses to burger overlay, grids stack), 560px (ruled rows shrink to 0.68rem and wrap, manifest values drop below their labels left-aligned, ledger rows wrap, night CTAs stack full-width to 300px max).
- **Fixed nav:** dark spruce-deep index bar, `scroll-padding-top: 92px` keeps anchors clear of it; its measured height feeds the mobile overlay seam via `--navh`.

## Elevation & Depth

The system is flat by conviction. Depth comes from material changes (buckram vs. chart paper), 1px borders, and dotted rules — not shadows. The single exception: tipped-in plates cast a soft drop shadow to read as physical photographs mounted on the page.

### Shadow Vocabulary
- **Plate lift** (`box-shadow: 0 10px 26px -8px` spruce-deep at 30%): under every light plate.
- **Dark plate lift** (`box-shadow: 0 12px 30px -8px rgba(0,0,0,0.5)`): under dark plates on buckram spreads.

### Named Rules
**The Tipped-In Rule.** Only plates cast shadows, because only plates are physical objects sitting on the page. Buttons, wells, nav, and stamps are printed flat.

## Shapes

Corners are square everywhere; `border-radius` does not appear in the stylesheet. Form language is drawn: solid 1px borders on plates and wells, 2px solid borders on stamp buttons, 1.5px borders on stamps and ledger actions, 2px dashed on the awaiting-embed slot, and 1px dotted leaders and dividers throughout. Rotation is the signature gesture, strictly rationed: portage stamps sit at −6° (inline meta stamps −4°), and at most one plate per spread tilts −0.7° (`.tilt-l`; the hero plate shares the tilt). Hairline borders on dark grounds are drawn with `color-mix` transparencies of paper; on light grounds, of ink.

## Components

### Stamp Buttons
Rubber-stamp CTAs: uppercase Courier Prime 700, 0.82rem, 0.16em tracking, 15px 30px padding, square corners, `2px solid` border.
- **Outline (default):** transparent fill, red border and text; hover/active floods solid red with paper text (0.12s linear).
- **Solid (`stamp-btn-solid`):** red fill, paper text; hover darkens to red-deep. Used for the primary action per page (hero “Begin the route ↓”).

### Ruled Rows
The log's data grammar (`.rule-row` + `.rule-fill`): flex baseline row, 14px gap, uppercase 0.78rem mono at 0.12em tracking, tabular numerals, dotted leader filling the middle. Used for entry meta lines, the hero manifest, ledger facts (`<dl>` rows with bold right-set `<dd>`), data rows (red value, red-tinted leader at 55%), and register notes (red bold count).

### Plates
Tipped-in photographs: paper-mat mat with 12px padding (16px bottom), 1px ink-mix border, soft lift shadow. Inside: the photo in a 1px solid-ink frame at a fixed aspect ratio (4/3 grid plates, 3/2 lead, 5/4 hero) with `object-fit: cover` over a paper-deep ground; an uppercase caption row pairing a red bold plate number ("Plate No. 04") with a place note; optionally a display-face h3 + soft-ink body. Caption order is movable (`cap-top` puts it above the image). Dark variant (`plate-dark`) swaps to the buckram-plate mat, paper text, red-light plate numbers, and the heavier shadow.

### Portage Stamps
Section-boundary marks in two forms. **Gutter form:** built by JS at each section's top in the route gutter — 0.6rem mono 700 uppercase, red text, 1.5px red border, paper background, rotated −6°; `on-dark` swaps to spruce-deep background with red-light ink for buckram sections. Labeled "P · 01" through "P · 05", closing with "Take-out". **Inline form (`.meta-stamp`):** the same stamp folded into entry-meta rows at ≤900px when the gutter narrows — 0.62rem, 2px 8px padding, −4° rotation, red-light on night pages.

### Navigation
Fixed spruce-deep index bar: the Municipality logo boxed on a paper chip; numbered index links ("01 About") in 0.74rem mono 700 uppercase, paper-soft resting, paper + 2px red underline on hover; red-light entry numbers in tabular figures. At ≤900px it becomes a burger (2px paper-soft border, three 2px bars) opening a full-screen spruce-deep overlay sliding in from the right (0.3s ease-out): links jump to Big Shoulders 2rem over dotted dividers. Body scroll locks while open.

### Ledger Lists
Hand-kept registers: borderless list with a 1px top rule and 1px ink-mix dividers (30%/18%). Each row is a baseline flex of bold name, optional italic note, dotted leader, and an uppercase red "Open →" action chip; hovering the row turns the name red and inks the chip solid red. No-link entries swap the chip for a dotted-bordered soft-ink "In town" tag.

### Widget Wells
Frames for third-party Whereabouts operator widgets: 1px ink-mix border on paper-mat, 22px padding, 130px min-height. A centered uppercase label reads "Loading the live register…" via `::before` until JS marks the well `loaded` (widget grew past 60px or populated its shadow root, polled every 700ms); after ~28s unresolved wells become `failed` and the label switches to "Register unavailable — please check back." Widget internals are third-party and not styled by this system.

### Marginalia
Organic wear inked onto the paper grounds, rationed to five marks sitewide: a coffee-cup ring (About, upper right), a fish hook and a tracked-dirt cluster (Activities), and a smaller cup ring plus a dried-mud scuff (Places). Each is an inline SVG in warm browns (#7A4A28 coffee, #5B4A38/#6B5643 dirt) at 12–26% opacity, roughened with feTurbulence displacement, positioned absolute behind the content (z-index 0 under the entry-inner at z-index 1), `mix-blend-mode: multiply`, `pointer-events: none`, `aria-hidden`. At ≤900px the two Places marks hide and the rest shrink. Add new marks sparingly — wear is a seasoning, never a pattern fill.

### The Lantern Night Page
The log's last page: spruce-deep ground with a fixed radial lantern glow (640×500px ellipse at 50%/34%, lamp at 24% → 8% → transparent), centered content column (780px), paper display title, paper-soft text and a footer above a dotted paper rule with the boxed Tredco logo. This composition exists once, at the close.

### Motion Grammar
One authored grammar, all riding `--ease-out: cubic-bezier(0.16, 1, 0.3, 1)`:
- **Ink-in:** content blocks below the fold start at opacity 0 / 16px down (`.pre`) and settle (`.inked`) over 0.6s when 12% enters the viewport — once, never re-run.
- **Stamp settle:** portage stamps arrive at −14° / scale 1.35 and press to −6° / scale 1 over 0.28s as the reader scrolls past their section.
- **Route draw:** the red gutter path (2.5px stroke, zig-zagging toward each section boundary) draws with scroll progress via stroke-dashoffset, rAF-throttled; it rebuilds on resize and after widgets load.
- **Binary hovers:** color/background flips are 0.12s linear — an ink stamp, not a fade. The mobile index slides 0.3s ease-out.
- **Reduced motion:** everything pre-inked, stamps resting at −6°, route fully drawn, smooth scroll off, all transition/animation durations forced to 0.01ms.

### Browser Surfaces
The parts the browser draws are re-inked to match: selection is red with paper text; `:focus-visible` is a 2px red outline offset 3px; the scrollbar is a 12px spruce thumb (red on hover) inset 2px on a paper-deep track (`scrollbar-width: thin` on Firefox). The favicon is the spruce/red route-triangle mark.

## Do's and Don'ts

### Do:
- **Do** put every quantity in a ruled row — dotted leader, tabular numerals, bold right-set value (The Ruled Quantity Rule).
- **Do** treat photographs as plates: matted (12px), double-bordered, numbered in red, captioned in uppercase mono, at a fixed aspect ratio.
- **Do** keep hover and active states binary — full flips to solid red or full inversions, 0.12s linear.
- **Do** mark new sections with a portage stamp (gutter form ≥900px, inline meta-stamp form below) and keep them on the route line's path list.
- **Do** box any white-ground logo on a paper chip with a hairline border when it sits on buckram.
- **Do** draw hairlines with `color-mix` transparencies of ink (on paper) or paper (on buckram) so rules stay material-relative.

### Don't:
- **Don't** use `border-radius`, ever — the log has no rounded corners.
- **Don't** introduce a third typeface, a neutral UI sans, or lowercase display headings.
- **Don't** pour red as a background larger than a button, and don't use Lantern Gold outside the night page's glow.
- **Don't** warm the paper — no cream, beige, or pure-white grounds.
- **Don't** shadow anything except plates; nav, buttons, wells, and stamps print flat.
- **Don't** add looping or scroll-repeating animation; motion runs once on arrival, and the route draw is the only scroll-bound effect.
- **Don't** restyle Whereabouts widget internals or move images off the Webflow CDN — both are bound constraints, framed by wells and plates instead.
