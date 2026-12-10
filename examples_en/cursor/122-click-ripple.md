# 122 · Click Ripple — 點擊漣漪

Click anywhere and a ripple spreads from that spot

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 游標 點擊 漣漪 波紋 回饋 Click Ripple Wave Feedback Material
- Tag: Click ripple
- Example text: "CLICK ANYWHERE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Click Ripple" motion effect: Clicking anywhere in the area sends out a semi-transparent filled circle and an outline ring (the ring 0.12 s later) from the click point, both growing from 0 to several times a thumb's size and fading, about 0.85 s with a strong ease-out, giving clear click feedback; rapid clicks overlap their ripples. (How: on pointerdown create a circle at the click coordinates, animate scale(0→1) + opacity(1→0) with CSS keyframes, remove the element when done)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx122">`, preview text "CLICK ANYWHERE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Click Ripple".

### JavaScript — `FX[122]` from `site/fx.js`

```js
122(s,x,card){const l=el('div','abs gl rp');l.append(T(x,Math.min(9,50/chars(x).length)));const cur=el('div','vcur');cur.style.transition='transform .35s ease,opacity .2s';cur.innerHTML=ARROW;l.append(cur);s.append(l);let real=0;
  const ripple=(px,py)=>{for(let k=0;k<2;k++){const r=el('i','rpl'+(k?'':' f'));r.style.left=px+'px';r.style.top=py+'px';r.style.animationDelay=k*.12+'s';l.append(r);setTimeout(()=>r.remove(),1100)}};
  l.addEventListener('pointerdown',e=>{const r=l.getBoundingClientRect();real=Date.now();cur.style.opacity=0;ripple(e.clientX-r.left,e.clientY-r.top)});l.addEventListener('pointerleave',()=>cur.style.opacity='');
  card._timers.push(setInterval(()=>{if(Date.now()-real<3000)return;cur.style.opacity='';const W=l.offsetWidth,H=l.offsetHeight,px=W*(.2+Math.random()*.6),py=H*(.25+Math.random()*.5);cur.style.transform=`translate(${px}px,${py}px)`;setTimeout(()=>ripple(px,py),380)},1100))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx122` rules from `site/fx.css`

_No dedicated `.fx122` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #122
