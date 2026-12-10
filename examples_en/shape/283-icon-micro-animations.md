# 283 · Icon Micro-animations — 圖示微動畫

Hovering icons makes each do a fitting little move: the bell rings, heart beats, gear turns, bin opens

- Component: Shape & SVG (`shape`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 圖示 icon 微動畫 鈴鐺 愛心 齒輪 垃圾桶 Icon Micro Animation Bell Heart Gear Trash Hover hover 懸停 滑過
- Tag: CSS keyframes
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Icon Micro-animations" motion effect: A row of feature icon buttons (notifications, favorite, settings, delete): on hover the icon's background lights up and each does a fitting micro-animation: the bell swings side to side from its top a few times and stops; the heart fills and beats once; the gear's teeth turn 90° with a slight bounce; the bin's lid tips open from its left end. Adds life to the interface without distracting. (CSS: set transform-origin on specific parts of the SVG icons (remember transform-box:fill-box for elements inside SVG), applying their own keyframes or transform transitions on :hover)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx283">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Icon Micro-animations".

### JavaScript — `FX[283]` from `site/fx.js`

```js
283(s,x,card){const w=el('div','ho-ic');const I=[['bell','<path d="M6 16V11a6 6 0 0 1 12 0v5l1.5 2h-15z"/><path d="M10 20a2 2 0 0 0 4 0"/>',TL('通知','Alerts')],['heart','<path d="M12 20s-7-4.5-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.5-7 10-7 10z"/>',TL('收藏','Favorite')],['gear','<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.6l2.1 2.1M16.3 16.3l2.1 2.1M5.6 18.4l2.1-2.1M16.3 7.7l2.1-2.1"/>',TL('設定','Settings')],['trash','<g class="lid"><path d="M4 7h16"/><path d="M9 7V4h6v3"/></g><path d="M6 7l1 13h10l1-13"/>',TL('刪除','Delete')]];
  const its=I.map(([k,p,l])=>{const b=el('button','ho-ib '+k);b.innerHTML='<svg viewBox="0 0 24 24">'+p+'</svg><span>'+l+'</span>';b.setAttribute('aria-label',l);w.append(b);return b});s.append(w);autoHover(w,its,card,900)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx283` rules from `site/fx.css`

_No dedicated `.fx283` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #283
