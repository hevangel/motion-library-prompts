# 089 · Shape Morph — 形狀變形

Circle, star, heart and cloud morph into each other

- Component: Shape & SVG (`shape`)
- Timing: Switch
- Tech: GSAP
- Uses: Logo & brand, Transition
- Style / keywords: 
- Tag: MorphSVG
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Shape Morph" motion effect: A blob of color morphs smoothly between a circle, star, heart and cloud, changing color with each morph while the whole shape slowly rotates. (GSAP: MorphSVGPlugin, morphSVG between paths, ease expo.inOut)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx89">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Shape Morph".

### JavaScript — `FX[89]` from `site/fx.js`

```js
89(s){s.insertAdjacentHTML('beforeend',`<svg class="mo" viewBox="0 0 100 100"><path d="${SH[0]}" fill="${GC[2]}"/></svg>`);const p=s.querySelector('.mo path');const tl=gsap.timeline({repeat:-1});
  [1,2,3,0].forEach(k=>tl.to(p,{morphSVG:SH[k],fill:[GC[1],GC[4],GC[3],GC[2]][k===0?3:k-1],duration:.9,ease:'expo.inOut'},'+=.6'));gsap.to(s.querySelector('.mo'),{rotation:360,duration:14,repeat:-1,ease:'none'})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx89` rules from `site/fx.css`

_No dedicated `.fx89` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #89
