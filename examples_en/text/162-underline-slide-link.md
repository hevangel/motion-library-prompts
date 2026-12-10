# 162 · Underline Slide Link — 連結底線滑入

Hovering a link grows an underline from the left; leaving sweeps it away to the right

- Component: Text (`text`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 連結 底線 選單 導覽 link underline nav menu hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS hover
- Example text: "HOME WORK ABOUT CONTACT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Underline Slide Link" motion effect: Text links in a nav bar: on mouse enter a thin underline grows from left to right; on mouse leave it keeps going and retracts to the right (rather than shrinking back the way it came), like a sweep of light. About 0.45 s, ease-in-out. (CSS: ::after is the underline with transform:scaleX(0); on hover scaleX(1) with transform-origin:left, and transform-origin:right when not hovered, transition cubic-bezier(.7,0,.2,1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx162">`, preview text "HOME WORK ABOUT CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Underline Slide Link".

### JavaScript — `FX[162]` from `site/fx.js`

```js
162(s,x,card){const n=el('nav','ul2');const its=words(x).slice(0,5).map(v=>{const a=el('span','lk2');a.textContent=v;n.append(a);return a});s.append(n);autoHover(n,its,card)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx162` rules from `site/fx.css`

_No dedicated `.fx162` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #162
