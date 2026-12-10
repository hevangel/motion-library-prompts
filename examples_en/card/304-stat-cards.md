# 304 · Stat Cards — 數據儀表卡片

Three stat cards rise in turn as numbers count up, sparklines draw and growth rates fade in

- Component: Card & group (`card`)
- Timing: Enter
- Tech: GSAP
- Uses: Numbers & data, UI interaction
- Style / keywords: 儀表板 數據 統計 KPI 折線 sparkline 後台 Dashboard Stat Cards KPI Sparkline Count Up 卡片 群組
- Tag: GSAP timeline
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Stat Cards" motion effect: Three stat cards on a dashboard (revenue, orders, conversion rate): on entrance they rise and fade in from below in turn (about 0.12 s apart), the big number in each counts up from 0 to its target (with thousands separators and decimals), the sparkline below draws from left to right, and finally the growth percentage fades in from the left. (GSAP timeline: cards from y:30, opacity:0, stagger; numbers via an object tween + onUpdate formatting; the sparkline polyline with DrawSVG 0% → 100% (or stroke-dashoffset))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx304">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Stat Cards".

### JavaScript — `FX[304]` from `site/fx.js`

```js
304(s,x){const D=[[TL('營收','Revenue'),'128,400',[3,5,4,7,6,9,8,11]],[TL('訂單','Orders'),'1,286',[6,5,7,6,8,7,9,10]],[TL('轉換率','Conversion'),'4.8%',[4,6,5,5,7,6,8,7]]];const w=el('div','cg-db');const cs=D.map(([l,v,p],i)=>{const c=el('div','cg-dc');const mx=Math.max(...p),pts=p.map((y,j)=>`${j*100/(p.length-1)},${36-y/mx*30}`).join(' ');
  c.innerHTML=`<small>${l}</small><b>${v}</b><em>▲ ${[12,8,3][i]}%</em><svg viewBox="0 0 100 40" preserveAspectRatio="none"><polyline points="${pts}"/></svg>`;w.append(c);return c});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:2});tl.from(cs,{y:30,opacity:0,duration:.6,ease:'power3.out',stagger:.12});cs.forEach((c,i)=>{const b=c.querySelector('b'),v=b.textContent,num=parseFloat(v.replace(/,/g,'')),dec=v.includes('.')?1:0,suf=v.replace(/[\d,.]/g,'');const o={n:0};
    tl.to(o,{n:num,duration:1.2,ease:'power2.out',onUpdate:()=>b.textContent=(dec?o.n.toFixed(1):Math.round(o.n).toLocaleString())+suf},.2+i*.12).fromTo(c.querySelector('polyline'),{drawSVG:'0%'},{drawSVG:'100%',duration:1,ease:'power2.inOut'},.35+i*.12).from(c.querySelector('em'),{opacity:0,x:-6,duration:.4},.9+i*.12)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx304` rules from `site/fx.css`

_No dedicated `.fx304` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #304
