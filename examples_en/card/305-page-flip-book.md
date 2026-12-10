# 305 · Page Flip Book — 翻頁書

Tap a page to flip it left around the spine in 3D, then all pages flip back to the start

- Component: Card & group (`card`)
- Timing: Switch
- Tech: GSAP
- Uses: UI interaction, Headline & hero
- Style / keywords: 翻頁 書本 書頁 雜誌 型錄 電子書 Page Flip Book Magazine Catalog 3D 卡片 群組
- Tag: GSAP 3D
- Example text: "PROLOGUE JOURNEY MEETING EPILOGUE" (stage background: dark)
- Added: 2026-10-20

**AI prompt (site copy format):**

```text
"Page Flip Book" motion effect: Like a book: a stack of pages on the right, each with an image and page number on the front; tapping flips the top page left around the spine on the left in 3D space (about 0.9 s, ease-in-out), showing the page's angle halfway through and its back once turned; after flipping through every page, all pages quickly flip back to the first one in turn. (CSS 3D: each page transform-origin:left, transform-style:preserve-3d, both faces backface-visibility:hidden with the back rotateY(180deg); GSAP tweens rotationY 0 → −180, adjusting z-index while flipping so turned pages stack on top)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx305">`, preview text "PROLOGUE JOURNEY MEETING EPILOGUE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Page Flip Book".

### JavaScript — `FX[305]` from `site/fx.js`

```js
305(s,x,card){const ws=words(x);const bk=el('div','cg-bk');const P=4;bk.innerHTML='<div class="cg-pg base"></div>';const pgs=[];for(let i=P-1;i>=0;i--){const p=el('div','cg-pg');p.innerHTML='<div class="fr">'+mdImg(i)+'<b></b></div><div class="bk">'+mdImg(i+1)+'</div>';p.querySelector('b').textContent=ws[i%ws.length]+'　'+(i+1)+' / '+P;p.style.zIndex=P-i;bk.append(p);pgs.unshift(p)}s.append(bk);let k=0,real=0,busy=false;
  bk.querySelector('.base').innerHTML=mdImg(P)+'<b>THE END</b>';
  const next=()=>{if(busy)return;busy=true;if(k<P){const p=pgs[k++];gsap.to(p,{rotationY:-180,duration:.9,ease:'power2.inOut',onStart:()=>{p.style.zIndex=10+k},onComplete:()=>busy=false})}else{gsap.to(pgs.slice().reverse(),{rotationY:0,duration:.6,stagger:.1,ease:'power2.inOut',onComplete:()=>{pgs.forEach((p,i)=>p.style.zIndex=P-i);k=0;busy=false}})}};
  bk.onclick=()=>{real=Date.now();next()};card._timers.push(setInterval(()=>{if(Date.now()-real>5000)next()},1700))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx305` rules from `site/fx.css`

_No dedicated `.fx305` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #305
