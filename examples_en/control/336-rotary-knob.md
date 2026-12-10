# 336 · Rotary Knob — 旋鈕調整

Drag the knob to any angle; the ticks light up with the value as the number smoothly follows

- Component: Form & control (`control`)
- Timing: Drag & gesture, Hover & click
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 旋鈕 調整鈕 音量 數值 刻度 擬物 硬體 混音台 Rotary Knob Dial Volume Control Skeuomorphic Ticks Value Drag
- Tag: Knob · Control
- Example text: "VOLUME" (stage background: dark)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Rotary Knob" motion effect: A skeuomorphic round knob: a thin knurled ring around the edge, a slightly recessed cap in the middle and a small glowing indicator dot on top; around the knob is a ring of 31 ticks running from −135° at the bottom left to 135° at the bottom right, leaving a 90° gap at the bottom, with the current value and a small label below. Press the knob (or anywhere on the tick ring) and drag around it, and the knob turns to the pointer's angle, mapped to 0–100; dragging through the bottom gap stops at the nearer end so it never jumps from 100 to 0. The displayed value catches up to the target with a smooth ease-out, and ticks light up from the start to the current value with a slight glow. Hovering the knob scales it up slightly and pressing shrinks it slightly. After a few idle seconds it turns to a random value on its own as a demo. (Angle = atan2(dx, −dy), with straight up as 0° and clockwise positive; each tick is placed on the arc with rotate and transform-origin at the center)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx336">`, preview text "VOLUME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Rotary Knob".

### JavaScript — `FX[336]` from `site/fx.js`

```js
336(s,x,card){const N=31,w=el('div','kb'),r=el('div','kb-r'),k=el('div','kb-k','<i class="kb-dot"></i>'),v=el('div','kb-v','<b>0</b><span></span>');v.querySelector('span').textContent=x;
  const T=[...Array(N)].map((_,i)=>{const t=el('i');t.style.rotate=(-135+270*i/(N-1))+'deg';r.append(t);return t});
  w.append(r,k,v);s.append(w);const nb=v.querySelector('b');
  let cur=0,tgt=0,lt=0,act=-1e9,demo=0,drag=false;
  // 指標相對旋鈕中心的角度（正上方 0°、順時針為正）對應到 0–100；底部 90° 的空檔不跨越，停在較近的一端
  const fromPt=e=>{const b=k.getBoundingClientRect(),a=Math.atan2(e.clientX-(b.left+b.width/2),-(e.clientY-(b.top+b.height/2)))*180/Math.PI;tgt=Math.abs(a)>135?(tgt>50?100:0):(a+135)/2.7};
  w.addEventListener('pointerdown',e=>{drag=true;act=performance.now();w.setPointerCapture(e.pointerId);k.classList.add('grab');fromPt(e)});
  w.addEventListener('pointermove',e=>{if(!drag)return;act=performance.now();fromPt(e)});
  const up=()=>{drag=false;k.classList.remove('grab')};w.addEventListener('pointerup',up);w.addEventListener('pointercancel',up);
  ticks.set(card,t=>{const dt=Math.min(.05,t-(lt||t));lt=t;if(!demo)demo=t+.6;
    if(!drag&&performance.now()-act>3000&&t>demo){demo=t+1.8;tgt=8+Math.random()*88}
    cur+=(tgt-cur)*Math.min(1,dt*9);k.style.rotate=(-135+cur*2.7)+'deg';nb.textContent=Math.round(cur);
    const on=cur>.5?Math.round(cur/100*(N-1)):-1;T.forEach((e,i)=>e.classList.toggle('on',i<=on))})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx336` rules from `site/fx.css`

```css
.fx336 .kb{position:relative;width:30cqw;height:30cqw;touch-action:none;margin-top:2cqw}
.fx336 .kb-r{position:absolute;inset:0;pointer-events:none}
.fx336 .kb-r i{position:absolute;left:50%;top:0;width:.5cqw;height:2.4cqw;margin-left:-.25cqw;border-radius:99px;background:rgba(255,255,255,.14);transform-origin:50% 15cqw;transition:background .2s,box-shadow .2s}
.fx336 .kb-r i.on{background:var(--a);box-shadow:0 0 1cqw var(--a)}
.fx336 .kb-k{position:absolute;left:5.5cqw;top:5.5cqw;width:19cqw;height:19cqw;border-radius:50%;cursor:grab;
  background:radial-gradient(circle at 35% 30%,#4a4d57,#24262d 60%,#17181d);box-shadow:0 1.6cqw 3cqw rgba(0,0,0,.55),inset 0 .25cqw .3cqw rgba(255,255,255,.18),inset 0 -.4cqw .8cqw rgba(0,0,0,.5);transition:scale .25s}
.fx336 .kb-k::before{content:"";position:absolute;inset:0;border-radius:50%;background:repeating-conic-gradient(rgba(255,255,255,.07) 0 3deg,transparent 3deg 6deg);
  -webkit-mask:radial-gradient(circle,transparent 7.4cqw,#000 7.6cqw);mask:radial-gradient(circle,transparent 7.4cqw,#000 7.6cqw)}
.fx336 .kb-k::after{content:"";position:absolute;inset:2.2cqw;border-radius:50%;background:radial-gradient(circle at 40% 35%,#3a3c45,#1d1f24);box-shadow:inset 0 .2cqw .3cqw rgba(255,255,255,.1),0 .2cqw .5cqw rgba(0,0,0,.5)}
.fx336 .kb-dot{position:absolute;left:50%;top:3cqw;width:1.1cqw;height:1.1cqw;margin-left:-.55cqw;border-radius:50%;background:var(--a);box-shadow:0 0 1cqw var(--a);z-index:1}
.fx336 .kb:hover .kb-k{scale:1.03}
.fx336 .kb-k.grab{cursor:grabbing;scale:.98}
.fx336 .kb-v{position:absolute;left:0;right:0;top:25.6cqw;text-align:center;line-height:1.1;pointer-events:none}
.fx336 .kb-v b{display:block;font-size:4cqw;font-weight:700;font-variant-numeric:tabular-nums}
.fx336 .kb-v span{font-size:1.2cqw;letter-spacing:.2em;opacity:.55}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #336
