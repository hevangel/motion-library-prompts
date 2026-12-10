# 212 · Focus Carousel — 焦點卡片輪播

The middle card is large and sharp, the sides smaller and faded, switching left and right

- Component: Card & group (`card`)
- Timing: Switch, Idle loop
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 輪播 carousel slider 焦點 中間放大 coverflow 作品 輪播圖 卡片 群組
- Tag: CSS transition
- Example text: "BRAND WEB ILLUSTRATION PACKAGING PHOTO" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Focus Carousel" motion effect: Cards arranged horizontally in a carousel: the current card is centered, largest and fully clear; the neighbors on either side shrink to about 82% and turn semi-transparent, and those farther out are smaller and fainter still. On switching, all cards glide together to their new positions and sizes (about 0.6 s, ease-in-out); left/right arrows and dot indicators sit below (the current dot elongated). It can autoplay, and clicking a side card switches straight to it. (CSS: set each card's translateX, scale, opacity and z-index from its distance to the current index, with transitions; beyond the range use the nearest looping direction)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx212">`, preview text "BRAND WEB ILLUSTRATION PACKAGING PHOTO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Focus Carousel".

### JavaScript — `FX[212]` from `site/fx.js`

```js
212(s,x,card){const ws=words(x);const w=el('div','kd-car');const cs=[...Array(5)].map((_,i)=>{const c=el('div','kd-cc');c.style.background=`linear-gradient(150deg,${GC[i%5]},${GC[(i+2)%5]})`;c.innerHTML='<small>0'+(i+1)+'</small><b></b>';c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});
  const nav=el('div','kd-nav');nav.innerHTML=TL('<button aria-label="上一張">‹</button><span></span><button aria-label="下一張">›</button>','<button aria-label="Previous">‹</button><span></span><button aria-label="Next">›</button>');const dots=nav.querySelector('span');cs.forEach(()=>dots.append(el('i')));s.append(w,nav);let cur=0,real=0;
  const lay=()=>cs.forEach((c,i)=>{let o=i-cur;if(o>2)o-=5;if(o<-2)o+=5;c.style.transform=`translateX(${o*58}%) scale(${1-Math.abs(o)*.18})`;c.style.zIndex=10-Math.abs(o);c.style.opacity=Math.abs(o)>1?.25:Math.abs(o)?.6:1;dots.children[i].classList.toggle('on',i===cur)});
  const go=d=>{cur=(cur+d+5)%5;lay()};const [pv,nx]=nav.querySelectorAll('button');pv.onclick=()=>{real=Date.now();go(-1)};nx.onclick=()=>{real=Date.now();go(1)};cs.forEach((c,i)=>c.onclick=()=>{real=Date.now();cur=i;lay()});lay();
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000)go(1)},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx212` rules from `site/fx.css`

_No dedicated `.fx212` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #212
