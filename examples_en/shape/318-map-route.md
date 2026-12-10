# 318 · Map Route — 地圖路線導航

Map pins drop in turn, a route draws from start to end and a dot travels along it

- Component: Shape & SVG (`shape`)
- Timing: Enter, Idle loop
- Tech: GSAP
- Uses: Numbers & data, Headline & hero
- Style / keywords: 地圖 路線 導航 地標 定位 旅程 外送 物流 Map Route Path Pin Delivery Journey 圖形 SVG
- Tag: MotionPath
- Example text: "TAIPEI TAICHUNG KAOHSIUNG" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Map Route" motion effect: A simplified map background (faint land outlines and a lat/long grid) with three map pins dropping from above in turn and bouncing to rest, each labeled with a place name below; then a route draws along a curved path from start to end (about 2.2 s) while a small dot with a halo travels along it; on reaching the end, the final pin gives a pop. (GSAP: pins from y:-30 + bounce.out with stagger; the route DrawSVG 0% → 100%; the dot moves along the same path with MotionPathPlugin, with the same duration as the draw; a faint dashed line underneath shows the full route)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx318">`, preview text "TAIPEI TAICHUNG KAOHSIUNG". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Map Route".

### JavaScript — `FX[318]` from `site/fx.js`

```js
318(s,x){const ws=words(x);const id='rt'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg class="sv-map" viewBox="0 0 320 180"><g class="sv-land"><path d="M20,40 C60,10 120,30 150,20 C190,8 230,30 270,22 C300,18 310,60 300,90 C292,120 310,150 270,160 C220,172 170,150 120,162 C80,172 30,160 22,128 C14,100 30,80 20,40Z"/></g><g class="sv-grid">${[...Array(7)].map((_,i)=>`<path d="M${i*50},0 V180"/>`).join('')}${[...Array(4)].map((_,i)=>`<path d="M0,${i*50+15} H320"/>`).join('')}</g><path id="${id}" class="sv-rt0" d="M60,130 C90,70 130,140 165,95 C200,50 230,110 262,58"/><path class="sv-rt" d="M60,130 C90,70 130,140 165,95 C200,50 230,110 262,58"/>${[[60,130],[165,95],[262,58]].map(([cx,cy],i)=>`<g class="sv-pin" transform="translate(${cx},${cy})"><path d="M0,0 C-7,-9 -9,-13 -9,-17 A9,9 0 1 1 9,-17 C9,-13 7,-9 0,0Z"/><circle cy="-17" r="3.4"/><text y="14" text-anchor="middle"></text></g>`).join('')}<g class="sv-car"><circle r="6"/><circle r="11" class="h"/></g></svg>`);
  const sv=s.querySelector('.sv-map');sv.querySelectorAll('.sv-pin text').forEach((t,i)=>t.textContent=ws[i%ws.length]);const pins=sv.querySelectorAll('.sv-pin'),car=sv.querySelector('.sv-car'),rt=sv.querySelector('.sv-rt');
  gsap.timeline({repeat:-1,repeatDelay:1}).set(car,{opacity:0}).from(pins,{y:'-=30',opacity:0,duration:.5,ease:'bounce.out',stagger:.15}).fromTo(rt,{drawSVG:'0%'},{drawSVG:'100%',duration:2.2,ease:'power1.inOut'},'+=.1').to(car,{opacity:1,duration:.2},'<').to(car,{motionPath:{path:'#'+id,align:'#'+id,alignOrigin:[.5,.5]},duration:2.2,ease:'power1.inOut'},'<').to(pins[2],{scale:1.3,transformOrigin:'50% 100%',duration:.2,yoyo:true,repeat:1}).to([rt,car],{opacity:0,duration:.5},'+=1')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx318` rules from `site/fx.css`

_No dedicated `.fx318` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #318
