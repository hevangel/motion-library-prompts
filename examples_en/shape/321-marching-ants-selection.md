# 321 · Marching Ants Selection — 選取框螞蟻線

A dashed selection box with flowing lines and corner handles; its size label updates live

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: UI interaction, Emphasis
- Style / keywords: 選取框 虛線 螞蟻線 控制點 設計工具 Figma Marching Ants Selection Box Handles 圖形 SVG
- Tag: stroke-dashoffset
- Example text: "DESIGN TOOL" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Marching Ants Selection" motion effect: Like a selection box in a design tool: a dashed rectangle surrounds the content, its dashes flowing continuously in one direction (“marching ants”), with square handles at the four corners; the box smoothly changes between two sizes and the size label below (width × height) updates its numbers live. (SVG rect: stroke-dasharray 6 5, keyframes looping stroke-dashoffset from 0 to −11; the box's width/height change with CSS keyframes; JS reads the size periodically to update the label)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx321">`, preview text "DESIGN TOOL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Marching Ants Selection".

### JavaScript — `FX[321]` from `site/fx.js`

```js
321(s,x,card){const w=el('div','sv-mq');w.innerHTML='<div class="sv-sel"><svg><rect x="1" y="1" width="100%" height="100%" rx="2"/></svg>'+['tl','tr','bl','br'].map(k=>`<i class="${k}"></i>`).join('')+'<span class="sv-dim"></span></div><b class="sv-mt"></b>';w.querySelector('.sv-mt').textContent=x;s.append(w);
  const sel=w.querySelector('.sv-sel'),dim=w.querySelector('.sv-dim');const upd=()=>{dim.textContent=Math.round(sel.offsetWidth*3)+' × '+Math.round(sel.offsetHeight*3)};card._timers.push(setInterval(upd,90));upd()}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx321` rules from `site/fx.css`

_No dedicated `.fx321` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #321
