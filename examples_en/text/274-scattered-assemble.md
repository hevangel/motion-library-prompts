# 274 · Scattered Assemble — 散落文字聚合

Letters scattered everywhere, flipped and scaled, fly back into place as you scroll

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Headline & hero, Logo & brand
- Style / keywords: 散落 聚合 組合 字母 飛回 拼湊 Scattered Letters Assemble Scroll 捲動觸發 ScrollTrigger
- Tag: ScrollTrigger
- Example text: "ASSEMBLE" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scattered Assemble" motion effect: Each letter of the headline starts randomly scattered across the screen, each with its own rotation and scale and transparent; as the user scrolls down, the letters fly back to their places in random order, straightening out and returning to full size and opacity to form the complete headline; scrolling back scatters them again. (GSAP ScrollTrigger scrub: SplitText into letters, timeline.from(letters, { x/y/rotation/scale from functions returning random values, opacity:0, stagger:{each:.02, from:"random"} }))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx274">`, preview text "ASSEMBLE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scattered Assemble".

### JavaScript — `FX[274]` from `site/fx.js`

```js
274(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const t=el('div','sx-as');const ch=chars(x).map(c=>{const sp=el('span');sp.textContent=c===' '?' ':c;t.append(sp);return sp});t.style.fontSize=Math.min(14,64/ch.length)+'cqw';view.append(t);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}}).from(ch,{x:()=>gsap.utils.random(-160,160),y:()=>gsap.utils.random(-90,90),rotation:()=>gsap.utils.random(-180,180),scale:()=>gsap.utils.random(.3,2),opacity:0,ease:'power2.out',stagger:{each:.02,from:'random'}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx274` rules from `site/fx.css`

_No dedicated `.fx274` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #274
