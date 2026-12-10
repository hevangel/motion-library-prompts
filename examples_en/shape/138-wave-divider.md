# 138 · Wave Divider — 波浪分隔線

Layered waves at the bottom of a section flow slowly at different speeds

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Transition
- Style / keywords: 波浪 分隔線 區塊分隔 水波 海浪 Wave Divider Section Separator Liquid
- Tag: SVG wave
- Example text: "WAVES" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Wave Divider" motion effect: Two sections are divided by a wave shape made of 3 layers: the back layers lighter and taller, the front more solid and lower. The layers drift slowly sideways at different speeds (about 6, 9 and 13 s per loop) and not all in the same direction, creating a sense of depth like water, looping seamlessly. (CSS: each layer is a 200%-wide SVG path containing two full wavelengths, animated with an infinite linear translateX(0 → -50%) for a seamless loop; give each layer its own animation-duration and direction)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx138">`, preview text "WAVES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Wave Divider".

### JavaScript — `FX[138]` from `site/fx.js`

```js
138(s,x){const W='M0,20 C25,8 25,8 50,20 C75,32 75,32 100,20 C125,8 125,8 150,20 C175,32 175,32 200,20 L200,40 L0,40 Z';s.append(T(x,Math.min(10,50/chars(x).length)));
  s.insertAdjacentHTML('beforeend',`<div class="wv">${[0,1,2].map(i=>`<svg viewBox="0 0 200 40" preserveAspectRatio="none" class="w${i}"><path d="${W}"/></svg>`).join('')}</div>`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx138` rules from `site/fx.css`

```css
.fx138 .t{color:#fff;margin-bottom:16cqw}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #138
