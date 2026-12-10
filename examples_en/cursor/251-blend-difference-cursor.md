# 251 · Blend Difference Cursor — 反色混合游標

A round cursor grows over text and inverts colors where it overlaps

- Component: Cursor (`cursor`)
- Timing: Hover & click
- Tech: CSS
- Uses: Headline & hero, Emphasis
- Style / keywords: 反色 反轉 混合模式 difference 游標 圓形 Blend Mode Invert Cursor Hero 游標 滑鼠
- Tag: mix-blend-mode
- Example text: "INVERT" (stage background: dark)
- Added: 2026-10-19

**AI prompt (site copy format):**

```text
"Blend Difference Cursor" motion effect: The cursor is replaced by a solid circle that follows the mouse with a smooth lag; the circle uses a “difference” blend mode, so where it overlaps the text, text and background colors invert; when the cursor moves over the big headline, the circle smoothly grows about 3× so the inversion covers more text, shrinking back after leaving the headline. (CSS: the circle mix-blend-mode:difference, pointer-events:none; JS lerps toward the mouse each frame and checks whether it's within the headline to interpolate scale; cursor:none on the container hides the native cursor)
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx251">`, preview text "INVERT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Blend Difference Cursor".

### JavaScript — `FX[251]` from `site/fx.js`

```js
251(s,x,card){const l=el('div','abs gl cr-bl');l.append(T(x,Math.min(15,64/chars(x).length)));const c=el('i','cr-bc');l.append(c);s.append(l);let cx=0,cy=0,tx=0,ty=0,big=false,sc=.35;
  vpointer(l,card,(px,py)=>{tx=px;ty=py;const t=l.querySelector('.t').getBoundingClientRect(),r=l.getBoundingClientRect();big=px>t.left-r.left&&px<t.right-r.left&&py>t.top-r.top&&py<t.bottom-r.top});
  const loop=()=>{cx+=(tx-cx)*.2;cy+=(ty-cy)*.2;sc+=((big?1:.3)-sc)*.12;c.style.transform=`translate(${cx}px,${cy}px) translate(-50%,-50%) scale(${sc})`};const prev=ticks.get(card);ticks.set(card,t=>{prev&&prev(t);loop()})}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx251` rules from `site/fx.css`

_No dedicated `.fx251` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #251
