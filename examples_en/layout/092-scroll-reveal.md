# 092 · Scroll Reveal — 捲動揭示

Fades in on scroll with a synced progress bar

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect
- Style / keywords: 
- Tag: ScrollTrigger
- Example text: "SCROLL REVEAL" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Reveal" motion effect: In a scrollable area, a progress bar at the top fills with the scroll position, and each block of text fades in from the left when it reaches 85% of the viewport, fading back out when scrolling back up. (GSAP: ScrollTrigger toggleActions "play none none reverse", progress bar with scrub:true)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx92">`, preview text "SCROLL REVEAL". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Reveal".

### JavaScript — `FX[92]` from `site/fx.js`

```js
92(s,x){const sc=el('div','scr');const bar=el('div','pbar');const bi=el('i');bar.append(bi);sc.append(bar);s.append(sc);
  [x,TL('元素依序淡入','Elements fade in'),TL('進度條跟著捲動','The bar follows scroll'),TL('到底了 ✓','The end ✓')].forEach(v=>{const b=el('div','blk');b.textContent=v;sc.append(b);gsap.from(b,{opacity:0,x:-40,duration:.6,ease:'power3.out',scrollTrigger:{trigger:b,scroller:sc,start:'top 85%',toggleActions:'play none none reverse'}})});
  gsap.fromTo(bi,{scaleX:0},{scaleX:1,ease:'none',scrollTrigger:{scroller:sc,start:0,end:'max',scrub:true}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx92` rules from `site/fx.css`

_No dedicated `.fx92` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #92
