# 112 · Hover Lift Card — 卡片浮起

On hover the card lifts, the shadow deepens and the thumbnail zooms

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 卡片 hover 浮起 陰影 縮圖 放大 Hover Lift Card Shadow Zoom 作品集 商品
- Tag: CSS hover
- Example text: "BRAND WEB ILLUSTRATION" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Hover Lift Card" motion effect: A row of portfolio cards (thumbnail on top, title and a text line below). When the mouse moves over a card, it lifts slightly with a deeper, larger shadow, and the thumbnail slowly zooms to about 1.15× inside its frame (the frame stays, the image is cropped); on leaving it smoothly returns. About 0.45–0.6 s, ease-out. (CSS: cards transition transform and box-shadow, translateY(-8px) on :hover; thumbnail frame overflow:hidden, inner image transform:scale(1.14))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx112">`, preview text "BRAND WEB ILLUSTRATION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover Lift Card".

### JavaScript — `FX[112]` from `site/fx.js`

```js
112(s,x,card){const w=el('div','lift');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','lc');c.innerHTML='<div class="im"><i></i></div><b></b><span></span>';c.querySelector('b').textContent=ws[i%ws.length];c.querySelector('.im i').style.background=`linear-gradient(135deg,${GC[i]},${GC[(i+1)%5]})`;w.append(c);return c});s.append(w);
  let k=0,real=false;w.addEventListener('pointerenter',()=>{real=true;cs.forEach(c=>c.classList.remove('hv'))});w.addEventListener('pointerleave',()=>real=false);
  card._timers.push(setInterval(()=>{if(real)return;cs.forEach((c,i)=>c.classList.toggle('hv',i===k%3));k++},1300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx112` rules from `site/fx.css`

_No dedicated `.fx112` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #112
