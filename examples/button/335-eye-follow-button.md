# 335 · 跟隨眼睛按鈕 — Eye Follow Button

按鈕裡的一對眼睛會盯著游標看，游標移到哪、瞳孔就轉到哪，沒人動時自己東張西望、偶爾眨眼

- 元件 Component: 按鈕 (`button`)
- 時機 Timing: 懸停・點擊、循環待機
- 技術 Tech: GSAP
- 情境 Uses: 介面互動、強調重點
- 風格／關鍵字 Style: 眼睛 跟隨 盯著 瞳孔 眨眼 可愛 俏皮 角色 聯絡按鈕 CTA Eyes Follow Cursor Pupil Tracking Blink Googly Eyes Playful Button
- 標籤 Tag: Eyes・CTA
- 範例文字 Example text: 「Get in touch」（預覽底色：acc）
- 收錄日期 Added: 2026-11-12
- 參考來源 Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI 提示詞（網站複製格式）:**

```text
「跟隨眼睛按鈕（Eye Follow Button）」動態效果：一顆膠囊形的行動按鈕：左邊是粗體文字，右邊緊貼著兩顆圓形眼白、各有一顆小瞳孔，按鈕右側內距很小讓眼睛幾乎貼邊。瞳孔會追著游標的位置轉動（游標在頁面任何地方都會追，不只在按鈕上），以平滑減速的方式跟上，移動範圍限制在眼白內約九成；兩顆眼睛各自依自己的中心計算方向，游標靠近時會有一點鬥雞眼。游標停止不動幾秒後，眼睛自己東張西望、偶爾看回正前方；每隔 2 到 4.6 秒隨機眨一次眼（眼白垂直壓扁再彈回，約 0.2 秒）。游標移到按鈕上時按鈕微微放大、陰影加深，按下時縮小。（GSAP：瞳孔用 gsap.quickTo 補間 x、y，約 0.55 秒 power3.out；方向 = 目標點減去眼睛中心，長度取 min(距離, (眼白直徑 − 瞳孔直徑)/2 × 0.9)；監聽 window 的 pointermove）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage acc fx335">`, preview text 「Get in touch」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「跟隨眼睛按鈕」。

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

Source: https://kittenjam-motion-library.vercel.app/ — item #335
