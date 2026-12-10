# 197 · Line Chart Draw — 折線圖繪製

A line draws left to right, data points pop in turn and the area below fades in

- Component: Shape & SVG (`shape`)
- Timing: Enter, On scroll
- Tech: GSAP
- Uses: Numbers & data
- Style / keywords: 折線圖 圖表 數據 成長 趨勢 Dashboard Line Chart Graph Data Visualization SVG 圖形
- Tag: DrawSVG
- Example text: "MONTHLY REVENUE" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Line Chart Draw" motion effect: A line chart entrance: faint horizontal gridlines in the background, the line draws from left to right (about 1.6 s), each data point pops up from 0 as the line passes it, and late in the draw the area under the line fades in with a gradient; finally a growth value label floats up above the end point. (GSAP: DrawSVGPlugin draws the line path; the points' stagger = draw time ÷ number of points; the area is the same path closed along the bottom, filled with a gradient fading from top to bottom; on a real site play it with ScrollTrigger when scrolled into view)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx197">`, preview text "MONTHLY REVENUE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Line Chart Draw".

### JavaScript — `FX[197]` from `site/fx.js`

```js
197(s,x){const V=[22,34,28,46,40,58,52,72],N=V.length,pts=V.map((v,i)=>[10+i*(140/(N-1)),80-v]);const d='M'+pts.map(p=>p.join(',')).join(' L');const id='ag'+Math.random().toString(36).slice(2);
  s.insertAdjacentHTML('beforeend',`<div class="lcw"><b></b><svg viewBox="0 0 160 90"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" class="s1"/><stop offset="1" class="s2"/></linearGradient></defs>${[20,40,60,80].map(y=>`<path class="gd" d="M10,${y}H150"/>`).join('')}<path class="ar" d="${d} L150,80 L10,80 Z" fill="url(#${id})"/><path class="ln" d="${d}"/>${pts.map(([cx,cy])=>`<circle class="pt" cx="${cx}" cy="${cy}" r="2.4"/>`).join('')}<text class="vl" x="${pts[N-1][0]-2}" y="${pts[N-1][1]-6}">+72%</text></svg></div>`);
  const w=s.querySelector('.lcw');w.querySelector('b').textContent=x;const q=c=>w.querySelector(c);
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(q('.ln'),{drawSVG:'0%'},{drawSVG:'100%',duration:1.6,ease:'power1.inOut'},0).fromTo(w.querySelectorAll('.pt'),{scale:0,transformOrigin:'50% 50%'},{scale:1,duration:.35,ease:'back.out(3)',stagger:1.6/N},.05)
    .fromTo(q('.ar'),{opacity:0},{opacity:1,duration:.6},1.2).fromTo(q('.vl'),{opacity:0,y:4},{opacity:1,y:0,duration:.4},1.5).to(w,{opacity:0,duration:.5},'+=1.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx197` rules from `site/fx.css`

_No dedicated `.fx197` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #197
