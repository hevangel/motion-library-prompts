# 344 · 下滑關閉全螢幕檢視 — Swipe Down to Dismiss

點縮圖放大成全螢幕，往下拖時照片跟著手指縮小、背景變透明，拖夠遠就飛回原本的縮圖位置

- 元件 Component: 圖片・媒體 (`media`)
- 時機 Timing: 拖曳手勢、切換
- 技術 Tech: GSAP
- 情境 Uses: App 介面、介面互動
- 風格／關鍵字 Style: 下滑關閉 全螢幕檢視 相片檢視 燈箱 拖曳 手勢 縮圖展開 飛回 共用元素 Swipe to Dismiss Drag Down Close Fullscreen Viewer Lightbox Photo Gesture Shared Element
- 標籤 Tag: App・下滑關閉
- 範例文字 Example text: 「相簿」（預覽底色：dark）
- 收錄日期 Added: 2026-11-24

**AI 提示詞（網站複製格式）:**

```text
「下滑關閉全螢幕檢視（Swipe Down to Dismiss）」動態效果：手機的相簿畫面，三欄正方形縮圖。點一張縮圖：它從原本的位置和大小平滑放大成全螢幕寬的照片（垂直置中），圓角變直角，背景同時變成全黑，下方出現小把手與「向下拖曳關閉」提示。手指按住照片往下拖：照片跟著手指移動（也能左右偏移），拖得越遠縮得越小（最小約 0.6 倍），黑色背景也越來越透明、露出底下的相簿；往上拖則有很強的阻力。放開時如果拖超過畫面高度約 15% 或往下甩得夠快，照片就從目前的位置與大小飛回原本那張縮圖的位置並變回小圓角、背景淡出；不夠遠則帶回彈回到全螢幕原位、背景恢復全黑。沒有互動時自動示範：打開一張、往下拖、關閉。（GSAP：開啟與關閉都是把照片的 left、top、width、height 從縮圖的位置補間到目標位置；拖曳中用 x、y、scale 跟手，關閉前先把當下畫面上的位置換算回 left、top、width、height 再補間）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage dark fx344">`, preview text 「相簿」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「下滑關閉全螢幕檢視」。

### JavaScript — `FX[344]` from `site/fx.js`

```js
344(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc sdx-sc'),hd=el('div','sdx-hd'),gr=el('div','sdx-g'),vw=el('div','sdx-v'),bg=el('div','sdx-bg'),im=el('div','sdx-im'),hint=el('div','sdx-hint');
  hd.textContent=x;hint.textContent=TL('向下拖曳關閉','Drag down to close');
  const T=[...Array(9)].map((_,i)=>{const t=el('div','sdx-t',scene(...MD_P[(i*2+1)%MD_P.length]));gr.append(t);return t});
  vw.append(bg,im,hint);sc.append(hd,gr,vw);ph.append(sc);s.append(ph);gsap.set(bg,{opacity:0});gsap.set(hint,{autoAlpha:0});
  let cur=-1,busy=false,drag=null,act=-1e9,nx=performance.now()/1000+1.2,demo=null;const now=()=>performance.now();
  const rel=e=>{const R=sc.getBoundingClientRect(),r=e.getBoundingClientRect();return {left:r.left-R.left,top:r.top-R.top,width:r.width,height:r.height,R}};
  const open=i=>{if(cur>=0||busy)return;cur=i;busy=true;const t=T[i],a=rel(t),W=a.R.width,H=W*.75;im.innerHTML=scene(...MD_P[(i*2+1)%MD_P.length]);
    gsap.set(im,{left:a.left,top:a.top,width:a.width,height:a.height,x:0,y:0,scale:1,borderRadius:W*.03});t.style.visibility='hidden';vw.classList.add('sdx-on');
    gsap.to(im,{left:0,top:(a.R.height-H)/2,width:W,height:H,borderRadius:0,duration:.45,ease:'power3.out',onComplete:()=>busy=false});gsap.to(bg,{opacity:1,duration:.35});gsap.to(hint,{autoAlpha:1,duration:.3,delay:.4})};
  // 往下拖：縮小最多到 0.6 倍，背景透明度跟著拖的距離；往上拖有阻力
  const pull=(dx,dy)=>{const H=sc.clientHeight,d=Math.max(0,dy),k=dy<0?dy*.25:dy;gsap.set(im,{x:dx*(dy>0?1:.25),y:k,scale:1-Math.min(.4,d/H*.9)});bg.style.opacity=1-Math.min(1,d/(H*.45))};
  const back=()=>{gsap.to(im,{x:0,y:0,scale:1,duration:.45,ease:'back.out(1.6)'});gsap.to(bg,{opacity:1,duration:.3})};
  const close=()=>{if(cur<0)return;busy=true;const t=T[cur],b=rel(im),a=rel(t);gsap.set(im,{x:0,y:0,scale:1,left:b.left,top:b.top,width:b.width,height:b.height});gsap.to(hint,{autoAlpha:0,duration:.15});
    gsap.to(im,{left:a.left,top:a.top,width:a.width,height:a.height,borderRadius:a.R.width*.03,duration:.42,ease:'power3.inOut',onComplete:()=>{t.style.visibility='';vw.classList.remove('sdx-on');im.innerHTML='';cur=-1;busy=false}});
    gsap.to(bg,{opacity:0,duration:.35})};
  T.forEach((t,i)=>t.addEventListener('click',()=>{act=now();open(i)}));
  vw.addEventListener('pointerdown',e=>{if(busy)return;act=now();demo&&demo.kill();demo=null;vw.setPointerCapture(e.pointerId);gsap.killTweensOf(im,'x,y,scale');drag={x:e.clientX,y:e.clientY,ly:e.clientY,t:now(),v:0}});
  vw.addEventListener('pointermove',e=>{if(!drag)return;const n=now();drag.v=(e.clientY-drag.ly)/Math.max(1,n-drag.t)*1000;drag.ly=e.clientY;drag.t=n;pull(e.clientX-drag.x,e.clientY-drag.y)});
  const up=e=>{if(!drag)return;const dy=e.clientY-drag.y,v=drag.v;drag=null;act=now();const H=sc.clientHeight;dy>H*.22||(v>800&&dy>H*.08)?close():back()};
  vw.addEventListener('pointerup',up);vw.addEventListener('pointercancel',up);card._kill.push(()=>demo&&demo.kill());
  ticks.set(card,t=>{if(busy||drag||demo||now()-act<3500||t<nx)return;
    if(cur<0){open(Math.floor(Math.random()*9));nx=t+1.6;return}
    const o={d:0},H=sc.clientHeight;demo=gsap.to(o,{d:1,duration:.8,ease:'power1.inOut',onUpdate:()=>pull(o.d*H*.05,o.d*H*.3),onComplete:()=>{demo=null;close()}});nx=t+3.2})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx344` rules from `site/fx.css`

