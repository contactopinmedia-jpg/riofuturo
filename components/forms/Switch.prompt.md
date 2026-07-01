Toggle controls for forms. `Checkbox` (forest green) for multi-select and consent; `Switch` (lime track) for on/off preferences.

```jsx
<Checkbox label="Organic certification (NOP/COR)" checked={v} onChange={...} />
<Switch label="Subscribe to harvest updates" checked={on} onChange={...} />
```

Both are controlled — pass `checked` and `onChange`.
