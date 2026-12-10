# 277 · Blur to Focus — 模糊對焦

Section titles go from blurry to sharp as they scroll in and blur again as they leave

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero
- Style / keywords: 模糊 對焦 清晰 blur 景深 捲動 Blur To Focus Scroll Depth 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "BLUR FOCUS BLUR" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Blur to Focus" motion effect: Several large titles along a long page: each title scrolls in from the bottom blurred, transparent and slightly small, getting clearer as it nears the middle and fully sharp at the center; as it keeps scrolling up and out it blurs, fades and grows slightly again, like a camera focus sweep that keeps the eye on the current section. (GSAP ScrollTrigger scrub: each title start "top bottom", end "bottom top", a timeline first fromTo filter blur(12px) → blur(0), opacity 0 → 1, scale .92 → 1, then to blur(12px), opacity 0, scale 1.06)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx277">`, preview text "BLUR FOCUS BLUR". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Blur to Focus".

### JavaScript — `FX[277]` from `site/fx.js`

```js
277(s,x){const sc=el('div','scr');const box=el('div','sx-bf');box.innerHTML='<div class="sx-sp"></div>';words(x).slice(0,3).forEach(t=>{const h=T(t,Math.min(12,52/chars(t).length));h.classList.add('sx-bl');box.append(h)});box.insertAdjacentHTML('beforeend','<div class="sx-sp"></div>');sc.append(box);s.append(sc);
  box.querySelectorAll('.sx-bl').forEach(h=>gsap.timeline({scrollTrigger:{trigger:h,scroller:sc,start:'top bottom',end:'bottom top',scrub:true}}).fromTo(h,{filter:'blur(12px)',opacity:0,scale:.92},{filter:'blur(0px)',opacity:1,scale:1,ease:'power1.out'}).to(h,{filter:'blur(12px)',opacity:0,scale:1.06,ease:'power1.in'}));autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx277` rules from `site/fx.css`

_No dedicated `.fx277` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #277