```css
.fx343 .aph,.fx344 .aph,.fx347 .aph{position:relative;width:25cqw;height:50cqw;margin-top:3cqw;box-sizing:border-box;padding:.9cqw;border-radius:4cqw;background:#0d0e11;box-shadow:0 2cqw 4cqw rgba(0,0,0,.35),inset 0 0 0 .2cqw #2a2b30}
.fx343 .aph-sc,.fx344 .aph-sc,.fx347 .aph-sc{position:relative;width:100%;height:100%;border-radius:3.2cqw;overflow:hidden;background:#f6f3ee;color:#16171a;font-size:1.2cqw;line-height:1.3;user-select:none;-webkit-user-select:none}
.fx343 .aph-sc::before,.fx344 .aph-sc::before,.fx347 .aph-sc::before{content:"";position:absolute;top:.8cqw;left:50%;width:7cqw;height:1.8cqw;margin-left:-3.5cqw;border-radius:99px;background:#0d0e11;z-index:60}
.fx344 .sdx-hd{padding:4.4cqw 1.6cqw 1cqw;font-size:2.4cqw;font-weight:800}
.fx344 .sdx-g{display:grid;grid-template-columns:repeat(3,1fr);gap:.4cqw;padding:0 .4cqw}
.fx344 .sdx-t{aspect-ratio:1;border-radius:.7cqw;overflow:hidden;cursor:pointer}
.fx344 .sdx-t svg,.fx344 .sdx-im svg{display:block;width:100%;height:100%}
.fx344 .sdx-v{position:absolute;inset:0;z-index:30;pointer-events:none;touch-action:none}
.fx344 .sdx-on{pointer-events:auto;cursor:grab}
.fx344 .sdx-bg{position:absolute;inset:0;background:#000}
.fx344 .sdx-im{position:absolute;overflow:hidden;will-change:transform}
.fx344 .sdx-hint{position:absolute;left:0;right:0;bottom:3cqw;text-align:center;font-size:1.05cqw;color:rgba(255,255,255,.7);letter-spacing:.05em}
.fx344 .sdx-hint::before{content:"";display:block;width:4cqw;height:.4cqw;margin:0 auto 1cqw;border-radius:99px;background:rgba(255,255,255,.45)}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #344
