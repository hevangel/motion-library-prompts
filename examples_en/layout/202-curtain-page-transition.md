# 202 · Curtain Page Transition — 頁面轉場簾幕

On page change three curtains drop to cover, then pull down to reveal the new page

- Component: Layout & page (`layout`)
- Timing: Switch
- Tech: GSAP
- Uses: Transition
- Style / keywords: 頁面轉場 換頁 簾幕 遮罩 SPA 路由 Page Transition Curtain Wipe Router 版面 頁面 網頁結構
- Tag: Timeline
- Example text: "HOME WORK ABOUT" (stage background: dark)
- Added: 2026-10-17

**AI prompt (site copy format):**

```text
"Curtain Page Transition" motion effect: When a nav link is clicked, three vertical curtain panels drop from the top one after another (about 0.08 s apart) to cover the screen; the new page is swapped in behind them, then the three curtains pull away downward in turn and the new page's title and content blocks fade up from top to bottom. About 1.4 s in total, giving page changes a full rhythm. (GSAP: curtains yPercent -101→0→101, stagger 0.08, ease power3.inOut; switch content in a callback between the two halves; SPAs can pair it with Barba.js or the framework's route transition hooks)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx202">`, preview text "HOME WORK ABOUT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Curtain Page Transition".

### JavaScript — `FX[202]` from `site/fx.js`

```js
202(s,x){const ws=words(x);const f=lyPage(s);const pg=el('div','ly-pg');f.append(pg);const cur=el('div','ly-cur');for(let i=0;i<3;i++)cur.append(el('i'));f.append(cur);const bars=cur.children;let k=0;
  const paint=()=>{pg.innerHTML='<b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="ly-gr"><i></i><i></i><i></i></div>';pg.querySelector('b').textContent=ws[k%ws.length];pg.querySelectorAll('.ly-gr i').forEach((e,i)=>e.style.background=GC[(k+i)%5])};paint();
  gsap.timeline({repeat:-1,repeatDelay:1.2,onRepeat:()=>{}}).fromTo(bars,{yPercent:-101},{yPercent:0,duration:.55,ease:'power3.inOut',stagger:.08},1.2).add(()=>{k++;paint()}).fromTo(bars,{yPercent:0},{yPercent:101,duration:.55,ease:'power3.inOut',stagger:.08},'+=.1').fromTo(pg.children,{y:12,opacity:0},{y:0,opacity:1,duration:.5,stagger:.06,ease:'power2.out'},'-=.3')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx202` rules from `site/fx.css`

_No dedicated `.fx202` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #202
