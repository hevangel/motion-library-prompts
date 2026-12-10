# 159 · Scroll Marquee Text — 捲動橫移大字

Three lines of big text move in opposite directions as you scroll, the middle one outlined

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Background decor, Scroll effect, Headline & hero
- Style / keywords: 大字 橫移 跑馬燈 反向 標題 Scroll Marquee Big Type Horizontal Text Kinetic 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger scrub
- Example text: "MOTION LIBRARY" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Marquee Text" motion effect: Three lines of huge repeated text (the middle line outlined), where scrolling moves the first and third lines left and the second right, with the distance tied exactly to scroll progress (it stops when scrolling stops), giving the layout a tense rhythm. (GSAP: a timeline bound to ScrollTrigger scrub:0.6, each line fromTo xPercent 0↔-40; the section pinned or sticky)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx159">`, preview text "MOTION LIBRARY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Marquee Text".

### JavaScript — `FX[159]` from `site/fx.js`

```js
159(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('smq');const U=rep(x+' ',5);const rows=[0,1,2].map(i=>{const r=el('div','smr2'+(i===1?' o':''));r.textContent=U;view.append(r);return r});
  const tl=gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.6}});rows.forEach((r,i)=>tl.fromTo(r,{xPercent:i%2?-40:0},{xPercent:i%2?0:-40,ease:'none'},0));autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx159` rules from `site/fx.css`

_No dedicated `.fx159` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #159
