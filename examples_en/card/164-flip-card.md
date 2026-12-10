# 164 · Flip Card — 卡片 3D 翻面

Hovering a card flips it in 3D to show more info on the back

- Component: Card & group (`card`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 卡片 翻轉 翻面 正反面 3D flip card hover back side hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS 3D
- Example text: "BRAND WEB ILLUSTRATION" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Flip Card" motion effect: A row of portfolio cards with the key visual and title on the front; on mouse enter the card flips 180° in 3D around its vertical axis to the back, which shows a call to action such as “View project →”, with a slight overshoot; on leave it flips back. About 0.7 s. (CSS: perspective on the outer layer, the inner layer transform-style:preserve-3d + transition transform, rotateY(180deg) on hover; both faces backface-visibility:hidden, the back pre-rotated rotateY(180deg))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx164">`, preview text "BRAND WEB ILLUSTRATION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Flip Card".

### JavaScript — `FX[164]` from `site/fx.js`

```js
164(s,x,card){const w=el('div','flp');const ws=words(x);const cs=[0,1,2].map(i=>{const c=el('div','fc2');c.innerHTML='<div class="in"><div class="f"><b></b><small>PROJECT 0'+(i+1)+TL('</small></div><div class="b">查看專案 →</div></div>','</small></div><div class="b">View project →</div></div>');c.querySelector('.f').style.background=`linear-gradient(160deg,${GC[i]},${GC[(i+2)%5]})`;c.querySelector('b').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1400)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx164` rules from `site/fx.css`

_No dedicated `.fx164` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #164
