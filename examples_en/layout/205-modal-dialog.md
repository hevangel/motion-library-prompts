# 205 · Modal Dialog — 彈出視窗

The background blurs and dims as a dialog springs up from slightly smaller and lower

- Component: Layout & page (`layout`)
- Timing: Enter, Exit
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 彈窗 對話框 視窗 確認 modal dialog popup 背景模糊 Overlay 版面 頁面 網頁結構
- Tag: CSS transition
- Example text: "SEND IT NOW?" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Modal Dialog" motion effect: After a button is clicked, a semi-transparent overlay with a slight blur covers the background (fading in over about 0.35 s), and a dialog springs up from 90% size and slightly below center to the middle with a slight overshoot, containing a title, a description and Cancel / Confirm buttons; clicking the overlay or either button fades and shrinks the dialog away and fades the overlay out. (CSS: toggle an open class; overlay opacity + backdrop-filter:blur; the dialog transform:translate(-50%,-40%) scale(.9) → translate(-50%,-50%) scale(1), transition cubic-bezier(.3,1.4,.5,1); remember focus handling and closing with Esc)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx205">`, preview text "SEND IT NOW?". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Modal Dialog".

### JavaScript — `FX[205]` from `site/fx.js`

```js
205(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend',TL('<div class="ly-pg"><b>商品頁</b><i class="ly-bl"></i><i class="ly-bl s"></i><button class="ly-ob">開啟視窗</button></div><div class="ly-bd"></div><div class="ly-md"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-mb"><span>取消</span><span class="p">確定</span></div></div>','<div class="ly-pg"><b>Product</b><i class="ly-bl"></i><i class="ly-bl s"></i><button class="ly-ob">Open dialog</button></div><div class="ly-bd"></div><div class="ly-md"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-mb"><span>Cancel</span><span class="p">Confirm</span></div></div>'));f.querySelector('.ly-md b').textContent=x;
  let real=0;const ob=f.querySelector('.ly-ob');const tog=()=>f.classList.toggle('ly-open');ob.onclick=()=>{real=Date.now();tog()};f.querySelector('.ly-bd').onclick=()=>{real=Date.now();f.classList.remove('ly-open')};f.querySelectorAll('.ly-mb span').forEach(e=>e.onclick=()=>{real=Date.now();f.classList.remove('ly-open')});
  card._timers.push(setInterval(()=>{if(Date.now()-real>4000){if(!f.classList.contains('ly-open')){ob.classList.add('pr');setTimeout(()=>ob.classList.remove('pr'),160)}tog()}},1800))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx205` rules from `site/fx.css`

_No dedicated `.fx205` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #205
