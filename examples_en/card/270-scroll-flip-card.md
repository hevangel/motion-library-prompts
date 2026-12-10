# 270 · Scroll Flip Card — 捲動翻轉卡片

As you scroll, the card flips in 3D to its back while growing slightly

- Component: Card & group (`card`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, UI interaction
- Style / keywords: 翻轉 翻面 3D 卡片 正反面 捲動 Scroll Flip Card 3D RotateY 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "THE STORY BEHIND" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scroll Flip Card" motion effect: A card in the center of the screen with an image on the front and text on the back (the back in the accent color): as the user scrolls down, the card flips 180° in 3D around its vertical axis with scroll progress while growing from 0.85× to 1×; halfway through it's edge-on to the viewer, and at the end the back is fully shown; scrolling back flips it to the front. (GSAP ScrollTrigger scrub: container pinned or sticky, timeline fromTo rotationY 0 → 180; perspective on the parent, the card transform-style:preserve-3d, both faces backface-visibility:hidden, the back pre-rotated rotateY(180deg))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx270">`, preview text "THE STORY BEHIND". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Flip Card".

### JavaScript — `FX[270]` from `site/fx.js`

```js
270(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen','sx-pv');const c=el('div','sx-fc');c.innerHTML='<div class="f">'+mdImg(0)+TL('</div><div class="b"><b></b><small>捲動翻到背面</small></div>','</div><div class="b"><b></b><small>Scroll to flip it over</small></div>');c.querySelector('b').textContent=x;view.append(c);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).fromTo(c,{rotationY:0,scale:.85},{rotationY:180,scale:1,ease:'none'});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx270` rules from `site/fx.css`

_No dedicated `.fx270` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #270
