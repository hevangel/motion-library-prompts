# 145 · Swipe to Delete — 滑動刪除

Swipe a list item left to reveal delete; swipe all the way to remove it

- Component: Card & group (`card`)
- Timing: Drag & gesture, Exit
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 滑動 刪除 左滑 列表 手勢 收合 Swipe Delete Gesture List Dismiss App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Draggable
- Example text: "MEETING BILL MESSAGE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Swipe to Delete" motion effect: List items can be swiped left with a finger, revealing a warning-colored “Delete” button behind; releasing before halfway springs back, while releasing past a threshold (about 30%) sends the item sliding off to the left, then the row's height collapses to 0 and the items below move up smoothly. (GSAP: Draggable type:"x" limited to leftward movement, edgeResistance 0.8; onRelease checks the threshold, then xPercent:-100 and tween height to 0; set touch-action:pan-y on mobile so vertical scrolling still works)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx145">`, preview text "MEETING BILL MESSAGE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Swipe to Delete".

### JavaScript — `FX[145]` from `site/fx.js`

```js
145(s,x,card){const ws=words(x);const l=el('div','swl');const rows=[0,1,2].map(i=>{const r=el('div','swr');r.innerHTML=TL('<div class="del">刪除</div><div class="fr"><i></i><span><b></b><em></em></span></div>','<div class="del">Delete</div><div class="fr"><i></i><span><b></b><em></em></span></div>');r.querySelector('i').style.background=GC[i];r.querySelector('b').textContent=ws[i%ws.length];l.append(r);return r});s.append(l);let idle=0;
  const kill=r=>{const f=r.querySelector('.fr');gsap.timeline().to(f,{xPercent:-100,duration:.3,ease:'power2.in'}).to(r,{height:0,opacity:0,duration:.3,ease:'power2.inOut'}).set(f,{x:0,xPercent:0},'+=.9').to(r,{height:'auto',opacity:1,duration:.4,ease:'power2.out'})};
  const ds=rows.map(r=>Draggable.create(r.querySelector('.fr'),{type:'x',bounds:{minX:-r.offsetWidth*.6,maxX:0},edgeResistance:.8,onPress(){idle=Date.now()+4000},onRelease(){if(this.x<-r.offsetWidth*.3)kill(r);else gsap.to(this.target,{x:0,duration:.3,ease:'power3.out'})}})[0]);card._kill.push(()=>ds.forEach(d=>d.kill()));
  let k=0;card._timers.push(setInterval(()=>{if(Date.now()<idle)return;const r=rows[k++%3],f=r.querySelector('.fr');gsap.timeline().to(f,{x:-r.offsetWidth*.24,duration:.45,ease:'power2.out'}).add(()=>kill(r),'+=.7')},3200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx145` rules from `site/fx.css`

_No dedicated `.fx145` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #145
