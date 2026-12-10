# 273 · Scroll Velocity Skew — 捲動速度傾斜

An image list skews with scroll speed and straightens when you stop

- Component: Image & media (`media`)
- Timing: On scroll
- Tech: GSAP
- Uses: Scroll effect, UI interaction
- Style / keywords: 傾斜 歪斜 速度 慣性 skew 捲動 Scroll Velocity Skew Images List 捲動觸發 ScrollTrigger
- Tag: getVelocity
- Example text: "PEAK SEA CITY WOODS" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Scroll Velocity Skew" motion effect: A scrollable column of image cards, neatly aligned at rest; when the user scrolls fast, all cards skew vertically (skewY) with scroll speed, more the faster they scroll, in the scroll direction, up to about 12°; as scrolling slows or stops they smoothly straighten out, conveying inertia and speed. (GSAP: in ScrollTrigger.create's onUpdate read self.getVelocity(), convert it to an angle and clamp it, then set it smoothly with gsap.quickTo(element, "skewY", {duration:.5, ease:"power3.out"}))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx273">`, preview text "PEAK SEA CITY WOODS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Scroll Velocity Skew".

### JavaScript — `FX[273]` from `site/fx.js`

```js
273(s,x){const sc=el('div','scr nopad');const ls=el('div','sx-sk');words(x).concat(words(x)).slice(0,8).forEach((t,i)=>{const r=el('div','sx-sr');r.innerHTML=mdImg(i)+'<b></b>';r.querySelector('b').textContent=t;ls.append(r)});sc.append(ls);s.append(sc);
  const rows=[...ls.children],set=gsap.quickTo(rows,'skewY',{duration:.5,ease:'power3.out'});let last=0,lt=0;
  ScrollTrigger.create({scroller:sc,trigger:ls,start:'top top',end:'bottom bottom',onUpdate:self=>{const v=self.getVelocity();set(gsap.utils.clamp(-12,12,v/-90))}});autoScroll(sc)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx273` rules from `site/fx.css`

_No dedicated `.fx273` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #273
