# 166 · Dock Magnify — Dock 放大選單

As the cursor sweeps a row of icons, nearby ones grow and push their neighbors apart

- Component: Button (`button`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: Dock 放大 圖示 選單 macOS 工具列 magnify icons toolbar hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS + JS
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Dock Magnify" motion effect: A row of rounded icons like the macOS Dock: as the cursor moves along the row, the icon closest to it grows to about 1.9×, and neighboring icons grow less with distance, forming a smooth magnification peak that pushes the other icons outward; everything returns to normal size when the cursor leaves. (How: on mousemove compute each icon center's horizontal distance to the cursor, scale = 1 + 0.9 × max(0, 1 − distance/range), and write it to CSS variables controlling width / height so the layout pushes apart naturally; add a short transition for smoothness)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx166">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Dock Magnify".

### JavaScript — `FX[166]` from `site/fx.js`

```js
166(s,x,card){const l=el('div','abs dockw');const d=el('div','dock');const ic=[...Array(7)].map((_,i)=>{const e=el('i','dki');e.style.background=`linear-gradient(140deg,${GC[i%5]},${GC[(i+2)%5]})`;d.append(e);return e});l.append(d);s.append(l);
  vpointer(l,card,(px,py)=>{const r=d.getBoundingClientRect(),lr=l.getBoundingClientRect();const cy=r.top-lr.top+r.height/2,near=Math.abs(py-cy)<r.height*1.6;const R=l.offsetWidth*.18;
    ic.forEach(e=>{const cx=e.offsetLeft+e.offsetWidth/2+(d.offsetLeft);const k=near?Math.max(0,1-Math.abs(px-cx)/R):0;e.style.setProperty('--s',1+k*.9)})},(t,W,H)=>[W*(.5+.42*Math.sin(t*.8)),H*.62])}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx166` rules from `site/fx.css`

_No dedicated `.fx166` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #166
