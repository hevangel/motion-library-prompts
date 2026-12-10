# 263 · Image Swap on Hover — 商品圖切換

A product card swaps to a second-angle photo on hover, with dots switching below

- Component: Image & media (`media`)
- Timing: Hover & click, Switch
- Tech: CSS
- Uses: UI interaction
- Style / keywords: 商品 電商 第二張圖 換圖 切換 Image Swap Hover Product Card Ecommerce Second Image 圖片 媒體
- Tag: CSS hover
- Example text: "LINEN SHIRT" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Image Swap on Hover" motion effect: An e-commerce product card: the main product image on top; on hover the second photo (e.g. styled or back view) fades in and eases from 1.08× back to normal size while the main image fades out and zooms slightly, for a soft image swap; two small dot indicators under the image switch to show which photo is showing; the product name and price sit below. (CSS: both images absolutely positioned in the same frame, swapping opacity and scale on :hover with a transition of about 0.5–0.7 s)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx263">`, preview text "LINEN SHIRT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Image Swap on Hover".

### JavaScript — `FX[263]` from `site/fx.js`

```js
263(s,x,card){const f=el('div','md-sw');f.innerHTML=mdImg(0,'a')+mdImg(2,'b')+'<div class="md-sp"><b></b><span>NT$ 1,280</span></div><i class="md-dt"><em></em><em></em></i>';f.querySelector('b').textContent=x;s.append(f);autoHover(f,[f],card,1600)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx263` rules from `site/fx.css`

_No dedicated `.fx263` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #263
