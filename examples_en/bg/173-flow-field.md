# 173 · Flow Field — 流場線條

Thousands of fine lines flow along invisible currents, and the cursor stirs them

- Component: Background (`bg`)
- Timing: Idle loop, Hover & click
- Tech: Canvas
- Uses: Background decor, Headline & hero
- Style / keywords: 流場 氣流 線條 生成藝術 有機 Flow Field Generative Art Perlin Noise Lines Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas trails
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Flow Field" motion effect: The background is filled with hundreds of invisible tiny particles, each moving according to the “flow direction” at its position (from smoothly varying noise or trig functions that slowly change over time) and leaving a very fine trail that slowly fades, so the whole thing looks like a constantly flowing texture of wind or water; near the cursor the flow is twisted, forming stirred-up eddies. (Canvas 2D: each frame cover the canvas with a low-opacity fill for trails, then move each particle a short step along angle = f(x, y, t) and draw a line; respawn particles when their life ends or they leave the canvas; simplex noise makes the field look more natural)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx173">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Flow Field".

### JavaScript — `FX[173]` from `site/fx.js`

```js
173(s,x,card){cfx(s,card,{init:(c,W,H)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);return{P:[...Array(700)].map(()=>({x:rnd(0,W),y:rnd(0,H),l:rnd(0,200)})),c:accRGB(s)}},
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgba(${BGD},.06)`;c.fillRect(0,0,W,H);c.lineWidth=1;const [mx,my]=demoPt(t,W,H,m),R=W*.18;
    o.P.forEach((p,i)=>{let a=(Math.sin(p.x*.012+t*.25)+Math.cos(p.y*.014-t*.18)+Math.sin((p.x+p.y)*.006))*Math.PI*.8;const dx=p.x-mx,dy=p.y-my,d=Math.hypot(dx,dy);if(d<R)a+=(1-d/R)*Math.PI*.9;
      const nx=p.x+Math.cos(a)*W*.0025,ny=p.y+Math.sin(a)*W*.0025;c.strokeStyle=i%3?`rgba(${o.c},.55)`:'rgba(255,255,255,.35)';c.beginPath();c.moveTo(p.x,p.y);c.lineTo(nx,ny);c.stroke();p.x=nx;p.y=ny;
      if(--p.l<0||p.x<0||p.x>W||p.y<0||p.y>H){p.x=rnd(0,W);p.y=rnd(0,H);p.l=rnd(100,260)}})}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx173` rules from `site/fx.css`

_No dedicated `.fx173` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #173
