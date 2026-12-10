# 172 · Warp Speed — 星空穿越

Stars fly out from the center as streaks of light, speeding up when the cursor enters

- Component: Background (`bg`)
- Timing: Idle loop, Hover & click
- Tech: Canvas
- Uses: Headline & hero, Background decor
- Style / keywords: 星空 星星 穿越 太空 光速 隧道 Starfield Warp Hyperspace Space Canvas 粒子 particles requestAnimationFrame 互動背景
- Tag: Canvas 3D
- Example text: "WARP SPEED" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Warp Speed" motion effect: A hero background of stars flying toward the camera: each star starts near the center of the screen and gets brighter and bigger as it approaches, stretching into short radial streaks like a spaceship jumping to warp; when the cursor enters, the speed ramps up smoothly and the vanishing point shifts slightly toward the cursor, easing back to cruising speed when it leaves. The headline in front stays clear. (Canvas 2D: each star has x, y, z; z decreases each frame, projected position = center + x/z × focal length, draw a line from last frame's projected position to this frame's; cover the canvas with a semi-transparent fill each frame for trails)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx172">`, preview text "WARP SPEED". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Warp Speed".

### JavaScript — `FX[172]` from `site/fx.js`

```js
172(s,x,card){cfx(s,card,{init:()=>({S:[...Array(320)].map(()=>({x:rnd(-1,1),y:rnd(-1,1),z:rnd(.05,1),pz:0})),v:.25,c:accRGB(s)}),
  frame:(c,W,H,t,dt,m,o)=>{o.v+=((m.in?1.4:.25)-o.v)*.05;c.fillStyle=`rgba(${BGD},.55)`;c.fillRect(0,0,W,H);const cx=W/2+(m.in?(m.x-W/2)*.25:0),cy=H/2+(m.in?(m.y-H/2)*.25:0),F=W*.45;
    o.S.forEach((p,i)=>{p.pz=p.z;p.z-=o.v*dt;if(p.z<=.02){p.x=rnd(-1,1);p.y=rnd(-1,1);p.z=1;p.pz=1}const sx=cx+p.x/p.z*F,sy=cy+p.y/p.z*F,px=cx+p.x/p.pz*F,py=cy+p.y/p.pz*F;
      c.strokeStyle=i%5?`rgba(255,255,255,${1-p.z})`:`rgba(${o.c},${1-p.z})`;c.lineWidth=(1-p.z)*2.2;c.beginPath();c.moveTo(px,py);c.lineTo(sx,sy);c.stroke()})}});
  const tx=T(x,Math.min(11,56/chars(x).length));tx.classList.add('cvt');s.append(tx)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx172` rules from `site/fx.css`

_No dedicated `.fx172` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #172
