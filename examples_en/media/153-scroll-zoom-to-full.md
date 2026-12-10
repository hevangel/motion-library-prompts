# 153 · Scroll Zoom to Full — 捲動放大全幅圖片

A small image zooms to fill the screen as you scroll, then a title appears

- Component: Image & media (`media`)
- Timing: On scroll
- Tech: GSAP
- Uses: Headline & hero, Scroll effect, Transition
- Style / keywords: 圖片 放大 全幅 全螢幕 展開 Zoom Image Expand Full Screen Fullbleed 捲動 滾動 scroll ScrollTrigger scrub 捲動觸發
- Tag: ScrollTrigger scrub
- Example text: "STEP INSIDE" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Scroll Zoom to Full" motion effect: A small rounded image in the middle of the screen (about 40% wide) gradually grows to fill the whole screen as you scroll, its corners squaring off at the same time, while the image content eases from 1.3× back to its normal size (so it doesn't look soft when enlarged); late in the zoom a title fades in from below over the image. Everything reverses when scrolling back. (GSAP: a timeline bound to ScrollTrigger scrub:true with the section pinned or sticky; tween width / height / borderRadius and the inner scale; clip-path inset works too)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx153">`, preview text "STEP INSIDE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Zoom to Full".

### JavaScript — `FX[153]` from `site/fx.js`

```js
153(s,x){const{sc,wrap,view}=scrollBox(s);view.classList.add('cen');const f=el('div','zim');f.innerHTML=scene('#9fd3ff','#ffe1b0','#4f7a6a','#264a3f','#fff6d8');const cap=T(x,Math.min(10,50/chars(x).length));cap.classList.add('zcap');f.append(cap);view.append(f);
  gsap.timeline({scrollTrigger:{trigger:wrap,scroller:sc,start:'top top',end:'bottom bottom',scrub:true}}).fromTo(f,{width:'38%',height:'46%',borderRadius:'2cqw'},{width:'100%',height:'100%',borderRadius:'0cqw',ease:'none'},0)
    .fromTo(f.querySelector('svg'),{scale:1.3},{scale:1,ease:'none'},0).fromTo(cap,{opacity:0,y:20},{opacity:1,y:0,ease:'none',duration:.3},.7);autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx153` rules from `site/fx.css`

_No dedicated `.fx153` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #153
