# Tourism Temagami — The Heart of the Forest

Official destination-marketing site for Temagami, Northeastern Ontario, presented as **The Trip Log** — one continuous canoe-trip ledger: dated entries, tipped-in photo plates, ruled route data, and a red route line drawn down the page as you read.

Built as a dependency-free static site: `index.html` + `styles.css` + `app.js`. No build step.

## Run locally

```bash
npx serve .
```

Then open the printed localhost URL.

## Deploy

Any static host works. For GitHub Pages: Settings → Pages → deploy from the `main` branch root.

## Live integrations

- **Whereabouts operator widgets** power the Accommodations, Outfitters, Shopping, Youth Camps, Camping & Parks, Marinas & Houseboats, and Arts registers (`whereabouts-operators-widget` custom elements; module script loaded from `api.prod.next.whereabouts.tech`).
- **Restaurants & Special Event Spaces** and the **Visitor Centre** are hand-kept ledgers in the HTML.
- Photography and logos load from the existing Webflow CDN asset store.

## Placeholders awaiting real values

- `Plan Your Trip` and `Contact Us` buttons in the closing section link to `#` (`data-placeholder` attributes mark them) — set real destinations.
- The Events section is a labelled slot for the Whereabouts events embed — replace the `.embed-slot` block with the embed code when ready.

## Design system

Visual world: spruce buckram `#1E2B20`, chart paper `#EDF2EE`, canoe-hull red `#B3402A`; Big Shoulders Display (display caps) + Courier Prime (log voice). See `DESIGN.md` and `PRODUCT.md` for the recorded system and product context.

© Municipality of Temagami · Tredco
