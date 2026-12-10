# 198 · Bar Chart Grow — 長條圖成長

Bars grow up one by one with a slight bounce as values count up

- Component: Shape & SVG (`shape`)
- Timing: Enter, On scroll
- Tech: GSAP
- Uses: Numbers & data
- Style / keywords: 長條圖 柱狀圖 圖表 數據 統計 Dashboard Bar Chart Column Graph Data SVG 圖形
- Tag: Stagger
- Example text: "MONTHLY VIEWS" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Bar Chart Grow" motion effect: A bar chart entrance: bars grow up from the baseline one after another (0.1 s apart) with a slight overshoot and bounce, while the value on top of each bar counts up from 0 to the real number, with month labels below. Good for reports and results pages. (GSAP: bars with transform-origin at the bottom, fromTo scaleY 0→1, ease back.out(1.6); values tween a number on an object + onUpdate; can play with ScrollTrigger when scrolled into view)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx198">`, preview text "MONTHLY VIEWS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Bar Chart Grow".

### JavaScript — `FX[198]` from `site/fx.js`

```js
198(s,x){const V=[42,65,38,80,58,92],L=[TL('1月','Jan'),TL('2月','Feb'),TL('3月','Mar'),TL('4月','Apr'),TL('5月','May'),TL('6月','Jun')];const w=el('div','bcw');w.innerHTML='<b></b><div class="bars">'+V.map((v,i)=>`<div class="bc"><span>0</span><i style="height:${v}%"></i><em>${L[i]}</em></div>`).join('')+'</div>';w.querySelector('b').textContent=x;s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.4}).set(w,{opacity:1},0);w.querySelectorAll('.bc').forEach((c,i)=>{const o={v:0},sp=c.querySelector('span');tl.fromTo(c.querySelector('i'),{scaleY:0},{scaleY:1,duration:.8,ease:'back.out(1.6)'},i*.1).fromTo(o,{v:0},{v:V[i],duration:.8,ease:'power2.out',onUpdate:()=>sp.textContent=Math.round(o.v)},i*.1)});tl.to(w,{opacity:0,duration:.5},'+=1.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx198` rules from `site/fx.css`

_No dedicated `.fx198` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #198
