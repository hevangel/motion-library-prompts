# 346 · 按住錄音 — Hold to Record

按住麥克風錄音，往左滑取消（麥克風掉進垃圾桶）、往上滑鎖定免持，放開就送出語音訊息

- 元件 Component: 按鈕 (`button`)
- 時機 Timing: 拖曳手勢、懸停・點擊
- 技術 Tech: GSAP
- 情境 Uses: App 介面、介面互動
- 風格／關鍵字 Style: 按住錄音 語音訊息 錄音按鈕 滑動取消 鎖定 垃圾桶 聊天 通訊 手勢 Hold to Record Voice Message Slide to Cancel Lock Recording Chat Messenger Gesture
- 標籤 Tag: App・錄音
- 範例文字 Example text: 「訊息…」（預覽底色：cream）
- 收錄日期 Added: 2026-11-24

**AI 提示詞（網站複製格式）:**

```text
「按住錄音（Hold to Record）」動態效果：聊天視窗底部的輸入列：左邊是輸入框，右邊一顆圓形麥克風按鈕，上方有幾則聊天泡泡。按住麥克風：按鈕帶回彈放大到約 1.55 倍並換成強調色，外圈有一層隨音量忽大忽小的光暈；輸入框淡出，換成錄音列（閃爍的紅點、從 0:00 開始計時、中間一段有光澤掃過的「‹ 滑動取消」提示），按鈕上方浮出一個鎖頭膠囊加往上的箭頭。手指往左拖時按鈕和提示跟著往左、提示漸淡，超過一段距離就取消：左邊彈出紅色垃圾桶、蓋子打開，一個小麥克風沿弧線跳進垃圾桶、蓋子蓋上、垃圾桶縮小消失。手指往上拖時鎖頭膠囊跟著上移，超過一段距離就鎖定：鎖頭扣上，麥克風變成送出鍵，可以放開手繼續錄，之後點送出鍵才送出。在錄音中直接放開就送出：輸入列恢復，聊天裡從右下方彈出一則語音訊息泡泡（播放鍵、長短不一的波形條、秒數）。沒有互動時輪流示範送出、滑動取消、往上鎖定。（GSAP：拖曳只取一個方向，左右的位移決定取消、上下的位移決定鎖定；垃圾桶動畫用一條 timeline：彈出 → 開蓋 → 麥克風 left 補間加 y 先上後下做出弧線 → 蓋上 → 縮小）
配色：請依照網站既有的主題色與風格自行搭配，不要另外指定顏色。
```

## 範例實作 Example implementation

