# Río Futuro Procesos · Bueno Farms — Design System

A two-brand design system for **Río Futuro Procesos**, a Chilean exporter of premium
frozen berries, and its retail submark **Bueno Farms**.

> **Sweetness from Southern Patagonia**

---

## 1 · Company context

**Río Futuro Procesos** grows, adds value to and exports premium **frozen** berries
(blueberries, raspberries, strawberries, blackberries, cherries + mixes), conventional
and organic, from **Río Bueno, Región de Los Ríos** — southern Chilean Patagonia.
Young company (plant acquired 2020–22, own brand since 2023) in a professionalisation
and expansion phase, already shipping to Japan, Korea, Australia, the US, Europe and
South America. Annual capacity ~8,500 tons; ~167 collaborators; the most demanding
certifications (BRC, Halal, Kosher, Vegan, Gluten-free, Organic NOP/COR).

**Bueno Farms** is the company's own retail brand — "frozen better than fresh" —
offering retail-ready formats and blends (Berry Mix, Berry Cherry, Forest Berry).

### The two registers (this is the heart of the system)
- **Río Futuro = corporate.** Navy/azul (`#1A5275`), clean line-art, architectural
  whitespace, big confident figures. Serious, reliable, credible to an international
  B2B buyer. Used for the company, the website, certifications, logistics, sales.
- **Bueno Farms = product.** Forest green (`#065408`) + lime (`#81C609`), hand-drawn
  rounded lettering, warmer and of-the-land. Used for the retail brand and packaging.

They share one type system and one neutral scale, so they always read as one family.

### Brand pillars (must show through in design)
Excellence · Loyalty · Closeness · Sustainability · Creativity.
Serious & reliable, but close & human — never cold-corporate, never candy-cute.

### Source materials (for reference; reader may not have access)
- `RF- BF Manual de normas FINAL.pdf` — official brand manual (Boceto, boceto.cl).
- `paleta-colores-rf-bf.html` — extended color palette (basis for the token scales).
- `Rio_Futuro_2026_Corporate_Press` (PPTX) — corporate deck; source of copy, figures,
  photography and packshots used throughout this system.
- Logos / illustration / slogan SVGs and Rubik variable fonts — see `assets/`.

---

## 2 · Content fundamentals

**Language.** English for international audiences (the corporate deck is English);
Spanish for domestic. Proper nouns and places keep Spanish spelling and accents
(*Río Bueno, Región de Los Ríos, Patagonia*).

**Voice.** First-person plural — **"we / our"** ("our berries", "our region", "we ship
within 10 days"). Warm but precise. Confidence comes from concrete facts (tons, days,
percentages, certifications), never hype.

**Tone examples (verbatim from the company):**
- "Proud of a history that began in southern Patagonia, Chile."
- "From the field to your table."
- "We offer unique varieties that are only produced in our region."
- "The most demanding certifications in the world."
- "Frozen better than fresh." (Bueno Farms)

**Casing.** Sentence case for headlines and body. UPPERCASE only for short eyebrows /
labels / stat units, always with wide tracking (`0.14em`). Title Case for proper names.

**Numbers.** Lead with them. Thousands with comma or dot per the source ("8,500 tons",
"1.600 Ton"). Always pair a figure with a short uppercase unit label.

**Emoji:** never. The brand uses Iconoir line icons instead.

**Avoid:** childish/playful-to-a-fault tone, candy-colored saturation, "fresh market
fruit" framing (the product is frozen), anything that undercuts credibility with a
serious international buyer.

---

## 3 · Visual foundations

**Color.** Río Futuro **navy** is the corporate primary; Bueno Farms **forest green**
+ **lime** is the product/accent register; a shared **slate neutral** scale carries
text, borders and surfaces. **Berry accents** (strawberry red, raspberry pink,
blueberry blue, blackberry purple, cherry) are *category/data* color only — never UI
chrome. Backgrounds are white or pale blue (`--rf-blue-50`); dark sections use navy
900/800; product sections use forest 700. One or two background colors per surface,
never a rainbow. Tokens: `tokens/colors.css`.

