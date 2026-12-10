# 099 · Confetti Burst — 彩紙爆發

A burst of confetti affected by gravity

- Component: Background (`bg`)
- Timing: Enter
- Tech: GSAP
- Uses: Emphasis
- Style / keywords: 
- Tag: Physics2D
- Example text: "YAY!" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Confetti Burst" motion effect: As the text pops up elastically, a big handful of confetti bursts out from below, falling in parabolic arcs under gravity, spinning and fading out at the end, every 2 seconds. (GSAP: Physics2DPlugin velocity / angle / gravity, with random values)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx99">`, preview text "YAY!". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Confetti Burst".

### JavaScript — `FX[99]` from `site/fx.js`

```js
99(s,x,card){const t=T(x,Math.min(16,64/chars(x).length));s.append(t);const R=gsap.utils.random;const burst=()=>{const W=s.offsetWidth,H=s.offsetHeight;if(!W)return;gsap.fromTo(t,{scale:.6},{scale:1,duration:.8,ease:'elastic.out(1,.4)'});
  for(let i=0;i<36;i++){const p=el('i','cf');p.style.background=GC[i%5];s.append(p);gsap.set(p,{x:W/2,y:H*.62,rotation:R(0,360)});gsap.to(p,{physics2D:{velocity:R(H*.9,H*1.8),angle:R(215,325),gravity:H*1.9},rotation:'+='+R(-540,540),duration:2,ease:'none',onComplete:()=>p.remove()});gsap.to(p,{opacity:0,duration:.5,delay:1.5})}};
  burst();card._timers.push(setInterval(burst,2300))}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx99` rules from `site/fx.css`

_No dedicated `.fx99` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #99
