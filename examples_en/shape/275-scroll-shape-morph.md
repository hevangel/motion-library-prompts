# 275 · Scroll Shape Morph — 捲動形狀變形

A shape morphs into a star, heart and square as you scroll, rotating as it goes

- Component: Shape & SVG (`shape`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Emphasis
- Style / keywords: 變形 形狀 morph 星星 愛心 SVG 捲動 Scroll Shape Morph 捲動觸發 ScrollTrigger
- Tag: MorphSVG
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scroll Shape Morph" motion effect: A solid round SVG shape in the center; as the user scrolls down it smoothly morphs into a five-pointed star, a heart, then a rounded square, rotating 90° with each morph; the morph progress is fully controlled by scroll and reverses when scrolling back. (GSAP MorphSVGPlugin + ScrollTrigger scrub: a timeline of to(path, {morphSVG: the next shape's d, rotation:"+=90", transformOrigin:"50% 50%"}))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx275">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Shape Morph".

### JavaScript — `FX[275]` from `site/fx.js`

```js
275(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');view.innerHTML='<svg class="sx-mo" viewBox="0 0 100 100"><path d="M50 10 A40 40 0 1 1 49.9 10Z"/></svg>';const p=view.querySelector('path');
  const SH=['M50 6 L61 38 L95 38 L67 58 L78 92 L50 71 L22 92 L33 58 L5 38 L39 38Z','M50 88 C20 66 6 50 6 32 C6 18 17 8 30 8 C40 8 46 14 50 22 C54 14 60 8 70 8 C83 8 94 18 94 32 C94 50 80 66 50 88Z','M14 14 H86 V86 H14Z'];
  const tl=gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});SH.forEach(d=>tl.to(p,{morphSVG:d,rotation:'+=90',transformOrigin:'50% 50%',ease:'power1.inOut'}));autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx275` rules from `site/fx.css`

_No dedicated `.fx275` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #275
