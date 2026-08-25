# Tourism Temagami — The Heart of the Forest

Official destination-marketing site for Temagami, Northeastern Ontario, presented as **The Route Map** — a hand-inked canoe-country survey in the tradition of the old Temagami paddling guides: an authored chart of Lake Temagami, neatline-framed sheets, field-photograph figures, and a red route drawn down the page as you read.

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

## Design system

Visual world: map paper `#F2EFE4`, pine ink `#22403A`, canoe-route red `#9E3B24`, lake blue `#31536B`; Amatic SC (hand-lettered caps) + Alegreya (guidebook serif). See `DESIGN.md` and `PRODUCT.md` for the recorded system and product context.

© Municipality of Temagami · Tredco
