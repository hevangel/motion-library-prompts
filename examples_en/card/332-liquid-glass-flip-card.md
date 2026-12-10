# 332 · Liquid Glass Flip Card — 液態玻璃翻牌

A frosted glass card flips from the side the cursor enters, with a light sweep and prismatic edges, springing back

- Component: Card & group (`card`)
- Timing: Hover & click, Switch
- Tech: GSAP
- Uses: UI interaction, Emphasis
- Style / keywords: 液態玻璃 毛玻璃 霧面 玻璃擬態 翻牌 翻面 3D 稜鏡 折射 光帶 Liquid Glass Glassmorphism Frosted Flip Card 3D Reveal Prism Refraction Hover Edge Aware
- Tag: 3D · Glass
- Example text: "Crafted with light" (stage background: dark)
- Added: 2026-11-11
- Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI prompt (site copy format):**

```text
"Liquid Glass Flip Card" motion effect: A portrait frosted-glass card on a landscape background: the background seen through the card is blurred and slightly magnified, like looking through thick glass; a thin ring of prismatic color runs around the edge and a soft highlight on the surface follows the cursor. The front has a small label at top left, a flip icon at top right and a title at the bottom; the back has description text and a button. The card flips in 3D toward whichever side the cursor enters from (around the vertical axis from the left or right, the horizontal axis from the top or bottom); while flipping a diagonal light band sweeps across, the prismatic edge rotates with it, and the shadow underneath narrows when edge-on. Moving over the card tilts it slightly, and leaving flips it back to the front with a springy motion. On touch devices, tap to flip. When idle it flips on its own from a random direction every few seconds. (GSAP: rotateX / rotateY tweened with elastic.out, direction from the entry point's dx, dy relative to the card's center; instead of backdrop-filter, the glass is an aligned copy of the background inside the card with blur, saturate and scale as a lens, so it doesn't break in 3D; the prismatic border uses a conic-gradient with mask-composite to keep only the edge)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx332">`, preview text "Crafted with light". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Liquid Glass Flip Card".

### JavaScript — `FX[332]` from `site/fx.js`

