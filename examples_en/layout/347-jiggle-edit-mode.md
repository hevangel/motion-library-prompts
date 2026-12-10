# 347 · Jiggle Edit Mode — 圖示抖動編輯模式

Long-press an app icon to enter edit mode: every icon jiggles with a delete badge, and you can drag icons to new spots while others make room

- Component: Layout & page (`layout`)
- Timing: Drag & gesture, Hover & click, Switch
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 抖動 編輯模式 主畫面 App 圖示 長按 拖曳排序 刪除 讓位 iOS Jiggle Mode Wiggle Edit Home Screen App Icons Long Press Drag Reorder Delete
- Tag: App · Edit mode
- Example text: "主畫面" (stage background: dark — fixed text)
- Added: 2026-11-24

**AI prompt (site copy format):**

```text
"Jiggle Edit Mode" motion effect: A phone home screen with app icons in a 4×3 grid (rounded squares with names). Long-pressing any icon for about 0.5 s (it shrinks slightly while held) enters edit mode: every icon starts a small side-to-side jiggle (about ±2°, 0.26 s per cycle, neighbors in opposite directions with staggered start times), a '−' delete badge pops up at each icon's top left and a 'Done' button appears at the top right. In edit mode, holding an icon lets you drag it: it stops jiggling, grows to 1.15 and follows the finger; whichever cell the finger is over, it inserts itself there and the other icons glide over to make room; on release it settles into its cell. Tapping '−' shrinks that icon away and the ones after it shift forward to fill the gap. Pressing 'Done' or tapping empty space ends edit mode: the jiggling stops and the badges shrink away. When idle it demonstrates on its own: long-press → jiggle → drag to a new spot → delete one → done (the deleted icon pops back afterwards). (CSS: the jiggle is a rotate keyframes animation, with animation-direction:reverse on odd icons and a random negative animation-delay; GSAP: each icon is placed in cell i using left and top percentages and tweens to its new cell whenever the order array changes)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx347">`, preview text "主畫面". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Jiggle Edit Mode".

### JavaScript — `FX[347]` from `site/fx.js`

