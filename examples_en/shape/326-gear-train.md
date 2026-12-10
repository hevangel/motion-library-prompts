# 326 · Gear Train — 齒輪連動

Three gears of different sizes mesh and drive each other at speeds set by their tooth counts

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: GSAP
- Uses: Background decor, Numbers & data
- Style / keywords: 齒輪 連動 機械 運轉 設定 系統 Gears Cogs Mechanism Rotation Settings 圖形 SVG
- Tag: GSAP
- Example text: "SYSTEM RUNNING" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Gear Train" motion effect: Three meshing gears with different sizes and tooth counts: the largest turns clockwise at a steady speed, and the two smaller gears meshed with it turn counterclockwise faster according to their tooth ratios (fewer teeth turn faster), with teeth lining up without overlapping, like a mechanical system at work; good for “processing”, settings or system status screens. (SVG: generate each gear's outline path in code from its radius and tooth count; GSAP loops each gear's rotation forever, small gear angular speed = large gear × (large teeth ÷ small teeth) in the opposite direction, with an initial phase so the teeth align)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx326">`, preview text "SYSTEM RUNNING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Gear Train".

### JavaScript — `FX[326]` from `site/fx.js`

```js
326(s,x){const gear=(r,n,d)=>{let p='';const st=Math.PI*2/n;for(let i=0;i<n;i++){const a=i*st;const pts=[[a,r-d],[a+st*.15,r],[a+st*.45,r],[a+st*.6,r-d]];pts.forEach(([aa,rr],k)=>p+=(i||k?'L':'M')+(Math.cos(aa)*rr).toFixed(2)+','+(Math.sin(aa)*rr).toFixed(2))}return p+'Z'};
  const G=[[0,0,34,16,'a'],[49,-8,20,10,'b'],[-40,22.6,16,8,'c']];
  s.insertAdjacentHTML('beforeend',`<div class="sv-gr"><svg viewBox="-90 -60 180 120">${G.map(([cx,cy,r,n,c])=>`<g transform="translate(${cx},${cy})"><g class="sv-g ${c}"><path d="${gear(r,n,r*.16)}"/><circle r="${r*.32}"/>${r>25?[0,1,2,3,4,5].map(i=>`<circle class="hl" r="${r*.1}" cx="${(Math.cos(i*Math.PI/3)*r*.58).toFixed(1)}" cy="${(Math.sin(i*Math.PI/3)*r*.58).toFixed(1)}"/>`).join(''):''}</g></g>`).join('')}</svg><b></b></div>`);
  const gr=s.querySelector('.sv-gr');gr.querySelector('b').textContent=x;const [a,b2,c]=gr.querySelectorAll('.sv-g');const T0=8;
  gsap.to(a,{rotation:360,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'});gsap.fromTo(b2,{rotation:11},{rotation:11-360*16/10,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'});gsap.fromTo(c,{rotation:6},{rotation:6-360*16/8,duration:T0,ease:'none',repeat:-1,svgOrigin:'0 0'})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx326` rules from `site/fx.css`

_No dedicated `.fx326` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #326
