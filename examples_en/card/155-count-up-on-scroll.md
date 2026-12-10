# 155 · Count Up on Scroll — 數據捲到才計數

Numbers count up from zero only when the stats section scrolls into view

- Component: Card & group (`card`)
- Timing: On scroll, Enter
- Tech: GSAP
- Uses: Numbers & data, Scroll effect
- Style / keywords: 數據 統計 計數 數字 成果 KPI Count Up Stats Numbers On Scroll 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger
- Example text: "PROJECTS SATISFACTION RATING" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Count Up on Scroll" motion effect: A results section mid-page (three cells: number + caption). When it scrolls to about 80% of the viewport, the three cells fade in from below in turn while the numbers count up from 0 to their targets (e.g. 128, 99%, 4.9, decimals allowed), about 1.6 s with ease-out; scrolling back up resets them so they play again next time (or play only once). (GSAP: ScrollTrigger.create { start:"top 80%", onEnter, onLeaveBack }, numbers tween a value on an object + onUpdate, toFixed for decimals)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx155">`, preview text "PROJECTS SATISFACTION RATING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Count Up on Scroll".

### JavaScript — `FX[155]` from `site/fx.js`

```js
155(s,x){const sc=el('div','scr nopad');const ws=words(x);const T3=[[128,'',0],[99,'%',0],[4.9,'',1]];sc.innerHTML=TL('<div class="sp1">↓ 往下捲到數據區</div><div class="stg"></div><div class="sp2"></div>','<div class="sp1">↓ Scroll down to the stats</div><div class="stg"></div><div class="sp2"></div>');const g=sc.querySelector('.stg');
  const its=T3.map(([v,u,d],i)=>{const e=el('div','sti');e.innerHTML='<b>0</b><span></span>';e.querySelector('span').textContent=ws[i%ws.length];g.append(e);return [e,v,u,d]});s.append(sc);
  const play=()=>{gsap.fromTo(its.map(a=>a[0]),{y:16,opacity:0},{y:0,opacity:1,duration:.6,stagger:.12,ease:'power2.out',overwrite:true});its.forEach(([e,v,u,d])=>{const o={v:0},b=e.querySelector('b');gsap.to(o,{v,duration:1.6,ease:'power2.out',onUpdate:()=>b.textContent=o.v.toFixed(d)+u})})};
  const reset=()=>its.forEach(([e])=>{gsap.set(e,{opacity:0});e.querySelector('b').textContent='0'});reset();
  ScrollTrigger.create({trigger:g,scroller:sc,start:'top 80%',onEnter:play,onLeaveBack:reset});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx155` rules from `site/fx.css`

_No dedicated `.fx155` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #155
