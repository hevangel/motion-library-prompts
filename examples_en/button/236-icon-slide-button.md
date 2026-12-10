# 236 · Icon Slide Button — 箭頭接力按鈕

On hover the arrow slides out right as a new one slides in from the left

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 箭頭 圖示 滑入 滑出 接力 Icon Slide Arrow Button Hover CTA 按鈕
- Tag: CSS hover
- Example text: "LEARN MORE" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Icon Slide Button" motion effect: A pill button with a right arrow after the text; on hover the arrow slides out of the button to the right and fades, while an identical arrow slides in from outside the left edge to sit before the text, and the text shifts right to make room, like arrows relaying forward; leaving reverses it. About 0.4 s, ease-in-out. (CSS: button overflow:hidden, both arrows and the text each with their own transform and transition, switching offsets on hover)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx236">`, preview text "LEARN MORE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Icon Slide Button".

### JavaScript — `FX[236]` from `site/fx.js`

```js
236(s,x,card){const b=bxBtn('bx-ic',x);b.insertAdjacentHTML('afterbegin','<svg class="bx-a1" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>');b.insertAdjacentHTML('beforeend','<svg class="bx-a2" viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg>');s.append(b);autoHover(b,[b],card,1400)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx236` rules from `site/fx.css`

_No dedicated `.fx236` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #236
