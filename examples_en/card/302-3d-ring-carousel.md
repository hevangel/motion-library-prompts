# 302 · 3D Ring Carousel — 3D 環形輪播

Cards form a ring that slowly rotates in 3D and can be dragged left and right

- Component: Card & group (`card`)
- Timing: Idle loop, Drag & gesture
- Tech: GSAP
- Uses: Headline & hero, UI interaction
- Style / keywords: 3D 環形 旋轉木馬 輪播 圓環 Ring Carousel 3D Rotate Gallery Drag 卡片 群組
- Tag: GSAP 3D
- Example text: "BEACH FOREST NIGHT AFTERNOON CITY WOODS LAKE DESERT" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"3D Ring Carousel" motion effect: Eight image cards form a ring in 3D space that slowly rotates about once every 24 s, cards in front bigger and closer, cards behind smaller and farther, with cards facing away hidden; the user can press and drag left and right to turn the ring, and on release it keeps rotating from the current angle. (CSS 3D: perspective on the container, the ring transform-style:preserve-3d, each card rotateY(i × 360/N) translateZ(radius) with backface-visibility:hidden; GSAP loops the ring's rotationY, pausing while Draggable sets the angle from the drag offset)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx302">`, preview text "BEACH FOREST NIGHT AFTERNOON CITY WOODS LAKE DESERT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "3D Ring Carousel".

### JavaScript — `FX[302]` from `site/fx.js`

```js
302(s,x,card){const ws=words(x);const sc=el('div','abs gl cg-rs');const ring=el('div','cg-rg');const N=8;const cs=[...Array(N)].map((_,i)=>{const c=el('div','cg-rc');c.innerHTML=mdImg(i)+'<b></b>';c.querySelector('b').textContent=ws[i%ws.length];c.style.transform=`rotateY(${i*360/N}deg) translateZ(var(--r))`;ring.append(c);return c});sc.append(ring);s.append(sc);
  const tw=gsap.to(ring,{rotationY:-360,duration:24,ease:'none',repeat:-1});const dr=Draggable.create(el('div'),{trigger:sc,type:'x',onPress(){tw.pause();this.r0=gsap.getProperty(ring,'rotationY')},onDrag(){gsap.set(ring,{rotationY:this.r0+(this.x-this.startX)*.4})},onRelease(){const r=gsap.getProperty(ring,'rotationY');tw.progress(((-r%360)+360)%360/360).resume()}})[0];card._kill.push(()=>dr.kill())}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx302` rules from `site/fx.css`

_No dedicated `.fx302` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #302
