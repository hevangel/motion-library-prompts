# 129 · Connected Steps — 步驟依序連接

The connector line draws across before the next step appears

- Component: Card & group (`card`)
- Timing: Enter
- Tech: GSAP
- Uses: UI interaction, Numbers & data
- Style / keywords: 步驟 流程 1 2 3 連接線 教學 結帳 Onboarding 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: Steps
- Example text: "CHOOSE DETAILS PAY" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Connected Steps" motion effect: Three step cards in a row (numbers 01, 02, 03 + a title + a description line). On entrance the first card fades in from about 14px below, then a thin connector line draws from left to right to the second card, which then fades in, then another line draws to the third card and it fades in. A steady rhythm that makes “what to do first, then next” clear. (GSAP: a timeline chaining these in order, cards fromTo y:14 / opacity:0, connectors scaleX 0→1 with transform-origin on the left, ease power1.inOut / power2.out)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx129">`, preview text "CHOOSE DETAILS PAY". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Connected Steps".

### JavaScript — `FX[129]` from `site/fx.js`

```js
129(s,x){const w=el('div','stp');const parts=[];words(x).slice(0,3).forEach((v,i)=>{if(i){const c=el('i','cn');w.append(c);parts.push(['c',c])}const c=el('div','sc');c.innerHTML=`<em>0${i+1}</em><b></b><span></span>`;c.querySelector('b').textContent=v;w.append(c);parts.push(['s',c])});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0);let t=0;
  parts.forEach(([k,e])=>{if(k==='s'){tl.fromTo(e,{opacity:0,y:14},{opacity:1,y:0,duration:.8,ease:'power2.out'},t);t+=.45}else{tl.fromTo(e,{scaleX:0},{scaleX:1,duration:.6,ease:'power1.inOut'},t);t+=.55}});tl.to(w,{opacity:0,duration:.5},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx129` rules from `site/fx.css`

_No dedicated `.fx129` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #129
