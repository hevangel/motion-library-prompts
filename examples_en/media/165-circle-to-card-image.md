# 165 · Circle to Card Image — 圖片圓形展開

Round thumbnails expand into tall rounded cards on hover and show a title

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 圖片 圓形 展開 縮圖 頭像 團隊 image shape expand circle hover hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS hover
- Example text: "DAWN AFTERNOON NIGHT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Circle to Card Image" motion effect: A row of round image thumbnails; when the mouse moves over one, the circle smoothly becomes a taller rounded rectangle (growing downward), the image eases from 1.18× back to normal size to show more of the picture, and a title fades in below; leaving restores the circle. About 0.55 s, ease-out. Good for team members or work categories. (CSS: the frame transitions border-radius 50%→small radius and height together; the inner image transform:scale 1.18→1; the title uses opacity / translateY)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx165">`, preview text "DAWN AFTERNOON NIGHT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Circle to Card Image".

### JavaScript — `FX[165]` from `site/fx.js`

```js
165(s,x,card){const w=el('div','shw');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  const cs=P.map((p,i)=>{const c=el('figure','shp');c.innerHTML=`<div class="im3">${scene(...p)}</div><figcaption></figcaption>`;c.querySelector('figcaption').textContent=ws[i%ws.length];w.append(c);return c});s.append(w);autoHover(w,cs,card,1400)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx165` rules from `site/fx.css`

_No dedicated `.fx165` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #165
