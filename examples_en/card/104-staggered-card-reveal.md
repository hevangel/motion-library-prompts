# 104 · Staggered Card Reveal — 卡片依序浮現

Cards rise in diagonally from top-left, blur to sharp

- Component: Card & group (`card`)
- Timing: Enter, Exit
- Tech: GSAP
- Uses: UI interaction, Transition
- Style / keywords: 卡片 群組 列表 進場 依序 錯開 浮現 淡入 Stagger Fade Up Grid Reveal List Entrance
- Tag: Grid stagger
- Example text: "BRAND WEB APP POSTER PACKAGING ILLUSTRATION" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Staggered Card Reveal" motion effect: A 3-column × 2-row set of portfolio cards (thumbnail on top, title and two text lines below). On entrance, each card rises from 30px below, 95% scale, blurred and transparent, into sharp focus, staggered diagonally from top-left to bottom-right (about 0.6 s total); the thumbnail, title and text lines inside each card follow with a slight delay. After a pause they fade out upward in reverse, starting from the last card. Ease-out (power3.out). (GSAP: stagger { grid:[2,3], from:"start", amount:0.6 }, fromTo y / opacity / scale / filter:blur; on a real site combine with ScrollTrigger to play on scroll, or ScrollTrigger.batch to bring a list in batches)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx104">`, preview text "BRAND WEB APP POSTER PACKAGING ILLUSTRATION". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Staggered Card Reveal".

### JavaScript — `FX[104]` from `site/fx.js`

```js
104(s,x){const g=el('div','cg');const ws=words(x);for(let i=0;i<6;i++){const c=el('div','cgc');c.innerHTML='<i class="th"></i><b></b><span class="ln"></span><span class="ln s"></span>';c.querySelector('b').textContent=ws[i%ws.length];c.querySelector('.th').style.background=GC[i%5];g.append(c)}s.append(g);
  const cs=g.children,inner=g.querySelectorAll('.th,b,.ln'),grid={grid:[2,3]};
  gsap.timeline({repeat:-1,repeatDelay:.4})
    .fromTo(cs,{y:30,opacity:0,scale:.94,filter:'blur(6px)'},{y:0,opacity:1,scale:1,filter:'blur(0px)',duration:.7,ease:'power3.out',stagger:{...grid,from:'start',amount:.6}})
    .fromTo(inner,{y:8,opacity:0},{y:0,opacity:1,duration:.4,ease:'power2.out',stagger:.02},'-=.65')
    .to(cs,{y:-16,opacity:0,duration:.4,ease:'power2.in',stagger:{...grid,from:'end',amount:.3}},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx104` rules from `site/fx.css`

_No dedicated `.fx104` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #104
