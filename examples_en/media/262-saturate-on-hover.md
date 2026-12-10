# 262 · Saturate on Hover — 低飽和喚醒

Images are dim and desaturated until hovered, then turn vivid and zoom slightly

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 灰階 去色 飽和度 喚醒 濾鏡 作品集 團隊照片 Grayscale Saturate Filter Hover Team 圖片 媒體
- Tag: CSS filter
- Example text: "SPRING SUMMER FALL" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Saturate on Hover" motion effect: A row of team or portfolio photos shown desaturated and slightly dark so the row looks quiet and unified; hovering one restores its full saturation and brightness in about 0.6 s, zooms it slightly to 1.05× inside its frame, and a name label floats up from the bottom. (CSS: img filter: grayscale(.9) brightness(.8) by default, filter:none and scale(1.05) on :hover, transitioning filter and transform together)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx262">`, preview text "SPRING SUMMER FALL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Saturate on Hover".

### JavaScript — `FX[262]` from `site/fx.js`

```js
262(s,x,card){const ws=words(x);const w=el('div','md-sg');const fs=[0,1,3].map((p,i)=>{const f=el('figure','md-st');f.innerHTML=mdImg(p)+'<figcaption></figcaption>';f.querySelector('figcaption').textContent=ws[i%ws.length];w.append(f);return f});s.append(w);autoHover(w,fs,card,1300)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx262` rules from `site/fx.css`

_No dedicated `.fx262` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #262
