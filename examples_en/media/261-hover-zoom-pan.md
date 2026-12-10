# 261 · Hover Zoom & Pan — 滑過放大檢視

Hovering zooms the image 2× with the zoom point following the cursor, for product details

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 放大 檢視 細節 商品圖 電商 跟隨游標 平移 Zoom Pan Hover Product Detail Ecommerce 圖片 媒體
- Tag: transform-origin
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Hover Zoom & Pan" motion effect: A large product image: when the mouse enters, the image smoothly zooms to about 2.2× inside its frame, and the zoom center follows the cursor, so moving to the top left shows top-left detail and moving to the bottom right shows bottom-right detail; leaving shrinks it back. A small “Hover for details” hint at the bottom right fades out while zoomed. (JS + CSS: on mousemove set transform-origin to the cursor's percentage position in the image, scale(2.2) on container :hover with a 0.5 s transition; container overflow:hidden, cursor:zoom-in)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx261">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover Zoom & Pan".

### JavaScript — `FX[261]` from `site/fx.js`

```js
261(s,x,card){const f=el('div','md-zp');f.innerHTML=mdImg(1)+TL('<span class="md-zh">滑過看細節</span>','<span class="md-zh">Hover for details</span>');s.append(f);const im=f.querySelector('.md-im');let on=false;
  f.addEventListener('pointerenter',()=>on=true);f.addEventListener('pointerleave',()=>{on=false;f.classList.remove('on')});
  vpointer(f,card,(px,py)=>{const W=f.offsetWidth,H=f.offsetHeight;f.classList.add('on');im.style.transformOrigin=`${px/W*100}% ${py/H*100}%`},(t,W,H)=>{const k=Math.sin(t*.5);if(k<-.6)f.classList.remove('on');return[W*(.5+.4*Math.sin(t*1.1)),H*(.5+.35*Math.cos(t*.8))]})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx261` rules from `site/fx.css`

_No dedicated `.fx261` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #261
