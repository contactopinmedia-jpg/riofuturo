# UI Kit — Río Futuro Corporate Website

A high-fidelity, click-through recreation of the Río Futuro Procesos B2B marketing
site. It composes the design-system primitives (`Button`, `Badge`, `Card`, `Stat`,
`Input`, `Checkbox`) — it does not re-implement them.

## Run
Open `index.html`. It loads React + Babel + the compiled `_ds_bundle.js`, then mounts
the screens. Navigation is in-memory (no routing).

## Screens
- **HomeScreen** — full-bleed Patagonia hero, navy stats band, berry cards, certifications, field-to-table feature, Bueno Farms callout.
- **BerriesScreen** — full product catalog with conventional/organic tonnage.
- **ProcessScreen** — technology steps + sustainability / Social Berry story.
- **ContactScreen** — quote-request form with success state + contact card.
- **Header / Footer** — shared chrome; footer carries the Bueno Farms submark.

## Notes
- Copy and figures are drawn from the 2026 Corporate Press deck (capacity, markets, certifications, contacts).
- Imagery is the brand's own photography under `assets/photos` + `assets/packshots`.
- Two registers coexist: Río Futuro navy chrome, Bueno Farms green for the product brand.
