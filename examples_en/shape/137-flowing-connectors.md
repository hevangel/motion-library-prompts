# 137 · Flowing Connectors — 流程連線流動

Dashed lines flow between nodes as dots travel along them

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Numbers & data, Background decor
- Style / keywords: 流程圖 架構圖 節點 連線 虛線 流動 資料流 Flow Diagram Connector Dashed Line Data Flow
- Tag: stroke-dashoffset
- Example text: "USER FRONTEND BACKEND DATABASE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Flowing Connectors" motion effect: In a flowchart or system diagram, nodes (a circle + a label below) are linked by smooth curves; the links are dashed and the dashes keep moving in the direction of data flow, while small dots travel back and forth along each link to show data moving. Steady speed, looping forever. (CSS: set stroke-dasharray on the paths and keep changing stroke-dashoffset with keyframes; the dots move along the same paths with SVG animateMotion or CSS offset-path, each with a staggered start)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx137">`, preview text "USER FRONTEND BACKEND DATABASE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Flowing Connectors".

### JavaScript — `FX[137]` from `site/fx.js`

```js
137(s,x){const ws=words(x);const N=[[25,45],[80,20],[80,70],[135,45]];const P=['M34,45 C52,45 56,20 71,20','M34,45 C52,45 56,70 71,70','M89,20 C104,20 108,45 126,45','M89,70 C104,70 108,45 126,45'];
  s.insertAdjacentHTML('beforeend',`<svg class="flow" viewBox="0 0 160 90">${P.map((d,i)=>`<path d="${d}"/><circle class="mv" r="1.8"><animateMotion dur="2.2s" begin="${-i*.55}s" repeatCount="indefinite" path="${d}"/></circle>`).join('')}${N.map(([cx,cy])=>`<circle class="nd" cx="${cx}" cy="${cy}" r="9"/>`).join('')}${N.map(([cx,cy],i)=>`<text x="${cx}" y="${cy+17}"></text>`).join('')}</svg>`);
  s.querySelectorAll('.flow text').forEach((t,i)=>t.textContent=ws[i%ws.length])}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx137` rules from `site/fx.css`

_No dedicated `.fx137` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #137