```js
332(s,x,card){s.classList.add('fx332');
  const scene=()=>el('div','lg-sc','<i class="sun"></i><i class="m m1"></i><i class="m m2"></i><i class="m m3"></i>');
  const face=(cls,html)=>{const f=el('div','lg-face '+cls);const g=el('div','lg-gl');g.append(scene());f.append(g,el('div','lg-sw'),el('div','lg-rim'),el('div','lg-in',html));return f};
  s.append(scene());const sh=el('div','lg-shadow'),wrap=el('div','lg-w'),cd=el('div','lg-card');
  const fr=face('front','<span class="lg-chip">01 — Vision</span><b class="lg-ic">↻</b><h3></h3>');fr.querySelector('h3').textContent=x;
  const bk=face('back',TL('<span class="lg-chip">02 — Detail</span><h4>把細節藏在背面</h4><p>游標從哪一邊進來，卡片就從那一邊翻過去。</p><span class="lg-btn">查看作品 →</span>','<span class="lg-chip">02 — Detail</span><h4>Details on the back</h4><p>The card flips toward whichever side the cursor enters from.</p><span class="lg-btn">View work →</span>'));
  cd.append(fr,bk);wrap.append(sh,cd);s.append(wrap);
  const st={rx:0,ry:0,tx:0,ty:0,flipped:false};let auto=performance.now()/1000+2.5,hover=false;
  const render=()=>{const r=Math.abs(st.ry)+Math.abs(st.rx),k=Math.abs(Math.cos(r*Math.PI/180));
    cd.style.transform=`rotateX(${st.rx+st.tx}deg) rotateY(${st.ry+st.ty}deg)`;
    cd.style.setProperty('--sw',((r%360)/180).toFixed(3));cd.style.setProperty('--pa',(r*1.5+st.ty*4)+'deg');
    sh.style.transform=`scale(${.62+.38*k},${.8+.2*k})`;sh.style.opacity=.35+.4*k};
  const flip=(edge)=>{if(st.flipped)return;st.flipped=true;const axY=edge==='l'||edge==='r';
    bk.style.transform=axY?'rotateY(180deg)':'rotateX(180deg)';st.rx=0;st.ry=0;
    gsap.to(st,{[axY?'ry':'rx']:{l:180,r:-180,t:-180,b:180}[edge],duration:1.1,ease:'elastic.out(1,.7)',onUpdate:render,overwrite:'auto'})};
  const unflip=()=>{if(!st.flipped)return;st.flipped=false;gsap.to(st,{rx:0,ry:0,duration:1.1,ease:'elastic.out(1,.7)',onUpdate:render,overwrite:'auto'})};
  const edgeOf=e=>{const r=cd.getBoundingClientRect(),dx=(e.clientX-(r.left+r.width/2))/(r.width/2),dy=(e.clientY-(r.top+r.height/2))/(r.height/2);
    return Math.abs(dx)>Math.abs(dy)?(dx<0?'l':'r'):(dy<0?'t':'b')};
  const tilt=e=>{const r=wrap.getBoundingClientRect(),px=(e.clientX-r.left)/r.width-.5,py=(e.clientY-r.top)/r.height-.5;
    gsap.to(st,{ty:px*14,tx:-py*14,duration:.5,ease:'power2.out',onUpdate:render});cd.style.setProperty('--mx',(px+.5)*100+'%');cd.style.setProperty('--my',(py+.5)*100+'%')};
  const en=e=>{if(e.pointerType==='touch')return;hover=true;flip(edgeOf(e))},mv=e=>{if(e.pointerType!=='touch')tilt(e)},
    lv=e=>{if(e.pointerType==='touch')return;hover=false;unflip();gsap.to(st,{tx:0,ty:0,duration:.6,onUpdate:render})},
    dn=e=>{if(e.pointerType!=='touch')return;st.flipped?unflip():flip(edgeOf(e))};
  wrap.addEventListener('pointerenter',en);wrap.addEventListener('pointermove',mv);wrap.addEventListener('pointerleave',lv);wrap.addEventListener('pointerdown',dn);
  card._kill.push(()=>{wrap.removeEventListener('pointerenter',en);wrap.removeEventListener('pointermove',mv);wrap.removeEventListener('pointerleave',lv);wrap.removeEventListener('pointerdown',dn)});
  ticks.set(card,t=>{if(hover){auto=t+3;return}if(t>auto){if(st.flipped){unflip();auto=t+2.6}else{flip('lrtb'[Math.floor(Math.random()*4)]);auto=t+2.4}}});
  render()}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx332` rules from `site/fx.css`

