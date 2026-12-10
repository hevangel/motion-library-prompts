# 336 · 旋鈕調整 — Rotary Knob

拖曳旋鈕轉到想要的角度，外圈刻度跟著數值一格格亮起，數字平滑跟上

- 元件 Component: 表單・控制項 (`control`)
- 時機 Timing: 拖曳手勢、懸停・點擊
- 技術 Tech: CSS
- 情境 Uses: 介面互動、App 介面
- 風格／關鍵字 Style: 旋鈕 調整鈕 音量 數值 刻度 擬物 硬體 混音台 Rotary Knob Dial Volume Control Skeuomorphic Ticks Value Drag
- 標籤 Tag: 旋鈕・控制
- 範例文字 Example text: 「VOLUME」（預覽底色：dark）
- 收錄日期 Added: 2026-11-23

**AI 提示詞（網站複製格式）:**

```text
「旋鈕調整（Rotary Knob）」動態效果：一顆擬物的圓形旋鈕：外緣有一圈細細的滾花紋、中間是略凹的蓋子、上面一個發光的小指示點；旋鈕外圍是一圈 31 格的刻度，從左下 -135° 排到右下 135°，底部留 90° 空檔，下方顯示目前數值與小標籤。按住旋鈕（或點刻度圈任一處）並繞著它拖曳，旋鈕就轉到指標所在的角度，對應 0 到 100；拖過底部空檔時停在較近的一端，不會從 100 跳到 0。顯示的數值以平滑減速追上目標，刻度從起點亮到目前數值、亮起的刻度帶一點光暈。游標移到旋鈕上微微放大，按住時微微縮小。沒有操作幾秒後自己轉到隨機數值，示範效果。（角度 = atan2(dx, −dy)，以正上方為 0°、順時針為正；每格用 rotate 排成弧形、transform-origin 設在圓心）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage dark fx336">`, preview text 「VOLUME」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「旋鈕調整」。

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

Source: https://kittenjam-motion-library.vercel.app/ — item #336