**Type.** One family does everything: **Rubik** — a rounded geometric grotesque — as a
working stand-in for the manual's *Lemon Sans Rounded* (not yet licensed; see Caveats).
Rounded terminals carry the warm register; heavy weights + tight `-0.03em` tracking
carry the serious register. Display 44–76px / 700, headings 600, body 16px / 400 / 1.6.
Calibri (the manual's email font) is intentionally **not** shipped — email only.
**Cordelina** — an elegant flowing italic serif — is the **slogan** typeface
("Sweetness from Southern Patagonia"). Restricted use: reserved for the slogan
lockup and rare, deliberate display moments only. Never for body, headings, or UI.
Token: `--font-slogan`. Tokens: `tokens/typography.css`.

**Imagery.** Real brand photography only (`assets/photos`, `assets/packshots`):
aerial Patagonia landscapes (cool, green, expansive), macro berries, the IQF plant,
retail freezers, and Bueno Farms packshots. Treatment: full-bleed with a navy
left-to-right gradient scrim behind hero text; otherwise framed in rounded cards.
Warm-but-natural, never over-saturated. The **field illustration** (flat lime vector)
and the **map of Chile** (thin navy line) are recurring brand motifs.

**Layout.** 8px grid; 1200px max content width; generous architectural whitespace.
Sections alternate white → pale-blue → navy → forest for rhythm. Stat bands and
4-up grids are the workhorse layouts.

**Shape.** Crisp radii for corporate UI (cards 16px, buttons 6–10px); pill shapes for
Bueno Farms chips/badges. Borders are 1px `--neutral-200/300`; cards carry a soft,
**navy-tinted** shadow (`--shadow-sm/md`), never harsh black.

**Motion.** Calm and confident — `cubic-bezier(0.4,0,0.2,1)`, 130–380ms. Hover =
darker fill (buttons) or a 4px lift + larger shadow (cards). Press = 1px nudge down.
**No bounce.** Focus = a 3px **lime** halo (`--shadow-focus`). Respect reduced-motion.

**Transparency/blur.** Sparingly: sticky header is white at 86% with `blur(12px)`;
hero scrims are navy gradients. No glassmorphism elsewhere.

---

## 4 · Iconography

**System: [Iconoir](https://iconoir.com) v7** — open-source, **1.5px stroke**,
rounded-join line icons, loaded as a webfont from CDN (`tokens/icons.css`). Their
clean architectural line quality echoes the Río Futuro landscape logo.

Usage: `<i class="iconoir-leaf"></i>` — size via `font-size`, color via `currentColor`.
Common names in this system: `leaf · snow-flake · globe · truck · box-iso · droplet ·
sun-light · shield-check · packages · community · sea-waves · medal · map-pin · mail ·
phone · graph-up · flower · bread-slice · xray-view · check-circle`.

No emoji. No bespoke/hand-rolled SVG icons — use Iconoir for consistency. The only
hand-made vector marks are the brand assets themselves (logos, slogan, field, map).

---

## 5 · Index / manifest

**Root**
- `styles.css` — global entry point (consumers link this). `@import`s all tokens.
- `tokens/` — `colors.css`, `typography.css`, `spacing.css`, `icons.css`, `fonts.css`, `base.css`.
- `readme.md` — this guide. `SKILL.md` — Agent-Skills wrapper.

**assets/**
- `logos/` — `LogoRioFuturo.svg`, `LogoBuenoFarms.svg`, combined horizontal/vertical, `Slogan.svg`.
- `illustrations/` — `Ilustracion-campo.svg` (field), `mapa-de-chile.svg`.
- `fonts/` — Rubik variable (normal + italic), Cordelina (slogan-only display face).
- `photos/` — berry macros & bushes, plant/IQF, retail, packaging line.
  - `photos/landscapes/` — Patagonia origin imagery (estate aerial, volcano-over-lake, turquoise rivers, native forest, autumn valleys, pasture). Use full-bleed for heroes & the origin/sustainability story.
  - `photos/lifestyle/` — Bueno Farms warmth: families and kids eating the frozen product outdoors. Use for the "closeness" pillar and consumer-facing pieces.
- `packshots/` — Bueno Farms product bags, cut-out on light (blueberry, raspberry, strawberry, blackberry, berrymix).
  - `packshots/photos/` — real styled packaging photography (studio trio, white-wood flat-lay, kitchen, pour shots).

**Components** (`window.ROFuturoDesignSystem_4f8778`)
- `components/core/` — **Button**, **Badge**, **Card**, **Stat**.
- `components/forms/` — **Input**, **Checkbox**, **Switch**.
- Each has `.jsx` + `.d.ts` + `.prompt.md`; one `@dsCard` per directory.

**UI kit**
- `ui_kits/website/` — Río Futuro corporate B2B site (Home, Berries, Process, Contact +
  Header/Footer). Open `index.html`. Composes the components above.

**Slides** (`slides/`, 1280×720) — Title, Executive summary, Origin/map, Our berries,
Certifications, Contact/closing. Plain HTML using the tokens + assets; copy the look
for new decks.

**Image library** (`library/index.html`) — browsable gallery of **all** brand
photography, grouped (Paisajes · Lifestyle · Producto · Fruta & proceso · Marca) with
search and click-to-copy asset paths. The home for every photo added to the system.

**Foundation cards** (`guidelines/`) — color, type, spacing and brand specimens shown
in the Design System tab.
