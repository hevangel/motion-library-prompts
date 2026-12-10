# 121 · Cursor Trail — 游標拖尾軌跡

A line trails behind the cursor, thinning and fading

- Component: Cursor (`cursor`)
- Timing: Hover & click, Idle loop
- Tech: Canvas
- Uses: UI interaction, Background decor
- Style / keywords: 游標 拖尾 軌跡 線條 殘影 Cursor Trail Line Comet Canvas
- Tag: Canvas trail
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Cursor Trail" motion effect: As the cursor moves, a smooth line trails behind it, thicker and clearer near the cursor and thinner and more transparent toward the tail, like a comet's tail; when the cursor stops, the tail gradually retracts into it. The cursor itself is a small dot. (Canvas 2D: each frame push the cursor position into an array keeping only the last ~28 points, draw the segments in order with line width and opacity increasing by index; size the canvas for devicePixelRatio; cursor:none on the container)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx121">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Cursor Trail".

### JavaScript — `FX[121]` from `site/fx.js`

```js
121(s,x,card){const cv=el('canvas','pnet trail');s.append(cv);const ctx=cv.getContext('2d');const col=getComputedStyle(s).getPropertyValue('--a').trim()||'#ff7a2f';let pts=[],m=null;
  cv.addEventListener('pointermove',e=>{const r=cv.getBoundingClientRect();m=[e.clientX-r.left,e.clientY-r.top]});cv.addEventListener('pointerleave',()=>m=null);
  ticks.set(card,t=>{const dpr=devicePixelRatio||1,W=s.offsetWidth,H=s.offsetHeight;if(!W)return;if(cv.width!==Math.round(W*dpr)){cv.width=Math.round(W*dpr);cv.height=Math.round(H*dpr)}
    const p=m||[W*(.5+.38*Math.sin(t*1.7)),H*(.5+.3*Math.sin(t*2.6+1))];pts.push(p);if(pts.length>28)pts.shift();
    ctx.setTransform(dpr,0,0,dpr,0,0);ctx.clearRect(0,0,W,H);ctx.lineCap='round';ctx.strokeStyle=col;
    for(let i=1;i<pts.length;i++){const k=i/pts.length;ctx.globalAlpha=k;ctx.lineWidth=k*W*.022;ctx.beginPath();ctx.moveTo(...pts[i-1]);ctx.lineTo(...pts[i]);ctx.stroke()}
    ctx.globalAlpha=1;ctx.fillStyle='#fff';ctx.beginPath();ctx.arc(p[0],p[1],W*.012,0,7);ctx.fill()})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx121` rules from `site/fx.css`

_No dedicated `.fx121` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #121
