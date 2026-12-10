# 340 · 百葉簾選單 — Blinds Menu

點漢堡後幾條直條依序往下蓋住頁面，選單大字再從遮罩裡往上滑出；關閉時反向收起

- 元件 Component: 版面・頁面 (`layout`)
- 時機 Timing: 切換
- 技術 Tech: GSAP
- 情境 Uses: 轉場切換、介面互動
- 風格／關鍵字 Style: 漢堡選單 全螢幕選單 百葉簾 直條 遮罩 轉場 大字選單 導覽 Hamburger Fullscreen Menu Blinds Stripes Staggered Overlay Reveal Navigation
- 標籤 Tag: 漢堡・百葉簾
- 範例文字 Example text: 「作品 關於 服務 聯絡」（預覽底色：dark）
- 收錄日期 Added: 2026-11-23

**AI 提示詞（網站複製格式）:**

```text
「百葉簾選單（Blinds Menu）」動態效果：網站頁面右上角的漢堡選單按鈕：點擊後五條等寬的直條由左到右依序（間隔約 0.06 秒）從上往下伸長，蓋滿整個頁面，每條直條的深淺略有不同；直條快蓋滿時，大字選單項目（前面帶小編號）由上到下依序從各自的遮罩裡往上滑出。漢堡的三條線同時變成叉叉，線條與 Logo 改成深色以便在新底色上看得清楚。游標移到選單項目上時文字往右移一點、右邊滑出箭頭。再點一次關閉：選單文字依序往上滑出遮罩，接著直條由右到左依序往上收回，露出原本的頁面。沒有互動時自動開關示範。（GSAP：直條 scaleY 0→1、transform-origin 頂端、stagger 0.06、power3.inOut；文字包在 overflow:hidden 的容器裡做 yPercent 110→0）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage dark fx340">`, preview text 「作品 關於 服務 聯絡」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「百葉簾選單」。

### JavaScript — `FX[340]` from `site/fx.js`

```js
340(s,x,card){const f=lyPage(s,true);f.classList.add('bl-f');const bar=f.querySelector('.ly-bar'),bt=el('button','bl-hb','<i></i><i></i><i></i>');bt.setAttribute('aria-label',TL('選單','Menu'));bar.append(bt);
  f.append(el('div','ly-pg','<b>Hello.</b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i style="background:#ffffff14"></i><i style="background:#ffffff0d"></i><i style="background:#ffffff14"></i></div>'));
  const ov=el('div','bl-ov'),S=[...Array(5)].map((_,i)=>{const e=el('i','bl-s');e.style.left=i*20+'%';e.style.background=`color-mix(in srgb,var(--a) ${100-i*7}%,#000)`;ov.append(e);return e});
  const nav=el('nav','bl-nav'),items=words(x).slice(0,4).map((v,i)=>{const a=el('a','bl-it','<span class="bl-in"><small>0'+(i+1)+'</small><b></b><em>→</em></span>');a.querySelector('b').textContent=v;nav.append(a);return a.querySelector('.bl-in')});
  ov.append(nav);f.append(ov);gsap.set(S,{scaleY:0,transformOrigin:'50% 0%'});gsap.set(items,{yPercent:110});
  let open=false,tl=null,act=-1e9,nx=performance.now()/1000+1.2;
  const go=o=>{open=o;bt.classList.toggle('on',o);f.classList.toggle('bl-open',o);tl&&tl.kill();
    tl=o?gsap.timeline().set(S,{transformOrigin:'50% 0%'}).to(S,{scaleY:1,duration:.6,stagger:.06,ease:'power3.inOut'}).to(items,{yPercent:0,duration:.6,stagger:.07,ease:'power3.out'},'-=.25')
      :gsap.timeline().to(items,{yPercent:-110,duration:.35,stagger:.04,ease:'power2.in'}).set(S,{transformOrigin:'50% 0%'}).to(S,{scaleY:0,duration:.5,stagger:{each:.06,from:'end'},ease:'power3.inOut'},'-=.1').set(items,{yPercent:110})};
  bt.addEventListener('click',()=>{act=performance.now();go(!open)});
  card._kill.push(()=>tl&&tl.kill());
  ticks.set(card,t=>{if(performance.now()-act<4000||t<nx)return;nx=t+(open?2:3.4);go(!open)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx340` rules from `site/fx.css`

```css
.fx340 .bl-f{top:12cqw}
.fx340 .bl-hb{position:relative;width:4.4cqw;height:4.4cqw;border:0;padding:0;background:none;cursor:pointer;color:#fff;transition:color .3s}
.fx340 .bl-hb i{position:absolute;left:.7cqw;right:.7cqw;height:.4cqw;border-radius:99px;background:currentColor;transition:transform .45s cubic-bezier(.6,0,.2,1),opacity .3s,right .3s}
.fx340 .bl-hb i:nth-child(1){top:1.25cqw}
.fx340 .bl-hb i:nth-child(2){top:2cqw;right:1.8cqw}
.fx340 .bl-hb i:nth-child(3){top:2.75cqw}
.fx340 .bl-hb:hover i:nth-child(2){right:.7cqw}
.fx340 .bl-hb.on{color:#111;transition-delay:.3s}
.fx340 .bl-hb.on i:nth-child(1){transform:translateY(.75cqw) rotate(45deg)}
.fx340 .bl-hb.on i:nth-child(2){opacity:0;transform:translateX(1cqw)}
.fx340 .bl-hb.on i:nth-child(3){transform:translateY(-.75cqw) rotate(-45deg)}
.fx340 .ly-logo{transition:background .3s}
.fx340 .bl-open .ly-logo{background:#111;transition-delay:.3s}
.fx340 .bl-ov{position:absolute;inset:0;z-index:5;pointer-events:none}
.fx340 .bl-open .bl-ov{pointer-events:auto}
.fx340 .bl-s{position:absolute;top:0;bottom:0;width:20.5%}
.fx340 .bl-nav{position:absolute;left:5cqw;top:8.4cqw;display:flex;flex-direction:column;gap:.3cqw}
.fx340 .bl-it{display:block;overflow:hidden;color:#111;cursor:pointer;text-decoration:none}
.fx340 .bl-in{display:flex;align-items:baseline;gap:1.4cqw;padding:.15cqw 0}
.fx340 .bl-in small{font-size:1.2cqw;font-weight:600;opacity:.55;font-variant-numeric:tabular-nums}
.fx340 .bl-in b{font-size:4.6cqw;font-weight:800;line-height:1.05;letter-spacing:-.02em;transition:transform .35s cubic-bezier(.2,.8,.2,1)}
.fx340 .bl-in em{font-style:normal;font-size:2.8cqw;opacity:0;transform:translateX(-1.5cqw);transition:opacity .3s,transform .35s cubic-bezier(.2,.8,.2,1)}
.fx340 .bl-it:hover b{transform:translateX(1cqw)}
.fx340 .bl-it:hover em{opacity:1;transform:translateX(0)}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #340