```js
347(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc jgl-sc'),gr=el('div','jgl-g'),done=el('button','jgl-done');done.textContent=TL('完成','Done');
  const AP=[[TL('相機','Camera'),'◉'],[TL('天氣','Weather'),'☀'],[TL('音樂','Music'),'♪'],[TL('地圖','Maps'),'➤'],[TL('相簿','Photos'),'✿'],[TL('筆記','Notes'),'✎'],
    [TL('時鐘','Clock'),'◷'],[TL('郵件','Mail'),'✉'],[TL('日曆','Calendar'),'31'],[TL('計算機','Calculator'),'±'],[TL('設定','Settings'),'⚙'],[TL('商店','Store'),'◆']];
  const BG=['#2d2f36','#5aa9e6','#ff6b81','#7bd389','#f6c453','#ffe08a','#1f2026','#4c8dff','#ffffff','#3a3a3c','#8e8e93','#6c5ce7'];
  const I=AP.map(([n,g],i)=>{const e=el('div','jgl-ic','<div class="jgl-w"><span class="jgl-gl"></span><small></small></div><i class="jgl-x">−</i>');
    const gl=e.querySelector('.jgl-gl');gl.textContent=g+'︎';gl.style.background=BG[i];gl.style.color=i===8?'#e5484d':i===5?'#7a5a00':'#fff';e.querySelector('small').textContent=n;
    e.querySelector('.jgl-w').style.animationDelay=(-Math.random()*.3).toFixed(2)+'s';if(i%2)e.classList.add('jgl-rv');gr.append(e);return {e,i}});
  sc.append(done,gr);ph.append(sc);s.append(ph);
  let order=[...I],edit=false,hold=null,drag=null,act=-1e9,nx=performance.now()/1000+1.2,demo=null;const now=()=>performance.now();
  const slot=i=>({left:(i%4)*25+'%',top:Math.floor(i/4)*(100/3)+'%'});
  const place=(anim,skip)=>order.forEach((o,i)=>{if(o===skip)return;gsap.to(o.e,{...slot(i),duration:anim?.35:0,ease:'power3.out',overwrite:'auto'})});place(false);
  const enter=()=>{if(edit)return;edit=true;sc.classList.add('jgl-on');gsap.fromTo(done,{autoAlpha:0,y:-6},{autoAlpha:1,y:0,duration:.3})};
  const exit=()=>{if(!edit)return;edit=false;sc.classList.remove('jgl-on');gsap.to(done,{autoAlpha:0,duration:.2});
    // 刪掉的圖示在結束編輯後補回來，預覽才不會越刪越少
    const miss=I.filter(o=>!order.includes(o));miss.forEach((o,k)=>{order.push(o);gr.append(o.e);gsap.set(o.e,slot(order.length-1));gsap.fromTo(o.e,{scale:0,autoAlpha:0},{scale:1,autoAlpha:1,duration:.4,delay:.3+k*.08,ease:'back.out(2)'})})};
  const del=o=>{const k=order.indexOf(o);if(k<0)return;order.splice(k,1);gsap.to(o.e,{scale:0,autoAlpha:0,duration:.25,ease:'power2.in',onComplete:()=>o.e.remove()});place(true)};
  // 拖曳：圖示跟著指標，指標落在哪一格就把它插到那個位置，其他圖示讓位
  const grab=(o,px,py)=>{const g=gr.getBoundingClientRect(),r=o.e.getBoundingClientRect();drag={o,ox:px-r.left,oy:py-r.top,g};o.e.classList.add('jgl-lift');gsap.to(o.e,{scale:1.15,duration:.2,overwrite:'auto'})};
  const move=(px,py)=>{const {o,ox,oy,g}=drag,l=px-g.left-ox,t=py-g.top-oy;gsap.set(o.e,{left:l,top:t});
    const c=Math.max(0,Math.min(3,Math.floor((px-g.left)/(g.width/4)))),rr=Math.max(0,Math.min(2,Math.floor((py-g.top)/(g.height/3)))),k=Math.min(order.length-1,rr*4+c),cur=order.indexOf(o);
    if(k!==cur){order.splice(cur,1);order.splice(k,0,o);place(true,o)}};
  const drop=()=>{const o=drag.o;drag=null;o.e.classList.remove('jgl-lift');gsap.to(o.e,{...slot(order.indexOf(o)),scale:1,duration:.3,ease:'power3.out',overwrite:'auto'})};
  I.forEach(o=>{const e=o.e;e.querySelector('.jgl-x').addEventListener('pointerdown',ev=>{ev.stopPropagation();act=now();stop();del(o)});
    e.addEventListener('pointerdown',ev=>{act=now();stop();e.setPointerCapture(ev.pointerId);if(edit){grab(o,ev.clientX,ev.clientY);return}
      gsap.to(e,{scale:.92,duration:.4,overwrite:'auto'});hold=setTimeout(()=>{hold=null;gsap.to(e,{scale:1,duration:.3,ease:'back.out(3)'});enter()},500)});
    e.addEventListener('pointermove',ev=>{if(drag&&drag.o===o)move(ev.clientX,ev.clientY)});
    const up=()=>{if(hold){clearTimeout(hold);hold=null;gsap.to(e,{scale:1,duration:.25})}if(drag&&drag.o===o)drop()};e.addEventListener('pointerup',up);e.addEventListener('pointercancel',up)});
  done.addEventListener('click',()=>{act=now();stop();exit()});sc.addEventListener('click',ev=>{if(ev.target===sc||ev.target===gr){act=now();exit()}});
  const stop=()=>{if(demo){demo.kill();demo=null;if(drag)drop()}};card._kill.push(()=>{clearTimeout(hold);demo&&demo.kill()});
  // 閒置示範：長按 → 抖動 → 把第 2 個拖到第 7 格 → 刪掉一個 → 完成
  ticks.set(card,t=>{if(demo||drag||hold||now()-act<3500||t<nx)return;nx=t+8.5;
    const a=order[0],b=order[1],p={x:0,y:0};let g;
    demo=gsap.timeline({onComplete:()=>{demo=null}}).to(a.e,{scale:.92,duration:.45}).call(()=>{gsap.to(a.e,{scale:1,duration:.3,ease:'back.out(3)'});enter()}).to({},{duration:.8})
      .call(()=>{g=gr.getBoundingClientRect();const r=b.e.getBoundingClientRect();p.x=r.left+r.width/2;p.y=r.top+r.height*.35;grab(b,p.x,p.y)})
      .to(p,{x:()=>g.left+g.width*.625,y:()=>g.top+g.height*.5,duration:1.1,ease:'power1.inOut',onUpdate:()=>drag&&move(p.x,p.y)}).call(()=>drag&&drop()).to({},{duration:.7})
      .call(()=>del(order[order.length-2])).to({},{duration:1.2}).call(exit)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx347` rules from `site/fx.css`

