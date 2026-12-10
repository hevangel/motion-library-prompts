# 106 · Aurora Gradient — 流動光暈漸層

Blurry glows drift and blend like an aurora

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Headline & hero
- Style / keywords: 背景 極光 漸層 光暈 Aurora Mesh Gradient Blob Glow Hero 背景
- Tag: CSS blur
- Example text: "Aurora" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Aurora Gradient" motion effect: The hero background has 3–4 large round glows, heavily blurred so they overlap and blend; each drifts slowly at its own speed (about 9–16 s), growing, shrinking and swaying back and forth, forming a gradient that keeps flowing like an aurora, while the headline in front stays clear and readable. (CSS: each glow is a large circle with filter:blur + mix-blend-mode:screen, each with its own animation-duration and a negative animation-delay, animation-direction:alternate)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx106">`, preview text "Aurora". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Aurora Gradient".

### JavaScript — `FX[106]` from `site/fx.js`

```js
106(s,x){const a=el('div','aur');for(let i=0;i<4;i++)a.append(el('i'));s.append(a,T(x,Math.min(14,60/chars(x).length)))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx106` rules from `site/fx.css`

```css
.fx106 .t{color:#fff;mix-blend-mode:overlay;z-index:1}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #106
