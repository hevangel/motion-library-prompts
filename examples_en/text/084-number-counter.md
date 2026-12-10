# 084 · Number Counter — 數字累加

A number counts up with a synced progress bar

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Numbers & data
- Style / keywords: 
- Tag: Tween value
- Example text: "DOWNLOADS" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Number Counter" motion effect: Under a label, a big number counts quickly from 0 to 128,450, slowing down as it nears the end, while a progress bar below fills in sync; it holds, fades out and restarts. Use tabular figures. (GSAP: tween a value on an object + onUpdate writing toLocaleString, ease power3.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx84">`, preview text "DOWNLOADS". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Number Counter".

### JavaScript — `FX[84]` from `site/fx.js`

```js
84(s,x){const w=el('div','ctr');w.innerHTML='<div class="lb"></div><div class="num">0</div><div class="bar"><i></i></div>';w.querySelector('.lb').textContent=x;s.append(w);const n=w.querySelector('.num'),b=w.querySelector('.bar i'),o={v:0};
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(w,{opacity:0},{opacity:1,duration:.3}).fromTo(o,{v:0},{v:128450,duration:2.4,ease:'power3.out',onUpdate:()=>n.textContent=Math.round(o.v).toLocaleString()},0).fromTo(b,{scaleX:0},{scaleX:1,duration:2.4,ease:'power3.out'},0).to(w,{opacity:0,duration:.4},'+=1.4')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx84` rules from `site/fx.css`

_No dedicated `.fx84` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #84
