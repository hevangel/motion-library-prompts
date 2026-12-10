# 050 · Diagonal Text Bands — 斜線帶

Diagonal bands with text running both ways

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Transition
- Style / keywords: 流動背景
- Tag: Transition · Playful
- Example text: "BEFORE DAWN" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Diagonal Text Bands" motion effect: Two diagonal bands of text cross the screen, each on a different background color, with repeated text sliding continuously in opposite directions; the bands cast shadows. About 7–9 s per loop, a playful transition.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx50">`, preview text "BEFORE DAWN". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Diagonal Text Bands".

### JavaScript — `FX[50]` from `site/fx.js`

```js
50(s,x){const a=mqRow(rep(x+'・',8),7,9,false,'background:var(--a);color:#111');a.className+=' band';a.style.top='22%';a.style.transform='rotate(-9deg)';const b=mqRow(rep(x+'・',8),7,7,true,'background:#fff;color:#111');b.className+=' band';b.style.top='56%';b.style.transform='rotate(6deg)';s.append(a,b)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx50` rules from `site/fx.css`

_No dedicated `.fx50` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #50
