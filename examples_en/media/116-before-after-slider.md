# 116 · Before / After Slider — 前後對比滑桿

Drag the middle handle to compare two images

- Component: Image & media (`media`)
- Timing: Drag & gesture, Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 圖片 比較 對比 前後 滑桿 拖曳 Before After Compare Slider Image Comparison
- Tag: clip-path · Drag
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Before / After Slider" motion effect: Two images of the same size overlap, with a vertical line and a round handle (with left/right arrows) in the middle, labeled BEFORE at top left and AFTER at top right. Dragging the handle moves the divider left and right, showing the original on the left and the edited image on the right for easy comparison; when idle it can sway slowly to hint that it's draggable. (How: the top image uses clip-path:inset(0 0 0 var(--p)), pointerdown/pointermove compute the cursor's ratio within the frame and write --p; the handle uses setPointerCapture so dragging continues outside the frame; set touch-action:pan-y on mobile)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx116">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Before / After Slider".

### JavaScript — `FX[116]` from `site/fx.js`

```js
116(s,x,card){const w=el('div','ba');w.innerHTML=`<div class="b1">${scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8')}</div><div class="b2">${scene('#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0')}</div><div class="hd"><i></i></div><span class="lb l">BEFORE</span><span class="lb r">AFTER</span>`;s.append(w);
  let drag=false,idle=0;const set=v=>w.style.setProperty('--p',v*100+'%');set(.5);const move=e=>{const r=w.getBoundingClientRect();set(Math.min(1,Math.max(0,(e.clientX-r.left)/r.width)))};
  w.addEventListener('pointerdown',e=>{drag=true;idle=Infinity;w.setPointerCapture(e.pointerId);move(e)});w.addEventListener('pointermove',e=>{if(drag)move(e)});w.addEventListener('pointerup',()=>{drag=false;idle=performance.now()+3000});
  ticks.set(card,t=>{if(!drag&&performance.now()>idle)set(.5+.38*Math.sin(t*1.2))})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx116` rules from `site/fx.css`

_No dedicated `.fx116` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #116