```css
.fx343 .aph,.fx344 .aph,.fx347 .aph{position:relative;width:25cqw;height:50cqw;margin-top:3cqw;box-sizing:border-box;padding:.9cqw;border-radius:4cqw;background:#0d0e11;box-shadow:0 2cqw 4cqw rgba(0,0,0,.35),inset 0 0 0 .2cqw #2a2b30}
.fx343 .aph-sc,.fx344 .aph-sc,.fx347 .aph-sc{position:relative;width:100%;height:100%;border-radius:3.2cqw;overflow:hidden;background:#f6f3ee;color:#16171a;font-size:1.2cqw;line-height:1.3;user-select:none;-webkit-user-select:none}
.fx343 .aph-sc::before,.fx344 .aph-sc::before,.fx347 .aph-sc::before{content:"";position:absolute;top:.8cqw;left:50%;width:7cqw;height:1.8cqw;margin-left:-3.5cqw;border-radius:99px;background:#0d0e11;z-index:60}
.fx347 .jgl-sc{background:linear-gradient(165deg,color-mix(in srgb,var(--a) 70%,#fff),color-mix(in srgb,var(--a) 55%,#1b1d2a));color:#fff}
.fx347 .jgl-g{position:absolute;left:1.2cqw;right:1.2cqw;top:7cqw;height:28cqw}
.fx347 .jgl-ic{position:absolute;width:25%;height:33.333%;display:grid;justify-items:center;align-content:start;cursor:pointer;touch-action:none}
.fx347 .jgl-lift{z-index:10}
.fx347 .jgl-w{display:flex;flex-direction:column;align-items:center;gap:.5cqw}
.fx347 .jgl-gl{width:4.6cqw;height:4.6cqw;border-radius:1.2cqw;display:grid;place-items:center;font-size:2.1cqw;font-weight:700;box-shadow:0 .3cqw .8cqw rgba(0,0,0,.18)}
.fx347 .jgl-w small{font-size:.85cqw;white-space:nowrap;text-shadow:0 .1cqw .3cqw rgba(0,0,0,.35)}
.fx347 .jgl-x{position:absolute;left:calc(50% - 2.9cqw);top:-.6cqw;width:1.7cqw;height:1.7cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:1.4cqw;font-weight:700;line-height:1;
  background:rgba(235,235,240,.95);color:#222;box-shadow:0 .2cqw .5cqw rgba(0,0,0,.25);transform:scale(0);transition:transform .25s cubic-bezier(.3,1.6,.5,1);cursor:pointer}
.fx347 .jgl-on .jgl-x{transform:scale(1)}
.fx347 .jgl-on .jgl-w{animation:fx347wg .26s ease-in-out infinite}
.fx347 .jgl-on .jgl-rv .jgl-w{animation-direction:reverse}
.fx347 .jgl-on .jgl-lift .jgl-w{animation:none}
.fx347 .jgl-done{position:absolute;right:1.4cqw;top:3.6cqw;z-index:20;padding:.4cqw 1.2cqw;border:0;border-radius:99px;font:inherit;font-size:1.05cqw;font-weight:700;background:rgba(255,255,255,.85);color:#111;cursor:pointer;opacity:0;visibility:hidden}
@keyframes fx347wg{0%,100%{transform:rotate(-2.2deg)}50%{transform:rotate(2.2deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #347
