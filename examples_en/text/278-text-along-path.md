# 278 · Text Along Path — 沿曲線跑的文字

A line of text travels along a curved line, with scrolling setting where it goes

- Component: Text (`text`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Background decor, Emphasis
- Style / keywords: 曲線 路徑 文字 跑馬燈 textPath 波浪 捲動 Text On Path Curve Scroll 捲動觸發 ScrollTrigger
- Tag: SVG textPath
- Example text: "Follow the curve" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Text Along Path" motion effect: A curvy wave line crosses the screen (a faint thin line) with a line of text set along it; as the user scrolls down, the text flows along the curve from right to left, turning with the bends, its speed set by scroll speed, and moving back when scrolling up. (SVG: <path id> + <text><textPath href="#id">; GSAP ScrollTrigger scrub tweens the textPath's startOffset attribute from 100% → −100%)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx278">`, preview text "Follow the curve". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Text Along Path".

### JavaScript — `FX[278]` from `site/fx.js`

```js
278(s,x){const{sc,wrap,view}=scrollBox(s);const id='tp'+Math.random().toString(36).slice(2);view.innerHTML=`<svg class="sx-tp" viewBox="0 0 400 225"><path id="${id}" d="M-20,170 C80,40 160,40 200,112 S320,190 420,60"/><text><textPath href="#${id}" startOffset="100%"></textPath></text></svg>`;
  const tp=view.querySelector('textPath');tp.textContent=rep(x+' · ',3);gsap.fromTo(tp,{attr:{startOffset:'100%'}},{attr:{startOffset:'-100%'},ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx278` rules from `site/fx.css`

_No dedicated `.fx278` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #278
