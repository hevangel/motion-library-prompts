# 157 · Scroll Draw Path — 捲動繪製路徑

A curve draws itself as you scroll, linking the sections

- Component: Shape & SVG (`shape`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, Numbers & data
- Style / keywords: 路徑 曲線 線條 繪製 時間軸 旅程 故事 Scroll Path Draw SVG Line Journey Story 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: DrawSVG scrub
- Example text: "START EXPLORE GROW ARRIVE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Draw Path" motion effect: A curve winds left and right through the whole page behind the content, over a very faint guide track; as you scroll down, an accent-colored line draws along the track, drawn as far as you've scrolled and retracting when you scroll back; a few nodes along the line (dot + title) fade in alternately from either side as the line approaches. Good for brand stories, journeys and timelines. (GSAP: DrawSVGPlugin drawSVG 0%→100% bound to ScrollTrigger scrub; the SVG is as tall as the content with preserveAspectRatio:none; nodes fade in with their own toggleActions)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx157">`, preview text "START EXPLORE GROW ARRIVE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Draw Path".

### JavaScript — `FX[157]` from `site/fx.js`

```js
157(s,x){const{sc,wrap}=scrollBox(s);wrap.classList.add('dpw');wrap.insertAdjacentHTML('afterbegin','<svg class="dpath" viewBox="0 0 100 400" preserveAspectRatio="none"><path class="bg2" d="M50,0 C92,40 92,60 50,100 C8,140 8,160 50,200 C92,240 92,260 50,300 C8,340 8,360 50,400"/><path class="fg2" d="M50,0 C92,40 92,60 50,100 C8,140 8,160 50,200 C92,240 92,260 50,300 C8,340 8,360 50,400"/></svg>');
  words(x).slice(0,4).forEach((v,i)=>{const m=el('div','dms'+(i%2?' r':''));m.style.top=(12+i*25)+'%';m.innerHTML='<i></i><b></b>';m.querySelector('b').textContent=v;wrap.append(m);
    gsap.fromTo(m,{opacity:0,x:i%2?16:-16},{opacity:1,x:0,duration:.5,ease:'power2.out',scrollTrigger:{trigger:m,scroller:sc,start:'top 65%',toggleActions:'play none none reverse'}})});
  gsap.fromTo(wrap.querySelector('.fg2'),{drawSVG:'0%'},{drawSVG:'100%',ease:'none',scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:.5}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx157` rules from `site/fx.css`

_No dedicated `.fx157` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #157