Preview stage: `<div class="stage cream fx346">`, preview text 「訊息…」. Run it live by opening `site/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching 「按住錄音」。

### JavaScript — `FX[346]` from `site/fx.js`

```js
346(s,x,card){const MIC='<svg viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></svg>',SEND='<svg viewBox="0 0 24 24"><path d="M4 12l16-8-6 16-3-6z"/></svg>';
  const w=el('div','hrc'),log=el('div','hrc-log'),bar=el('div','hrc-bar'),fld=el('div','hrc-f'),rec=el('div','hrc-rec','<i class="hrc-dot"></i><b class="hrc-t">0:00</b><span class="hrc-hint"></span>'),
    mic=el('button','hrc-mic',MIC),lk=el('div','hrc-lk','<svg viewBox="0 0 24 24"><rect x="6" y="11" width="12" height="9" rx="2"/><path class="hrc-sh" d="M9 11V8a3 3 0 0 1 6 0v3"/></svg><i>‹</i>'),
    bin=el('i','hrc-bin','<svg viewBox="0 0 24 24"><path class="hrc-lid" d="M5 7h14M10 7V5h4v2"/><path d="M7 7l1 13h8l1-13"/></svg>');
  fld.textContent=x;rec.querySelector('.hrc-hint').textContent=TL('‹ 滑動取消','‹ Slide to cancel');mic.setAttribute('aria-label',TL('按住錄音','Hold to record'));
  const bub=(me,txt)=>{const b=el('div','hrc-m'+(me?' hrc-me':''));b.textContent=txt;log.append(b);return b};
  bub(0,TL('今晚要不要一起吃飯？','Dinner tonight?'));bub(1,TL('好啊！我跟你說…','Sure! Let me tell you…'));
  bar.append(fld,rec,bin,mic);w.append(log,bar,lk);s.append(w);const tm=rec.querySelector('.hrc-t'),hint=rec.querySelector('.hrc-hint');
  gsap.set([rec,lk,bin],{autoAlpha:0});
  let st='idle',t0=0,act=-1e9,nx=performance.now()/1000+1.2,demo=null,p0=null,mode=0;const now=()=>performance.now();
  const start=()=>{st='rec';t0=now();mic.classList.add('hrc-on');gsap.to(mic,{scale:1.55,x:0,y:0,duration:.3,ease:'back.out(2)',overwrite:true});gsap.to(fld,{autoAlpha:0,duration:.15});
    gsap.fromTo(rec,{autoAlpha:0,x:20},{autoAlpha:1,x:0,duration:.25});gsap.fromTo(lk,{autoAlpha:0,y:20},{autoAlpha:1,y:0,duration:.3,ease:'back.out(2)'});hint.textContent=TL('‹ 滑動取消','‹ Slide to cancel')};
  const reset=()=>{mic.classList.remove('hrc-on','hrc-snd');mic.innerHTML=MIC;lk.classList.remove('hrc-lkd');gsap.to(mic,{scale:1,x:0,y:0,duration:.3,ease:'power2.out',overwrite:true});
    gsap.to(rec,{autoAlpha:0,duration:.2});gsap.to(lk,{autoAlpha:0,y:10,duration:.2});gsap.to(fld,{autoAlpha:1,duration:.25,delay:.1});gsap.to(hint,{x:0,opacity:1,duration:.2})};
  // 拖曳時只取一個方向：往左＝取消、往上＝鎖定
  const drag=(dx,dy)=>{if(st!=='rec')return;const u=s.clientWidth/100;if(Math.abs(dx)>Math.abs(dy)){dx=Math.min(0,dx);gsap.set(mic,{x:dx,y:0});gsap.set(hint,{x:dx*.6,opacity:1+dx/(14*u)});if(dx<-14*u)cancel()}
    else{dy=Math.min(0,dy);gsap.set(mic,{x:0,y:dy*.6});gsap.set(lk,{y:dy*.3});if(dy<-8*u)lock()}};
  const lock=()=>{st='lock';lk.classList.add('hrc-lkd');gsap.to(lk,{y:0,duration:.3,ease:'back.out(2)'});gsap.to(mic,{x:0,y:0,scale:1.25,duration:.3,ease:'back.out(2)',overwrite:true});
    mic.classList.add('hrc-snd');mic.innerHTML=SEND;hint.textContent=TL('錄音中，點送出','Recording · tap send');gsap.set(hint,{x:0,opacity:1})};
  const cancel=()=>{st='idle';const u=s.clientWidth/100,mr=mic.getBoundingClientRect(),br=bar.getBoundingClientRect();reset();
    const f=el('i','hrc-fly',MIC);f.style.left=mr.left-br.left+mr.width/2+'px';bar.append(f);
    gsap.timeline({onComplete:()=>f.remove()}).set(bin,{autoAlpha:1,scale:0}).to(bin,{scale:1,duration:.25,ease:'back.out(2)'})
      .to(bin.querySelector('.hrc-lid'),{rotation:-35,svgOrigin:'5 7',duration:.15},'<.1')
      .to(f,{left:bin.offsetLeft+bin.offsetWidth/2,duration:.5,ease:'power1.inOut'},'<').to(f,{y:-5*u,duration:.25,ease:'power2.out'},'<').to(f,{y:0,scale:.4,duration:.25,ease:'power2.in'},'>')
      .to(bin.querySelector('.hrc-lid'),{rotation:0,duration:.15}).to(bin,{scale:0,duration:.25,ease:'back.in(2)',delay:.15}).set(bin,{autoAlpha:0})};
  const send=()=>{const sec=Math.max(1,Math.round((now()-t0)/1000));st='idle';reset();const b=el('div','hrc-m hrc-me hrc-vb','<i class="hrc-pl">▶</i><span class="hrc-wv"></span><small></small>');
    b.querySelector('small').textContent='0:'+String(sec).padStart(2,'0');b.querySelector('.hrc-wv').innerHTML=[...Array(14)].map(()=>`<i style="height:${25+Math.random()*75}%"></i>`).join('');
    log.append(b);gsap.from(b,{y:20,scale:.85,autoAlpha:0,duration:.4,ease:'back.out(1.8)',transformOrigin:'100% 100%'});
    const all=log.children;if(all.length>3)gsap.to(all[0],{autoAlpha:0,height:0,marginBottom:0,padding:0,duration:.3,onComplete:function(){this.targets()[0].remove()}})};
  const stopDemo=()=>{demo&&demo.kill();demo=null};
  mic.addEventListener('pointerdown',e=>{act=now();stopDemo();if(st==='lock'){send();return}if(st!=='idle')return;mic.setPointerCapture(e.pointerId);p0={x:e.clientX,y:e.clientY};start()});
  mic.addEventListener('pointermove',e=>{if(p0&&st==='rec')drag(e.clientX-p0.x,e.clientY-p0.y)});
  const up=()=>{if(!p0)return;p0=null;act=now();if(st==='rec')send()};mic.addEventListener('pointerup',up);mic.addEventListener('pointercancel',up);
  card._kill.push(stopDemo);
  ticks.set(card,t=>{if(st!=='idle'){const sec=Math.floor((now()-t0)/1000);tm.textContent=Math.floor(sec/60)+':'+String(sec%60).padStart(2,'0');mic.style.setProperty('--lv',(.35+.65*Math.abs(Math.sin(t*6.3)*Math.sin(t*2.7))).toFixed(3))}
    if(demo||p0||st!=='idle'||now()-act<3500||t<nx)return;const m=mode++%3,o={dx:0,dy:0},u=s.clientWidth/100;nx=t+5.5;
    demo=gsap.timeline({onComplete:()=>{demo=null}}).call(start).to({},{duration:1.6});
    if(m===0)demo.call(send);
    else if(m===1)demo.to(o,{dx:-16*u,duration:.8,ease:'power1.in',onUpdate:()=>drag(o.dx,0)});
    else demo.to(o,{dy:-10*u,duration:.6,ease:'power1.in',onUpdate:()=>drag(0,o.dy)}).to({},{duration:1.4}).call(()=>{if(st==='lock')send()})})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx346` rules from `site/fx.css`

```css
.fx346 .hrc{position:relative;width:50cqw;height:40cqw;margin-top:4cqw;border-radius:2.6cqw;background:#fff;color:#16171a;box-shadow:0 2cqw 4cqw rgba(0,0,0,.14);display:flex;flex-direction:column;overflow:hidden;user-select:none;-webkit-user-select:none}
.fx346 .hrc-log{flex:1;display:flex;flex-direction:column;justify-content:flex-end;gap:1cqw;padding:2cqw 2.4cqw;overflow:hidden}
.fx346 .hrc-m{align-self:flex-start;max-width:70%;padding:1cqw 1.6cqw;border-radius:1.8cqw 1.8cqw 1.8cqw .5cqw;background:#efebe4;font-size:1.45cqw;line-height:1.35}
.fx346 .hrc-me{align-self:flex-end;border-radius:1.8cqw 1.8cqw .5cqw 1.8cqw;background:var(--a);color:#111}
.fx346 .hrc-vb{display:flex;align-items:center;gap:1cqw;min-width:18cqw}
.fx346 .hrc-pl{font-style:normal;font-size:1.2cqw}
.fx346 .hrc-wv{flex:1;display:flex;align-items:center;gap:.3cqw;height:2.4cqw}
.fx346 .hrc-wv i{flex:1;border-radius:99px;background:currentColor;opacity:.7}
.fx346 .hrc-vb small{font-size:1.1cqw;font-variant-numeric:tabular-nums}
.fx346 .hrc-bar{position:relative;display:flex;align-items:center;gap:1.2cqw;height:7.4cqw;padding:0 1.4cqw 0 2cqw;border-top:1px solid rgba(0,0,0,.07)}
.fx346 .hrc-f{flex:1;padding:1cqw 1.6cqw;border-radius:99px;background:#f2efea;font-size:1.35cqw;color:rgba(0,0,0,.4)}
.fx346 .hrc-rec{position:absolute;left:2cqw;right:8cqw;top:0;bottom:0;display:flex;align-items:center;gap:1cqw;pointer-events:none}
.fx346 .hrc-dot{width:1cqw;height:1cqw;border-radius:50%;background:#e5484d;animation:fx346dot 1s steps(1) infinite}
.fx346 .hrc-t{font-size:1.45cqw;font-variant-numeric:tabular-nums;min-width:4.5cqw}
.fx346 .hrc-hint{flex:1;text-align:center;font-size:1.25cqw;white-space:nowrap;color:transparent;
  background:linear-gradient(90deg,rgba(0,0,0,.35) 40%,rgba(0,0,0,.85) 50%,rgba(0,0,0,.35) 60%) 0 0/300% 100%;-webkit-background-clip:text;background-clip:text;animation:fx346sh 1.8s linear infinite}
.fx346 .hrc-mic{--lv:0;position:relative;z-index:2;flex-shrink:0;width:5cqw;height:5cqw;border:0;padding:0;border-radius:50%;cursor:pointer;touch-action:none;display:grid;place-items:center;background:#16171a;color:#fff;transition:background .2s}
.fx346 .hrc-mic::after{content:"";position:absolute;inset:0;border-radius:50%;background:var(--a);opacity:0;transform:scale(calc(1 + var(--lv) * .45));z-index:-1;transition:opacity .2s}
.fx346 .hrc-on{background:var(--a);color:#111}
.fx346 .hrc-on::after{opacity:.35}
.fx346 .hrc-mic svg,.fx346 .hrc-fly svg{width:2.3cqw;height:2.3cqw;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.fx346 .hrc-snd svg{fill:currentColor;stroke-width:1.5}
.fx346 .hrc-lk{position:absolute;right:1.7cqw;bottom:10cqw;width:4.4cqw;padding:1cqw 0 .8cqw;border-radius:99px;background:#fff;box-shadow:0 .6cqw 1.8cqw rgba(0,0,0,.18);display:flex;flex-direction:column;align-items:center;gap:.2cqw;z-index:3}
.fx346 .hrc-lk svg{width:1.9cqw;height:1.9cqw;fill:none;stroke:#16171a;stroke-width:2;stroke-linecap:round}
.fx346 .hrc-lk i{font-style:normal;font-size:1.4cqw;line-height:1;transform:rotate(90deg);opacity:.45;animation:fx346up 1s ease-in-out infinite}
.fx346 .hrc-sh{transition:transform .3s}
.fx346 .hrc-lkd .hrc-sh{transform:translateY(2px)}
.fx346 .hrc-lkd i{display:none}
.fx346 .hrc-lkd svg{stroke:var(--a)}
.fx346 .hrc-bin{position:absolute;left:2.2cqw;top:50%;margin-top:-1.6cqw;width:3.2cqw;height:3.2cqw;display:grid;place-items:center;color:#e5484d}
.fx346 .hrc-bin svg{width:2.6cqw;height:2.6cqw;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round;overflow:visible}
.fx346 .hrc-fly{position:absolute;top:50%;margin:-1.2cqw 0 0 -1.2cqw;width:2.4cqw;height:2.4cqw;display:grid;place-items:center;color:#e5484d;z-index:4}
@keyframes fx346dot{50%{opacity:.15}}
@keyframes fx346sh{from{background-position:100% 0}to{background-position:0 0}}
@keyframes fx346up{50%{translate:.4cqw 0}}
```

Source: https://kittenjam-motion-library.vercel.app/ — item #346
