# 257 · Magnifier Lens — 放大鏡游標

The cursor becomes a round magnifier that enlarges the content inside the lens

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 放大鏡 放大 鏡片 細節 商品 Magnifier Lens Zoom Loupe Cursor Product 游標 滑鼠
- Tag: JS + CSS
- Example text: "ZOOM IN" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Magnifier Lens" motion effect: The cursor becomes a round magnifying glass with a border and shadow, showing the content under it magnified about 2.2× inside the lens; as it moves, the lens content pans in sync, making small text or product details easy to see. (JS + CSS: put a copy of the content inside the lens with the same width and height as the original and transform-origin:0 0, transform = translate(radius − cursorX × zoom, radius − cursorY × zoom) scale(zoom); the lens border-radius:50%, overflow:hidden, pointer-events:none)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx257">`, preview text "ZOOM IN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Magnifier Lens".

### JavaScript — `FX[257]` from `site/fx.js`

```js
257(s,x,card){const l=el('div','abs cr-mg');const base=el('div','abs gl cr-mb');base.append(T(x,Math.min(9,40/chars(x).length)));const sm=el('small','cr-fine');sm.textContent=TL('細節放大看得更清楚 · Details matter','Details matter · Zoom in to see more');base.append(sm);
  const lens=el('div','cr-ln');const inner=base.cloneNode(true);inner.classList.add('cr-li');lens.append(inner);l.append(base,lens);s.append(l);const Z=2.2;
  vpointer(l,card,(px,py)=>{const R=lens.offsetWidth/2;lens.style.transform=`translate(${px-R}px,${py-R}px)`;inner.style.width=l.offsetWidth+'px';inner.style.height=l.offsetHeight+'px';inner.style.transform=`translate(${R-px*Z}px,${R-py*Z}px) scale(${Z})`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx257` rules from `site/fx.css`

_No dedicated `.fx257` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #257
