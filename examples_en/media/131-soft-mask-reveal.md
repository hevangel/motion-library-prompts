# 131 · Soft Mask Reveal — 柔邊遮罩揭示

An image is revealed left to right by a soft gradient edge

- Component: Image & media (`media`)
- Timing: Enter
- Tech: GSAP
- Uses: Headline & hero, Transition
- Style / keywords: 圖片 照片 遮罩 柔邊 漸層 揭示 羽化 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: Soft mask
- Example text: "" (stage background: cream — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Soft Mask Reveal" motion effect: On entrance, a gradient mask with a feathered edge slowly sweeps from left to right, revealing the image softly (not a hard straight cut), while the image eases from 1.08× and slightly left back to its normal size and position, about 1.9–2.3 s with a smooth ease-out; quieter and more refined than a hard-edged mask. (CSS + GSAP: the frame uses mask:linear-gradient(90deg, #000 var(--p), transparent calc(var(--p) + 25%)), with GSAP tweening --p from -25 to 100; the inner image scale 1.08→1, x -8→0)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage cream fx131">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Soft Mask Reveal".

### JavaScript — `FX[131]` from `site/fx.js`

```js
131(s){const f=el('div','smr');f.innerHTML=scene('#ffd9c2','#c9b6ff','#7b6ca8','#3f3566','#fff6e6');s.append(f);
  gsap.timeline({repeat:-1,repeatDelay:.3}).set(f,{opacity:1},0).fromTo(f,{'--p':-25},{'--p':100,duration:1.9,ease:'power2.out'},0).fromTo(f.querySelector('svg'),{scale:1.08,x:-8},{scale:1,x:0,duration:2.3,ease:'power2.out'},0).to(f,{opacity:0,duration:.6},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx131` rules from `site/fx.css`

_No dedicated `.fx131` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #131
