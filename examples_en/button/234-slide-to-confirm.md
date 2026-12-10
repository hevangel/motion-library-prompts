# 234 · Slide to Confirm — 滑動確認

Drag the knob all the way to confirm; it springs back if not, with a shimmering hint

- Component: Button (`button`)
- Timing: Drag & gesture
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 滑動 確認 解鎖 付款 拖曳 Slide To Unlock Confirm Swipe Button Payment 按鈕
- Tag: Draggable
- Example text: "SLIDE TO PAY" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Slide to Confirm" motion effect: A pill-shaped track with a round handle (with a right arrow) on the left and hint text in the middle with a shine sweeping across it from left to right. As the user drags the handle, the track behind it fills and the hint fades; releasing near the far right confirms, filling the whole track and changing the text to “Done ✓”; releasing short of the end springs the handle back to the start. (GSAP Draggable type:"x" with bounds limited to the track, onDrag updates the fill width, onRelease checks whether it passed 85%; the shine uses background-clip:text with a moving gradient)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx234">`, preview text "SLIDE TO PAY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Slide to Confirm".

### JavaScript — `FX[234]` from `site/fx.js`

```js
234(s,x,card){const w=el('div','bx-sl');w.innerHTML='<span class="bx-st"></span><i class="bx-sf"></i><b class="bx-kn">'+'<svg viewBox="0 0 24 24"><path d="M5 12h13M13 6l6 6-6 6"/></svg></b>';w.querySelector('.bx-st').textContent=x;w.style.fontSize=Math.min(4.2,36/chars(x).length)+'cqw';s.append(w);
  const kn=w.querySelector('.bx-kn'),fill=w.querySelector('.bx-sf'),st=w.querySelector('.bx-st');let idle=0,done=false;const max=()=>w.offsetWidth-kn.offsetWidth-w.offsetHeight*.16;
  const upd=v=>{fill.style.width=v+kn.offsetWidth+'px';st.style.opacity=1-v/max()*1.4};
  const finish=()=>{done=true;w.classList.add('ok');st.textContent=TL('完成 ✓','Done ✓');st.style.opacity=1;setTimeout(()=>{w.classList.remove('ok');st.textContent=x;gsap.to(kn,{x:0,duration:.5,ease:'power3.out',onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:()=>done=false})},1400)};
  const dr=Draggable.create(kn,{type:'x',bounds:{minX:0,maxX:max()},onPress(){idle=Date.now()+5000;if(!done)gsap.killTweensOf(kn);this.applyBounds({minX:0,maxX:max()})},onDrag(){upd(this.x)},onRelease(){if(this.x>max()*.85){gsap.to(kn,{x:max(),duration:.15,onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:finish})}else gsap.to(kn,{x:0,duration:.45,ease:'back.out(2)',onUpdate:()=>upd(gsap.getProperty(kn,'x'))})}})[0];card._kill.push(()=>dr.kill());
  card._timers.push(setInterval(()=>{if(done||Date.now()<idle)return;gsap.to(kn,{x:max(),duration:.9,ease:'power2.inOut',onUpdate:()=>upd(gsap.getProperty(kn,'x')),onComplete:finish})},3600))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx234` rules from `site/fx.css`

_No dedicated `.fx234` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #234
