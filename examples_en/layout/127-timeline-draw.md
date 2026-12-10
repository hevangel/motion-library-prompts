# 127 · Timeline Draw — 時間軸延伸

A line extends downward, revealing each step it reaches

- Component: Layout & page (`layout`)
- Timing: Enter, On scroll
- Tech: GSAP
- Uses: UI interaction, Numbers & data
- Style / keywords: 時間軸 流程 步驟 歷程 線條 延伸 溫和 柔和 輕柔 引導 動線 視線 閱讀順序 低調 Subtle Gentle Soft Entrance Visual Flow Hierarchy
- Tag: Timeline
- Example text: "BRIEF IDEAS DESIGN LAUNCH" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Timeline Draw" motion effect: A vertical timeline: a thin line on the left slowly extends down from the top (about 2.4 s, ease-in-out), and each time it reaches a node, that node's dot, title and description line slide in gently from about 10px to the left and fade in, so the eye follows the line down through the whole process. (GSAP: line scaleY 0→1 with transform-origin at the top; each node fromTo x:-10 / opacity:0 at its matching time; on a real site use ScrollTrigger scrub so the line length follows scroll progress)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx127">`, preview text "BRIEF IDEAS DESIGN LAUNCH". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Timeline Draw".

### JavaScript — `FX[127]` from `site/fx.js`

```js
127(s,x){const w=el('div','vt');w.innerHTML='<i class="rail"></i>';const its=words(x).slice(0,4).map(v=>{const r=el('div','vi2');r.innerHTML='<i class="dot"></i><b></b><span></span>';r.querySelector('b').textContent=v;w.append(r);return r});s.append(w);
  const tl=gsap.timeline({repeat:-1,repeatDelay:.3}).set(w,{opacity:1},0).fromTo(w.querySelector('.rail'),{scaleY:0},{scaleY:1,duration:2.4,ease:'power1.inOut'},0);
  its.forEach((r,i)=>tl.fromTo(r.children,{x:-10,opacity:0},{x:0,opacity:1,duration:.7,ease:'power2.out',stagger:.08},.2+i*.6));tl.to(w,{opacity:0,duration:.5},'+=1.6')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx127` rules from `site/fx.css`

_No dedicated `.fx127` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #127
