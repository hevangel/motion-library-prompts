# 259 · Click Confetti Pop — 點擊噴出小物

Click anywhere to burst hearts, stars and more from that spot, then they fall

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: GSAP
- Uses: Emphasis, UI interaction
- Style / keywords: 點擊 噴出 愛心 星星 彩紙 回饋 可愛 Click Burst Hearts Confetti Pop Particles 游標 滑鼠
- Tag: GSAP keyframes
- Example text: "Click!" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Click Confetti Pop" motion effect: Clicking anywhere in the area bursts about 7 small shapes (hearts, stars, little flowers) from the click point, each flying out in an upward fan with random size and angle, then falling and fading after reaching its peak, while a thin ring expands and vanishes at the click point. Good for cute websites or like feedback. (GSAP: each shape fromTo from the click point at scale 0, keyframes flying out to a random angle and distance with power3.out, then down with opacity 0; remove the elements when done)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx259">`, preview text "Click!". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Click Confetti Pop".

### JavaScript — `FX[259]` from `site/fx.js`

```js
259(s,x,card){const l=el('div','abs gl cr-ck');const t=T(x,Math.min(12,52/chars(x).length));l.append(t,el('div','cr-hint',TL('點一下試試','Tap to try')));s.append(l);const E=['❤','✦','★','✿','♥'];let real=0;
  const pop=(px,py)=>{for(let i=0;i<7;i++){const p=el('span','cr-pp');p.textContent=E[i%E.length];p.style.color=i%2?'var(--a)':GC[i%5];l.append(p);const a=rnd(-Math.PI*.95,-Math.PI*.05),d=rnd(30,70);
    gsap.fromTo(p,{x:px,y:py,xPercent:-50,yPercent:-50,scale:0,rotation:rnd(-40,40)},{keyframes:[{x:px+Math.cos(a)*d,y:py+Math.sin(a)*d,scale:rnd(.8,1.3),duration:.45,ease:'power3.out'},{y:`+=${rnd(20,40)}`,opacity:0,duration:.6,ease:'power1.in'}],onComplete:()=>p.remove()})}
    const r=el('i','cr-cr');r.style.transform=`translate(${px}px,${py}px)`;l.append(r);r.addEventListener('animationend',()=>r.remove())};
  l.addEventListener('pointerdown',e=>{real=Date.now();const q=l.getBoundingClientRect();pop(e.clientX-q.left,e.clientY-q.top)});
  card._timers.push(setInterval(()=>{if(Date.now()-real<5000)return;pop(rnd(.2,.8)*l.offsetWidth,rnd(.3,.75)*l.offsetHeight)},1300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx259` rules from `site/fx.css`

_No dedicated `.fx259` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #259
