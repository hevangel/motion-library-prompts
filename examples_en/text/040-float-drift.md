# 040 · Float Drift — 漂浮

Drifts lightly like a feather

- Component: Text (`text`)
- Timing: Idle loop
- Tech: CSS
- Uses: Background decor, Logo & brand
- Style / keywords: 逐字律動
- Tag: Soothing · Dreamy
- Example text: "FLOAT" (stage background: dark)
- Added: 2026-10-15

**AI prompt (site copy format):**

```text
"Float Drift" motion effect: Each letter drifts slowly up, down and sideways at its own speed with a slight rotation and a soft glow, light as a feather. About 3–4.5 s per loop per letter, soothing and dreamy.
Colors: match the site's existing theme colors and style; don't introduce new colors.
```

## Example implementation

Preview stage: `<div class="stage dark fx40">`, preview text "FLOAT". Run it live by opening `site/en/index.html` (serve the folder, e.g. `python3 -m http.server`) and searching "Float Drift".

### JavaScript — `FX[40]` from `site/fx.js`

```js
40(s,x){const t=split(x);t.querySelectorAll('.c').forEach(c=>c.style.setProperty('--dur',rnd(2.8,4.4).toFixed(2)+'s'));s.append(t)}
```

Helpers used by these functions (`T`, `split`, `el`, `rnd`, `chars`, `ticks`, GSAP helpers, …) are defined at the top of `site/fx.js`.

### CSS — direct `.fx40` rules from `site/fx.css`

```css
.fx40 .c{animation:flo var(--dur) calc(var(--i)*-.7s) ease-in-out infinite;text-shadow:0 0 12px #fff6}
.fx40 .c:nth-child(even){color:var(--a)}
@keyframes flo{0%,100%{transform:translate(0,0) rotate(-4deg)}33%{transform:translate(4%,-14%) rotate(4deg)}66%{transform:translate(-3%,-5%) rotate(-1deg)}}
```

Source: https://kittenjam-motion-library.vercel.app/en/ — item #40
