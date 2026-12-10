# 345 · 滾輪選擇器 — Picker Wheel

像 iOS 時間選擇器的 3D 滾筒，拖曳後帶慣性滾動並吸附到選項，中間那格最清楚

- 元件 Component: 表單・控制項 (`control`)
- 時機 Timing: 拖曳手勢、切換
- 技術 Tech: GSAP
- 情境 Uses: App 介面、介面互動
- 風格／關鍵字 Style: 滾輪選擇器 時間選擇器 日期選擇器 滾筒 3D 慣性 吸附 iOS Picker Wheel Time Picker Date Picker Drum Inertia Snap Scroll Select
- 標籤 Tag: App・滾輪
- 範例文字 Example text: 「提醒時間」（預覽底色：acc）
- 收錄日期 Added: 2026-11-24

**AI 提示詞（網站複製格式）:**

```text
「滾輪選擇器（Picker Wheel）」動態效果：一張深色卡片，上方左邊是小標籤、右邊用強調色大字顯示目前選到的時間；下方是三欄 3D 滾筒（時、分每 5 分鐘一格、上午／下午）。每欄的選項排在一個圓柱上，每格相差 20°，正中間那格正對著使用者、文字最亮最粗，越往上下越傾斜、越暗並逐漸消失；中間有一條淡淡的圓角選取帶，上下邊緣用漸層遮罩淡出。上下拖曳任一欄時滾筒跟著轉動，放開時依甩動速度帶慣性繼續轉一段再減速吸附到最近的一格；點上下的某格會直接轉過去。時與分可以無限循環，上午／下午只有兩格，拖過頭有阻力。上方顯示的時間隨滾動即時更新。沒有互動時三欄依序自己轉到隨機時間。（每格 transform：translateZ(R) rotateX(−角度) translateZ(−R)，R = 格高 ÷ (2·tan 10°)，欄位加 perspective；放開時目標 = round(目前位置 + 速度 × 0.18)，GSAP power3.out 補間位置）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage acc fx345">`, preview text 「提醒時間」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「滾輪選擇器」。

### JavaScript — `FX[345]` from `site/fx.js`

