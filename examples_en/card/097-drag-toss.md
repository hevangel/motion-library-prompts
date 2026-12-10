# 097 · Drag & Toss — 拖曳甩動

Cards you can drag and toss with inertia

- Component: Card & group (`card`)
- Timing: Drag & gesture
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 
- Tag: Draggable · Inertia
- Example text: "DRAG ME" (stage background: acc)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Drag & Toss" motion effect: A few cards can be dragged with a mouse or finger; on release they glide with inertia based on throw speed, slowing and bouncing back at the edges, and the card being dragged comes to the top. (GSAP: Draggable.create { bounds, inertia:true, edgeResistance }, requires InertiaPlugin)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx97">`, preview text "DRAG ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Drag & Toss".

### JavaScript — `FX[97]` from `site/fx.js`

```js
97(s,x,card){const l=layer(s);const cs=[x,'✦','●'].map((v,i)=>{const c=el('div','dcard');c.textContent=v;c.style.left=[10,40,66][i]+'%';c.style.top=[22,52,18][i]+'%';l.append(c);return c});let idle=true,it;
  const ds=Draggable.create(cs,{bounds:l,inertia:true,edgeResistance:.7,zIndexBoost:true,onPress(){idle=false;clearTimeout(it);gsap.killTweensOf(this.target)},onRelease(){it=setTimeout(()=>idle=true,4000)}});card._kill.push(()=>ds.forEach(d=>d.kill()));
  card._timers.push(setInterval(()=>{if(!idle)return;const c=gsap.utils.random(cs);const W=l.offsetWidth,H=l.offsetHeight;gsap.to(c,{x:gsap.utils.random(-W*.15,W*.15),y:gsap.utils.random(-H*.15,H*.15),rotation:gsap.utils.random(-14,14),duration:1,ease:'power3.out'})},1600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx97` rules from `site/fx.css`

_No dedicated `.fx97` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #97
