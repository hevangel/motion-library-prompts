# 201 · Turbulence Distortion — SVG 濾鏡水波扭曲

Text keeps rippling and warping as if seen through water

- Component: Shape & SVG (`shape`)
- Timing: Idle loop
- Tech: CSS
- Uses: Headline & hero, Background decor
- Style / keywords: 濾鏡 扭曲 水波 液態 熱浪 迷幻 SVG Filter Turbulence Displacement Distortion Liquid SVG 圖形
- Tag: feTurbulence
- Example text: "WARP" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Turbulence Distortion" motion effect: A big headline keeps rippling and warping as if seen through water or heat haze, with the distortion texture and strength changing slowly; the text stays readable but feels liquid and psychedelic. (SVG filter: feTurbulence generates noise and feDisplacementMap offsets the source by it, with animate cycling baseFrequency and scale; apply it to HTML elements with CSS filter:url(#id); mind performance and avoid using it on large areas or many elements)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx201">`, preview text "WARP". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Turbulence Distortion".

### JavaScript — `FX[201]` from `site/fx.js`

```js
201(s,x){const id='tb'+Math.random().toString(36).slice(2);s.insertAdjacentHTML('beforeend',`<svg width="0" height="0" style="position:absolute"><filter id="${id}" x="-10%" y="-10%" width="120%" height="120%"><feTurbulence type="fractalNoise" baseFrequency="0.012 0.04" numOctaves="2" seed="3"><animate attributeName="baseFrequency" dur="6s" values="0.012 0.045;0.025 0.08;0.012 0.045" repeatCount="indefinite"/></feTurbulence><feDisplacementMap in="SourceGraphic" scale="20"><animate attributeName="scale" dur="3s" values="8;22;8" repeatCount="indefinite"/></feDisplacementMap></filter></svg>`);
  const t=T(x,Math.min(15,64/chars(x).length));t.classList.add('tbt');t.style.filter=`url(#${id})`;s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx201` rules from `site/fx.css`

_No dedicated `.fx201` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #201
