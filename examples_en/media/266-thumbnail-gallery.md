# 266 · Thumbnail Gallery — 縮圖列相簿

Tap a thumbnail and the big image pushes in from the side and settles, the indicator sliding to it

- Component: Image & media (`media`)
- Timing: Switch, Idle loop
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 相簿 縮圖 大圖 商品圖 輪播 Gallery Thumbnails Slider Product Images Carousel 圖片 媒體
- Tag: GSAP
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Thumbnail Gallery" motion effect: A product gallery: a large image on top and a row of thumbnails below; tapping a thumbnail pushes the new large image in from the matching direction (from the right when going forward, the left when going back) while the old one moves out slightly the other way, and the new image eases from 1.25× back to normal size for depth; the current thumbnail becomes fully opaque and the others semi-transparent, and an indicator bar below slides to line up with it; it can also autoplay. (GSAP: new image fromTo xPercent ±100 → 0, old image to xPercent ∓30, power3.inOut 0.6 s; the indicator uses CSS transform and width transitions)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx266">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Thumbnail Gallery".

### JavaScript — `FX[266]` from `site/fx.js`

```js
266(s,x,card){const w=el('div','md-gl');w.innerHTML='<div class="md-gm"></div><div class="md-gs"><i class="md-gi"></i></div>';const gm=w.querySelector('.md-gm'),gs=w.querySelector('.md-gs'),gi=w.querySelector('.md-gi');
  const big=[0,1,2,3].map(i=>{const d=el('div','md-gb');d.innerHTML=mdImg(i);gm.append(d);return d});const th=[0,1,2,3].map(i=>{const b=el('button','md-gt');b.setAttribute('aria-label',TL('第 ','Image ')+(i+1)+TL(' 張',''));b.innerHTML=mdImg(i);b.onclick=()=>{real=Date.now();go(i)};gs.append(b);return b});s.append(w);let cur=-1,real=0;
  const go=i=>{if(i===cur)return;const dir=i>cur?1:-1;big.forEach((d,j)=>{d.style.zIndex=j===i?2:j===cur?1:0});if(cur>=0)gsap.to(big[cur],{xPercent:-30*dir,duration:.6,ease:'power3.inOut'});gsap.fromTo(big[i],{xPercent:100*dir,scale:1},{xPercent:0,duration:.6,ease:'power3.inOut'});gsap.fromTo(big[i].firstChild,{scale:1.25},{scale:1,duration:.9,ease:'power2.out'});
    cur=i;th.forEach((b,j)=>b.classList.toggle('on',j===i));gi.style.transform=`translateX(${th[i].offsetLeft}px)`;gi.style.width=th[i].offsetWidth+'px'};requestAnimationFrame(()=>{go(0)});
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go((cur+1)%4)},2000))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx266` rules from `site/fx.css`

_No dedicated `.fx266` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #266
