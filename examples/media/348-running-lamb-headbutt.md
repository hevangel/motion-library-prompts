# 348 · 跑跑羊頂字 — Running Lamb Headbutt

兩格跑步圖輪流換的小羊原地奔跑，背景視差捲動，文字一個個飄來，小羊算準時間跳起把字頂飛

- 元件 Component: 圖片・媒體 (`media`)
- 時機 Timing: 循環待機、懸停・點擊
- 技術 Tech: GSAP
- 情境 Uses: 標題・Hero、強調重點、Logo・品牌
- 風格／關鍵字 Style: 跑步 逐格 兩格動畫 角色 吉祥物 小羊 羊年 跳躍 頂字 視差 橫向捲動 跑酷 遊戲 插畫 Sprite Frame Animation Running Character Mascot Jump Parallax Runner Game
- 標籤 Tag: 角色・插畫
- 範例文字 Example text: 「咩力無限」（預覽底色：cream）
- 收錄日期 Added: 2026-12-15

**AI 提示詞（網站複製格式）:**

```text
「跑跑羊頂字（Running Lamb Headbutt）」動態效果：畫面下方是一條地面，後面有一排遠山。左側一隻插畫角色原地奔跑：準備兩張跑步姿勢的圖（伸展、收腳）疊在一起，每 0.22 秒輪流顯示一張，用不透明度切換、不要同時出現。地面約每秒捲動畫面寬的 20%，遠山用 30% 的速度捲，做出視差。文字一次一個字從右邊畫面外飄進來，高度在角色頭頂上方，跟地面同速往左移；字到達「角色起跳後剛好在最高點碰到」的位置時角色就起跳：先壓扁蓄力 0.08 秒，0.3 秒往上跳到約畫面寬 7.5% 的高度（power2.out），在最高點把字頂飛——字往上飛、隨機旋轉、放大 1.35 倍並淡出，同時從碰撞點噴出 6 顆小星星呈扇形散開；再用 0.3 秒落回地面（power2.in），落地時壓扁回彈一次。跳躍期間固定顯示伸展那張圖，地上的影子跟著縮小變淡。點畫面任何地方也能讓角色跳。（GSAP：捲動與字的位置用 requestAnimationFrame 每格計算，跳躍用一條 timeline，在最高點的 call 裡找正上方的字觸發頂飛；跑步換格用 CSS keyframes steps(1)，第二張圖 animation-delay 設半個週期）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage cream fx348">`, preview text 「咩力無限」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「跑跑羊頂字」。

### JavaScript — `FX[348]` from `site/fx.js`

```js
348(s,x,card){const w=el('div','rsh'),far=el('div','rsh-far'),gd=el('div','rsh-gd'),lay=el('div','rsh-cl'),sh=el('i','rsh-sh'),
  sp=el('div','rsh-sp','<img src="/img/sheep-run1.webp" alt="" draggable="false"><img src="/img/sheep-run2.webp" alt="" draggable="false">'),
  cr=el('a','rsh-cr');cr.href='https://kittenjam.com/';cr.target='_blank';cr.rel='noopener';cr.textContent=TL('這隻羊來自 KittenJam 羊年商品 ↗','This lamb is from KittenJam ↗');
  cr.addEventListener('pointerdown',e=>e.stopPropagation());w.append(far,gd,lay,sh,sp,cr);s.append(w);
  // 單位都是 cqw（舞台寬的百分比）：V 捲動速度、HX 小羊頭的位置、GAP 字與字的間距、UP 起跳到最高點的時間
  const V=20,HX=33,GAP=30,UP=.3,cs=chars(x).filter(c=>c.trim());let off=0,last=0,next=0,k=0,air=false;const live=[];
  const spawn=X=>{const e=el('span','rsh-ch');e.textContent=cs[k++%cs.length];lay.append(e);const o={e,X,hit:false};live.push(o);return o};
  const stars=o=>{const u=w.clientWidth/100;for(let i=0;i<6;i++){const st=el('i','rsh-st');st.style.left=o.X+'cqw';lay.append(st);const a=-Math.PI*(.1+.8*i/5);
    gsap.fromTo(st,{xPercent:-50,yPercent:-50,x:0,y:0,scale:0},{x:Math.cos(a)*10*u,y:Math.sin(a)*10*u,scale:1,rotation:140,duration:.55,ease:'power2.out',onComplete:()=>gsap.to(st,{autoAlpha:0,duration:.25,onComplete:()=>st.remove()})})}};
  const hit=o=>{if(!o||o.hit)return;o.hit=true;stars(o);gsap.to(o.e,{yPercent:-260,rotation:gsap.utils.random(-40,40),scale:1.35,duration:.6,ease:'power2.out'});gsap.to(o.e,{autoAlpha:0,duration:.3,delay:.35})};
  // 起跳：腳離地時固定成伸展那格、影子變小；最高點時頂到正上方的字
  const jump=()=>{if(air)return;air=true;sp.classList.add('rsh-air');
    gsap.timeline({onComplete:()=>{air=false;sp.classList.remove('rsh-air')}})
      .to(sp,{scaleY:.9,scaleX:1.06,duration:.08,ease:'power1.out'})
      .to(sp,{y:()=>-.075*w.clientWidth,scaleY:1.04,scaleX:.97,duration:UP,ease:'power2.out'},'>')
      .to(sh,{scale:.6,opacity:.35,duration:UP,ease:'power2.out'},'<')
      .call(()=>hit(live.find(o=>!o.hit&&Math.abs(o.X-HX)<6)))
      .to(sp,{y:0,scaleY:1,scaleX:1,duration:.3,ease:'power2.in'})
      .to(sh,{scale:1,opacity:1,duration:.3,ease:'power2.in'},'<')
      .to(sp,{scaleY:.93,scaleX:1.04,duration:.07,yoyo:true,repeat:1})};
  w.addEventListener('pointerdown',jump);
  ticks.set(card,t=>{const dt=last?Math.min(.05,t-last):0;last=t;off+=V*dt;
    gd.style.backgroundPositionX=-off+'cqw';far.style.backgroundPositionX=-off*.3+'cqw';
    if(cs.length&&off>=next){spawn(106);next=off+GAP}
    for(let i=live.length-1;i>=0;i--){const o=live[i];o.X-=V*dt;o.e.style.left=o.X+'cqw';
      // 字飄到「小羊起跳後剛好在最高點碰到」的位置就起跳
      if(!o.hit&&!air&&o.X-HX<=V*(UP+.08)&&o.X>HX)jump();
      if(o.X<-12){o.e.remove();live.splice(i,1)}}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx348` rules from `site/fx.css`

_No dedicated `.fx348` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/ — item #348
