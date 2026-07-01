Flexible content surface — product cards, article teasers, feature blocks. Soft navy shadow, 16px radius.

```jsx
<Card media="assets/photos/blueberries-bush.jpg" eyebrow="Our berries"
      title="Blueberries" interactive
      footer={<Button variant="ghost" iconEnd="arrow-right">Details</Button>}>
  Conventional 1,600 t · Organic 2,000 t. Grown in a region free of Lobesia botrana.
</Card>
```

Tones: `default` `soft` (pale blue) `farm` (pale green) `inverse` (navy). Add `interactive` for hover-lift. `media` accepts an image URL or any node.
