# 082 · Grid Stagger — 格狀擴散

A grid scales in waves from the center outward

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: GSAP
- Uses: Background decor
- Style / keywords: 
- Tag: Grid stagger
- Example text: "M" (stage background: acc)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Grid Stagger" motion effect: The same character fills a 10×5 grid; wave after wave from the center outward, the cells shrink, rotate and fade, then grow and rotate back in from the edges, forming ripples. (GSAP: stagger { grid:[5,10], from:"center" / "edges", amount:1 })
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx82">`, preview text "M". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Grid Stagger".

### JavaScript — `FX[82]` from `site/fx.js`

```js
82(s,x){const g=el('div','gg');const ch=chars(x)[0];for(let i=0;i<50;i++){const e=el('span');e.textContent=ch;g.append(e)}s.append(g);const c=g.children;
  gsap.timeline({repeat:-1}).to(c,{scale:.2,rotation:180,opacity:.3,duration:.7,ease:'power2.inOut',stagger:{grid:[5,10],from:'center',amount:1}}).to(c,{scale:1,rotation:360,opacity:1,duration:.7,ease:'power2.inOut',stagger:{grid:[5,10],from:'edges',amount:1}}).set(c,{rotation:0})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx82` rules from `site/fx.css`

_No dedicated `.fx82` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #82