```js
345(s,x,card){const w=el('div','pkw'),tp=el('div','pkw-tp','<small></small><b></b>'),body=el('div','pkw-b','<i class="pkw-band"></i>');tp.querySelector('small').textContent=x;
  const C=[{v:[...Array(12)].map((_,i)=>String(i+1)),cyc:1,r:6},{v:[...Array(12)].map((_,i)=>String(i*5).padStart(2,'0')),cyc:1,r:6},{v:[TL('上午','AM'),TL('下午','PM')],cyc:0,r:1}];
  const A=20,R=Math.tan(A/2*Math.PI/180);// 每格 20°，半徑 = 格高 / (2·tan 10°)
  C.forEach((c,ci)=>{c.n=c.v.length;c.col=el('div','pkw-c pkw-c'+ci);c.wr=el('div','pkw-w');c.col.append(c.wr);body.append(c.col);c.pool=[...Array(11)].map(()=>{const e=el('span','pkw-i');c.wr.append(e);return e})});
  w.append(tp,body);s.append(w);const bt=tp.querySelector('b');
  const md=(a,n)=>(a%n+n)%n,val=c=>c.v[md(Math.round(c.r),c.n)];
  const render=c=>{const base=Math.round(c.r);c.pool.forEach((e,k)=>{const idx=base+k-5,a=(idx-c.r)*A;
    if((!c.cyc&&(idx<0||idx>=c.n))||Math.abs(a)>=90){e.style.visibility='hidden';return}e.style.visibility='';e.textContent=c.v[md(idx,c.n)];
    e.style.transform=`translateZ(calc(var(--ih) / ${2*R})) rotateX(${-a}deg) translateZ(calc(var(--ih) / ${-2*R}))`;e.style.opacity=Math.max(0,Math.cos(a*Math.PI/180))**1.6;e.classList.toggle('on',idx===base)})};
  const sum=()=>{const h=val(C[0]),m=val(C[1]),ap=val(C[2]);bt.textContent=TL(`${ap} ${h}:${m}`,`${h}:${m} ${ap}`)};
  const go=(c,tg)=>{if(!c.cyc)tg=Math.max(0,Math.min(c.n-1,tg));const d=Math.abs(tg-c.r);gsap.to(c,{r:tg,duration:Math.min(1.4,.35+d*.07),ease:'power3.out',overwrite:true,onUpdate:()=>{render(c);sum()}})};
  C.forEach(c=>{render(c);let d=null;const ih=()=>c.pool[0].offsetHeight||1;
    c.col.addEventListener('pointerdown',e=>{act=performance.now();c.col.setPointerCapture(e.pointerId);gsap.killTweensOf(c);d={y:e.clientY,r:c.r,ly:e.clientY,t:performance.now(),v:0,mv:false}});
    c.col.addEventListener('pointermove',e=>{if(!d)return;const n=performance.now();d.v=-(e.clientY-d.ly)/ih()/Math.max(1,n-d.t)*1000;d.ly=e.clientY;d.t=n;if(Math.abs(e.clientY-d.y)>3)d.mv=true;
      let r=d.r-(e.clientY-d.y)/ih();if(!c.cyc)r=r<0?r*.35:r>c.n-1?c.n-1+(r-c.n+1)*.35:r;c.r=r;render(c);sum()});
    const up=e=>{if(!d)return;act=performance.now();if(!d.mv){const b=c.col.getBoundingClientRect();go(c,Math.round(c.r)+Math.round((e.clientY-(b.top+b.height/2))/ih()))}else go(c,Math.round(c.r+d.v*.18));d=null};
    c.col.addEventListener('pointerup',up);c.col.addEventListener('pointercancel',up)});
  sum();let act=-1e9,nx=performance.now()/1000+1;
  ticks.set(card,t=>{if(performance.now()-act<3500||t<nx)return;nx=t+3;C.forEach((c,i)=>gsap.delayedCall(i*.15,()=>{if(performance.now()-act<3500)return;
    go(c,c.cyc?Math.round(c.r)+(Math.random()<.5?-1:1)*(2+Math.floor(Math.random()*8)):1-Math.round(c.r))}))})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx345` rules from `site/fx.css`

```css
.fx345 .pkw{width:44cqw;border-radius:2.6cqw;background:#1c1d22;color:#fff;padding:2.2cqw 2.6cqw 2.6cqw;box-sizing:border-box;margin-top:4cqw;box-shadow:0 2cqw 4cqw rgba(0,0,0,.3)}
.fx345 .pkw-tp{display:flex;align-items:baseline;justify-content:space-between;margin-bottom:1.6cqw}
.fx345 .pkw-tp small{font-size:1.3cqw;opacity:.55}
.fx345 .pkw-tp b{font-size:2.6cqw;font-weight:700;font-variant-numeric:tabular-nums;color:var(--a)}
.fx345 .pkw-b{--ih:3.6cqw;position:relative;display:flex;justify-content:center;gap:1cqw;height:21cqw;perspective:60cqw;
  -webkit-mask:linear-gradient(transparent,#000 28%,#000 72%,transparent);mask:linear-gradient(transparent,#000 28%,#000 72%,transparent)}
.fx345 .pkw-band{position:absolute;left:0;right:0;top:50%;height:var(--ih);margin-top:calc(var(--ih) / -2);border-radius:1cqw;background:rgba(255,255,255,.09);pointer-events:none}
.fx345 .pkw-c{position:relative;width:9cqw;height:100%;cursor:grab;touch-action:none}
.fx345 .pkw-c2{width:11cqw}
.fx345 .pkw-w{position:absolute;inset:0;transform-style:preserve-3d}
.fx345 .pkw-i{position:absolute;left:0;right:0;top:50%;height:var(--ih);margin-top:calc(var(--ih) / -2);display:grid;place-items:center;font-size:2.2cqw;font-variant-numeric:tabular-nums;color:rgba(255,255,255,.55);backface-visibility:hidden}
.fx345 .pkw-i.on{color:#fff;font-weight:600}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #345
