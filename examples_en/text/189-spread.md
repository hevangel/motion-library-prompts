# 189 · Spread — 展開

Stacked letters spread out from a blur to normal spacing

- Component: Text (`text`)
- Timing: Enter
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 展開 字距 擴散 模糊 聚焦 Spread Letter Spacing Tracking Expand Canva 風格 Canva Spread 展開 簡報 社群貼文 動畫
- Tag: letter-spacing
- Example text: "SPREAD" (stage background: cream)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Spread" motion effect: The text starts with extremely tight letter spacing, all letters stacked on top of each other, blurred and transparent; then the spacing smoothly opens to normal width while sharpening and fading in (about 1.1 s, ease-out), as if spreading out from the center into shape; after a pause it fades out. (CSS: keyframes letter-spacing:-0.55em → 0.06em, with filter:blur(6px)→0 and opacity)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx189">`, preview text "SPREAD". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Spread".

### JavaScript — `FX[189]` from `site/fx.js`

```js
189(s,x){const t=T(x,Math.min(12,48/chars(x).length));t.classList.add('spr');s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx189` rules from `site/fx.css`

_No dedicated `.fx189` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #189
