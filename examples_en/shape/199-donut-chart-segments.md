# 199 · Donut Chart Segments — 圓餅圖分段

A donut chart draws segment by segment as the legend slides in

- Component: Shape & SVG (`shape`)
- Timing: Enter, On scroll
- Tech: GSAP
- Uses: Numbers & data
- Style / keywords: 圓餅圖 環圈圖 甜甜圈圖 比例 圖表 數據 Donut Pie Chart Segments Data SVG 圖形
- Tag: DrawSVG
- Example text: "TRAFFIC SOURCES" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Donut Chart Segments" motion effect: A donut chart entrance: starting from the top, the first category's arc draws clockwise, then the next segment continues from where the previous one ended, completing the circle in turn with small gaps between segments, each in its own category color; the total and title sit in the center, and the legend slides in from the right item by item. (GSAP: each segment is a full circle, drawn over its range with DrawSVGPlugin's drawSVG "start% start%" → "start% end%"; the SVG is rotated -90deg so it starts at the top)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx199">`, preview text "TRAFFIC SOURCES". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Donut Chart Segments".

### JavaScript — `FX[199]` from `site/fx.js`

```js
199(s,x){const V=[42,28,18,12],Lb=[TL('搜尋','Search'),TL('社群','Social'),TL('直接','Direct'),TL('其他','Other')],C=['#ff7a2f','#7c5cff','#00c8ff','#ffd23f'];let acc=0;const seg=V.map((v,i)=>{const a=acc;acc+=v;return [a,acc,C[i]]});
  const w=el('div','dnw');w.innerHTML=`<div class="dn"><svg viewBox="0 0 100 100">${seg.map(([a,b,c])=>`<circle cx="50" cy="50" r="38" stroke="${c}"/>`).join('')}</svg><div class="dnc"><b>100%</b><span></span></div></div><ul>${V.map((v,i)=>`<li><i style="background:${C[i]}"></i>${Lb[i]}<em>${v}%</em></li>`).join('')}</ul>`;w.querySelector('.dnc span').textContent=x;s.append(w);
  const cs=w.querySelectorAll('circle'),tl=gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0);seg.forEach(([a,b],i)=>tl.fromTo(cs[i],{drawSVG:`${a}% ${a}%`},{drawSVG:`${a+.6}% ${b-.6}%`,duration:.5+(b-a)/100,ease:'power2.inOut'},i?'-=.15':0));
  tl.fromTo(w.querySelectorAll('li'),{x:10,opacity:0},{x:0,opacity:1,stagger:.1,duration:.4},.4).to(w,{opacity:0,duration:.5},'+=1.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx199` rules from `site/fx.css`

_No dedicated `.fx199` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #199
