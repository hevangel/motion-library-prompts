# 132 · Zigzag Cascade — 左右交錯淡入

Image-and-text rows alternate sides, leading the eye in a zigzag

- Component: Card & group (`card`)
- Timing: Enter, On scroll
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 圖文 列表 左右 交錯 Z 字 往下 介紹 特色 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: Zigzag
- Example text: "ABOUT WORK SERVICES CONTACT" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Zigzag Cascade" motion effect: Rows of image and text stacked vertically, alternating sides (first row image left / text right, second row image right / text left, and so on). On entrance they appear top to bottom, each row sliding gently inward about 20px from its own side and fading in, about 0.35 s apart and 0.9 s each with a smooth ease-out, so the eye reads down in a Z pattern. (GSAP: fromTo x alternating ±20 by index / opacity:0, stagger 0.35, ease power2.out; on a real site use ScrollTrigger.batch so each row appears as it scrolls in)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx132">`, preview text "ABOUT WORK SERVICES CONTACT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Zigzag Cascade".

### JavaScript — `FX[132]` from `site/fx.js`

```js
132(s,x){const w=el('div','zz');const ws=words(x);for(let i=0;i<4;i++){const r=el('div','zr'+(i%2?' rt':''));r.innerHTML='<i></i><span><b></b><em></em></span>';r.querySelector('i').style.background=`linear-gradient(135deg,${GC[i]},${GC[i+1]})`;r.querySelector('b').textContent=ws[i%ws.length];w.append(r)}s.append(w);const rs=[...w.children];
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(rs,{x:i=>i%2?20:-20,opacity:0},{x:0,opacity:1,duration:.9,ease:'power2.out',stagger:.35}).to(rs,{opacity:0,duration:.5},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx132` rules from `site/fx.css`

_No dedicated `.fx132` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #132
