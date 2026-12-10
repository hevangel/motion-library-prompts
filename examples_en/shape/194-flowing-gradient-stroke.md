# 194 · Flowing Gradient Stroke — 漸層光流線條

A gradient keeps flowing along a line while a spark travels around it

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Logo & brand
- Style / keywords: 漸層 線條 流動 光點 彗星 無限符號 Gradient Stroke Flow Comet Infinity Loop SVG 圖形
- Tag: SVG gradient
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Flowing Gradient Stroke" motion effect: A closed infinity-shaped curve whose stroke is a multi-color gradient that keeps flowing along the line, while a short bright spark travels around it like a comet with a slight glow. Good for brand decoration or a tech background. (SVG: linearGradient with gradientUnits="userSpaceOnUse" and spreadMethod="repeat", moving gradientTransform with animateTransform; the spark is a second copy of the path with stroke-dasharray set to one short dash and keyframes changing stroke-dashoffset)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx194">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Flowing Gradient Stroke".

### JavaScript — `FX[194]` from `site/fx.js`

```js
194(s){const id='gs'+Math.random().toString(36).slice(2),P='M20,45 C20,10 70,10 80,45 S140,80 140,45 S100,10 80,45 S20,80 20,45 Z';
  s.insertAdjacentHTML('beforeend',`<svg class="gfl" viewBox="0 0 160 90"><defs><linearGradient id="${id}" gradientUnits="userSpaceOnUse" x1="0" y1="0" x2="160" y2="0" spreadMethod="repeat"><stop offset="0" stop-color="#7c5cff"/><stop offset=".33" stop-color="#00c8ff"/><stop offset=".66" stop-color="#ff4fd8"/><stop offset="1" stop-color="#7c5cff"/><animateTransform attributeName="gradientTransform" type="translate" from="0 0" to="160 0" dur="2.4s" repeatCount="indefinite"/></linearGradient></defs><path class="base" d="${P}" stroke="url(#${id})"/><path class="cmt" d="${P}"/></svg>`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx194` rules from `site/fx.css`

_No dedicated `.fx194` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #194
