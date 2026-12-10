# 158 · Image Parallax in Frame — 圖框內視差

Images move slower than the scroll inside their frames, adding depth

- Component: Image & media (`media`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero
- Style / keywords: 圖片 視差 圖框 照片 景深 Image Parallax Frame Inner Parallax Gallery 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger scrub
- Example text: "DAWN AFTERNOON NIGHT" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Image Parallax in Frame" motion effect: A column of images, each in a fixed frame that crops the overflow, with the image a bit taller than the frame; while scrolling, each image shifts the opposite way inside its frame at a slower speed (from about −12% to +12%), like scenery outside a window, adding more depth than scrolling as one block; a short caption sits under each image. (GSAP: frame overflow:hidden, inner image about 128% tall, one ScrollTrigger per image with start "top bottom", end "bottom top", scrub yPercent -12→12)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx158">`, preview text "DAWN AFTERNOON NIGHT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Image Parallax in Frame".

### JavaScript — `FX[158]` from `site/fx.js`

```js
158(s,x){const sc=el('div','scr');const ws=words(x);const P=[['#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8'],['#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6'],['#1b1f4a','#4a2a6b','#2c2a55','#14122e','#f4f1d0']];
  sc.innerHTML='<div class="pxs"></div>';const box=sc.firstChild;P.forEach((c,i)=>{const fr=el('figure','pxf');fr.innerHTML=`<div class="pxi">${scene(...c)}</div><figcaption></figcaption>`;fr.querySelector('figcaption').textContent=ws[i%ws.length];box.append(fr)});s.append(sc);
  box.querySelectorAll('.pxf').forEach(fr=>gsap.fromTo(fr.querySelector('.pxi'),{yPercent:-12},{yPercent:12,ease:'none',scrollTrigger:{trigger:fr,scroller:sc,start:'top bottom',end:'bottom top',scrub:true}}));autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx158` rules from `site/fx.css`

_No dedicated `.fx158` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #158
