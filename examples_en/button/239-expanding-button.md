# 239 · Expanding Button — 展開文字按鈕

Normally a round “+” icon; on hover it expands right to show text as the plus rotates

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 展開 浮動按鈕 FAB 加號 圖示按鈕 Expanding Icon Button Floating Action Reveal Label 按鈕
- Tag: CSS max-width
- Example text: "NEW PROJECT" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Expanding Button" motion effect: A floating action button that's normally a circle with just a “+”; on hover it smoothly expands to the right into a pill, revealing a text label (e.g. “New project”) while the plus rotates 90°; the text fades in only after it's half open; leaving collapses it back to a circle. About 0.5 s. (CSS: button overflow:hidden, max-width transitions from the circle's width to a larger value, text opacity with a transition-delay; the plus rotate(90deg))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx239">`, preview text "NEW PROJECT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Expanding Button".

### JavaScript — `FX[239]` from `site/fx.js`

```js
239(s,x,card){const b=el('button','bx-ex');b.innerHTML='<b>+</b><span></span>';b.querySelector('span').textContent=x;b.style.fontSize=Math.min(5,40/chars(x).length)+'cqw';b.setAttribute('aria-label',x);s.append(b);autoHover(b,[b],card,1500)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx239` rules from `site/fx.css`

_No dedicated `.fx239` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #239
