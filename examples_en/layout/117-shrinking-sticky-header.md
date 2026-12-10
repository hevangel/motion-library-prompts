# 117 · Shrinking Sticky Header — 導覽列捲動縮小

On scroll, the nav bar shrinks, the logo gets smaller and frosted glass appears

- Component: Layout & page (`layout`)
- Timing: On scroll
- Tech: CSS
- Uses: Scroll effect, UI interaction
- Style / keywords: 導覽列 頁首 選單 header navbar 捲動 縮小 黏著 毛玻璃 Sticky Shrink Header On Scroll
- Tag: Sticky
- Example text: "LOGO" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Shrinking Sticky Header" motion effect: The header nav is fixed at the top (sticky). At the top of the page it is taller with a larger logo and a transparent background; once you scroll down a little, it smoothly gets shorter, the logo shrinks, and a semi-transparent frosted-glass background with a faint shadow appears, restoring when you scroll back to the top. About a 0.35 s transition. (How: listen to scroll and add a .shrink class when scrollY passes a threshold; CSS transitions padding, font-size, background and box-shadow, with backdrop-filter:blur for the background)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx117">`, preview text "LOGO". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Shrinking Sticky Header".

### JavaScript — `FX[117]` from `site/fx.js`

```js
117(s,x,card){const sc=el('div','scr nopad');const h=el('header','shd');h.innerHTML='<b></b><nav><i></i><i></i><i></i></nav>';h.querySelector('b').textContent=x;const c=el('div','shc');for(let i=0;i<8;i++)c.append(el('i'));sc.append(h,c);s.append(sc);
  sc.addEventListener('scroll',()=>h.classList.toggle('sm',sc.scrollTop>12));let idle=0;['wheel','touchstart','pointerdown'].forEach(e=>sc.addEventListener(e,()=>idle=performance.now()+3500,{passive:true}));
  ticks.set(card,t=>{if(performance.now()<idle)return;sc.scrollTop=(.5-.5*Math.cos(t*.9))*(sc.scrollHeight-sc.clientHeight)})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx117` rules from `site/fx.css`

_No dedicated `.fx117` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #117
