# 169 · Tooltip Pop — 提示框彈出

Hovering an icon pops a tooltip up with a spring

- Component: Form & control (`control`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 提示框 tooltip 說明 小提示 氣泡 popover hover hint hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS hover
- Example text: "HELP INFO SHARE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Tooltip Pop" motion effect: A row of round icon buttons; when the mouse moves onto one, a tooltip with a small triangular arrow pops up above it, springing from about 60% size and slightly lower, scaling up from the arrow into place (about 0.3 s with a slight overshoot), and fades and shrinks back on leaving. (CSS: tooltip position:absolute with transform-origin at the arrow, on hover scale(0.6)→1 + translateY + opacity, transition cubic-bezier(.3,1.5,.5,1); remember pointer-events:none to prevent flicker)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx169">`, preview text "HELP INFO SHARE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Tooltip Pop".

### JavaScript — `FX[169]` from `site/fx.js`

```js
169(s,x,card){const w=el('div','ttw');const ws=words(x);const its=['?','i','↗'].map((g,i)=>{const b=el('span','tti');b.textContent=g;const t=el('span','tip');t.textContent=ws[i%ws.length];b.append(t);w.append(b);return b});s.append(w);autoHover(w,its,card,1200)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx169` rules from `site/fx.css`

_No dedicated `.fx169` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #169
