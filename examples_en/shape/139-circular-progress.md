# 139 · Circular Progress — 圓環進度

A ring draws to a set percentage while the number counts up

- Component: Shape & SVG (`shape`)
- Timing: Enter
- Tech: GSAP
- Uses: Numbers & data
- Style / keywords: 進度 圓環 百分比 儀表 數據 統計 Progress Ring Donut Percentage Gauge Stats
- Tag: DrawSVG
- Example text: "PROJECT PROGRESS" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Circular Progress" motion effect: A circular progress chart over a low-contrast track: on entrance the progress arc draws clockwise from the top to a set percentage (e.g. 78%) with round line caps, while the percentage in the middle counts up from 0 to 78% in sync, with the item name in small text below; about 1.8 s, ease-in-out, stopping on the result. (GSAP: DrawSVGPlugin drawSVG "0%"→"0% 78%", the whole SVG rotated -90deg so it starts at the top; the number tweens a value on an object + onUpdate, with the same duration and ease as the arc)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx139">`, preview text "PROJECT PROGRESS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Circular Progress".

### JavaScript — `FX[139]` from `site/fx.js`

```js
139(s,x){const w=el('div','cpg');w.innerHTML='<svg viewBox="0 0 100 100"><circle class="tr" cx="50" cy="50" r="40"/><circle class="br" cx="50" cy="50" r="40"/></svg><div class="cv"><b>0%</b><span></span></div>';w.querySelector('span').textContent=x;s.append(w);const b=w.querySelector('b'),o={v:0};
  gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0).fromTo(w.querySelector('.br'),{drawSVG:'0%'},{drawSVG:'0% 78%',duration:1.8,ease:'power2.inOut'},0).fromTo(o,{v:0},{v:78,duration:1.8,ease:'power2.inOut',onUpdate:()=>b.textContent=Math.round(o.v)+'%'},0).to(w,{opacity:0,duration:.5},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx139` rules from `site/fx.css`

_No dedicated `.fx139` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #139
