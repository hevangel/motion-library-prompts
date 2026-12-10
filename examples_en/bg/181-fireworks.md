# 181 · Fireworks — 煙火

Fireworks rise to where you click and burst; they launch on their own when idle

- Component: Background (`bg`)
- Timing: Hover & click, Idle loop
- Tech: Canvas
- Uses: Emphasis, Background decor
- Style / keywords: 煙火 慶祝 爆炸 粒子 活動 節慶 Fireworks Celebration Particles Explosion Click Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas particles
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Fireworks" motion effect: A night-sky background: clicking anywhere launches a firework from the bottom of the screen up to the click point, where it bursts into dozens of sparks that scatter, fall under gravity, slow with drag and gradually fade, leaving brief trails; when idle, fireworks launch randomly on their own. Good for campaign pages and completion celebrations. (Canvas 2D: rockets rise with ease-out interpolation; on burst create a particle array, each frame updating velocity (× drag, + gravity) and lifetime; cover the canvas with a semi-transparent fill each frame for trails)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx181">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Fireworks".

### JavaScript — `FX[181]` from `site/fx.js`

```js
181(s,x,card){let auto=0;cfx(s,card,{init:(c,W,H,m)=>{c.fillStyle=`rgb(${BGD})`;c.fillRect(0,0,W,H);const o={R:[],P:[]};m.click=(px,py)=>{auto=Date.now();launch(o,W,H,px,py)};return o},
  frame:(c,W,H,t,dt,m,o)=>{c.fillStyle=`rgba(${BGD},.2)`;c.fillRect(0,0,W,H);if(Date.now()-auto>2500&&Math.random()<dt*1.3)launch(o,W,H,rnd(.2,.8)*W,rnd(.15,.5)*H);
    o.R=o.R.filter(r=>{r.t+=dt/.7;const k=Math.min(1,r.t),e=1-(1-k)**3,y=r.sy+(r.ty-r.sy)*e,xx=r.sx+(r.tx-r.sx)*e;c.fillStyle=`hsl(${r.h},100%,80%)`;c.beginPath();c.arc(xx,y,2,0,7);c.fill();
      if(k>=1){for(let i=0;i<70;i++){const a=rnd(0,6.3),v=rnd(.5,1)*W*.006;o.P.push({x:r.tx,y:r.ty,vx:Math.cos(a)*v,vy:Math.sin(a)*v,l:1,h:r.h+rnd(-20,20)})}return false}return true});
    o.P=o.P.filter(p=>{p.vx*=.97;p.vy=p.vy*.97+W*.00009;p.x+=p.vx;p.y+=p.vy;p.l-=dt*.7;c.fillStyle=`hsla(${p.h},100%,65%,${p.l})`;c.beginPath();c.arc(p.x,p.y,1.8,0,7);c.fill();return p.l>0})}});
  function launch(o,W,H,tx,ty){o.R.push({sx:tx+rnd(-W*.05,W*.05),sy:H,tx,ty,t:0,h:rnd(0,360)})}}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx181` rules from `site/fx.css`

_No dedicated `.fx181` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #181
