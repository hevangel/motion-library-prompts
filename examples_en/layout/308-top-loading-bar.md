# 308 · Top Loading Bar — 頂部載入進度條

On page change a thin bar races halfway, creeps, then dashes to the end as content appears

- Component: Layout & page (`layout`)
- Timing: Enter, Switch
- Tech: GSAP
- Uses: Transition, UI interaction
- Style / keywords: 載入 進度條 頂部 換頁 NProgress YouTube Loading Bar Page Load Progress 版面 頁面
- Tag: GSAP
- Example text: "ARTICLE TITLE" (stage background: dark)
- Added: 2026-10-21

**AI prompt (site copy format):**

```text
"Top Loading Bar" motion effect: When the site changes pages or loads content, a thin accent progress bar (with a slight glow) appears at the very top: it quickly runs to about 30%, then slowly creeps to about 70% (feeling like “loading”), and when loading finishes it dashes to 100% and fades out; meanwhile the page content (title, paragraphs, cards) fades up from below in turn. (GSAP timeline: progress bar transform-origin:left, scaleX 0 → .3 (power2.out) → .7 (slower) → 1 (fast), then opacity 0; content staggered fade-in)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx308">`, preview text "ARTICLE TITLE". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Top Loading Bar".

### JavaScript — `FX[308]` from `site/fx.js`

```js
308(s,x,card){const f=lyPage(s);f.insertAdjacentHTML('beforeend','<i class="pg-lb"></i><div class="pg-ct"><b></b><i class="ly-bl"></i><i class="ly-bl s"></i><div class="pg-row"><i></i><i></i><i></i></div></div>');f.querySelector('.pg-ct b').textContent=x;const bar=f.querySelector('.pg-lb'),ct=f.querySelector('.pg-ct');
  gsap.timeline({repeat:-1,repeatDelay:.8}).set(ct.children,{opacity:0,y:10}).set(bar,{scaleX:0,opacity:1}).to(bar,{scaleX:.3,duration:.4,ease:'power2.out'}).to(bar,{scaleX:.7,duration:1.2,ease:'power1.inOut'}).to(bar,{scaleX:1,duration:.25,ease:'power1.in'}).to(bar,{opacity:0,duration:.3}).to(ct.children,{opacity:1,y:0,duration:.5,stagger:.08,ease:'power2.out'},'-=.2').to({},{duration:1.6})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx308` rules from `site/fx.css`

_No dedicated `.fx308` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #308
