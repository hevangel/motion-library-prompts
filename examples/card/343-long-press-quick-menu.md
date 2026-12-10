# 343 · 長按快速選單 — Long-press Quick Menu

長按清單某一列，它先微微下壓再浮起放大，背景模糊變暗，旁邊彈出快速動作選單

- 元件 Component: 卡片・群組 (`card`)
- 時機 Timing: 懸停・點擊、切換
- 技術 Tech: GSAP
- 情境 Uses: App 介面、介面互動
- 風格／關鍵字 Style: 長按 快速選單 情境選單 觸感觸控 右鍵選單 浮起 模糊背景 App 手勢 Long Press Context Menu Haptic Touch Quick Actions Peek Blur Backdrop Mobile Gesture
- 標籤 Tag: App・長按
- 範例文字 Example text: 「訊息」（預覽底色：cream）
- 收錄日期 Added: 2026-11-24

**AI 提示詞（網站複製格式）:**

```text
「長按快速選單（Long-press Quick Menu）」動態效果：手機畫面中的訊息清單（頭像、名字、最後一則訊息、時間）。手指按住某一列時，那一列在約 0.45 秒內慢慢縮小到 0.96 倍，像被壓下去；時間到就以帶回彈的動作放大到 1.04 倍、變成白底圓角卡片並加上陰影浮起來，同時其他內容蓋上一層模糊加變暗的背景。浮起的那列下方（靠下面的列則改在上方）從靠近該列的角落彈出一個圓角快速動作選單（回覆、釘選、標為已讀、紅字的刪除，每項右側有線條圖示），選單從 0.3 倍放大到原尺寸並帶回彈，選項依序淡入。按下選項時該項短暫變深再收起；點模糊背景也會收起：選單縮小淡出、背景恢復、那一列縮回原位。按住不到 0.45 秒就放開則只是輕輕回彈。沒有互動時自動示範長按一列。（GSAP：按壓用 scale 0.96 power1.in；浮起 back.out(3)；選單 transform-origin 設在靠近該列的角落，back.out(1.5)；背景用 backdrop-filter blur 加半透明底）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage cream fx343">`, preview text 「訊息」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「長按快速選單」。

### JavaScript — `FX[343]` from `site/fx.js`

```js
343(s,x,card){const ph=el('div','aph'),sc=el('div','aph-sc lpm-sc'),hd=el('div','lpm-hd'),dim=el('div','lpm-dim'),menu=el('div','lpm-mn');hd.textContent=x;
  const P=[[TL('小林','Kobe'),TL('週六的照片傳給你囉','Sent you Saturday’s photos'),'9:41'],[TL('設計組','Design team'),TL('新版首頁上線了！','New homepage is live!'),'9:12'],
    [TL('阿哲','Jay'),TL('明天幾點集合？','What time tomorrow?'),TL('昨天','Yesterday')],[TL('媽媽','Mom'),TL('記得帶外套','Bring a jacket'),TL('週一','Mon')],['Sofia',TL('收到，謝謝！','Got it, thanks!'),TL('週日','Sun')]];
  const AV=['var(--a)','#9fb4d8','#e8b9a6','#b9d4b0','#d6c3e8'];
  const rows=P.map(([n,m,t],i)=>{const r=el('div','lpm-r','<i class="lpm-av"></i><div class="lpm-tx"><b></b><span></span></div><small></small>');
    r.querySelector('.lpm-av').textContent=n[0];r.querySelector('.lpm-av').style.background=AV[i];r.querySelector('b').textContent=n;r.querySelector('span').textContent=m;r.querySelector('small').textContent=t;return r});
  const M=[[TL('回覆','Reply'),'<path d="M10 8L5 12l5 4M5 12h9a5 5 0 0 1 5 5"/>'],[TL('釘選','Pin'),'<path d="M9 4h6l-1 6 3 3H7l3-3zM12 13v7"/>'],
    [TL('標為已讀','Mark as read'),'<path d="M5 12l4 4 10-10"/>'],[TL('刪除','Delete'),'<path d="M5 7h14M10 7V5h4v2M7 7l1 13h8l1-13"/>',1]];
  const its=M.map(([n,d,red])=>{const e=el('div','lpm-it'+(red?' lpm-red':''),`<span></span><svg viewBox="0 0 24 24">${d}</svg>`);e.querySelector('span').textContent=n;menu.append(e);return e});
  sc.append(hd,...rows,dim,menu);ph.append(sc);s.append(ph);gsap.set([dim,menu],{autoAlpha:0});
  let open=-1,hold=null,act=-1e9,nx=performance.now()/1000+1.2,demoT=[];const now=()=>performance.now();
  const clr=()=>{clearTimeout(hold);hold=null;demoT.forEach(clearTimeout);demoT=[]};
  const press=i=>{gsap.to(rows[i],{scale:.96,duration:.45,ease:'power1.in',overwrite:true});hold=setTimeout(()=>{hold=null;show(i)},450)};
  const release=i=>{if(hold){clearTimeout(hold);hold=null;gsap.to(rows[i],{scale:1,duration:.3,ease:'back.out(2)',overwrite:true})}};
  // 選單放在該列下方；靠下面的列放不下就改放上方
  const show=i=>{open=i;const r=rows[i];r.classList.add('lpm-up');sc.classList.add('lpm-open');gsap.to(r,{scale:1.04,duration:.4,ease:'back.out(3)',overwrite:true});gsap.to(dim,{autoAlpha:1,duration:.3});
    const below=i<2,gap=sc.clientWidth*.03;menu.style.left=r.offsetLeft+'px';menu.style.top=(below?r.offsetTop+r.offsetHeight+gap:r.offsetTop-menu.offsetHeight-gap)+'px';
    gsap.fromTo(menu,{autoAlpha:0,scale:.3,transformOrigin:below?'15% 0%':'15% 100%'},{autoAlpha:1,scale:1,duration:.42,ease:'back.out(1.5)'});
    gsap.fromTo(its,{opacity:0,y:below?-6:6},{opacity:1,y:0,duration:.3,stagger:.04,delay:.08})};
  const hide=()=>{if(open<0)return;const r=rows[open];open=-1;sc.classList.remove('lpm-open');gsap.to(menu,{autoAlpha:0,scale:.85,duration:.2,ease:'power2.in'});gsap.to(dim,{autoAlpha:0,duration:.25});
    gsap.to(r,{scale:1,duration:.35,ease:'power2.out',overwrite:true,onComplete:()=>r.classList.remove('lpm-up')})};
  rows.forEach((r,i)=>{r.addEventListener('pointerdown',()=>{act=now();clr();if(open<0)press(i)});['pointerup','pointerleave','pointercancel'].forEach(t=>r.addEventListener(t,()=>release(i)))});
  dim.addEventListener('click',()=>{act=now();hide()});
  its.forEach(e=>e.addEventListener('click',()=>{act=now();e.classList.add('lpm-hit');setTimeout(()=>{e.classList.remove('lpm-hit');hide()},160)}));
  card._kill.push(clr);
  ticks.set(card,t=>{if(open>=0||hold||now()-act<3500||t<nx)return;nx=t+5;const i=Math.floor(Math.random()*4);press(i);demoT.push(setTimeout(()=>{if(now()-act>3500)hide()},2900))})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx343` rules from `site/fx.css`

