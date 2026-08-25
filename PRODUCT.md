# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Stack

Static HTML/CSS/JS (user-confirmed). Single-page site, deployable on GitHub Pages from a public repo named `tourism-temagami`. No build step, no framework.

## Users

Primary: travellers researching a wilderness trip to Temagami, Northeastern Ontario — paddlers, anglers, hunters, campers, snowmobilers, families booking lodges and youth camps. They arrive from search or referral, mostly deciding whether Temagami is their destination and which operators to contact. Secondary: local operators and the Municipality, who need their businesses accurately listed and linked.

## Product Purpose

Official destination-marketing site for Tourism Temagami. It sells the place (hero, about, activities), routes visitors to real businesses (accommodations, outfitters, restaurants, shopping, camps, parks, marinas, arts, visitor centre), and surfaces events. Success = a visitor plans a trip and clicks through to an operator.

## Positioning

Temagami's factual claims, which the site must carry accurately: 2,400 km of canoe routes, ancient old-growth pine forests, deep clear-water lakes, the Temagami Fire Tower, year-round seasons (summer paddling through winter snowmobiling and ice fishing). Tagline in use: "The Heart of the Forest." The land is the Traditional Homeland of the Teme-Augama Anishnabai — this acknowledgement appears in the hero and must be preserved.

## Operating Context

- Content was originally authored as a Webflow embed; image assets live on the Webflow CDN (`cdn.prod.website-files.com`) and remain the image source.
- Business listings for most categories render via Whereabouts operator widgets (`whereabouts-operators-widget` custom elements, script at `api.prod.next.whereabouts.tech/embeddable/widget/operator/main.js`) — these must keep working.
- Events section is a placeholder awaiting a Whereabouts events embed.
- Restaurants & Special Event Spaces and Visitor Centre categories are hand-maintained lists with external links (some entries have no website).
- Whereabouts is TNB's own destination-management software; widget IDs and access ID in the source are real and must be preserved verbatim.

## Capabilities and Constraints

- Content and section lineup are locked in substance (user: "keep content, redesign freely") — all facts, listings, widgets, and logos preserved; minor copy polish permitted where it clearly improves.
- Nav anchors: About, Activities, Places, Events, plus a Plan Your Trip CTA.
- Footer logos: Municipality of Temagami (nav) and Tredco (footer), both from the Webflow CDN.
- Eight activity cards (canoeing/kayaking, hiking, fishing & hunting, backcountry camping, bushplane, nature & wildlife, snowmobiling, ice fishing) with CDN photography.
- The two CTA buttons ("Plan Your Trip", "Contact Us") currently link to `#` — no confirmed destinations; do not invent URLs.
- © 2026 Municipality of Temagami.

## Brand Commitments

Client: Municipality of Temagami with Tredco (Temagami economic development). Tagline "The Heart of the Forest" is in active use. No further binding palette/typography was specified; the previous embed's look (navy/gold Inter) is explicitly open to replacement — this is a redesign.

## Evidence on Hand

Real photography on the Webflow CDN (hero, 8 activity images, about/CTA backgrounds, 2 logos) — URLs recorded in the original source and carried into the build. Real operator names and URLs for restaurants and visitor centre. Live Whereabouts widget IDs. No testimonials, stats, or awards on hand — do not fabricate any.

## Product Principles

1. The wilderness is the product — photography and place-claims carry the persuasion; the interface should frame them, not compete.
2. Every category of visitor (summer paddler to winter sledder) must find their season represented; this is a year-round destination.
3. Operator click-through is the conversion — listings and widgets are load-bearing, not filler.
4. Respect the Teme-Augama Anishnabai homeland acknowledgement as first-class content.
5. No fabricated claims, stats, or operators — the municipality's credibility rides on accuracy.
