# 333 · Card File Testimonials — 檔案抽屜推薦卡

Testimonials as index cards in a drawer: the chosen one is pulled out; tap tabs to switch, drag down to file it

- Component: Card & group (`card`)
- Timing: Enter, Switch, Hover & click, Drag & gesture
- Tech: GSAP
- Uses: UI interaction, Emphasis
- Style / keywords: 檔案抽屜 卡片櫃 索引卡 標籤 推薦語 客戶評價 見證 輪播 歸檔 抽出 拖曳 Card File Drawer Index Card Tabs Testimonial Review Carousel Archive Docket Drag to File Spring
- Tag: Drawer · Testimonials
- Example text: "Kickoff took ten minutes" (stage background: cream)
- Added: 2026-11-12
- Source: [Framer Marketplace](https://framer.com/m/Docket-bUiXTw.js@Ng9fXttlL2B8cqH3aiFf)

**AI prompt (site copy format):**

```text
"Card File Testimonials" motion effect: A wooden card drawer holding a stack of testimonial index cards: each card has a small tab on its top edge (with the person's name and number), the tabs alternating between left, center and right positions so every tab is visible while filed; the drawer front has a metal label holder and handle, with side panels holding the cards in. The selected card is pulled out and rests above the drawer, fully showing its number, company, star rating, quote (key words highlighted), a divider, avatar initials, name and title, with a deeper shadow; the rest are filed in order, each further one lower and further forward. On entrance the drawer fades up first, the cards spring in from below in turn, then the selected card is pulled out. Hovering a filed card makes it peek up a little; tapping swaps it out and files the previous one back in. The pulled-out card can be dragged up and down (with damping): dragging down past a distance or flicking fast enough files it and shows the next, dragging up shows the previous, and anything less springs back. When idle it switches to the next card every few seconds, pausing while the cursor is over it. (GSAP: each card tweens translateY with power3.out over about 0.8 s, a near critically damped spring feel; entrance stagger 0.07 s; the pulled-out card has the highest z-index, and the drawer front and side panels sit above the cards to hide the filed parts)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx333">`, preview text "Kickoff took ten minutes". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Card File Testimonials".

### JavaScript — `FX[333]` from `site/fx.js`

```js
333(s,x,card){const N=5,F=46,P=1.6,RY=14,slot=i=>F-3.2-(N-1-i)*P,a=accRGB(s),pp=[251,246,236],MIX=[.72,.42,.24,.58,.34];
  const D=[[TL('林語晴','Grace Lin'),TL('營運總監','Head of Operations'),TL('物流公司','Logistics'),TL('每週例會原本要拖一個小時，現在','Our weekly meeting used to drag on for an hour. Now '),null,TL('，大家離開時都清楚自己的下一步。',', and everyone leaves knowing their next step.'),5],
    [TL('周子豪','Leo Chou'),TL('創意總監','Creative Director'),TL('品牌顧問','Brand Consultancy'),TL('我們帶著一團模糊的想法來，他們把它整理成','We came with a fuzzy idea and they shaped it into a direction we can '),TL('終於說得清楚','finally explain'),TL('的方向，每一輪修改都讓作品更俐落。','. Every round of revisions made it sharper.'),5],
    [TL('陳思妤','Sophie Chen'),TL('產品經理','Product Manager'),TL('軟體公司','Software'),TL('時程清楚、回覆迅速，每個階段都','Clear timelines, fast replies; at every stage '),TL('不用猜','there’s no guessing'),TL('。臨時改需求，當天下午就收到新的計畫。','. When requirements changed last minute, we had a new plan that afternoon.'),5],
    [TL('黃柏翰','Ben Huang'),TL('共同創辦人','Co-founder'),TL('旅遊新創','Travel startup'),TL('改版後再也沒人來信問怎麼訂房，','Since the redesign, nobody emails asking how to book: '),TL('整個流程一看就懂','the whole flow is obvious'),TL('，客服終於有時間好好聊天。',', and support finally has time for real conversations.'),5],
    [TL('吳佳穎','Joy Wu'),TL('行銷主管','Marketing Lead'),TL('保養品牌','Skincare brand'),TL('每份初稿都比我們給的需求還精準，','Every first draft was sharper than our brief, '),TL('幾乎不用再改','barely needing changes'),TL('，連語氣和小細節都照顧到了。',', with the tone and small details all taken care of.'),4]];
  const dk=el('div','dk'),well=el('div','dk-well'),wl=el('div','dk-wall l'),wr=el('div','dk-wall r'),fl=el('div','dk-floor'),
    fr=el('div','dk-front','<div class="in"><div class="dk-pl"><div class="dk-pp"><b>ARCHIVE</b><small>Client feedback</small></div></div><div class="dk-hd"></div></div>');
  dk.append(well);
  const C=D.map((d,i)=>{const rgb=a.map((v,k)=>Math.round(v*MIX[i]+pp[k]*(1-MIX[i]))),dark=(.2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2])/255<.5,no=String(i+1).padStart(2,'0');
    const c=el('div','dk-c c'+(i%3));c.style.setProperty('--bg',`rgb(${rgb})`);c.style.setProperty('--fg',dark?'#faf8f2':'#1d1f1a');c.style.setProperty('--mk',dark?'rgba(255,255,255,.18)':'rgba(255,255,255,.62)');
    c.innerHTML=`<div class="dk-b"><div class="dk-tab"><span>${d[0]}</span><small>${no}</small></div><div class="dk-top"><span>No. ${no} · ${d[2]}</span><span class="dk-st">${'★'.repeat(d[6])}<i>${'★'.repeat(5-d[6])}</i></span></div><p class="dk-q">“${d[3]}<mark></mark>${d[5]}”</p><div class="dk-hr"></div><div class="dk-ft"><span class="dk-av">${d[0][0]}</span><div><b>${d[0]}</b><i>${d[1]}</i></div></div></div>`;
    c.querySelector('mark').textContent=d[4]??x;dk.append(c);return {c,o:{y:62}}});
  dk.append(fl,wl,wr,fr);s.append(dk);
  let cur=0,peek=-1,hover=false,drag=null,justDragged=false,next=performance.now()/1000+4.4;
  const put=i=>{C[i].c.style.transform=`translateY(${C[i].o.y}cqw)`};
  // 抽出的那張在最上層；其餘依序插在抽屜裡，越後面的越低、越靠前
  const lay=intro=>C.forEach((k,i)=>{const up=i===cur;k.c.classList.toggle('up',up);k.c.style.zIndex=up?60:i+1;
    gsap.to(k.o,{y:up?RY:slot(i)-(peek===i?.9:0),duration:.8,ease:'power3.out',delay:intro?(up?N*.07+.18:i*.07):0,overwrite:true,onUpdate:()=>put(i)})});
  const go=i=>{cur=(i+N)%N;peek=-1;lay()};
  C.forEach((_,i)=>put(i));gsap.to(C.map(k=>k.c),{opacity:1,duration:.3,stagger:.07,startAt:{opacity:0}});
  gsap.from([well,wl,wr,fr],{opacity:0,y:s.clientWidth*.04,duration:.6,ease:'power3.out'});lay(true);
  C.forEach((k,i)=>{const c=k.c;
    c.addEventListener('pointerenter',e=>{if(e.pointerType==='touch'||i===cur||drag)return;peek=i;lay()});
    c.addEventListener('pointerleave',()=>{if(peek===i){peek=-1;lay()}});
    c.addEventListener('click',()=>{if(justDragged)return;if(i!==cur){go(i);next=performance.now()/1000+4.4}});
    c.addEventListener('pointerdown',e=>{if(i!==cur)return;drag={i,y0:e.clientY,ly:e.clientY,t:performance.now(),v:0,u:s.clientWidth/100||1,moved:false};
      c.setPointerCapture(e.pointerId);gsap.killTweensOf(k.o);c.classList.add('grab')});
    c.addEventListener('pointermove',e=>{if(!drag||drag.i!==i)return;const now=performance.now();drag.v=(e.clientY-drag.ly)/drag.u/Math.max(1,now-drag.t)*1000;drag.t=now;drag.ly=e.clientY;
      const dy=(e.clientY-drag.y0)/drag.u;if(Math.abs(dy)>.6)drag.moved=true;k.o.y=RY+dy*.45;put(i)});
    const rel=()=>{if(!drag||drag.i!==i)return;const dy=(drag.ly-drag.y0)/drag.u,v=drag.v;justDragged=drag.moved;setTimeout(()=>justDragged=false,60);drag=null;c.classList.remove('grab');
      next=performance.now()/1000+4.4;if(dy>10||v>100)go(cur+1);else if(dy<-10||v<-100)go(cur-1);else lay()};
    c.addEventListener('pointerup',rel);c.addEventListener('pointercancel',rel)});
  const en=()=>{hover=true},lv=()=>{hover=false;if(peek>-1){peek=-1;lay()}};
  s.addEventListener('pointerenter',en);s.addEventListener('pointerleave',lv);
  card._kill.push(()=>{s.removeEventListener('pointerenter',en);s.removeEventListener('pointerleave',lv)});
  ticks.set(card,t=>{if(hover||drag){next=t+4.4;return}if(t>next){go(cur+1);next=t+3.4}})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx333` rules from `site/fx.css`

```css
.fx333 .dk{position:absolute;inset:0}
.fx333 .dk-well{position:absolute;left:25.5cqw;width:49cqw;top:33cqw;height:14.5cqw;border-radius:1cqw 1cqw 0 0;overflow:hidden;background:linear-gradient(180deg,#21160d 0%,#3a2a1c 45%);box-shadow:inset 0 1.6cqw 2.2cqw -.8cqw rgba(0,0,0,.5),inset 0 0 0 1px rgba(0,0,0,.1)}
.fx333 .dk-well::before{content:"";position:absolute;left:0;right:0;top:0;height:.8cqw;background:linear-gradient(180deg,#c9a274,#a8835c)}
.fx333 .dk-wall{position:absolute;top:33cqw;height:13.6cqw;width:1.3cqw;z-index:70}
.fx333 .dk-wall.l{left:25.5cqw;border-radius:.4cqw 0 0 0;background:linear-gradient(90deg,#c39a6e,#a8835c 60%,#866446);box-shadow:.3cqw 0 .6cqw rgba(0,0,0,.18)}
.fx333 .dk-wall.r{left:73.2cqw;border-radius:0 .4cqw 0 0;background:linear-gradient(270deg,#b48d63,#a8835c 50%,#7f6042);box-shadow:-.3cqw 0 .6cqw rgba(0,0,0,.18)}
.fx333 .dk-floor{position:absolute;left:23cqw;width:54cqw;top:52cqw;bottom:0;z-index:75;background:var(--cream)}
.fx333 .dk-front{position:absolute;left:23cqw;width:54cqw;top:46cqw;height:9cqw;z-index:80;border-radius:.9cqw .9cqw 1.6cqw 1.6cqw;
  background:repeating-linear-gradient(91deg,rgba(110,70,30,.08) 0 1px,transparent 1px 6px),repeating-linear-gradient(88deg,rgba(255,255,255,.05) 0 2px,transparent 2px 17px),linear-gradient(180deg,#d6b48b,#b98f62);
  box-shadow:0 2.2cqw 3cqw -1.6cqw rgba(0,0,0,.5),0 -2px 0 rgba(0,0,0,.06),inset 0 1px 0 rgba(255,255,255,.35),inset 0 -.4cqw 0 rgba(0,0,0,.14)}
.fx333 .dk-front .in{position:absolute;inset:.9cqw;border-radius:.7cqw;box-shadow:inset 0 1px 2px rgba(0,0,0,.24),0 1px 0 rgba(255,255,255,.28);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:.8cqw}
.fx333 .dk-pl{position:relative;padding:.4cqw 2cqw;border-radius:.6cqw;background:linear-gradient(180deg,#f3dc9a,#c9a24c 55%,#9c7a2e);box-shadow:0 .2cqw .3cqw rgba(0,0,0,.32),inset 0 1px 0 rgba(255,255,255,.6)}
.fx333 .dk-pl::before,.fx333 .dk-pl::after{content:"";position:absolute;top:50%;margin-top:-.3cqw;width:.6cqw;height:.6cqw;border-radius:50%;background:radial-gradient(circle at 35% 35%,#fff3c4,#8a6a24);box-shadow:0 1px 1px rgba(0,0,0,.35)}
.fx333 .dk-pl::before{left:.7cqw}
.fx333 .dk-pl::after{right:.7cqw}
.fx333 .dk-pp{min-width:12cqw;padding:.4cqw 1.6cqw;border-radius:.3cqw;background:#f8f3e7;color:#2a241e;box-shadow:inset 0 1px 2px rgba(0,0,0,.25);display:flex;flex-direction:column;align-items:center;gap:.15cqw;line-height:1.2}
.fx333 .dk-pp b{font-size:1.2cqw;font-weight:600;letter-spacing:.08em}
.fx333 .dk-pp small{font-size:.8cqw;letter-spacing:.16em;text-transform:uppercase;opacity:.7}
.fx333 .dk-hd{width:13cqw;height:1.5cqw;border-radius:99px;background:linear-gradient(180deg,#f3dc9a,#b8913e 60%,#8a6a24);box-shadow:0 .25cqw .3cqw rgba(0,0,0,.3),inset 0 1px 0 rgba(255,255,255,.5)}
.fx333 .dk-c{position:absolute;left:27cqw;top:0;width:46cqw;height:18cqw;will-change:transform;cursor:pointer;opacity:0}
.fx333 .dk-c.up{cursor:grab;touch-action:pan-x}
.fx333 .dk-c.grab{cursor:grabbing}
.fx333 .dk-b{position:relative;height:100%;box-sizing:border-box;padding:1.2cqw 2cqw 1.4cqw;display:flex;flex-direction:column;border-radius:1.6cqw;background:var(--bg);color:var(--fg);box-shadow:0 -.4cqw 1.4cqw rgba(0,0,0,.1);transition:box-shadow .45s ease;user-select:none;-webkit-user-select:none;text-align:left}
.fx333 .dk-c.up .dk-b{box-shadow:0 2.6cqw 5cqw rgba(0,0,0,.18)}
.fx333 .c0 .dk-b{border-top-left-radius:0}
.fx333 .c2 .dk-b{border-top-right-radius:0}
.fx333 .dk-tab{position:absolute;top:-3cqw;height:3cqw;width:32%;box-sizing:border-box;padding:0 1.2cqw;display:flex;align-items:center;justify-content:space-between;gap:.8cqw;border-radius:1.1cqw 1.1cqw 0 0;background:var(--bg);font-size:1.3cqw;font-weight:600;white-space:nowrap;overflow:hidden}
.fx333 .c0 .dk-tab{left:0}
.fx333 .c1 .dk-tab{left:34%}
.fx333 .c2 .dk-tab{left:68%}
.fx333 .dk-tab small{font-size:1.05cqw;font-weight:500;opacity:.7}
.fx333 .dk-top{display:flex;justify-content:space-between;align-items:center;gap:1.2cqw;font-size:1.05cqw;letter-spacing:.02em;white-space:nowrap}
.fx333 .dk-top>span:first-child{opacity:.72;overflow:hidden;text-overflow:ellipsis}
.fx333 .dk-st{font-size:1.25cqw;letter-spacing:.1em}
.fx333 .dk-st i{font-style:normal;opacity:.25}
.fx333 .dk-q{margin:1cqw 0 0;flex:1;min-height:0;overflow:hidden;font-size:1.6cqw;line-height:1.5}
.fx333 .dk-q mark{background:var(--mk);color:inherit;border-radius:.25em;padding:0 .2em;-webkit-box-decoration-break:clone;box-decoration-break:clone}
.fx333 .dk-hr{flex-shrink:0;height:1px;background:currentColor;opacity:.45;margin:1cqw 0 1.1cqw}
.fx333 .dk-ft{flex-shrink:0;display:flex;align-items:center;gap:1.2cqw;line-height:1.3}
.fx333 .dk-av{width:3.2cqw;height:3.2cqw;flex-shrink:0;border-radius:50%;display:grid;place-items:center;font-size:1.4cqw;font-weight:700;background:var(--fg);color:var(--bg)}
.fx333 .dk-ft b{display:block;font-size:1.35cqw}
.fx333 .dk-ft i{display:block;font-style:normal;font-size:1.2cqw;opacity:.72}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #333
