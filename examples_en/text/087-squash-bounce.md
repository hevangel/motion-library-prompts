# 087 · Squash Bounce — 壓扁彈跳

Squashes on landing, stretches on the rebound

- Component: Text (`text`)
- Timing: Enter
- Tech: GSAP
- Uses: Emphasis
- Style / keywords: 
- Tag: CustomBounce
- Example text: "BOING" (stage background: acc)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Squash Bounce" motion effect: The text drops from above, squashing like rubber when it lands and stretching as it rebounds, bouncing a few times before settling, while a shadow on the ground scales with its height. (GSAP: CustomBounce.create generates bounce and squash eases, applied to y and scaleX/scaleY respectively)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage acc fx87">`, preview text "BOING". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Squash Bounce".

### JavaScript — `FX[87]` from `site/fx.js`

```js
87(s,x){const w=el('div','bn');const t=T(x);const sh=el('div','sh');w.append(t,sh);s.append(w);
  gsap.timeline({repeat:-1,repeatDelay:.3}).fromTo(w,{opacity:0},{opacity:1,duration:.2}).fromTo(t,{yPercent:-260},{yPercent:0,duration:1.8,ease:'tmBounce'},0).fromTo(t,{scaleX:1,scaleY:1},{scaleX:1.35,scaleY:.7,duration:1.8,ease:'tmBounce-squash',transformOrigin:'50% 100%'},0).fromTo(sh,{scaleX:.2,opacity:.1},{scaleX:1,opacity:.45,duration:1.8,ease:'tmBounce'},0).to(w,{opacity:0,duration:.3},'+=.8')}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx87` rules from `site/fx.css`

_No dedicated `.fx87` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #87
