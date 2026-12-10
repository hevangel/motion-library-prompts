# 168 · Expanding Panels — 展開式圖片面板

A row of narrow image panels; the hovered one widens and shows a title

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction, Headline & hero
- Style / keywords: 圖片 面板 展開 手風琴 相簿 gallery accordion expanding panels flex hover 懸停 滑鼠移入 滑過 互動
- Tag: CSS flex
- Example text: "FOREST FLOWERS NIGHT SUNSET COAST" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Expanding Panels" motion effect: A row of equal-width vertical image panels; when the mouse moves onto one, it smoothly expands to about 4× the width of the others while they narrow in sync, and once expanded a title fades in at its bottom left; moving to another panel hands off smoothly. About 0.6 s, ease-out. Good for work categories or gallery entry points. (CSS: container display:flex, each panel flex:1, flex:4 on hover with transition flex; images use object-fit:cover to avoid distortion; the title has a transition-delay)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx168">`, preview text "FOREST FLOWERS NIGHT SUNSET COAST". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Expanding Panels".

### JavaScript — `FX[168]` from `site/fx.js`

```js
168(s,x,card){const w=el('div','exp');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0'],['#ffb36b','#ff6b8b','#8a3f6e','#3b1f45','#fff3d6'],['#c9f0e6','#7fd1c7','#2f7d74','#16433f','#ffffff']];
  const ps=P.map((p,i)=>{const e=el('div','ep');e.innerHTML=scene(...p)+'<b></b>';e.querySelector('b').textContent=ws[i%ws.length];w.append(e);return e});s.append(w);autoHover(w,ps,card,1300)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx168` rules from `site/fx.css`

_No dedicated `.fx168` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #168
