# 196 · Radar Sweep — 雷達掃描

A scanning sector keeps sweeping, lighting up blips as it passes

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Numbers & data, Background decor
- Style / keywords: 雷達 掃描 搜尋 定位 科技 地圖 Radar Scan Sweep Ping Search Tech SVG 圖形
- Tag: SVG radar
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Radar Sweep" motion effect: A radar screen: a few concentric circles and crosshairs, with a semi-transparent scanning sector sweeping clockwise continuously (about 3 s per turn); where the sweep line passes, blips light up and briefly grow, then gradually fade until the next sweep. Good for searching, location or tech dashboards. (SVG + CSS: the sector path sits in a g rotated around the center; each blip's animation-delay is its angle converted into the time the sweep line reaches it)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx196">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Radar Sweep".

### JavaScript — `FX[196]` from `site/fx.js`

```js
196(s){const B=[[40,.55],[115,.75],[200,.4],[290,.8],[335,.3]];s.insertAdjacentHTML('beforeend',`<svg class="rdr" viewBox="-50 -50 100 100"><circle r="44"/><circle r="30"/><circle r="16"/><path d="M-44,0H44M0,-44V44"/><g class="sw"><path d="M0,0 L0,-44 A44,44 0 0,1 31.1,-31.1 Z"/><path class="ed" d="M0,0 L31.1,-31.1"/><animateTransform attributeName="transform" type="rotate" from="0 0 0" to="360 0 0" dur="3s" repeatCount="indefinite"/></g>${B.map(([a,r])=>{const rad=(a-90)*Math.PI/180;return `<circle class="bp" cx="${(Math.cos(rad)*r*44).toFixed(1)}" cy="${(Math.sin(rad)*r*44).toFixed(1)}" r="2.2" style="animation-delay:${(((a-45+360)%360)/360*3).toFixed(2)}s"/>`}).join('')}</svg>`)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx196` rules from `site/fx.css`

_No dedicated `.fx196` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #196