```css
.fx332{perspective:90cqw;overflow:hidden}
.fx332 .lg-sc{position:absolute;left:0;top:0;width:100cqw;height:56.25cqw;background:linear-gradient(180deg,#0a1226 0%,color-mix(in srgb,var(--a) 45%,#0a1226) 62%,#05070d 100%);pointer-events:none}
.fx332 .lg-sc .sun{position:absolute;left:55cqw;top:8cqw;width:13cqw;height:13cqw;border-radius:50%;background:var(--a);box-shadow:0 0 8cqw 2cqw color-mix(in srgb,var(--a) 60%,transparent)}
.fx332 .lg-sc .m{position:absolute;left:-5cqw;right:-5cqw;bottom:0}
.fx332 .lg-sc .m1{height:30cqw;background:color-mix(in srgb,var(--a) 30%,#1b2a52);clip-path:polygon(0 60%,12% 35%,24% 55%,38% 22%,52% 50%,66% 28%,80% 52%,92% 30%,100% 45%,100% 100%,0 100%)}
.fx332 .lg-sc .m2{height:22cqw;background:#121b36;clip-path:polygon(0 45%,15% 62%,30% 30%,46% 58%,60% 38%,76% 66%,90% 40%,100% 55%,100% 100%,0 100%)}
.fx332 .lg-sc .m3{height:12cqw;background:#06080f;clip-path:polygon(0 40%,20% 70%,36% 45%,55% 75%,72% 50%,88% 72%,100% 50%,100% 100%,0 100%)}
.fx332 .lg-w{position:relative;width:26cqw;height:36cqw;cursor:pointer;touch-action:manipulation}
.fx332 .lg-shadow{position:absolute;left:8%;right:8%;bottom:-3cqw;height:5cqw;border-radius:50%;background:rgba(0,0,0,.7);filter:blur(2cqw);pointer-events:none}
.fx332 .lg-card{position:absolute;inset:0;transform-style:preserve-3d;will-change:transform;--mx:50%;--my:30%;--sw:0;--pa:0deg}
.fx332 .lg-face{position:absolute;inset:0;border-radius:3.2cqw;overflow:hidden;backface-visibility:hidden;-webkit-backface-visibility:hidden;
  box-shadow:inset 0 0 0 .12cqw rgba(255,255,255,.35),inset 0 .3cqw .6cqw rgba(255,255,255,.35),inset 0 -1cqw 2cqw rgba(0,0,0,.25),0 2cqw 4cqw rgba(0,0,0,.35)}
.fx332 .back{transform:rotateY(180deg)}
.fx332 .lg-gl{position:absolute;inset:0;overflow:hidden}
.fx332 .lg-gl .lg-sc{left:-37cqw;top:-10.125cqw;transform:scale(1.14);transform-origin:50cqw 28.125cqw;filter:blur(1.1cqw) saturate(1.5) brightness(1.08)}
.fx332 .lg-gl::after{content:"";position:absolute;inset:0;background:linear-gradient(160deg,rgba(255,255,255,.22),rgba(255,255,255,.04) 45%,rgba(255,255,255,.1))}
.fx332 .lg-sw{position:absolute;inset:-30%;pointer-events:none;mix-blend-mode:screen;
  background:radial-gradient(circle at var(--mx) var(--my),rgba(255,255,255,.28),transparent 30%),
  linear-gradient(115deg,transparent calc(30% + var(--sw)*40%),rgba(255,255,255,.4) calc(38% + var(--sw)*40%),transparent calc(46% + var(--sw)*40%))}
.fx332 .lg-rim{position:absolute;inset:0;border-radius:inherit;padding:.35cqw;pointer-events:none;opacity:.75;
  background:conic-gradient(from var(--pa),#ff6b9a55,#ffd36b66,#7dffb055,#6bc8ff77,#b38bff55,#ff6b9a55);
  -webkit-mask:linear-gradient(#000 0 0) content-box,linear-gradient(#000 0 0);-webkit-mask-composite:xor;mask-composite:exclude}
.fx332 .lg-in{position:absolute;inset:0;padding:2.2cqw;display:flex;flex-direction:column;color:#fff;text-shadow:0 .2cqw 1cqw rgba(0,0,0,.25)}
.fx332 .lg-chip{align-self:flex-start;font-size:1.3cqw;padding:.4cqw 1cqw;border-radius:99px;background:rgba(255,255,255,.16);box-shadow:inset 0 0 0 .1cqw rgba(255,255,255,.35)}
.fx332 .lg-ic{position:absolute;right:2.2cqw;top:2cqw;width:3cqw;height:3cqw;border-radius:50%;display:grid;place-items:center;font-size:1.6cqw;background:rgba(255,255,255,.18)}
.fx332 .front h3{margin-top:auto;font-size:3.4cqw;font-weight:700;line-height:1.1}
.fx332 .back h4{margin-top:auto;font-size:2.6cqw;font-weight:700}
.fx332 .back p{font-size:1.45cqw;line-height:1.55;opacity:.85;margin:1cqw 0 1.6cqw}
.fx332 .lg-btn{align-self:flex-start;font-size:1.4cqw;font-weight:700;padding:.8cqw 1.6cqw;border-radius:99px;background:rgba(255,255,255,.9);color:#111;text-shadow:none}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #332
