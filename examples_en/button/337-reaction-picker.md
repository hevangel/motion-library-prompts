# 337 · Reaction Picker — 表情反應選單

Hover the like button and a row of reactions pops up; hovered ones grow with a label, and the picked one flies into the button

- Component: Button (`button`)
- Timing: Hover & click, Switch
- Tech: GSAP
- Uses: UI interaction, App UI
- Style / keywords: 表情 反應 按讚 心情 表情符號 社群 留言 互動 放大 彈出 Reaction Picker Emoji Like Button Social Feedback Hover Magnify Pop
- Tag: Like · Reactions
- Example text: "Like" (stage background: cream)
- Added: 2026-11-23

**AI prompt (site copy format):**

```text
"Reaction Picker" motion effect: A like button under a social post (a pill button with an icon and text). After the cursor rests on it for about 0.25 s, a pill-shaped reaction bar pops up above it, with six reactions (Like, Love, Haha, Wow, Sad, Angry) springing up from below one by one from left to right with a bounce. Hovering a reaction grows it to about 1.6× and lifts it, with its neighbors growing slightly and the others shrinking slightly, like a dock, and a small dark name label appears above it. Clicking a reaction closes the bar while a copy of that reaction flies along an arc into the button's icon spot and shrinks; when it lands the button shows that reaction and its name, the text turns the accent color, and it pops with a spring. Clicking the button directly likes or unlikes; on touch devices tapping the button opens or closes the bar. About 0.35 s after the cursor leaves, the bar fades away. When idle it demos itself: open, slide from the left to a reaction, pick it, then reset after a few seconds. (GSAP: the bar fromTo autoAlpha and scale with back.out; reactions pop in with stagger 0.045 s; in flight, x uses power1.inOut and y back.in to form the arc)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx337">`, preview text "Like". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Reaction Picker".

### JavaScript — `FX[337]` from `site/fx.js`

```js
337(s,x,card){const R=[['👍',TL('讚','Like')],['❤️',TL('大心','Love')],['😆',TL('哈','Haha')],['😮',TL('哇','Wow')],['😢',TL('嗚','Sad')],['😡',TL('怒','Angry')]];
  const w=el('div','rx'),tray=el('div','rx-tr'),b=el('button','rx-b','<span class="rx-ic">👍</span><span class="rx-tx"></span>'),tx=b.querySelector('.rx-tx'),ic=b.querySelector('.rx-ic');tx.textContent=x;
  const E=R.map(([e,n])=>{const c=el('span','rx-e','<i class="rx-lb"></i><span class="rx-em"></span>');c.querySelector('.rx-lb').textContent=n;c.querySelector('.rx-em').textContent=e;tray.append(c);return c});
  w.append(tray,b);s.append(w);const ems=E.map(c=>c.querySelector('.rx-em')),lbs=E.map(c=>c.querySelector('.rx-lb'));
  gsap.set(tray,{autoAlpha:0});
  let open=false,pick=-1,hov=-1,ct=null,demoTl=null,act=-1e9,next=performance.now()/1000+1;
  const now=()=>performance.now();
  const show=()=>{if(open)return;open=true;gsap.fromTo(tray,{autoAlpha:0,y:'1.5cqw',scale:.7},{autoAlpha:1,y:0,scale:1,duration:.35,ease:'back.out(2)',overwrite:true});
    gsap.fromTo(ems,{y:'3cqw',scale:0},{y:0,scale:1,duration:.45,stagger:.045,delay:.05,ease:'back.out(2.4)',overwrite:true})};
  const mag=i=>{hov=i;ems.forEach((e,j)=>gsap.to(e,{scale:i<0?1:j===i?1.6:Math.abs(j-i)===1?1.12:.92,y:j===i?'-1.4cqw':0,duration:.25,ease:'power3.out',overwrite:'auto'}));lbs.forEach((l,j)=>l.classList.toggle('on',j===i))};
  const hide=()=>{if(!open)return;open=false;mag(-1);gsap.to(tray,{autoAlpha:0,y:'1cqw',scale:.85,duration:.2,ease:'power2.in',overwrite:true})};
  const setIc=i=>{pick=i;ic.textContent=i<0?'👍':R[i][0];tx.textContent=i<0?x:R[i][1];b.classList.toggle('on',i>=0);gsap.fromTo(b,{scale:1.14},{scale:1,duration:.6,ease:'elastic.out(1,.45)'})};
  // 選中的表情複製一份，從表情列沿弧線飛進按鈕的圖示位置
  const choose=i=>{const sr=s.getBoundingClientRect(),a=ems[i].getBoundingClientRect(),c=ic.getBoundingClientRect(),f=el('span','rx-fly');f.textContent=R[i][0];
    f.style.left=a.left+a.width/2-sr.left+'px';f.style.top=a.top+a.height/2-sr.top+'px';f.style.fontSize=getComputedStyle(ems[i]).fontSize;s.append(f);
    const dx=c.left+c.width/2-(a.left+a.width/2),dy=c.top+c.height/2-(a.top+a.height/2);gsap.set(f,{xPercent:-50,yPercent:-50,scale:1.6});
    gsap.to(f,{x:dx,duration:.5,ease:'power1.inOut'});gsap.to(f,{y:dy,duration:.5,ease:'back.in(1.7)'});gsap.to(f,{scale:.62,duration:.5,onComplete:()=>{f.remove();setIc(i)}});hide()};
  const stopDemo=()=>{if(demoTl){demoTl.kill();demoTl=null}};
  w.addEventListener('pointerenter',e=>{act=now();stopDemo();clearTimeout(ct);if(e.pointerType!=='touch')ct=setTimeout(show,250)});
  w.addEventListener('pointerleave',()=>{clearTimeout(ct);ct=setTimeout(hide,350)});
  E.forEach((c,i)=>{c.addEventListener('pointerenter',()=>{act=now();mag(i)});c.addEventListener('pointerleave',()=>{if(hov===i)mag(-1)});
    c.addEventListener('click',e=>{e.stopPropagation();act=now();stopDemo();choose(i)})});
  // 滑鼠點按鈕＝按讚／取消；觸控點按鈕＝打開或收起表情列
  b.addEventListener('click',e=>{act=now();stopDemo();clearTimeout(ct);if(e.pointerType==='touch'){open?hide():show();return}hide();setIc(pick>=0?-1:0)});
  card._kill.push(()=>{clearTimeout(ct);stopDemo()});
  ticks.set(card,t=>{if(demoTl||now()-act<3500||t<next)return;const k=1+Math.floor(Math.random()*5);
    demoTl=gsap.timeline({onComplete:()=>{demoTl=null;next=now()/1000+2.4}}).call(show);
    for(let j=0;j<=k;j++)demoTl.call(()=>mag(j),null,.6+j*.22);
    demoTl.call(()=>choose(k),null,.6+k*.22+.5).call(()=>setIc(-1),null,.6+k*.22+3.2)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx337` rules from `site/fx.css`

