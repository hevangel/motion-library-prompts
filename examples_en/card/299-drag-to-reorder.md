# 299 · Drag to Reorder — 拖曳排序清單

Drag a row up or down and the others make way; it springs into place and numbers update

- Component: Card & group (`card`)
- Timing: Drag & gesture
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 拖曳 排序 重新排列 清單 待辦 sortable Drag Reorder List Sortable 卡片 群組
- Tag: Draggable
- Example text: "PLAN DESIGN BUILD LAUNCH" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Drag to Reorder" motion effect: A sortable list with a drag handle on the left of each row and its order number on the right: pressing a row lifts it slightly larger (deeper shadow and border) so it can be dragged up or down; as it passes other rows, they smoothly move up or down to make room; on release the dragged row drops into its new place with a little spring and all numbers update to the new order. (GSAP Draggable type:"y": while dragging compute the target index from y ÷ row height, reorder the array and tween the other rows to index × row height; snap with back.out on release)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx299">`, preview text "PLAN DESIGN BUILD LAUNCH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Drag to Reorder".

### JavaScript — `FX[299]` from `site/fx.js`

```js
299(s,x,card){const ws=words(x).slice(0,4);const l=el('ul','cg-dl');const items=ws.map((t,i)=>{const li=el('li');li.innerHTML='<span class="cg-hd" aria-hidden="true">⋮⋮</span><b></b><em>0'+(i+1)+'</em>';li.querySelector('b').textContent=t;l.append(li);return li});s.append(l);
  let order=[...items],H=0,real=0;const pos=(skip)=>order.forEach((li,i)=>{if(li!==skip)gsap.to(li,{y:i*H,duration:.3,ease:'power3.out'})});
  requestAnimationFrame(()=>{H=items[0].offsetHeight+6;l.style.height=H*items.length+'px';order.forEach((li,i)=>gsap.set(li,{y:i*H}));
    items.forEach(li=>Draggable.create(li,{type:'y',trigger:li,onPress(){real=Date.now()+1e9;li.classList.add('drag');gsap.to(li,{scale:1.04,duration:.2})},onDrag(){const ni=Math.max(0,Math.min(order.length-1,Math.round(this.y/H)));const oi=order.indexOf(li);if(ni!==oi){order.splice(oi,1);order.splice(ni,0,li);pos(li)}},
      onRelease(){real=Date.now();li.classList.remove('drag');gsap.to(li,{y:order.indexOf(li)*H,scale:1,duration:.35,ease:'back.out(2)'});order.forEach((o,i)=>o.querySelector('em').textContent='0'+(i+1))}}))});
  card._kill.push(()=>items.forEach(li=>{const d=Draggable.get(li);d&&d.kill()}));
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000||!H)return;const a=order.pop();order.splice(Math.floor(Math.random()*order.length),0,a);order.forEach((li,i)=>{gsap.to(li,{y:i*H,duration:.5,ease:'power3.inOut'});li.querySelector('em').textContent='0'+(i+1)})},2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx299` rules from `site/fx.css`

_No dedicated `.fx299` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #299
