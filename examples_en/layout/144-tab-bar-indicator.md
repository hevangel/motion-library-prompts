# 144 · Tab Bar Indicator — 底部導覽列切換

Tapping a tab stretches the pill indicator over to it and pops the icon

- Component: Layout & page (`layout`)
- Timing: Switch, Hover & click
- Tech: GSAP
- Uses: App UI, UI interaction
- Style / keywords: 底部導覽列 分頁 tab bar 導覽 指示器 切換 Bottom Navigation Indicator Gooey App 手機 行動裝置 微互動 Mobile App Micro-interaction
- Tag: Tab bar
- Example text: "" (stage background: dark — fixed text)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Tab Bar Indicator" motion effect: A pill-shaped bottom nav bar with 4 icons and a pill indicator under the current tab; when another tab is tapped, the indicator first stretches toward the target, covering both old and new positions (about 0.18 s), then contracts onto the new tab (about 0.34 s, ease-out), flowing over like liquid; the new tab's icon springs back from 0.7× to full size, contrasting with the indicator. (GSAP: a two-step timeline changing the indicator's x and width; icon scale uses back.out(3))
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx144">`, preview text "". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Tab Bar Indicator".

### JavaScript — `FX[144]` from `site/fx.js`

```js
144(s,x,card){const IC=['<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>','<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>','<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>','<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4.5-6 8-6s7 2 8 6"/>'];
  const bar=el('div','tbar');const ind=el('i','tind');bar.append(ind);const tabs=IC.map((d,i)=>{const t=el('button','tab');t.innerHTML=`<svg viewBox="0 0 24 24">${d}</svg>`;bar.append(t);return t});s.append(bar);let cur=0,real=0;
  const go=(j,first)=>{const a=tabs[cur],b=tabs[j];tabs.forEach((t,k)=>t.classList.toggle('on',k===j));if(first||!b.offsetWidth){gsap.set(ind,{x:b.offsetLeft,width:b.offsetWidth});cur=j;return}
    const L=Math.min(a.offsetLeft,b.offsetLeft),R=Math.max(a.offsetLeft+a.offsetWidth,b.offsetLeft+b.offsetWidth);
    gsap.timeline().to(ind,{x:L,width:R-L,duration:.18,ease:'power2.in'}).to(ind,{x:b.offsetLeft,width:b.offsetWidth,duration:.34,ease:'power3.out'});gsap.fromTo(b.querySelector('svg'),{scale:.7},{scale:1,duration:.45,ease:'back.out(3)'});cur=j};
  tabs.forEach((t,i)=>t.onclick=()=>{real=Date.now();go(i)});go(0,true);card._timers.push(setInterval(()=>{if(Date.now()-real>3000)go((cur+1)%4)},1300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx144` rules from `site/fx.css`

_No dedicated `.fx144` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #144