```css
.fx337 .rx{position:relative;margin-top:14cqw;display:grid;justify-items:center}
.fx337 .rx-tr{position:absolute;bottom:calc(100% + 1.4cqw);left:50%;margin-left:-20.5cqw;width:41cqw;box-sizing:border-box;display:flex;justify-content:space-between;padding:.9cqw 1.2cqw;border-radius:99px;
  background:#fff;box-shadow:0 1cqw 3cqw rgba(0,0,0,.16),0 0 0 1px rgba(0,0,0,.04);transform-origin:30% 100%}
.fx337 .rx-e{position:relative;width:6cqw;height:5.6cqw;display:grid;place-items:center;cursor:pointer}
.fx337 .rx-em,.fx337 .rx-ic,.fx337 .rx-fly{font-family:"Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif;line-height:1}
.fx337 .rx-em{display:block;font-size:4.4cqw;transform-origin:50% 90%}
.fx337 .rx-lb{position:absolute;bottom:calc(100% + 4.4cqw);left:50%;transform:translate(-50%,.6cqw);white-space:nowrap;font-style:normal;font-size:1.3cqw;font-weight:700;padding:.35cqw 1cqw;border-radius:99px;
  background:rgba(20,20,20,.86);color:#fff;opacity:0;transition:opacity .15s,transform .2s;pointer-events:none}
.fx337 .rx-lb.on{opacity:1;transform:translate(-50%,0)}
.fx337 .rx-b{display:inline-flex;align-items:center;gap:1cqw;padding:1.1cqw 2.6cqw 1.1cqw 2cqw;border:0;border-radius:99px;background:#fff;color:#666;font:inherit;font-size:2.2cqw;font-weight:600;cursor:pointer;
  box-shadow:0 .6cqw 1.8cqw rgba(0,0,0,.12),0 0 0 1px rgba(0,0,0,.05)}
.fx337 .rx-ic{font-size:2.8cqw}
.fx337 .rx-b.on{color:#111}
.fx337 .rx-b.on .rx-tx{color:color-mix(in srgb,var(--a) 80%,#000)}
.fx337 .rx-fly{position:absolute;z-index:30;pointer-events:none}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #337
