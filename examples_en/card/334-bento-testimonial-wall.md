# 334 · Bento Testimonial Wall — Bento 評價牆

Testimonial cards in a bento layout morph to new positions on each page, with highlighted quotes and counting numbers

- Component: Card & group (`card`)
- Timing: Switch, Idle loop, Hover & click
- Tech: GSAP
- Uses: UI interaction, Emphasis, Numbers & data
- Style / keywords: Bento 便當盒 評價 推薦 見證 客戶回饋 社會證明 輪播 換頁 變形 螢光筆 數字 Testimonial Review Social Proof Bento Grid Carousel Layout Morph Highlight Counter
- Tag: Layout morph
- Example text: "WHAT CLIENTS SAY" (stage background: cream)
- Added: 2026-11-12
- Source: [Framer Marketplace](https://www.framer.com/marketplace/components/)

**AI prompt (site copy format):**

```text
"Bento Testimonial Wall" motion effect: A testimonials section: at the top left a small label and title; at the top right a row of overlapping small avatars, an average score (counting from 0 to 4.9), stars and the total number of reviews. Below, five bento cards of different sizes: quote cards (avatar, name with a verified check, stars, quote, attribution), stat cards (a big number counting from 0 to its target, with a caption) and photo cards (full-bleed photo, darkened by a gradient at the bottom, text over the photo). Each card's quote has a key sentence that gets swept by a highlighter from left to right when it appears. Every few seconds it pages automatically: all card content fades out upward in turn, then the five cards morph and move together into a new bento layout (e.g. two on top and three below → one tall card on the left and four on the right), changing background colors too; the new content fades up in turn and the key sentences are highlighted again. At the bottom, a page number, elongating indicator dots and left/right arrows allow manual switching; hovering a card lifts it slightly with a soft glow following the cursor, and the autoplay pauses while the cursor is over the section. (GSAP: cards absolutely positioned, tweening left / top / width / height in percentages for the layout morph, slightly staggered; the highlighter is a linear-gradient background on mark, backgroundSize 0% → 100%; numbers via an object tween writing onUpdate)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx334">`, preview text "WHAT CLIENTS SAY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Bento Testimonial Wall".

### JavaScript — `FX[334]` from `site/fx.js`

```js
334(s,x,card){s.classList.add('fx334');
  const L=[[[0,0,57,47],[58.6,0,41.4,47],[0,50.5,32.6,49.5],[34.2,50.5,32,49.5],[67.8,50.5,32.2,49.5]],
           [[0,0,31.5,100],[33.1,0,33.5,47],[68.2,0,31.8,47],[33.1,50.5,40.4,49.5],[75.1,50.5,24.9,49.5]]];
  const P=[[{t:'acc',n:TL('小林','Kobe'),r:TL('品牌設計','Brand design'),q:TL('一個下午就上手，<mark>比預期快了一個月</mark>。','Up and running in an afternoon, <mark>a month ahead of plan</mark>.')},
            {t:'cream',k:'num',v:3.4,d:1,suf:'×',lab:TL('交付速度','Delivery speed'),q:TL('報告從一天，<mark>變成一杯咖啡的時間</mark>。','Reports went from a day <mark>to a coffee break</mark>.')},
            {t:'pink',n:TL('阿哲','Jay'),r:TL('設計審查','Design review'),q:TL('像團隊裡多了<mark>一位資深設計師</mark>。','Like adding <mark>a senior designer</mark> to the team.')},
            {t:'photo',n:'Sofia',r:TL('營運主管','Ops Lead'),q:TL('回覆<mark>只要幾分鐘</mark>，不是幾天。','Replies in <mark>minutes</mark>, not days.'),tag:TL('優先支援','Priority support')},
            {t:'green',n:'Marcus',r:TL('團隊協作','Teamwork'),q:TL('交接清楚，<mark>說好哪天上線就哪天</mark>。','Clean handoffs, and <mark>launches land on the day promised</mark>.')}],
           [{t:'photo',n:'Priya',r:TL('工程經理','Engineering Manager'),q:TL('整個搬遷<mark>零失誤</mark>，順到不像真的。','The whole migration had <mark>zero errors</mark>, almost too smooth.'),tag:TL('案例分享','Case study')},
            {t:'cream',k:'num',v:-38,d:0,suf:'%',lab:TL('重工次數','Rework'),q:TL('<mark>改稿少了一大半</mark>。','<mark>Less than half the revisions</mark>.')},
            {t:'green',n:'Noah',r:TL('自動化','Automation'),q:TL('<mark>又快又美</mark>，全辦公室都在用。','<mark>Fast and beautiful</mark>; the whole office uses it.')},
            {t:'acc',n:'Chloe',r:TL('新創顧問','Startup Advisor'),q:TL('我會推薦給<mark>每一位創業朋友</mark>。','I recommend it to <mark>every founder I know</mark>.')},
            {t:'pink',n:'Hana',r:TL('客戶入口','Client portal'),q:TL('每個細節都<mark>被認真對待</mark>。','Every detail was <mark>taken seriously</mark>.')}]];
  const TH={acc:['var(--a)','#111'],cream:['#fbf7ef','#111'],pink:['#f2cde0','#111'],green:['#2f5b45','#fff'],photo:['#16171c','#fff']};
  const head=el('div','bt-hd',TL('<div><span class="bt-chip">● 客戶回饋</span><h3></h3></div><div class="bt-rt"><span class="bt-av"><i></i><i></i><i></i><i></i></span><b>0.0</b><span><em>★★★★★</em><small>共 128 則評價</small></span></div>','<div><span class="bt-chip">● Client feedback</span><h3></h3></div><div class="bt-rt"><span class="bt-av"><i></i><i></i><i></i><i></i></span><b>0.0</b><span><em>★★★★★</em><small>128 reviews</small></span></div>'));
  head.querySelector('h3').textContent=x;const grid=el('div','bt-g'),foot=el('div','bt-ft',TL('<span class="bt-pg">01 / 02</span><span class="bt-dots"><i class="on"></i><i></i></span><span class="bt-nav"><button aria-label="上一頁">‹</button><button aria-label="下一頁">›</button></span>','<span class="bt-pg">01 / 02</span><span class="bt-dots"><i class="on"></i><i></i></span><span class="bt-nav"><button aria-label="Previous page">‹</button><button aria-label="Next page">›</button></span>'));
  s.append(head,grid,foot);
  const C=L[0].map(()=>{const c=el('div','bt-c','<i class="bt-ph"></i><i class="bt-spot"></i><div class="bt-in"></div>');grid.append(c);return c});
  const html=d=>d.k==='num'?`<span class="bt-tag">${TL('數據','Data')}</span><b class="bt-num">0</b><small class="bt-lab">${d.lab}</small><p>${d.q}</p>`
    :`${d.tag?`<span class="bt-tag">${d.tag}</span>`:''}<div class="bt-who"><i class="bt-a">${d.n[0]}</i><span><b>${d.n} <em>✓</em></b><small>★★★★★</small></span></div><p>“${d.q}”</p><small class="bt-meta">${d.n} ・ ${d.r}</small>`;
  const setRect=(c,r,th,dur)=>gsap.to(c,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%',backgroundColor:TH[th][0],color:TH[th][1],duration:dur,ease:'power3.inOut'});
  const reveal=(i)=>{const ins=C.map(c=>c.querySelector('.bt-in'));gsap.fromTo(ins,{opacity:0,y:'1cqw'},{opacity:1,y:0,duration:.45,stagger:.06,ease:'power2.out'});
    gsap.fromTo(s.querySelectorAll('.bt-g mark'),{backgroundSize:'0% 100%'},{backgroundSize:'100% 100%',duration:.6,stagger:.12,delay:.35,ease:'power2.inOut'});
    P[i].forEach((d,k)=>{if(d.k!=='num')return;const o={v:0},n=C[k].querySelector('.bt-num');gsap.to(o,{v:d.v,duration:1.1,delay:.2,ease:'power2.out',onUpdate:()=>{n.textContent=(o.v<0?'−':'')+Math.abs(o.v).toFixed(d.d)+d.suf}})})};
  const fill=i=>P[i].forEach((d,k)=>{const c=C[k];c.dataset.t=d.t;c.querySelector('.bt-in').innerHTML=html(d);gsap.to(c.querySelector('.bt-ph'),{opacity:d.t==='photo'?1:0,duration:.5})});
  let pg=0,busy=false,hov=false,timer=null;
  const go=i=>{if(busy||i===pg)return;busy=true;const ins=C.map(c=>c.querySelector('.bt-in'));
    gsap.to(ins,{opacity:0,y:'-.8cqw',duration:.25,stagger:.03,ease:'power1.in',onComplete:()=>{pg=i;fill(i);gsap.set(ins,{opacity:0});
      C.forEach((c,k)=>setRect(c,L[i][k],P[i][k].t,.8).delay(k*.04));
      gsap.delayedCall(.55,()=>{reveal(i);busy=false});
      foot.querySelector('.bt-pg').textContent=`0${i+1} / 02`;foot.querySelectorAll('.bt-dots i').forEach((d,k)=>d.classList.toggle('on',k===i))}})};
  const loop=()=>{timer=gsap.delayedCall(4.2,()=>{if(!hov)go(1-pg);loop()})};
  fill(0);C.forEach((c,k)=>{const r=L[0][k];gsap.set(c,{left:r[0]+'%',top:r[1]+'%',width:r[2]+'%',height:r[3]+'%',backgroundColor:TH[P[0][k].t][0],color:TH[P[0][k].t][1]})});
  gsap.from(C,{opacity:0,y:'2cqw',scale:.96,duration:.6,stagger:.07,ease:'power3.out',clearProps:'transform'});reveal(0);
  const rt={v:0},rb=head.querySelector('.bt-rt b');gsap.to(rt,{v:4.9,duration:1.2,ease:'power2.out',onUpdate:()=>rb.textContent=rt.v.toFixed(1)});loop();
  const [pv,nx]=foot.querySelectorAll('button');pv.onclick=()=>go(1-pg);nx.onclick=()=>go(1-pg);
  foot.querySelectorAll('.bt-dots i').forEach((d,k)=>d.onclick=()=>go(k));
  const mv=e=>{hov=true;C.forEach(c=>{const r=c.getBoundingClientRect();c.style.setProperty('--sx',e.clientX-r.left+'px');c.style.setProperty('--sy',e.clientY-r.top+'px')})},lv=()=>{hov=false};
  s.addEventListener('pointermove',mv);s.addEventListener('pointerleave',lv);
  card._kill.push(()=>{s.removeEventListener('pointermove',mv);s.removeEventListener('pointerleave',lv)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx334` rules from `site/fx.css`

```css
.stage.fx334{display:block;place-items:normal}
.fx334 .bt-hd,.fx334 .bt-g,.fx334 .bt-ft{margin-left:3cqw;margin-right:3cqw;font-size:1.5cqw;line-height:1.35}
.fx334 .bt-hd{display:flex;justify-content:space-between;align-items:flex-end;height:8.5cqw;margin-top:5.2cqw}
.fx334 .bt-chip{display:inline-block;font-size:1.15cqw;padding:.25cqw .9cqw;border-radius:99px;background:rgba(0,0,0,.06);box-shadow:inset 0 0 0 .1cqw rgba(0,0,0,.12)}
.fx334 .bt-hd h3{font-size:2.9cqw;font-weight:700;margin-top:.6cqw;white-space:nowrap}
.fx334 .bt-rt{display:flex;align-items:center;gap:.8cqw}
.fx334 .bt-rt>b{font-size:2.4cqw}
.fx334 .bt-rt em{font-style:normal;font-size:1.1cqw;letter-spacing:.1em;display:block}
.fx334 .bt-rt small{font-size:.95cqw;opacity:.6}
.fx334 .bt-av{display:flex}
.fx334 .bt-av i{width:2.6cqw;height:2.6cqw;border-radius:50%;margin-left:-.8cqw;border:.25cqw solid var(--cream);background:var(--a)}
.fx334 .bt-av i:nth-child(2){background:#f2cde0}
.fx334 .bt-av i:nth-child(3){background:#2f5b45}
.fx334 .bt-av i:nth-child(4){background:#16171c}
.fx334 .bt-g{position:relative;height:34.6cqw;margin-top:1.4cqw}
.fx334 .bt-c{position:absolute;border-radius:1.8cqw;overflow:hidden;transition:transform .35s cubic-bezier(.2,.8,.2,1),box-shadow .35s}
.fx334 .bt-c:hover{transform:translateY(-.6cqw);box-shadow:0 1.6cqw 3cqw rgba(0,0,0,.18)}
.fx334 .bt-ph{position:absolute;inset:0;opacity:0;pointer-events:none;background:
  radial-gradient(circle at 70% 25%,color-mix(in srgb,var(--a) 70%,#fff) 0 9%,transparent 22%),
  radial-gradient(ellipse at 40% 75%,color-mix(in srgb,var(--a) 45%,#16171c) 0,transparent 55%),
  linear-gradient(200deg,#3a3d52,#0e0f13 70%)}
.fx334 .bt-ph::after{content:"";position:absolute;inset:0;background:linear-gradient(transparent 30%,rgba(0,0,0,.7))}
.fx334 .bt-spot{position:absolute;inset:0;pointer-events:none;opacity:0;transition:opacity .3s;background:radial-gradient(circle 14cqw at var(--sx,50%) var(--sy,50%),rgba(255,255,255,.28),transparent 70%)}
.fx334 .bt-c:hover .bt-spot{opacity:1}
.fx334 .bt-in{position:absolute;inset:0;padding:1.5cqw 1.6cqw;display:flex;flex-direction:column;gap:.7cqw}
.fx334 [data-t=photo] .bt-in{justify-content:flex-end}
.fx334 .bt-tag{position:absolute;right:1.4cqw;top:1.3cqw;font-size:1cqw;padding:.2cqw .8cqw;border-radius:99px;background:rgba(127,127,127,.18)}
.fx334 [data-t=photo] .bt-tag{left:1.4cqw;right:auto}
.fx334 .bt-who{display:flex;align-items:center;gap:.7cqw}
.fx334 .bt-a{width:2.6cqw;height:2.6cqw;border-radius:50%;display:grid;place-items:center;font-style:normal;font-size:1.2cqw;font-weight:700;background:rgba(127,127,127,.25)}
.fx334 .bt-who b{font-size:1.3cqw;display:block}
.fx334 .bt-who em{font-style:normal;font-size:.9cqw;opacity:.7}
.fx334 .bt-who small{font-size:.9cqw;letter-spacing:.08em}
.fx334 .bt-in p{font-size:1.75cqw;font-weight:500}
.fx334 .bt-meta{margin-top:auto;font-size:1cqw;opacity:.6}
.fx334 [data-t=photo] .bt-meta{margin-top:0}
.fx334 .bt-num{font-size:4.4cqw;font-weight:700;line-height:1;margin-top:.3cqw}
.fx334 .bt-lab{font-size:1.1cqw;opacity:.6;margin-top:-.3cqw}
.fx334 mark{color:inherit;background:linear-gradient(transparent 58%,color-mix(in srgb,var(--a) 75%,transparent) 58%) no-repeat 0 0/0% 100%}
.fx334 [data-t=acc] mark{background-image:linear-gradient(transparent 58%,rgba(255,255,255,.65) 58%)}
.fx334 [data-t=green] mark,.fx334 [data-t=photo] mark{background-image:linear-gradient(transparent 58%,rgba(255,255,255,.28) 58%)}
.fx334 .bt-ft{display:flex;justify-content:space-between;align-items:center;margin-top:1.3cqw;font-size:1.1cqw}
.fx334 .bt-pg{opacity:.6}
.fx334 .bt-dots{display:flex;gap:.5cqw}
.fx334 .bt-dots i{width:.8cqw;height:.8cqw;border-radius:99px;background:rgba(0,0,0,.2);cursor:pointer;transition:width .4s}
.fx334 .bt-dots i.on{width:2.4cqw;background:#111}
.fx334 .bt-nav{display:flex;gap:.5cqw}
.fx334 .bt-nav button{width:2.6cqw;height:2.6cqw;border-radius:50%;border:.1cqw solid rgba(0,0,0,.25);background:#fff;font-size:1.6cqw;line-height:1;cursor:pointer;color:#111}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #334
