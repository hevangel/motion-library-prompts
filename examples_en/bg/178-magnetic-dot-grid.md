# 178 · Magnetic Dot Grid — 磁力點陣

A full grid of dots is pushed away and grows as the cursor passes

- Component: Background (`bg`)
- Timing: Hover & click
- Tech: Canvas
- Uses: Background decor, UI interaction
- Style / keywords: 點陣 圓點 網格 磁力 排斥 互動背景 Dot Grid Repel Magnetic Interactive Background Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas spring
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Magnetic Dot Grid" motion effect: The background is a neat grid of tiny dots; as the cursor moves, nearby dots are pushed outward, grow and switch to the accent color, the closer the farther, then spring back into place after it leaves, forming a dent that follows the cursor. Subtle but very interactive. (Canvas 2D: each dot stores its original position; target = original + direction away from cursor × influence factor, with velocity + damping for a spring return; size and opacity interpolated by distance)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx178">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Magnetic Dot Grid".

### JavaScript — `FX[178]` from `site/fx.js`

```js
178(s,x,card){cfx(s,card,{init:(c,W,H)=>{const g=W/34,D=[];for(let y=g/2;y<H;y+=g)for(let xx=g/2;xx<W;xx+=g)D.push({ox:xx,oy:y,x:xx,y,vx:0,vy:0});return{D,g,c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{c.clearRect(0,0,W,H);const [mx,my]=demoPt(t,W,H,m),R=W*.14;
    o.D.forEach(p=>{const dx=p.ox-mx,dy=p.oy-my,d=Math.hypot(dx,dy)||1,k=Math.max(0,1-d/R);const tx=p.ox+dx/d*k*R*.45,ty=p.oy+dy/d*k*R*.45;p.vx+=(tx-p.x)*.15;p.vy+=(ty-p.y)*.15;p.vx*=.75;p.vy*=.75;p.x+=p.vx;p.y+=p.vy;
      c.fillStyle=k>.02?`rgba(${o.c},${.4+k*.6})`:'rgba(255,255,255,.22)';c.beginPath();c.arc(p.x,p.y,o.g*(.12+k*.22),0,7);c.fill()})}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx178` rules from `site/fx.css`

_No dedicated `.fx178` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #178