```css
.fx343 .aph,.fx344 .aph,.fx347 .aph{position:relative;width:25cqw;height:50cqw;margin-top:3cqw;box-sizing:border-box;padding:.9cqw;border-radius:4cqw;background:#0d0e11;box-shadow:0 2cqw 4cqw rgba(0,0,0,.35),inset 0 0 0 .2cqw #2a2b30}
.fx343 .aph-sc,.fx344 .aph-sc,.fx347 .aph-sc{position:relative;width:100%;height:100%;border-radius:3.2cqw;overflow:hidden;background:#f6f3ee;color:#16171a;font-size:1.2cqw;line-height:1.3;user-select:none;-webkit-user-select:none}
.fx343 .aph-sc::before,.fx344 .aph-sc::before,.fx347 .aph-sc::before{content:"";position:absolute;top:.8cqw;left:50%;width:7cqw;height:1.8cqw;margin-left:-3.5cqw;border-radius:99px;background:#0d0e11;z-index:60}
.fx343 .lpm-hd{padding:4.4cqw 1.6cqw 1cqw;font-size:2.4cqw;font-weight:800;letter-spacing:-.01em}
.fx343 .lpm-r{position:relative;display:flex;align-items:center;gap:1cqw;margin:0 .8cqw;padding:1cqw .8cqw;border-radius:1.4cqw;background:transparent;cursor:pointer;touch-action:none;transition:background .25s,box-shadow .25s}
.fx343 .lpm-r+.lpm-r::before{content:"";position:absolute;left:5.2cqw;right:.8cqw;top:0;height:1px;background:rgba(0,0,0,.08)}
.fx343 .lpm-up{z-index:20;background:#fff;box-shadow:0 1.4cqw 3cqw rgba(0,0,0,.22)}
.fx343 .lpm-up::before{display:none}
.fx343 .lpm-av{flex-shrink:0;width:3.4cqw;height:3.4cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:1.3cqw;font-weight:700;color:#1b1b1f}
.fx343 .lpm-tx{flex:1;min-width:0;display:flex;flex-direction:column}
.fx343 .lpm-tx b{font-size:1.25cqw;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx343 .lpm-tx span{font-size:1.05cqw;opacity:.55;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.fx343 .lpm-r small{align-self:flex-start;font-size:.9cqw;opacity:.45;white-space:nowrap}
.fx343 .lpm-dim{position:absolute;inset:0;z-index:15;background:rgba(30,28,25,.22);-webkit-backdrop-filter:blur(.5cqw);backdrop-filter:blur(.5cqw)}
.fx343 .lpm-mn{position:absolute;z-index:21;width:14.5cqw;border-radius:1.4cqw;overflow:hidden;background:rgba(250,248,244,.96);box-shadow:0 1.6cqw 3.6cqw rgba(0,0,0,.25)}
.fx343 .lpm-it{display:flex;align-items:center;justify-content:space-between;gap:1cqw;padding:1cqw 1.3cqw;font-size:1.15cqw;cursor:pointer;transition:background .15s}
.fx343 .lpm-it+.lpm-it{border-top:1px solid rgba(0,0,0,.07)}
.fx343 .lpm-it:hover,.fx343 .lpm-hit{background:rgba(0,0,0,.06)}
.fx343 .lpm-it svg{width:1.5cqw;height:1.5cqw;flex-shrink:0;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fx343 .lpm-red{color:#e5484d}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #343
