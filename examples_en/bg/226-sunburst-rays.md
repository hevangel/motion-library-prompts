# 226 · Sunburst Rays — 旋轉光芒

Radiating rays slowly rotate behind the headline, brightest at the center

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Emphasis, Background decor
- Style / keywords: 光芒 放射 太陽光 旋轉 慶祝 得獎 抽獎 Sunburst Rays Rotating God Rays Conic 背景 氛圍
- Tag: conic-gradient
- Example text: "WINNER" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Sunburst Rays" motion effect: Behind the headline, a ring of light rays radiates from the center and slowly rotates about once every 30 s, brightest in the middle and blending into the background toward the edges, like the spotlight on an award, prize-draw or celebration screen. (CSS: a repeating-conic-gradient draws the radial stripes, scaled beyond the container, keyframes rotate 360deg linear infinite; a radial-gradient layer on top keeps the center bright and edges dark)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx226">`, preview text "WINNER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Sunburst Rays".

### JavaScript — `FX[226]` from `site/fx.js`

```js
226(s,x){s.append(el('div','abs bga-ray'),el('div','abs bga-rg'),T(x,Math.min(12,56/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx226` rules from `site/fx.css`

```css
.fx222 .t,.fx224 .t,.fx226 .t,.fx230 .t{color:#fff;z-index:1;text-shadow:0 .4cqw 2cqw #0006}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #226
