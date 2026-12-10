# 335 · Eye Follow Button — 跟隨眼睛按鈕

A pair of eyes in the button follows the cursor, looks around when idle and blinks now and then

- Component: Button (`button`)
- Timing: Hover & click, Idle loop
- Tech: GSAP
- Uses: UI interaction, Emphasis
- Style / keywords: 眼睛 跟隨 盯著 瞳孔 眨眼 可愛 俏皮 角色 聯絡按鈕 CTA Eyes Follow Cursor Pupil Tracking Blink Googly Eyes Playful Button
- Tag: Eyes · CTA
- Example text: "Get in touch" (stage background: acc)
- Added: 2026-11-12
- Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI prompt (site copy format):**

```text
"Eye Follow Button" motion effect: A pill-shaped call-to-action button: bold text on the left and two round eye whites tucked right against the right edge, each with a small pupil, with very little right padding so the eyes nearly touch the edge. The pupils turn to follow the cursor (anywhere on the page, not just over the button), catching up with a smooth ease-out, limited to about 90% of the eye white; each eye computes its direction from its own center, so they go slightly cross-eyed when the cursor is close. After the cursor has been still for a few seconds, the eyes look around on their own, occasionally glancing back to the front; they blink at random every 2 to 4.6 s (the eye whites squash vertically and spring back, about 0.2 s). Hovering the button scales it up slightly with a deeper shadow, and pressing shrinks it. (GSAP: pupils tween x, y with gsap.quickTo, about 0.55 s power3.out; direction = target point minus eye center, length = min(distance, (eye diameter − pupil diameter)/2 × 0.9); listen for pointermove on window)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx335">`, preview text "Get in touch". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Eye Follow Button".

### JavaScript — `FX[335]` from `site/fx.js`

```js
335(s,x,card){const b=el('span','eb'),t=el('span','eb-t'),E=el('span','eb-e');t.textContent=x;
  const eyes=[0,1].map(()=>{const o=el('i','eb-o'),p=el('b','eb-p');o.append(p);E.append(o);
    return {o,p,qx:gsap.quickTo(p,'x',{duration:.55,ease:'power3.out'}),qy:gsap.quickTo(p,'y',{duration:.55,ease:'power3.out'})}});
  b.append(t,E);s.append(b);
  // 瞳孔朝目標點移動，距離限制在眼白內（可動範圍 90%）
  const look=(cx,cy)=>eyes.forEach(e=>{const r=e.o.getBoundingClientRect(),m=(r.width-e.p.offsetWidth)/2*.9,dx=cx-(r.left+r.width/2),dy=cy-(r.top+r.height/2),d=Math.hypot(dx,dy)||1,k=Math.min(d,m)/d;e.qx(dx*k);e.qy(dy*k)});
  let last=-1e9,idle=0,blink=performance.now()/1000+1.6;
  const mv=e=>{last=performance.now();look(e.clientX,e.clientY)};
  window.addEventListener('pointermove',mv,{passive:true});window.addEventListener('pointerdown',mv,{passive:true});
  card._kill.push(()=>{window.removeEventListener('pointermove',mv);window.removeEventListener('pointerdown',mv)});
  ticks.set(card,tt=>{
    if(tt>blink){blink=tt+2+Math.random()*2.6;gsap.timeline().to(eyes.map(e=>e.o),{scaleY:.1,duration:.08,ease:'power1.in'}).to(eyes.map(e=>e.o),{scaleY:1,duration:.14,ease:'power1.out'})}
    if(performance.now()-last<2500||tt<idle)return;idle=tt+.9+Math.random()*1.3;
    const r=b.getBoundingClientRect(),a=Math.random()*Math.PI*2,R=Math.random()<.25?0:r.width;look(r.right-r.height+Math.cos(a)*R,r.top+r.height/2+Math.sin(a)*R)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx335` rules from `site/fx.css`

```css
.fx335 .eb{display:inline-flex;align-items:center;gap:3.2cqw;padding:1cqw 1cqw 1cqw 3.4cqw;border-radius:99px;background:#111;color:#fff;cursor:pointer;user-select:none;-webkit-user-select:none;
  box-shadow:0 1.2cqw 3cqw rgba(0,0,0,.18);transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.fx335 .eb:hover{transform:scale(1.04);box-shadow:0 1.8cqw 4cqw rgba(0,0,0,.24)}
.fx335 .eb:active{transform:scale(.97)}
.fx335 .eb-t{font-size:3.2cqw;font-weight:700;letter-spacing:-.01em;white-space:nowrap}
.fx335 .eb-e{display:flex;gap:.7cqw}
.fx335 .eb-o{width:6.6cqw;height:6.6cqw;border-radius:50%;background:#fff;display:grid;place-items:center;overflow:hidden}
.fx335 .eb-p{width:2cqw;height:2cqw;border-radius:50%;background:#111}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #335
