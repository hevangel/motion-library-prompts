# 260 · Hover Zoom in Frame — 框內微放大

Hovering an image zooms it slowly inside a fixed frame as the title rises from the bottom

- Component: Image & media (`media`)
- Timing: Hover & click
- Tech: CSS
- Uses: UI interaction
- Style / keywords: hover 放大 縮放 圖片放大 框內 固定框 overflow hidden 作品集 商品圖 Image Zoom Hover Scale Thumbnail Gallery 圖片 媒體
- Tag: CSS hover
- Example text: "BEACH FOREST CITY" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Hover Zoom in Frame" motion effect: A row of image cards, each image in a fixed-size rounded frame (overflow:hidden): on hover the frame stays the same size while the image slowly zooms to 1.1× over about 0.8 s with an ease-out curve; the title bar at the bottom (on a transparent-to-semi-opaque gradient) rises slightly and becomes fully clear; leaving eases the image back. (CSS: container overflow:hidden; img transition: transform .8s cubic-bezier(.2,.7,.2,1), img transform:scale(1.1) on container :hover; the title transitions translateY and opacity together)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx260">`, preview text "BEACH FOREST CITY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Hover Zoom in Frame".

### JavaScript — `FX[260]` from `site/fx.js`

```js
260(s,x,card){const ws=words(x);const w=el('div','md-zg');const fs=[0,1,2].map(i=>{const f=el('figure','md-z');f.innerHTML=mdImg(i)+'<figcaption></figcaption>';f.querySelector('figcaption').textContent=ws[i%ws.length];w.append(f);return f});s.append(w);autoHover(w,fs,card,1200)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx260` rules from `site/fx.css`

_No dedicated `.fx260` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #260
