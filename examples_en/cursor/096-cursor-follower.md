# 096 · Cursor Follower — 游標跟隨

Trailing dots and an inverting circle

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: GSAP
- Uses: UI interaction
- Style / keywords: 
- Tag: quickTo
- Example text: "FOLLOW ME" (stage background: dark)
- Added: 2026-10-16

**AI prompt (site copy format):**

```text
"Cursor Follower" motion effect: A trail of dots follows the cursor, from fast to slow, plus a larger circle in an inverting blend mode that inverts the text as it passes over it. (GSAP: several gsap.quickTo with different durations; the big circle uses mix-blend-mode:difference)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx96">`, preview text "FOLLOW ME". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Cursor Follower".

### JavaScript — `FX[96]` from `site/fx.js`

```js
96(s,x){const l=layer(s);l.append(T(x,Math.min(14,60/chars(x).length)));const big=el('div','fbig');const ds=[...Array(5)].map((_,i)=>{const d=el('div','fdot');d.style.opacity=1-i*.17;l.append(d);return d});l.append(big);gsap.set([big,...ds],{xPercent:-50,yPercent:-50});
  const qs=[big,...ds].map((d,i)=>[gsap.quickTo(d,'x',{duration:i?.12+i*.1:.5,ease:'power3'}),gsap.quickTo(d,'y',{duration:i?.12+i*.1:.5,ease:'power3'})]);
  pointer(l,(px,py)=>qs.forEach(([a,b])=>{a(px);b(py)}),null,false)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx96` rules from `site/fx.css`

_No dedicated `.fx96` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #96
