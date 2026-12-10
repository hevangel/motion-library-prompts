# 054 · Tape Cross — 封鎖膠帶

Tapes with text cross in an X

- Component: Background (`bg`)
- Timing: Idle loop
- Tech: CSS
- Uses: Emphasis, Background decor
- Style / keywords: 流動背景
- Tag: Warning · Street
- Example text: "DO NOT ENTER" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Tape Cross" motion effect: Two caution tapes with thick top and bottom edges cross in an X, with repeated text sliding in opposite directions along them, casting shadows. About 6–8 s per loop, a warning / cordoned-off feel.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx54">`, preview text "DO NOT ENTER". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Tape Cross".

### JavaScript — `FX[54]` from `site/fx.js`

```js
54(s,x){const st='background:repeating-linear-gradient(90deg,#ffd400 0 100%);color:#111;border-block:.6cqw solid #111';const a=mqRow(rep(x+'・',8),6.5,8,false,st);a.className+=' band';a.style.top='36%';a.style.transform='rotate(-15deg)';const b=mqRow(rep(x+'・',8),6.5,6,true,st);b.className+=' band';b.style.top='38%';b.style.transform='rotate(13deg)';s.append(b,a)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx54` rules from `site/fx.css`

_No dedicated `.fx54` rules — this effect is driven by its JavaScript above and/or the shared category CSS in `site/fx.css`._

Source: https://kittenjam-motion-library.vercel.app/en/ — item #54
