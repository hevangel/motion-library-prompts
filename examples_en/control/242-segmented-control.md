# 242 · Segmented Control — 分段控制器

A slider under a row of options springs over to whichever you tap and resizes

- Component: Form & control (`control`)
- Timing: Switch
- Tech: CSS
- Uses: UI interaction, App UI
- Style / keywords: 分段控制 切換 頁籤 tabs 滑塊 Segmented Control Tabs Pill Switcher iOS 表單 控制項
- Tag: CSS transition
- Example text: "DAY WEEK MONTH YEAR" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Segmented Control" motion effect: A pill-shaped segmented control, e.g. “Day / Week / Month / Year”; a solid slider sits under the current option, and tapping another option slides it there with a slight bounce while resizing to fit the new label's width; the selected text switches to a color that contrasts with the slider. About 0.45 s. (CSS: the slider is absolutely positioned; JS reads the clicked button's offsetLeft and offsetWidth into CSS variables, transform:translateX(var(--x)) and width transition with cubic-bezier(.5,1.5,.5,1))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx242">`, preview text "DAY WEEK MONTH YEAR". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Segmented Control".

### JavaScript — `FX[242]` from `site/fx.js`

```js
242(s,x,card){const ws=words(x).slice(0,4);const w=el('div','fm-seg');w.innerHTML='<i class="fm-ind"></i>';const bs=ws.map((t,i)=>{const b=el('button');b.textContent=t;b.onclick=()=>{real=Date.now();go(i)};w.append(b);return b});s.append(w);let cur=0,real=0;
  const go=i=>{cur=i;const b=bs[i];w.style.setProperty('--x',b.offsetLeft+'px');w.style.setProperty('--w',b.offsetWidth+'px');bs.forEach((o,j)=>o.classList.toggle('on',j===i))};requestAnimationFrame(()=>go(0));
  card._timers.push(setInterval(()=>{if(Date.now()-real>5000)go((cur+1)%bs.length)},1500))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx242` rules from `site/fx.css`

_No dedicated `.fx242` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #242
