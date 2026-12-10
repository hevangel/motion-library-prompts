# 253 · Velocity Stretch Cursor — 速度拉伸游標

A round cursor stretches along its direction with speed and returns to a circle when still

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 速度 拉伸 拉長 彈性 方向 Velocity Stretch Squash Cursor Elastic 游標 滑鼠
- Tag: JS rAF
- Example text: "Stretch" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Velocity Stretch Cursor" motion effect: A round cursor follows the mouse with a smooth lag, computing its speed each frame: the faster it moves, the more the circle stretches along its direction of travel and flattens perpendicular to it, like springy jelly; when the mouse stops it slowly returns to a perfect circle. (JS requestAnimationFrame: lerp the position toward the target; speed = this frame's displacement length, angle = atan2(dy,dx); transform = translate → rotate(angle) → scale(1 + speed factor, 1 − speed factor × 0.45), with the speed factor itself lerped to avoid jitter)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx253">`, preview text "Stretch". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Velocity Stretch Cursor".

### JavaScript — `FX[253]` from `site/fx.js`

```js
253(s,x,card){const l=el('div','abs gl cr-vs');l.append(T(x,Math.min(13,56/chars(x).length)));const c=el('i','cr-vc');l.append(c);s.append(l);let px0=0,py0=0,tx=0,ty=0,cx=0,cy=0,sc=0,ang=0;
  vpointer(l,card,(px,py)=>{tx=px;ty=py});const prev=ticks.get(card);
  ticks.set(card,t=>{prev&&prev(t);const nx=cx+(tx-cx)*.22,ny=cy+(ty-cy)*.22,vx=nx-cx,vy=ny-cy,v=Math.hypot(vx,vy);cx=nx;cy=ny;sc+=(Math.min(v/14,1)-sc)*.25;if(v>.4)ang=Math.atan2(vy,vx)*180/Math.PI;
    c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%) rotate(${ang}deg) scale(${1+sc*1.3},${1-sc*.45})`})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx253` rules from `site/fx.css`

_No dedicated `.fx253` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #253
