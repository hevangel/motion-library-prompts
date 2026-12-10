# 176 · Metaballs — 融合球

Floating blobs stick together like liquid when they get close

- Component: Background (`bg`)
- Timing: Idle loop, Hover & click
- Tech: Canvas
- Uses: Background decor, Headline & hero
- Style / keywords: 融合球 液體 黏液 有機 熔岩燈 Metaballs Liquid Blob Gooey Lava Lamp Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas field
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Metaballs" motion effect: A few blobs of different sizes float slowly in the background, bouncing off the edges; when two get close their edges merge smoothly like liquid, stretching a connecting neck, and break apart again when they separate; one blob follows the cursor so you can “stick” it to the others. An organic lava-lamp feel. (Canvas: on a low-resolution grid compute each cell's field strength Σ r²/d², fill cells above a threshold with soft edges, then draw it scaled up; or use the CSS filter blur + contrast “gooey” trick)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx176">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Metaballs".

### JavaScript — `FX[176]` from `site/fx.js`

```js
176(s,x,card){cfx(s,card,{init:(c,W,H,m)=>{const g=4,gw=Math.ceil(W/g),gh=Math.ceil(H/g),off=document.createElement('canvas');off.width=gw;off.height=gh;const oc=off.getContext('2d');
    return{g,gw,gh,off,oc,img:oc.createImageData(gw,gh),c:accRGB(s),B:[...Array(5)].map(()=>({x:rnd(.2,.8)*gw,y:rnd(.2,.8)*gh,vx:rnd(-12,12),vy:rnd(-9,9),r:rnd(.09,.14)*gh}))}},
  frame:(c,W,H,t,dt,m,o)=>{const{gw,gh,img,B}=o,d=img.data,[mx,my]=demoPt(t,W,H,m);B.forEach(b=>{b.x+=b.vx*dt;b.y+=b.vy*dt;if(b.x<b.r||b.x>gw-b.r)b.vx*=-1;if(b.y<b.r||b.y>gh-b.r)b.vy*=-1});
    const all=[...B,{x:mx/o.g,y:my/o.g,r:gh*.13}];const[R,G,Bc]=o.c;
    for(let y=0;y<gh;y++)for(let x=0;x<gw;x++){let f=0;for(const b of all){const dx=x-b.x,dy=y-b.y;f+=b.r*b.r/(dx*dx+dy*dy+1)}const i=(y*gw+x)*4,k=Math.max(0,Math.min(1,(f-.9)*6));
      d[i]=21+(R-21)*k;d[i+1]=22+(G-22)*k;d[i+2]=26+(Bc-26)*k;d[i+3]=255}
    o.oc.putImageData(img,0,0);c.imageSmoothingEnabled=true;c.drawImage(o.off,0,0,W,H)}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx176` rules from `site/fx.css`

_No dedicated `.fx176` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #176
