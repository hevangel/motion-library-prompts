# 268 · Photo Stack Shuffle — 拍立得洗牌

A slightly messy stack of instant photos; tap to pull the top one out and tuck it at the bottom

- Component: Image & media (`media`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Headline & hero
- Style / keywords: 拍立得 照片 堆疊 洗牌 相簿 Polaroid Photo Stack Shuffle Deck 圖片 媒體
- Tag: GSAP timeline
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Photo Stack Shuffle" motion effect: A stack of instant-photo-style pictures (wide borders all around, a small caption on the wider bottom edge), each tilted at a slightly different angle; tapping pulls the top photo out to the right with a rotation, then returns it to the bottom of the stack while the others shift position and angle to fill in, like shuffling, and you can keep tapping. (GSAP timeline: top photo x +120%, rotation 18 → change z-index to send it to the bottom → back to the stack position; each photo gets a rotation and small x/y offsets by its stack order)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx268">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Photo Stack Shuffle".

### JavaScript — `FX[268]` from `site/fx.js`

```js
268(s,x,card){const w=el('div','md-pd');const ps=[0,1,2,3].map(i=>{const d=el('div','md-pp');d.innerHTML=mdImg(i)+'<small></small>';d.querySelector('small').textContent=[TL('夏日','Summer'),TL('旅行','Travel'),TL('夜晚','Night'),TL('午後','Afternoon')][i];d.style.setProperty('--r',(i-1.5)*5+'deg');w.append(d);return d});s.append(w);let order=[...ps],busy=false,real=0;
  const lay=()=>order.forEach((d,k)=>{d.style.zIndex=k;gsap.to(d,{rotation:(k-1.5)*5+(k===3?0:0),x:(k-1.5)*3,y:-k*2,duration:.4,ease:'power2.out'})});lay();
  const shuffle=()=>{if(busy)return;busy=true;const t=order[3];gsap.timeline({onComplete:()=>{busy=false}}).to(t,{x:'+=120%',rotation:18,duration:.35,ease:'power2.in'}).add(()=>{order=[t,...order.slice(0,3)];lay()}).to(t,{x:-4.5,duration:.4,ease:'power3.out'})};
  w.onclick=()=>{real=Date.now();shuffle()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)shuffle()},2200))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx268` rules from `site/fx.css`

_No dedicated `.fx268` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #268
