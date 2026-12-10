# 342 · 扇形選單 — Radial Arc Menu

圓形漢堡按鈕按下後轉成叉叉，五個圖示按鈕沿半圓弧依序彈出，弧線同時描繪出來

- 元件 Component: 按鈕 (`button`)
- 時機 Timing: 切換、懸停・點擊
- 技術 Tech: GSAP
- 情境 Uses: 介面互動、App 介面
- 風格／關鍵字 Style: 漢堡選單 扇形選單 環形選單 圓弧 放射 彈出 圖示按鈕 快速動作 Hamburger Radial Menu Arc Menu Circular Fan Out Pop Icon Buttons Quick Actions
- 標籤 Tag: 漢堡・扇形
- 範例文字 Example text: 「選單」（預覽底色：dark，固定文字）
- 收錄日期 Added: 2026-11-23

**AI 提示詞（網站複製格式）:**

```text
「扇形選單（Radial Arc Menu）」動態效果：一顆強調色的圓形漢堡按鈕，上方是一道細細的半圓弧軌道（平常看不到）。按下按鈕：按鈕帶過衝地轉半圈、三條線變成叉叉；半圓弧從左到右描繪出來，同時五個白色圓形圖示按鈕（首頁、搜尋、收藏、訊息、個人）從按鈕中心依序（間隔約 0.06 秒）沿各自的方向飛出，一邊旋轉回正、一邊從小放大，帶一點回彈地停在弧線上（從左 180° 到右 0° 平均分布）。游標移到圖示上時放大、底色換成強調色，上方浮出名稱小標籤。再按一次或點任一圖示：圖示從最後一個開始依序縮小、旋轉飛回中心，弧線收回。沒有互動時自動開關示範。（GSAP：第 i 個圖示的位置 x = R·cos(π·(1 − i/4))、y = −R·sin(π·(1 − i/4))，從 x:0、y:0、rotation:−120 補間過去，back.out(1.7)；弧線用 pathLength=1 的 path 補間 stroke-dashoffset 1→0）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage dark fx342">`, preview text 「選單」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「扇形選單」。

### JavaScript — `FX[342]` from `site/fx.js`

```js
342(s,x,card){const IC=[[TL('首頁','Home'),'<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>'],[TL('搜尋','Search'),'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>'],
    [TL('收藏','Saved'),'<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>'],[TL('訊息','Messages'),'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>'],[TL('個人','Profile'),'<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>']];
  const w=el('div','rdl'),arc=el('div','rdl-arc','<svg viewBox="0 0 40 22"><path pathLength="1" d="M2 20 A18 18 0 0 1 38 20"/></svg>'),hb=el('button','rdl-hb','<i></i><i></i><i></i>');hb.setAttribute('aria-label',x);
  const it=IC.map(([n,d])=>{const b=el('button','rdl-it',`<svg viewBox="0 0 24 24">${d}</svg>`);b.dataset.n=n;b.setAttribute('aria-label',n);w.append(b);return b});
  w.prepend(arc);w.append(hb);s.append(w);const path=arc.querySelector('path');
  gsap.set(it,{autoAlpha:0,scale:.2});gsap.set(path,{strokeDashoffset:1});
  let open=false,tl=null,act=-1e9,nx=performance.now()/1000+1.2;
  // 第 i 個圖示放在半徑 16cqw 的半圓上：角度從 180°（左）到 0°（右）
  const go=o=>{open=o;hb.classList.toggle('on',o);tl&&tl.kill();const u=s.clientWidth/100;
    tl=o?gsap.timeline().to(path,{strokeDashoffset:0,duration:.55,ease:'power2.out'}).to(it,{autoAlpha:1,scale:1,rotation:0,duration:.55,ease:'back.out(1.7)',stagger:.06,
        x:i=>16*u*Math.cos(Math.PI*(1-i/4)),y:i=>-16*u*Math.sin(Math.PI*(1-i/4)),startAt:{rotation:-120,x:0,y:0}},'<.05')
      :gsap.timeline().to(it,{autoAlpha:0,scale:.2,x:0,y:0,rotation:-90,duration:.35,ease:'back.in(1.4)',stagger:{each:.04,from:'end'}}).to(path,{strokeDashoffset:1,duration:.4,ease:'power2.in'},'<.1')};
  hb.addEventListener('click',()=>{act=performance.now();go(!open)});it.forEach(b=>b.addEventListener('click',()=>{act=performance.now();go(false)}));
  card._kill.push(()=>tl&&tl.kill());
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.2);go(!open)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx342` rules from `site/fx.css`

```css
.fx342 .rdl{position:relative;width:40cqw;height:28cqw;margin-top:4cqw}
.fx342 .rdl-arc{position:absolute;left:2cqw;top:2.6cqw;width:36cqw;height:19.8cqw}
.fx342 .rdl-arc svg{display:block;width:100%;height:100%;overflow:visible}
.fx342 .rdl-arc path{fill:none;stroke:rgba(255,255,255,.16);stroke-width:.22;stroke-linecap:round;stroke-dasharray:1}
.fx342 .rdl-it{position:absolute;left:16.4cqw;top:17cqw;width:7.2cqw;height:7.2cqw;border-radius:50%;border:0;padding:0;cursor:pointer;display:grid;place-items:center;background:#fbf7ef;color:#1b1b1f;
  box-shadow:0 .8cqw 1.8cqw rgba(0,0,0,.35);transition:scale .25s cubic-bezier(.2,.8,.2,1),background .25s}
.fx342 .rdl-it:hover{scale:1.12;background:var(--a)}
.fx342 .rdl-it svg{width:3cqw;height:3cqw;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fx342 .rdl-it::after{content:attr(data-n);position:absolute;bottom:calc(100% + .9cqw);left:50%;translate:-50% .4cqw;white-space:nowrap;font-size:1.2cqw;font-weight:700;padding:.3cqw .9cqw;border-radius:99px;
  background:#fbf7ef;color:#1b1b1f;opacity:0;pointer-events:none;transition:opacity .2s,translate .2s}
.fx342 .rdl-it:hover::after{opacity:1;translate:-50% 0}
.fx342 .rdl-hb{position:absolute;left:15.5cqw;top:16.1cqw;width:9cqw;height:9cqw;border-radius:50%;border:0;padding:0;cursor:pointer;z-index:2;background:var(--a);
  box-shadow:0 1.2cqw 2.6cqw rgba(0,0,0,.4);transition:transform .55s cubic-bezier(.68,-.55,.27,1.55)}
.fx342 .rdl-hb.on{transform:rotate(180deg)}
.fx342 .rdl-hb i{position:absolute;left:2.8cqw;right:2.8cqw;height:.45cqw;border-radius:99px;background:#111;transition:transform .4s cubic-bezier(.6,0,.2,1),opacity .25s}
.fx342 .rdl-hb i:nth-child(1){top:3.2cqw}
.fx342 .rdl-hb i:nth-child(2){top:4.275cqw}
.fx342 .rdl-hb i:nth-child(3){top:5.35cqw}
.fx342 .rdl-hb.on i:nth-child(1){transform:translateY(1.075cqw) rotate(45deg)}
.fx342 .rdl-hb.on i:nth-child(2){opacity:0;transform:scaleX(0)}
.fx342 .rdl-hb.on i:nth-child(3){transform:translateY(-1.075cqw) rotate(-45deg)}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #342
