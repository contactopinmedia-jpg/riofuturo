Brand button for actions and CTAs — use `primary` (Río Futuro navy) for corporate surfaces and `farm`/`lime` (Bueno Farms green/lime) on product surfaces.

```jsx
<Button variant="primary" iconStart="leaf">Our berries</Button>
<Button variant="farm" size="lg" iconEnd="arrow-right">Shop Bueno Farms</Button>
<Button variant="secondary">Download deck</Button>
<Button variant="ghost" iconStart="download">Catalog</Button>
```

Variants: `primary` · `farm` · `lime` · `secondary` (outline) · `ghost` (text). Sizes `sm` / `md` / `lg`. Icons are Iconoir names without the `iconoir-` prefix. Press state nudges down 1px; hover darkens fills.
