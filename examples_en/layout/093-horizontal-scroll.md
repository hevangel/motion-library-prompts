# 093 · Horizontal Scroll — 橫向捲動

Scroll down and the content slides left

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect
- Style / keywords: 
- Tag: ScrollTrigger scrub
- Example text: "SIDEWAYS SCROLL SHOW WORK" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Horizontal Scroll" motion effect: Scrolling down moves a row of portfolio cards sideways to the left, reaching the last card exactly at the end, like a horizontal portfolio showcase. (GSAP: ScrollTrigger pin (or sticky) + scrub, x distance = track width − viewport width)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx93">`, preview text "SIDEWAYS SCROLL SHOW WORK". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Horizontal Scroll".

### JavaScript — `FX[93]` from `site/fx.js`

```js
93(s,x){const{sc,wrap,view}=scrollBox(s);const tr=el('div','htrack');words(x).forEach((v,i)=>{const p=el('div','hp');p.innerHTML=`<small>0${i+1}</small><b></b>`;p.querySelector('b').textContent=v;p.style.background=GC[i%4];tr.append(p)});view.append(tr);
  gsap.to(tr,{x:()=>-(tr.scrollWidth-view.clientWidth),ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5,invalidateOnRefresh:true}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx93` rules from `site/fx.css`

_No dedicated `.fx93` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #93
